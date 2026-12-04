/**
 * Submit every URL in the live sitemap to IndexNow (Bing, and through Bing the
 * index Copilot and ChatGPT search read).
 *
 * Why this exists: the storefront only pings IndexNow from the admin save
 * actions (src/lib/indexnow.ts). Anything published by script, such as
 * `seed:guides`, `import:products` or `occasions:collections`, never pinged,
 * and Bing Webmaster Tools flagged it ("recently published pages were not
 * submitted via IndexNow", 3 Dec 2026). Run this after any scripted publish.
 *
 *   npm run indexnow:submit             report only: counts what would be sent
 *   npm run indexnow:submit -- --write  send
 *   npm run indexnow:submit -- --write --match /guides/   only URLs containing the text
 *
 * Reads nothing private: the URL list is the public sitemap and the key is the
 * one the site already serves at /indexnow.txt. No database, no env file.
 * A 200 or 202 means the list was received, not that anything was indexed.
 */
// Makes this file a module, so its `main` does not collide with other scripts' under tsc.
export {};

const ORIGIN = "https://www.velvea.ca";
const UA = "velvea-indexnow-submit";

async function text(url: string): Promise<string> {
  const res = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`${url} returned ${res.status}`);
  return res.text();
}

async function main() {
  const args = process.argv.slice(2);
  const write = args.includes("--write");
  const matchAt = args.indexOf("--match");
  const match = matchAt >= 0 ? args[matchAt + 1] : undefined;

  const key = (await text(`${ORIGIN}/indexnow.txt`)).trim();
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) throw new Error("No valid key at /indexnow.txt. Is INDEXNOW_KEY set in Vercel?");

  const sitemap = await text(`${ORIGIN}/sitemap.xml`);
  const all = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, "&"));
  const urlList = match ? all.filter((u) => u.includes(match)) : all;
  if (urlList.length === 0) throw new Error(match ? `No sitemap URL contains "${match}".` : "The sitemap is empty.");

  console.log(`${urlList.length} of ${all.length} sitemap URLs selected.`);
  if (!write) {
    console.log("Report only. Add -- --write to submit.");
    return;
  }

  // The protocol takes up to 10,000 URLs per request; the sitemap is far below that.
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(ORIGIN).host, key, keyLocation: `${ORIGIN}/indexnow.txt`, urlList }),
    signal: AbortSignal.timeout(30000),
  });
  if (res.status !== 200 && res.status !== 202) throw new Error(`IndexNow answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
  console.log(`Submitted. IndexNow answered ${res.status}.`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
