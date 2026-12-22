import { getLocale, getTranslations } from "next-intl/server";
import { ArrowRight, Star, ShieldCheck } from "lucide-react";
import { Link } from "@/i18n/routing";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { getApprovedReviews, getReviewStats } from "@/lib/queries";
import { t as tc } from "@/lib/i18n-content";
import { formatDate } from "@/lib/utils";

type Props = {
  /**
   * Rendered inside another section (the Google reviews band on the homepage):
   * no band of its own and a smaller heading, so the page has one reviews
   * section instead of two a few screens apart.
   */
  embedded?: boolean;
};

/** Renders only genuine, approved reviews. Nothing is shown until they exist. */
export async function Reviews({ embedded = false }: Props) {
  const t = await getTranslations("reviews");
  const tCommon = await getTranslations("common");
  const locale = await getLocale();
  const [rows, stats] = await Promise.all([getApprovedReviews(3), getReviewStats()]);
  if (!rows.length) return null;

  const cards = (
    <div className={embedded ? "mt-7 grid gap-5 md:grid-cols-3" : "mt-10 grid gap-5 md:grid-cols-3"}>
      {rows.map((r, i) => (
        <Reveal key={r.id} delay={i * 90}>
          <figure className="flex h-full flex-col rounded-lg border border-line bg-white p-6">
            <div className="flex items-center justify-between">
              <div className="stars">
                {Array.from({ length: r.rating }).map((_, s) => (
                  <Star key={s} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="text-xs text-muted">{formatDate(r.createdAt, locale === "fr" ? "fr-CA" : "en-CA")}</span>
            </div>
            {r.title && <figcaption className="mt-4 font-display text-xl text-ink">{r.title}</figcaption>}
            <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">“{r.body}”</blockquote>
            {r.product && (
              <p className="mt-4 border-t border-line pt-4 text-xs text-muted">
                <span className="uppercase tracking-wider">{tCommon("reviewed")}</span>{" "}
                <span className="font-medium text-ink-soft">{tc(r.product.name, locale)}</span>
              </p>
            )}
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-ink">{r.authorName}</p>
                {r.authorLocation && <p className="text-xs text-muted">{r.authorLocation}</p>}
              </div>
              {r.verified && (
                <span className="flex items-center gap-1 text-[0.65rem] font-semibold uppercase tracking-wider text-violet-deep">
                  <ShieldCheck className="h-3.5 w-3.5" /> {tCommon("verifiedBuyer")}
                </span>
              )}
            </div>
          </figure>
        </Reveal>
      ))}
    </div>
  );

  if (embedded) {
    return (
      <div className="mt-12 border-t border-line pt-10">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div>
            <p className="caps">{t("eyebrow")}</p>
            {stats.count > 0 && (
              <p className="mt-2 text-ink-soft">{t("summary", { rating: stats.avg.toFixed(1), count: stats.count })}</p>
            )}
          </div>
          <Link href="/reviews" className="link-draw shrink-0">
            {t("readAll")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {cards}
      </div>
    );
  }

  return (
    <section className="section band-cream border-t border-line">
      <div className="container-x">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          lede={stats.count > 0 ? t("summary", { rating: stats.avg.toFixed(1), count: stats.count }) : undefined}
          link="/reviews"
          linkLabel={t("readAll")}
        />
        {cards}
      </div>
    </section>
  );
}
