/**
 * Reviews left on the Velvea Google Business Profile, shown on the homepage.
 *
 * Copied by hand from Google: there is no API key for the Places API, and a
 * hand-kept list means nothing on the homepage depends on a third party at
 * render time. Copy each review exactly as written (no tidying), and update
 * the rating and count together whenever a review is added.
 *
 * These are deliberately NOT emitted as JSON-LD. Google's review-snippet rules
 * exclude reviews collected on another site, and self-serving Organization
 * ratings are not eligible either; marking them up risks a manual action for
 * no gain. The on-site reviews (Review table) are a separate system.
 */

export type GoogleReview = {
  /** Display name as it appears on Google. Empty if Google hides it. */
  author: string;
  /** YYYY-MM-DD, the day the review was posted. Rendered as "2 weeks ago". */
  date: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Star-only reviews have no text; Google shows them, so do we. */
  text?: string;
  /** Product named in the review, if any. */
  product?: string;
};

/** The figures Google shows at the top of the profile. */
export const GOOGLE_RATING = { average: 5.0, count: 37 };

/**
 * The carousel shows these in this order, so the list is the running order:
 * the owner picks which reviews lead. The first seven are from 29 Oct 2026;
 * the next five were added 8 Nov 2026, five more on 14 Nov 2026, six on
 * 22 Nov 2026, five on 29 Nov 2026, two on 5 Dec 2026, two on 9 Dec 2026, one on 13 Dec 2026, two on 20 Dec 2026, one on 21 Dec 2026 and two on 23 Dec 2026, each time to the end of the list. Names Google shows in
 * capitals or lowercase (PRACHI PAL, ADARSH REDDY, angela binny, keshav yadav, shradhdha parekh) are written in
 * normal case so the cards match.
 */
