import { prisma } from "./prisma";
import { HIDDEN_PRODUCT_SLUGS } from "./features";
import type { Prisma } from "@prisma/client";

/**
 * List reads are wrapped so pages still render when the database is empty or
 * unreachable (e.g. before the first migration): they return safe fallbacks.
 *
 * Detail lookups (`getProductBySlug`, `getArticleBySlug`) and the sitemap
 * queries are the exception and rethrow. For them a fallback is a lie with
 * consequences: `null` becomes a 404 that search engines record as "this
 * product is gone", and an empty sitemap reads as "the catalogue is empty".
 * A thrown error renders the error boundary with a 500, which crawlers treat
 * as transient and retry.
 */

/** Stable ordering: a tie-breaker on id keeps pagination free of duplicates and gaps. */
function productOrder(sort?: string): Prisma.ProductOrderByWithRelationInput[] {
  const primary: Prisma.ProductOrderByWithRelationInput =
    sort === "price-asc"
      ? { priceCents: "asc" }
      : sort === "price-desc"
      ? { priceCents: "desc" }
      : sort === "rating"
      ? { avgRating: "desc" }
      : { featured: "desc" };
  return [primary, { createdAt: "desc" }, { id: "asc" }];
}

/**
 * The same sort options as productOrder, expressed from the join row. With no
 * explicit sort the collection's curated position leads; the remaining keys are
 * the usual tie-breakers so pagination stays stable.
 */
function collectionProductOrder(sort?: string): Prisma.ProductCollectionOrderByWithRelationInput[] {
  const primary: Prisma.ProductCollectionOrderByWithRelationInput =
    sort === "price-asc"
      ? { product: { priceCents: "asc" } }
      : sort === "price-desc"
      ? { product: { priceCents: "desc" } }
      : sort === "rating"
      ? { product: { avgRating: "desc" } }
      : { position: "asc" };
  return [primary, { product: { featured: "desc" } }, { product: { createdAt: "desc" } }, { product: { id: "asc" } }];
}

/**
 * Products that exist in the database but must not be sold yet — currently the
 * gift card, whose codes are never issued or redeemed. Excluded here so every
 * listing, search, collection, sitemap entry and PDP hides it in one place.
 */
const notHidden: Prisma.ProductWhereInput =
  HIDDEN_PRODUCT_SLUGS.length ? { slug: { notIn: HIDDEN_PRODUCT_SLUGS } } : {};

const productInclude = {
  images: { orderBy: { position: "asc" } },
  variants: { orderBy: { position: "asc" } },
} satisfies Prisma.ProductInclude;

export type ProductCard = Prisma.ProductGetPayload<{
  include: { images: true; variants: true };
}>;

export async function getFeaturedProducts(limit = 8): Promise<ProductCard[]> {
  try {
    return await prisma.product.findMany({
      where: { status: "ACTIVE", featured: true, ...notHidden },
      include: productInclude,
      orderBy: { updatedAt: "desc" },
      take: limit,
    });
  } catch {
    return [];
  }
}

export async function getBestsellers(limit = 8): Promise<ProductCard[]> {
  try {
    const rows = await prisma.product.findMany({
      where: { status: "ACTIVE", bestseller: true, ...notHidden },
      include: productInclude,
      orderBy: { reviewCount: "desc" },
      take: limit,
    });
    if (rows.length >= limit) return rows;
    // Top up with the newest products. Returning only the flagged ones left the
    // city pages and every product page's related rail with two cards (two
    // bestsellers flagged, Oct 2026): thin pages and almost no product-to-product links.
    const fill = await prisma.product.findMany({
      where: { status: "ACTIVE", ...notHidden, id: { notIn: rows.map((r) => r.id) } },
      include: productInclude,
      orderBy: { createdAt: "desc" },
      take: limit - rows.length,
    });
    return [...rows, ...fill];
  } catch {
    return [];
  }
}

