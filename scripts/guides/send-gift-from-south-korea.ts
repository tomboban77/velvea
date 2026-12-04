import type { GuideSeed } from "./types";

/**
 * Country spoke of `send-gift-to-canada.ts`. Targets "send gift to Canada
 * from Korea", "send gift to Toronto / Vancouver from South Korea".
 * Specifics: families split for schooling, Parents' Day on 8 May against
 * Canada's two separate Sundays, Seollal and Chuseok not being holidays in
 * Canada, cards with overseas payment blocked, the UTC+9 clock.
 *
 * Outside facts (general knowledge, written 3 Dec 2026):
 *  - CBSA CAN$60 gift exemption, checked 15 Nov 2026 for the hub guide.
 *  - Korea is UTC+9 all year; Toronto noon is 2:00 am the next day in winter
 *    and 1:00 am the next day in summer.
 *  - Parents' Day is 8 May. Seollal 2027 is 6 February. Canadian
 *    Thanksgiving is the second Monday of October.
 *
 * Our own facts: Visa/Mastercard only is promised. North York and Thornhill
 * are inside the same-day area; Vancouver and Coquitlam are courier. Site
 * and emails are English/French only. No product names and no prices.
 */
export const sendGiftFromSouthKorea: GuideSeed = {
  slug: "send-a-gift-to-canada-from-south-korea",
  category: "OCCASIONS",
  readMinutes: 6,
  featured: false,
  title: {
    en: "How to send a gift to Canada from South Korea",
    fr: "Comment envoyer un cadeau au Canada depuis la Corée du Sud",
  },
  excerpt: {
    en: "A child at school in Toronto, a spouse and children living in Vancouver, parents who emigrated years ago. What EMS and customs involve, why a Korean card is sometimes declined, and how to have a gift delivered from inside Canada on the right day.",
    fr: "Un enfant aux études à Toronto, un conjoint et des enfants établis à Vancouver, des parents qui ont émigré il y a des années. Ce que supposent EMS et la douane, pourquoi une carte coréenne est parfois refusée et comment faire livrer un cadeau depuis le Canada le bon jour.",
  },
  seoTitle: {
    en: "Send a Gift to Canada from South Korea: Delivery, Cards and Dates",
    fr: "Envoyer un cadeau au Canada depuis la Corée du Sud",
  },
  seoDescription: {
    en: "Send a birthday, Parents' Day or holiday gift to family in Canada from South Korea. EMS and the CAN$60 customs limit, making a Korean card work, the time difference, and same-day delivery in Toronto and North York.",
    fr: "Envoyez un cadeau d'anniversaire ou des Fêtes à un proche au Canada depuis la Corée du Sud. EMS et la limite de douane de 60 $ CA, le paiement par carte coréenne, le décalage horaire et la livraison le jour même à Toronto.",
  },
  body: {
    en: `<p>Many Korean families live with an ocean in the middle. Children go to Toronto or Vancouver for school, sometimes with one parent, while the other stays in Korea to work. Older couples who emigrated decades ago have brothers and sisters in Seoul and Busan. Students leave for a year of English and stay for a degree. In all of these families, somebody regularly wants to send a gift across the Pacific and finds it harder than it should be.</p>

<h2>Posting from Korea</h2>

<p>Korea Post's EMS is quick and reliable, and it is priced by weight, so a box of any size is costly. It makes sense for things from home that cannot be replaced. For an ordinary gift, the Canadian border is the larger problem.</p>

<p>Under the <a href="https://www.cbsa-asfc.gc.ca/import/courier/menu-eng.html">Canada Border Services Agency's rules for gifts</a>, a present from a relative or friend enters free of duty and tax if it is worth CAN$60 or less. Above that, duty and tax are charged on the amount over $60, and the person receiving the parcel is asked to pay. Soju and other alcohol never qualify. Meat products are restricted, and that includes many of the holiday gift sets sold at Chuseok and Seollal, so check before you post one. An order from a Korean online shop that ships abroad is not a gift at all in customs terms. It is a commercial import with lower limits.</p>

<h2>Ordering from inside Canada</h2>

<p>A gift bought from a Canadian business and delivered to a Canadian address never crosses a border. There is no declaration, no duty, and nothing for the recipient to pay.</p>

<p>Velvea is a gift studio in Mississauga, Ontario. Our own drivers deliver across the Greater Toronto Area, which includes North York, Thornhill, Richmond Hill, downtown Toronto and Mississauga, and for those addresses an order placed before noon can arrive the same day. Baskets for Vancouver, Burnaby, Coquitlam, Calgary and other cities go by tracked courier. That takes a few business days and is limited to the baskets marked as shippable, and checkout tells you before you pay if a basket cannot reach the address. The <a href="/shipping">delivery page</a> lists every area with its cost.</p>

<p>The site and the order emails are in English and French. The receipt and the delivery updates go to your email, not to the recipient.</p>

<h2>If your card is declined</h2>

<p>When a Korean card is declined on a foreign site, it is nearly always for one of two reasons.</p>

<p>The first is the card itself. It must carry an international brand, Visa or Mastercard. A domestic-only card will not work on a foreign site. The second is a setting. Many Korean cards have overseas payments blocked by default, or the holder switched them off for safety and forgot. Open your card company's app, allow overseas online payments, and try again.</p>

<p>Prices are in Canadian dollars. Your card company converts the charge to won at its own rate and adds its overseas fee. We add nothing for a card from abroad.</p>

<h2>The time difference</h2>

<p>Korea is 14 hours ahead of Toronto from November to mid-March and 13 hours ahead for the rest of the year. Our same-day cutoff is noon in Toronto. In Korea that is 2:00 am the next day in winter and 1:00 am the next day in summer. An order placed at any time in your day can therefore still be delivered on the same date in Toronto.</p>

<p>The simpler habit is to order ahead. Checkout lets you choose the delivery date, so you can place the order when you think of it and pick the day it should arrive.</p>

<h2>Parents' Day, Chuseok and the Canadian calendar</h2>

<p>The two calendars line up badly, and it helps to know where.</p>

<ul>
<li>Canada has no Parents' Day on 8 May. Mother's Day is the second Sunday of May and Father's Day is the third Sunday of June. If your parents live in Canada, you can keep 8 May, and they will also see everyone around them celebrating on the two Sundays.</li>
<li>Seollal and Chuseok are ordinary working days in Canada. Seollal falls on 6 February in 2027. Time a gift for the evening before or the nearest weekend, when the family is together.</li>
<li>Canadian Thanksgiving is the second Monday of October, often within a few weeks of Chuseok, and it is also a family meal built around the harvest.</li>
<li>The school year starts in September, not March. University exams fall in December and April.</li>
<li>Christmas is the largest family holiday of the year, and most people are at home on the 25th.</li>
</ul>

<h2>The address and the phone number</h2>

<p>A Canadian address runs from small to large, the reverse of a Korean one: the name, the unit and street number, the street, the city, the province, then a postal code that mixes letters and numbers (M2N 5S3, for example). Copy the postal code exactly, because it decides the delivery area.</p>

<p>Give a Canadian phone number that will be answered. If the gift is for older parents who would sooner not take a call in English, use the number of a son, a daughter or a friend from church who lives nearby, and let them know which day to expect it. For a condo, which is where much of North York lives, add the buzzer code or mention the concierge.</p>

<h2>What to send</h2>

<p>For a student, send food that can be shared in exam week: a <a href="/category/gourmet">snack basket</a> or <a href="/category/coffee-tea">coffee and tea</a>. For parents, choose around what they do every day, and look at the <a href="/recipients/family">family collection</a>. For a spouse and children you have not seen in months, the <a href="/occasions/birthday">birthday</a>, <a href="/occasions/anniversary">anniversary</a> and <a href="/occasions/thinking-of-you">thinking-of-you</a> baskets cover the days you most wish you were there. Every basket is alcohol-free, and each product page lists what is inside.</p>

<p>Every gift goes out with a printed message card, and it is the part that gets kept.</p>

<ul>
<li>"Happy birthday, Minji. Dad is sorry to miss it again. I will be there in the summer, and dinner is on me."</li>
<li>"Good luck with finals. Eat well and sleep. We are proud of you."</li>
</ul>

<p>Our guide to <a href="/guides/send-birthday-anniversary-gift-to-canada-from-abroad">birthday and anniversary gifts from abroad</a> goes further into timing, and <a href="/guides/what-to-write-in-a-gift-message">what to write in a gift message</a> has more examples. If anything about the order is uncertain, <a href="/contact">write to us</a> before you pay and a person will answer.</p>`,

    fr: `<p>Bien des familles coréennes vivent avec un océan au milieu. Des enfants partent étudier à Toronto ou à Vancouver, parfois avec un parent, pendant que l'autre reste travailler en Corée. Des couples plus âgés, émigrés il y a des dizaines d'années, ont des frères et des sœurs à Séoul et à Busan. Des étudiants partent pour une année d'anglais et restent pour un diplôme. Dans toutes ces familles, quelqu'un veut régulièrement envoyer un cadeau de l'autre côté du Pacifique et trouve cela plus compliqué que prévu.</p>

<h2>Poster depuis la Corée</h2>

<p>Le service EMS de Korea Post est rapide et fiable, et son tarif dépend du poids : une boîte le moindrement grosse coûte donc cher. Il convient pour ce qui vient de la maison et ne se remplace pas. Pour un cadeau ordinaire, c'est la frontière canadienne qui pose le plus de problèmes.</p>

<p>Selon les <a href="https://www.cbsa-asfc.gc.ca/import/courier/menu-fra.html">règles de l'Agence des services frontaliers du Canada sur les cadeaux</a>, un cadeau d'un proche ou d'un ami entre sans droits ni taxes s'il vaut 60 $ CA ou moins. Au-delà, les droits et les taxes s'appliquent au montant qui dépasse 60 $, et c'est la personne qui reçoit le colis qui doit payer. Le soju et les autres alcools ne sont jamais admissibles. Les produits de viande sont restreints, ce qui touche bon nombre des coffrets vendus pour Chuseok et Seollal : vérifiez avant d'en poster un. Une commande passée dans une boutique en ligne coréenne qui livre à l'étranger n'est pas du tout un cadeau pour la douane. C'est une importation commerciale, avec des limites plus basses.</p>

<h2>Commander depuis l'intérieur du Canada</h2>

<p>Un cadeau acheté d'une entreprise canadienne et livré à une adresse canadienne ne traverse aucune frontière. Il n'y a ni déclaration ni droits, et le destinataire n'a rien à payer.</p>

<p>Velvea est un atelier de cadeaux situé à Mississauga, en Ontario. Nos propres livreurs desservent le Grand Toronto, ce qui comprend North York, Thornhill, Richmond Hill, le centre-ville de Toronto et Mississauga, et pour ces adresses, une commande passée avant midi peut arriver le jour même. Les paniers destinés à Vancouver, à Burnaby, à Coquitlam, à Calgary et aux autres villes voyagent par messager avec suivi. Il faut compter quelques jours ouvrables, seuls les paniers indiqués comme expédiables sont admissibles, et la caisse vous prévient avant le paiement si un panier ne peut pas se rendre à l'adresse. La <a href="/fr/shipping">page de livraison</a> présente chaque secteur et son tarif.</p>

<p>Le site et les courriels de commande sont en français et en anglais. Le reçu et les avis de livraison arrivent à votre adresse courriel, pas à celle du destinataire.</p>

<h2>Si votre carte est refusée</h2>

<p>Quand une carte coréenne est refusée sur un site étranger, c'est presque toujours pour l'une de deux raisons.</p>

<p>La première est la carte elle-même. Elle doit porter une marque internationale, Visa ou Mastercard. Une carte réservée au marché coréen ne fonctionnera pas sur un site étranger. La deuxième est un réglage. Beaucoup de cartes coréennes bloquent par défaut les paiements à l'étranger, ou leur titulaire les a désactivés par prudence et l'a oublié. Ouvrez l'application de l'émetteur de votre carte, autorisez les paiements en ligne à l'étranger et recommencez.</p>

<p>Les prix sont en dollars canadiens. L'émetteur de votre carte convertit le montant en wons à son propre taux et ajoute ses frais d'opération à l'étranger. Nous n'ajoutons rien pour une carte étrangère.</p>

<h2>Le décalage horaire</h2>

<p>La Corée a 14 heures d'avance sur Toronto de novembre à la mi-mars, et 13 heures le reste de l'année. Notre heure limite pour une livraison le jour même est midi à Toronto. En Corée, cela correspond à 2 h le lendemain en hiver et à 1 h le lendemain en été. Une commande passée à n'importe quel moment de votre journée peut donc encore être livrée à la même date à Toronto.</p>

<p>L'habitude la plus simple est de commander d'avance. La caisse vous laisse choisir la date de livraison : vous pouvez commander quand vous y pensez et choisir le jour où le cadeau doit arriver.</p>

<h2>La fête des Parents, Chuseok et le calendrier canadien</h2>

<p>Les deux calendriers s'accordent mal, et il est utile de savoir où.</p>

<ul>
<li>Le Canada n'a pas de fête des Parents le 8 mai. La fête des Mères est le deuxième dimanche de mai et la fête des Pères, le troisième dimanche de juin. Si vos parents vivent au Canada, vous pouvez garder le 8 mai, et ils verront aussi tout le monde autour d'eux célébrer ces deux dimanches.</li>
<li>Seollal et Chuseok sont des jours de travail ordinaires au Canada. En 2027, Seollal tombe le 6 février. Visez la veille au soir ou la fin de semaine la plus proche, quand la famille est réunie.</li>
<li>L'Action de grâce canadienne est le deuxième lundi d'octobre, souvent à quelques semaines de Chuseok, et c'est aussi un repas de famille lié aux récoltes.</li>
<li>L'année scolaire commence en septembre, et non en mars. Les examens universitaires ont lieu en décembre et en avril.</li>
<li>Noël est la plus grande fête de famille de l'année, et la plupart des gens sont à la maison le 25.</li>
</ul>

<h2>L'adresse et le numéro de téléphone</h2>

<p>Une adresse canadienne va du plus petit au plus grand, à l'inverse d'une adresse coréenne : le nom, le numéro d'unité et le numéro civique, la rue, la ville, la province, puis un code postal qui mêle lettres et chiffres (M2N 5S3, par exemple). Recopiez le code postal exactement, car c'est lui qui détermine le secteur de livraison.</p>

<p>Donnez un numéro de téléphone canadien auquel quelqu'un répondra. Si le cadeau est destiné à des parents âgés qui préfèrent ne pas prendre un appel en anglais ou en français, utilisez le numéro d'un fils, d'une fille ou d'un ami de l'église qui habite près, et dites-leur quel jour l'attendre. Pour un condo, et une bonne partie de North York vit en condo, ajoutez le code d'interphone ou mentionnez le concierge.</p>

<h2>Quoi envoyer</h2>

<p>Pour un étudiant, envoyez de quoi partager pendant la semaine d'examens : un <a href="/fr/category/gourmet">panier de collations</a> ou de <a href="/fr/category/coffee-tea">café et thé</a>. Pour des parents, choisissez autour de ce qu'ils font tous les jours, et regardez la <a href="/fr/recipients/family">collection pour la famille</a>. Pour un conjoint et des enfants que vous n'avez pas vus depuis des mois, les paniers d'<a href="/fr/occasions/birthday">anniversaire</a>, d'<a href="/fr/occasions/anniversary">anniversaire de mariage</a> et <a href="/fr/occasions/thinking-of-you">« je pense à toi »</a> couvrent les jours où vous voudriez le plus être là. Tous nos paniers sont sans alcool, et chaque fiche produit en indique le contenu.</p>

<p>Chaque cadeau part avec une carte-message imprimée, et c'est ce que l'on garde.</p>

<ul>
<li>« Bonne fête, Minji. Papa est désolé de la manquer encore. Je serai là cet été, et c'est moi qui invite au restaurant. »</li>
<li>« Bonne chance pour tes examens. Mange bien et dors. Nous sommes fiers de toi. »</li>
</ul>

<p>Notre guide sur les <a href="/fr/guides/send-birthday-anniversary-gift-to-canada-from-abroad">cadeaux d'anniversaire envoyés de l'étranger</a> va plus loin sur le choix du jour, et <a href="/fr/guides/what-to-write-in-a-gift-message">quoi écrire dans un message de cadeau</a> donne d'autres exemples. Si quoi que ce soit vous semble incertain dans la commande, <a href="/fr/contact">écrivez-nous</a> avant de payer et une personne vous répondra.</p>`,
  },
};
