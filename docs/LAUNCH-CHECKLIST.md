# Velvea launch checklist — 24 Sept 2026

One list of everything still standing between the current build and a live, indexed storefront.
Pulls together the open ends from [BACKEND-REVIEW.md](./BACKEND-REVIEW.md) (security, money,
correctness) and [SEO-BRIEF.md](./SEO-BRIEF.md) (discovery). Those two stay the detailed records;
this is the running order.

**Where the build stands:** all 25 numbered security/money findings are closed. `npm test` is 147
passing across 8 suites, `tsc` is clean. The application runs end to end with no Stripe, Cloudinary
or Resend keys and against an empty or unreachable database.

**The site is live and indexed.** Verified against production 24 Sept 2026 via `vercel env pull`
and direct HTTP:

| Check | Result |
|---|---|
| `SITE_INDEXING` | `all` — full catalogue open to search engines |
| `X-Robots-Tag` on storefront routes | absent, as designed at `all` |
| Sitemap | 136 URLs |
| `/search`, filtered listings | `noindex, follow` with canonical to the clean URL |
| `velvea.ca` → `www` | single 308, no chain |
| Turnstile | both keys set in production (public forms protected) |
| GA4 / Search Console | `G-G4WZGMMQH5`, verification token set |
| Stripe | live keys (`sk_live_`) |

Treat `.env.vercel.production` as possibly stale — it is refreshed by hand and was 6 days behind
when this was written. `vercel env pull` is the source of truth.

---

## 1. Open — owner calls

The launch gate is passed; these are the promises the live site is already making, so they matter
more now, not less.

- [x] **Launch readiness confirmed** — owner, 24 Sept 2026. The catalogue is intended to be live
      and indexed.
- [x] **`SITE_INDEXING=all`** — already set in Vercel.
- [ ] **Confirm delivery rules as published:** working days and holidays, lead times, same-day
      cutoffs, national exclusions, free-shipping threshold. The checkout enforces whatever is in the
      delivery zones; the marketing copy has to agree with it.
- [ ] **Confirm returns, cancellation, damage and substitution procedures.** The policy pages are
      written and no longer carry template wording, but the promises in them need to be ones you will
      honour. Substitutions: decided as a reminder only (no opt-out or contact step), shown in the
      checkout terms box with the same "equal or greater value" wording as `/terms`.
- [ ] **Decide French scope at launch** and who reviews the UI, product, guide, policy and checkout
      translations. Untranslated FR products and guides already get no hreflang pair and a noindex FR
      page, so partial French is safe — but it should be a decision, not a default.
- [ ] **Evidence for product claims** (dietary, origin, handmade, certifications) before any Merchant
      Center feed. Feed eligibility turns on these.
- [ ] **Confirm the corporate page promises** (`/corporate`, rebuilt 30 Oct 2026). It says every
      corporate order can have a logo card, a message per recipient, its own delivery date per
      address, packaging in the client's colours and a client-supplied insert; that there is no
      minimum (volume pricing from 10). The holiday band carries no deadline date by owner choice.
      Bulk orders arrive by email as the CSV in `public/corporate/`.

### Legal and compliance (review of 26 Oct 2026)

Not legal advice; worth an hour with an Ontario small-business lawyer before launch. The code side
(CPA disclosures before payment, confirmation email as the agreement copy, CASL double opt-in and
unsubscribe, PIPEDA policy, GA consent, no HST while unregistered) checked out.

- [ ] **Register the business name** "Velvea" with Ontario (Business Names Act, about $60 online)
      unless it is already registered or incorporated under that name.
- [ ] **Call Peel Public Health** and describe the operation: sealed, third-party products packed into
      baskets at a home studio. Confirm whether the premises needs notification or inspection.
      Repacking loose food, or making anything, moves it into a stricter category.
- [ ] **Stock rules for resold food** (Safe Food for Canadians Regulations): only buy from Canadian
      suppliers/distributors so labels are bilingual and compliant; keep every item sealed with its
      label visible and unaltered; no expired or near-expiry stock; no refrigerated items unless
      they can be kept cold through delivery. Sign up for CFIA recall alerts.
- [ ] **Sale prices** (Competition Act, ordinary-price rules): only show a crossed-out compare-at
      price that was genuinely charged for a meaningful period or volume.
- [ ] **Reviews:** approve honest negative reviews too; no self-written or undisclosed friends and
      family reviews.
- [ ] **HST threshold:** keep a running total of sales over the last four quarters. Past $30,000,
      register within 29 days and set the ON rate in `src/lib/settings.ts`.
