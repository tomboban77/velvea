/**
 * Take baskets out of collections where they make no sense, and add the few
 * obvious tags that were missing (catalogue audit, 10 Dec 2026).
 *
 *   npm run collections:tidy            report only — shows what would change
 *   npm run collections:tidy -- --write apply
 *
 * Report-only by default because the local `.env` DATABASE_URL points at the
 * production database (same shape as `occasions:collections`).
 *
 * Most baskets had been given the same blanket set of tags whatever was in the
 * box, so a hamper with a Santa plush sat under Thank You and one with belly
 * butter sat under Sympathy and Clients. The rule applied here: a basket whose
 * contents name an occasion (a Happy Birthday cookie, a Happy Retirement card,
 * festive greenery) belongs to that occasion only, and a "what's inside" tag
 * needs more than one token item.
 *
 * Safe to re-run: a link that is already gone or already there is skipped.
 */
import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const WRITE = process.argv.includes("--write");

/** product slug -> collection slugs to unlink, with the reason. */
const REMOVE: Record<string, { from: string[]; why: string }> = {
  // Seasonal baskets in year-round occasions.
  "festive-holiday-gourmet-gift-box": {
    from: ["birthday", "anniversary", "housewarming", "congratulations", "thank-you"],
    why: "panettoncino, festive greenery, red box",
  },
  "winter-indulgence-gift-box": {
    from: ["anniversary", "wedding", "housewarming", "milestone-birthday", "coffee-tea", "spa-wellness"],
    why: "festive greenery; hot chocolate is not coffee or tea; one candle is not spa",
  },
  "christmas-rose-gourmet-gift-basket": { from: ["thank-you", "congratulations"], why: "Santa plush, Christmas mug" },
  "christmas-gourmet-treasures-gift-box": { from: ["thank-you", "congratulations"], why: "Christmas card, pine and berries" },
  "christmas-red-gold-gourmet-gift-box": { from: ["thank-you"], why: "Merry Christmas tag" },

  // An occasion is printed inside the box.
  "birthday-celebration-treat-box": {
    from: ["congratulations", "graduation", "new-job", "thank-you", "housewarming", "get-well", "thinking-of-you", "retirement"],
    why: "Happy Birthday cookie",
  },
  "birthday-bliss-gourmet-gift-hamper": { from: ["thank-you", "congratulations"], why: "birthday card" },
  "birthday-sweet-moments-gift-box": { from: ["thank-you", "congratulations"], why: "Happy Birthday card" },
  "slow-mornings-retirement-gift-basket": {
    from: ["birthday", "thank-you", "spa-wellness"],
    why: "Happy Retirement card; a candle is not spa",
  },
  "the-golden-years-retirement-gift-box": { from: ["thank-you"], why: "Happy Retirement card" },
  "home-sweet-home-kitchen-gift-hamper": {
    from: ["thank-you", "chocolate"],
    why: "Home Sweet Home card; one bag of truffles among kitchenware",
  },

  // Wrong audience.
  "premium-organic-spa-wellness-hamper": {
    from: ["sympathy", "anniversary", "clients", "employees"],
    why: "belly butter and baby soap: a gift for a mother-to-be",
  },
  "organic-spa-essentials-gift-hamper": {
    from: ["anniversary", "clients", "employees", "chocolate"],
    why: "belly butter and baby soap; a single chocolate bar",
  },
  "serenity-comfort-luxury-spa-hamper": {
    from: ["anniversary", "clients", "employees", "chocolate"],
    why: "mother's wellness oil, baby washcloths; a single chocolate bar",
  },
  "corporate-appreciation-gift-box": { from: ["sympathy"], why: "an appreciation box is not a condolence gift" },
  "love-you-always-gift-hamper": { from: ["wedding", "christmas", "holiday"], why: "\"I Love You\" balloon, heart teddy" },
  "rose-radiance-self-care-gift-crate": { from: ["clients", "employees"], why: "fragrance and body lotion are too personal for work" },
  "blush-bloom-luxury-spa-gift-basket": { from: ["clients", "employees"], why: "fragrance mist and body lotion are too personal for work" },
  "mom-s-cozy-care-basket": { from: ["a-friend"], why: "named for Mom" },

  // "What's inside" tags the contents do not back up.
  "blush-roses-beauty-crate": { from: ["chocolate"], why: "two KitKats in a makeup crate" },
  "cocoa-clementine-gift-basket": { from: ["gourmet"], why: "all chocolate bars" },

  // Added to Retirement by an earlier run of this script, then cut: general
  // hampers with nothing that says retirement, and the page is kept to five.
  "golden-hour-coffee-gourmet-gift-box": { from: ["retirement"], why: "general hamper; Retirement kept to five" },
  "heartfelt-gourmet-gift-basket": { from: ["retirement"], why: "general hamper; Retirement kept to five" },
  "european-grand-collection-gift-basket": { from: ["retirement"], why: "general hamper; Retirement kept to five" },
};

