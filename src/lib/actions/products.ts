"use server";

import { revalidatePath } from "next/cache";
import { notifyIndexNow } from "@/lib/indexnow";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getVerifiedAdmin, verifyPassword } from "@/lib/auth";
import { can, denialMessage, type Permission } from "@/lib/permissions";
import { deleteImage } from "@/lib/cloudinary";
import { formatMoney, toSlug } from "@/lib/utils";
import { rateLimit, rateLimitMessage } from "@/lib/rate-limit";
import { sendOwnerAlert } from "@/lib/email";
import { diffPrices, hasLargeDrop, pointLabel, type PricePoint } from "@/lib/price-guard";

/**
 * Next strips thrown error messages from Server Action responses in
 * production, so the dashboard used to show an opaque failure for every
 * expired session, denied permission or invalid field. These actions return a
 * result instead, and only unexpected errors are swallowed into a generic
 * message (and logged).
 */
export type ActionResult<T = { id: string }> =
  | ({ ok: true } & T)
  | { ok: false; error: string; needsPassword?: boolean };

/** An error whose message is safe — and useful — to show the admin. */
class AdminError extends Error {}

/** The save is allowed, but only once the admin has typed their password again. */
class PasswordRequired extends AdminError {}

const SESSION_EXPIRED =
  "Your admin session expired. Open the dashboard in a new tab, sign in, then save again.";

function failure(
  err: unknown,
  context: string
): { ok: false; error: string; needsPassword?: boolean } {
  if (err instanceof PasswordRequired) {
    return { ok: false, error: err.message, needsPassword: true };
  }
  if (err instanceof AdminError) return { ok: false, error: err.message };
  if (err instanceof z.ZodError) {
    const issue = err.issues[0];
    const field = issue?.path.join(".") || "A field";
    return { ok: false, error: `${field}: ${issue?.message ?? "is invalid"}` };
  }
  console.error(`${context} failed:`, err);
  return { ok: false, error: "Something went wrong saving to the database. Try again." };
}

async function guard(permission: Permission) {
  const admin = await getVerifiedAdmin();
  if (!admin) throw new AdminError(SESSION_EXPIRED);
  if (!can(admin.role, permission)) throw new AdminError(denialMessage(permission));
  return admin;
}

type Admin = Awaited<ReturnType<typeof guard>>;

const PRICE_DENIED =
  "Only an administrator can change a price or put a product on sale. Your other edits are fine: " +
  "set the price back, keep the product as a draft, or ask an administrator to save it.";

/**
 * The price rules, run before anything is written.
 *
 * Checkout charges whatever the database says, so a wrong price here is money
 * lost on every order until somebody notices. Three checks:
 *  - a price on a product that is on sale, and the act of putting a product on
 *    sale, need products:price (ADMIN). STAFF can still prepare a draft with a
 *    price, because an administrator has to publish it.
 *  - nothing goes on sale at $0.
 *  - a cut of more than 30% needs the password again, so an unlocked laptop or
 *    a stolen session cookie is not enough to slash the catalogue.
 */
async function checkPriceRules(opts: {
  admin: Admin;
  points: PricePoint[];
  wasActive: boolean;
  willBeActive: boolean;
  allPricesAfter: number[];
  confirmPassword?: string;
}) {
  const { admin, points, wasActive, willBeActive } = opts;
  const goingOnSale = willBeActive && !wasActive;
  const touchesLivePrice = points.length > 0 && (wasActive || willBeActive);

  if ((goingOnSale || touchesLivePrice) && !can(admin.role, "products:price")) {
    throw new AdminError(PRICE_DENIED);
  }

  if (willBeActive) {
    const newZero = points.some((p) => p.newCents === 0);
    const anyZero = opts.allPricesAfter.some((c) => c === 0);
    if (newZero || (goingOnSale && anyZero)) {
      throw new AdminError(
        "A product on sale cannot have a $0 price. Set every price above $0, or save it as a draft."
      );
    }
  }

  if (hasLargeDrop(points)) {
    if (!opts.confirmPassword) {
      throw new PasswordRequired(
        "This save cuts a price by more than 30%. Enter your password to confirm it."
      );
    }
    const limit = await rateLimit("priceConfirm", `admin:${admin.id}`);
    if (!limit.ok) throw new PasswordRequired(rateLimitMessage(limit));
    const row = await prisma.user.findUnique({
      where: { id: admin.id },
      select: { passwordHash: true },
    });
    if (!row?.passwordHash || !(await verifyPassword(opts.confirmPassword, row.passwordHash))) {
      throw new PasswordRequired("That password is not correct. The price was not changed.");
    }
  }
}

