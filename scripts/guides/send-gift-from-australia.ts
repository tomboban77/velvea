import type { GuideSeed } from "./types";

/**
 * Country spoke of `send-gift-to-canada.ts` (the hub that started getting
 * views in late Nov 2026). Targets "send a gift to Canada from Australia",
 * "send gift basket to Toronto / Vancouver from Australia". Evergreen, not
 * Christmas-led. It only earns its place by being about Australia: the clock
 * table, Father's Day in September, a winter Christmas, ski-season addresses.
 *
 * Outside facts (general knowledge, written 3 Dec 2026):
 *  - CBSA CAN$60 gift exemption, checked 15 Nov 2026 for the hub guide.
 *  - Toronto is UTC-5 from the first Sunday of November to the second Sunday
 *    of March, UTC-4 otherwise. NSW, Vic, ACT, Tas and SA run daylight time
 *    from the first Sunday of October to the first Sunday of April; Qld, NT
 *    and WA never change. Hence two columns plus a sentence on the gap weeks.
 *  - Australian Father's Day is the first Sunday of September; Mother's Day
 *    is the second Sunday of May in both countries.
 *
 * Our own facts as in the hub: GTA same-day before noon ET, courier elsewhere
 * (shippable baskets only), alcohol-free, CAD prices. No product names, no
 * prices, and no exchange rate because it would date.
 */