- [ ] **Home address in the footer and emails:** if 5105 Hurontario is a residence, a PO box or
      virtual mailbox also satisfies CASL.
- [ ] **Product liability insurance** — not required by law, strongly advised when selling food.
- [ ] **Quebec shipping is on (15 Nov 2026).** Law 25 is handled in code (GA off until consent).
      Still open: Quebec consumer protection rules and French product labelling. See §2.

## 2. Delivery zones

- [x] **Daily GTA delivery limit and same-day window** (26 Oct 2026, `src/lib/delivery-schedule.ts`).
      Local deliveries (LOCAL zones only; pickup and courier not counted) are capped at 4 per weekday
      and 10 per Saturday/Sunday, editable in Admin -> Settings -> Delivery. A full day pushes the
      next order to the first day with room; same-day disappears once today is full. A blank date on
      a local order is now booked onto the first open day. Unpaid checkouts hold a slot for 45 min.
      Same-day copy shows 7 to 11 pm on weekdays and "timed around the day's orders" on weekends.
- [x] **Bouquets are next-day only** (26 Oct 2026). The rule keys off the existing `flowers`
      category (`BOUQUET_COLLECTION_SLUG`), so every product in Flowers never gets same-day and is
      delivered from the next day at the earliest. Today that is the Crimson & Ivory Rose Bouquet.
      File any new bouquet under Flowers.

- [x] **Burlington, Georgetown and Bolton moved** into `local-b-west`. Already done in production
      (26 FSAs) — confirmed 24 Sept with `npx tsx scripts/move-delivery-fsas.ts` (dry run).
      Those postal codes now get $14.99 and 0–1 day lead times. (Same-day cutoff is 12:00 in every
      GTA zone since 3 Nov 2026.)
- [x] **Hamilton stays courier shipping** — owner, 24 Sept. Hub-only, no city page.
- [x] **Seed synced to production.** `prisma/zones.ts` still described the pre-move layout, so a
      reseed would have silently reverted the move. It now matches production exactly (26 / 27 FSAs).
- [x] **`local-c` renamed** — applied to production 24 Sept. It read "Local C — Durham,
      north GTA" (renamed again 3 Nov 2026 to "Durham and north GTA"); Burlington no longer appears in a zone it is not in.
      `scripts/sync-zone-names.ts` reports clean. Re-run it (report mode is free) after any admin
      zone edit — it is what caught this.
- [x] **Courier rates repriced from real quotes** (ShipTime, Oct 2026 — `npm run survey:shipping`).
      ON ground $19.99 → $28.99 (+$15.99/extra basket), Northern ON $29.99 → $36.99 (+$16.99): the
      old fees lost ~$9 a parcel once label tax (not HST-registered) and packing were counted.
      Applied to production 7 Oct with `npm run zones:shipping -- --apply`; seed matches.
- [x] **Canada-wide shipping, except Quebec** (owner, 29 Oct 2026). Atlantic $42.99, Prairies
      $37.99, BC $41.99 switched ON in production, with Yukon and the fly-in carve-out (A0P, R0B,
      V0T, J0M) by quote. All "across Ontario / Ontario only" copy now says "across Canada" (same-day
      in the GTA kept up front); the shipping page, FAQ and delivery page name the provinces and say
      Quebec is coming soon. Unserved checkout message is Quebec-specific for QC postal codes,
      generic for NT/NU. Routing checked against live zones (Halifax, Calgary, Vancouver resolve;
      Montréal refused; Whitehorse and V0T quoted). `shippable` flags reviewed and left as they are:
      fresh flowers and the heavy chocolate / sparkling-juice hampers were already local-only.
      (Fees and territory superseded on 15 Nov 2026, below.)
- [x] **Quebec shipping opened** (owner, 15 Nov 2026). `qc-ground` is ACTIVE at $34.99. "Quebec is
      coming soon" is gone from the FAQ, shipping page, `delivery.shippingLede`, contact page,
      `llms.txt`, the live article `velvea-gift-hampers-gta` (`scripts/article-shipping-copy.ts`)
      and the unserved messages. Law 25: Google Analytics is no longer loaded at all until the
      visitor accepts the banner (`GoogleAnalytics.tsx`); the privacy page says so.
      **Zone went live before the code was deployed: deploy to finish the Law 25 part.**
