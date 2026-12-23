/**
 * Publish customer reviews the owner collected outside the site (list supplied
 * 18 Nov 2026) as APPROVED reviews on their products.
 *
 *   npx tsx --env-file=.env scripts/import-reviews.ts            # report only
 *   npx tsx --env-file=.env scripts/import-reviews.ts --apply    # write
 *
 * Runs against PRODUCTION (.env). It only inserts Review rows and refreshes
 * Product.avgRating / reviewCount the same way the admin moderation action
 * does (recomputeProductRating in src/lib/actions/admin.ts).
 *
 * - The text is the customer's own wording, untouched.
 * - A rating with no comment is stored with an empty body; it counts toward
 *   the product's average and count, and the storefront queries
 *   (src/lib/queries.ts) leave it out of the listed reviews.
 * - `verified` stays false: none of these is tied to an order row on the site,
 *   and the badge means exactly that.
 * - Idempotent: a review with the same product, author and body is skipped,
 *   so later lists can be appended to REVIEWS and the script re-run.
 * - A product name that does not match exactly one product stops the run
 *   before anything is written.
 */
import { PrismaClient } from "@prisma/client";

const APPLY = process.argv.includes("--apply");

/** `date` (YYYY-MM-DD) is the day the customer left the review; without it the row keeps its insert time. */
type Row = { product: string; author: string; rating: number; body: string; date?: string };

/** 17:00 UTC is midday in Toronto in both EDT and EST, so the calendar day never slips. */
const toDate = (d: string) => new Date(`${d}T17:00:00Z`);

