/**
 * Content switches for the /corporate page, kept out of the page so changing a
 * season is a one-line edit.
 */

export type CorporateChapter = { type: "OCCASION" | "RECIPIENT" | "CATEGORY"; slug: string };

/**
 * The collections the corporate page sends buyers to, in display order. These
 * stand in for the printed catalogue a competitor offers as a PDF: every tile
 * reads its count, starting price and cover from the live collection, so it is
 * never out of date. A collection with no active products drops out on its own
 * (an empty collection is noindex, so we never link to one).
 */
export const CORPORATE_CHAPTERS: CorporateChapter[] = [
  { type: "OCCASION", slug: "holiday" },
  { type: "RECIPIENT", slug: "clients" },
  { type: "RECIPIENT", slug: "employees" },
  { type: "OCCASION", slug: "thank-you" },
  { type: "OCCASION", slug: "congratulations" },
  { type: "CATEGORY", slug: "gourmet" },
  { type: "CATEGORY", slug: "spa-wellness" },
];

export function chapterPath(c: { type: string; slug: string }): string {
  const base = c.type === "OCCASION" ? "occasions" : c.type === "RECIPIENT" ? "recipients" : "category";
  return `/${base}/${c.slug}`;
}

/** The recipient-list spreadsheet, one per language (UTF-8 with BOM so Excel keeps the accents). */
export const BULK_FORM = {
  en: "/corporate/velvea-bulk-order-form.csv",
  fr: "/corporate/velvea-bon-de-commande-groupe.csv",
} as const;

export type CorporateClient = {
  name: string;
  logo: string;
  /** Intrinsic pixel size of the file, for the aspect ratio. */
  width: number;
  height: number;
  /**
   * Height the logo is drawn at on /corporate, in CSS pixels. Set per logo so
   * a wide wordmark and a round emblem carry the same visual weight; a single
   * shared height makes the wordmark shout and the emblem vanish.
   */
  displayHeight: number;
};

/**
 * Companies Velvea has delivered corporate orders for, shown with their logo.
 * Only add a name here once the owner has confirmed the order and that the
 * company is happy to be named. Files live in public/corporate/clients/.
 */
export const CORPORATE_CLIENTS: CorporateClient[] = [
  {
    name: "Buckingham Steel Design Inc.",
    logo: "/corporate/clients/buckingham-steel-design.png",
    width: 164,
    height: 198,
    displayHeight: 84,
  },
  {
    name: "Dominus Group",
    logo: "/corporate/clients/dominus-group.webp",
    width: 320,
    height: 320,
    displayHeight: 80,
  },
  {
    name: "Growmint Technologies",
    logo: "/corporate/clients/growmint-technologies.png",
    width: 808,
    height: 192,
    displayHeight: 46,
  },
];

/** Past corporate orders we name in a line of text, without a logo. */
export const CORPORATE_CLIENTS_ALSO = ["Motorsport Games", "Kingstec"];
