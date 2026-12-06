import { buildMerchantFeed, type MerchantFeedLocale } from "@/lib/merchant-feed";
import { getMerchantFeedProducts } from "@/lib/queries";
import { siteOrigin } from "@/lib/seo";

/**
 * Product feeds fetched by Google Merchant Center on a schedule:
 *   /feeds/google-en.xml   primary feed, English
 *   /feeds/google-fr.xml   second feed, French
 *
 * The file names carry an extension on purpose: the middleware matcher skips
 * any path with a dot, so these never pass through locale routing.
 *
 * A database error is left to throw. A 500 makes Merchant Center keep the
 * last good copy and retry; an empty feed would read as "every product was
 * removed" and take the listings down.
 */
export const dynamic = "force-dynamic";

const FILES: Record<string, MerchantFeedLocale> = {
  "google-en.xml": "en",
  "google-fr.xml": "fr",
};

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const locale = FILES[file];
  if (!locale) return new Response("Not found", { status: 404 });

  const products = await getMerchantFeedProducts();
  const body = buildMerchantFeed(products, { locale, origin: siteOrigin() });

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=900, s-maxage=900",
      // A data file for Merchant Center, not a page for search results.
      "X-Robots-Tag": "noindex",
    },
  });
}