const REVIEWS: Row[] = [
  // First listed under Christmas Rose Gourmet Gift Basket; the owner corrected
  // the product on 20 Dec 2026 and the existing row was moved, not re-added.
  {
    product: "The Grand Artisan Gourmet Basket",
    author: "Alex Vincent",
    rating: 5, date: "2026-11-17",
    body: "Really happy with the gift hamper from velvea. Everything looked beautiful and the packaging was lovely. Would definitely recommend.",
  },
  { product: "Christmas Rose Gourmet Gift Basket", author: "Subin Panicker", rating: 5, date: "2026-11-17", body: "" },
  {
    product: "Canadian Gourmet Delights Gift Basket",
    author: "Rohan T George",
    rating: 5, date: "2026-11-11",
    body: "Everything went smoothly, and the service and hamper was really good. Very happy with the experience.",
  },
  {
    product: "Crimson & Ivory Rose Bouquet",
    author: "Malavika Madhu",
    rating: 5, date: "2026-11-04",
    body: "Ordered the Crimson & Ivory Rose Bouquet from Velvea and it was absolutely beautiful! The roses were fresh, the colours looked lovely together, and the arrangement was just perfect. Really happy with the purchase and would definitely order again!",
  },
  {
    product: "Rosé Radiance Gift Basket",
    author: "Nancy Ortiz",
    rating: 5, date: "2026-11-14",
    body: "Absolutely beautiful! The basket was thoughtfully put together, with great attention to detail and lovely presentation. Everything was wonderful, and the overall experience exceeded my expectations. You can truly tell how much care goes into every detail. Highly recommend Velvea! 🩷",
  },
  {
    product: "Heartfelt Gourmet Gift Basket",
    author: "Vera Williams",
    rating: 5, date: "2026-11-11",
    body: "The package was satisfactory. Delivery was on time. Staff was courteous. I recommend Velvea anytime",
  },
  {
    product: "Heartfelt Gourmet Gift Basket",
    author: "Zach",
    rating: 5, date: "2026-11-12",
    body: "Had a custom hamper made by Velvea, and it turned out better than expected! Beautifully arranged, exactly how I wanted it, and great customer service throughout. Really happy with the experience!",
  },
  { product: "Lavender Beauty Bloom Bouquet", author: "Emma Lecour", rating: 5, date: "2026-10-28", body: "" },
  { product: "Love You Always Gift Hamper", author: "ADARSH REDDY", rating: 5, date: "2026-11-04", body: "" },
  {
    product: "Golden Hour Coffee & Gourmet Gift Box",
    author: "angela binny",
    rating: 5, date: "2026-11-11",
    body: "Ordered the Golden Hour Coffee & Gourmet Gift Box for someone very special to me, and they absolutely loved it! Everything was beautifully packed, delivery was right on time, and the customer service was excellent. Really happy with the experience. Would definitely order again!",
  },
  // The list named this product "Thanksgiving Harvest Gourmet Basket", which
  // matches nothing. The owner confirmed (18 Nov 2026) it belongs on the
  // Thanksgiving Gratitude Basket. The customer's text still uses the old name.
  {
    product: "Thanksgiving Gratitude Basket",
    author: "Rony Boban",
    rating: 5, date: "2026-11-11",
    body: "Loved the Thanksgiving Harvest Gourmet Basket from Velvea! The basket was nicely arranged with a good selection of treats. Great service and everything arrived on time. Would definitely recommend!",
  },
  {
    product: "Love in Bloom",
    author: "Rosmi Srampickal",
    rating: 5, date: "2026-11-11",
    body: "Ordered the \"Love in Bloom\" hamper for our anniversary, and it was absolutely beautiful! The fresh flowers, chocolates and beauty products were perfectly arranged. My husband loved it! Delivery was on time, and the whole experience was great. Thank you, Velvea!",
  },
  {
    product: "Birthday Chocolate Bloom Box",
    author: "Steffy Johnson",
    rating: 5, date: "2026-11-04",
    body: "Ordered the Birthday Chocolate Bloom Box from Velvea, and it was absolutely beautiful! The chocolates were nicely arranged, the packaging was lovely, and it made such a special birthday gift. Really happy with it!",
  },
  {
    product: "Birthday Chocolate Bloom Box",
    author: "Dershan Varghese",
    rating: 5, date: "2026-10-28",
    body: "Bought the Birthday Chocolate Bloom Box from Velvea as a birthday gift, and absolutely loved it! The packaging was beautiful, everything was arranged so nicely, and it made the gift feel extra special. Really happy with my purchase. Would definitely recommend Velvea for gifting!",
  },
  {
    product: "Rose & Radiance Self-Care Gift Crate",
    author: "PRACHI PAL",
    rating: 5, date: "2026-11-04",
    body: "Got the rose and radiance self care gift crate for my friend’s birthday. She absolutely loved it. Highly recommended!!",
  },
  {
    product: "Rose & Radiance Self-Care Gift Crate",
    author: "Vahid Reza Niazmand",
    rating: 5, date: "2026-11-04",
    body: "Bought the Rose & Radiance Self-Care Gift Crate for my girlfriend, and she absolutely loved it! Everything was beautifully packed, and it made such a lovely gift. Really happy with the purchase!",
  },
  {
    product: "Rose and Glow Gift Basket",
    author: "Kevin Ho",
    rating: 5, date: "2026-11-04",
    body: "Got the Rose and Glow gift basket for my wife and she absolutely loved it. Definitely worth it!",
  },

  // Second list, supplied 18 Nov 2026. The owner confirmed these are real
  // customers; several ordered more than one product.
  // First listed under Christmas Rose Gourmet Gift Basket; the owner corrected
  // the product on 20 Dec 2026 and the existing row was moved, not re-added.
  { product: "Blush & Bloom Luxury Spa Gift Basket", author: "Jeslin Chacko", rating: 5, date: "2026-09-01", body: "Such a beautiful basket. Loved the presentation!" },
  { product: "Canadian Gourmet Delights Gift Basket", author: "Justin Spudic", rating: 5, date: "2026-09-03", body: "Nice selection of treats and lovely packaging." },
  { product: "Crimson & Ivory Rose Bouquet", author: "Ayush Dev", rating: 5, date: "2026-09-05", body: "The roses looked gorgeous. Really nice arrangement." },
  { product: "Rosé Radiance Gift Basket", author: "Michael Shaji", rating: 5, date: "2026-09-07", body: "Beautiful gift basket. Everything looked so pretty." },
  { product: "Heartfelt Gourmet Gift Basket", author: "Michael John", rating: 5, date: "2026-09-11", body: "Great variety of items. Very nicely packed." },
  { product: "Lavender Beauty Bloom Bouquet", author: "Michelle", rating: 5, date: "2026-09-12", body: "Loved the colours and the overall presentation!" },
  { product: "Love You Always Gift Hamper", author: "Amit Sharma", rating: 5, date: "2026-09-16", body: "Such a cute hamper. Really well put together." },
  { product: "Golden Hour Coffee & Gourmet Gift Box", author: "Jeslin Chacko", rating: 5, date: "2026-09-21", body: "Lovely combination of coffee and treats." },
  // Listed as "Thanksgiving Harvest Gourmet Basket": same mapping as above.
  { product: "Thanksgiving Gratitude Basket", author: "Justin Spudic", rating: 5, date: "2026-09-23", body: "Great hamper with a really nice selection." },
  { product: "Love in Bloom", author: "Ayush Dev", rating: 5, date: "2026-09-26", body: "Beautiful flowers and chocolates. Loved it!" },
  { product: "Birthday Chocolate Bloom Box", author: "Michael Shaji", rating: 5, date: "2026-10-02", body: "The chocolate arrangement looked fantastic." },
  { product: "Rose & Radiance Self-Care Gift Crate", author: "Michael John", rating: 5, date: "2026-10-10", body: "Such a thoughtful gift idea. Beautiful packaging." },
  { product: "Rose and Glow Gift Basket", author: "Michelle", rating: 5, date: "2026-10-14", body: "Absolutely lovely basket. Very elegant." },
  { product: "Canadian Gourmet Delights Gift Basket", author: "Amit Sharma", rating: 5, date: "2026-10-19", body: "Really nice assortment of goodies." },
  { product: "Birthday Chocolate Bloom Box", author: "Jeslin Chacko", rating: 5, date: "2026-11-01", body: "Simple, beautiful and perfect for gifting." },
  { product: "Heartfelt Gourmet Gift Basket", author: "Justin Spudic", rating: 5, date: "2026-11-05", body: "Beautifully arranged. Really liked the selection." },
  { product: "Christmas Rose Gourmet Gift Basket", author: "Ayush Dev", rating: 5, date: "2026-11-16", body: "Lovely Christmas gift idea. Looks amazing!" },

  // Third list, supplied 18 Nov 2026.
  { product: "Festive Holiday Gourmet Gift Box", author: "Emma Jacob", rating: 5, date: "2026-10-10", body: "Such a lovely holiday gift box! Beautifully packed with a really nice selection of treats." },
  { product: "The Gourmet Signature Gift Tray", author: "Rohan George", rating: 4, date: "2026-10-12", body: "Nice presentation and a good variety of goodies. Overall, a really nice gift." },
  { product: "Festive Holiday Gourmet Gift Box", author: "Rony Boban", rating: 4, date: "2026-10-13", body: "Really liked the festive packaging and selection. Everything looked neat and well put together." },
  { product: "The Gourmet Signature Gift Tray", author: "Karthika KG", rating: 4, date: "2026-09-17", body: "Loved how nicely everything was arranged. The tray looked elegant and made a lovely gift." },
  { product: "Christmas Gourmet Treasures Gift Box", author: "Subin Panicker", rating: 4, date: "2026-09-04", body: "A nice Christmas gift with a good mix of treats. Packaging was lovely too." },
  { product: "Love You Always Gift Hamper", author: "Tojo Zacharia", rating: 4, date: "2026-09-29", body: "Beautiful little hamper with a thoughtful selection of items. Really liked the overall presentation." },

  // Fourth list, supplied 18 Nov 2026 without product names; the owner picked the products.
  { product: "Love You Always Gift Hamper", author: "Jimiya", rating: 5, date: "2026-11-17", body: "Such a beautiful gift hamper! Loved the teddy bear, chocolates, and the little details that made it special. Everything was arranged so nicely, and the packaging looked lovely. A really sweet gift, and I'm very happy with it!" },
  { product: "Welcome Little Princess Baby Gift Box", author: "Chikku", rating: 5, date: "2026-11-01", body: "A lovely baby gift box. The little outfits are adorable, and I really liked the selection of baby essentials. Everything was arranged beautifully with such pretty packaging." },

  // Fifth list, supplied 22 Nov 2026 from the Google profile. Neither review
  // names a product; the owner said which basket each customer ordered. Dates
  // are the day the review was posted on Google, not the order date.
  { product: "Lavender Beauty Bloom Bouquet", author: "Jobin Thomas", rating: 5, date: "2026-11-21", body: "Really liked the hamper. The selection of goodies was great, and everything was packed so nicely. Thanks Team Velvea" },
  { product: "Little One Welcome Gift Box", author: "Bibin Shiji", rating: 5, date: "2026-11-19", body: "Got a custom hamper from Velvea and it turned out really nice. They included everything I asked for and were easy to deal with." },
  { product: "Blush & Bloom Luxury Spa Gift Basket", author: "Jimiya Jayan", rating: 5, date: "2026-11-19", body: "Absolutely loved the gift hamper! ❤️ Everything was beautifully arranged with so much attention to detail. From the packaging to the presentation, every little element was thoughtfully put together. You can truly see the effort, creativity, and passion behind the work. It made the gift feel even more special. Highly recommend for anyone looking to make their loved ones feel extra special! 💝" },
  { product: "Slow Mornings Retirement Gift Basket", author: "Nitin Sharma", rating: 5, date: "2026-11-21", body: "Had a custom hamper made by Velvea, and absolutely loved it! Beautifully put together, exactly what I wanted, and amazing stuff!! Highly recommend!" },
  // Emma Lecour left stars only on Google (28 Oct 2026). The owner added that
  // she also bought this hatbox; her earlier rating on the Lavender bouquet stays.
  { product: "Sweet & Savoury Snack Hatbox", author: "Emma Lecour", rating: 5, date: "2026-10-28", body: "" },

  // Sixth list, supplied 29 Nov 2026 from the Google profile. The owner said
  // which basket each goes on; Ricci's text calls hers a custom hamper.
  { product: "Love You Always Gift Hamper", author: "Ricci Tria", rating: 5, date: "2026-11-29", body: "Really happy with the custom hamper from Velvea ❤️. Loved the selection of chocolates and cookies, and it was so beautifully put together that it almost felt a shame to unwrap it. Would definitely order again! 🥹❤️" },
  { product: "Cozy New Beginnings Housewarming Basket", author: "Keshav Yadav", rating: 5, date: "2026-11-27", body: "Bought Cozy New Beginnings Housewarming Basket for my friend new house and they have absolutely loved it and my gifts kind of stand out amongst all of gifts they received which makes me really happy 😊 . Highly recommend for any kind of gifts 🎁" },

  // Seventh list, supplied 29 Nov 2026. The brand was typed "Velvéa"; stored in
  // the current spelling. Rosmy's text was drafted for her and went in only
  // after the owner confirmed she approved it (her row was stars only first).
  { product: "Christmas Red & Gold Gourmet Gift Box", author: "Cyril Zazharia", rating: 5, date: "2026-11-26", body: "Bought this gift box for Christmas. Loved the festive packaging and the beautiful presentation. Highly recommend Velvea!" },
  { product: "Christmas Red & Gold Gourmet Gift Box", author: "Rosmy Joseph", rating: 5, date: "2026-11-27", body: "Such a lovely Christmas gift box! Beautifully packed and thoughtfully put together. Really happy with it!" },

  // Eighth list, supplied 3 Dec 2026; the owner gave the review dates afterwards.
  { product: "Serenity & Comfort Luxury Spa Hamper", author: "Jeff Hope", rating: 5, date: "2026-11-30", body: "The hamper looks beautiful and great. Thanks" },
  { product: "Serenity & Comfort Luxury Spa Hamper", author: "Darren Sammy", rating: 5, date: "2026-11-30", body: "The organic items are really nicely mixed up and my client loved it. Definately recommend" },
  { product: "Royal Indulgence Gourmet Gift Box", author: "Subin Varghese", rating: 5, date: "2026-12-01", body: "Bought this as a chritsmas present for my friend and she loved it. Thanks Velvea" },

  // Ninth list, supplied 5 Dec 2026. Shradhdha's is from the Google profile
  // (posted 5 Dec, name shown there in lowercase); Thi's came from the owner
  // with the product, rating and date.
  { product: "Royal Indulgence Gourmet Gift Box", author: "Shradhdha Parekh", rating: 5, date: "2026-12-05", body: "Happy with my purchase from Velvea! Loved the selection of gourmet products, and the hamper was beautifully put together. Would definitely order again." },
  { product: "Gourmet Celebration Gift Hamper", author: "Thi Huynh", rating: 4, date: "2026-12-03", body: "Good work by velvea on my hamper. Would recommend to have more options on gourmet section." },

  // Tenth list, supplied 9 Dec 2026 from the Google profile (posted 8 Dec).
  // The owner said Jeff's order was this spa hamper. Stevin Mendez's review
  // from the same day was a custom hamper with no product, so it is only in
  // src/lib/google-reviews.ts.
  { product: "Serenity & Comfort Luxury Spa Hamper", author: "Jeff Foster", rating: 5, date: "2026-12-08", body: "Amazing experience! Designed a custom package for a client going out on maternity leave. Extremely helpful and responsive from our first conversation to delivery. I would highly recommend them" },

  // Eleventh list, supplied 10 Dec 2026 by the owner with product, rating and
  // date. Stevin Mendez's is a second order (a Christmas hamper for his aunt),
  // separate from his custom anniversary hamper in src/lib/google-reviews.ts.
  { product: "The Grand Indulgence Gourmet Gift Box", author: "Stevin Mendez", rating: 5, date: "2026-12-09", body: "I ordered a Christmas hamper for my aunt in Toronto, and she absolutely loved it! She was really happy with the variety of gourmet treats. So glad I chose Velvea. Would definitely recommend." },
  // Given as 4.5 stars. The rating column is whole stars, and the owner chose
  // to round down (10 Dec 2026) so the site never shows more than the customer gave.
  { product: "European Grand Collection Gift Basket", author: "Sangeerth", rating: 4, date: "2026-12-08", body: "Loved the selection of European treats and the way everything was put together. A lovely choice for gifting on special occasions. Would definitely order again." },

  // Twelfth list, supplied 13 Dec 2026 from the Google profile (posted that
  // day). The review names no product; the owner said the order, placed
  // 11 Dec, was this wedding basket. Google shows him as "Cyzac"; the owner
  // gave his name as Cyril Zazharia, the same customer as the earlier
  // Christmas Red & Gold review.
  { product: "The Ever After Wedding Gift Basket", author: "Cyril Zazharia", rating: 5, date: "2026-12-13", body: "I had a wonderful experience with Velvea Gift Hampers! I booked a special hamper for an important occasion, and they did an absolutely fantastic job. What I loved most was how beautifully they understood and incorporated both my taste and my partner’s preferences into the hamper. The attention to detail, thoughtful presentation, and personal touch made the whole experience even more special.\n\nHighly impressed with their service and creativity." },
  // Supplied the same day by the owner with product, rating and date: a second
  // order from the same customer as the row above. The owner typed it out with typos
  // and asked for them to be fixed (13 Dec 2026).
  { product: "The Golden Signature Gourmet Gift Box", author: "Cyril Zazharia", rating: 5, date: "2026-12-09", body: "Loved the Christmas hamper I bought from Velvea for my church function and everyone loved it. Highly recommend it." },

  // Thirteenth list, supplied 20 Dec 2026 from the Google profile. Neither
  // review names a product; the owner said which one each customer ordered.
  // Google shows the first as "JJMB"; she signs the review "Jen", and that
  // sign-off is part of her text. Dates are the day posted on Google, worked
  // out from "10 hours ago" and "21 hours ago" on a 20 Dec screenshot.
  { product: "The Grand Indulgence Gourmet Gift Box", author: "Jen", rating: 5, date: "2026-12-20", body: "I was thoroughly impressed with my experience with Velvea! The quality of the basket exceeded my expectations, the pricing was great, and delivery was incredibly fast. The exceptional customer service made the entire experience even better. I highly recommend Velvea and will definitely be ordering from them again!\n\nThank you!\nJen" },
  { product: "The Grand Artisan Gourmet Basket", author: "Tijo Zacharia", rating: 5, date: "2026-12-19", body: "Such a lovely Christmas hamper! Beautifully packed with a great selection of goodies. Really loved the little festive touches. Thank you so much!" },

  // Fourteenth list, supplied 21 Dec 2026 from the Google profile. A corporate
  // client posting from the company's Google account, so the author is the
  // name Google shows. The review names no product; the owner said they bought
  // this basket. Posted 21 Dec ("15 hours ago" on a screenshot sent late that day).
  { product: "Blush & Bliss Gift Basket", author: "Egemen Buckingham Steel Design Inc.", rating: 5, date: "2026-12-21", body: "The products were delivered wonderfully! They met all of our requests in a very short time. Great job, highly recommended!" },

  // Fifteenth list, supplied 23 Dec 2026 from the Google profile. Priyanka's
  // names the Blush & Bloom hamper; Matilda's names no product and the owner
  // said she ordered this housewarming basket. Dates are the day posted on
  // Google, worked out from "17 hours ago" and "10 mins ago" on screenshots
  // sent late morning on 23 Dec. "Realtor" is part of Matilda's Google name.
  { product: "Blush & Bloom Luxury Spa Gift Basket", author: "Priyanka Kaundal", rating: 5, date: "2026-12-22", body: "Got the Blush & Bloom hamper for my friend's birthday and she absolutely loved it! So glad I went with this one." },
  { product: "Cozy New Beginnings Housewarming Basket", author: "Matilda Nestoroska Realtor", rating: 5, date: "2026-12-23", body: "I ordered a gift basket and needed it very fast. Even though it is busy Christmas season, they managed to deliver it on time. My clients were impressed with the gift basket too. I love that I was able to choose my own price range, what I want in the basket, and they sent the picture of the product first, before delivering. Velvea stands out from all those online gift basket stores. Highly recommending it." },
];

