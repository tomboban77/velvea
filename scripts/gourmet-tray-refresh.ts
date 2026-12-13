/**
 * Refreshes The Gourmet Signature Gift Tray to the owner's new photo and item
 * list (13 Dec 2026): Excelcium pralines replace the Purdys box, the crackers
 * are named, Handfuel cashews join, and the selling price drops to $175.
 *
 *   npx tsx --env-file=.env scripts/gourmet-tray-refresh.ts            # report only
 *   npx tsx --env-file=.env scripts/gourmet-tray-refresh.ts --apply    # write
 *
 * Runs against PRODUCTION (.env).
 *
 * - Every change is matched on the exact live wording or price it replaces,
 *   so a later edit made in the admin stops the run instead of being lost.
 * - Idempotent: a second run reports everything as already done.
 * - The replaced photo stays in Cloudinary on purpose, so the change can be
 *   undone by pointing the image row back at it.
 */
import { readFileSync } from "node:fs";
import { PrismaClient, type Prisma } from "@prisma/client";
import { v2 as cloudinary } from "cloudinary";

const APPLY = process.argv.includes("--apply");
const prisma = new PrismaClient();

type Bi = { en?: string; fr?: string };
type TextField = "description" | "seoDescription" | "care";

const SLUG = "the-gourmet-signature-gift-tray";
const FILE = "import/images/hamperprice.png";
const OLD_PUBLIC_ID_PART = "mhi2j50mmttmvwmdrv6p";
const PRICE = { from: 21999, to: 17500 };

const OLD_CONTENTS: Bi[] = [
  { en: "Purdys Chocolatier Classics Gift Box (16 pieces)", fr: "Coffret Classiques Purdys Chocolatier (16 morceaux)" },
  { en: "Lindt LINDOR Milk Chocolate Truffles (150 g)", fr: "Truffes au chocolat au lait Lindt LINDOR (150 g)" },
  { en: "Walkers Pure Butter Shortbread Fingers (150 g)", fr: "Sablés écossais pur beurre Walkers (150 g)" },
  { en: "St. Dalfour Wild Blueberry Fruit Spread (225 mL)", fr: "Tartinade de bleuets sauvages St. Dalfour (225 mL)" },
  { en: "Ferrero Rocher Chocolates (gift pack)", fr: "Chocolats Ferrero Rocher (emballage-cadeau)" },
  { en: "Colavita Extra Virgin Olive Oil (250 mL)", fr: "Huile d'olive extra vierge Colavita (250 mL)" },
  { en: "Gourmet Tomato & Basil Bruschetta (about 200 g)", fr: "Bruschetta gourmande aux tomates et au basilic (environ 200 g)" },
  { en: "Premium Italian Rosemary Crackers (1 package)", fr: "Craquelins italiens au romarin haut de gamme (1 paquet)" },
  { en: "Elegant dark wooden gift tray with champagne satin ribbon", fr: "Élégant plateau-cadeau en bois foncé avec ruban satiné champagne" },
  { en: "Decorative gift filler and premium Velvea gift tag", fr: "Garniture décorative et étiquette-cadeau Velvea" },
  { en: "Complimentary personalized greeting card", fr: "Carte de vœux personnalisée offerte" },
];

// The owner's list, in the owner's order. The greeting card line was not on
// it but is kept: the card comes with every order and the description still
// promises it.
const NEW_CONTENTS: Bi[] = [
  { en: "Excelcium Tradition Chocolate Pralines (180 g)", fr: "Pralines au chocolat Excelcium Tradition (180 g)" },
  { en: "Lindt LINDOR Milk Chocolate Truffles (150 g)", fr: "Truffes au chocolat au lait Lindt LINDOR (150 g)" },
  { en: "Walkers Pure Butter Shortbread Fingers (150 g)", fr: "Sablés écossais pur beurre Walkers (150 g)" },
  { en: "St. Dalfour Wild Blueberry Fruit Spread (225 mL)", fr: "Tartinade de bleuets sauvages St. Dalfour (225 mL)" },
  { en: "Ferrero Rocher Fine Hazelnut Chocolates (gift pack)", fr: "Chocolats fins aux noisettes Ferrero Rocher (emballage-cadeau)" },
  { en: "Colavita Extra Virgin Olive Oil (250 mL)", fr: "Huile d'olive extra vierge Colavita (250 mL)" },
  { en: "Gourmet Tomato & Basil Bruschetta (200 g)", fr: "Bruschetta gourmande aux tomates et au basilic (200 g)" },
  { en: "La Mole Torinesi Artisan Rosemary Crackers (1 package)", fr: "Craquelins artisanaux au romarin Torinesi La Mole (1 paquet)" },
  { en: "Handfuel Spicy Dill Pickle Roasted Cashews (40 g)", fr: "Noix de cajou rôties Handfuel, cornichon à l'aneth épicé (40 g)" },
  { en: "Premium dark wooden gift tray", fr: "Plateau-cadeau haut de gamme en bois foncé" },
  { en: "Champagne-gold satin ribbon", fr: "Ruban satiné or champagne" },
  { en: "Elegant decorative gift filler and premium Velvea gift tag", fr: "Élégante garniture décorative et étiquette-cadeau Velvea" },
  { en: "Complimentary personalized greeting card", fr: "Carte de vœux personnalisée offerte" },
];

