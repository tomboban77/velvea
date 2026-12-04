import type { GuideSeed } from "./types";

/**
 * The year-round companion to `send-gift-to-canada.ts`, which is Christmas-led
 * in its title and its time-zone table. This one targets "send birthday gift
 * to Canada from India / UK / USA / Dubai", "send anniversary gift to parents
 * in Canada", "send gifts to Toronto from abroad", and the buyer who is not
 * thinking about December at all. Customs is kept to a paragraph and handed
 * off to the Christmas guide, so the two do not compete on the same section.
 *
 * Outside facts:
 *  - CBSA CAN$60 gift exemption, checked 15 Nov 2026 for the Christmas guide.
 *  - Canada: Mother's Day is the second Sunday of May, Father's Day the third
 *    Sunday of June, Thanksgiving the second Monday of October. The UK and
 *    Ireland keep Mothering Sunday in March.
 *  - The time table has two columns because Ontario changes its clocks (second
 *    Sunday of March, first Sunday of November) and India, the Gulf and most
 *    of Asia do not. Sydney differs by two hours between the columns because
 *    its own daylight time runs the opposite way.
 *
 * Our own facts, same as the Christmas guide: Canadian delivery addresses
 * only, any card Stripe accepts, prices in CAD, updates go to the buyer's
 * email, noon same-day cutoff in the GTA, two days for fresh flowers, no
 * NWT/Nunavut. No product names and no prices.
 */
