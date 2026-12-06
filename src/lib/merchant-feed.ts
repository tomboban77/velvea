import { t as tc } from "@/lib/i18n-content";
import { BRAND, absoluteUrl, hasFrench, productSoldOut } from "@/lib/seo";

/**
 * Google Merchant Center product feed (RSS 2.0 with the g: namespace).
 *
 * Merchant Center was first left to find products by crawling the site. That
 * listed every product twice (EN and FR under one id), took a variant label
 * ("Newborn (up to 9 lb)") as the product title, and applied the courier
 * shipping policy to baskets that cannot be shipped. This feed says exactly
 * what is for sale by courier instead:
 *
 *  - only `shippable` products. The account's shipping policy is courier-only,
 *    so a local-only basket or a bouquet in the feed would be advertised with
 *    a courier rate we do not offer;
 *  - one item per product, never per variant. The product page pre-selects
 *    the first variant and shows its price, and Google compares the feed
 *    price with the landing page, so the feed states that same price;
 *  - the French feed carries only products with a real French name, the same
 *    rule that decides whether the French page is indexable.
 *
 * `shipping_label` splits the two preparation times so Merchant Center can
 * give two-day baskets their own handling time.
 */

export type MerchantFeedLocale = "en" | "fr";

export type MerchantFeedProduct = {
  id: string;
  slug: string;
  name: unknown;
  tagline?: unknown;
  description?: unknown;
  priceCents: number;
  compareAtCents: number | null;
  inventory: number | null;
  leadTimeDays: number;
  shippable: boolean;
  images: { url: string }[];
  variants: { label: unknown; priceCents: number; compareAtCents: number | null; inStock: boolean }[];
};

export const SHIPPING_LABEL_REGULAR = "ship_regular";
export const SHIPPING_LABEL_TWO_DAY = "ship_2day";

const MAX_TITLE = 150;
const MAX_DESCRIPTION = 5000;
const MAX_EXTRA_IMAGES = 10;

function xml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** Descriptions are stored as plain text with blank lines; a feed wants one clean string. */
function plain(value: string, max: number): string {
  const text = value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

const money = (cents: number) => `${(cents / 100).toFixed(2)} CAD`;

/**
 * The French feed needs ids of its own. With the same id in both feeds,
 * Merchant Center treated the two entries as one product ("Item uploaded
 * through multiple feeds") even though the sources were set to different
 * languages, and whichever feed was read last took all 44 products from the
 * other (5 Dec 2026). English keeps the bare id so its listings are stable.
 */
export function feedItemId(productId: string, locale: MerchantFeedLocale): string {
  return locale === "fr" ? `${productId}-fr` : productId;
}

/** Products this feed may list for the given language. */
export function feedEligible(p: MerchantFeedProduct, locale: MerchantFeedLocale): boolean {
  if (!p.shippable) return false;
  if (p.images.length === 0) return false;
  if (!tc(p.name, locale)) return false;
  if (locale === "fr" && !hasFrench(p.name)) return false;
  return true;
}

function itemXml(p: MerchantFeedProduct, locale: MerchantFeedLocale, origin: string): string {
  // The price the product page shows on arrival: the first variant's when
  // there are variants, the base price otherwise.
  const shown = p.variants[0] ?? p;
  const onSale = shown.compareAtCents !== null && shown.compareAtCents > shown.priceCents;
  const name = tc(p.name, locale);
  const description = plain(tc(p.description, locale) || tc(p.tagline, locale) || name, MAX_DESCRIPTION);
  const [first, ...rest] = p.images;

  const lines = [
    `<g:id>${xml(feedItemId(p.id, locale))}</g:id>`,
    `<title>${xml(plain(name, MAX_TITLE))}</title>`,
    `<description>${xml(description)}</description>`,
    `<link>${xml(absoluteUrl(locale, `/products/${p.slug}`, origin))}</link>`,
    `<g:image_link>${xml(first.url)}</g:image_link>`,
    ...rest.slice(0, MAX_EXTRA_IMAGES).map((i) => `<g:additional_image_link>${xml(i.url)}</g:additional_image_link>`),
    `<g:availability>${productSoldOut(p) ? "out_of_stock" : "in_stock"}</g:availability>`,
    `<g:price>${money(onSale ? shown.compareAtCents! : shown.priceCents)}</g:price>`,
    ...(onSale ? [`<g:sale_price>${money(shown.priceCents)}</g:sale_price>`] : []),
    `<g:brand>${xml(BRAND)}</g:brand>`,
    `<g:condition>new</g:condition>`,
    // Hampers are assembled in the studio and carry no barcode of their own.
    // One component's GTIN must never stand in for the whole basket.
    `<g:identifier_exists>no</g:identifier_exists>`,
    `<g:product_type>${xml(locale === "fr" ? "Paniers-cadeaux" : "Gift Baskets")}</g:product_type>`,
    `<g:shipping_label>${p.leadTimeDays > 1 ? SHIPPING_LABEL_TWO_DAY : SHIPPING_LABEL_REGULAR}</g:shipping_label>`,
  ];
  return `    <item>\n${lines.map((l) => `      ${l}`).join("\n")}\n    </item>`;
}

export function buildMerchantFeed(products: MerchantFeedProduct[], opts: { locale: MerchantFeedLocale; origin: string }): string {
  const { locale, origin } = opts;
  const items = products.filter((p) => feedEligible(p, locale)).map((p) => itemXml(p, locale, origin));
  const title = locale === "fr" ? `${BRAND} : paniers-cadeaux expédiés au Canada` : `${BRAND}: gift baskets shipped across Canada`;
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">`,
    `  <channel>`,
    `    <title>${xml(title)}</title>`,
    `    <link>${xml(absoluteUrl(locale, "/", origin))}</link>`,
    `    <description>${xml(title)}</description>`,
    ...items,
    `  </channel>`,
    `</rss>`,
    ``,
  ].join("\n");
}
