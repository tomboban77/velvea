import type { GuideSeed } from "./types";

/**
 * Country spoke of `send-gift-to-canada.ts`. Targets "send gift to Canada
 * from India", "send Diwali gift to Canada from India", "send birthday gift
 * to son / daughter in Toronto / Brampton from India". The Indian specifics
 * carry it: homemade mithai at the border, rakhi, the international-usage
 * switch on Indian cards, basement apartments, vegetarian households.
 *
 * Outside facts (general knowledge, written 3 Dec 2026):
 *  - CBSA CAN$60 gift exemption, checked 15 Nov 2026 for the hub guide.
 *  - India is UTC+5:30 all year; Toronto noon is 10:30 pm IST in winter and
 *    9:30 pm in summer.
 *  - RBI rules since 2020: cards are issued with international and online
 *    use switched off until the holder enables them. Banks charge a currency
 *    markup, with GST on the markup. Kept vague on percentages on purpose.
 *
 * Our own facts: we do NOT sell rakhis and we cannot promise every item is
 * vegetarian, so the copy says so. Alcohol-free is true of the whole
 * catalogue. No product names and no prices.
 */
export const sendGiftFromIndia: GuideSeed = {
  slug: "send-a-gift-to-canada-from-india",
  category: "OCCASIONS",
  readMinutes: 7,
  featured: false,
  title: {
    en: "How to send a gift to Canada from India",
    fr: "Comment envoyer un cadeau au Canada depuis l'Inde",
  },
  excerpt: {
    en: "Your son is studying in Brampton or your daughter has settled in Toronto, and Diwali or a birthday is coming. Why homemade sweets get stopped at the border, how to have a gift delivered from inside Canada, and how to make an Indian card work on a Canadian site.",
    fr: "Votre fils étudie à Brampton ou votre fille s'est installée à Toronto, et le Diwali ou un anniversaire approche. Pourquoi les sucreries maison sont arrêtées à la frontière, comment faire livrer un cadeau depuis le Canada et comment faire accepter une carte indienne sur un site canadien.",
  },
  seoTitle: {
    en: "Send a Gift to Canada from India: Diwali, Birthdays and Delivery",
    fr: "Envoyer un cadeau au Canada depuis l'Inde",
  },
  seoDescription: {
    en: "Send a Diwali, birthday or anniversary gift to family in Canada from India. Customs and the CAN$60 limit, paying with an Indian card, the time difference, and same-day delivery in Toronto, Brampton and Mississauga.",
    fr: "Envoyez un cadeau de Diwali, d'anniversaire ou de noces à un proche au Canada depuis l'Inde. La douane et la limite de 60 $ CA, le paiement par carte indienne, le décalage horaire et la livraison le jour même à Toronto et à Brampton.",
  },
  body: {
    en: `<p>In recent years more people have moved to Canada from India than from any other country, and a large share of them live in Brampton, Mississauga, Scarborough or Surrey. If your son is at college in the Toronto area, or your daughter and her family have settled there, you know the problem already. Diwali comes, or a birthday, or exam week, and you are half a world away with no way to hand over a box of sweets.</p>

<h2>Sending a parcel from India</h2>

<p>You can send a parcel by Speed Post or a private courier, and for a few things you should: the sweater you knitted, family photographs, the rakhi itself. For gifts in general it has three drawbacks.</p>

<p>The first is cost. International courier rates are charged by the kilo, and a box of sweets and snacks often costs more to send than to buy. The second is time, which can run from a week to several weeks. The third is the border. Under the <a href="https://www.cbsa-asfc.gc.ca/import/courier/menu-eng.html">Canada Border Services Agency's rules for gifts</a>, a present from a relative enters free of duty and tax only if it is worth CAN$60 or less. Above that, duty and tax are charged on the amount over $60, and it is your son or daughter who is asked to pay before the parcel is released.</p>

<p>Homemade food is where most parcels run into trouble. Mithai made with milk, khoya or ghee, homemade pickles and anything without a factory label can be held or destroyed, because dairy and unlabelled food are restricted. Sealed, commercially packed snacks have a better chance, but nothing is certain.</p>

<h2>Ordering from inside Canada</h2>

<p>A gift bought from a Canadian business and delivered to a Canadian address does not cross a border. There is no customs form and nothing to pay on arrival, and it reaches them in days.</p>

<p>Velvea is a gift studio in Mississauga, Ontario. Our own drivers deliver across Mississauga, Brampton, Toronto, Scarborough and the rest of the Greater Toronto Area, and for those addresses an order placed before noon can arrive the same day. Baskets for Surrey, Calgary, Edmonton, Winnipeg and other cities go by tracked courier, which takes a few business days and is limited to the baskets marked as shippable. Checkout tells you before you pay if a basket cannot reach the address, and the <a href="/shipping">delivery page</a> lists every area.</p>

<h2>Vegetarian households and alcohol</h2>

<p>Every basket we make is alcohol-free. We cannot promise that every item is vegetarian or free of egg and gelatin, so if the household is vegetarian or Jain, read the contents on the product page, or <a href="/contact">ask us</a> before you order and we will tell you exactly what is inside. There is also a small <a href="/category/vegan">vegan selection</a>.</p>

<h2>The time difference</h2>

<p>India is nine and a half hours ahead of Toronto in summer and ten and a half in winter. Our same-day cutoff is noon in Toronto, which is 9:30 pm in India from mid-March to October and 10:30 pm from November to mid-March. So an order placed at any point in your day, up to late evening, can still be delivered that same date in Toronto.</p>

<p>Remember that their day runs behind yours. When you are lighting diyas on Diwali evening, it is still morning in Brampton and they may be at work or in class. You do not have to time it by hand. Checkout lets you choose the delivery date, so order a few days early and pick the day.</p>

<h2>Paying with an Indian card</h2>

<p>An Indian card declined on a foreign site is a common problem, and the fix is usually simple.</p>

<ul>
<li>Indian cards are issued with international use switched off. Turn on international and online transactions in your bank's app before you start.</li>
<li>Use a Visa or Mastercard. A credit card is more reliable than a debit card for a foreign purchase, and most RuPay cards will not work on a site outside India.</li>
<li>Keep your phone nearby for the OTP.</li>
<li>Prices are in Canadian dollars. Your bank converts the amount to rupees at its own rate and adds a currency markup, with tax on the markup. We add nothing for a card from abroad.</li>
</ul>

<p>The receipt and the delivery updates come to your email, not to the person receiving the gift.</p>

<h2>Festivals, and the Canadian dates you may not know</h2>

<p>Diwali, Raksha Bandhan, Lohri, Vaisakhi, Eid and Onam fall on the same dates in Canada as at home. For Diwali, see the <a href="/occasions/diwali">Diwali collection</a> and our <a href="/guides/diwali-gift-hampers-gta">guide to Diwali hampers</a>. We do not sell rakhis. Post the thread early in an ordinary envelope, and have the sweets and the gift delivered from here to arrive the same week.</p>

<p>Some Canadian dates are worth marking too. University and college exams fall in December and April, and a parcel in exam week is remembered for years. Convocation is usually in June. A first job, the day the permanent residence card arrives and a first home are all occasions for <a href="/occasions/congratulations">congratulations</a>. And the first Canadian winter is hard on almost everyone. The <a href="/occasions/thinking-of-you">thinking-of-you baskets</a> exist for weeks like that.</p>

<h2>What to have ready</h2>

<ul>
<li>The full address with the unit number, and the postal code in the Canadian pattern (L6Y 4R2, for example).</li>
<li>A Canadian mobile number for the person receiving it.</li>
<li>Which door to use. Many students rent a basement apartment with its own entrance at the side or back of the house, and a basket left at the front door goes to the landlord.</li>
<li>Their class or shift timings, so someone is home.</li>
</ul>

<p>If you want it to be a surprise, a roommate or a cousin nearby can give you all of this.</p>

<h2>What to write on the card</h2>

<p>Each gift goes out with a printed message card. Write it the way you speak to them.</p>

<ul>
<li>"Happy Diwali, beta. The house is lit and your place at the table is waiting. Eat something sweet today. Mummy and Papa."</li>
<li>"All the best for your exams. Sleep properly and share this with your roommates. We are proud of you."</li>
</ul>

<p>There are more examples in <a href="/guides/what-to-write-in-a-gift-message">what to write in a gift message</a>, and our guide to <a href="/guides/send-birthday-anniversary-gift-to-canada-from-abroad">birthday and anniversary gifts from abroad</a> covers timing in more detail. If you are unsure about an address or a date, <a href="/contact">write to us</a> before you pay and a person will answer.</p>`,

    fr: `<p>Ces dernières années, l'Inde est le pays d'où viennent le plus de nouveaux arrivants au Canada, et une grande partie d'entre eux vivent à Brampton, à Mississauga, à Scarborough ou à Surrey. Si votre fils étudie dans un collège de la région de Toronto, ou si votre fille s'y est installée avec sa famille, vous connaissez déjà le problème. Le Diwali arrive, ou un anniversaire, ou la semaine d'examens, et vous êtes à l'autre bout du monde, sans moyen de remettre une boîte de sucreries en mains propres.</p>

<h2>Envoyer un colis depuis l'Inde</h2>

<p>Vous pouvez envoyer un colis par Speed Post ou par un service de messagerie privé, et pour certaines choses, c'est ce qu'il faut faire : le chandail que vous avez tricoté, les photos de famille, le rakhi lui-même. Pour les cadeaux en général, cette voie a trois inconvénients.</p>

<p>Le premier est le coût. Les tarifs de messagerie internationale se calculent au kilo, et une boîte de sucreries et de collations coûte souvent plus cher à envoyer qu'à acheter. Le deuxième est le délai, qui va d'une semaine à plusieurs semaines. Le troisième est la frontière. Selon les <a href="https://www.cbsa-asfc.gc.ca/import/courier/menu-fra.html">règles de l'Agence des services frontaliers du Canada sur les cadeaux</a>, un cadeau d'un proche entre sans droits ni taxes seulement s'il vaut 60 $ CA ou moins. Au-delà, les droits et les taxes s'appliquent au montant qui dépasse 60 $, et c'est votre fils ou votre fille qui doit payer avant que le colis lui soit remis.</p>

<p>Ce sont les aliments faits maison qui causent le plus d'ennuis. Les mithai préparés avec du lait, du khoya ou du ghee, les marinades maison et tout ce qui ne porte pas d'étiquette de fabricant peuvent être retenus ou détruits, parce que les produits laitiers et les aliments sans étiquette sont restreints. Les collations scellées dans un emballage commercial ont de meilleures chances, mais rien n'est garanti.</p>

<h2>Commander depuis l'intérieur du Canada</h2>

<p>Un cadeau acheté d'une entreprise canadienne et livré à une adresse canadienne ne traverse aucune frontière. Il n'y a ni déclaration de douane ni rien à payer à l'arrivée, et il parvient à la personne en quelques jours.</p>

<p>Velvea est un atelier de cadeaux situé à Mississauga, en Ontario. Nos propres livreurs desservent Mississauga, Brampton, Toronto, Scarborough et le reste du Grand Toronto, et pour ces adresses, une commande passée avant midi peut arriver le jour même. Les paniers destinés à Surrey, à Calgary, à Edmonton, à Winnipeg et aux autres villes voyagent par messager avec suivi, ce qui prend quelques jours ouvrables et se limite aux paniers indiqués comme expédiables. La caisse vous prévient avant le paiement si un panier ne peut pas se rendre à l'adresse, et la <a href="/fr/shipping">page de livraison</a> présente chaque secteur.</p>

<h2>Foyers végétariens et alcool</h2>

<p>Tous nos paniers sont sans alcool. Nous ne pouvons pas garantir que chaque article est végétarien ou sans œuf ni gélatine. Si le foyer est végétarien ou jaïn, lisez le contenu sur la fiche produit, ou <a href="/fr/contact">écrivez-nous</a> avant de commander et nous vous dirons exactement ce que le panier contient. Il existe aussi une petite <a href="/fr/category/vegan">sélection végétalienne</a>.</p>

<h2>Le décalage horaire</h2>

<p>L'Inde a neuf heures et demie d'avance sur Toronto en été et dix heures et demie en hiver. Notre heure limite pour une livraison le jour même est midi à Toronto, soit 21 h 30 en Inde de la mi-mars à octobre et 22 h 30 de novembre à la mi-mars. Une commande passée à n'importe quel moment de votre journée, jusqu'en fin de soirée, peut donc encore être livrée à cette même date à Toronto.</p>

<p>N'oubliez pas que leur journée est en retard sur la vôtre. Quand vous allumez les diyas le soir du Diwali, c'est encore le matin à Brampton, et la personne est peut-être au travail ou en classe. Vous n'avez pas à faire le calcul vous-même. La caisse vous laisse choisir la date de livraison : commandez quelques jours d'avance et choisissez le jour.</p>

<h2>Payer avec une carte indienne</h2>

<p>Une carte indienne refusée sur un site étranger est un problème courant, et la solution est généralement simple.</p>

<ul>
<li>Les cartes indiennes sont émises avec l'usage international désactivé. Activez les opérations internationales et en ligne dans l'application de votre banque avant de commencer.</li>
<li>Utilisez une carte Visa ou Mastercard. Une carte de crédit est plus fiable qu'une carte de débit pour un achat à l'étranger, et la plupart des cartes RuPay ne fonctionnent pas sur un site hors de l'Inde.</li>
<li>Gardez votre téléphone à portée de main pour le code OTP.</li>
<li>Les prix sont en dollars canadiens. Votre banque convertit le montant en roupies à son propre taux et ajoute une marge de change, avec la taxe sur cette marge. Nous n'ajoutons rien pour une carte étrangère.</li>
</ul>

<p>Le reçu et les avis de livraison arrivent à votre adresse courriel, pas à celle de la personne qui reçoit le cadeau.</p>

<h2>Les fêtes, et les dates canadiennes que vous ne connaissez peut-être pas</h2>

<p>Le Diwali, le Raksha Bandhan, le Lohri, le Vaisakhi, l'Aïd et l'Onam tombent aux mêmes dates au Canada que chez vous. Pour le Diwali, voyez la <a href="/fr/occasions/diwali">collection du Diwali</a> et notre <a href="/fr/guides/diwali-gift-hampers-gta">guide des paniers de Diwali</a>. Nous ne vendons pas de rakhis. Postez le bracelet tôt, dans une enveloppe ordinaire, et faites livrer les sucreries et le cadeau d'ici pour qu'ils arrivent la même semaine.</p>

<p>Quelques dates canadiennes méritent aussi d'être notées. Les examens des universités et des collèges ont lieu en décembre et en avril, et un colis reçu pendant la semaine d'examens ne s'oublie pas. La collation des grades a généralement lieu en juin. Un premier emploi, le jour où la carte de résident permanent arrive et une première maison sont autant d'occasions de dire <a href="/fr/occasions/congratulations">félicitations</a>. Et le premier hiver canadien est dur pour presque tout le monde. Les <a href="/fr/occasions/thinking-of-you">paniers « je pense à toi »</a> existent pour ces semaines-là.</p>

<h2>Ce qu'il faut avoir sous la main</h2>

<ul>
<li>L'adresse complète avec le numéro d'unité, et le code postal au format canadien (L6Y 4R2, par exemple).</li>
<li>Un numéro de cellulaire canadien pour la personne qui reçoit le cadeau.</li>
<li>La porte à utiliser. Beaucoup d'étudiants louent un appartement au sous-sol, avec une entrée distincte sur le côté ou à l'arrière de la maison, et un panier laissé à la porte d'en avant se retrouve chez le propriétaire.</li>
<li>Son horaire de cours ou de travail, pour que quelqu'un soit à la maison.</li>
</ul>

<p>Si vous voulez garder la surprise, un colocataire ou un cousin qui habite près peut vous fournir tout cela.</p>

<h2>Quoi écrire sur la carte</h2>

<p>Chaque cadeau part avec une carte-message imprimée. Écrivez-la comme vous lui parlez.</p>

<ul>
<li>« Joyeux Diwali, beta. La maison est illuminée et ta place à table t'attend. Mange quelque chose de sucré aujourd'hui. Maman et papa. »</li>
<li>« Bonne chance pour tes examens. Dors bien et partage ceci avec tes colocataires. Nous sommes fiers de toi. »</li>
</ul>

<p>Vous trouverez d'autres exemples dans <a href="/fr/guides/what-to-write-in-a-gift-message">quoi écrire dans un message de cadeau</a>, et notre guide sur les <a href="/fr/guides/send-birthday-anniversary-gift-to-canada-from-abroad">cadeaux d'anniversaire envoyés de l'étranger</a> traite plus en détail du choix du jour. Si vous avez un doute sur une adresse ou une date, <a href="/fr/contact">écrivez-nous</a> avant de payer et une personne vous répondra.</p>`,
  },
};
