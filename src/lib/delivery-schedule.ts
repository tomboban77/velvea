import "server-only";

import { prisma } from "./prisma";
import { addStoreDays, cutoffMinutes, parseStoreDate, storeMinutesOfDay, storeYmd } from "./dates";
import type { DeliveryMethod, DeliveryZone, OrderStatus, Prisma } from "@prisma/client";

/**
 * When a GTA delivery can actually happen.
 *
 * We drive local orders ourselves, so the limit is how many stops one evening
 * (or one weekend day) can hold, not how fast a basket can be packed. Once a
 * day is full, the next order slides to the next day with room. Shipped
 * orders are not counted: the courier's capacity is not ours to manage.
 */

/**
 * Products in this collection are made to order and never go out same-day.
 * It is the storefront's Flowers category rather than a separate "bouquets"
 * collection, so anything filed under Flowers gets the next-day rule without
 * a second collection to keep in sync.
 */
export const BOUQUET_COLLECTION_SLUG = "flowers";

export const LOCAL_METHODS: DeliveryMethod[] = ["LOCAL_SAMEDAY", "LOCAL_STANDARD"];

/**
 * The preparation most baskets need. Anything above it (bouquets, baskets
 * with flowers that are ordered in) is not ready today, so it is never offered
 * same-day. Days are calendar days: the studio works seven days a week.
 */
export const STANDARD_LEAD_DAYS = 1;

/**
 * Flowers are ordered in for each bouquet, so they always take two days. This
 * used to depend on each flower product's own lead time, which defaults to one
 * day, so a bouquet added in the admin could be booked for tomorrow.
 */
export const BOUQUET_LEAD_DAYS = 2;

/** Statuses that hold a delivery slot for good. */
const BOOKED: OrderStatus[] = ["PAID", "PROCESSING", "FULFILLED", "SHIPPED", "DELIVERED"];

/**
 * An unpaid order holds its slot only briefly: an abandoned checkout must not
 * block one of four slots for long, and almost everyone who pays does so
 * within minutes. The Stripe session expires inside this window
 * (actions/checkout.ts), so nobody can pay for a slot that is no longer held.
 */
export const PENDING_HOLD_MINUTES = 45;

/**
 * Unpaid orders that still hold a delivery slot and their stock: a checkout
 * opened in the last 45 minutes, or one held for review after Stripe charged an
 * amount that didn't match. That one has been paid, so it holds its slot until
 * the owner settles it, however long that takes.
 */
export function heldPendingWhere(now: Date = new Date()): Prisma.OrderWhereInput {
  return {
    status: "PENDING",
    OR: [
      { createdAt: { gte: new Date(now.getTime() - PENDING_HOLD_MINUTES * 60000) } },
      { timeline: { some: { label: "Payment amount mismatch" } } },
    ],
  };
}

/** How far ahead we search for an open day before giving up. */
const SEARCH_DAYS = 60;

export type DeliveryCapacity = {
  weekdayCapacity: number;
  weekendCapacity: number;
  /**
   * Days the studio is closed ("YYYY-MM-DD", Toronto). Treated as full, so no
   * local delivery, same-day run or pickup lands on them; Christmas Day used to
   * be bookable with full capacity. Courier shipping is not affected.
   */
  closedDates?: string[];
  /**
   * "No delivery before" ("YYYY-MM-DD", Toronto; empty when off). The owner
   * sets it when the coming days are taken by work the site cannot see, such as
   * custom baskets. Days before it have no capacity, like a day that filled
   * up, so the customer reads "fully booked" and not "closed".
   */
  notBefore?: string;
};

/** Is this day held back by the owner's "no delivery before" date? */
export function isHeld(ymd: string, cap: Pick<DeliveryCapacity, "notBefore">): boolean {
  return !!cap.notBefore && ymd < cap.notBefore;
}

export function isClosed(ymd: string, cap: Pick<DeliveryCapacity, "closedDates">): boolean {
  return cap.closedDates?.includes(ymd) ?? false;
}

export function isWeekend(ymd: string): boolean {
  const [y, m, d] = ymd.split("-").map(Number);
  const day = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return day === 0 || day === 6;
}