/** Wording elsewhere on the page that named what left, or missed what joined. */
const TEXT: { field: TextField; lang: "en" | "fr"; from: string; to: string }[] = [
  { field: "description", lang: "en", from: "premium Purdys chocolates", to: "Excelcium Tradition chocolate pralines" },
  {
    field: "description", lang: "en",
    from: "A selection of gourmet rosemary crackers, blueberry fruit spread, Italian olive oil and tomato basil bruschetta adds",
    to: "A selection of artisan rosemary crackers, blueberry fruit spread, Italian olive oil, tomato basil bruschetta and spicy dill pickle cashews adds",
  },
  { field: "description", lang: "fr", from: "aux chocolats Purdys,", to: "aux pralines au chocolat Excelcium Tradition," },
  {
    field: "description", lang: "fr",
    from: "d'huile d'olive italienne et de bruschetta aux tomates et au basilic vient",
    to: "d'huile d'olive italienne, de bruschetta aux tomates et au basilic et de noix de cajou épicées au cornichon à l'aneth vient",
  },
  { field: "seoDescription", lang: "en", from: "Lindt, Purdys, Ferrero Rocher", to: "Lindt, Excelcium, Ferrero Rocher" },
  { field: "seoDescription", lang: "fr", from: "Lindt, Purdys, Ferrero Rocher", to: "Lindt, Excelcium, Ferrero Rocher" },
  // Cashews are a new tree nut in the tray; the allergen line has to name them.
  { field: "care", lang: "en", from: "Contains tree nuts (hazelnuts),", to: "Contains tree nuts (hazelnuts, cashews)," },
  { field: "care", lang: "fr", from: "Contient des noix (noisettes),", to: "Contient des noix (noisettes, noix de cajou)," },
];

const same = (a: Bi[], b: Bi[]) => a.length === b.length && a.every((c, i) => c.en === b[i].en && c.fr === b[i].fr);

async function main() {
  const problems: string[] = [];
  const p = await prisma.product.findUnique({
    where: { slug: SLUG },
    include: { images: { orderBy: { position: "asc" } }, variants: { select: { id: true } } },
  });
  if (!p) throw new Error(`${SLUG}: product not found`);
  console.log(SLUG);

  const data: Prisma.ProductUpdateInput = {};
  const contents = (p.contents as Bi[] | null) ?? [];
  if (same(contents, NEW_CONTENTS)) console.log("  done   contents");
  else if (same(contents, OLD_CONTENTS)) {
    data.contents = NEW_CONTENTS as Prisma.InputJsonValue;
    console.log("  CHANGE contents");
    for (const c of OLD_CONTENTS) if (!NEW_CONTENTS.some((n) => n.en === c.en)) console.log(`      - ${c.en}`);
    for (const n of NEW_CONTENTS) if (!OLD_CONTENTS.some((c) => c.en === n.en)) console.log(`      + ${n.en} / ${n.fr}`);
  } else problems.push("contents: live list is neither the old one nor the new one (edited in the admin?)");

  if (p.variants.length) problems.push("has variants, price needs a manual look");
  else if (p.priceCents === PRICE.to) console.log("  done   price");
  else if (p.priceCents === PRICE.from) {
    data.priceCents = PRICE.to;
    console.log(`  CHANGE price\n      - $${(PRICE.from / 100).toFixed(2)}\n      + $${(PRICE.to / 100).toFixed(2)}`);
  } else problems.push(`price: expected ${PRICE.from}, found ${p.priceCents}`);

  const text: Partial<Record<TextField, Bi>> = {};
  for (const t of TEXT) {
    const cur = (text[t.field] ??= { ...((p[t.field] as Bi | null) ?? {}) });
    const v = cur[t.lang] ?? "";
    const label = `${t.field}.${t.lang}`;
    if (v.includes(t.to)) console.log(`  done   ${label}`);
    else if (v.includes(t.from)) {
      cur[t.lang] = v.replace(t.from, t.to);
      data[t.field] = cur as Prisma.InputJsonValue;
      console.log(`  CHANGE ${label}\n      - ${t.from}\n      + ${t.to}`);
    } else problems.push(`${label}: expected "${t.from}"`);
  }

  const img = p.images[0];
  let upload = false;
  if (!img) problems.push("no image row");
  else if (!img.url.includes(OLD_PUBLIC_ID_PART)) console.log("  done   image (already replaced)");
  else {
    readFileSync(FILE); // fail now, not mid-run, if the file is missing
    upload = true;
    console.log(`  CHANGE image\n      - ${img.url}\n      + upload of ${FILE}`);
  }

  if (problems.length) {
    console.log("\nStopped, nothing written:");
    for (const m of problems) console.log("  " + m);
    process.exitCode = 1;
    return;
  }
  const pending = (Object.keys(data).length ? 1 : 0) + (upload ? 1 : 0);
  console.log(`\n${pending} change(s) to make.`);
  if (!APPLY) {
    if (pending) console.log("Report only. Re-run with --apply to write.");
    return;
  }

  // Upload first: if Cloudinary refuses, no database row has moved yet.
  if (upload && img) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    });
    // Same folder and transformation as the admin uploader (src/lib/cloudinary.ts).
    const res = await cloudinary.uploader.upload(FILE, {
      folder: "velvea/products",
      resource_type: "image",
      transformation: [{ quality: "auto", fetch_format: "auto" }],
    });
    console.log(`Uploaded ${FILE} -> ${res.secure_url}`);
    await prisma.productImage.update({
      where: { id: img.id },
      data: { url: res.secure_url, publicId: res.public_id, width: res.width, height: res.height },
    });
  }
  if (Object.keys(data).length) await prisma.product.update({ where: { id: p.id }, data });
  console.log("Written.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
