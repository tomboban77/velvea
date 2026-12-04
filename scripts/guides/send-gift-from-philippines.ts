import type { GuideSeed } from "./types";

/**
 * Country spoke of `send-gift-to-canada.ts`. Targets "send gift to Canada
 * from Philippines", "send gift to Toronto / Winnipeg from the Philippines",
 * and the overseas worker elsewhere (Gulf, Hong Kong, Singapore) with family
 * in Canada. Specifics: the balikbayan box runs the other way, Noche Buena
 * on the 24th, recipients who work hospital and care shifts, a small clock
 * table that includes the Gulf.
 *
 * Outside facts (general knowledge, written 3 Dec 2026):
 *  - CBSA CAN$60 gift exemption, checked 15 Nov 2026 for the hub guide.
 *  - Manila, Hong Kong and Singapore are UTC+8, Dubai UTC+4, Riyadh and Doha
 *    UTC+3, none with daylight time. Toronto noon is 17:00 UTC in winter and
 *    16:00 UTC in summer.
 *  - Mother's Day and Father's Day fall on the same Sundays in both
 *    countries. 26 December (Boxing Day) is a holiday in Ontario.
 *
 * Our own facts: Winnipeg, Calgary, Edmonton and Vancouver are courier
 * destinations; Scarborough, North York and Mississauga are same-day.
 * No product names and no prices.
 */