/** Rethrows on a database error — see the note at the top of this file. */
export async function getProductBySlug(slug: string) {
  if (HIDDEN_PRODUCT_SLUGS.includes(slug)) return null;
  return prisma.product.findFirst({
    where: { slug, status: { not: "ARCHIVED" } },
    include: {
      ...productInclude,
      collections: { include: { collection: true } },
      reviews: {
        // A rating left without a comment (empty body) counts toward
        // avgRating / reviewCount but is not listed as a card.
        where: { status: "APPROVED", body: { not: "" } },
        orderBy: { createdAt: "desc" },
        take: 12,
      },
    },
  });
}

/**
 * The basket a custom request is about ("change or ask about this basket").
 * Only live baskets qualify: the page a customer came from must have been one
 * they could buy. Unlike getProductBySlug this swallows errors on purpose, a
 * lookup failure must never stop someone from sending us a message; the
 * request simply arrives without the basket attached.
 */
export async function getRequestableProduct(slug: string | null | undefined) {
  if (!slug || slug.length > 200 || HIDDEN_PRODUCT_SLUGS.includes(slug)) return null;
  try {
    return await prisma.product.findFirst({
      where: { slug, status: "ACTIVE" },
      select: {
        id: true,
        slug: true,
        name: true,
        priceCents: true,
        images: { orderBy: { position: "asc" }, take: 1, select: { url: true, alt: true } },
      },
    });
  } catch (err) {
    console.error("[queries] getRequestableProduct failed:", err);
    return null;
  }
}

export async function getProductsByCollection(
  type: "OCCASION" | "RECIPIENT" | "CATEGORY" | "THEME",
  slug: string,
  opts?: { sort?: string; skip?: number; take?: number; min?: number; max?: number; recipient?: string }
) {
  try {
    const collection = await prisma.collection.findUnique({ where: { slug } });
    if (!collection || collection.type !== type)
      return { collection: null, products: [] as ProductCard[], total: 0 };

    // Read through the join row, not the product, so the collection's own
    // hand-set order (ProductCollection.position, set in admin) can drive the
    // default listing. Prisma cannot order a product by a to-many relation's
    // field, so the pivot is the queryable side. An explicit ?sort= still wins.
    const where: Prisma.ProductCollectionWhereInput = {
      collectionId: collection.id,
      product: {
        status: "ACTIVE",
        ...notHidden,
        priceCents: { gte: opts?.min, lte: opts?.max },
        ...(opts?.recipient ? { collections: { some: { collection: { slug: opts.recipient, type: "RECIPIENT" } } } } : {}),
      },
    };
    const [rows, total] = await Promise.all([
      prisma.productCollection.findMany({
        where,
        orderBy: collectionProductOrder(opts?.sort),
        skip: opts?.skip ?? 0,
        take: opts?.take ?? 24,
        include: { product: { include: productInclude } },
      }),
      prisma.productCollection.count({ where }),
    ]);
    return { collection, products: rows.map((r) => r.product), total };
  } catch {
    return { collection: null, products: [] as ProductCard[], total: 0 };
  }
}

/**
 * The ready-to-order corporate boxes. They live in a THEME collection with the
 * slug "corporate": themes have no public URL, so it is purely a curation list
 * the admin edits under Collections. Falls back to the "clients" recipient when
 * that list is empty so the corporate page never shows a blank rail.
 */
export async function getCorporateProducts(take = 4): Promise<ProductCard[]> {
  const { products } = await getProductsByCollection("THEME", "corporate", { take });
  if (products.length) return products;
  return (await getProductsByCollection("RECIPIENT", "clients", { take })).products;
}

export type CollectionPreview = {
  type: string;
  slug: string;
  name: unknown;
  count: number;
  fromCents: number | null;
  image: string | null;
};

