import { t } from "./i18n-content";
import { liveBadges } from "./badges";
import type { ProductCard } from "./queries";

export type ProductView = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  priceCents: number;
  compareAtCents: number | null;
  image: string | null;
  secondImage: string | null;
  rating: number;
  reviewCount: number;
  badges: string[];
  /** Inventory exhausted, or every variant marked out of stock. Cards disable add-to-bag. */
  soldOut: boolean;
  /** Comes in sizes, so it can only be added from the product page, with one chosen. */
  hasSizes: boolean;
};

export function toProductView(p: ProductCard, locale: string): ProductView {
  const soldOut =
    (p.inventory !== null && p.inventory <= 0) ||
    (p.variants.length > 0 && p.variants.every((v) => !v.inStock));
  return {
    soldOut,
    hasSizes: p.variants.length > 0,
    id: p.id,
    slug: p.slug,
    name: t(p.name, locale),
    tagline: t(p.tagline, locale),
    priceCents: p.priceCents,
    compareAtCents: p.compareAtCents,
    image: p.images[0]?.url ?? null,
    secondImage: p.images[1]?.url ?? null,
    rating: p.avgRating,
    reviewCount: p.reviewCount,
    badges: liveBadges(p.badges, p.createdAt),
  };
}