- [ ] **Quebec, still the owner's to check:** every product that can go into a shipped basket
      carries French on its label; products and guides with no French version (`hasFrench` false)
      get translated; Quebec consumer protection rules reviewed (nobody has checked the site
      against them).
- [x] **No zone priced at a loss: buffer on every courier fee** (owner, 15 Nov 2026). Fee = dearest
      sampled town's label (tax in) + $3 packing + buffer, rounded up to .99. Buffer is $3, or $4
      for Atlantic, Newfoundland, BC and northwestern Ontario; it lives in
      `scripts/shipping-survey.ts`. Applied to production with `npm run zones:shipping -- --apply`:
      ON ground $31.99, Northern ON $39.99, Quebec $34.99, Prairies $44.99, BC $45.99, Maritimes
      $42.99 (unchanged). Two towns were losing money and got their own zones instead of dragging
      their region's fee up: `on-northwest` (Kenora, Dryden, Sioux Lookout, Fort Frances; $53.99,
      +$34.99) and `nl` (Newfoundland and Labrador; $53.99, +$32.99). `atlantic` keeps its key but
      is now NS, NB and PEI only. Routing verified with `scripts/check-zone-routing.ts`.
      Two survey runs minutes apart disagreed by up to $5 (a carrier that answers late is missing),
      so fees use the dearer run. Not covered: boxes larger or heavier than 40x30x30 cm / 4 kg,
      Labrador City and Goose Bay (never quoted, on the `nl` rate), and P0T towns on `on-north`.
      Re-run the survey every couple of months and before the Christmas rush.
      (Fees superseded on 26 Nov 2026, below.)
- [x] **Courier fees follow the 3rd cheapest quote, not the cheapest** (owner, 26 Nov 2026: the
      baskets are heavy and the cheapest carrier is not the one that ends up booked).
      `npm run survey:shipping` now prices from quote #3 by default (`--rank N` to change, `--all`
      to list every quote); #3 is Canada Post Expedited or Purolator Ground almost everywhere.
      Applied to production with `npm run zones:shipping -- --apply`, base (+ each extra basket):
      ON ground $37.99 (+$21.99), Northern ON $48.99 (+$27.99), Northwestern ON $59.99 (+$46.99),
      Quebec $38.99 (+$24.99), Maritimes $55.99 (+$34.99), Newfoundland $67.99 (+$33.99),
      Prairies $49.99 (+$33.99), BC $59.99 (+$48.99). Lead days unchanged; Yukon and the remote
      zones stay quote-only. The 4th cheapest was rejected as a basis because it swings with
      whichever carriers answer (Kelowna $52 or $72). A 7 kg box quoted the same as the 4 kg one:
      40x30x30 cm already bills at about 7 kg by volume, so a bigger box, not a heavier one, is
      what would move these. `zones:shipping` now also reprices `on-northwest` and `nl`. The two
      guides quoting "from $31.99" were updated live (`scripts/article-shipping-copy.ts`) and in
      `scripts/guides/same-day-delivery-gta.ts`.
- [x] **Rural tiers on every courier zone** (owner, 26 Nov 2026, after a parcel to Hearst was
      billed $87 by Canpar against a fee set from city quotes). Couriers add a small-town surcharge
      that Canada Post does not, and the survey only sampled downtown codes. A "0" as the second
      character of a postal code is rural, so each zone now has a rural tier matched on those FSAs,
      priced from rural quotes (3rd cheapest + $3 packing + $6 buffer; the extra basket is a full
      second label): rural Ontario $49.99, rural northern Ontario $63.99, rural Quebec $58.99,
      rural NS/PEI $66.99, rural Newfoundland and Labrador $74.99 (includes Labrador City), rural
      Prairies $82.99, rural BC $70.99. Four more FSAs are quote-only via `ca-remote`: G0G, J0Y,
      A0K and E5G. `on-northwest` is now its four towns only. The survey has the rural towns
      (`--only rural`) and a one-address mode (`--to "Hearst,ON,P0L 1N0"`). Routing verified with
      `scripts/check-zone-routing.ts`.
- [ ] **Owner: book rural labels with Canada Post** (or whichever carrier is near the 3rd cheapest
      quote), never the default courier: Hearst was $31-41 by Canada Post and $89 by Canpar on the
      same day. Open questions: Hearst and Cochrane (P0L) are still quote-only because P0L also
      holds the James Bay coast; rural New Brunswick has no "0" codes and rides on the Maritime
      rate unsampled; Port aux Basques returned no quote.
