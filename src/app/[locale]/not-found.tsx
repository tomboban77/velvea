import { Link } from "@/i18n/routing";
import { getLocale } from "next-intl/server";
import { ArrowRight, Search } from "lucide-react";

/**
 * A wrong link should still leave someone one step from what they came for:
 * a search box and the pages most visits are headed to. The form posts to the
 * search page of the current language (EN lives at the root, FR under /fr).
 */
export default async function NotFound() {
  const locale = await getLocale();
  const fr = locale === "fr";
  const links = fr
    ? [
        { href: "/baskets", label: "Tous les paniers", sub: "La collection complète" },
        { href: "/occasions", label: "Par occasion", sub: "Anniversaire, remerciement, fêtes" },
        { href: "/corporate", label: "Cadeaux d'entreprise", sub: "Clients et équipes" },
        { href: "/custom-basket", label: "Panier sur mesure", sub: "Dites-nous ce que vous imaginez" },
        { href: "/delivery", label: "Zones de livraison", sub: "Grand Toronto et tout le Canada" },
        { href: "/contact", label: "Nous joindre", sub: "Nous répondons rapidement" },
      ]
    : [
        { href: "/baskets", label: "All gift baskets", sub: "The full collection" },
        { href: "/occasions", label: "Shop by occasion", sub: "Birthday, thank you, holidays" },
        { href: "/corporate", label: "Corporate gifting", sub: "For clients and teams" },
        { href: "/custom-basket", label: "Custom basket", sub: "Tell us what you have in mind" },
        { href: "/delivery", label: "Delivery areas", sub: "The GTA and across Canada" },
        { href: "/contact", label: "Contact us", sub: "We reply quickly" },
      ];

  return (
    <div>
      <div className="band-cream border-b border-line">
        <div className="container-x py-16 text-center lg:py-24">
          <p className="caps">{fr ? "Erreur 404" : "Error 404"}</p>
          <h1 className="h-display mt-4 balance">{fr ? "Page introuvable" : "We couldn't find that page"}</h1>
          <p className="mx-auto mt-4 max-w-md text-ink-soft pretty">
            {fr
              ? "Le lien est peut-être ancien, ou la page a changé d'adresse. Cherchez un panier ou repartez d'une des pages ci-dessous."
              : "The link may be old, or the page has moved. Search for a basket or start from one of the pages below."}
          </p>
          <form action={fr ? "/fr/search" : "/search"} className="mx-auto mt-8 max-w-xl">
            <div className="search-form">
              <input
                name="q"
                placeholder={fr ? "Rechercher des paniers…" : "Search gift baskets…"}
                aria-label={fr ? "Rechercher" : "Search"}
              />
              <button type="submit" aria-label={fr ? "Rechercher" : "Search"}>
                <Search className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="container-x section-sm">
        <ul className="grid overflow-hidden rounded-lg border border-line bg-white sm:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => (
            // -1px margins tuck each cell's rule under its neighbour, so the
            // grid shows single hairlines at every column count.
            <li key={l.href} className="-mb-px -mr-px border-b border-r border-line">
              <Link href={l.href} className="group flex items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-cream">
                <span>
                  <span className="block font-display text-[1.2rem] leading-tight text-ink">{l.label}</span>
                  <span className="mt-1 block text-sm text-muted">{l.sub}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-violet-deep transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