export const sendGiftFromPhilippines: GuideSeed = {
  slug: "send-a-gift-to-canada-from-the-philippines",
  category: "OCCASIONS",
  readMinutes: 6,
  featured: false,
  title: {
    en: "How to send a gift to Canada from the Philippines",
    fr: "Comment envoyer un cadeau au Canada depuis les Philippines",
  },
  excerpt: {
    en: "The balikbayan box usually travels towards the Philippines. When it is your turn to send something to the daughter, sister or tita who moved to Canada, here is what customs allows, how to have a gift delivered from inside Canada, and how to time it for Noche Buena or a birthday.",
    fr: "La boîte balikbayan voyage habituellement vers les Philippines. Quand c'est à votre tour d'envoyer quelque chose à la fille, à la sœur ou à la tante partie au Canada, voici ce que la douane permet, comment faire livrer un cadeau depuis le Canada et comment viser le réveillon ou un anniversaire.",
  },
  seoTitle: {
    en: "Send a Gift to Canada from the Philippines: Delivery and Customs",
    fr: "Envoyer un cadeau au Canada depuis les Philippines",
  },
  seoDescription: {
    en: "Send a Christmas or birthday gift to family in Canada from the Philippines or from work abroad. Customs and the CAN$60 limit, paying by card, the time difference, and delivery in Toronto, Winnipeg, Calgary and beyond.",
    fr: "Envoyez un cadeau de Noël ou d'anniversaire à un proche au Canada depuis les Philippines ou depuis l'étranger. La douane et la limite de 60 $ CA, le paiement par carte, le décalage horaire et la livraison à Toronto, à Winnipeg et ailleurs.",
  },
  body: {
    en: `<p>In most Filipino families the box travels one way. The one who went to Canada fills a balikbayan box over several months and sends it home. Nobody thinks much about the opposite direction until there is a reason: her first Christmas alone in Toronto, a birthday on a night shift in Winnipeg, a new baby in Calgary that the lola has only seen on a screen. Then the family at home wants to send something back and finds there is no balikbayan box going that way.</p>

<h2>Sending a parcel from the Philippines</h2>

<p>A courier or the post office will carry a parcel to Canada, charged by weight, and it is rarely cheap. For the things only home can supply, it is worth it. Before you pack, know what the Canadian border does with a gift.</p>

<p>Under the <a href="https://www.cbsa-asfc.gc.ca/import/courier/menu-eng.html">Canada Border Services Agency's rules for gifts</a>, a present from a relative or friend enters free of duty and tax if it is worth CAN$60 or less. Above that, duty and tax are charged on the amount over $60, and the person receiving the parcel pays before it is released. Alcohol never qualifies. Meat is restricted, which rules out longganisa, tocino and chicharon. Sealed, commercially packed sweets such as dried mangoes usually pass, and anything homemade is a risk.</p>

<h2>Ordering from inside Canada</h2>

<p>A gift bought from a Canadian business and delivered to a Canadian address never crosses a border. There are no customs forms, the recipient pays nothing, and it arrives in days.</p>

<p>Velvea is a gift studio in Mississauga, Ontario. Our own drivers deliver across the Greater Toronto Area, including Toronto, Scarborough, North York and Mississauga, and for those addresses an order placed before noon can arrive the same day. Baskets for Winnipeg, Calgary, Edmonton, Vancouver and other cities go by tracked courier, which takes a few business days and is limited to the baskets marked as shippable. Checkout tells you before you pay if a basket cannot reach the address, and the <a href="/shipping">delivery page</a> lists every area with its cost.</p>

<h2>The time difference, from Manila and from abroad</h2>

<p>Many Filipino families are spread over three countries, with one member in Canada, one working in the Gulf or Hong Kong, and the rest at home. Our same-day cutoff for the Toronto area is noon Eastern Time. Where you are, that is:</p>

<table>
<thead>
<tr><th>Where you are</th><th>November to mid-March</th><th>Mid-March to October</th></tr>
</thead>
<tbody>
<tr><td>Manila, Cebu, Davao</td><td>1:00 am the next day</td><td>Midnight</td></tr>
<tr><td>Hong Kong, Singapore</td><td>1:00 am the next day</td><td>Midnight</td></tr>
<tr><td>Dubai, Abu Dhabi</td><td>9:00 pm</td><td>8:00 pm</td></tr>
<tr><td>Riyadh, Doha</td><td>8:00 pm</td><td>7:00 pm</td></tr>
</tbody>
</table>

<p>From the Philippines, that means an order placed at any time in your day can still be delivered on the same date in Toronto. You do not have to rely on that. Checkout lets you choose the delivery date, so order a week ahead and pick the day.</p>

<h2>Christmas, and Noche Buena</h2>

<p>Christmas starts in September at home. In Canada it is short: the decorations go up in late November, and the holiday itself is 25 December, with the 26th also a day off in Ontario. Most Canadian families open presents on the morning of the 25th. Filipino households in Canada keep Noche Buena on the 24th all the same, so aim for delivery on the 23rd or the morning of the 24th, when the table is being prepared.</p>

<p>Those last days before Christmas fill up early. Our <a href="/guides/last-minute-christmas-gifts-gta-delivery-deadlines">Christmas deadlines guide</a> gives the last order dates for each part of the country, and the <a href="/occasions/christmas">Christmas baskets</a> are here.</p>

<h2>Check their shift before you pick a day</h2>

<p>A great many Filipinos in Canada work as nurses, personal support workers and caregivers, and hospitals and care homes do not close for Christmas or birthdays. Find out which days they are home. A live-in caregiver receives deliveries at her employer's address, so ask her first if that is all right, or send the gift to a friend's home for her to collect. A message saying "be home on Saturday afternoon, something is coming" gives nothing away.</p>

<p>Mother's Day and Father's Day fall on the same Sundays as in the Philippines, the second Sunday of May and the third Sunday of June.</p>

<h2>Paying from the Philippines</h2>

<p>Use a Visa or Mastercard, credit or debit. Check in your bank's app that online and international purchases are switched on, and keep your phone close for the one-time password. Prices are in Canadian dollars. Your bank converts the amount to pesos at its own rate and may add a foreign transaction fee, and we add nothing for a card from abroad. The receipt and the delivery updates go to your email, not to the recipient.</p>

<h2>What to have ready</h2>

<ul>
<li>The full address with the unit or apartment number, the city and the province.</li>
<li>The postal code, which mixes letters and numbers (M1P 4P5, for example).</li>
<li>A Canadian mobile number for the person receiving it.</li>
<li>The buzzer code for an apartment building.</li>
</ul>

<h2>What to send and what to write</h2>

<p>Send something she can share with the housemates or bring to the potluck after Mass: a <a href="/category/gourmet">snack basket</a>, <a href="/category/chocolate">chocolate</a>, or <a href="/category/coffee-tea">coffee and tea</a> for the early shifts. After a hard stretch, the <a href="/occasions/thinking-of-you">thinking-of-you baskets</a> need no occasion. Every basket is alcohol-free, and each product page lists what is inside.</p>

<p>Every gift goes out with a printed message card. Write it in Tagalog or Taglish if that is how you speak to her.</p>

<ul>
<li>"Maligayang Pasko, anak. This year it is our turn to send the box. We miss you at the table. Love, Mama and Papa."</li>
<li>"Happy birthday, Ate. Thank you for everything you do for us. Rest today."</li>
</ul>

<p>For more on timing a birthday from another time zone, see our guide to <a href="/guides/send-birthday-anniversary-gift-to-canada-from-abroad">birthday and anniversary gifts from abroad</a>. If you are unsure about an address or a date, <a href="/contact">write to us</a> before you pay and a person will answer.</p>`,

    fr: `<p>Dans la plupart des familles philippines, la boîte voyage dans un seul sens. Celle qui est partie au Canada remplit une boîte balikbayan pendant des mois et l'envoie à la maison. Personne ne pense à l'autre direction avant d'avoir une raison : son premier Noël seule à Toronto, un anniversaire pendant un quart de nuit à Winnipeg, un bébé né à Calgary que la lola n'a vu qu'à l'écran. La famille restée au pays veut alors envoyer quelque chose à son tour, et découvre qu'aucune boîte balikbayan ne part dans ce sens-là.</p>

<h2>Envoyer un colis depuis les Philippines</h2>

<p>Un service de messagerie ou le bureau de poste transporte un colis jusqu'au Canada, au poids, et c'est rarement bon marché. Pour ce que seule la maison peut fournir, la dépense se justifie. Avant d'emballer, sachez ce que la frontière canadienne fait d'un cadeau.</p>

<p>Selon les <a href="https://www.cbsa-asfc.gc.ca/import/courier/menu-fra.html">règles de l'Agence des services frontaliers du Canada sur les cadeaux</a>, un cadeau d'un proche ou d'un ami entre sans droits ni taxes s'il vaut 60 $ CA ou moins. Au-delà, les droits et les taxes s'appliquent au montant qui dépasse 60 $, et la personne qui reçoit le colis paie avant qu'on le lui remette. L'alcool n'est jamais admissible. La viande est restreinte, ce qui exclut la longganisa, le tocino et le chicharon. Les sucreries scellées dans un emballage commercial, comme les mangues séchées, passent généralement, et tout ce qui est fait maison est un risque.</p>

<h2>Commander depuis l'intérieur du Canada</h2>

<p>Un cadeau acheté d'une entreprise canadienne et livré à une adresse canadienne ne traverse aucune frontière. Il n'y a pas de déclaration de douane, le destinataire ne paie rien, et le cadeau arrive en quelques jours.</p>

<p>Velvea est un atelier de cadeaux situé à Mississauga, en Ontario. Nos propres livreurs desservent le Grand Toronto, y compris Toronto, Scarborough, North York et Mississauga, et pour ces adresses, une commande passée avant midi peut arriver le jour même. Les paniers destinés à Winnipeg, à Calgary, à Edmonton, à Vancouver et aux autres villes voyagent par messager avec suivi, ce qui prend quelques jours ouvrables et se limite aux paniers indiqués comme expédiables. La caisse vous prévient avant le paiement si un panier ne peut pas se rendre à l'adresse, et la <a href="/fr/shipping">page de livraison</a> présente chaque secteur et son tarif.</p>

<h2>Le décalage horaire, de Manille et d'ailleurs</h2>

<p>Beaucoup de familles philippines sont réparties dans trois pays : une personne au Canada, une autre qui travaille dans le Golfe ou à Hong Kong, et le reste à la maison. Notre heure limite pour une livraison le jour même dans la région de Toronto est midi, heure de l'Est. Là où vous êtes, cela donne :</p>

<table>
<thead>
<tr><th>Où vous êtes</th><th>De novembre à la mi-mars</th><th>De la mi-mars à octobre</th></tr>
</thead>
<tbody>
<tr><td>Manille, Cebu, Davao</td><td>1 h le lendemain</td><td>Minuit</td></tr>
<tr><td>Hong Kong, Singapour</td><td>1 h le lendemain</td><td>Minuit</td></tr>
<tr><td>Dubaï, Abou Dhabi</td><td>21 h</td><td>20 h</td></tr>
<tr><td>Riyad, Doha</td><td>20 h</td><td>19 h</td></tr>
</tbody>
</table>

<p>Depuis les Philippines, une commande passée à n'importe quel moment de votre journée peut donc encore être livrée à la même date à Toronto. Vous n'avez pas à compter là-dessus. La caisse vous laisse choisir la date de livraison : commandez une semaine d'avance et choisissez le jour.</p>

<h2>Noël et la Noche Buena</h2>

<p>Chez vous, Noël commence en septembre. Au Canada, il est court : les décorations sortent à la fin de novembre, et la fête elle-même est le 25 décembre, le 26 étant aussi un jour de congé en Ontario. La plupart des familles canadiennes ouvrent leurs cadeaux le matin du 25. Les foyers philippins du Canada gardent tout de même la Noche Buena le 24 : visez donc une livraison le 23 ou le matin du 24, quand on prépare la table.</p>

<p>Ces derniers jours avant Noël se remplissent tôt. Notre <a href="/fr/guides/last-minute-christmas-gifts-gta-delivery-deadlines">guide des dates limites de Noël</a> donne les dernières dates de commande pour chaque région du pays, et les <a href="/fr/occasions/christmas">paniers de Noël</a> sont ici.</p>

<h2>Vérifiez son horaire avant de choisir un jour</h2>

<p>Un très grand nombre de Philippins au Canada travaillent comme infirmières, préposés aux bénéficiaires et aides familiales, et les hôpitaux et les résidences ne ferment ni à Noël ni pour un anniversaire. Renseignez-vous sur ses jours de congé. Une aide familiale résidante reçoit ses livraisons à l'adresse de son employeur : demandez-lui d'abord si cela convient, ou envoyez le cadeau chez une amie où elle ira le chercher. Un message qui dit « sois à la maison samedi après-midi, quelque chose arrive » ne dévoile rien.</p>

<p>La fête des Mères et la fête des Pères tombent les mêmes dimanches qu'aux Philippines, le deuxième dimanche de mai et le troisième dimanche de juin.</p>

<h2>Payer depuis les Philippines</h2>

<p>Utilisez une carte Visa ou Mastercard, de crédit ou de débit. Vérifiez dans l'application de votre banque que les achats en ligne et à l'étranger sont activés, et gardez votre téléphone à portée de main pour le mot de passe à usage unique. Les prix sont en dollars canadiens. Votre banque convertit le montant en pesos à son propre taux et peut ajouter des frais d'opération à l'étranger. Nous n'ajoutons rien pour une carte étrangère. Le reçu et les avis de livraison arrivent à votre adresse courriel, pas à celle du destinataire.</p>

<h2>Ce qu'il faut avoir sous la main</h2>

<ul>
<li>L'adresse complète avec le numéro d'unité ou d'appartement, la ville et la province.</li>
<li>Le code postal, qui mêle lettres et chiffres (M1P 4P5, par exemple).</li>
<li>Un numéro de cellulaire canadien pour la personne qui reçoit le cadeau.</li>
<li>Le code d'interphone, s'il s'agit d'un immeuble.</li>
</ul>

<h2>Quoi envoyer et quoi écrire</h2>

<p>Envoyez quelque chose qu'elle pourra partager avec ses colocataires ou apporter au repas-partage après la messe : un <a href="/fr/category/gourmet">panier de collations</a>, du <a href="/fr/category/chocolate">chocolat</a>, ou du <a href="/fr/category/coffee-tea">café et du thé</a> pour les quarts du matin. Après une période difficile, les <a href="/fr/occasions/thinking-of-you">paniers « je pense à toi »</a> n'ont besoin d'aucune occasion. Tous nos paniers sont sans alcool, et chaque fiche produit en indique le contenu.</p>

<p>Chaque cadeau part avec une carte-message imprimée. Écrivez-la en tagalog ou en taglish si c'est ainsi que vous lui parlez.</p>

<ul>
<li>« Maligayang Pasko, anak. Cette année, c'est à notre tour d'envoyer la boîte. Tu nous manques à table. Maman et papa, qui t'aiment. »</li>
<li>« Bonne fête, Ate. Merci pour tout ce que tu fais pour nous. Repose-toi aujourd'hui. »</li>
</ul>

<p>Pour bien viser un anniversaire depuis un autre fuseau horaire, voyez notre guide sur les <a href="/fr/guides/send-birthday-anniversary-gift-to-canada-from-abroad">cadeaux d'anniversaire envoyés de l'étranger</a>. Si vous avez un doute sur une adresse ou une date, <a href="/fr/contact">écrivez-nous</a> avant de payer et une personne vous répondra.</p>`,
  },
};