export const sendBirthdayGiftFromAbroad: GuideSeed = {
  slug: "send-birthday-anniversary-gift-to-canada-from-abroad",
  category: "OCCASIONS",
  readMinutes: 6,
  featured: false,
  title: {
    en: "Sending a birthday or anniversary gift to Canada from abroad: getting the day right from another time zone",
    fr: "Envoyer un cadeau d'anniversaire au Canada depuis l'étranger : viser le bon jour malgré le décalage horaire",
  },
  excerpt: {
    en: "Your daughter's birthday in Toronto, your parents' anniversary in Mississauga, a new grandchild in Brampton, and you are in Delhi, London or Dubai. How to have a gift delivered on the right day, what to have ready, and the Canadian dates that are not the ones on your calendar.",
    fr: "L'anniversaire de votre fille à Toronto, les noces de vos parents à Mississauga, un petit-enfant qui vient de naître à Brampton, et vous êtes à Paris, à Beyrouth ou à Casablanca. Comment faire livrer un cadeau le bon jour, quoi préparer, et les dates canadiennes qui ne sont pas celles de votre calendrier.",
  },
  seoTitle: {
    en: "Send a Birthday or Anniversary Gift to Canada from Abroad",
    fr: "Envoyer un cadeau d'anniversaire au Canada depuis l'étranger",
  },
  seoDescription: {
    en: "Send a birthday, anniversary or new-baby gift to someone in Canada from India, the UK, the US, the UAE or anywhere else. Time zones, what to have ready, payment, and same-day delivery in Toronto and the GTA.",
    fr: "Envoyez un cadeau d'anniversaire, de noces ou de naissance à un proche au Canada depuis la France, la Belgique, le Maroc ou ailleurs. Décalage horaire, renseignements à préparer, paiement et livraison le jour même à Toronto.",
  },
  body: {
    en: `<p>A birthday is harder to miss when you live in the same city. You see the date coming, you pick something up on the way home, you turn up at the door. From another country, the same birthday is a small project. The shops you know do not deliver there, the post takes weeks, and the day itself starts and ends at hours that make no sense where you are.</p>

<p>This guide is for anyone outside Canada with someone inside it: a son or daughter who moved for university or work, parents who settled near the grandchildren, a brother, a best friend. It covers the dates that come round every year. If you are sending for Christmas, we have a <a href="/guides/send-a-gift-to-canada-from-usa-uk-abroad">separate guide to Christmas gifts from abroad</a>.</p>

<h2>Order inside Canada, not across the border</h2>

<p>You can post a parcel from home, and for something handmade you should. For anything bought, it is the slow and expensive way. A parcel from overseas has to clear Canadian customs, where a gift worth more than CAN$60 can be charged duty and tax, and the person receiving it is the one asked to pay. A gift ordered from a Canadian shop and delivered to a Canadian address never meets a border. It arrives in days, with nothing owing at the door.</p>

<p>Velvea is a gift studio in Mississauga, Ontario. Our drivers deliver across Mississauga, Toronto and the Greater Toronto Area, and a tracked courier carries baskets to the rest of Ontario and most of Canada. You order on the site from wherever you are, in Canadian dollars, with your own card.</p>

<p>If you are ordering from one of these countries, there is a separate guide for each with the time difference, card advice and the dates that differ: <a href="/guides/send-a-gift-to-canada-from-australia">Australia</a>, <a href="/guides/send-a-gift-to-canada-from-india">India</a>, <a href="/guides/send-a-gift-to-canada-from-china">China and Hong Kong</a>, <a href="/guides/send-a-gift-to-canada-from-japan">Japan</a>, <a href="/guides/send-a-gift-to-canada-from-south-korea">South Korea</a> and <a href="/guides/send-a-gift-to-canada-from-the-philippines">the Philippines</a>.</p>

<h2>Their birthday runs on their clock</h2>

<p>The mistake people make from abroad is counting in their own time. If you are in Mumbai, your daughter's birthday begins in Toronto when your morning is nearly over, and it is still her birthday when you wake up the next day. That works in your favour. For addresses in the GTA, an order placed before noon Toronto time can be delivered the same day, and noon in Toronto is later than you would guess:</p>

<table>
<thead>
<tr><th>Where you are</th><th>November to mid-March</th><th>Mid-March to October</th></tr>
</thead>
<tbody>
<tr><td>Los Angeles, Vancouver</td><td>9:00 am</td><td>9:00 am</td></tr>
<tr><td>London, Dublin</td><td>5:00 pm</td><td>5:00 pm</td></tr>
<tr><td>Lagos</td><td>6:00 pm</td><td>5:00 pm</td></tr>
<tr><td>Dubai</td><td>9:00 pm</td><td>8:00 pm</td></tr>
<tr><td>Karachi</td><td>10:00 pm</td><td>9:00 pm</td></tr>
<tr><td>Delhi, Mumbai</td><td>10:30 pm</td><td>9:30 pm</td></tr>
<tr><td>Manila, Singapore, Hong Kong</td><td>1:00 am the next day</td><td>Midnight</td></tr>
<tr><td>Sydney</td><td>4:00 am the next day</td><td>2:00 am the next day</td></tr>
</tbody>
</table>

<p>Clocks in Ontario change in March and November, and for a week or two around those dates the UK and Europe are an hour out from this table. If you are cutting it close, check the current time in Toronto before you order.</p>

<p>Better still, do not cut it close. Checkout lets you choose the delivery date, so you can order a week ahead and pick the birthday itself. The <a href="/guides/same-day-gift-delivery-mississauga-toronto-gta">same-day delivery guide</a> lists which cities get same-day and which get next-day, and gifts with fresh flowers always need two days.</p>

<h2>Canadian dates that are not on your calendar</h2>

<p>Some occasions fall on different days in Canada, and it is easy to send for the one you grew up with.</p>

<ul>
<li>Mother's Day in Canada is the second Sunday of May. In the UK and Ireland it falls in March, so a British son who sends flowers in March has sent them two months early.</li>
<li>Father's Day is the third Sunday of June.</li>
<li>Thanksgiving is the second Monday of October, more than a month before the American one.</li>
<li>Diwali, Eid, Lunar New Year and the other festivals on a lunar calendar fall on the same dates as at home, but the Canadian day starts hours later than yours.</li>
</ul>

<h2>What to have ready</h2>

<p>Nearly every problem with a gift sent from far away is an address problem. Before you start, get these from the person or from someone near them:</p>

<ul>
<li>The full street address, with the apartment or unit number.</li>
<li>The postal code, in the Canadian pattern of letter, number, letter, then number, letter, number (L5B 1M2, for example).</li>
<li>A Canadian phone number for the person receiving it.</li>
<li>The buzzer code, or the concierge desk, for a condo or apartment building.</li>
<li>Whether they will be home that day. A birthday often means dinner out.</li>
</ul>

<p>The last point matters most. Weekday deliveries in the GTA arrive in the evening, so if the birthday dinner is at a restaurant, choose the day before, or tell them to expect something. You can keep what it is a secret without keeping the delivery a secret.</p>

<h2>Paying from another country</h2>

<p>Prices are in Canadian dollars and your bank converts the charge at its own rate. Some banks add a foreign transaction fee of two or three percent. We add nothing for a card from abroad. If the payment is declined, it is nearly always your bank blocking an unfamiliar foreign charge, and approving it in the banking app fixes it. The receipt and the delivery updates go to your email, not to the recipient, so the surprise is safe.</p>

<h2>What to send, by occasion</h2>

<h3>A birthday</h3>

<p>For a student or a young adult living with roommates, food that can be shared goes down best. For a parent, choose around a habit: the morning coffee, the evening tea, the chocolate after dinner. The <a href="/occasions/birthday">birthday baskets</a> are sorted so you can filter by who it is for, and for a 50th or 60th the <a href="/guides/milestone-birthday-gift-ideas-30th-40th-50th-60th-70th">milestone birthday guide</a> will help.</p>

<h3>Your parents' anniversary</h3>

<p>Children who live abroad often carry some guilt about missing the anniversary dinner. A gift that arrives that morning, addressed to both of them, goes a long way. Pick something they can share at the table, and see the <a href="/occasions/anniversary">anniversary collection</a> or our guide to <a href="/guides/anniversary-gift-ideas-by-year">anniversary gifts by year</a>.</p>

<h3>A new baby</h3>

<p>Grandparents overseas usually want to send something the moment the news comes. Wait a few days. The family is at the hospital, then exhausted, and a basket is easier to enjoy in the second week than on the first day. Our guide on <a href="/guides/what-to-send-when-a-friend-has-a-baby">what to send when a baby arrives</a> covers the timing, and the <a href="/occasions/new-baby">new baby baskets</a> are here.</p>

<h3>A hard week</h3>

<p>Not every gift has a date. Exams, a new job in a new country, a first winter far from home: these are the weeks when a parcel from family lands hardest. The <a href="/occasions/thinking-of-you">thinking-of-you baskets</a> are made for this, and they need no occasion to explain them.</p>

<h2>The card does the work you cannot</h2>

<p>Every gift goes out with a printed message card, and from abroad the card matters more than the basket. Write what you would say if you were at the door.</p>

<ul>
<li>"Happy birthday, beta. We are having cake here at the same time as you, nine and a half hours ahead. Call when you wake up."</li>
<li>"Forty years. We should be at the table with you both. We will make up for it in the summer."</li>
<li>"Welcome to the world, little one. Your grandparents are counting the days until the flight."</li>
</ul>

<p>There is more help in <a href="/guides/what-to-write-in-a-gift-message">what to write in a gift message</a>. If your order is unusual, with a date you are unsure of or an address outside the big cities, <a href="/contact">write to us</a> before you pay and a person will answer. The <a href="/shipping">delivery page</a> lists every area we reach and what it costs.</p>`,

    fr: `<p>On oublie moins facilement un anniversaire quand on habite la même ville. On voit la date approcher, on achète quelque chose en rentrant, on sonne à la porte. Depuis un autre pays, le même anniversaire devient un petit projet. Les boutiques que vous connaissez ne livrent pas là-bas, la poste prend des semaines, et la journée elle-même commence et finit à des heures qui n'ont aucun sens là où vous êtes.</p>

<p>Ce guide s'adresse à toute personne hors du Canada qui a quelqu'un au Canada : un fils ou une fille partis étudier ou travailler, des parents installés près des petits-enfants, un frère, une grande amie. Il porte sur les dates qui reviennent chaque année. Pour Noël, nous avons un <a href="/fr/guides/send-a-gift-to-canada-from-usa-uk-abroad">guide distinct sur les cadeaux de Noël envoyés de l'étranger</a>.</p>

<h2>Commandez au Canada, pas de l'autre côté de la frontière</h2>

<p>Vous pouvez poster un colis de chez vous, et pour un objet fait main, c'est ce qu'il faut faire. Pour tout ce qui s'achète, c'est la voie lente et coûteuse. Un colis venu de l'étranger doit passer la douane canadienne, où un cadeau de plus de 60 $ CA peut entraîner des droits et des taxes, et c'est la personne qui le reçoit qui doit payer. Un cadeau commandé dans une boutique canadienne et livré à une adresse canadienne ne croise aucune frontière. Il arrive en quelques jours, sans rien à payer à la porte.</p>

<p>Velvea est un atelier de cadeaux situé à Mississauga, en Ontario. Nos livreurs desservent Mississauga, Toronto et le Grand Toronto, et un messager avec suivi apporte les paniers dans le reste de l'Ontario et la plus grande partie du Canada. Vous commandez sur le site d'où que vous soyez, en dollars canadiens, avec votre propre carte.</p>

<p>Si vous commandez depuis l'un de ces pays, un guide distinct donne pour chacun le décalage horaire, des conseils pour le paiement par carte et les dates qui diffèrent : <a href="/fr/guides/send-a-gift-to-canada-from-australia">l'Australie</a>, <a href="/fr/guides/send-a-gift-to-canada-from-india">l'Inde</a>, <a href="/fr/guides/send-a-gift-to-canada-from-china">la Chine et Hong Kong</a>, <a href="/fr/guides/send-a-gift-to-canada-from-japan">le Japon</a>, <a href="/fr/guides/send-a-gift-to-canada-from-south-korea">la Corée du Sud</a> et <a href="/fr/guides/send-a-gift-to-canada-from-the-philippines">les Philippines</a>.</p>

<h2>Son anniversaire suit son horloge, pas la vôtre</h2>

<p>L'erreur qu'on fait de l'étranger, c'est de compter dans son propre fuseau. Si vous êtes à Paris, l'anniversaire de votre fille commence à Toronto quand votre matinée est déjà entamée, et c'est encore son anniversaire quand vous vous couchez. Cela joue en votre faveur. Pour les adresses du Grand Toronto, une commande passée avant midi, heure de Toronto, peut être livrée le jour même, et midi à Toronto, c'est plus tard qu'on le pense :</p>

<table>
<thead>
<tr><th>Où vous êtes</th><th>De novembre à la mi-mars</th><th>De la mi-mars à octobre</th></tr>
</thead>
<tbody>
<tr><td>Los Angeles, Vancouver</td><td>9 h</td><td>9 h</td></tr>
<tr><td>Casablanca</td><td>18 h</td><td>17 h</td></tr>
<tr><td>Paris, Bruxelles, Genève</td><td>18 h</td><td>18 h</td></tr>
<tr><td>Alger, Tunis</td><td>18 h</td><td>17 h</td></tr>
<tr><td>Beyrouth</td><td>19 h</td><td>19 h</td></tr>
<tr><td>Dubaï</td><td>21 h</td><td>20 h</td></tr>
<tr><td>Delhi, Mumbai</td><td>22 h 30</td><td>21 h 30</td></tr>
<tr><td>Sydney</td><td>4 h le lendemain</td><td>2 h le lendemain</td></tr>
</tbody>
</table>

<p>L'Ontario change d'heure en mars et en novembre, et pendant une semaine ou deux autour de ces dates, l'Europe est décalée d'une heure par rapport à ce tableau. Le Maroc change aussi d'heure pendant le ramadan. Si vous commandez à la dernière minute, vérifiez l'heure qu'il est à Toronto avant de commencer.</p>

<p>Mieux encore, ne commandez pas à la dernière minute. La caisse vous laisse choisir la date de livraison : vous pouvez donc commander une semaine d'avance et choisir le jour même de l'anniversaire. Le <a href="/fr/guides/same-day-gift-delivery-mississauga-toronto-gta">guide de la livraison le jour même</a> indique quelles villes sont livrées le jour même et lesquelles le lendemain. Les cadeaux avec des fleurs fraîches demandent toujours deux jours.</p>

<h2>Les dates canadiennes qui ne sont pas à votre calendrier</h2>

<p>Certaines occasions tombent un autre jour au Canada, et il est facile d'envoyer pour celle avec laquelle on a grandi.</p>

<ul>
<li>La fête des Mères, au Canada, est le deuxième dimanche de mai. En France, elle tombe le plus souvent le dernier dimanche de mai, et au Royaume-Uni en mars.</li>
<li>La fête des Pères est le troisième dimanche de juin, comme en France.</li>
<li>L'Action de grâce est le deuxième lundi d'octobre, plus d'un mois avant celle des États-Unis.</li>
<li>Le Diwali, l'Aïd, le Nouvel An lunaire et les autres fêtes d'un calendrier lunaire tombent aux mêmes dates que chez vous, mais la journée canadienne commence des heures plus tard.</li>
</ul>

<h2>Ce qu'il faut avoir sous la main</h2>

<p>Presque tous les problèmes d'un cadeau envoyé de loin sont des problèmes d'adresse. Avant de commencer, obtenez ceci de la personne ou de quelqu'un de son entourage :</p>

<ul>
<li>L'adresse complète, avec le numéro d'appartement ou d'unité.</li>
<li>Le code postal, au format canadien : lettre, chiffre, lettre, puis chiffre, lettre, chiffre (L5B 1M2, par exemple).</li>
<li>Un numéro de téléphone canadien pour la personne qui reçoit le cadeau.</li>
<li>Le code d'interphone ou le comptoir du concierge, pour un immeuble de condos ou d'appartements.</li>
<li>Si elle sera à la maison ce jour-là. Un anniversaire, c'est souvent un souper au restaurant.</li>
</ul>

<p>Le dernier point est le plus important. En semaine, les livraisons dans le Grand Toronto arrivent en soirée. Si le souper d'anniversaire a lieu au restaurant, choisissez la veille, ou prévenez la personne qu'elle doit attendre quelque chose. On peut garder le contenu secret sans faire un secret de la livraison.</p>

<h2>Payer depuis un autre pays</h2>

<p>Les prix sont en dollars canadiens et votre banque convertit le montant à son propre taux. Certaines banques ajoutent des frais d'opération à l'étranger de deux ou trois pour cent. Nous n'ajoutons rien pour une carte étrangère. Si le paiement est refusé, c'est presque toujours votre banque qui bloque un achat étranger inhabituel, et l'approuver dans l'application bancaire règle la question. Le reçu et les avis de livraison vont à votre adresse courriel, pas à celle du destinataire : la surprise est donc protégée.</p>

<h2>Quoi envoyer, selon l'occasion</h2>

<h3>Un anniversaire</h3>

<p>Pour un étudiant ou un jeune adulte en colocation, ce qui se partage est ce qui plaît le plus. Pour un parent, choisissez autour d'une habitude : le café du matin, le thé du soir, le chocolat après le souper. Les <a href="/fr/occasions/birthday">paniers d'anniversaire</a> se filtrent selon la personne à qui ils sont destinés, et pour des 50 ou 60 ans, le <a href="/fr/guides/milestone-birthday-gift-ideas-30th-40th-50th-60th-70th">guide des anniversaires marquants</a> vous aidera.</p>

<h3>L'anniversaire de mariage de vos parents</h3>

<p>Les enfants qui vivent à l'étranger se sentent souvent un peu coupables de manquer le souper d'anniversaire de mariage. Un cadeau qui arrive ce matin-là, adressé aux deux, compte beaucoup. Choisissez quelque chose qu'ils peuvent partager à table, et voyez la <a href="/fr/occasions/anniversary">collection anniversaire de mariage</a> ou notre guide des <a href="/fr/guides/anniversary-gift-ideas-by-year">cadeaux d'anniversaire de mariage par année</a>.</p>

<h3>Une naissance</h3>

<p>Les grands-parents à l'étranger veulent généralement envoyer quelque chose dès que la nouvelle arrive. Attendez quelques jours. La famille est à l'hôpital, puis épuisée, et un panier s'apprécie mieux la deuxième semaine que le premier jour. Notre guide sur <a href="/fr/guides/what-to-send-when-a-friend-has-a-baby">quoi envoyer à la naissance d'un bébé</a> explique le bon moment, et les <a href="/fr/occasions/new-baby">paniers de naissance</a> sont ici.</p>

<h3>Une semaine difficile</h3>

<p>Tous les cadeaux n'ont pas de date. Les examens, un nouvel emploi dans un nouveau pays, un premier hiver loin de la maison : ce sont les semaines où un colis de la famille fait le plus de bien. Les <a href="/fr/occasions/thinking-of-you">paniers « je pense à toi »</a> sont faits pour cela, et ils n'ont besoin d'aucune occasion pour s'expliquer.</p>

<h2>La carte fait ce que vous ne pouvez pas faire</h2>

<p>Chaque cadeau part avec une carte-message imprimée, et depuis l'étranger, la carte compte plus que le panier. Écrivez ce que vous diriez si vous étiez à la porte.</p>

<ul>
<li>« Bonne fête, ma grande. On mange du gâteau ici en même temps que toi, avec six heures d'avance. Appelle-nous à ton réveil. »</li>
<li>« Quarante ans. Nous devrions être à table avec vous deux. Nous nous rattraperons cet été. »</li>
<li>« Bienvenue parmi nous, petit trésor. Tes grands-parents comptent les jours jusqu'au vol. »</li>
</ul>

<p>Vous trouverez plus d'aide dans <a href="/fr/guides/what-to-write-in-a-gift-message">quoi écrire dans un message de cadeau</a>. Si votre commande sort de l'ordinaire, avec une date incertaine ou une adresse loin des grandes villes, <a href="/fr/contact">écrivez-nous</a> avant de payer et une personne vous répondra. La <a href="/fr/shipping">page de livraison</a> présente chaque secteur desservi et ce qu'il en coûte.</p>`,
  },
};