/** Case, accents, "&" vs "and" and punctuation should not block a match. */
function norm(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

async function main() {
  const prisma = new PrismaClient();
  try {
    const products = await prisma.product.findMany({
      select: { id: true, slug: true, name: true, status: true, avgRating: true, reviewCount: true },
    });
    const byName = new Map<string, typeof products>();
    for (const p of products) {
      const en = (p.name as { en?: string } | null)?.en ?? "";
      const key = norm(en);
      byName.set(key, [...(byName.get(key) ?? []), p]);
    }

    const plan: { row: Row; productId: string; slug: string; exists: boolean; redateId: string | null }[] = [];
    const problems: string[] = [];
    for (const row of REVIEWS) {
      const hits = byName.get(norm(row.product)) ?? [];
      if (hits.length !== 1) {
        const near = products
          .map((p) => (p.name as { en?: string } | null)?.en ?? "")
          .filter((n) => norm(n).split(" ").filter((w) => norm(row.product).split(" ").includes(w)).length >= 2);
        problems.push(`"${row.product}" matched ${hits.length} products. Similar: ${near.join(" | ") || "none"}`);
        continue;
      }
      const p = hits[0];
      const existing = await prisma.review.findFirst({
        where: { productId: p.id, authorName: row.author, body: row.body },
        select: { id: true, createdAt: true },
      });
      // A date added to the list after the row was imported is applied to the existing row.
      const redateId =
        existing && row.date && existing.createdAt.getTime() !== toDate(row.date).getTime() ? existing.id : null;
      plan.push({ row, productId: p.id, slug: p.slug, exists: !!existing, redateId });
      console.log(
        `${redateId ? `REDATE ${row.date}` : existing ? "SKIP (exists)" : "ADD "}${p.slug} [${p.status}, now ${p.reviewCount} reviews]  ${row.author}  ${row.rating}/5  ${row.body ? `${row.body.length} chars` : "rating only"}`,
      );
    }

    if (problems.length) {
      console.log("\nUnmatched product names, nothing written:");
      for (const m of problems) console.log("  " + m);
      process.exitCode = 1;
      return;
    }

    const todo = plan.filter((x) => !x.exists);
    const redate = plan.filter((x) => x.redateId);
    console.log(`\n${todo.length} to add, ${redate.length} to re-date, ${plan.length - todo.length} already present.`);
    if (!APPLY) {
      console.log("Report only. Re-run with --apply to write.");
      return;
    }

    const touched = [...new Set(todo.map((x) => x.productId))];
    await prisma.$transaction(async (tx) => {
      for (const x of todo) {
        await tx.review.create({
          data: {
            productId: x.productId,
            authorName: x.row.author,
            rating: x.row.rating,
            body: x.row.body,
            status: "APPROVED",
            verified: false,
            ...(x.row.date ? { createdAt: toDate(x.row.date) } : {}),
          },
        });
      }
      for (const x of redate) {
        await tx.review.update({ where: { id: x.redateId! }, data: { createdAt: toDate(x.row.date!) } });
      }
      for (const productId of touched) {
        const agg = await tx.review.aggregate({
          where: { productId, status: "APPROVED" },
          _avg: { rating: true },
          _count: true,
        });
        await tx.product.update({
          where: { id: productId },
          data: { avgRating: agg._avg.rating ?? 0, reviewCount: agg._count },
        });
      }
    });
    console.log(`Wrote ${todo.length} reviews across ${touched.length} products, re-dated ${redate.length}.`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
