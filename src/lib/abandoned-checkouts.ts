import type { Prisma } from "@prisma/client";

/**
 * What counts as an abandoned checkout, shared by the reminder cron and the
 * admin report so the two can never disagree.
 *
 * An order row is written when the checkout form is submitted, before payment.
 * If the customer never pays, Stripe expires the session after about 40 minutes
 * and the webhook cancels the order with this note. Other cancellations are not
 * abandonment: "Replaced by a newer checkout" is the same person trying again,
 * and a cancellation by staff is a decision, not a walk-away.
 */
export const EXPIRED_NOTE = "Checkout expired";

/** The reminder goes out once the order is this old, and never after the cap. */
export const REMINDER_MIN_AGE_MINUTES = 90;
export const REMINDER_MAX_AGE_HOURS = 20;

/** A paid order from the same address within this many days counts as "came back". */
export const RECOVERY_DAYS = 7;

/** Statuses that mean money was taken and kept. */
export const PAID_STATUSES = ["PAID", "PROCESSING", "FULFILLED", "SHIPPED", "DELIVERED"] as const;

export function abandonedWhere(createdAt: Prisma.DateTimeFilter): Prisma.OrderWhereInput {
  return {
    status: "CANCELLED",
    createdAt,
    timeline: { some: { label: "Cancelled", note: EXPIRED_NOTE } },
  };
}

export type AbandonedOrder = {
  id: string;
  orderNumber: string;
  email: string;
  totalCents: number;
  createdAt: Date;
  abandonedEmailAt: Date | null;
  items: { name: string; variantLabel: string | null; slug: string | null; quantity: number }[];
};

export type PaidOrder = { id: string; orderNumber: string; email: string; createdAt: Date };

export type OptOut = { email: string; createdAt: Date };

/**
 * `abandonedEmailAt` is stamped whenever the cron has dealt with an order, even
 * when it decided not to write (opted out, or already ordered again), so the
 * stamp alone does not mean an email went out. The reason is worked out here
 * from what the cron would have seen. "sent" still cannot see a rejection by
 * Resend; those reach the owner through the Resend webhook alert instead.
 */
export type ReminderState = "sent" | "waiting" | "missed" | "opted_out" | "ordered_again";

export type AbandonedRow = AbandonedOrder & {
  reminder: ReminderState;
  /** The paid order that followed, if they came back. */
  recoveredBy: PaidOrder | null;
};

export type ProductTally = {
  key: string;
  name: string;
  slug: string | null;
  /** Abandoned checkouts that had this product in them. */
  checkouts: number;
  units: number;
  /** Of those checkouts, how many were followed by a paid order. */
  recovered: number;
};

export function describeAbandoned(
  orders: AbandonedOrder[],
  paidOrders: PaidOrder[],
  optOuts: OptOut[],
  now: Date = new Date()
): { rows: AbandonedRow[]; products: ProductTally[] } {
  const optOutAt = new Map(optOuts.map((o) => [o.email.toLowerCase(), o.createdAt]));
  const paidByEmail = new Map<string, PaidOrder[]>();
  for (const p of paidOrders) {
    const key = p.email.toLowerCase();
    paidByEmail.set(key, [...(paidByEmail.get(key) ?? []), p]);
  }

  const rows = orders.map((o): AbandonedRow => {
    const email = o.email.toLowerCase();
    const until = o.createdAt.getTime() + RECOVERY_DAYS * 86_400_000;
    const recoveredBy =
      (paidByEmail.get(email) ?? [])
        .filter((p) => p.createdAt > o.createdAt && p.createdAt.getTime() <= until)
        .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())[0] ?? null;

    let reminder: ReminderState;
    if (!o.abandonedEmailAt) {
      const ageHours = (now.getTime() - o.createdAt.getTime()) / 3_600_000;
      reminder = ageHours < REMINDER_MAX_AGE_HOURS ? "waiting" : "missed";
    } else {
      const optedOut = optOutAt.get(email);
      // An opt-out made after the stamp came from the link in this very email.
      if (optedOut && optedOut <= o.abandonedEmailAt) reminder = "opted_out";
      else if (recoveredBy && recoveredBy.createdAt <= o.abandonedEmailAt) reminder = "ordered_again";
      else reminder = "sent";
    }
    return { ...o, reminder, recoveredBy };
  });

  const tally = new Map<string, ProductTally>();
  for (const row of rows) {
    // One checkout counts once per product, however many lines or variants.
    const seen = new Set<string>();
    for (const item of row.items) {
      const key = item.slug ?? item.name;
      const entry =
        tally.get(key) ??
        { key, name: item.name, slug: item.slug, checkouts: 0, units: 0, recovered: 0 };
      entry.units += item.quantity;
      if (!seen.has(key)) {
        seen.add(key);
        entry.checkouts += 1;
        if (row.recoveredBy) entry.recovered += 1;
      }
      tally.set(key, entry);
    }
  }
  const products = [...tally.values()].sort(
    (a, b) => b.checkouts - a.checkouts || b.units - a.units || a.name.localeCompare(b.name)
  );

  return { rows, products };
}
