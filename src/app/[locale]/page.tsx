import { setRequestLocale, getTranslations } from "next-intl/server";
import { Hero, type HeroProduct } from "@/components/home/Hero";
import { PromiseBar } from "@/components/home/PromiseBar";
import { GiftFinderBar } from "@/components/home/GiftFinderBar";
import { OccasionsRail } from "@/components/home/OccasionsRail";
import { Collection } from "@/components/home/Collection";
import type { CollectionTab } from "@/components/home/CollectionTabs";
import { BuildYourOwn } from "@/components/home/BuildYourOwn";
import { CustomRequest } from "@/components/home/CustomRequest";
import { StyleGallery } from "@/components/shop/StyleGallery";
import { CUSTOM_BUILDER_ENABLED } from "@/lib/features";
import { TheWay } from "@/components/home/TheWay";
import { Corporate } from "@/components/home/Corporate";
import { Atelier } from "@/components/home/Atelier";
import { Reviews } from "@/components/home/Reviews";
import { GoogleReviews } from "@/components/home/GoogleReviews";
import { Journal } from "@/components/home/Journal";
import { Faq } from "@/components/home/Faq";
import { getAllProducts, getFeaturedProducts, getProductsByIds } from "@/lib/queries";
import { getSettings } from "@/lib/settings";
import { toProductView } from "@/lib/view";
import { liveBadges } from "@/lib/badges";
import { t as tc } from "@/lib/i18n-content";
import { formatMoney } from "@/lib/utils";
import { localBusinessJsonLd, pageMetadata, siteOrigin } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { CITY_PAGES } from "@/lib/cities";
import { UNDER_CENTS } from "@/lib/price-steps";

// Hourly ISR: the occasions rail promotes holidays on a dated schedule
// (lib/nav.ts SEASONAL), and a holiday handover should not wait for the next
// deploy. Admin saves still revalidate on demand.
export const revalidate = 3600;

/** How many baskets the hero shelf holds at its widest (see Hero.tsx). */
const HERO_SHELF = 7;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  // The homepage title carries the brand itself, so the " · Velvea" template is skipped.
  return pageMetadata({ locale, path: "/", title: t("homeTitle"), description: t("homeDescription"), absoluteTitle: true });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("collection");

  const { home, contact, social } = await getSettings();
  // HERO_SHELF extra rows so the collection below is still full once the
  // baskets already on the hero shelf are taken out of it.
  const [{ products: fetched }, featured, picked] = await Promise.all([
    getAllProducts({ take: Math.max(12, home.collectionLimit) + HERO_SHELF }),
    getFeaturedProducts(12),
    getProductsByIds(home.heroProductIds),
  ]);

  // Hero shelf: baskets picked in Admin -> Homepage first, then featured, then
  // the rest, de-duplicated. Hero centres whichever product comes first, so the
  // chosen lead is moved to the front.
  const seen = new Set<string>();
  const ordered = [...picked, ...featured, ...fetched].filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true)));
  const leadIdx = home.heroLeadId ? ordered.findIndex((p) => p.id === home.heroLeadId) : -1;
  if (leadIdx > 0) ordered.unshift(...ordered.splice(leadIdx, 1));
  const heroRows = ordered.slice(0, HERO_SHELF);

  // A basket on the hero shelf is not shown again in "Composed for giving"
  // (owner's rule, 10 Dec 2026: no basket twice on the homepage). Hero only
  // draws the ones with a photo, so only those are held back. /baskets is a
  // separate query and still lists everything.
  const onHero = new Set(heroRows.filter((p) => p.images[0]).map((p) => p.id));
  const all = fetched.filter((p) => !onHero.has(p.id));
  const heroProducts: HeroProduct[] = heroRows.map((p) => ({
    slug: p.slug,
    name: tc(p.name, locale),
    image: p.images[0]?.url ?? null,
    priceCents: p.priceCents,
    badge: liveBadges(p.badges, p.createdAt)[0] ?? (p.bestseller ? "bestseller" : null),
  }));

  // Tabs are only shown when they contain something and differ from "all".
  const view = (rows: typeof all) => rows.slice(0, home.collectionLimit).map((p) => toProductView(p, locale));
  const isNew = (p: (typeof all)[number]) => liveBadges(p.badges, p.createdAt).includes("new");
  const money = (c: number) => formatMoney(c, locale === "fr" ? "fr-CA" : "en-CA").replace(/[.,]00/, "");
  const candidates: (CollectionTab & { count: number })[] = [
    { key: "all", label: t("tabAll"), href: "/baskets", seeAll: t("seeAllBaskets"), products: view(all), count: all.length },
    {
      key: "best",
      label: t("tabBest"),
      href: "/baskets?sort=rating",
      seeAll: t("seeAll", { label: t("tabBest").toLowerCase() }),
      products: view(all.filter((p) => p.bestseller || p.badges.includes("bestseller"))),
      count: all.filter((p) => p.bestseller || p.badges.includes("bestseller")).length,
    },
    {
      key: "new",
      label: t("tabNew"),
      href: "/baskets",
      seeAll: t("seeAll", { label: t("tabNew").toLowerCase() }),
      products: view(all.filter(isNew)),
      count: all.filter(isNew).length,
    },
    {
      key: "under",
      label: t("tabUnder", { amount: money(UNDER_CENTS) }),
      href: `/baskets?max=${UNDER_CENTS}`,
      seeAll: t("seeAll", { label: t("tabUnder", { amount: money(UNDER_CENTS) }).toLowerCase() }),
      products: view(all.filter((p) => p.priceCents <= UNDER_CENTS)),
      count: all.filter((p) => p.priceCents <= UNDER_CENTS).length,
    },
  ];
  const tabs: CollectionTab[] = candidates
    .filter((c) => c.count > 0 && (c.key === "all" || c.count < all.length))
    .map(({ key, label, href, seeAll, products }) => ({ key, label, href, seeAll, products }));

  return (
    <>
      <JsonLd
        data={localBusinessJsonLd({
          origin: siteOrigin(),
          contact,
          mapUrl: social.googleBusiness,
          areaServed: CITY_PAGES.map((c) => (locale === "fr" ? c.name.fr : c.name.en)),
        })}
      />
      <Hero products={heroProducts} />
      <PromiseBar />
      <OccasionsRail />
      <GiftFinderBar />
      <Collection tabs={tabs} />
      {/* Proof straight after the baskets, while someone is still deciding.
          The on-site <Reviews /> further down only renders once reviews are
          approved in the admin. */}
      <GoogleReviews />
      {/* Looks to start from, for someone who knows the occasion but not the
          design. Sits directly above the request band it leads into. */}
      <StyleGallery compact />
      {/* One plum split band here, not two with the same photograph: the request
          form stands in while the builder is paused. */}
      {CUSTOM_BUILDER_ENABLED ? <BuildYourOwn /> : <CustomRequest />}
      <TheWay />
      <Corporate />
      <Atelier />
      <Reviews />
      <Journal />
      <Faq limit={6} />
    </>
  );
}
