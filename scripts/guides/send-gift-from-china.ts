import type { GuideSeed } from "./types";

/**
 * Country spoke of `send-gift-to-canada.ts`. Targets "send gift to Canada
 * from China", "send gift to Toronto / Markham / Vancouver from China or
 * Hong Kong", "send Lunar New Year gift to Canada". Specifics: UnionPay-only
 * cards, the single UTC+8 clock, address order, grandparents who do not take
 * calls in English, Lunar New Year and Mid-Autumn, mooncakes at the border.
 *
 * Outside facts (general knowledge, written 3 Dec 2026):
 *  - CBSA CAN$60 gift exemption, checked 15 Nov 2026 for the hub guide.
 *  - Beijing, Shanghai, Hong Kong, Taipei and Singapore are UTC+8 all year;
 *    Toronto noon is 1:00 am the next day in winter, midnight in summer.
 *  - Lunar New Year 2027 is 6 February.
 *
 * Our own facts: checkout shows whatever payment methods the Stripe account
 * has switched on, so the copy promises Visa/Mastercard only and never names
 * Alipay, WeChat Pay or UnionPay as accepted. The site and its emails are in
 * English and French only. No product names and no prices.
 */
export const sendGiftFromChina: GuideSeed = {
  slug: "send-a-gift-to-canada-from-china",
  category: "OCCASIONS",
  readMinutes: 6,
  featured: false,
  title: {
    en: "How to send a gift to Canada from China or Hong Kong",
    fr: "Comment envoyer un cadeau au Canada depuis la Chine ou Hong Kong",
  },
  excerpt: {
    en: "A child at university in Toronto, family settled in Markham or Richmond, and you are in Shanghai, Guangzhou or Hong Kong. What the border does with a parcel, which cards work on a Canadian site, and how to have a gift delivered for Lunar New Year or a birthday.",
    fr: "Un enfant à l'université à Toronto, de la famille installée à Markham ou à Richmond, et vous êtes à Shanghai, à Canton ou à Hong Kong. Ce que la frontière fait d'un colis, quelles cartes fonctionnent sur un site canadien et comment faire livrer un cadeau pour le Nouvel An lunaire ou un anniversaire.",
  },
  seoTitle: {
    en: "Send a Gift to Canada from China or Hong Kong: Delivery and Payment",
    fr: "Envoyer un cadeau au Canada depuis la Chine ou Hong Kong",
  },
  seoDescription: {
    en: "Send a birthday or Lunar New Year gift to family in Canada from China or Hong Kong. Customs and the CAN$60 limit, which cards are accepted, the time difference, and same-day delivery in Toronto, Markham and Richmond Hill.",
    fr: "Envoyez un cadeau d'anniversaire ou du Nouvel An lunaire à un proche au Canada depuis la Chine ou Hong Kong. La douane, la limite de 60 $ CA, les cartes acceptées, le décalage horaire et la livraison le jour même à Toronto et à Markham.",
  },
  body: {
    en: `<p>Families are often split between China and Canada. A daughter is studying in Toronto or Waterloo. A son has bought a house in Markham and the grandchildren are growing up there. Grandparents have moved to Richmond Hill to help with the baby. When a birthday or the New Year comes, the people on one side of the Pacific want to put something in the hands of the people on the other.</p>

<p>You can post a parcel, or you can have a gift delivered from inside Canada. This guide covers both, and what is particular to ordering from China, Hong Kong or Taiwan.</p>

<h2>Posting a parcel from China</h2>

<p>EMS and the express couriers will carry a box to Canada, at a price that rises quickly with the weight. For things that cannot be bought there, such as tea from home or something you made, it is worth paying. For an ordinary gift, look at the border rules first.</p>

<p>Under the <a href="https://www.cbsa-asfc.gc.ca/import/courier/menu-eng.html">Canada Border Services Agency's rules for gifts</a>, a present from a relative or friend enters free of duty and tax if it is worth CAN$60 or less. Above that, duty and tax apply to the amount over $60, and the person receiving the parcel pays before it is handed over. Alcohol and tobacco never qualify, so baijiu and cigarettes cannot be sent as a gift.</p>

<p>Food is the usual difficulty. Meat is restricted, which rules out cured sausage and jerky, and mooncakes with egg yolk or meat fillings are often refused. Packaged tea and sealed sweets usually pass. An order placed with an online shop in China and shipped to Canada is not a gift in the eyes of customs. It is an ordinary import with much lower limits.</p>

<h2>Ordering from inside Canada</h2>

<p>A gift bought from a Canadian business and delivered to a Canadian address never meets customs. Nothing is declared and nothing is paid at the door.</p>

<p>Velvea is a gift studio in Mississauga, Ontario. Our own drivers deliver across the Greater Toronto Area, including Toronto, Scarborough, North York, Markham, Richmond Hill and Mississauga, and for those addresses an order placed before noon can arrive the same day. Baskets for Vancouver, Richmond, Burnaby, Calgary, Montreal and other cities go by tracked courier. That takes a few business days and is limited to the baskets marked as shippable, and checkout tells you before you pay if a basket cannot reach the address. The <a href="/shipping">delivery page</a> lists every area with its cost.</p>

<p>The site is in English and French, and the order emails are in English or French too. Use an email address you check, because the receipt and the delivery updates go to you and not to the recipient.</p>

<h2>Which cards work</h2>

<p>You need a card that works internationally: Visa or Mastercard, credit or debit. A card that carries only the UnionPay logo may not go through. If that is the only card you have, the simplest answer is to ask a relative or friend with a Visa or Mastercard to place the order for you.</p>

<p>Prices are in Canadian dollars. Your bank converts the amount at its own rate and may add a foreign transaction fee. We add nothing for a card from abroad. If the payment is declined, the bank has usually blocked an unfamiliar foreign charge, and approving it in the banking app or by phone clears it.</p>

<h2>The time difference</h2>

<p>Beijing, Shanghai, Hong Kong and Taipei are 13 hours ahead of Toronto from November to mid-March, and 12 hours ahead for the rest of the year. Our same-day cutoff is noon in Toronto, which is 1:00 am the next day for you in winter and midnight in summer. In practice, an order placed at any time during your day can still be delivered on that same date in Toronto, because their morning has not started when your evening ends.</p>

<p>You do not need to order at the last minute. Checkout lets you choose the delivery date, so place the order a week ahead and pick the day.</p>

<h2>Writing a Canadian address</h2>

<p>A Canadian address runs from small to large, the reverse of a Chinese one: the name, then the unit and street number, the street, the city, the province and the postal code. The postal code mixes letters and numbers, as in L3R 9W3, and it decides the delivery area, so copy it exactly.</p>

<p>Give a phone number that someone will answer. If the gift is for grandparents who are not comfortable taking a call in English, give the number of the son or daughter they live with, and tell the family which day to expect a delivery. For a condo, add the buzzer code or say there is a concierge desk.</p>

<h2>Lunar New Year and other dates</h2>

<p>Lunar New Year falls on 6 February in 2027. It is not a public holiday in Canada, so people work and study as usual, and a gift is best timed for the evening before or the nearest weekend. Order a week or so ahead. Mid-Autumn Festival follows the same lunar date as at home.</p>

<p>Canadian dates differ in a few places. Mother's Day is the second Sunday of May and Father's Day the third Sunday of June. University exams fall in December and April, and term starts in September. Christmas on 25 December is the main family holiday of the year, even in households that do not treat it as a religious day.</p>

<h2>What to send</h2>

<p>Food and tea are the traditional choice and they suit a household of several generations. The <a href="/category/coffee-tea">coffee and tea baskets</a> and the <a href="/category/gourmet">gourmet baskets</a> are made for sharing, and the <a href="/recipients/family">family collection</a> is a good place to begin. Every basket is alcohol-free, and each product page lists what is inside. If a detail matters to you, such as avoiding white flowers or a set of four, <a href="/contact">write to us</a> before you order and we will tell you what we can do.</p>

<p>For a student, send something to share with roommates before exams. For a new grandchild, the <a href="/occasions/new-baby">new baby baskets</a> are here, and our guide on <a href="/guides/what-to-send-when-a-friend-has-a-baby">what to send when a baby arrives</a> explains why the second week is better than the first day.</p>

<p>Every gift goes out with a printed message card. For more on timing, see our guide to <a href="/guides/send-birthday-anniversary-gift-to-canada-from-abroad">birthday and anniversary gifts from abroad</a>, and for help with the card, <a href="/guides/what-to-write-in-a-gift-message">what to write in a gift message</a>.</p>`,

    fr: `<p>Bien des familles sont partagées entre la Chine et le Canada. Une fille étudie à Toronto ou à Waterloo. Un fils a acheté une maison à Markham et les petits-enfants y grandissent. Des grands-parents ont déménagé à Richmond Hill pour aider avec le bébé. Quand arrive un anniversaire ou le Nouvel An, ceux qui sont d'un côté du Pacifique veulent mettre quelque chose entre les mains de ceux qui sont de l'autre.</p>

<p>Vous pouvez poster un colis, ou faire livrer un cadeau depuis l'intérieur du Canada. Ce guide traite des deux, et de ce qui est particulier à une commande passée de la Chine, de Hong Kong ou de Taïwan.</p>

<h2>Poster un colis depuis la Chine</h2>

<p>EMS et les services express transportent une boîte jusqu'au Canada, à un prix qui grimpe vite avec le poids. Pour ce qui ne s'achète pas là-bas, comme le thé de la maison ou un objet que vous avez fait vous-même, la dépense se justifie. Pour un cadeau ordinaire, regardez d'abord les règles de la frontière.</p>

<p>Selon les <a href="https://www.cbsa-asfc.gc.ca/import/courier/menu-fra.html">règles de l'Agence des services frontaliers du Canada sur les cadeaux</a>, un cadeau d'un proche ou d'un ami entre sans droits ni taxes s'il vaut 60 $ CA ou moins. Au-delà, les droits et les taxes s'appliquent au montant qui dépasse 60 $, et la personne qui reçoit le colis paie avant qu'on le lui remette. L'alcool et le tabac ne sont jamais admissibles : le baijiu et les cigarettes ne peuvent donc pas être envoyés en cadeau.</p>

<p>Ce sont les aliments qui posent le plus de difficultés. La viande est restreinte, ce qui exclut les saucisses séchées et le jerky, et les gâteaux de lune garnis de jaune d'œuf ou de viande sont souvent refusés. Le thé emballé et les sucreries scellées passent généralement. Une commande passée dans une boutique en ligne en Chine et expédiée au Canada n'est pas un cadeau aux yeux de la douane. C'est une importation ordinaire, avec des limites beaucoup plus basses.</p>

<h2>Commander depuis l'intérieur du Canada</h2>

<p>Un cadeau acheté d'une entreprise canadienne et livré à une adresse canadienne ne passe jamais par la douane. Rien n'est déclaré et rien n'est payé à la porte.</p>

<p>Velvea est un atelier de cadeaux situé à Mississauga, en Ontario. Nos propres livreurs desservent le Grand Toronto, y compris Toronto, Scarborough, North York, Markham, Richmond Hill et Mississauga, et pour ces adresses, une commande passée avant midi peut arriver le jour même. Les paniers destinés à Vancouver, à Richmond, à Burnaby, à Calgary, à Montréal et aux autres villes voyagent par messager avec suivi. Il faut compter quelques jours ouvrables, seuls les paniers indiqués comme expédiables sont admissibles, et la caisse vous prévient avant le paiement si un panier ne peut pas se rendre à l'adresse. La <a href="/fr/shipping">page de livraison</a> présente chaque secteur et son tarif.</p>

<p>Le site est en français et en anglais, et les courriels de commande aussi. Utilisez une adresse courriel que vous consultez, car le reçu et les avis de livraison vous sont envoyés à vous, et non au destinataire.</p>

<h2>Les cartes qui fonctionnent</h2>

<p>Il vous faut une carte utilisable à l'international : Visa ou Mastercard, de crédit ou de débit. Une carte qui ne porte que le logo UnionPay risque de ne pas passer. Si c'est la seule que vous avez, le plus simple est de demander à un proche ou à un ami qui a une carte Visa ou Mastercard de passer la commande pour vous.</p>

<p>Les prix sont en dollars canadiens. Votre banque convertit le montant à son propre taux et peut ajouter des frais d'opération à l'étranger. Nous n'ajoutons rien pour une carte étrangère. Si le paiement est refusé, c'est généralement que la banque a bloqué un achat étranger inhabituel, et l'approuver dans l'application bancaire ou par téléphone règle la question.</p>

<h2>Le décalage horaire</h2>

<p>Pékin, Shanghai, Hong Kong et Taipei ont 13 heures d'avance sur Toronto de novembre à la mi-mars, et 12 heures le reste de l'année. Notre heure limite pour une livraison le jour même est midi à Toronto, soit 1 h le lendemain pour vous en hiver et minuit en été. En pratique, une commande passée à n'importe quel moment de votre journée peut encore être livrée à cette même date à Toronto, puisque leur matinée n'a pas commencé quand votre soirée se termine.</p>

<p>Vous n'avez pas à commander à la dernière minute. La caisse vous laisse choisir la date de livraison : commandez une semaine d'avance et choisissez le jour.</p>

<h2>Écrire une adresse canadienne</h2>

<p>Une adresse canadienne va du plus petit au plus grand, à l'inverse d'une adresse chinoise : le nom, puis le numéro d'unité et le numéro civique, la rue, la ville, la province et le code postal. Le code postal mêle lettres et chiffres, comme dans L3R 9W3, et c'est lui qui détermine le secteur de livraison. Recopiez-le exactement.</p>

<p>Donnez un numéro de téléphone auquel quelqu'un répondra. Si le cadeau est destiné à des grands-parents qui ne sont pas à l'aise de prendre un appel en anglais ou en français, donnez le numéro du fils ou de la fille chez qui ils vivent, et dites à la famille quel jour attendre une livraison. Pour un condo, ajoutez le code d'interphone ou précisez qu'il y a un comptoir de concierge.</p>

<h2>Le Nouvel An lunaire et les autres dates</h2>

<p>En 2027, le Nouvel An lunaire tombe le 6 février. Ce n'est pas un jour férié au Canada : les gens travaillent et étudient comme d'habitude, et il vaut mieux viser la veille au soir ou la fin de semaine la plus proche. Commandez environ une semaine d'avance. La fête de la Mi-Automne suit la même date lunaire que chez vous.</p>

<p>Les dates canadiennes diffèrent à quelques endroits. La fête des Mères est le deuxième dimanche de mai et la fête des Pères, le troisième dimanche de juin. Les examens universitaires ont lieu en décembre et en avril, et la rentrée se fait en septembre. Noël, le 25 décembre, est la grande fête de famille de l'année, même dans les foyers qui n'y voient pas une fête religieuse.</p>

<h2>Quoi envoyer</h2>

<p>La nourriture et le thé sont le choix traditionnel, et ils conviennent à une maisonnée de plusieurs générations. Les <a href="/fr/category/coffee-tea">paniers de café et de thé</a> et les <a href="/fr/category/gourmet">paniers gourmands</a> sont faits pour être partagés, et la <a href="/fr/recipients/family">collection pour la famille</a> est un bon point de départ. Tous nos paniers sont sans alcool, et chaque fiche produit en indique le contenu. Si un détail compte pour vous, comme éviter les fleurs blanches ou un ensemble de quatre, <a href="/fr/contact">écrivez-nous</a> avant de commander et nous vous dirons ce que nous pouvons faire.</p>

<p>Pour un étudiant, envoyez quelque chose à partager avec les colocataires avant les examens. Pour un nouveau petit-enfant, les <a href="/fr/occasions/new-baby">paniers de naissance</a> sont ici, et notre guide sur <a href="/fr/guides/what-to-send-when-a-friend-has-a-baby">quoi envoyer à la naissance d'un bébé</a> explique pourquoi la deuxième semaine vaut mieux que le premier jour.</p>

<p>Chaque cadeau part avec une carte-message imprimée. Pour en savoir plus sur le choix du jour, voyez notre guide sur les <a href="/fr/guides/send-birthday-anniversary-gift-to-canada-from-abroad">cadeaux d'anniversaire envoyés de l'étranger</a>, et pour la carte, <a href="/fr/guides/what-to-write-in-a-gift-message">quoi écrire dans un message de cadeau</a>.</p>`,
  },
};