function priceLogRows(admin: Admin, productId: string, productName: string, points: PricePoint[]) {
  return points.map((p) => ({
    productId,
    productName: productName.slice(0, 300),
    variantLabel: p.label,
    oldCents: p.oldCents,
    newCents: p.newCents,
    userId: admin.id,
    userEmail: admin.email,
  }));
}

/**
 * Tell the owner about a cut of more than 30%, and only that. Every change is
 * in the PriceChange log; an email for each one mostly told the owner what
 * they had just done themselves, and a repricing day would have spent the
 * email quota order confirmations need. A deep cut is the change that costs
 * money if it was not them. Awaited (a serverless function can be frozen the
 * moment it returns) but never throws.
 */
async function alertPriceChange(
  admin: Admin,
  productId: string,
  productName: string,
  points: PricePoint[]
) {
  if (!hasLargeDrop(points)) return;
  const lines = points.map((p) =>
    p.oldCents === null
      ? `${pointLabel(p)}: set to ${formatMoney(p.newCents)}`
      : `${pointLabel(p)}: ${formatMoney(p.oldCents)} to ${formatMoney(p.newCents)}`
  );
  const who = admin.name ? `${admin.name} (${admin.email})` : admin.email;
  await sendOwnerAlert(
    `Price cut by more than 30%: ${productName}`,
    `${who} saved "${productName}" with these price changes:\n\n${lines.join(
      "\n"
    )}\n\nIf you did not expect this, check the product and change that account's password.`,
    `/admin/products/${productId}`
  );
}

const localizedSchema = z.object({
  en: z.string().max(8000).default(""),
  fr: z.string().max(8000).default(""),
});

const imageSchema = z.object({
  url: z.string().url().max(500),
  publicId: z.string().max(200).optional().nullable(),
  alt: z.string().max(300).optional().nullable(),
  width: z.number().int().optional().nullable(),
  height: z.number().int().optional().nullable(),
});

const variantSchema = z.object({
  /** Present for variants that already exist, so carts keep working. */
  id: z.string().max(64).optional().nullable(),
  label: localizedSchema,
  priceCents: z.number().int().nonnegative().max(10_000_000),
  compareAtCents: z.number().int().nonnegative().max(10_000_000).nullable().optional(),
  sku: z.string().max(80).optional().nullable(),
  inStock: z.boolean().optional().default(true),
});

const productSchema = z.object({
  slug: z.string().max(140).optional(),
  name: localizedSchema,
  tagline: localizedSchema.optional(),
  description: localizedSchema.optional(),
  contents: z.array(localizedSchema).max(60).default([]),
  care: localizedSchema.optional(),
  priceCents: z.number().int().nonnegative().max(10_000_000),
  compareAtCents: z.number().int().nonnegative().max(10_000_000).nullable().optional(),
  sku: z.string().max(80).optional().nullable(),
  status: z.enum(["DRAFT", "ACTIVE", "ARCHIVED"]).default("DRAFT"),
  featured: z.boolean().default(false),
  bestseller: z.boolean().default(false),
  badges: z.array(z.string().max(40)).max(10).default([]),
  leadTimeDays: z.number().int().min(0).max(60).default(1),
  weightGrams: z.number().int().nonnegative().max(100_000).nullable().optional(),
  shippable: z.boolean().default(true),
  inventory: z.number().int().nonnegative().max(1_000_000).nullable().optional(),
  collectionIds: z.array(z.string().max(64)).max(40).default([]),
  images: z.array(imageSchema).max(20).default([]),
  variants: z.array(variantSchema).max(20).default([]),
  seoTitle: localizedSchema.optional(),
  seoDescription: localizedSchema.optional(),
});

export type ProductInput = z.input<typeof productSchema>;

function clean(v?: { en: string; fr: string }) {
  if (!v) return undefined;
  if (!v.en && !v.fr) return undefined;
  return { en: v.en, fr: v.fr || v.en };
}

async function uniqueSlug(base: string, excludeId?: string): Promise<string> {
  const root = toSlug(base) || "product";
  let slug = root;
  let n = 1;
  while (true) {
    const existing = await prisma.product.findUnique({ where: { slug } });
    if (!existing || existing.id === excludeId) return slug;
    slug = `${root}-${++n}`;
  }
}

export async function createProduct(input: ProductInput): Promise<ActionResult> {
  try {
    return await createProductImpl(input);
  } catch (err) {
    return failure(err, "createProduct");
  }
}