- [x] **United States is by request** (owner, 15 Nov 2026). No US zone and no checkout path: a ZIP
      gets "contact us for a quote", and the shipping page, FAQ and `llms.txt` say the same. A real
      US shipment of food needs FDA Prior Notice and duties paperwork; check before quoting one.

- [ ] **Enter closed days** in Admin -> Settings -> Delivery (built 5 Nov 2026), e.g. 2026-12-25,
      2026-12-26, 2027-01-01, and any days off. Nothing is closed until listed there.

## 3. Guides (content)

Four guides written and **published live 26 Sept 2026** via `npm run seed:guides -- --write
--publish` (report-only without `--write`; DRAFT without `--publish`). Sources live in
`scripts/guides/`; the seeder sanitises each body with the same allow-list the admin uses and
refuses to run if a guide cross-links a slug that does not exist. Verified live: all four on
/guides, Article + BreadcrumbList JSON-LD, en-CA/fr-CA/x-default hreflang pairs (so `hasFrench`
sees real translations, not copied English), no noindex. They enter the sitemap on its next
hourly revalidate.

Editorial pass before publishing: zero emoji, em dashes cut to 1 per 649 words (EN) and 1 per 963
(FR) from roughly 1 per 85, and repeated crutch words ("rather than" 10x, "actually" 8x,
"réellement" 7x and others) varied down. Re-run that audit on any new guide.

- [ ] **Read the corporate guide.** It states CRA rules (the $500 non-cash employee limit, the
      near-cash gift-card trap, and food gifts being 50% deductible under s. 67.1) under the Velvea
      name. It carries a "not tax advice, confirm with your accountant" footer, and it is live —
      if any claim does not sit right, unpublish it in Admin -> Articles.
- [ ] Guides link only to collections that hold products. Before publishing, re-check the sitemap —
      `new-parents`, `vegan`, `fresh-fruit`, `baby`, `sympathy`, `new-baby` and `wedding` were empty
      (and therefore noindex) when these were written, so they are named in the copy but not linked.
- [x] **Three more guides published live 4 Oct 2026:** `diwali-gift-hampers-gta`,
      `real-estate-closing-gifts-gta`, `corporate-gift-hampers-how-to-choose`. Same editorial pass
      (no emoji, no em dashes, crutch phrases cut). Verified 200 in EN and FR, listed on /guides,
      no noindex.
- [ ] The Diwali guide hard-codes the 2026 date (Sun 8 Nov), its delivery windows and the
      "order by mid-October" line: update them every autumn in both locales, then re-run with
      `--write --force`.
- [x] **Four more guides published live 12 Oct 2026:** `birthday-gift-basket-ideas`,
      `anniversary-gift-ideas-by-year`, `christmas-gift-baskets-gta` and
      `what-to-bring-to-a-diwali-celebration` (a guest-etiquette angle, so it does not compete with
      the Diwali hamper guide). Same editorial pass; links resolve, sanitiser changed nothing.
      Verified 200 in EN and FR, no noindex.
- [x] **Editorial pass on all 11 guides, 12 Oct 2026**, re-published with `--write --force` (no
      admin edits existed to overwrite; every live body matched its source first). Removed the
      "To sum up" / "En résumé" closings, the remaining body em dashes, stock words (truly,
      thoughtful, indulge, meaningful…), and cut bold-lead bullet lists to one per guide, with the
      rest turned into prose. Facts and links unchanged. For future guides, the same rules apply.
- [x] **Four more guides published live 10 Nov 2026** via `npm run seed:guides -- --write --publish`,
      chosen from evergreen gift searches the site had no page for: `sympathy-gift-ideas-what-to-send-when-someone-dies`
      (first SYMPATHY article), `get-well-gift-ideas-after-surgery-illness`,
      `housewarming-gift-ideas-how-much-to-spend` and `christmas-host-gifts-what-to-bring-to-christmas-dinner`
      (host angle; the other four Christmas guides cover the list, who-gets-what, work and corporate
      tone). Same editorial audit; sanitiser changed nothing; links resolve; 200 in EN and FR; the
      shared guide cover was set on all four. The host guide states Christmas Day 2026 is a Friday
      and the 21–23 Dec delivery window, so it joins the yearly date update below.
- [x] **Retirement guide published live 10 Nov 2026:** `retirement-gift-ideas-coworker-boss-parent`
      (office collection, company long-service gift deferring to the CRA guide, boss, parent, spend
      table, card wording). Same audit; 200 in EN and FR; shared cover set. The same day, a
      script-run audit of all 23 published articles (both locales, title/excerpt/body/SEO fields)
      found no emoji, em dashes, stock AI words, summary headings, marketing clichés or repeated
      bold-lead lists. Re-run the same checks on any future article before publishing.
