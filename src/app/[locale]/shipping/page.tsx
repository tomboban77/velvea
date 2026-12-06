import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { Link } from "@/i18n/routing";
import { ProsePage } from "@/components/ui/ProsePage";
import { getSettings } from "@/lib/settings";
import { getZonesForDisplay } from "@/lib/zones";
import { t } from "@/lib/i18n-content";

const EN = {
  metaTitle: "Gift basket delivery and shipping across Canada",
  eyebrow: "Support",
  title: "Delivery",
  intro: "Where we deliver, what it costs, and how soon your gift arrives.",

  whereH: "Where we deliver",
  whereP1:
    "We deliver across Canada. Orders in Mississauga and the Greater Toronto Area are delivered by us directly, with same-day delivery on eligible orders. Everywhere else in Ontario, and Quebec, the Atlantic provinces, the Prairies and British Columbia, travels with a tracked courier. Yukon and a few remote fly-in communities are priced by hand: checkout will ask you to contact us. We do not deliver to the Northwest Territories or Nunavut. For a gift going to the United States, contact us before ordering and we will tell you what we can send and what it costs.",
  whereP2:
    "Your delivery options and their exact cost appear at checkout as soon as you enter the recipient's postal code. It is the postal code, not the city name, that determines the area, so there is no guesswork about whether an address qualifies.",

  pickupH: "Pickup is always free",
  pickupA: "Collect your order from ",
  pickupB: ". There is no charge for pickup, and it is available for every order regardless of where you live.",

  localH: "Local delivery",
  localLead: "We drive these ourselves:",
  localSameDay: (cutoff: string, surcharge?: string) =>
    `, same-day on orders placed before ${cutoff} ET${surcharge ? ` for an extra ${surcharge}` : ""}`,
  localNextDay: ", next available day",
  localNote:
    "The same-day cutoff for each area is listed above and shown again at checkout alongside the price. Same-day orders arrive between 7 and 11 pm on weekdays, or during business hours when the gift is going to an office (say so in the delivery notes at checkout); on Saturdays and Sundays we deliver through the day, and the time depends on that day's orders. We take a limited number of deliveries each day, so once a day is full, checkout offers the next open one. Bouquets and some flower baskets need extra preparation time, shown on their product page, so they are not available same-day. Orders of 3 or more baskets also need 2 days, and an online order holds up to 10 baskets. For anything larger, request a corporate quote and we'll arrange it.",

  shipH: "Shipping across Canada",
  shipArriving: (min: number, max: number) => `, arriving in roughly ${min}–${max} business days`,
  shipExtra: (fee: string) => `, plus ${fee} for each additional basket`,
  shipP:
    "Shipped orders travel in a protective outer box. Transit times are estimates rather than guarantees: once a parcel is with the courier, the final leg is theirs, and remote areas can take longer. If you need a gift to arrive on a particular day, choose local delivery or pickup where you can, and order with room to spare.",

  noShipH: "Baskets we cannot ship",
  noShipP:
    "Some baskets are too perishable to travel: anything fresh, chilled or heavy on chocolate. Those are marked on their product page and are available for local delivery and pickup only. If one is in your bag and you have entered an address we would have to ship to, checkout will tell you before you pay rather than after. Bouquets are local only. A hamper that includes fresh flowers can be shipped, but the flowers may fade on the way, so on a courier order you can ask for artificial flowers instead in the delivery notes at checkout.",

  handH: "Hand-packed to order",
  handA:
    "Every basket is assembled after you order and finished by hand in the style shown online. If an item is unavailable, we replace it with one of equal or greater value. Orders placed after ",
  handB: " ET begin their preparation the following day.",

  finalH: "All sales are final",
  finalP:
    "Because each basket is perishable and made for one recipient, we cannot accept returns, exchanges or cancellations once an order is placed. If a basket arrives damaged, incomplete or not as ordered, write to us within 48 hours of delivery with a photo and we will make it right.",
};