async function createProductImpl(input: ProductInput): Promise<ActionResult> {
  const admin = await guard("products:write");
  const data = productSchema.parse(input);
  const points = diffPrices(null, {
    priceCents: data.priceCents,
    variants: data.variants.map((v) => ({ label: v.label.en || v.label.fr, priceCents: v.priceCents })),
  });
  await checkPriceRules({
    admin,
    points,
    wasActive: false,
    willBeActive: data.status === "ACTIVE",
    allPricesAfter: [data.priceCents, ...data.variants.map((v) => v.priceCents)],
  });
  const slug = await uniqueSlug(data.slug || data.name.en || data.name.fr);
  const productName = data.name.en || data.name.fr;

  // One transaction: a product must not exist without the record of who priced it.
  const product = await prisma.$transaction(async (tx) => {
    const created = await tx.product.create({
    data: {
      slug,
      name: { en: data.name.en, fr: data.name.fr || data.name.en },
      tagline: clean(data.tagline),
      description: clean(data.description),
      contents: data.contents.filter((c) => c.en || c.fr),
      care: clean(data.care),
      priceCents: data.priceCents,
      compareAtCents: data.compareAtCents ?? null,
      sku: data.sku || null,
      status: data.status,
      featured: data.featured,
      bestseller: data.bestseller,
      badges: data.badges,
      leadTimeDays: data.leadTimeDays,
      weightGrams: data.weightGrams ?? null,
      shippable: data.shippable,
      inventory: data.inventory ?? null,
      seoTitle: clean(data.seoTitle),
      seoDescription: clean(data.seoDescription),
      images: {
        create: data.images.map((img, i) => ({
          url: img.url,
          publicId: img.publicId || null,
          alt: img.alt || null,
          width: img.width ?? null,
          height: img.height ?? null,
          position: i,
        })),
      },
      variants: {
        create: data.variants.map((v, i) => ({
          label: { en: v.label.en, fr: v.label.fr || v.label.en },
          priceCents: v.priceCents,
          compareAtCents: v.compareAtCents ?? null,
          sku: v.sku || null,
          inStock: v.inStock ?? true,
          position: i,
        })),
      },
      collections: {
        create: data.collectionIds.map((cid, i) => ({
          collectionId: cid,
          position: i,
        })),
      },
    },
    });
    await tx.priceChange.createMany({
      data: priceLogRows(admin, created.id, productName, points),
    });
    return created;
  });

  revalidatePath("/admin/products");
  revalidatePath("/admin/price-log");
  revalidatePath("/", "layout");
  if (data.status === "ACTIVE") notifyIndexNow([`/products/${slug}`]);
  return { ok: true, id: product.id };
}

export async function updateProduct(
  productId: string,
  input: ProductInput,
  /** Only read when the save cuts a price by more than 30%. */
  confirmPassword?: string
): Promise<ActionResult> {
  try {
    return await updateProductImpl(productId, input, confirmPassword);
  } catch (err) {
    return failure(err, "updateProduct");
  }
}