- [x] **Four more guides published live 22 Nov 2026** via `npm run seed:guides -- --write --publish`,
      picked from searches the 27 live guides did not answer:
      `teacher-christmas-gifts-how-much-to-spend-class-gift` (Christmas; sells the basket only as a
      pooled class gift), `holiday-tipping-guide-canada-who-to-tip-how-much` (holiday; amounts table),
      `gifts-for-remote-employees-canada` (corporate; address collection, transit by province) and
      `thank-you-gifts-for-nurses-doctors-hospital-staff` (evergreen; College of Nurses of Ontario
      guidance, shared unit gift). Sources and what could not be verified are in each file's header
      comment. Same editorial audit; sanitiser changed nothing; links resolve; 200 in EN and FR; in
      the sitemap; shared cover set. The seeder does not ping IndexNow, so request indexing in
      Search Console. The teacher guide states the last school day (Fri 18 Dec 2026) and joins the
      yearly date update below.
- [x] **Three more guides published live 23 Nov 2026** via `npm run seed:guides -- --write --publish`
      (34 live): `how-to-make-a-birthday-gift-special` (the "how", not the "what": one detail, one
      main gift, a photo, wrapping, timing, card; hands off to `/custom-basket`),
      `anniversary-surprise-ideas-personalised-gift` (partner only; two-week timeline, keeping it
      secret, long distance; defers to the by-year guide for the table) and
      `same-day-gift-delivery-mississauga-toronto-gta` (evergreen local-search guide; links every
      `/delivery/<city>` page). Same editorial audit; sanitiser changed nothing; links resolve; 200
      in EN and FR; shared cover set. Sitemap picks them up on its hourly revalidate. Request
      indexing in Search Console.
- [ ] **The same-day delivery guide quotes fees** read from the zones on 23 Nov 2026 ($9.99 + $5
      Mississauga, $14.99 + $7 rest of the GTA, $19.99 Durham/north, shipping from $37.99 since 26 Nov) plus the
      noon cutoff and the weekday 7–11 pm window. Edit `scripts/guides/same-day-delivery-gta.ts` in
      both locales and re-run with `--write --force` whenever a zone changes.
- [ ] **Owner to confirm in the new guides:** weekday GTA deliveries described as evening-only (so
      offices, clinics and schools are told to receive at home or use pickup); the remote-team guide
      says we plan dispatch around the furthest address and handle routing for a list sent through
      `/corporate/quote`; the hospital guide says we deliver to hospitals and care homes.
- [ ] The Christmas guide hard-codes the 2026 calendar (Friday 25 Dec, the 14–18 Dec office week,
      the "order by" table) and the Diwali etiquette guide the 8 Nov date: update every autumn in
      both locales with the Diwali hamper guide, then re-run with `--write --force`.
- [ ] **New guide written 16 Oct 2026, not yet seeded:** `christmas-gifts-for-clients-employees-coworkers`
      (workplace Christmas: company list, client gift policies, staff, coworkers, the boss, Secret
      Santa, 2026 office-shutdown timeline). The Christmas guide now links to it, so seed with
      `npm run seed:guides -- --write --publish --force`. Same editorial audit passed; sanitiser
      changed nothing; links resolve. Its 2026 dates join the yearly update below.
- [x] Cover images: every guide has its own cover (21 Dec 2026). 28 are the stock photos in
      `import/guide-covers/` (credits in `credits.tsv`), 25 are a Velvea basket on white, 3 were
      already set in the admin. All are copies under `velvea/guides/` in Cloudinary. A new guide
      needs a cover added in Admin -> Articles.
- [x] **"How a Mississauga studio is making inroads in GTA gift hampers"** published 29 Oct 2026
      (`velvea-gift-hampers-gta`, source `docs/articles/`). It quotes delivery fees, cutoffs and the
      shipping provinces, so it needs editing whenever those change.

### Google reviews on the homepage