const FR: typeof EN = {
  metaTitle: "Livraison et expédition de paniers-cadeaux partout au Canada",
  eyebrow: "Soutien",
  title: "Livraison",
  intro: "Où nous livrons, ce que cela coûte et quand votre cadeau arrive.",

  whereH: "Où nous livrons",
  whereP1:
    "Nous livrons partout au Canada. Les commandes à Mississauga et dans la région du Grand Toronto sont livrées directement par nous, le jour même pour les commandes admissibles. Partout ailleurs en Ontario, ainsi qu’au Québec, dans les provinces de l’Atlantique, les Prairies et en Colombie-Britannique, elles voyagent avec un messager offrant le suivi. Le Yukon et quelques communautés éloignées accessibles par avion font l’objet d’un tarif établi à la main : la caisse vous invitera à nous contacter. Nous ne livrons pas dans les Territoires du Nord-Ouest ni au Nunavut. Pour un cadeau destiné aux États-Unis, écrivez-nous avant de commander : nous vous dirons ce que nous pouvons envoyer et à quel prix.",
  whereP2:
    "Vos options de livraison et leur coût exact s'affichent à la caisse dès que vous saisissez le code postal du destinataire. C'est le code postal, et non le nom de la ville, qui détermine le secteur, de sorte qu'il n'y a aucune incertitude quant à l'admissibilité d'une adresse.",

  pickupH: "Le ramassage est toujours gratuit",
  pickupA: "Récupérez votre commande au ",
  pickupB: ". Le ramassage est sans frais et offert pour toutes les commandes, peu importe où vous habitez.",

  localH: "Livraison locale",
  localLead: "Nous les livrons nous-mêmes :",
  localSameDay: (cutoff: string, surcharge?: string) =>
    `, le jour même pour les commandes passées avant ${cutoff} (HE)${surcharge ? `, avec un supplément de ${surcharge}` : ""}`,
  localNextDay: ", le prochain jour disponible",
  localNote:
    "L'heure limite du jour même pour chaque secteur est indiquée ci-dessus et de nouveau à la caisse, à côté du prix. Les commandes du jour même arrivent entre 19 h et 23 h en semaine, ou pendant les heures ouvrables lorsque le cadeau est destiné à un bureau (indiquez-le dans les consignes de livraison à la caisse); le samedi et le dimanche, nous livrons tout au long de la journée et l'heure dépend des commandes du jour. Nous acceptons un nombre limité de livraisons par jour : lorsqu'une journée est complète, la caisse propose la suivante. Les bouquets et certains paniers fleuris demandent plus de temps de préparation, indiqué sur leur page de produit, et ne sont donc pas offerts le jour même. Les commandes de 3 paniers ou plus demandent aussi 2 jours, et une commande en ligne peut contenir jusqu'à 10 paniers. Pour une commande plus importante, demandez un devis d'entreprise et nous l'organiserons.",

  shipH: "Expédition au Canada",
  shipArriving: (min: number, max: number) => `, livraison en environ ${min} à ${max} jours ouvrables`,
  shipExtra: (fee: string) => `, plus ${fee} pour chaque panier supplémentaire`,
  shipP:
    "Les commandes expédiées voyagent dans une boîte extérieure protectrice. Les délais de transit sont des estimations et non des garanties : une fois le colis confié au messager, la dernière étape lui appartient, et les régions éloignées peuvent prendre plus de temps. Si un cadeau doit arriver un jour précis, choisissez la livraison locale ou le ramassage lorsque c'est possible, et commandez avec une bonne marge.",

  noShipH: "Paniers que nous ne pouvons pas expédier",
  noShipP:
    "Certains paniers sont trop périssables pour voyager : tout ce qui est frais, réfrigéré ou riche en chocolat. Ils sont indiqués comme tels sur leur page de produit et sont offerts uniquement pour la livraison locale et le ramassage. Si l'un d'eux est dans votre sac et que vous avez saisi une adresse vers laquelle nous devrions expédier, la caisse vous en avisera avant le paiement, et non après. Les bouquets sont réservés à la livraison locale. Un panier qui comprend des fleurs fraîches peut être expédié, mais les fleurs peuvent se faner en route : pour une commande par messager, vous pouvez demander des fleurs artificielles dans les consignes de livraison à la caisse.",

  handH: "Emballé à la main, sur commande",
  handA:
    "Chaque panier est assemblé après votre commande et fini à la main dans le style présenté en ligne. Si un article n'est pas disponible, nous le remplaçons par un autre de valeur égale ou supérieure. Les commandes passées après ",
  handB: " (HE) commencent leur préparation le jour suivant.",

  finalH: "Toutes les ventes sont finales",
  finalP:
    "Comme chaque panier est périssable et confectionné pour un seul destinataire, nous ne pouvons accepter ni retour, ni échange, ni annulation une fois la commande passée. Si un panier arrive endommagé, incomplet ou non conforme à la commande, écrivez-nous dans les 48 heures suivant la livraison en joignant une photo, et nous corrigerons la situation.",
};

