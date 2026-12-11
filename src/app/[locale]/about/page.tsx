import { setRequestLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import {
  ArrowRight,
  Clock,
  Gift,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  PenLine,
  Phone,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PromiseBar } from "@/components/home/PromiseBar";
import { TheWay } from "@/components/home/TheWay";
import { GoogleReviews } from "@/components/home/GoogleReviews";
import { getSettings } from "@/lib/settings";
import { pageMetadata } from "@/lib/seo";

// Same cadence as the homepage: the Google review cards word their age
// ("2 weeks ago") at render time, and the contact details come from settings.
export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({
    locale,
    path: "/about",
    title: t("aboutTitle"),
    description: t("aboutDescription"),
  });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("atelier");
  const ta = await getTranslations("aboutPage");
  const tp = await getTranslations("pdp");
  const { contact, social } = await getSettings();

  // Every card restates a commitment made elsewhere on the site (product
  // pages, FAQ, checkout, contact). Don't add one here that the business
  // does not already keep.
  const standards = [
    { icon: Gift, title: ta("c1"), body: ta("c1Body") },
    { icon: PackageCheck, title: ta("c2"), body: ta("c2Body") },
    { icon: RefreshCw, title: ta("c3"), body: ta("c3Body") },
    { icon: PenLine, title: ta("c4"), body: ta("c4Body") },
    { icon: ShieldCheck, title: ta("c5"), body: ta("c5Body") },
    { icon: MessageCircle, title: ta("c6"), body: ta("c6Body") },
  ];

  const facts = [
    [t("factFoundedLabel"), t("factFoundedValue")],
    [t("factBasedLabel"), t("factBasedValue")],
    [t("factMadeLabel"), t("factMadeValue")],
  ];

  // Same four details, same wording as /contact: the studio is a workroom,
  // so the address always carries "by appointment".
  const reach = [
    { icon: Mail, label: ta("email"), value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: ta("phone"), value: contact.phone, href: `tel:${contact.phone}` },
    { icon: MapPin, label: ta("studio"), value: `${contact.addressLine}, ${contact.city}, ${contact.province}` },
    { icon: Clock, label: ta("hours"), value: contact.hours },
  ].filter((c) => c.value);

  return (
    <div>
      {/* Opening band: the story on the left, the work on the right, so the
          first screen is never half empty on a wide display. */}
      <div className="band-cream border-b border-line">
        <div className="container-x pb-10 pt-5 lg:pb-14">
          <Breadcrumb items={[{ label: tp("home"), href: "/" }, { label: t("eyebrow"), href: "/about" }]} />
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <header>
              <p className="caps mb-3">{t("eyebrow")}</p>
              <h1 className="h-display balance">{t("title")}</h1>
              <p className="mt-5 max-w-xl text-[1.08rem] leading-relaxed text-ink-soft pretty">{ta("heroLede")}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/baskets" className="btn btn-primary">
                  {ta("ctaShop")} <ArrowRight />
                </Link>
                <Link href="/corporate" className="btn btn-outline">
                  {ta("ctaCorporate")}
                </Link>
              </div>
              <p className="mt-7 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-muted">{t("badge")}</p>
            </header>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-sand lg:aspect-[3/2]">
              <Image
                src="/images/gifting-editorial.webp"
                alt={ta("heroAlt")}
                fill
                priority
                sizes="(max-width:1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <PromiseBar />

      {/* Founder. Copy sticks to what the business has stated (name, role,
          2026, Mississauga, the belief, started with her husband): no invented
          biography. The block is
          held to a reading width on purpose; at full container width the
          portrait grew past what a phone photo can carry and the text drifted
          away from it. */}
      <section className="container-x section" aria-labelledby="founder-name">
        <div className="mx-auto grid max-w-[80rem] items-center gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">
          <div className="md:col-span-5 lg:col-span-4">
            <div className="relative mx-auto max-w-xs pb-3 pr-3 md:max-w-none">
              {/* Offset lilac panel behind the portrait, the only ornament. */}
              <div aria-hidden className="absolute bottom-0 left-3 right-0 top-3 rounded-lg bg-lilac-deep/60" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-cream">
                <Image
                  src="/images/soumya-thomas.webp"
                  alt={t("founderAlt")}
                  fill
                  // Above the default 75: the source is a soft phone portrait
                  // and AVIF at 75 smeared the face and hair visibly.
                  quality={92}
                  sizes="(max-width:767px) 20rem, (max-width:1023px) 40vw, 26rem"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          <div className="md:col-span-7 lg:col-span-8">
            <p className="caps">{t("founderEyebrow")}</p>
            <h2 id="founder-name" className="h-section mt-3">Soumya Thomas</h2>
            <p className="mt-2 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-muted">{t("founderRole")}</p>
            <blockquote className="mt-7 border-l-2 border-violet-deep pl-6 font-display text-[1.35rem] italic leading-[1.4] text-ink sm:text-[1.7rem]">
              “{t("body1")}”
            </blockquote>
            <div className="mt-7 grid gap-5 text-[1.02rem] leading-relaxed text-ink-soft lg:grid-cols-2 lg:gap-10">
              <p className="pretty">{t("founderBelief")}</p>
              <p className="pretty">{t("founderBio")}</p>
            </div>
            <dl className="mt-8 grid grid-cols-1 gap-y-5 border-y border-line py-6 sm:grid-cols-3 sm:gap-x-6">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-muted">{label}</dt>
                  <dd className="mt-1.5 font-display text-[1.15rem] font-medium text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* How an order goes, and where we deliver: the homepage section. */}
      <TheWay />

      <section className="container-x section" aria-labelledby="standards-title">
        <div className="max-w-2xl">
          <p className="caps mb-3">{ta("standardsEyebrow")}</p>
          <h2 id="standards-title" className="h-section balance">{ta("standardsTitle")}</h2>
          <p className="mt-3 max-w-xl text-[1.02rem] leading-relaxed text-ink-soft pretty">{ta("standardsLede")}</p>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {standards.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-5 rounded-lg border border-line bg-white p-7">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-lilac text-violet-deep">
                <Icon className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="font-display text-[1.3rem] font-medium leading-tight text-ink">{title}</h3>
                <p className="mt-2 text-[0.96rem] leading-relaxed text-ink-soft pretty">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Real reviews from the Google Business Profile; renders nothing until
          the owner lists some in lib/google-reviews.ts. */}
      <GoogleReviews />

      <section className="container-x section" aria-labelledby="reach-title">
        <SectionHeading eyebrow={ta("reachEyebrow")} title={ta("reachTitle")} lede={ta("reachLede")} link="/contact" linkLabel={ta("reachLink")} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {reach.map(({ icon: Icon, label, value, href }) => {
            const inner = (
              <>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-lilac text-violet-deep">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <div className="min-w-0">
                  <p className="text-sm text-muted">{label}</p>
                  <p className="break-words font-semibold text-ink">{value}</p>
                </div>
              </>
            );
            return href ? (
              <a key={label} href={href} className="flex items-center gap-4 rounded-lg border border-line bg-white p-5 card-hover">{inner}</a>
            ) : (
              <div key={label} className="flex items-center gap-4 rounded-lg border border-line bg-white p-5">{inner}</div>
            );
          })}
        </div>
        {social.googleBusiness && (
          <p className="mt-6 text-sm">
            <a href={social.googleBusiness} className="link-draw" target="_blank" rel="noopener noreferrer">
              {ta("reachGoogle")} <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </p>
        )}
      </section>

      <section className="band-plum">
        <div className="container-x section-sm flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <h2 className="h-sub text-white balance">{ta("closeTitle")}</h2>
            <p className="mt-3 text-white/75 pretty">{ta("closeBody")}</p>
            <p className="mt-5 text-[0.95rem] text-white/75">
              {ta("makers")}{" "}
              <Link href="/partners" className="font-semibold text-white underline underline-offset-4">
                {ta("makersLink")} →
              </Link>
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/baskets" className="btn btn-light">
              {ta("ctaShop")} <ArrowRight />
            </Link>
            <Link href="/corporate" className="btn btn-outline-light">
              {ta("ctaCorporate")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