async function updateProductImpl(
  productId: string,
  input: ProductInput,
  confirmPassword?: string
): Promise<ActionResult> {
  const admin = await guard("products:write");
  const data = productSchema.parse(input);
  const before = await prisma.product.findUnique({
    where: { id: productId },
    select: { slug: true, priceCents: true, status: true },
  });
  if (!before) throw new AdminError("This product no longer exists. Go back to the product list.");

  const existingVariants = await prisma.productVariant.findMany({
    where: { productId },
    select: { id: true, priceCents: true },
  });
  const existingIds = new Set(existingVariants.map((v) => v.id));

  // Compared against the stored prices, never against what the form says they
  // were: the browser is not a witness to the old price.
  const points = diffPrices(
    { priceCents: before.priceCents, variants: existingVariants },
    {
      priceCents: data.priceCents,
      variants: data.variants.map((v) => ({
        id: v.id,
        label: v.label.en || v.label.fr,
        priceCents: v.priceCents,
      })),
    }
  );
  await checkPriceRules({
    admin,
    points,
    wasActive: before.status === "ACTIVE",
    willBeActive: data.status === "ACTIVE",
    allPricesAfter: [data.priceCents, ...data.variants.map((v) => v.priceCents)],
    confirmPassword,
  });
  const productName = data.name.en || data.name.fr;
  const slug = data.slug ? await uniqueSlug(data.slug, productId) : undefined;
  const keptIds = new Set(
    data.variants.map((v) => v.id).filter((vid): vid is string => Boolean(vid) && existingIds.has(vid!))
  );
  const removedIds = [...existingIds].filter((vid) => !keptIds.has(vid));

  const variantData = (v: (typeof data.variants)[number], i: number) => ({
    label: { en: v.label.en, fr: v.label.fr || v.label.en },
    priceCents: v.priceCents,
    compareAtCents: v.compareAtCents ?? null,
    sku: v.sku || null,
    inStock: v.inStock ?? true,
    position: i,
  });

  await prisma.$transaction([
    // Same transaction as the price itself, so neither lands without the other.
    ...(points.length
      ? [prisma.priceChange.createMany({ data: priceLogRows(admin, productId, productName, points) })]
      : []),

    // Images and collection links are positional and carry no external
    // references, so replacing them wholesale is safe.
    prisma.productImage.deleteMany({ where: { productId } }),
    prisma.productCollection.deleteMany({ where: { productId } }),

    // Variants are *not* replaced wholesale: their ids live in customers' carts
    // and on past order lines. Deleting and recreating them made a $200 gift
    // card silently fall back to the $50 base price at checkout.
    ...(removedIds.length
      ? [prisma.productVariant.deleteMany({ where: { productId, id: { in: removedIds } } })]
      : []),
    ...data.variants.map((v, i) =>
      v.id && existingIds.has(v.id)
        ? prisma.productVariant.update({ where: { id: v.id }, data: variantData(v, i) })
        : prisma.productVariant.create({ data: { productId, ...variantData(v, i) } })
    ),

    prisma.product.update({
      where: { id: productId },
      data: {
        ...(slug ? { slug } : {}),
        name: { en: data.name.en, fr: data.name.fr || data.name.en },
        tagline: clean(data.tagline) ?? {},
        description: clean(data.description) ?? {},
        contents: data.contents.filter((c) => c.en || c.fr),
        care: clean(data.care) ?? {},
        priceCents: data.priceCents,
        compareAtCents: data.compareAtCents ?? null,
        sku: data.sku || null,
        status: data.status,
        featured: data.featured,
        bestseller: data.bestseller,
        badges: data.badges,
        leadTimeDays: data.leadTimeDays,
        weightGrams: data.weightGrams ?? null,
        shippable: data.shippable,
        inventory: data.inventory ?? null,
        seoTitle: clean(data.seoTitle) ?? {},
        seoDescription: clean(data.seoDescription) ?? {},
        images: {
          create: data.images.map((img, i) => ({
            url: img.url,
            publicId: img.publicId || null,
            alt: img.alt || null,
            width: img.width ?? null,
            height: img.height ?? null,
            position: i,
          })),
        },
        collections: {
          create: data.collectionIds.map((cid, i) => ({
            collectionId: cid,
            position: i,
          })),
        },
      },
    }),
  ]);

  await alertPriceChange(admin, productId, productName, points);
  revalidatePath("/admin/products");
  revalidatePath("/admin/price-log");
  revalidatePath(`/admin/products/${productId}`);
  revalidatePath("/", "layout");
  // A rename changes both URLs: the old one now 404s, the new one is new.
  notifyIndexNow([...new Set([before.slug, slug].filter((s): s is string => Boolean(s)))].map((s) => `/products/${s}`));
  return { ok: true, id: productId };
}

export async function deleteProduct(productId: string): Promise<ActionResult> {
  try {
    return await deleteProductImpl(productId);
  } catch (err) {
    return failure(err, "deleteProduct");
  }
}

async function deleteProductImpl(productId: string): Promise<ActionResult> {
  await guard("products:delete");
  const images = await prisma.productImage.findMany({
    where: { productId, publicId: { not: null } },
    select: { publicId: true },
  });
  const gone = await prisma.product.delete({ where: { id: productId } });
  notifyIndexNow([`/products/${gone.slug}`]);
  for (const img of images) if (img.publicId) await deleteImage(img.publicId);
  revalidatePath("/admin/products");
  revalidatePath("/", "layout");
  return { ok: true, id: productId };
}

export async function setProductStatus(
  productId: string,
  status: "DRAFT" | "ACTIVE" | "ARCHIVED"
): Promise<ActionResult> {
  try {
    const admin = await guard("products:write");
    const parsed = z.enum(["DRAFT", "ACTIVE", "ARCHIVED"]).parse(status);
    if (parsed === "ACTIVE") {
      // Publishing is the moment a price starts being charged: same rules as a save.
      const current = await prisma.product.findUnique({
        where: { id: productId },
        select: { status: true, priceCents: true, variants: { select: { priceCents: true } } },
      });
      if (!current) throw new AdminError("This product no longer exists.");
      await checkPriceRules({
        admin,
        points: [],
        wasActive: current.status === "ACTIVE",
        willBeActive: true,
        allPricesAfter: [current.priceCents, ...current.variants.map((v) => v.priceCents)],
      });
    }
    const updated = await prisma.product.update({ where: { id: productId }, data: { status: parsed } });
    notifyIndexNow([`/products/${updated.slug}`]);
    revalidatePath("/admin/products");
    revalidatePath("/", "layout");
    return { ok: true, id: productId };
  } catch (err) {
    return failure(err, "setProductStatus");
  }
}
