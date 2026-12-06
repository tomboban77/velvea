import { describe, expect, it } from "vitest";
import { buildMerchantFeed, feedEligible, type MerchantFeedProduct } from "@/lib/merchant-feed";

const ORIGIN = "https://www.velvea.ca";

function product(over: Partial<MerchantFeedProduct> = {}): MerchantFeedProduct {
  return {
    id: "prod1",
    slug: "golden-hour-box",
    name: { en: "Golden Hour Box", fr: "Coffret Heure Dorée" },
    description: { en: "Coffee & treats.\n\nPacked by hand.", fr: "Café et gâteries." },
    priceCents: 12900,
    compareAtCents: null,
    inventory: null,
    leadTimeDays: 1,
    shippable: true,
    images: [{ url: "https://res.cloudinary.com/x/a.jpg" }, { url: "https://res.cloudinary.com/x/b.jpg" }],
    variants: [],
    ...over,
  };
}

describe("merchant feed eligibility", () => {
  it("lists shippable products and leaves local-only ones out", () => {
    expect(feedEligible(product(), "en")).toBe(true);
    expect(feedEligible(product({ shippable: false }), "en")).toBe(false);
  });

  it("needs an image", () => {
    expect(feedEligible(product({ images: [] }), "en")).toBe(false);
  });

  it("keeps untranslated products out of the French feed only", () => {
    const untranslated = product({ name: { en: "Golden Hour Box", fr: "Golden Hour Box" } });
    expect(feedEligible(untranslated, "en")).toBe(true);
    expect(feedEligible(untranslated, "fr")).toBe(false);
  });
});

describe("buildMerchantFeed", () => {
  it("writes one item with the fields Merchant Center needs", () => {
    const feed = buildMerchantFeed([product()], { locale: "en", origin: ORIGIN });
    expect(feed.match(/<item>/g)).toHaveLength(1);
    expect(feed).toContain("<g:id>prod1</g:id>");
    expect(feed).toContain("<title>Golden Hour Box</title>");
    expect(feed).toContain("<description>Coffee &amp; treats. Packed by hand.</description>");
    expect(feed).toContain(`<link>${ORIGIN}/products/golden-hour-box</link>`);
    expect(feed).toContain("<g:image_link>https://res.cloudinary.com/x/a.jpg</g:image_link>");
    expect(feed).toContain("<g:additional_image_link>https://res.cloudinary.com/x/b.jpg</g:additional_image_link>");
    expect(feed).toContain("<g:price>129.00 CAD</g:price>");
    expect(feed).toContain("<g:availability>in_stock</g:availability>");
    expect(feed).toContain("<g:identifier_exists>no</g:identifier_exists>");
    expect(feed).toContain("<g:shipping_label>ship_regular</g:shipping_label>");
    expect(feed).not.toContain("sale_price");
  });

  it("uses the French name and the /fr link in the French feed", () => {
    const feed = buildMerchantFeed([product()], { locale: "fr", origin: ORIGIN });
    expect(feed).toContain("<title>Coffret Heure Dorée</title>");
    // Its own id: the same id in both feeds made Merchant Center merge them.
    expect(feed).toContain("<g:id>prod1-fr</g:id>");
    expect(feed).not.toContain("<g:id>prod1</g:id>");
    expect(feed).toContain(`<link>${ORIGIN}/fr/products/golden-hour-box</link>`);
  });

  it("never lists a local-only product", () => {
    const feed = buildMerchantFeed([product({ shippable: false })], { locale: "en", origin: ORIGIN });
    expect(feed).not.toContain("<item>");
  });

  it("labels two-day products for their own handling time", () => {
    const feed = buildMerchantFeed([product({ leadTimeDays: 2 })], { locale: "en", origin: ORIGIN });
    expect(feed).toContain("<g:shipping_label>ship_2day</g:shipping_label>");
  });

  it("lists a product with variants once, at the price the page shows first", () => {
    const feed = buildMerchantFeed(
      [
        product({
          priceCents: 9900,
          variants: [
            { label: { en: "Newborn", fr: "Naissance" }, priceCents: 12900, compareAtCents: null, inStock: true },
            { label: { en: "6 months", fr: "6 mois" }, priceCents: 13900, compareAtCents: null, inStock: true },
          ],
        }),
      ],
      { locale: "en", origin: ORIGIN }
    );
    expect(feed.match(/<item>/g)).toHaveLength(1);
    expect(feed).toContain("<title>Golden Hour Box</title>");
    expect(feed).toContain("<g:price>129.00 CAD</g:price>");
    expect(feed).not.toContain("Newborn");
  });

  it("states the regular price and the sale price when the product is discounted", () => {
    const feed = buildMerchantFeed([product({ priceCents: 9900, compareAtCents: 12900 })], { locale: "en", origin: ORIGIN });
    expect(feed).toContain("<g:price>129.00 CAD</g:price>");
    expect(feed).toContain("<g:sale_price>99.00 CAD</g:sale_price>");
  });

  it("marks sold-out products out of stock instead of dropping them", () => {
    const feed = buildMerchantFeed([product({ inventory: 0 })], { locale: "en", origin: ORIGIN });
    expect(feed).toContain("<g:availability>out_of_stock</g:availability>");
  });
});
