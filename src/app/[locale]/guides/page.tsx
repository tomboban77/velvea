import { setRequestLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { notFound } from "next/navigation";
import { Pagination } from "@/components/shop/Pagination";
import { countPublishedArticles, getPublishedArticles } from "@/lib/queries";
import { t as tc } from "@/lib/i18n-content";
import { cn } from "@/lib/utils";
import { pageMetadata, parsePage, totalPages } from "@/lib/seo";

/**
 * The hub used to take the newest 24 and stop, with no way to page: once there
 * were more guides than that, the older ones had no link from here at all.
 */
const GUIDES_PER_PAGE = 24;

export const dynamic = "force-dynamic";
export async function generateMetadata({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ category?: string; page?: string }> }) {
  const [{ locale }, { category, page: rawPage }] = await Promise.all([params, searchParams]);
  const t = await getTranslations({ locale, namespace: "meta" });
  const page = parsePage(rawPage) ?? 1;
  // Page 2 is its own page with its own canonical, same policy as the product
  // listings. A category filter is an uncurated subset: crawlable, not indexed.
  return pageMetadata({
    locale,
    path: `/guides${page > 1 ? `?page=${page}` : ""}`,
    title: t("guidesTitle"),
    description: t("guidesDescription"),
    index: !category,
  });
}

export default async function GuidesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string; page?: string }>;
}) {
  const { locale } = await params;
  const { category, page: rawPage } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("guides");
  const tp = await getTranslations("pdp");
  const page = parsePage(rawPage);
  const total = await countPublishedArticles(category);
  const pages = totalPages(total, GUIDES_PER_PAGE);
  if (page === null || (page > 1 && page > pages)) notFound();
  const articles = await getPublishedArticles({ category, limit: GUIDES_PER_PAGE, skip: (page - 1) * GUIDES_PER_PAGE });
  const cats = ["CORPORATE", "SYMPATHY", "OCCASIONS", "RECIPIENTS", "SEASONAL", "ETIQUETTE"];

  return (
    <div>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} lede={t("lede")} breadcrumb={[{ label: tp("home"), href: "/" }, { label: t("title"), href: "/guides" }]}>
        <div className="mt-7 flex flex-wrap gap-2">
          <Link href="/guides" className={cn("chip", !category && "is-active")}>{t("all")}</Link>
          {cats.map((c) => (
            <Link key={c} href={`/guides?category=${c}`} className={cn("chip capitalize", category === c && "is-active")}>
              {c.toLowerCase()}
            </Link>
          ))}
        </div>
      </PageHeader>

      <div className="container-x py-10 lg:py-14">
        {articles.length === 0 ? (
          <p className="rounded-lg border border-dashed border-line-strong bg-cream/60 px-6 py-16 text-center text-ink-soft">
            {t("comingSoon")}
          </p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 3xl:grid-cols-4">
            {articles.map((a) => (
              <Link key={a.id} href={`/guides/${a.slug}`} className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white card-hover">
                {a.coverImage && (
                  <div className="relative aspect-video bg-cream">
                    <Image src={a.coverImage} alt="" fill sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-7">
                  <p className="caps">{a.category.toLowerCase()}</p>
                  <h2 className="mt-3 font-display text-[1.5rem] font-medium leading-snug text-ink group-hover:text-violet-deep">{tc(a.title, locale)}</h2>
                  <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink-soft">{tc(a.excerpt, locale)}</p>
                  <span className="link-draw mt-6">
                    {t("readGuide")} <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
        <Pagination page={page} totalPages={pages} basePath="/guides" params={{ category }} />
      </div>
    </div>
  );
}