/**
 * Count, starting price and a cover photo for a hand-picked set of
 * collections, returned in the order asked for. Collections have no images of
 * their own, so the cover is a product from the collection's curated order.
 * Most baskets sit in several collections, so taking the first product gave
 * neighbouring tiles the same photo: each tile takes the first product not
 * already used by an earlier tile or listed in `excludeProductIds` (products
 * shown elsewhere on the page). Empty or missing collections drop out.
 */
export async function getCollectionPreviews(
  refs: { type: "OCCASION" | "RECIPIENT" | "CATEGORY" | "THEME"; slug: string }[],
  excludeProductIds: string[] = []
): Promise<CollectionPreview[]> {
  if (!refs.length) return [];
  try {
    const active: Prisma.ProductWhereInput = { status: "ACTIVE", ...notHidden };
    const [collections, stats] = await Promise.all([
      prisma.collection.findMany({
        where: { slug: { in: refs.map((r) => r.slug) } },
        include: {
          products: {
            where: { product: active },
            orderBy: { position: "asc" },
            take: refs.length + excludeProductIds.length + 1,
            select: { product: { select: { id: true, images: { orderBy: { position: "asc" }, take: 1, select: { url: true } } } } },
          },
        },
      }),
      Promise.all(
        refs.map((r) =>
          prisma.product.aggregate({
            where: { ...active, collections: { some: { collection: { slug: r.slug } } } },
            _count: true,
            _min: { priceCents: true },
          })
        )
      ),
    ]);
    const bySlug = new Map(collections.map((c) => [c.slug, c]));
    const used = new Set(excludeProductIds);
    return refs.flatMap((r, i) => {
      const c = bySlug.get(r.slug);
      if (!c || c.type !== r.type || !stats[i]._count) return [];
      const withPhoto = c.products.map((row) => row.product).filter((pr) => pr.images[0]);
      const cover = withPhoto.find((pr) => !used.has(pr.id)) ?? withPhoto[0];
      if (cover) used.add(cover.id);
      return [{
        type: c.type,
        slug: c.slug,
        name: c.name,
        count: stats[i]._count,
        fromCents: stats[i]._min.priceCents,
        image: c.imageUrl ?? cover?.images[0]?.url ?? null,
      }];
    });
  } catch {
    return [];
  }
}

/** Number of baskets currently for sale. 0 when the database is unreachable. */
export async function getActiveProductCount(): Promise<number> {
  try {
    return await prisma.product.count({ where: { status: "ACTIVE", ...notHidden } });
  } catch {
    return 0;
  }
}

/**
 * Active products for a hand-picked list (the homepage hero), returned in the
 * order the ids were given. Ids that are inactive, hidden or deleted drop out.
 */
export async function getProductsByIds(ids: string[]): Promise<ProductCard[]> {
  if (!ids.length) return [];
  try {
    const rows = await prisma.product.findMany({
      where: { id: { in: ids }, status: "ACTIVE", ...notHidden },
      include: productInclude,
    });
    const byId = new Map(rows.map((r) => [r.id, r]));
    return ids.map((id) => byId.get(id)).filter((p): p is ProductCard => Boolean(p));
  } catch {
    return [];
  }
}

export async function getAllProducts(opts?: {
  sort?: string;
  skip?: number;
  take?: number;
  q?: string;
  min?: number;
  max?: number;
}) {
  try {
    const orderBy = productOrder(opts?.sort);

    const where: Prisma.ProductWhereInput = {
      status: "ACTIVE",
      ...notHidden,
      priceCents: { gte: opts?.min, lte: opts?.max },
    };
    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: productInclude,
        orderBy,
        skip: opts?.skip ?? 0,
        take: opts?.take ?? 24,
      }),
      prisma.product.count({ where }),
    ]);
    return { products, total };
  } catch {
    return { products: [] as ProductCard[], total: 0 };
  }
}

export async function getCollections(
  type: "OCCASION" | "RECIPIENT" | "CATEGORY" | "THEME"
) {
  try {
    return await prisma.collection.findMany({
      where: { type },
      orderBy: [{ position: "asc" }, { createdAt: "asc" }],
      include: { _count: { select: { products: true } } },
    });
  } catch {
    return [];
  }
}

