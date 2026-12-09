/**
 * Swaps the Laurieri Scrocchi crackers out of the baskets that listed them,
 * one product at a time as the owner supplies the new photo (8 Dec 2026).
 *
 *   npx tsx --env-file=.env scripts/cracker-swap.ts            # report only
 *   npx tsx --env-file=.env scripts/cracker-swap.ts --apply    # write
 *
 * Runs against PRODUCTION (.env). Per product it rewrites the contents lines
 * that changed, the page wording that named the old items, and replaces the
 * first photo, and raises the price by the extra cost of the new items.
 *
 * - The contents line is matched on its exact current wording, so a later
 *   edit made in the admin stops the run instead of being overwritten.
 * - Idempotent: a second run reports everything as already done.
 * - The replaced photo stays in Cloudinary on purpose, so the swap can be
 *   undone by pointing the image row back at it.
 */
import { readFileSync } from "node:fs";
import { PrismaClient, type Prisma } from "@prisma/client";
import { v2 as cloudinary } from "cloudinary";

const APPLY = process.argv.includes("--apply");
const prisma = new PrismaClient();

type Bi = { en?: string; fr?: string };

type TextField = "description" | "seoDescription";

const CRACKERS: Bi = {
  en: "Our Finest Scalloped Crackers, Sea Salt & Black Pepper (185 g)",
  fr: "Craquelins dentelés Notre Excellence, sel de mer et poivre noir (185 g)",
};

