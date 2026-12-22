import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { PageHeader, Badge, EmptyState, AdminLink } from "@/components/admin/ui";
import { formatMoney } from "@/lib/utils";
import { t } from "@/lib/i18n-content";
import { Plus, Search } from "lucide-react";
import type { Prisma } from "@prisma/client";
import { requireAdminPage } from "@/lib/auth";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 50;

const statusTone = { ACTIVE: "green", DRAFT: "amber", ARCHIVED: "gray" } as const;

/**
 * Search runs in the database across both languages, the slug and the SKU.
 * It used to filter the first 100 rows in memory against English names only,
 * so anything past row 100 — or named only in French — was unfindable.
 */
function productWhere(q?: string, status?: string): Prisma.ProductWhereInput {
  const where: Prisma.ProductWhereInput = {};
  if (status && status !== "all" && ["ACTIVE", "DRAFT", "ARCHIVED"].includes(status)) {
    where.status = status as Prisma.ProductWhereInput["status"];
  }
  const term = q?.trim();
  if (term) {
    where.OR = [
      { name: { path: ["en"], string_contains: term } },
      { name: { path: ["fr"], string_contains: term } },
      { slug: { contains: term, mode: "insensitive" } },
      { sku: { contains: term, mode: "insensitive" } },
    ];
  }
  return where;
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; page?: string }>;
}) {
  await requireAdminPage("products:read");
  const { q, status, page } = await searchParams;
  const current = Math.max(1, Number(page) || 1);
  const where = productWhere(q, status);

  let products: Awaited<ReturnType<typeof loadProducts>> | null = null;
  let total = 0;
  try {
    [products, total] = await Promise.all([
      loadProducts(where, current),
      prisma.product.count({ where }),
    ]);
  } catch {
    products = null;
  }

  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const pageHref = (n: number) => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (status && status !== "all") p.set("status", status);
    if (n > 1) p.set("page", String(n));
    return `/admin/products${p.size ? `?${p}` : ""}`;
  };

  return (
    <>
      <PageHeader
        title="Products"
        subtitle="Create and manage your gift baskets."
        action={
          <AdminLink href="/admin/products/new">
            <Plus className="h-4 w-4" /> Add product
          </AdminLink>
        }
      />

      {/* The submit button sits beside the input at every width, and
          type="search" + enterKeyHint give phone keyboards a Search key. The
          old "Filter" button wrapped below the status select on a phone, where
          it did not read as the way to run a search. */}
      <form role="search" className="mb-5 flex flex-wrap gap-3">
        <div className="flex min-w-0 basis-full gap-2 sm:flex-1 sm:basis-auto">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              name="q"
              defaultValue={q}
              enterKeyHint="search"
              autoComplete="off"
              aria-label="Search products"
              placeholder="Name (EN or FR), slug or SKU…"
              className="field w-full pl-10"
            />
          </div>
          <button type="submit" className="btn btn-primary shrink-0 px-4">
            <Search aria-hidden />
            <span className="sr-only sm:not-sr-only">Search</span>
          </button>
        </div>
        <select
          name="status"
          defaultValue={status ?? "all"}
          aria-label="Status"
          className="field min-w-0 flex-1 sm:w-44 sm:flex-none"
        >
          <option value="all">All statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="DRAFT">Draft</option>
          <option value="ARCHIVED">Archived</option>
        </select>
        {(q || (status && status !== "all")) && (
          <Link href="/admin/products" className="btn btn-outline shrink-0 px-4">
            Clear
          </Link>
        )}
      </form>

      {products === null ? (
        <EmptyState
          title="Database not connected"
          description="Add DATABASE_URL to .env and run the migration to manage products."
        />
      ) : products.length === 0 ? (
        <EmptyState
          title={q || status ? "No matching products" : "No products yet"}
          description={
            q || status
              ? "Try a different search term or status."
              : "Add your first gift basket to start building the catalog."
          }
          action={
            <AdminLink href="/admin/products/new">
              <Plus className="h-4 w-4" /> Add product
            </AdminLink>
          }
        />
      ) : (
        <>
          {/* overflow-hidden used to clip the right-hand columns on a phone with
              no way to reach them. Small screens now drop the secondary columns
              and show status and price under the name instead. */}
          <div className="overflow-x-auto rounded-2xl border border-line bg-shell">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line bg-cream/50 text-left text-xs uppercase tracking-wider text-muted">
                  <th className="px-4 py-3 font-medium sm:px-5">Product</th>
                  <th className="hidden px-3 py-3 font-medium sm:table-cell">Status</th>
                  <th className="hidden px-3 py-3 font-medium sm:table-cell">Price</th>
                  <th className="px-3 py-3 font-medium">Stock</th>
                  <th className="hidden px-3 py-3 font-medium md:table-cell">Reviews</th>
                  <th className="hidden px-3 py-3 font-medium md:table-cell">Flags</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-cream/30">
                    <td className="px-4 py-3 sm:px-5">
                      <Link href={`/admin/products/${p.id}`} className="flex min-w-0 items-center gap-3">
                        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-cream">
                          {p.images[0] && (
                            <Image
                              src={p.images[0].url}
                              alt=""
                              fill
                              sizes="44px"
                              className="object-cover"
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-ink">{t(p.name, "en")}</p>
                          <p className="hidden text-xs text-muted sm:block">/{p.slug}</p>
                          <p className="mt-1 flex flex-wrap items-center gap-2 sm:hidden">
                            <span className="font-semibold text-ink">
                              {formatMoney(p.priceCents)}
                            </span>
                            <Badge tone={statusTone[p.status]}>{p.status}</Badge>
                          </p>
                        </div>
                      </Link>
                    </td>
                    <td className="hidden px-3 py-3 sm:table-cell">
                      <Badge tone={statusTone[p.status]}>{p.status}</Badge>
                    </td>
                    <td className="hidden px-3 py-3 font-semibold text-ink sm:table-cell">
                      {formatMoney(p.priceCents)}
                    </td>
                    <td className="px-3 py-3">
                      {p.inventory === null ? (
                        <span className="text-muted">∞</span>
                      ) : p.inventory <= 0 ? (
                        <Badge tone="red">Sold out</Badge>
                      ) : p.inventory <= 5 ? (
                        <Badge tone="amber">{p.inventory} left</Badge>
                      ) : (
                        <span className="text-ink-soft">{p.inventory}</span>
                      )}
                    </td>
                    <td className="hidden px-3 py-3 text-ink-soft md:table-cell">{p._count.reviews}</td>
                    <td className="hidden px-3 py-3 md:table-cell">
                      <div className="flex gap-1">
                        {p.featured && <Badge tone="iris">Featured</Badge>}
                        {p.bestseller && <Badge tone="amber">Bestseller</Badge>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
            <span>
              {total} product{total === 1 ? "" : "s"} · page {current} of {pages}
            </span>
            <div className="flex gap-2">
              {current > 1 && (
                <Link href={pageHref(current - 1)} className="btn btn-outline btn-sm">
                  Previous
                </Link>
              )}
              {current < pages && (
                <Link href={pageHref(current + 1)} className="btn btn-outline btn-sm">
                  Next
                </Link>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}

function loadProducts(where: Prisma.ProductWhereInput, page: number) {
  return prisma.product.findMany({
    where,
    include: {
      images: { orderBy: { position: "asc" }, take: 1 },
      _count: { select: { reviews: true } },
    },
    orderBy: { updatedAt: "desc" },
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
  });
}