- [x] Google-style review carousel added straight after the collection (29 Oct 2026,
      `src/components/home/GoogleReviews.tsx`). Reviews are hand-copied into
      `src/lib/google-reviews.ts`; not marked up as JSON-LD on purpose (see the file's comment).
- [x] **All 7 Google reviews copied in** (29 Oct 2026): five written, two star-only. The carousel
      shows them in file order (owner's pick: Kevin Ho, Emma Lecour, Vahid first). For each new
      review, add author, date, rating and text exactly, and keep `GOOGLE_RATING` in step.

## 4. Google Business Profile

Created 22 Sept under giftsvelvea@gmail.com, service-area listing with the address hidden,
verification in Google's hands (up to 5 days, no promised date).

- [ ] Finish the profile: description, secondary category, attributes, photos, products.
- [x] **Maps URL published (26 Sept 2026).** Verified live: the homepage `sameAs` carries
      `instagram.com/velvea_gifts` and `maps.app.goo.gl/c5iCqHs1jYxqjhgf6`, and the footer renders
      the Instagram button only. Verification
      completed 26 Sept 2026 ("You manage this Business Profile"), so the profile is public. The
      field exists now (`settings.social.googleBusiness`) and feeds `sameAs` in the Organization
      markup; it deliberately gets no footer button. Use the profile's Share link
      (`maps.app.goo.gl/...`) — `canonicalSocialUrl()` strips the tracking query either way.
- [x] **Placeholder social URLs removed (26 Sept 2026).** Instagram (`velvea_gifts`) is the
      only account that exists. `DEFAULT_SETTINGS.social` used to ship guessed handles
      (`facebook.com/velvea`, `pinterest.com/velvea`, `tiktok.com/@velvea`), which the footer
      linked and the Organization `sameAs` published — sending customers to accounts Velvea does
      not own and pointing Google's entity signal at profiles that never link back. The defaults
      are now empty strings, the footer renders only configured networks, and
      `tests/settings.test.ts` guards against reintroducing a guess. Admin -> Settings confirmed
      the database never stored the placeholders, so no settings edit was needed — deploying is
      what takes effect.
- [ ] **Correct the "no premises" answer.** Studio pickup is real and by appointment (settled
      24 Sept), and free pickup is the qualifying in-person contact. The site copy now says "by
      appointment" everywhere; the profile should match.

## 5. Search and analytics

- [x] **Set `CRON_SECRET` in two places** — Vercel (Production) and the GitHub repository secrets.
      The same value in both. Done 24 Sept; rotated 9 Nov 2026 after a one-off failed run
      (214 green runs before it, so it was a transient timeout, not a missing secret). Vercel
      stores the variable as sensitive, so its value cannot be read back: to rotate, set a new
      value in both places and redeploy, then Run workflow from the Actions tab to confirm. Abandoned-cart recovery refuses to run until it exists: an endpoint
      that emails customers is not left open. Redeploy after adding it to Vercel; env vars only
      reach a new deployment.
      **Why two places:** the Vercel account is on the Hobby plan, which runs cron at most once a
      day. That is useless here — the reminder has to land inside a 90-minute-to-20-hour window,
      and a daily run would miss most carts. `.github/workflows/abandoned-carts.yml` drives it
      hourly instead; `vercel.json` keeps a daily run as a backstop. Both firing is harmless
      because the endpoint stamps before sending.
- [ ] **Apply the abandoned-cart migration:** `npx prisma migrate deploy`
      (`20260924100000_abandoned_cart` — adds `Order.abandonedEmailAt` and the `EmailOptOut` table).
- [ ] **Move DMARC from `p=none` to `p=quarantine`** once a couple of weeks of reports look clean.
      Today you are monitoring spoofing rather than blocking it.
- [x] **Opening hours match the profile (23 Nov 2026).** The Business Profile reads Mon–Sat
      8am–8pm and Sun 8am–7pm, and the site setting was changed to the same
      (`Mon–Sat, 8am–8pm · Sun, 8am–7pm ET`). `parseOpeningHours` now reads "·"-separated segments
      so both ranges reach the LocalBusiness markup. Change the two together from now on.
- [ ] **Work through [SEO-AUDIT.md](./SEO-AUDIT.md)** (29 Oct 2026, updated 8 Nov). Code and
      product-copy fixes are done (see its Status sections). 8 Nov added the occasion content
      (Christmas, birthday, anniversary, wedding, functions, surprise, thank-you), the Etobicoke
      and Malton pages, Canada-wide shipping copy, FAQ and `llms.txt` facts from the zones.
      Open: set the Google review link in Admin -> Settings, set `INDEXNOW_KEY` in Vercel, then
      the owner-only local work (Business Profile category "Gift basket store" + Etobicoke and
      Malton service areas + weekly Christmas posts, reviews, citations, press lists before
      20 Nov, Merchant Center, About/Corporate copy).
- [ ] **Decide whether to track inventory.** All 15 active products are `inventory = null`
      (unlimited), so the "Only N left" and sold-out UI — which is built and correct — never
      appears. Set numbers only where stock is genuinely limited.

Search Console and Bing are verified, sitemap submitted, GA4 stream G-G4WZGMMQH5 receiving data with
Consent Mode v2 and URL-param redaction.

- [x] **Noindex lift confirmed** 24 Sept against live headers, not just HTML: no `X-Robots-Tag` on
      `/`, `/fr`, `/baskets`, `/delivery`; `/search` and filtered listings still `noindex, follow`.
- [x] **Redirects checked** 24 Sept: `velvea.ca` → `https://www.velvea.ca/` in a single 308, no
      chain or loop. Canonicals self-reference; filtered URLs canonicalise to the clean page.
- [ ] Record the launch in a change log: the switch, affected URLs, checks run, date, who did it.
      The verification table at the top of this file is the raw material.
- [ ] **Merchant Center** — account does not exist. Only worth creating once purchases are real and
      the product claims above are settled.
- [ ] **Performance baseline** — never measured. Take one before optimizing anything.

## 6. Content

- [x] **Guides are published.** 15 live as of 26 Oct (corporate, Diwali, Christmas, birthday,
      anniversary, new baby, gift messages, real-estate closing gifts, Ontario gifting calendar,
      the INARA candle partnership and more).
      Newest: `birthday-gifts-for-someone-who-doesnt-want-anything`, source text in
      `docs/articles/`, cross-linked with `birthday-gift-basket-ideas` and
      `what-to-write-in-a-gift-message`. Check the existing list in Admin -> Articles before
      drafting a new topic so guides don't compete with each other.
- [ ] Review the FAQ and delivery copy against the confirmed delivery rules from §1.

## 7. Code — deferred by decision, not forgotten

- [ ] **Custom basket builder — paused 24 Sept, needs real inventory.** Hidden behind
      `CUSTOM_BUILDER_ENABLED = false`. The builder code is sound (checkout re-prices every custom
      basket from the database and enforces capacity, availability and shippability server-side);
      what is missing is the catalogue behind it. Currently 3 containers and 15 add-ons, all seeded
      demo data: no images on any of them, and every French name is a copy of the English. To
      re-enable, add real containers and add-ons with photography, real prices and real French names
      in `/admin/builder`, then flip the flag. Note the `Handwritten card — $5.00` add-on should go
      or be renamed, since cards are now printed and the free card is free.
- [ ] **Gift card issuance and redemption.** Paused behind `GIFT_CARDS_ENABLED = false` and correctly
      hidden from listings, search, sitemap, checkout, nav and admin. Nothing issues, emails or
      redeems a code. Decision 24 Sept: stays paused through launch. The flag is not enough on its
      own — both halves must be built before it flips.
- [ ] **Slug-history redirects** for renamed or removed products. Needs a new table.
      **The reasoning for deferring this was wrong and should be revisited.** It was deferred on the
      belief that nothing was indexed yet — but `SITE_INDEXING` has been `all` since 21 Sept and the
      sitemap advertises 136 URLs, so Google is already crawling product pages. Renaming or deleting
      a product slug from now on produces a hard 404 on a URL search engines know about. The cost of
      waiting is no longer zero. Either build it, or treat product slugs as frozen.
- [ ] **"Brands we carry" on `/partners` — owner content (added 7 Oct 2026).** The page (EN/FR,
      footer "Sell with Velvea") and its `/admin/partners` inbox are live; showing a few real
      signed brands would make it far more persuasive to the next one. Build once brands exist.

## 8. Migrations — all applied

`20261007000000_brand_partner_inquiry` (adds the `BrandPartnerInquiry` table, additive only) was
applied to production on 7 Oct 2026 with `npx prisma migrate deploy`, after `migrate diff` against
the live database showed that table as the only difference.

`prisma/migrations/20260924000000_drop_order_billing` (drops the never-written `Order.billing`
column) was applied to production on 24 Sept 2026. `npx prisma migrate status` reports
"Database schema is up to date" across all 8 migrations, the Prisma client has been regenerated,
`tsc` is clean and 147 tests pass against it. No data was lost: no row ever held a value, and
Stripe holds the billing address on the payment intent.

Note that the Vercel build does **not** run migrations. Any future migration has to be applied with
`npx prisma migrate deploy` by hand, as this one was.

---

## Done 26 Sept 2026

- **The FAQ was advertising a paused feature.** "Can I build my own basket?" answered "hand-pick
  every item in our builder" for the whole time `CUSTOM_BUILDER_ENABLED` was false, so the answer
  pointed at a page that 404s — and the /faq page builds its `FAQPage` JSON-LD from the same list,
  so search engines were told the same thing. The builder answer now lives in the catalogue as
  `aBuilder` and is selected by `resolveFaqItems()` (`src/lib/faq.ts`), which both the component
  and the JSON-LD resolve through so they cannot drift. The flag-off answer describes the real
  bespoke-by-email route. 5 tests in `tests/faq.test.ts`.
- **llms.txt described a FAQ that does not exist.** It told AI crawlers the FAQ covered "allergens,
  substitutions"; it covers neither. Now lists what is actually there.
- **Social defaults.** `DEFAULT_SETTINGS.social` shipped guessed handles
  (`facebook.com/velvea` and two more) that the footer linked and the Organization `sameAs`
  published. Emptied; the footer renders only configured networks and now supports all four icons.
  A `googleBusiness` field was added and carries the verified profile into `sameAs`.
- **Four guides written** and loaded as DRAFT — see section 3.
- Unused `t` import removed from the admin dashboard; `npm run lint` is clean.

## Done 24 Sept 2026

- **Abandoned checkout recovery.** Hourly Vercel Cron (`vercel.json`) hits
  `/api/cron/abandoned-carts`, which finds `PENDING` orders between 90 minutes and 20 hours old
  (after the customer has really gone, before Stripe expires the session) and sends one reminder.
  CASL: business identification already in the email footer, a plain statement of why it arrived,
  a working opt-out (`/api/email/opt-out`, signed order token, `List-Unsubscribe` header) and an
  `EmailOptOut` table the cron checks. One email per order, ever — `Order.abandonedEmailAt` is
  stamped *before* sending, so a crash costs one reminder rather than sending two. 11 tests.
  **Needs `CRON_SECRET` set in Vercel** — the route returns 503 until it is.
- **Cart drawer accessibility.** It had no `role="dialog"`, no `aria-modal`, no Escape key, no focus
  trap and no focus restoration — all of which `MobileMenu` already did correctly. Now matched.
  It also stayed in the tab order while closed (`aria-hidden` hides from screen readers but leaves
  controls focusable), so a keyboard user tabbed into an invisible cart; `inert` fixes that.
  Hardcoded English in the drawer ("Your bag is empty", "Close", "Remove", "Decrease", "Increase")
  moved to the catalogue.
- **Social URLs sanitised.** `canonicalSocialUrl()` strips query strings and fragments, and
  `getSettings()` normalises on read, so an Instagram QR share token can never again be published
  in the homepage's `sameAs`.

- **Applied to production:** the `local-c` zone rename, and the `drop_order_billing` migration
  (schema verified in sync afterwards, client regenerated, tests green).
- **Gift card copy switched from handwritten to printed** (owner decision). 15 strings in each
  locale, the terms clause in both languages, and the internal comments. The $6.99 premium tier was
  made method-neutral ("with your message inside") rather than "printed", because a pre-folded
  retail greeting card cannot reliably be run through a printer — claiming printed there would
  have replaced one false promise with another. The packing slip still tells the packer to write
  inside the store card, which stays correct for that tier. "Composed / packed by hand" claims
  about the baskets are untouched and still true, as is "no prices on the slip".
- Added `scripts/sync-zone-names.ts` — catches seed-vs-database drift in customer-facing zone names.
- Verified the live indexing state end to end (table above) and corrected the record: the site was
  already launched, not held at homepage-only.
- Confirmed the Burlington/Georgetown/Bolton move was already applied in production, and synced
  `prisma/zones.ts` so a reseed cannot undo it.
- Added `scripts/move-delivery-fsas.ts` — dry-run by default, `--apply` to write, one transaction.

- Pickup copy reads "by appointment" across EN and FR (6 strings), and the contact page labels the
  studio address as appointment-only, so nothing reads as a walk-in storefront.
- Per-collection product ordering: admin panel plus storefront ordering through
  `ProductCollection.position`.
- Builder container saves no longer reset their position to 0.
- Checkout copy moved onto the message catalogue (42 call sites), guarded by a new test suite that
  fails on a missing key, an empty French string or a mismatched ICU placeholder.
- A failed `stripeSessionId` write no longer cancels an order that has a live, payable Stripe
  session.
- `Order.billing` removed from the schema; migration staged.