export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    author: "Kevin Ho",
    date: "2026-10-29",
    rating: 5,
    product: "Rose Glow Gift Basket",
    text: "Got the Rose and Glow gift basket for my wife and she absolutely loved it. Definitely worth it!",
  },
  {
    author: "Emma Lecour",
    date: "2026-10-28",
    rating: 5,
  },
  {
    author: "Vahid Reza Niazmand",
    date: "2026-10-29",
    rating: 5,
    product: "Rose Radiance Self-Care Gift Crate",
    text: "Bought the Rose & Radiance Self-Care Gift Crate for my girlfriend, and she absolutely loved it! Everything was beautifully packed, and it made such a lovely gift. Really happy with the purchase!",
  },
  {
    author: "Prachi Pal",
    date: "2026-10-29",
    rating: 5,
    product: "Rose Radiance Self-Care Gift Crate",
    text: "Got the rose and radiance self care gift crate for my friend’s birthday. She absolutely loved it. Highly recommended!!",
  },
  {
    author: "Malavika Madhu",
    date: "2026-10-29",
    rating: 5,
    product: "Crimson & Ivory Rose Bouquet",
    text: "Ordered the Crimson & Ivory Rose Bouquet from Velvea and it was absolutely beautiful! The roses were fresh, the colours looked lovely together, and the arrangement was just perfect. Really happy with the purchase and would definitely order again!",
  },
  {
    author: "Dershan",
    date: "2026-10-28",
    rating: 5,
    product: "Birthday Chocolate Bloom Box",
    text: "Bought the Birthday Chocolate Bloom Box from Velvea as a birthday gift, and absolutely loved it! The packaging was beautiful, everything was arranged so nicely, and it made the gift feel extra special. Really happy with my purchase. Would definitely recommend Velvea for gifting!",
  },
  {
    author: "Adarsh Reddy",
    date: "2026-10-29",
    rating: 5,
  },
  {
    author: "Steffy Johnson",
    date: "2026-11-02",
    rating: 5,
    product: "Birthday Chocolate Bloom Box",
    text: "Ordered the Birthday Chocolate Bloom Box from Velvea, and it was absolutely beautiful! The chocolates were nicely arranged, the packaging was lovely, and it made such a special birthday gift. Really happy with it!",
  },
  {
    author: "Angela Binny",
    date: "2026-11-06",
    rating: 5,
    product: "Golden Hour Coffee & Gourmet Gift Box",
    text: "Ordered the Golden Hour Coffee & Gourmet Gift Box for someone very special to me, and they absolutely loved it! Everything was beautifully packed, delivery was right on time, and the customer service was excellent. Really happy with the experience. Would definitely order again!",
  },
  {
    author: "Rony Boban",
    date: "2026-11-06",
    rating: 5,
    product: "Thanksgiving Harvest Gourmet Basket",
    text: "Loved the Thanksgiving Harvest Gourmet Basket from Velvea! The basket was nicely arranged with a good selection of treats. Great service and everything arrived on time. Would definitely recommend!",
  },
  {
    author: "Rosmi Srampickal",
    date: "2026-11-06",
    rating: 5,
    product: "Love in Bloom",
    text: "Ordered the \"Love in Bloom\" hamper for our anniversary, and it was absolutely beautiful! The fresh flowers, chocolates and beauty products were perfectly arranged. My husband loved it! Delivery was on time, and the whole experience was great. Thank you, Velvea!",
  },
  {
    author: "Vera Williams",
    date: "2026-11-06",
    rating: 5,
    text: "The package was satisfactory. Delivery was on time. Staff was courteous. I recommend Velvea anytime",
  },
  {
    author: "Rohan T George",
    date: "2026-11-11",
    rating: 5,
    text: "Everything went smoothly, and the service and hamper was really good. Very happy with the experience.",
  },
  {
    author: "Zach",
    date: "2026-11-12",
    rating: 5,
    text: "Had a custom hamper made by Velvea, and it turned out better than expected! Beautifully arranged, exactly how I wanted it, and great customer service throughout. Really happy with the experience!",
  },
  // The GrowMint review (13 Nov 2026) is left out on purpose: the owner is
  // connected to that business, so it is not shown as a customer review.
  // GOOGLE_RATING.count still counts it while it stays on the Google profile.
  {
    author: "Nancy Ortiz",
    date: "2026-11-14",
    rating: 5,
    text: "Absolutely beautiful! The basket was thoughtfully put together, with great attention to detail and lovely presentation. Everything was wonderful, and the overall experience exceeded my expectations. You can truly tell how much care goes into every detail. Highly recommend Velvea! 🩷",
  },
  {
    author: "Alex Vincent",
    date: "2026-11-17",
    rating: 5,
    text: "Really happy with the gift hamper from velvea. Everything looked beautiful and the packaging was lovely. Would definitely recommend.",
  },
  {
    author: "Subin Panicker",
    date: "2026-11-17",
    rating: 5,
  },
  {
    author: "Bibin Shiji",
    date: "2026-11-19",
    rating: 5,
    text: "Got a custom hamper from Velvea and it turned out really nice. They included everything I asked for and were easy to deal with.",
  },
  {
    author: "Jobin Thomas",
    date: "2026-11-21",
    rating: 5,
    text: "Really liked the hamper. The selection of goodies was great, and everything was packed so nicely. Thanks Team Velvea",
  },
  {
    author: "Nitin Sharma",
    date: "2026-11-21",
    rating: 5,
    text: "Had a custom hamper made by Velvea, and absolutely loved it! Beautifully put together, exactly what I wanted, and amazing stuff!! Highly recommend!",
  },
  {
    author: "Jimiya Jayan",
    date: "2026-11-19",
    rating: 5,
    text: "Absolutely loved the gift hamper! ❤️ Everything was beautifully arranged with so much attention to detail. From the packaging to the presentation, every little element was thoughtfully put together. You can truly see the effort, creativity, and passion behind the work. It made the gift feel even more special. Highly recommend for anyone looking to make their loved ones feel extra special! 💝",
  },
  {
    author: "Alaa Al",
    date: "2026-11-23",
    rating: 5,
    text: "The owners are so kind and wonderful and very helpful. Would always recommend them to anyone for gift baskets and items for sure!",
  },
  {
    author: "Sneha Johny",
    date: "2026-11-23",
    rating: 5,
    text: "Such a cute Christmas hamper! Loved the little Santa and the selection of goodies. Velvea did a lovely job. Customer service was great. Will definitely order again",
  },
  {
    author: "Akshat Shah",
    date: "2026-11-24",
    rating: 5,
    text: "Loved how neatly everything was put together. Such a lovely birthday gift from Velvea!",
  },
  {
    author: "Keshav Yadav",
    date: "2026-11-27",
    rating: 5,
    product: "Cozy New Beginnings Housewarming Basket",
    text: "Bought Cozy New Beginnings Housewarming Basket for my friend new house and they have absolutely loved it and my gifts kind of stand out amongst all of gifts they received which makes me really happy 😊 . Highly recommend for any kind of gifts 🎁",
  },
  {
    author: "Ricci Tria",
    date: "2026-11-29",
    rating: 5,
    text: "Really happy with the custom hamper from Velvea ❤️. Loved the selection of chocolates and cookies, and it was so beautifully put together that it almost felt a shame to unwrap it. Would definitely order again! 🥹❤️",
  },
  // A custom gift, so no product. The closing ellipsis is the customer's own
  // (the owner confirmed the full text, 5 Dec 2026), not a Google cut-off.
  {
    author: "Sangeerth Sreeja Venugopal",
    date: "2026-12-05",
    rating: 5,
    text: "My gf gave me a gift box from velvea. It was well packed with blue wrapping, absolutely loved it. The gift was crafted with love and will recommend for a warm gift boxes…",
  },
  {
    author: "Shradhdha Parekh",
    date: "2026-12-05",
    rating: 5,
    product: "Royal Indulgence Gourmet Gift Box",
    text: "Happy with my purchase from Velvea! Loved the selection of gourmet products, and the hamper was beautifully put together. Would definitely order again.",
  },
  // Both posted 8 Dec 2026. Stevin's was a custom hamper, so no product. Jeff's
  // does not name one either; the owner said it was the Serenity & Comfort
  // Luxury Spa Hamper, which is where the on-site copy of his review lives.
  {
    author: "Stevin Mendez",
    date: "2026-12-08",
    rating: 5,
    text: "I ordered a custom anniversary hamper from Velvea to surprise my wife since we couldn't be together. It was beautifully put together and delivered in just two days. She absolutely loved it and a big thanks to Velvea for making it happen💗",
  },
  {
    author: "Jeff Foster",
    date: "2026-12-08",
    rating: 5,
    text: "Amazing experience! Designed a custom package for a client going out on maternity leave. Extremely helpful and responsive from our first conversation to delivery. I would highly recommend them",
  },
  // Posted 13 Dec 2026. The review names no product; the owner said the order
  // (11 Dec) was The Ever After Wedding Gift Basket, which is where the
  // on-site copy lives. The customer wrote it as two paragraphs.
  {
    author: "Cyzac",
    date: "2026-12-13",
    rating: 5,
    text: "I had a wonderful experience with Velvea Gift Hampers! I booked a special hamper for an important occasion, and they did an absolutely fantastic job. What I loved most was how beautifully they understood and incorporated both my taste and my partner’s preferences into the hamper. The attention to detail, thoughtful presentation, and personal touch made the whole experience even more special.\n\nHighly impressed with their service and creativity.",
  },
  // Posted 19 and 20 Dec 2026. Neither names a product; the owner said Tijo's
  // was The Grand Artisan Gourmet Basket and Jen's The Grand Indulgence Gourmet
  // Gift Box, which is where the on-site copies live. Google shows Jen as
  // "JJMB"; the sign-off is hers.
  {
    author: "Tijo Zacharia",
    date: "2026-12-19",
    rating: 5,
    text: "Such a lovely Christmas hamper! Beautifully packed with a great selection of goodies. Really loved the little festive touches. Thank you so much!",
  },
  {
    author: "JJMB",
    date: "2026-12-20",
    rating: 5,
    text: "I was thoroughly impressed with my experience with Velvea! The quality of the basket exceeded my expectations, the pricing was great, and delivery was incredibly fast. The exceptional customer service made the entire experience even better. I highly recommend Velvea and will definitely be ordering from them again!\n\nThank you!\nJen",
  },
  // Posted 21 Dec 2026 from a corporate client's company account. It names no
  // product; the owner said the order was the Blush & Bliss Gift Basket, which
  // is where the on-site copy lives.
  {
    author: "Egemen Buckingham Steel Design Inc.",
    date: "2026-12-21",
    rating: 5,
    text: "The products were delivered wonderfully! They met all of our requests in a very short time. Great job, highly recommended!",
  },
  // Posted 22 and 23 Dec 2026. Matilda's names no product; the owner said the
  // order was the Cozy New Beginnings Housewarming Basket, which is where the
  // on-site copy lives. "Realtor" is part of the name Google shows for her.
  {
    author: "Priyanka Kaundal",
    date: "2026-12-22",
    rating: 5,
    product: "Blush & Bloom Luxury Spa Gift Basket",
    text: "Got the Blush & Bloom hamper for my friend's birthday and she absolutely loved it! So glad I went with this one.",
  },
  {
    author: "Matilda Nestoroska Realtor",
    date: "2026-12-23",
    rating: 5,
    text: "I ordered a gift basket and needed it very fast. Even though it is busy Christmas season, they managed to deliver it on time. My clients were impressed with the gift basket too. I love that I was able to choose my own price range, what I want in the basket, and they sent the picture of the product first, before delivering. Velvea stands out from all those online gift basket stores. Highly recommending it.",
  },
];