export async function getApprovedReviews(limit = 6) {
  try {
    return await prisma.review.findMany({
      // Rating-only rows (empty body) feed the averages, not the listing.
      where: { status: "APPROVED", body: { not: "" } },
      orderBy: { createdAt: "desc" },
      take: limit,
      include: { product: { select: { slug: true, name: true } } },
    });
  } catch {
    return [];
  }
}

export async function getReviewStats(): Promise<{ count: number; avg: number }> {
  try {
    const agg = await prisma.review.aggregate({
      where: { status: "APPROVED" },
      _count: true,
      _avg: { rating: true },
    });
    return { count: agg._count, avg: agg._avg.rating ?? 0 };
  } catch {
    return { count: 0, avg: 0 };
  }
}

export async function getPublishedArticles(opts?: {
  category?: string;
  limit?: number;
  skip?: number;
}) {
  try {
    return await prisma.article.findMany({
      where: {
        status: "PUBLISHED",
        ...(opts?.category ? { category: opts.category as never } : {}),
      },
      orderBy: { publishedAt: "desc" },
      take: opts?.limit ?? 12,
      skip: opts?.skip ?? 0,
    });
  } catch {
    return [];
  }
}

/** How many guides the hub has to page through. 0 when the DB is unreachable. */
export async function countPublishedArticles(category?: string): Promise<number> {
  try {
    return await prisma.article.count({
      where: { status: "PUBLISHED", ...(category ? { category: category as never } : {}) },
    });
  } catch {
    return 0;
  }
}

/** Rethrows on a database error — see the note at the top of this file. */
export async function getArticleBySlug(slug: string) {
  return prisma.article.findFirst({
    where: { slug, status: "PUBLISHED" },
  });
}

// ---------------------------------------------------------------------------
// Sitemap reads. No `take` cap (the sitemap must list the whole eligible
// inventory) and no try/catch (an outage must fail the fetch, not empty it).
// ---------------------------------------------------------------------------

export function getSitemapProducts() {
  return prisma.product.findMany({
    where: { status: "ACTIVE", ...notHidden },
    select: { slug: true, updatedAt: true, description: true, tagline: true },
    orderBy: { createdAt: "asc" },
  });
}

export function getSitemapArticles() {
  return prisma.article.findMany({
    where: { status: "PUBLISHED" },
    select: { slug: true, updatedAt: true, publishedAt: true, body: true },
    orderBy: { publishedAt: "asc" },
  });
}

/**
 * Everything on sale, for the Merchant Center feed (src/lib/merchant-feed.ts
 * decides what is eligible). Rethrows like the sitemap reads: an empty feed
 * would tell Google the catalogue is gone.
 */
export async function getMerchantFeedProducts() {
  return prisma.product.findMany({
    where: { status: "ACTIVE", ...notHidden },
    include: productInclude,
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
  });
}

/** Collections with how many *sellable* products each holds, so empty ones can be left out. */
export async function getSitemapCollections() {
  const rows = await prisma.collection.findMany({
    select: {
      type: true,
      slug: true,
      updatedAt: true,
      _count: { select: { products: { where: { product: { status: "ACTIVE", ...notHidden } } } } },
    },
    orderBy: [{ type: "asc" }, { position: "asc" }],
  });
  return rows.map((c) => ({ type: c.type, slug: c.slug, updatedAt: c.updatedAt, productCount: c._count.products }));
}

export async function getBuilderData() {
  try {
    const [containers, categories] = await Promise.all([
      prisma.builderContainer.findMany({
        where: { active: true },
        orderBy: { position: "asc" },
      }),
      prisma.builderItemCategory.findMany({
        orderBy: { position: "asc" },
        include: {
          items: { where: { active: true }, orderBy: { position: "asc" } },
        },
      }),
    ]);
    return { containers, categories };
  } catch {
    return { containers: [], categories: [] };
  }
}