const COPY = { en: EN, fr: FR };

function copyFor(locale: string) {
  return COPY[locale === "fr" ? "fr" : "en"];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = copyFor(locale);
  return pageMetadata({ locale, path: "/shipping", title: c.metaTitle, description: c.intro });
}

export const dynamic = "force-dynamic";

export default async function ShippingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = copyFor(locale);

  // Read from the zones themselves. This page used to promise Canada-wide
  // shipping, free delivery over a threshold and next-day express, none of
  // which were true — a policy page that restates the configuration cannot
  // drift away from it.
  const [settings, zones] = await Promise.all([getSettings(), getZonesForDisplay()]);
  const local = zones.filter((z) => z.kind === "LOCAL");
  const shipping = zones.filter((z) => z.kind === "SHIPPING");
  const pickup = zones.find((z) => z.kind === "PICKUP");
  const sameDay = local.find((z) => z.sameDayCutoff);

  const money = (cents: number) =>
    new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", {
      style: "currency",
      currency: "CAD",
    }).format(cents / 100);

  return (
    <ProsePage eyebrow={c.eyebrow} title={c.title} intro={c.intro}>
      <h2>{c.whereH}</h2>
      <p>{c.whereP1}</p>
      <p>{c.whereP2}</p>
      <p>
        <Link href="/delivery">{locale === "fr" ? "Voir les zones de livraison ville par ville" : "See delivery areas city by city"}</Link>
      </p>

      {pickup && (
        <>
          <h2>{c.pickupH}</h2>
          <p>
            {c.pickupA}
            {settings.contact.addressLine}, {settings.contact.city}, {settings.contact.province}{" "}
            {settings.contact.postalCode}
            {c.pickupB}
          </p>
        </>
      )}

      {local.length > 0 && (
        <>
          <h2>{c.localH}</h2>
          <p>{c.localLead}</p>
          <ul>
            {local.map((z) => (
              <li key={z.id}>
                <strong>{t(z.name, locale)}</strong>: {money(z.baseFeeCents)}
                {/* The surcharge is what checkout adds for same-day (pricing.ts); naming
                    only the base fee here made the city pages look like they disagreed. */}
                {z.sameDayCutoff
                  ? c.localSameDay(z.sameDayCutoff, z.sameDaySurchargeCents > 0 ? money(z.sameDaySurchargeCents) : undefined)
                  : c.localNextDay}
              </li>
            ))}
          </ul>
          {sameDay && <p>{c.localNote}</p>}
        </>
      )}

      {shipping.length > 0 && (
        <>
          <h2>{c.shipH}</h2>
          <ul>
            {shipping.map((z) => (
              <li key={z.id}>
                <strong>{t(z.name, locale)}</strong>: {money(z.baseFeeCents)}
                {c.shipArriving(z.minLeadDays, z.maxLeadDays)}
                {z.extraItemCents > 0 && c.shipExtra(money(z.extraItemCents))}
              </li>
            ))}
          </ul>
          <p>{c.shipP}</p>
        </>
      )}

      <h2>{c.noShipH}</h2>
      <p>{c.noShipP}</p>

      <h2>{c.handH}</h2>
      <p>
        {c.handA}
        {settings.delivery.orderCutoff}
        {c.handB}
      </p>

      <h2>{c.finalH}</h2>
      <p>{c.finalP}</p>
    </ProsePage>
  );
}