export function capacityFor(ymd: string, cap: DeliveryCapacity): number {
  if (isClosed(ymd, cap) || isHeld(ymd, cap)) return 0;
  return isWeekend(ymd) ? cap.weekendCapacity : cap.weekdayCapacity;
}

/** Local deliveries already booked per Toronto day, from `fromYmd` for `days` days. */
export async function bookedLocalDeliveries(
  fromYmd: string,
  days = SEARCH_DAYS,
  now: Date = new Date()
): Promise<Map<string, number>> {
  const start = parseStoreDate(fromYmd);
  const end = parseStoreDate(addStoreDays(fromYmd, days));
  if (!start || !end) return new Map();
  const halfDay = 12 * 60 * 60 * 1000;

  const where: Prisma.OrderWhereInput = {
    deliveryMethod: { in: LOCAL_METHODS },
    // Dates are stored at Toronto noon; the half-day margin keeps a date an
    // admin typed at midnight inside the right bucket.
    deliveryDate: { gte: new Date(start.getTime() - halfDay), lt: new Date(end.getTime() + halfDay) },
    OR: [{ status: { in: BOOKED } }, heldPendingWhere(now)],
  };
  const rows = await prisma.order.findMany({ where, select: { deliveryDate: true } });

  const booked = new Map<string, number>();
  for (const r of rows) {
    if (!r.deliveryDate) continue;
    const ymd = storeYmd(r.deliveryDate);
    booked.set(ymd, (booked.get(ymd) ?? 0) + 1);
  }
  return booked;
}

export function isFull(ymd: string, booked: Map<string, number>, cap: DeliveryCapacity): boolean {
  return (booked.get(ymd) ?? 0) >= capacityFor(ymd, cap);
}

/** The first day on or after `earliest` with room, or null if none within the search window. */
export function firstOpenDay(
  earliest: string,
  booked: Map<string, number>,
  cap: DeliveryCapacity
): string | null {
  // Start at the hold date, so a hold set far ahead does not use up the search
  // window and read as "nothing available".
  const start = isHeld(earliest, cap) ? cap.notBefore! : earliest;
  for (let i = 0; i < SEARCH_DAYS; i++) {
    const day = addStoreDays(start, i);
    if (!isFull(day, booked, cap)) return day;
  }
  return null;
}

/** Full days in the window, so the checkout can warn before the customer submits. */
export function fullDays(
  from: string,
  booked: Map<string, number>,
  cap: DeliveryCapacity,
  days = 30
): string[] {
  const out: string[] = [];
  for (let i = 0; i < days; i++) {
    const day = addStoreDays(from, i);
    if (isFull(day, booked, cap)) out.push(day);
  }
  return out;
}

/**
 * The earliest day a scheduled local delivery could go out, before capacity.
 *
 * Assembly (the product lead time) and travel (the zone minimum) both have to
 * fit, and anything ordered after the daily handoff starts that clock
 * tomorrow. Bouquets are made to order, so they are never earlier than
 * BOUQUET_LEAD_DAYS out.
 *
 * Scheduled local delivery is never today either: today is the same-day
 * option, with its own cutoff, fee and window. Without this a basket with no
 * lead time could be booked for tonight at the cheaper standard rate.
 */
export function earliestScheduledDay({
  zone,
  leadTimeDays,
  hasBouquet,
  handoffCutoff,
  local = false,
  now = new Date(),
}: {
  zone: Pick<DeliveryZone, "minLeadDays">;
  leadTimeDays: number;
  hasBouquet: boolean;
  handoffCutoff: string;
  local?: boolean;
  now?: Date;
}): string {
  const pastCutoff = storeMinutesOfDay(now) >= cutoffMinutes(handoffCutoff);
  const lead = Math.max(
    leadTimeDays,
    zone.minLeadDays,
    hasBouquet ? BOUQUET_LEAD_DAYS : local ? 1 : 0
  );
  return addStoreDays(storeYmd(now), lead + (pastCutoff ? 1 : 0));
}

/**
 * The earliest day a courier order can arrive while the owner's hold is on.
 *
 * Shipped orders take no slot on our route, so capacity never applied to them,
 * but a hold means nothing is packed before that day (owner's rule, 17 Dec
 * 2026: no order of any kind for the held days). The parcel leaves on the hold
 * date at the earliest and then needs the zone's travel time.
 */