const SWAPS: {
  slug: string;
  lines: { from: Bi; to: Bi }[];
  /** New contents lines, placed ahead of the line whose English text is `before`. */
  add?: { before: string; line: Bi }[];
  /** Contents lines for items that left the box, matched on exact wording. */
  remove?: Bi[];
  /**
   * Selling price in cents. The owner gave the extra cost of each new item
   * (9 Dec 2026) and the price goes up by exactly that. `from` is the price
   * the increase was worked out on; any other price stops the run.
   */
  price?: { from: number; to: number };
  /** Wording elsewhere on the page that named the item that left. */
  text?: { field: TextField; lang: "en" | "fr"; from: string; to: string }[];
  oldPublicIdPart: string;
  file: string;
}[] = [
  {
    slug: "royal-indulgence-gourmet-gift-box",
    lines: [
      {
        from: {
          en: "Laurieri Scrocchi Italian Thin Crackers with Sesame and Poppy Seeds",
          fr: "Craquelins fins italiens Scrocchi de Laurieri au sésame et au pavot",
        },
        to: CRACKERS,
      },
    ],
    price: { from: 11999, to: 12149 }, // crackers +$1.50
    oldPublicIdPart: "kpylyhnn2s4sjy5eftbx",
    file: "import/images/canadianGormet.png",
  },
  {
    slug: "the-gourmet-indulgence-gift-hamper",
    lines: [
      {
        from: {
          en: "Laurieri Scrocchi Rosemary Crackers (175 g)",
          fr: "Craquelins Scrocchi au romarin Laurieri (175 g)",
        },
        to: CRACKERS,
      },
      {
        from: {
          en: "Artisan Gourmet Assorted Frolletti Cookies (200 g)",
          fr: "Biscuits assortis Frolletti Artisan Gourmet (200 g)",
        },
        to: {
          en: "Waterbridge All Gold Cookie Assortment (250 g)",
          fr: "Assortiment de biscuits Waterbridge All Gold (250 g)",
        },
      },
    ],
    // The Waterbridge box is an English biscuit assortment, and the crackers
    // are no longer the rosemary ones, so the page stops saying either.
    text: [
      { field: "description", lang: "en", from: "to Italian cookies, rosemary crackers,", to: "to English chocolate biscuits, sea salt and pepper crackers," },
      { field: "description", lang: "fr", from: "biscuits italiens, craquelins au romarin,", to: "biscuits anglais au chocolat, craquelins au sel de mer et au poivre," },
      { field: "seoDescription", lang: "en", from: "Italian cookies", to: "English biscuits" },
      { field: "seoDescription", lang: "fr", from: "biscuits italiens", to: "biscuits anglais" },
    ],
    oldPublicIdPart: "dpdpref7ltxwdnmlu0ws",
    file: "import/images/corp4.png",
  },
  {
    // Second photo for the same hamper (9 Dec 2026), now dressed with flowers
    // and greenery. They are artificial and the page has to say so. The line
    // must not read as "fresh/decorative flowers", "bouquet" or "floral
    // accents": src/lib/flowers.ts would then show the fresh-flower notice.
    slug: "the-gourmet-indulgence-gift-hamper",
    lines: [],
    add: [
      {
        before: "Elegant gift box with decorative wrapping and satin ribbon",
        line: {
          en: "Artificial flowers and greenery for presentation",
          fr: "Fleurs et feuillage artificiels pour la présentation",
        },
      },
    ],
    text: [
      {
        field: "description", lang: "en",
        from: "Any substitutions will be of comparable quality and value.",
        to: "Any substitutions will be of comparable quality and value. The flowers and greenery in the box are artificial.",
      },
      {
        field: "description", lang: "fr",
        from: "Toute substitution sera de qualité et de valeur comparables.",
        to: "Toute substitution sera de qualité et de valeur comparables. Les fleurs et le feuillage du coffret sont artificiels.",
      },
    ],
    // The breadsticks are in neither new photo; the owner confirmed they are out.
    remove: [
      {
        en: "Artisan Gourmet Rosemary Grissini Breadsticks (125 g)",
        fr: "Gressins au romarin Artisan Gourmet (125 g)",
      },
    ],
    price: { from: 11999, to: 12949 }, // crackers +$1.50, cookies +$5, flowers and greenery +$3
    oldPublicIdPart: "c01dvrqn2xzoqkvsw6m8",
    file: "import/images/corp4.png",
  },
  {
    slug: "italian-gourmet-celebration-gift-hamper",
    lines: [
      {
        from: {
          en: "Laurieri Scrocchi Truffle Crackers (175 g)",
          fr: "Craquelins Scrocchi à la truffe Laurieri (175 g)",
        },
        to: CRACKERS,
      },
    ],
    // Nothing in the box is truffle-flavoured any more.
    text: [
      { field: "description", lang: "en", from: "aromatic truffle crackers", to: "sea salt and pepper crackers" },
      { field: "description", lang: "fr", from: "les craquelins à la truffe,", to: "les craquelins au sel de mer et au poivre," },
      { field: "seoDescription", lang: "en", from: "truffle crackers", to: "savoury crackers" },
      { field: "seoDescription", lang: "fr", from: "craquelins à la truffe", to: "craquelins salés" },
      // The photo is dressed with flowers and greenery; same artificial note
      // as the Gourmet Indulgence hamper, same wording rule (see above).
      {
        field: "description", lang: "en",
        from: "The sparkling drink is alcohol-free (0.0% alcohol).",
        to: "The sparkling drink is alcohol-free (0.0% alcohol). The flowers and greenery in the box are artificial.",
      },
      {
        field: "description", lang: "fr",
        from: "La boisson mousseuse est sans alcool (0,0 % d'alcool).",
        to: "La boisson mousseuse est sans alcool (0,0 % d'alcool). Les fleurs et le feuillage du coffret sont artificiels.",
      },
    ],
    add: [
      {
        before: "Premium cream gift box with decorative wrapping and purple satin ribbon",
        line: {
          en: "Artificial flowers and greenery for presentation",
          fr: "Fleurs et feuillage artificiels pour la présentation",
        },
      },
    ],
    price: { from: 13999, to: 14449 }, // crackers +$1.50, flowers and greenery +$3
    oldPublicIdPart: "cyvcgulujpeykmyu5f0b",
    file: "import/images/corp5.png",
  },
];