/** product slug -> collection slugs to link (appended at the end of each). */
const ADD: Record<string, string[]> = {
  // Had no occasion and no category at all.
  "blush-bliss-beauty-gift-box": ["birthday", "just-because", "mothers-day", "spa-wellness", "chocolate"],
  // Had no occasion and no recipient.
  "golden-signature-luxury-gift-hamper": ["for-her", "birthday", "anniversary", "valentines", "mothers-day", "milestone-birthday"],
  // Red roses and romance that were missing from Valentine's Day.
  "crimson-ivory-rose-bouquet": ["valentines"],
  "chocolate-rose-garden-crate": ["valentines"],
  "eternal-devotion-luxury-gift-box": ["valentines", "luxury"],
  // Father's Day held one draft, so the page was empty.
  "the-gentleman-s-grooming-gift-box": ["fathers-day"],
  // Luxury held a single basket while these sat at $399 and $439.
  "serenity-comfort-luxury-spa-hamper": ["luxury"],
  "rose-radiance-self-care-gift-crate": ["luxury"],
  // Replaces the birthday box that was padding these two.
  "the-bravo-box": ["graduation", "new-job", "retirement"],
  // Retirement was down to its two named baskets; the owner asked for five.
  // These are the closest fits with no other occasion printed inside: a
  // congratulations box, slow-morning coffee, and the larger tray a team chips
  // in for. Appended, so the two retirement baskets stay first on the page.
  "coffee-comfort-basket": ["retirement"],
  "the-gourmet-signature-gift-tray": ["retirement"],
};

async function main() {
  console.log(WRITE ? "Applying…" : "Report only — pass -- --write to apply.");

  const slugs = [...new Set([...Object.keys(REMOVE), ...Object.keys(ADD)])];
  const products = await prisma.product.findMany({
    where: { slug: { in: slugs } },
    select: { id: true, slug: true, status: true, collections: { select: { collectionId: true } } },
  });
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const collections = await prisma.collection.findMany({ select: { id: true, slug: true } });
  const colId = new Map(collections.map((c) => [c.slug, c.id]));

  let removed = 0;
  let added = 0;

  console.log("\n=== remove");
  for (const [slug, { from, why }] of Object.entries(REMOVE)) {
    const p = bySlug.get(slug);
    if (!p) {
      console.log(`  ! ${slug} — product not found`);
      continue;
    }
    const linked = new Set(p.collections.map((c) => c.collectionId));
    const todo = from.filter((c) => colId.has(c) && linked.has(colId.get(c)!));
    const unknown = from.filter((c) => !colId.has(c));
    if (unknown.length) console.log(`  ! ${slug} — no such collection: ${unknown.join(", ")}`);
    if (!todo.length) {
      console.log(`  ok    ${slug} — already clean`);
      continue;
    }
    console.log(`  -     ${slug}  ✕ ${todo.join(", ")}   (${why})`);
    removed += todo.length;
    if (WRITE) {
      await prisma.productCollection.deleteMany({
        where: { productId: p.id, collectionId: { in: todo.map((c) => colId.get(c)!) } },
      });
    }
  }

  console.log("\n=== add");
  for (const [slug, to] of Object.entries(ADD)) {
    const p = bySlug.get(slug);
    if (!p) {
      console.log(`  ! ${slug} — product not found`);
      continue;
    }
    if (p.status !== "ACTIVE") {
      console.log(`  skip  ${slug} — status ${p.status}`);
      continue;
    }
    const linked = new Set(p.collections.map((c) => c.collectionId));
    const unknown = to.filter((c) => !colId.has(c));
    if (unknown.length) console.log(`  ! ${slug} — no such collection: ${unknown.join(", ")}`);
    const todo = to.filter((c) => colId.has(c) && !linked.has(colId.get(c)!));
    if (!todo.length) {
      console.log(`  ok    ${slug} — already tagged`);
      continue;
    }
    console.log(`  +     ${slug}  → ${todo.join(", ")}`);
    added += todo.length;
    if (WRITE) {
      for (const c of todo) {
        const collectionId = colId.get(c)!;
        // Append: the existing order on each page was set by hand.
        const last = await prisma.productCollection.aggregate({ where: { collectionId }, _max: { position: true } });
        await prisma.productCollection.create({
          data: { productId: p.id, collectionId, position: (last._max.position ?? -1) + 1 },
        });
      }
    }
  }

  console.log(`\n${removed} link(s) ${WRITE ? "removed" : "to remove"}, ${added} ${WRITE ? "added" : "to add"}.`);
  console.log(
    WRITE
      ? "Done. Admin → Settings → Refresh storefront (or wait for the hourly revalidate)."
      : "Nothing written. Re-run with -- --write to apply."
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
