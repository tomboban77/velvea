/**
 * The rules around changing a product's price, kept free of I/O so they can be
 * tested on their own. `src/lib/actions/products.ts` enforces them on the
 * server; the admin form only mirrors them to explain a refusal.
 *
 * Checkout charges whatever price is in the database, so the database is the
 * thing to protect: one wrong save and every order after it is undercharged.
 */

export type PricePoint = {
  /** Null for the product's own price; the size label for a variant's. */
  label: string | null;
  /** Null when this price did not exist before the save. */
  oldCents: number | null;
  newCents: number;
};

export type PriceSnapshot = {
  priceCents: number;
  variants: { id: string; priceCents: number }[];
};

export type PriceInput = {
  priceCents: number;
  variants: { id?: string | null; label: string; priceCents: number }[];
};

/**
 * Every price the save would set that differs from what is stored.
 *
 * A variant without a matching stored id counts as a new price, with no old
 * value. That closes the obvious way round a "changes only" rule: delete the
 * $200 size and add a $2 one with the same label.
 */
export function diffPrices(before: PriceSnapshot | null, after: PriceInput): PricePoint[] {
  const points: PricePoint[] = [];
  if (!before || before.priceCents !== after.priceCents) {
    points.push({
      label: null,
      oldCents: before ? before.priceCents : null,
      newCents: after.priceCents,
    });
  }
  const stored = new Map((before?.variants ?? []).map((v) => [v.id, v.priceCents]));
  for (const v of after.variants) {
    const old = v.id ? stored.get(v.id) : undefined;
    if (old === undefined) {
      points.push({ label: v.label || "Size", oldCents: null, newCents: v.priceCents });
    } else if (old !== v.priceCents) {
      points.push({ label: v.label || "Size", oldCents: old, newCents: v.priceCents });
    }
  }
  return points;
}

/** A cut deeper than this needs the admin's password again. */
export const LARGE_DROP_RATIO = 0.3;

/**
 * True for a cut of more than 30%. Integer maths: 0.7 * cents in floating
 * point puts a drop of exactly 30% on either side of the line at random.
 */
export function isLargeDrop(point: PricePoint): boolean {
  if (point.oldCents === null || point.oldCents <= 0) return false;
  return point.newCents * 10 < point.oldCents * 7;
}

export function hasLargeDrop(points: PricePoint[]): boolean {
  return points.some(isLargeDrop);
}

/** "Price" for the product's own, the size label otherwise. */
export function pointLabel(point: PricePoint): string {
  return point.label ?? "Price";
}