export const sendGiftFromAustralia: GuideSeed = {
  slug: "send-a-gift-to-canada-from-australia",
  category: "OCCASIONS",
  readMinutes: 6,
  featured: false,
  title: {
    en: "How to send a gift to Canada from Australia",
    fr: "Comment envoyer un cadeau au Canada depuis l'Australie",
  },
  excerpt: {
    en: "A parcel from Australia to Canada costs a lot, takes weeks and can land the recipient with a customs bill. Ordering from a shop inside Canada avoids all three. The time difference, the dates that differ and what to have ready before you order.",
    fr: "Un colis de l'Australie vers le Canada coûte cher, met des semaines à arriver et peut valoir une facture de douane à la personne qui le reçoit. Commander dans une boutique au Canada évite les trois. Le décalage horaire, les dates qui diffèrent et ce qu'il faut préparer avant de commander.",
  },
  seoTitle: {
    en: "Send a Gift to Canada from Australia: Delivery, Customs and Timing",
    fr: "Envoyer un cadeau au Canada depuis l'Australie",
  },
  seoDescription: {
    en: "Sending a gift to someone in Canada from Australia? What posting costs, the CAN$60 customs limit, the time difference with Toronto, and how to have a gift basket delivered from inside Canada.",
    fr: "Vous envoyez un cadeau à un proche au Canada depuis l'Australie? Le coût de la poste, la limite de douane de 60 $ CA, le décalage avec Toronto et la livraison d'un panier-cadeau depuis le Canada.",
  },
  body: {
    en: `<p>From Australia, Canada is about as far as a parcel can travel. It is also where a lot of Australians end up for a while: a son on a working holiday in Whistler or Banff, a daughter who married a Canadian and settled in Toronto, a friend who took a transfer to Calgary and stayed. When their birthday or Christmas comes round, you have two ways to get a present to them. You can post it from home, or you can have it delivered from inside Canada.</p>

<h2>Posting a parcel from Australia</h2>

<p>For something only you can send, such as a jar of Vegemite, a packet of Tim Tams or the jumper they left behind, the post is still the answer. Know what it involves first.</p>

<p>International postage on a box of a kilo or two often costs more than the contents, and the economy services take weeks. Australia Post publishes cut-off dates for Christmas each year, and the ones for Canada fall well before most people have started shopping.</p>

<p>Then there is the border. Under the <a href="https://www.cbsa-asfc.gc.ca/import/courier/menu-eng.html">Canada Border Services Agency's rules for gifts</a>, a present from a friend or relative enters free of duty and tax if it is worth CAN$60 or less. Above that, duty and tax apply to the amount over $60, and the bill goes to the person receiving the parcel, usually with a handling fee from the carrier added. Alcohol never qualifies, so a bottle of Barossa shiraz is out. Meat products such as jerky are restricted. The exemption also covers gifts between people only. An order from an Australian online shop that ships overseas is treated as an ordinary import.</p>

<h2>Ordering from inside Canada</h2>

<p>A gift bought from a Canadian business and delivered to a Canadian address never crosses a border. Nobody fills in a customs form and nobody pays at the door. It takes days, not weeks.</p>

<p>Velvea is a gift studio in Mississauga, Ontario, next door to Toronto. Our own drivers deliver across Mississauga, Toronto and the Greater Toronto Area, and for those addresses an order placed before noon can arrive the same day. Everywhere else goes by tracked courier. That includes British Columbia and Alberta, where many Australians are, and it takes a few business days. Courier delivery is limited to the baskets marked as shippable, and checkout tells you before you pay if a basket cannot reach the address. Mountain towns can take longer than the cities, so for Whistler, Banff or Revelstoke, order a week ahead. The <a href="/shipping">delivery page</a> has the areas, the costs and the times.</p>

<h2>The time difference is on your side</h2>

<p>Toronto is 14 to 16 hours behind the east coast of Australia, depending on the season. That sounds awkward and turns out to be useful, because your evening is their early morning on the same date. Order on Tuesday night in Sydney and it is still before breakfast on Tuesday in Toronto. Our same-day cutoff for the Toronto area is noon Eastern Time, which is:</p>

<table>
<thead>
<tr><th>Where you are</th><th>November to early March</th><th>April to September</th></tr>
</thead>
<tbody>
<tr><td>Sydney, Melbourne, Canberra, Hobart</td><td>4:00 am the next day</td><td>2:00 am the next day</td></tr>
<tr><td>Brisbane</td><td>3:00 am the next day</td><td>2:00 am the next day</td></tr>
<tr><td>Adelaide</td><td>3:30 am the next day</td><td>1:30 am the next day</td></tr>
<tr><td>Darwin</td><td>2:30 am the next day</td><td>1:30 am the next day</td></tr>
<tr><td>Perth</td><td>1:00 am the next day</td><td>Midnight</td></tr>
</tbody>
</table>

<p>Both countries change their clocks, on different dates and in opposite directions. In the weeks between, from mid-March to early April and through October, the states with daylight saving sit an hour between the two columns. None of this matters if you order ahead. Checkout lets you choose the delivery date, so you can place the order a week early and pick the day.</p>

<h2>The calendar is not the same either</h2>

<ul>
<li>Father's Day in Canada is the third Sunday of June, not the first Sunday of September.</li>
<li>Mother's Day is the second Sunday of May, the same as at home.</li>
<li>Thanksgiving is the second Monday of October. It is a family dinner, and a good day to send something to Canadian in-laws.</li>
<li>The school year runs from September to June, and university exams fall in December and April.</li>
</ul>

<p>Christmas is the big difference, because theirs is in midwinter. Chocolate that would melt on a Brisbane doorstep travels well. A basket left outside at minus fifteen will freeze, though, so tell them a delivery is coming and on which day. They can know something is on its way without knowing what it is. Our <a href="/guides/last-minute-christmas-gifts-gta-delivery-deadlines">Christmas deadlines guide</a> lists the last order dates for each part of the country.</p>

<h2>Paying with an Australian card</h2>

<p>Prices are in Canadian dollars. The Canadian and Australian dollars are usually worth a similar amount, but not the same, so the figure on your statement will differ a little from the price on the site. Your bank does the conversion at its own rate, and many Australian cards add an international transaction fee of around three percent. We add nothing for an overseas card. If the payment is declined, your bank has probably blocked an unfamiliar foreign charge. Approve it in the banking app and try again. The receipt and the delivery updates go to your email, not to the recipient.</p>

<h2>What to have ready</h2>

<p>Most problems with a gift sent from far away come from the address. Canadian postcodes are called postal codes and mix letters and numbers, as in L5B 1M2. You will need:</p>

<ul>
<li>The street address, with the unit or apartment number.</li>
<li>The city, the province and the postal code.</li>
<li>A Canadian mobile number for the person, so the driver or courier can reach them.</li>
<li>The buzzer code for an apartment building, or the name of the staff house or hostel if they are working a ski season.</li>
</ul>

<h2>What to send and what to write</h2>

<p>For someone sharing a house with five other seasonal workers, send food that can be passed around: a <a href="/category/gourmet">snack basket</a> or <a href="/category/coffee-tea">coffee and tea</a>. For a couple or a family, the <a href="/occasions/birthday">birthday</a>, <a href="/occasions/christmas">Christmas</a> and <a href="/occasions/thinking-of-you">thinking-of-you</a> collections are the places to start. Every basket is alcohol-free, and each product page lists what is inside.</p>

<p>Each gift goes out with a printed message card. From this far away, it is the part they keep.</p>

<ul>
<li>"Happy birthday from the other side of the world. It is 35 degrees here and we hear it is minus 15 there. Come home soon. Love, Mum and Dad."</li>
<li>"Merry Christmas. We will have a prawn for you. Ring us when you wake up."</li>
</ul>

<p>Our guide to <a href="/guides/send-birthday-anniversary-gift-to-canada-from-abroad">birthday and anniversary gifts from abroad</a> goes further into timing, and <a href="/guides/what-to-write-in-a-gift-message">what to write in a gift message</a> has more examples. If your order is unusual, <a href="/contact">write to us</a> and a person will answer.</p>`,

    fr: `<p>Vu de l'Australie, le Canada est à peu près la destination la plus lointaine pour un colis. C'est aussi là que beaucoup d'Australiens s'installent pour un temps : un fils en permis vacances-travail à Whistler ou à Banff, une fille qui a épousé un Canadien et vit à Toronto, un ami muté à Calgary qui y est resté. Quand arrive leur anniversaire ou Noël, vous avez deux façons de leur faire parvenir un cadeau. Vous pouvez le poster de chez vous, ou le faire livrer depuis l'intérieur du Canada.</p>

<h2>Poster un colis depuis l'Australie</h2>

<p>Pour ce que vous seul pouvez envoyer, comme un pot de Vegemite, un paquet de Tim Tam ou le chandail oublié à la maison, la poste reste la solution. Sachez d'abord ce que cela suppose.</p>

<p>L'affranchissement international d'une boîte d'un kilo ou deux coûte souvent plus cher que son contenu, et les services économiques prennent des semaines. Australia Post publie chaque année ses dates limites pour Noël, et celles pour le Canada tombent bien avant que la plupart des gens aient commencé leurs achats.</p>

<p>Il y a ensuite la frontière. Selon les <a href="https://www.cbsa-asfc.gc.ca/import/courier/menu-fra.html">règles de l'Agence des services frontaliers du Canada sur les cadeaux</a>, un cadeau d'un ami ou d'un proche entre sans droits ni taxes s'il vaut 60 $ CA ou moins. Au-delà, les droits et les taxes s'appliquent au montant qui dépasse 60 $, et la facture va à la personne qui reçoit le colis, souvent avec des frais de traitement du transporteur. L'alcool n'est jamais admissible : une bouteille de shiraz de la Barossa est donc exclue. Les produits de viande comme le jerky sont restreints. L'exemption ne vise aussi que les cadeaux d'une personne à une autre. Une commande passée dans une boutique en ligne australienne qui livre à l'étranger est traitée comme une importation ordinaire.</p>

<h2>Commander depuis l'intérieur du Canada</h2>

<p>Un cadeau acheté d'une entreprise canadienne et livré à une adresse canadienne ne traverse aucune frontière. Personne ne remplit de déclaration de douane et personne ne paie à la porte. Il faut compter des jours, pas des semaines.</p>

<p>Velvea est un atelier de cadeaux situé à Mississauga, en Ontario, tout près de Toronto. Nos propres livreurs desservent Mississauga, Toronto et la région du Grand Toronto, et pour ces adresses, une commande passée avant midi peut arriver le jour même. Tout le reste voyage par messager avec suivi. Cela comprend la Colombie-Britannique et l'Alberta, où vivent beaucoup d'Australiens, et il faut compter quelques jours ouvrables. La livraison par messager se limite aux paniers indiqués comme expédiables, et la caisse vous prévient avant le paiement si un panier ne peut pas se rendre à l'adresse. Les villages de montagne peuvent demander plus de temps que les villes : pour Whistler, Banff ou Revelstoke, commandez une semaine d'avance. La <a href="/fr/shipping">page de livraison</a> présente les secteurs, les tarifs et les délais.</p>

<h2>Le décalage horaire joue en votre faveur</h2>

<p>Toronto a de 14 à 16 heures de retard sur la côte est de l'Australie, selon la saison. Cela paraît peu pratique et se révèle utile, parce que votre soirée correspond à leur petit matin, à la même date. Commandez un mardi soir à Sydney et il est encore très tôt le mardi à Toronto. Notre heure limite pour une livraison le jour même dans la région de Toronto est midi, heure de l'Est, c'est-à-dire :</p>

<table>
<thead>
<tr><th>Où vous êtes</th><th>De novembre au début de mars</th><th>D'avril à septembre</th></tr>
</thead>
<tbody>
<tr><td>Sydney, Melbourne, Canberra, Hobart</td><td>4 h le lendemain</td><td>2 h le lendemain</td></tr>
<tr><td>Brisbane</td><td>3 h le lendemain</td><td>2 h le lendemain</td></tr>
<tr><td>Adélaïde</td><td>3 h 30 le lendemain</td><td>1 h 30 le lendemain</td></tr>
<tr><td>Darwin</td><td>2 h 30 le lendemain</td><td>1 h 30 le lendemain</td></tr>
<tr><td>Perth</td><td>1 h le lendemain</td><td>Minuit</td></tr>
</tbody>
</table>

<p>Les deux pays changent d'heure, à des dates différentes et en sens inverse. Dans l'intervalle, de la mi-mars au début d'avril et pendant tout le mois d'octobre, les États qui appliquent l'heure d'été se situent une heure entre les deux colonnes. Rien de tout cela ne compte si vous commandez d'avance. La caisse vous laisse choisir la date de livraison : vous pouvez donc commander une semaine plus tôt et choisir le jour.</p>

<h2>Le calendrier n'est pas le même non plus</h2>

<ul>
<li>La fête des Pères, au Canada, est le troisième dimanche de juin, et non le premier dimanche de septembre.</li>
<li>La fête des Mères est le deuxième dimanche de mai, comme chez vous.</li>
<li>L'Action de grâce est le deuxième lundi d'octobre. C'est un repas de famille, et une bonne journée pour envoyer quelque chose à une belle-famille canadienne.</li>
<li>L'année scolaire va de septembre à juin, et les examens universitaires tombent en décembre et en avril.</li>
</ul>

<p>Noël est la grande différence, parce que le leur tombe en plein hiver. Le chocolat qui fondrait sur un perron de Brisbane voyage bien. Un panier laissé dehors à moins quinze gèlera, par contre : prévenez donc la personne qu'une livraison s'en vient, et quel jour. Elle peut savoir que quelque chose arrive sans savoir quoi. Notre <a href="/fr/guides/last-minute-christmas-gifts-gta-delivery-deadlines">guide des dates limites de Noël</a> donne les dernières dates de commande pour chaque région du pays.</p>

<h2>Payer avec une carte australienne</h2>

<p>Les prix sont en dollars canadiens. Le dollar canadien et le dollar australien ont habituellement une valeur voisine, mais pas identique : le montant inscrit sur votre relevé différera donc un peu du prix affiché sur le site. Votre banque fait la conversion à son propre taux, et beaucoup de cartes australiennes ajoutent des frais d'opération internationale d'environ trois pour cent. Nous n'ajoutons rien pour une carte étrangère. Si le paiement est refusé, votre banque a probablement bloqué un achat étranger inhabituel. Approuvez-le dans l'application bancaire et recommencez. Le reçu et les avis de livraison arrivent à votre adresse courriel, pas à celle du destinataire.</p>

<h2>Ce qu'il faut avoir sous la main</h2>

<p>La plupart des problèmes d'un cadeau envoyé de loin viennent de l'adresse. Les codes postaux canadiens mêlent lettres et chiffres, comme dans L5B 1M2. Il vous faudra :</p>

<ul>
<li>L'adresse, avec le numéro d'unité ou d'appartement.</li>
<li>La ville, la province et le code postal.</li>
<li>Un numéro de cellulaire canadien pour la personne, afin que le livreur ou le messager puisse la joindre.</li>
<li>Le code d'interphone s'il s'agit d'un immeuble, ou le nom du logement du personnel ou de l'auberge si elle travaille une saison de ski.</li>
</ul>

<h2>Quoi envoyer et quoi écrire</h2>

<p>Pour quelqu'un qui partage une maison avec cinq autres travailleurs saisonniers, envoyez de quoi faire le tour de la table : un <a href="/fr/category/gourmet">panier de collations</a> ou de <a href="/fr/category/coffee-tea">café et thé</a>. Pour un couple ou une famille, les collections d'<a href="/fr/occasions/birthday">anniversaire</a>, de <a href="/fr/occasions/christmas">Noël</a> et <a href="/fr/occasions/thinking-of-you">« je pense à toi »</a> sont de bons points de départ. Tous nos paniers sont sans alcool, et chaque fiche produit en indique le contenu.</p>

<p>Chaque cadeau part avec une carte-message imprimée. D'aussi loin, c'est ce que la personne garde.</p>

<ul>
<li>« Bonne fête depuis l'autre bout du monde. Il fait 35 degrés ici et il paraît qu'il fait moins 15 chez toi. Reviens-nous vite. Maman et papa. »</li>
<li>« Joyeux Noël. Nous mangerons une crevette à ta santé. Appelle-nous à ton réveil. »</li>
</ul>

<p>Notre guide sur les <a href="/fr/guides/send-birthday-anniversary-gift-to-canada-from-abroad">cadeaux d'anniversaire envoyés de l'étranger</a> va plus loin sur le choix du jour, et <a href="/fr/guides/what-to-write-in-a-gift-message">quoi écrire dans un message de cadeau</a> donne d'autres exemples. Si votre commande sort de l'ordinaire, <a href="/fr/contact">écrivez-nous</a> et une personne vous répondra.</p>`,
  },
};
