import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PageHeader, EmptyState, Card, Badge } from "@/components/admin/ui";
import { formatMoney } from "@/lib/utils";
import { requireAdminPage } from "@/lib/auth";
import { isLargeDrop } from "@/lib/price-guard";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 100;

const when = (d: Date) =>
  new Intl.DateTimeFormat("en-CA", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "America/Toronto",
  }).format(d);

/**
 * Read-only history of every price set or changed through the dashboard.
 * There is deliberately no edit or delete here, and no action that writes to
 * this table other than the product save itself.
 */
export default async function PriceLogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  await requireAdminPage("products:price");
  const { page } = await searchParams;
  const current = Math.max(1, Number(page) || 1);

  let rows;
  let total = 0;
  try {
    [rows, total] = await Promise.all([
      prisma.priceChange.findMany({
        orderBy: { createdAt: "desc" },
        skip: (current - 1) * PAGE_SIZE,
        take: PAGE_SIZE,
      }),
      prisma.priceChange.count(),
    ]);
  } catch {
    rows = null;
  }
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <>
      <PageHeader
        title="Price history"
        subtitle="Every price set or changed in the dashboard, newest first. Times are Toronto time."
      />
      {!rows ? (
        <EmptyState title="Database not connected" />
      ) : rows.length === 0 ? (
        <EmptyState
          title="No price changes yet"
          description="The next time a product is saved with a new price, it is recorded here."
        />
      ) : (
        <Card>
          {/* Six columns do not fit a phone; the table scrolls sideways inside
              the card instead of stretching the whole page. */}
          <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
                <th className="pb-2 font-medium">When</th>
                <th className="pb-2 font-medium">Product</th>
                <th className="pb-2 font-medium">Price</th>
                <th className="pb-2 font-medium">Was</th>
                <th className="pb-2 font-medium">Now</th>
                <th className="pb-2 font-medium">Changed by</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="py-2.5 pr-3 whitespace-nowrap text-muted">{when(r.createdAt)}</td>
                  <td className="py-2.5 pr-3">
                    {/* The product may have been deleted since; the link then 404s. */}
                    <Link href={`/admin/products/${r.productId}`} className="text-ink hover:underline">
                      {r.productName}
                    </Link>
                  </td>
                  <td className="py-2.5 pr-3 text-ink-soft">{r.variantLabel ?? "Base price"}</td>
                  <td className="py-2.5 pr-3 text-muted">
                    {r.oldCents === null ? "new" : formatMoney(r.oldCents)}
                  </td>
                  <td className="py-2.5 pr-3 font-semibold text-ink">
                    {formatMoney(r.newCents)}{" "}
                    {isLargeDrop({ label: null, oldCents: r.oldCents, newCents: r.newCents }) && (
                      <Badge tone="red">Over 30% cut</Badge>
                    )}
                  </td>
                  <td className="py-2.5 text-ink-soft">{r.userEmail}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          {pages > 1 && (
            <div className="mt-4 flex items-center justify-between text-sm text-muted">
              <span>
                Page {current} of {pages}
              </span>
              <div className="flex gap-2">
                {current > 1 && (
                  <Link href={`/admin/price-log?page=${current - 1}`} className="btn btn-outline btn-sm">
                    Newer
                  </Link>
                )}
                {current < pages && (
                  <Link href={`/admin/price-log?page=${current + 1}`} className="btn btn-outline btn-sm">
                    Older
                  </Link>
                )}
              </div>
            </div>
          )}
        </Card>
      )}
    </>
  );
}
