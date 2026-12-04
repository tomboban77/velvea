import type { GuideSeed } from "./types";

/**
 * Country spoke of `send-gift-to-canada.ts`. Targets "send gift to Canada
 * from Japan", "send gift to host family in Canada", "send gift to Toronto /
 * Vancouver from Japan". Specifics: the host-family thank-you, no oseibo or
 * okaeshi custom in Canada, JCB, address order, the UTC+9 clock.
 *
 * Outside facts (general knowledge, written 3 Dec 2026):
 *  - CBSA CAN$60 gift exemption, checked 15 Nov 2026 for the hub guide.
 *  - Japan is UTC+9 all year; Toronto noon is 2:00 am the next day in winter
 *    and 1:00 am the next day in summer.
 *  - Mother's Day and Father's Day fall on the same Sundays in both
 *    countries. New Year is a one-day holiday in Canada (1 January).
 *
 * Our own facts: checkout shows whatever the Stripe account has enabled, so
 * the copy recommends Visa/Mastercard and does not promise JCB. Site and
 * emails are English/French only. No product names and no prices.
 */
export const sendGiftFromJapan: GuideSeed = {
  slug: "send-a-gift-to-canada-from-japan",
  category: "OCCASIONS",
  readMinutes: 6,
  featured: false,
  title: {
    en: "How to send a gift to Canada from Japan",
    fr: "Comment envoyer un cadeau au Canada depuis le Japon",
  },
  excerpt: {
    en: "A thank-you for a host family, a birthday present for a daughter on a working holiday, a gift for Canadian in-laws. What posting from Japan involves, how to have a gift delivered from inside Canada, and how Canadian gift customs differ from the ones you know.",
    fr: "Un remerciement pour une famille d'accueil, un cadeau d'anniversaire pour une fille en permis vacances-travail, un présent pour une belle-famille canadienne. Ce que suppose un envoi postal depuis le Japon, comment faire livrer un cadeau depuis le Canada et en quoi les usages canadiens diffèrent des vôtres.",
  },
  seoTitle: {
    en: "Send a Gift to Canada from Japan: Host Families, Birthdays, Delivery",
    fr: "Envoyer un cadeau au Canada depuis le Japon",
  },
  seoDescription: {
    en: "Send a gift to a host family, a student or relatives in Canada from Japan. EMS and the CAN$60 customs limit, which cards work, the time difference with Toronto, and delivery from a gift studio inside Canada.",
    fr: "Envoyez un cadeau à une famille d'accueil, à un étudiant ou à des proches au Canada depuis le Japon. EMS et la limite de douane de 60 $ CA, les cartes acceptées, le décalage avec Toronto et la livraison depuis un atelier au Canada.",
  },
  body: {
    en: `<p>People in Japan send gifts to Canada for a few recurring reasons. A son or daughter is there on a working holiday or at a language school. A child has married a Canadian and there are in-laws to remember. Or a student has come home after a year abroad and the family wants to thank the people who looked after them. Each of these is easier than it used to be, because the gift no longer has to leave Japan at all.</p>

<h2>Posting from Japan</h2>

<p>Japan Post will carry a parcel to Canada by EMS or by slower services, and for something that only exists at home, such as a favourite snack or a furoshiki, that is the way to send it. Two things are worth knowing before you pack a box.</p>

<p>The first is the cost, which climbs steeply with weight. The second is Canadian customs. Under the <a href="https://www.cbsa-asfc.gc.ca/import/courier/menu-eng.html">Canada Border Services Agency's rules for gifts</a>, a present from a friend or relative enters free of duty and tax if it is worth CAN$60 or less. Above that, duty and tax are charged on the amount over $60. The bill goes to the person receiving the parcel, which is an awkward thing to do to a host family you are trying to thank. Sake and other alcohol never qualify for the exemption, and meat products and fresh fruit are restricted.</p>

<h2>Ordering from inside Canada</h2>

<p>A gift bought from a Canadian business and delivered to a Canadian address does not cross a border. No customs form is needed, the recipient pays nothing, and it arrives in days.</p>

<p>Velvea is a gift studio in Mississauga, Ontario, beside Toronto. Our own drivers deliver across Toronto, Mississauga and the Greater Toronto Area, and for those addresses an order placed before noon can arrive the same day. Baskets for Vancouver, Victoria, Calgary, Banff and other places go by tracked courier, which takes a few business days and is limited to the baskets marked as shippable. Checkout tells you before you pay if a basket cannot reach the address, and the <a href="/shipping">delivery page</a> lists every area with its cost.</p>

<p>The site and its emails are in English and French. The receipt and the delivery updates go to your email address, not to the recipient.</p>

<h2>Thanking a host family</h2>

<p>A thank-you to a host family is one of the most common reasons to send a gift from Japan, and there is one thing to know: Canadians do not expect a return gift. There is no custom like okaeshi, and no seasonal round of gifts like oseibo or ochugen. A host family will be pleased and a little surprised, and they will thank you with a message or a phone call. That is the whole exchange, and nothing more is owed on either side.</p>

<p>Choose something the household can share. A basket of <a href="/category/coffee-tea">coffee and tea</a> or <a href="/category/gourmet">snacks and sweets</a> suits a family with children, and the <a href="/occasions/thank-you">thank-you collection</a> gathers the baskets people most often send. Every basket is alcohol-free, which matters when you do not know the family's habits. Each basket arrives made up as a gift, with a printed message card.</p>

<p>The card can be short. Canadians write thank-you notes plainly, and a direct sentence is warmer here than a formal one.</p>

<ul>
<li>"Thank you for looking after Yuki this year. She talks about your family every day. You are always welcome in Osaka."</li>
<li>"Happy birthday, Haruka. We hope Vancouver is treating you well. Call us this weekend."</li>
</ul>

<h2>The time difference</h2>

<p>Japan is 14 hours ahead of Toronto from November to mid-March and 13 hours ahead for the rest of the year. Our same-day cutoff is noon in Toronto. That is 2:00 am the next day in Japan in winter and 1:00 am the next day in summer. So an order placed at any hour of your day, up to midnight, can still be delivered on that same date in Toronto.</p>

<p>There is no need to cut it fine. Checkout lets you choose the delivery date, so you can order a week ahead and pick the birthday itself.</p>

<h2>Paying with a Japanese card</h2>

<p>Use a Visa or Mastercard if you have one. A JCB card may not be accepted, and it is better to find that out before the birthday than on it. Prices are in Canadian dollars, and your card company converts the charge to yen at its own rate, sometimes with an overseas handling fee. We add nothing for a card from abroad. If the payment is declined, the card company has usually blocked an unfamiliar foreign charge. Approve it in the app or by phone and try again.</p>

<h2>Writing a Canadian address</h2>

<p>A Canadian address is written in the opposite order to a Japanese one. It starts with the person's name and ends with the largest unit:</p>

<ul>
<li>Name</li>
<li>Unit or apartment number, house number and street</li>
<li>City and province</li>
<li>Postal code, which mixes letters and numbers (M4W 1A8, for example)</li>
</ul>

<p>Add a Canadian phone number for the recipient so the driver or courier can reach them. For a student in a share house, include the room or unit, and tell them a delivery is coming. They can know the day without knowing what is in the box.</p>

<h2>Dates that differ</h2>

<p>Mother's Day and Father's Day fall on the same Sundays as in Japan, in May and June. The differences are at the end of the year. Christmas in Canada is a family holiday, closer in feeling to your New Year than to a Japanese Christmas Eve, and the gifts are opened on the morning of the 25th. New Year is a single day off. If you would send oseibo at home, a Christmas gift is the Canadian equivalent, and the <a href="/occasions/christmas">Christmas baskets</a> are here. Our <a href="/guides/last-minute-christmas-gifts-gta-delivery-deadlines">Christmas deadlines guide</a> has the last order dates.</p>

<p>For more on timing a birthday from another time zone, see our guide to <a href="/guides/send-birthday-anniversary-gift-to-canada-from-abroad">birthday and anniversary gifts from abroad</a>. If you are unsure about an address, <a href="/contact">write to us</a> before you pay and a person will answer.</p>`,

    fr: `<p>Les gens qui vivent au Japon envoient des cadeaux au Canada pour quelques raisons qui reviennent souvent. Un fils ou une fille s'y trouve en permis vacances-travail ou dans une école de langues. Un enfant a épousé une personne canadienne, et il y a une belle-famille à ne pas oublier. Ou bien un étudiant est rentré après une année à l'étranger, et la famille veut remercier ceux qui ont pris soin de lui. Tout cela est plus simple qu'avant, parce que le cadeau n'a plus à quitter le Japon.</p>

<h2>Poster depuis le Japon</h2>

<p>Japan Post transporte un colis jusqu'au Canada par EMS ou par des services plus lents, et pour ce qui n'existe que chez vous, comme une collation préférée ou un furoshiki, c'est la voie à suivre. Deux choses sont bonnes à savoir avant de remplir une boîte.</p>

<p>La première est le coût, qui grimpe vite avec le poids. La deuxième est la douane canadienne. Selon les <a href="https://www.cbsa-asfc.gc.ca/import/courier/menu-fra.html">règles de l'Agence des services frontaliers du Canada sur les cadeaux</a>, un cadeau d'un ami ou d'un proche entre sans droits ni taxes s'il vaut 60 $ CA ou moins. Au-delà, les droits et les taxes s'appliquent au montant qui dépasse 60 $. La facture va à la personne qui reçoit le colis, ce qui est gênant envers une famille d'accueil qu'on veut remercier. Le saké et les autres alcools ne sont jamais admissibles à l'exemption, et les produits de viande et les fruits frais sont restreints.</p>

<h2>Commander depuis l'intérieur du Canada</h2>

<p>Un cadeau acheté d'une entreprise canadienne et livré à une adresse canadienne ne traverse aucune frontière. Aucune déclaration de douane n'est nécessaire, le destinataire ne paie rien, et le cadeau arrive en quelques jours.</p>

<p>Velvea est un atelier de cadeaux situé à Mississauga, en Ontario, à côté de Toronto. Nos propres livreurs desservent Toronto, Mississauga et le Grand Toronto, et pour ces adresses, une commande passée avant midi peut arriver le jour même. Les paniers destinés à Vancouver, à Victoria, à Calgary, à Banff et ailleurs voyagent par messager avec suivi, ce qui prend quelques jours ouvrables et se limite aux paniers indiqués comme expédiables. La caisse vous prévient avant le paiement si un panier ne peut pas se rendre à l'adresse, et la <a href="/fr/shipping">page de livraison</a> présente chaque secteur et son tarif.</p>

<p>Le site et ses courriels sont en français et en anglais. Le reçu et les avis de livraison arrivent à votre adresse courriel, pas à celle du destinataire.</p>

<h2>Remercier une famille d'accueil</h2>

<p>Remercier une famille d'accueil est l'une des raisons les plus courantes d'envoyer un cadeau depuis le Japon, et il y a une chose à savoir : les Canadiens n'attendent pas de cadeau en retour. Il n'existe pas d'usage comparable à l'okaeshi, ni de tournée saisonnière de cadeaux comme l'oseibo ou l'ochugen. Une famille d'accueil sera contente et un peu surprise, et elle vous remerciera par un message ou un appel. L'échange s'arrête là, et personne ne doit plus rien à personne.</p>

<p>Choisissez quelque chose que la maisonnée peut partager. Un panier de <a href="/fr/category/coffee-tea">café et thé</a> ou de <a href="/fr/category/gourmet">collations et douceurs</a> convient à une famille avec des enfants, et la <a href="/fr/occasions/thank-you">collection de remerciement</a> regroupe les paniers qu'on envoie le plus souvent. Tous nos paniers sont sans alcool, ce qui compte quand on ne connaît pas les habitudes de la famille. Chaque panier arrive présenté comme un cadeau, avec une carte-message imprimée.</p>

<p>La carte peut être courte. Les Canadiens écrivent leurs remerciements simplement, et une phrase directe est ici plus chaleureuse qu'une formule cérémonieuse.</p>

<ul>
<li>« Merci d'avoir pris soin de Yuki cette année. Elle parle de votre famille tous les jours. Vous serez toujours les bienvenus à Osaka. »</li>
<li>« Bonne fête, Haruka. Nous espérons que Vancouver te traite bien. Appelle-nous en fin de semaine. »</li>
</ul>

<h2>Le décalage horaire</h2>

<p>Le Japon a 14 heures d'avance sur Toronto de novembre à la mi-mars, et 13 heures le reste de l'année. Notre heure limite pour une livraison le jour même est midi à Toronto, soit 2 h le lendemain au Japon en hiver et 1 h le lendemain en été. Une commande passée à n'importe quelle heure de votre journée, jusqu'à minuit, peut donc encore être livrée à cette même date à Toronto.</p>

<p>Il n'est pas nécessaire d'attendre la dernière minute. La caisse vous laisse choisir la date de livraison : vous pouvez commander une semaine d'avance et choisir le jour même de l'anniversaire.</p>

<h2>Payer avec une carte japonaise</h2>

<p>Utilisez une carte Visa ou Mastercard si vous en avez une. Une carte JCB risque de ne pas être acceptée, et mieux vaut le découvrir avant l'anniversaire que le jour même. Les prix sont en dollars canadiens, et l'émetteur de votre carte convertit le montant en yens à son propre taux, parfois avec des frais de traitement à l'étranger. Nous n'ajoutons rien pour une carte étrangère. Si le paiement est refusé, c'est généralement que l'émetteur a bloqué un achat étranger inhabituel. Approuvez-le dans l'application ou par téléphone et recommencez.</p>

<h2>Écrire une adresse canadienne</h2>

<p>Une adresse canadienne s'écrit dans l'ordre inverse d'une adresse japonaise. Elle commence par le nom de la personne et se termine par l'élément le plus large :</p>

<ul>
<li>Le nom</li>
<li>Le numéro d'unité ou d'appartement, le numéro civique et la rue</li>
<li>La ville et la province</li>
<li>Le code postal, qui mêle lettres et chiffres (M4W 1A8, par exemple)</li>
</ul>

<p>Ajoutez un numéro de téléphone canadien pour le destinataire, afin que le livreur ou le messager puisse le joindre. Pour un étudiant en colocation, indiquez la chambre ou l'unité, et prévenez-le qu'une livraison s'en vient. Il peut connaître le jour sans savoir ce que contient la boîte.</p>

<h2>Les dates qui diffèrent</h2>

<p>La fête des Mères et la fête des Pères tombent les mêmes dimanches qu'au Japon, en mai et en juin. Les différences se trouvent à la fin de l'année. Noël, au Canada, est une fête de famille, plus proche par l'esprit de votre Nouvel An que d'une veille de Noël japonaise, et les cadeaux s'ouvrent le matin du 25. Le jour de l'An ne donne qu'une journée de congé. Si vous envoyiez un oseibo chez vous, le cadeau de Noël en est l'équivalent canadien, et les <a href="/fr/occasions/christmas">paniers de Noël</a> sont ici. Notre <a href="/fr/guides/last-minute-christmas-gifts-gta-delivery-deadlines">guide des dates limites de Noël</a> donne les dernières dates de commande.</p>

<p>Pour bien viser un anniversaire depuis un autre fuseau horaire, voyez notre guide sur les <a href="/fr/guides/send-birthday-anniversary-gift-to-canada-from-abroad">cadeaux d'anniversaire envoyés de l'étranger</a>. Si vous avez un doute sur une adresse, <a href="/fr/contact">écrivez-nous</a> avant de payer et une personne vous répondra.</p>`,
  },
};
