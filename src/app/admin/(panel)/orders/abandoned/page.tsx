import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { PageHeader, Badge, EmptyState, StatCard } from "@/components/admin/ui";
import { formatMoney } from "@/lib/utils";
import { STORE_TIMEZONE } from "@/lib/dates";
import { requireAdminPage } from "@/lib/auth";
import {
  abandonedWhere,
  describeAbandoned,
  PAID_STATUSES,
  RECOVERY_DAYS,
  type ReminderState,
} from "@/lib/abandoned-checkouts";

export const dynamic = "force-dynamic";

const PERIODS = [7, 30, 90] as const;
/** Newest first. A longer history than this belongs in the orders CSV. */
const LIMIT = 200;

const reminderLabel: Record<ReminderState, { text: string; tone: "green" | "amber" | "gray" }> = {
  sent: { text: "Reminder sent", tone: "green" },
  waiting: { text: "Reminder due", tone: "amber" },
  missed: { text: "No reminder", tone: "gray" },
  opted_out: { text: "Opted out", tone: "gray" },
  ordered_again: { text: "Not needed", tone: "gray" },
};

// Vercel runs in UTC; an evening checkout must not show as the next morning.
const when = new Intl.DateTimeFormat("en-CA", {
  timeZone: STORE_TIMEZONE,
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

export default async function AbandonedCheckoutsPage({
  searchParams,
}: {
  searchParams: Promise<{ days?: string }>;
}) {
  await requireAdminPage("orders:read");
  const { days: rawDays } = await searchParams;
  const days = PERIODS.find((p) => String(p) === rawDays) ?? 30;
  const now = new Date();
  const since = new Date(now.getTime() - days * 86_400_000);

  let data;
  try {
    const orders = await prisma.order.findMany({
      where: abandonedWhere({ gte: since }),
      orderBy: { createdAt: "desc" },
      take: LIMIT,
      select: {
        id: true,
        orderNumber: true,
        email: true,
        totalCents: true,
        createdAt: true,
        abandonedEmailAt: true,
        items: { select: { name: true, variantLabel: true, slug: true, quantity: true } },
      },
    });
    // Stored casing is whatever the customer typed, so ask for both forms.
    const emails = [...new Set(orders.flatMap((o) => [o.email, o.email.toLowerCase()]))];
    const [paid, optOuts] = orders.length
      ? await Promise.all([
          prisma.order.findMany({
            where: {
              email: { in: emails },
              status: { in: [...PAID_STATUSES] },
              createdAt: { gt: since },
            },
            select: { id: true, orderNumber: true, email: true, createdAt: true },
          }),
          prisma.emailOptOut.findMany({ where: { email: { in: emails } } }),
        ])
      : [[], []];
    data = { ...describeAbandoned(orders, paid, optOuts, now), full: orders.length === LIMIT };
  } catch {
    data = null;
  }

  const recovered = data?.rows.filter((r) => r.recoveredBy).length ?? 0;
  const reminded = data?.rows.filter((r) => r.reminder === "sent").length ?? 0;

  return (
    <>
      <Link
        href="/admin/orders"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted hover:text-violet"
      >
        <ArrowLeft className="h-4 w-4" /> Orders
      </Link>
      <PageHeader
        title="Abandoned checkouts"
        subtitle="People who filled in checkout and left the payment page without paying."
        action={
          <div className="flex gap-2">
            {PERIODS.map((p) => (
              <Link
                key={p}
                href={`/admin/orders/abandoned${p === 30 ? "" : `?days=${p}`}`}
                className={`btn btn-sm ${p === days ? "btn-primary" : "btn-outline"}`}
              >
                {p} days
              </Link>
            ))}
          </div>
        }
      />

      {!data ? (
        <EmptyState title="Database not connected" />
      ) : data.rows.length === 0 ? (
        <EmptyState
          title="No abandoned checkouts"
          description={`Nobody has left the payment page unpaid in the last ${days} days.`}
        />
      ) : (
        <>
          <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <StatCard label="Abandoned" value={data.rows.length} hint={`Last ${days} days`} />
            <StatCard label="Reminder sent" value={reminded} hint="One email per checkout" />
            <StatCard
              label="Came back and paid"
              value={recovered}
              hint={`Same email, within ${RECOVERY_DAYS} days`}
            />
          </div>

          <h2 className="mb-3 font-display text-xl text-ink">By product</h2>
          <div className="mb-8 overflow-x-auto rounded-2xl border border-line bg-shell">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line bg-cream/50 text-left text-xs uppercase tracking-wider text-muted">
                  <th className="px-4 py-3 font-medium sm:px-5">Product</th>
                  <th className="px-3 py-3 text-right font-medium">Checkouts</th>
                  <th className="hidden px-3 py-3 text-right font-medium sm:table-cell">Units</th>
                  <th className="px-5 py-3 text-right font-medium">Paid later</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.products.map((p) => (
                  <tr key={p.key}>
                    <td className="px-4 py-3 sm:px-5">
                      {p.slug ? (
                        <a
                          href={`/products/${p.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium text-ink hover:text-violet"
                        >
                          {p.name}
                        </a>
                      ) : (
                        <span className="font-medium text-ink">{p.name}</span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-right font-semibold text-ink">{p.checkouts}</td>
                    <td className="hidden px-3 py-3 text-right text-ink-soft sm:table-cell">{p.units}</td>
                    <td className="px-5 py-3 text-right text-ink-soft">{p.recovered}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="mb-3 font-display text-xl text-ink">Each checkout</h2>
          <div className="overflow-x-auto rounded-2xl border border-line bg-shell">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line bg-cream/50 text-left text-xs uppercase tracking-wider text-muted">
                  <th className="px-4 py-3 font-medium sm:px-5">Checkout</th>
                  <th className="px-3 py-3 font-medium">In the bag</th>
                  <th className="hidden px-3 py-3 text-right font-medium sm:table-cell">Total</th>
                  <th className="px-5 py-3 font-medium">What happened next</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.rows.map((r) => (
                  <tr key={r.id} className="align-top hover:bg-cream/30">
                    <td className="px-4 py-3 sm:px-5">
                      <Link href={`/admin/orders/${r.id}`} className="font-medium text-ink hover:text-violet">
                        {r.orderNumber}
                      </Link>
                      <div className="break-all text-xs text-ink-soft">{r.email}</div>
                      <div className="text-xs text-muted">{when.format(r.createdAt)}</div>
                    </td>
                    <td className="px-3 py-3 text-ink-soft">
                      <ul className="space-y-0.5">
                        {r.items.map((i, n) => (
                          <li key={n}>
                            {i.name}
                            {i.variantLabel ? ` (${i.variantLabel})` : ""}
                            {i.quantity > 1 ? ` × ${i.quantity}` : ""}
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="hidden px-3 py-3 text-right font-semibold text-ink sm:table-cell">
                      {formatMoney(r.totalCents)}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone={reminderLabel[r.reminder].tone}>{reminderLabel[r.reminder].text}</Badge>
                        {r.recoveredBy && (
                          <Link href={`/admin/orders/${r.recoveredBy.id}`}>
                            <Badge tone="iris">Paid: {r.recoveredBy.orderNumber}</Badge>
                          </Link>
                        )}
                      </div>
                      {r.reminder === "sent" && r.abandonedEmailAt && (
                        <div className="mt-1 text-xs text-muted">{when.format(r.abandonedEmailAt)}</div>
                      )}
                      {r.reminder === "ordered_again" && (
                        <div className="mt-1 text-xs text-muted">Ordered again before it was due</div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {data.full && (
            <p className="mt-3 text-sm text-muted">
              Showing the {LIMIT} most recent. Pick a shorter period to see them all.
            </p>
          )}
        </>
      )}
    </>
  );
}
