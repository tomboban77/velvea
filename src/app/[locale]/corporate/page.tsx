import { setRequestLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import {
  ArrowRight, CalendarDays, Download, FileSpreadsheet, Mail, MessagesSquare, PackagePlus, PenLine,
  Phone, Plus, Ribbon, ShoppingBag, Stamp,
} from "lucide-react";
import { ProductRail } from "@/components/shop/ProductRail";
import { JsonLd } from "@/components/seo/JsonLd";
import { ClientLogoWall } from "@/components/corporate/ClientLogos";
import { SectionNav } from "@/components/corporate/SectionNav";
import { getActiveProductCount, getCollectionPreviews, getCorporateProducts } from "@/lib/queries";
import { getSettings } from "@/lib/settings";
import { BULK_FORM, CORPORATE_CHAPTERS, chapterPath } from "@/lib/corporate";
import { t as tc } from "@/lib/i18n-content";
import { cn, formatMoney } from "@/lib/utils";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

// Clears the sticky site header plus the section nav when an anchor is followed.
const SECTION_ANCHOR = "scroll-mt-[7.25rem]";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({
    locale,
    path: "/corporate",
    title: t("corporateTitle"),
    description: t("corporateDescription"),
  });
}

export default async function CorporatePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const fr = locale === "fr";
  const money = (cents: number) => formatMoney(cents, fr ? "fr-CA" : "en-CA");
  const tCorp = await getTranslations("corporate");
  const t = await getTranslations("corporatePage");
  // The corporate boxes go first: the collection tiles skip their photos so no
  // basket appears twice on the page.
  const products = await getCorporateProducts(8);
  const [chapters, basketCount, settings] = await Promise.all([
    getCollectionPreviews(CORPORATE_CHAPTERS, products.map((p) => p.id)),
    getActiveProductCount(),
    getSettings(),
  ]);
  const { email, phone } = settings.contact;
  const bulkForm = fr ? BULK_FORM.fr : BULK_FORM.en;
  const fan = products.flatMap((p) => (p.images[0] ? [p.images[0].url] : [])).slice(0, 3);
  const faq = t.raw("faq") as { q: string; a: string }[];

  const stats = [
    basketCount > 0 && { big: t("statBaskets", { count: basketCount }), sub: t("statBasketsSub") },
    { big: t("statReply"), sub: t("statReplySub") },
    { big: t("statVolume"), sub: t("statVolumeSub") },
  ].filter((s): s is { big: string; sub: string } => Boolean(s));

  const included = [
    { icon: Stamp, title: t("inc1"), sub: t("inc1Sub") },
    { icon: PenLine, title: t("inc2"), sub: t("inc2Sub") },
    { icon: CalendarDays, title: t("inc3"), sub: t("inc3Sub") },
  ];
  const branding = [
    { icon: Stamp, title: t("brand1"), sub: t("brand1Sub") },
    { icon: PenLine, title: t("brand2"), sub: t("brand2Sub") },
    { icon: Ribbon, title: t("brand3"), sub: t("brand3Sub") },
    { icon: PackagePlus, title: t("brand4"), sub: t("brand4Sub") },
  ];
  const steps = [
    { title: t("s1"), sub: t("s1Sub"), us: false },
    { title: t("s2"), sub: t("s2Sub"), us: false },
    { title: t("s3"), sub: t("s3Sub"), us: false },
    { title: t("s4"), sub: t("s4Sub"), us: true },
  ];

  // Three routes in, sized by order: without this a buyer has to read the whole
  // page to learn whether they should check out, fill in the form or ask.
  const ways = [
    {
      icon: ShoppingBag, fit: t("way1Fit"), title: t("way1"), sub: t("way1Sub"),
      // No corporate boxes live: send them to the full shop, not a missing anchor.
      link: products.length > 0
        ? { href: "#ready", label: t("way1Link"), external: true }
        : { href: "/baskets", label: t("browseAll"), external: false },
      featured: false,
    },
    {
      icon: FileSpreadsheet, fit: t("way2Fit"), title: t("way2"), sub: t("way2Sub"),
      link: { href: "#bulk", label: t("way2Link"), external: true },
      featured: false,
    },
    {
      icon: MessagesSquare, fit: t("way3Fit"), title: t("way3"), sub: t("way3Sub"),
      link: { href: "/corporate/quote", label: tCorp("requestQuote"), external: false },
      featured: true,
    },
  ];
  // Only sections that actually render get a nav entry.
  const nav = [
    { id: "clients", label: t("navClients") },
    { id: "order", label: t("navOrder") },
    chapters.length > 0 && { id: "collections", label: t("navCollections") },
    products.length > 0 && { id: "ready", label: t("navReady") },
    { id: "branding", label: t("navBranding") },
    { id: "bulk", label: t("navBulk") },
    { id: "faq", label: t("navFaq") },
  ].filter((n): n is { id: string; label: string } => Boolean(n));

  return (
    <div>
      <JsonLd data={faqJsonLd(faq)} />

      {/* hero */}
      <section className="band-cream border-b border-line">
        <div className="container-x grid gap-12 py-14 lg:grid-cols-12 lg:items-center lg:py-20">
          <div className="lg:col-span-7">
            <p className="caps">{t("eyebrow")}</p>
            <h1 className="h-display mt-4 balance">{tCorp("pageTitle")}</h1>
            <p className="mt-6 max-w-xl text-[1.08rem] leading-relaxed text-ink-soft pretty">{t("lede")}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/corporate/quote" className="btn btn-primary btn-lg">
                {tCorp("requestQuote")} <ArrowRight />
              </Link>
              <a href={bulkForm} download className="btn btn-outline btn-lg">
                <Download /> {t("downloadForm")}
              </a>
            </div>
            <p className="mt-4 text-sm text-muted">{t("formMeta")}</p>
          </div>

          {fan.length > 0 && (
            // A fanned stack of the ready-to-order boxes: the corporate range at a glance.
            <div className="relative mx-auto aspect-5/4 w-full max-w-md lg:col-span-5 lg:max-w-none" aria-hidden>
              {fan.map((src, i) => (
                <div
                  key={src}
                  className={cn(
                    "absolute top-1/2 aspect-4/5 w-[56%] -translate-y-1/2 overflow-hidden rounded-lg border border-white bg-white shadow-[0_18px_40px_-18px_rgba(35,26,41,0.45)]",
                    fan.length === 1 && "left-[22%]",
                    fan.length > 1 && i === 0 && "left-[22%] z-20",
                    fan.length > 1 && i === 1 && "left-0 z-10 -rotate-6 scale-90",
                    i === 2 && "right-0 z-10 rotate-6 scale-90",
                  )}
                >
                  <Image src={src} alt="" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" priority={i === 0} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="container-x pb-10">
          <dl className="grid divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {stats.map((s) => (
              <div key={s.sub} className="py-5 sm:px-6 sm:first:pl-0">
                <dt className="font-display text-[1.6rem] leading-tight text-ink">{s.big}</dt>
                <dd className="caps mt-1 text-muted">{s.sub}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <SectionNav items={nav} label={t("navLabel")}>
        <Link href="/corporate/quote" className="btn btn-primary btn-sm">
          {tCorp("requestQuote")}
        </Link>
      </SectionNav>

      {/* named clients, straight after the pitch: proof before the detail */}
      <ClientLogoWall />

      {/* ways to order */}
      <section id="order" className={cn("band-cream border-y border-line", SECTION_ANCHOR)}>
        <div className="container-x section">
          <div className="max-w-2xl">
            <p className="caps">{t("waysEyebrow")}</p>
            <h2 className="h-section mt-4 balance">{t("waysTitle")}</h2>
            <p className="mt-4 text-ink-soft pretty">{t("waysLede")}</p>
          </div>
          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {ways.map(({ icon: Icon, fit, title, sub, link, featured }) => {
              const linkClass = cn(
                "mt-7 inline-flex items-center gap-1.5 text-sm font-semibold hover:underline",
                featured ? "text-white" : "text-violet-deep",
              );
              return (
                <li
                  key={title}
                  className={cn(
                    "flex flex-col rounded-lg border p-7 sm:p-8",
                    featured ? "band-ink border-transparent" : "border-line bg-white",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-md border",
                      featured ? "border-white/20" : "border-line-strong",
                    )}
                  >
                    <Icon className={cn("h-5 w-5", featured ? "text-gold-pale" : "text-violet-deep")} strokeWidth={1.6} />
                  </span>
                  <p className={cn("caps mt-7", featured ? "text-gold-pale" : "text-muted")}>{fit}</p>
                  <h3 className={cn("mt-2 font-display text-[1.6rem] leading-tight", featured ? "text-white" : "text-ink")}>{title}</h3>
                  <p className={cn("mt-3 flex-1 text-[0.95rem] leading-relaxed", featured ? "text-white/72" : "text-ink-soft")}>{sub}</p>
                  {link.external ? (
                    <a href={link.href} className={linkClass}>{link.label} <ArrowRight className="h-3.5 w-3.5" /></a>
                  ) : (
                    <Link href={link.href} className={linkClass}>{link.label} <ArrowRight className="h-3.5 w-3.5" /></Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* holiday planning */}
      <section className="band-ink">
        <div className="container-x section grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <span className="badge badge-gold">{t("holidayBadge")}</span>
            <h2 className="h-section mt-5 text-white balance">{t("holidayTitle")}</h2>
            <p className="mt-5 max-w-lg leading-relaxed text-white/72 pretty">{t("holidayBody")}</p>
            <Link href="/corporate/quote" className="btn btn-light btn-lg mt-8">
              {tCorp("requestQuote")} <ArrowRight />
            </Link>
            <p className="mt-4 text-sm text-white/50">{t("holidayNote")}</p>
          </div>
          <ul className="space-y-7 lg:col-span-5 lg:col-start-8 lg:self-center">
            {included.map(({ icon: Icon, title, sub }) => (
              <li key={title} className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <Icon className="h-4 w-4 text-gold-pale" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="font-semibold text-white">{title}</p>
                  <p className="mt-1 text-[0.95rem] text-white/65">{sub}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* chapters: live collections in place of a printed catalogue */}
      {chapters.length > 0 && (
        <section id="collections" className={cn("container-x section", SECTION_ANCHOR)}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <div className="max-w-2xl">
              <p className="caps">{t("chaptersEyebrow")}</p>
              <h2 className="h-section mt-4 balance">{t("chaptersTitle")}</h2>
              <p className="mt-4 text-ink-soft pretty">{t("chaptersLede")}</p>
            </div>
            <Link href="/baskets" className="link-draw shrink-0">
              {t("browseAll")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-7">
            {chapters.map((c) => (
              <li key={c.slug}>
                <Link href={chapterPath(c)} className="group block">
                  <span className="relative block aspect-4/5 overflow-hidden rounded-lg bg-cream">
                    {c.image && (
                      <Image
                        src={c.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    )}
                  </span>
                  <span className="mt-4 block font-display text-[1.35rem] leading-tight text-ink">{tc(c.name, locale)}</span>
                  {c.fromCents != null && (
                    <span className="mt-1 block text-sm text-muted">
                      {t("chapterMeta", { count: c.count, price: money(c.fromCents) })}
                    </span>
                  )}
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-deep group-hover:underline">
                    {t("shopOnline")} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {/* The PDF catalogue is sent on request, not hosted: its prices and
              contents are confirmed per quote, so a public copy would go stale. */}
          <p className="mt-10 text-sm text-ink-soft">
            {t("catalogueNote")}{" "}
            <a
              href={`mailto:${email}?subject=${encodeURIComponent(t("catalogueSubject"))}`}
              className="font-semibold text-violet-deep underline"
            >
              {t("catalogueLink")}
            </a>
          </p>
        </section>
      )}

      <div id="ready" className={SECTION_ANCHOR}>
        <ProductRail
          products={products}
          eyebrow={tCorp("readyEyebrow")}
          title={tCorp("readyTitle")}
          lede={tCorp("readyLede")}
          link="/recipients/clients"
          linkLabel={tCorp("shopCorporate")}
          tone="cream"
        />
      </div>

      {/* branding */}
      <section id="branding" className={cn("band-ink", SECTION_ANCHOR)}>
        <div className="container-x section">
          <p className="caps text-gold-pale">{t("brandEyebrow")}</p>
          <h2 className="h-section mt-4 text-white balance">{t("brandTitle")}</h2>
          <ul className="mt-10 grid overflow-hidden rounded-lg border border-white/12 sm:grid-cols-2 lg:grid-cols-4">
            {branding.map(({ icon: Icon, title, sub }) => (
              <li key={title} className="border-white/12 p-7 not-last:border-b sm:odd:border-r lg:border-b-0 lg:not-last:border-r">
                <span className="flex h-10 w-10 items-center justify-center rounded-md border border-white/20">
                  <Icon className="h-4 w-4 text-gold-pale" strokeWidth={1.8} />
                </span>
                <p className="mt-6 font-display text-[1.35rem] leading-tight text-white">{title}</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-white/65">{sub}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* bulk order */}
      <section id="bulk" className={cn("container-x section", SECTION_ANCHOR)}>
        <p className="caps">{t("bulkEyebrow")}</p>
        <h2 className="h-section mt-4 balance">{t("bulkTitle")}</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {steps.map((s, i) => (
            <li key={s.title} className="relative lg:pr-8">
              {/* the connecting rail, desktop only */}
              <span className="absolute left-0 right-0 top-[0.45rem] hidden h-px bg-line-strong lg:block" aria-hidden />
              <span className="relative block h-4 w-4 rounded-full border-4 border-cream bg-ink ring-1 ring-line-strong" aria-hidden />
              <span className="mt-5 block font-display text-[2.6rem] leading-none text-line-strong">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-3 font-display text-[1.35rem] leading-tight text-ink">{s.title}</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{s.sub}</p>
              <span className={cn("badge mt-4", s.us ? "badge-plum" : "border border-line-strong bg-white text-ink")}>
                {s.us ? t("us") : t("you")}
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap gap-3">
          <a href={bulkForm} download className="btn btn-primary btn-lg">
            <Download /> {t("downloadForm")}
          </a>
          <a href={`mailto:${email}`} className="btn btn-outline btn-lg">
            <Mail /> {t("emailUs", { email })}
          </a>
        </div>
        <p className="mt-4 text-sm text-ink-soft">
          {t("bulkNote")}{" "}
          <Link href="/corporate/quote" className="font-semibold text-violet-deep underline">{tCorp("requestQuote")}</Link>
        </p>
      </section>

      {/* FAQ: native <details>, so it works without client JS */}
      <section id="faq" className={cn("section band-cream border-t border-line", SECTION_ANCHOR)}>
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="caps">{t("faqEyebrow")}</p>
            <h2 className="h-section mt-4 balance">{t("faqTitle")}</h2>
          </div>
          <div className="lg:col-span-8">
            <div className="divide-y divide-line rounded-lg border border-line bg-white px-6 sm:px-8">
              {faq.map((item, i) => (
                <details key={item.q} className="group" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
                    <span className="text-[1.05rem] font-semibold leading-snug text-ink">{item.q}</span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink-soft transition-colors group-open:border-violet-deep group-open:bg-violet-deep group-open:text-white">
                      <Plus className="h-4 w-4 transition-transform group-open:rotate-45" strokeWidth={2} />
                    </span>
                  </summary>
                  <p className="pb-6 pr-14 text-[0.98rem] leading-relaxed text-ink-soft pretty">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* closing CTA: every way to reach us in one place */}
      <section className="container-x section">
        <div className="band-ink grid gap-10 rounded-lg px-7 py-12 sm:px-12 lg:grid-cols-12 lg:items-center lg:px-16 lg:py-16">
          <div className="lg:col-span-7">
            <p className="caps text-gold-pale">{t("ctaEyebrow")}</p>
            <h2 className="h-section mt-4 text-white balance">{t("ctaTitle")}</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-white/72 pretty">{t("ctaBody")}</p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4 lg:col-start-9">
            <Link href="/corporate/quote" className="btn btn-light btn-lg">
              {tCorp("requestQuote")} <ArrowRight />
            </Link>
            {phone && (
              <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="btn btn-outline-light btn-lg">
                <Phone /> {t("ctaCall", { phone })}
              </a>
            )}
            <a href={`mailto:${email}`} className="btn btn-outline-light btn-lg">
              <Mail /> {t("emailUs", { email })}
            </a>
            <p className="mt-1 text-sm text-white/50">{tCorp("note")}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