async function main() {
  const problems: string[] = [];
  const writes: (() => Promise<unknown>)[] = [];
  const uploads: { imageId: string; file: string }[] = [];

  for (const s of SWAPS) {
    const p = await prisma.product.findUnique({
      where: { slug: s.slug },
      include: { images: { orderBy: { position: "asc" } }, variants: { select: { id: true } } },
    });
    if (!p) {
      problems.push(`${s.slug}: product not found`);
      continue;
    }
    console.log(`\n${s.slug}`);

    const data: Prisma.ProductUpdateInput = {};
    const contents = ((p.contents as Bi[] | null) ?? []).map((c) => ({ ...c }));
    for (const l of s.lines) {
      if (contents.some((c) => c.en === l.to.en && c.fr === l.to.fr)) {
        console.log(`  done   contents line (${l.to.en})`);
        continue;
      }
      const i = contents.findIndex((c) => c.en === l.from.en && c.fr === l.from.fr);
      if (i < 0) problems.push(`${s.slug}: contents line "${l.from.en}" not found as written`);
      else {
        contents[i] = { ...l.to };
        data.contents = contents as Prisma.InputJsonValue;
        console.log(`  CHANGE contents[${i}]\n      - ${l.from.en} / ${l.from.fr}\n      + ${l.to.en} / ${l.to.fr}`);
      }
    }

    for (const a of s.add ?? []) {
      if (contents.some((c) => c.en === a.line.en)) {
        console.log(`  done   contents line (${a.line.en})`);
        continue;
      }
      const i = contents.findIndex((c) => c.en === a.before);
      if (i < 0) problems.push(`${s.slug}: contents line "${a.before}" not found as written`);
      else {
        contents.splice(i, 0, { ...a.line });
        data.contents = contents as Prisma.InputJsonValue;
        console.log(`  ADD    contents[${i}]\n      + ${a.line.en} / ${a.line.fr}`);
      }
    }

    for (const r of s.remove ?? []) {
      const i = contents.findIndex((c) => c.en === r.en && c.fr === r.fr);
      // Gone and not reworded: an English line that survives with other French
      // (or the reverse) is a later admin edit, so it stops the run instead.
      if (i < 0 && !contents.some((c) => c.en === r.en || c.fr === r.fr)) console.log(`  done   contents line removed (${r.en})`);
      else if (i < 0) problems.push(`${s.slug}: contents line "${r.en}" not found as written`);
      else {
        contents.splice(i, 1);
        data.contents = contents as Prisma.InputJsonValue;
        console.log(`  REMOVE contents[${i}]\n      - ${r.en} / ${r.fr}`);
      }
    }

    if (s.price) {
      if (p.variants.length) problems.push(`${s.slug}: has variants, price needs a manual look`);
      else if (p.priceCents === s.price.to) console.log("  done   price");
      else if (p.priceCents === s.price.from) {
        data.priceCents = s.price.to;
        console.log(`  CHANGE price\n      - $${(s.price.from / 100).toFixed(2)}\n      + $${(s.price.to / 100).toFixed(2)}`);
      } else problems.push(`${s.slug} price: expected ${s.price.from}, found ${p.priceCents}`);
    }

    const text: Partial<Record<TextField, Bi>> = {};
    for (const t of s.text ?? []) {
      const cur = (text[t.field] ??= { ...((p[t.field] as Bi | null) ?? {}) });
      const v = cur[t.lang] ?? "";
      const label = `${t.field}.${t.lang}`;
      if (v.includes(t.to)) console.log(`  done   ${label}`);
      else if (v.includes(t.from)) {
        cur[t.lang] = v.replace(t.from, t.to);
        data[t.field] = cur as Prisma.InputJsonValue;
        console.log(`  CHANGE ${label}\n      - ${t.from}\n      + ${t.to}`);
      } else problems.push(`${s.slug} ${label}: expected "${t.from}"`);
    }
    if (Object.keys(data).length) writes.push(() => prisma.product.update({ where: { id: p.id }, data }));

    const img = p.images[0];
    if (!img) problems.push(`${s.slug}: no image row`);
    else if (!img.url.includes(s.oldPublicIdPart)) console.log("  done   image (already replaced)");
    else {
      readFileSync(s.file); // fail now, not mid-run, if the file is missing
      uploads.push({ imageId: img.id, file: s.file });
      console.log(`  CHANGE image\n      - ${img.url}\n      + upload of ${s.file}`);
    }
  }

  if (problems.length) {
    console.log("\nStopped, nothing written:");
    for (const m of problems) console.log("  " + m);
    process.exitCode = 1;
    return;
  }
  const pending = writes.length + uploads.length;
  console.log(`\n${pending} change(s) to make.`);
  if (!APPLY) {
    if (pending) console.log("Report only. Re-run with --apply to write.");
    return;
  }

  // Upload first: if Cloudinary refuses, no database row has moved yet.
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
  for (const u of uploads) {
    // Same folder and transformation as the admin uploader (src/lib/cloudinary.ts).
    const res = await cloudinary.uploader.upload(u.file, {
      folder: "velvea/products",
      resource_type: "image",
      transformation: [{ quality: "auto", fetch_format: "auto" }],
    });
    console.log(`Uploaded ${u.file} -> ${res.secure_url}`);
    writes.push(() =>
      prisma.productImage.update({
        where: { id: u.imageId },
        data: { url: res.secure_url, publicId: res.public_id, width: res.width, height: res.height },
      }),
    );
  }
  for (const w of writes) await w();
  console.log("Written.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
