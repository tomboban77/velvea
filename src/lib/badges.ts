/** How long a product carries the "new" badge after it is added. */
export const NEW_BADGE_DAYS = 6;

/**
 * The badges the storefront shows for a product.
 *
 * "new" is worked out from the date the product was added, never from the
 * stored list. It used to be a tick box in admin that nobody unticked, so by
 * Dec 2026 most of the catalogue was "new". A stored "new" is therefore
 * ignored, and the badge drops off by itself once the product is older than
 * NEW_BADGE_DAYS. It leads the list because cards show only the first badge.
 */
export function liveBadges(
  badges: string[] | null | undefined,
  createdAt: Date | string,
  now: Date = new Date()
): string[] {
  const rest = (badges ?? []).filter((b) => b !== "new");
  const ageMs = now.getTime() - new Date(createdAt).getTime();
  const isNew = ageMs >= 0 && ageMs <= NEW_BADGE_DAYS * 24 * 60 * 60 * 1000;
  return isNew ? ["new", ...rest] : rest;
}