export function earliestShippedDay(
  earliest: string,
  zone: Pick<DeliveryZone, "minLeadDays">,
  cap: Pick<DeliveryCapacity, "notBefore">,
  now: Date = new Date()
): string {
  if (!isHeld(storeYmd(now), cap)) return earliest;
  const held = addStoreDays(cap.notBefore!, zone.minLeadDays);
  return held > earliest ? held : earliest;
}

/**
 * The earliest pickup day, or null when the bag can be collected as usual.
 *
 * Pickup has no travel, so standard baskets keep their existing pickup terms.
 * Only a bag that needs more than the standard preparation gets a floor: a
 * two-day bouquet cannot be collected tomorrow just because nobody drives it.
 */
export function earliestPickupDay({
  leadTimeDays,
  hasBouquet,
  handoffCutoff,
  closedDates,
  notBefore,
  now = new Date(),
}: {
  leadTimeDays: number;
  hasBouquet: boolean;
  handoffCutoff: string;
  closedDates?: string[];
  /** The owner's "no delivery before" date; pickup waits for it too. */
  notBefore?: string;
  now?: Date;
}): string {
  // A standard bag can be collected today, but not once the day's orders have
  // closed: an order placed at 10:30 pm used to be able to book pickup for
  // that same night.
  const day =
    !hasBouquet && leadTimeDays <= STANDARD_LEAD_DAYS
      ? storeMinutesOfDay(now) >= cutoffMinutes(handoffCutoff)
        ? addStoreDays(storeYmd(now), 1)
        : storeYmd(now)
      : earliestScheduledDay({ zone: { minLeadDays: 0 }, leadTimeDays, hasBouquet, handoffCutoff, now });
  return nextOpenDay(isHeld(day, { notBefore }) ? notBefore! : day, { closedDates });
}

/** The first day on or after `ymd` the studio is open. */
export function nextOpenDay(ymd: string, cap: Pick<DeliveryCapacity, "closedDates">): string {
  let day = ymd;
  for (let i = 0; i < SEARCH_DAYS && isClosed(day, cap); i++) day = addStoreDays(day, 1);
  return day;
}

/**
 * Why same-day is off the table for this bag and zone, or null if it is offered.
 * Shared by the quote and the charge so they can never disagree.
 */
export function sameDayBlocker({
  zone,
  hasBouquet,
  leadTimeDays = 0,
  booked,
  cap,
  now = new Date(),
}: {
  zone: Pick<DeliveryZone, "sameDayCutoff">;
  hasBouquet: boolean;
  leadTimeDays?: number;
  booked: Map<string, number>;
  cap: DeliveryCapacity;
  now?: Date;
}): "no-same-day" | "past-cutoff" | "bouquet" | "lead-time" | "full" | null {
  if (!zone.sameDayCutoff) return "no-same-day";
  if (storeMinutesOfDay(now) >= cutoffMinutes(zone.sameDayCutoff)) return "past-cutoff";
  if (hasBouquet) return "bouquet";
  if (leadTimeDays > STANDARD_LEAD_DAYS) return "lead-time";
  if (isFull(storeYmd(now), booked, cap)) return "full";
  return null;
}

/**
 * When a same-day run arrives. Weekday runs go out after the working day;
 * weekends are spread through the day as the route allows.
 */
export function sameDayWindow(ymd: string, fr: boolean): string {
  if (isWeekend(ymd)) {
    return fr
      ? "en cours de journée, selon les commandes du jour"
      : "during the day, timing depends on that day's orders";
  }
  return fr ? "entre 19 h et 23 h" : "between 7 and 11 pm";
}

/** Which of these products are bouquets. */
export async function bouquetProductIds(productIds: string[]): Promise<Set<string>> {
  if (!productIds.length) return new Set();
  const rows = await prisma.productCollection.findMany({
    where: { productId: { in: productIds }, collection: { slug: BOUQUET_COLLECTION_SLUG } },
    select: { productId: true },
  });
  return new Set(rows.map((r) => r.productId));
}
