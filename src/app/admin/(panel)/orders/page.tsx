import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PageHeader, Badge, EmptyState } from "@/components/admin/ui";
import { formatMoney, formatDate } from "@/lib/utils";
import { Download, Search } from "lucide-react";
import { orderListWhere, ORDER_STATUSES } from "@/lib/admin-orders";
import { requireAdminPage } from "@/lib/auth";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 25;

const tone: Record<string, "green" | "amber" | "gray" | "red" | "iris"> = {
  PAID: "green",
  DELIVERED: "green",
  SHIPPED: "iris",
  PROCESSING: "amber",
  FULFILLED: "iris",
  PENDING: "gray",
  CANCELLED: "red",
  REFUNDED: "red",
};

const STATUSES = [...ORDER_STATUSES];

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string; page?: string }>;
}) {
  await requireAdminPage("orders:read");
  const { status, q, page } = await searchParams;
  const current = Math.max(1, Number(page) || 1);
  const where = orderListWhere(status, q);

  let orders;
  let total = 0;
  try {
    [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (current - 1) * PAGE_SIZE,
        take: PAGE_SIZE,
        include: { _count: { select: { items: true } } },
      }),
      prisma.order.count({ where }),
    ]);
  } catch {
    orders = null;
  }

  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const params = new URLSearchParams();
  if (status && status !== "all") params.set("status", status);
  if (q) params.set("q", q);
  const pageHref = (n: number) => {
    const p = new URLSearchParams(params);
    if (n > 1) p.set("page", String(n));
    return `/admin/orders${p.size ? `?${p}` : ""}`;
  };

  return (
    <>
      <PageHeader
        title="Orders"
        subtitle="Every order placed on your store."
        action={
          <Link href="/admin/orders/abandoned" className="btn btn-outline btn-sm">
            Abandoned checkouts
          </Link>
        }
      />

      <form className="mb-5 flex flex-wrap items-center gap-3">
        {/* Same layout as the products search: the button stays beside the
            input on a phone, and the keyboard gets a Search key. */}
        <div className="flex min-w-0 basis-full gap-2 sm:flex-1 sm:basis-auto">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              name="q"
              defaultValue={q ?? ""}
              enterKeyHint="search"
              autoComplete="off"
              aria-label="Search orders"
              placeholder="Order number, email, phone, tracking…"
              className="field w-full pl-9"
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
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <Link
          href={`/admin/orders/export${params.size ? `?${params}` : ""}`}
          className="btn btn-outline shrink-0 px-4"
          prefetch={false}
        >
          <Download className="h-4 w-4" /> CSV
        </Link>
      </form>

      {!orders ? (
        <EmptyState title="Database not connected" />
      ) : orders.length === 0 ? (
        <EmptyState
          title={q || status ? "No matching orders" : "No orders yet"}
          description={
            q || status
              ? "Try a different search or status filter."
              : "Orders will appear here as customers check out."
          }
        />
      ) : (
        <>
          {/* overflow-hidden clipped the right-hand columns on a phone. Small
              screens keep order, status and total, with the email under the
              order number; the rest returns from tablet width up. */}
          <div className="overflow-x-auto rounded-2xl border border-line bg-shell">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line bg-cream/50 text-left text-xs uppercase tracking-wider text-muted">
                  <th className="px-4 py-3 font-medium sm:px-5">Order</th>
                  <th className="hidden px-3 py-3 font-medium md:table-cell">Customer</th>
                  <th className="hidden px-3 py-3 font-medium md:table-cell">Items</th>
                  <th className="px-3 py-3 font-medium">Status</th>
                  <th className="px-3 py-3 text-right font-medium">Total</th>
                  <th className="hidden px-5 py-3 text-right font-medium sm:table-cell">Profit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-cream/30">
                    <td className="px-4 py-3 sm:px-5">
                      <Link
                        href={`/admin/orders/${o.id}`}
                        className="font-medium text-ink hover:text-violet"
                      >
                        {o.orderNumber}
                      </Link>
                      <div className="break-all text-xs text-ink-soft md:hidden">{o.email}</div>
                      <div className="text-xs text-muted">{formatDate(o.createdAt)}</div>
                    </td>
                    <td className="hidden px-3 py-3 text-ink-soft md:table-cell">{o.email}</td>
                    <td className="hidden px-3 py-3 text-ink-soft md:table-cell">{o._count.items}</td>
                    <td className="px-3 py-3">
                      <Badge tone={tone[o.status] ?? "gray"}>{o.status}</Badge>
                    </td>
                    <td className="px-3 py-3 text-right font-semibold text-ink">
                      {formatMoney(o.totalCents)}
                    </td>
                    {/* A dash is "not entered yet", which is not the same as $0. */}
                    <td
                      className={`hidden px-5 py-3 text-right sm:table-cell ${
                        o.profitCents === null
                          ? "text-muted"
                          : o.profitCents < 0
                            ? "font-semibold text-danger"
                            : "font-semibold text-success"
                      }`}
                    >
                      {o.profitCents === null ? "–" : formatMoney(o.profitCents)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
            <span>
              {total} order{total === 1 ? "" : "s"} · page {current} of {pages}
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
