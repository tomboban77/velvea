import type { GuideSeed } from "./types";

/**
 * The occasions that had collections but no guide: engagement (`proposal`),
 * wedding, graduation, new job. Birthdays, anniversaries, babies, housewarming
 * and retirement each have their own page, so this one only links out to them.
 * Targets "special occasion gift hampers", "engagement gift ideas", "wedding
 * gift basket", "graduation gift basket", "new job gift", "congratulations
 * gift basket".
 *
 * Kept true to the rest of the site:
 * - No dollar figures for how much to spend. Wedding amounts vary too much by
 *   community to print one, and the copy says so.
 * - No delivery to a venue is promised. The advice is to send to the home.
 * - Weekday local deliveries arrive in the evening (see same-day-delivery-gta),
 *   which is why the new-job section says home, not office.
 * - No product names and no prices.
 */
export const specialOccasionGifts: GuideSeed = {
  slug: "special-occasion-gift-hampers-engagement-wedding-graduation-new-job",
  category: "OCCASIONS",
  readMinutes: 6,
  featured: false,
  title: {
    en: "Gift hampers for special occasions: engagements, weddings, graduations, new jobs and the days that have no card",
    fr: "Paniers-cadeaux pour les grandes occasions : fiançailles, mariages, diplômes, nouvel emploi et les jours qui n'ont pas de carte",
  },
  excerpt: {
    en: "Some occasions come with rules and some come with none. What to send for an engagement, a wedding you are or are not attending, a graduation and a new job, when each gift should arrive, and what to do for the milestones nobody sells a card for.",
    fr: "Certaines occasions viennent avec des règles, d'autres sans aucune. Quoi envoyer pour des fiançailles, un mariage auquel vous assistez ou non, une remise de diplôme et un nouvel emploi, quand chaque cadeau doit arriver, et quoi faire pour les étapes pour lesquelles personne ne vend de carte.",
  },
  seoTitle: {
    en: "Special Occasion Gift Hampers: Engagement, Wedding, Graduation",
    fr: "Paniers-cadeaux pour fiançailles, mariage, diplôme et nouvel emploi",
  },
  seoDescription: {
    en: "What to send for an engagement, a wedding, a graduation or a new job, and when it should arrive. Special occasion gift hampers made in Mississauga, delivered across the GTA and shipped in Canada.",
    fr: "Quoi envoyer pour des fiançailles, un mariage, une remise de diplôme ou un nouvel emploi, et quand le faire arriver. Paniers-cadeaux faits à Mississauga, livrés dans le Grand Toronto et expédiés au Canada.",
  },
  body: {
    en: `<p>Birthdays are easy in one respect: they come back every year, so you get another try. An engagement, a graduation or a first day at a new job happens once. That is why people search harder for these gifts and worry more about getting them wrong.</p>

<p>The worry is mostly misplaced. For nearly every special occasion, the gift itself matters less than two other things: that it arrives while the news is still fresh, and that the card says something only you could have written. Here is how that works out for the occasions we are asked about most.</p>

<h2>Timing, at a glance</h2>

<table>
<thead>
<tr><th>Occasion</th><th>When it should arrive</th><th>Where to send it</th></tr>
</thead>
<tbody>
<tr><td>Engagement</td><td>Within two weeks of the news</td><td>Their home</td></tr>
<tr><td>Wedding</td><td>The fortnight before, or the weeks after the honeymoon</td><td>Their home, not the venue</td></tr>
<tr><td>Graduation</td><td>The week of the ceremony</td><td>Where they are living that week</td></tr>
<tr><td>New job or promotion</td><td>The weekend before, or the end of the first week</td><td>Their home</td></tr>
<tr><td>A milestone with no name</td><td>The day you hear</td><td>Wherever they are</td></tr>
</tbody>
</table>

<h2>An engagement</h2>

<p>Nobody is obliged to send an engagement gift, and that is why one gets noticed. The couple are about to spend a year being asked about dates, venues and guest lists. A basket that turns up in the first fortnight, before any of that begins, is a gift for the good part.</p>

<p>Keep it modest and make it for two. Chocolate and something sweet to share, or a basket with flowers if you want it to look like a celebration. We do not sell alcohol, so there is no champagne in our gifts, which suits a couple whose families do not drink. The <a href="/occasions/proposal">proposal and engagement collection</a> is built around this, and anything in it with fresh flowers needs two days' notice.</p>

<p>If you are the one proposing and want something waiting at home afterwards, tell us the date and <a href="/custom-basket">send a custom request</a>. Our guide to <a href="/guides/anniversary-surprise-ideas-personalised-gift">planning a surprise</a> was written for anniversaries, and most of it applies here as well.</p>

<h2>A wedding</h2>

<p>If the couple have a registry, use it. If the custom in their community is to give money in an envelope, do that. A basket is not a substitute for either one. It has its place in four situations.</p>

<ul>
<li><strong>You are not attending.</strong> You were invited and cannot go, or you were not invited and still want to mark it. A basket sent to the house with a warm card is exactly right, and it does not need to match what a guest would give.</li>
<li><strong>The shower or the mehndi.</strong> There are often several events before the day, and each one calls for something small. A <a href="/category/spa-wellness">spa basket</a> for the bride the week before is a kindness when she is running on four hours' sleep.</li>
<li><strong>The parents and the hosts.</strong> Whoever paid for and organised the wedding rarely gets a gift. A basket for the bride's or groom's parents the week after, when the house has emptied, is remembered for years.</li>
<li><strong>Coming home.</strong> A basket timed for the day they return from the honeymoon gives them breakfast and coffee before anyone has been to the shops.</li>
</ul>

<p>Whatever you choose, send it to their home. A large basket carried into a reception has to be guarded all evening and then driven somewhere at midnight by a relative in formal shoes. And do not worry if you are late. A wedding gift a month after the day is perfectly polite. The <a href="/occasions/wedding">wedding collection</a> has baskets meant for a couple, not one person.</p>

<h2>A graduation</h2>

<p>University convocations in Ontario come in two seasons, most in June and a smaller round in the autumn, and high schools finish at the end of June. Check which week applies, because a graduate has usually moved out of their student address within days of the ceremony. Send the gift to wherever they will be sleeping that week, which is often their parents' house.</p>

<p>A graduate is about to lose three things at once: a routine, a student budget and roommates. Gifts that help with the next stage do well. Good coffee for the first job, snacks for a first apartment with an empty cupboard, or something to share with the family who paid the tuition. If they are moving to a new city for work, pick a basket that can travel by courier and time it for the week they arrive. See the <a href="/occasions/graduation">graduation baskets</a>, or the wider <a href="/occasions/congratulations">congratulations collection</a>.</p>

<h2>A new job or a promotion</h2>

<p>Send it to their home. In the first week at a new workplace, nobody wants to be the person with a hamper on the desk, and our weekday deliveries in the GTA arrive in the evening, after most offices have closed. The weekend before the start date is a good moment, since that is when the nerves are at their worst. The Friday of the first week is another.</p>

<p><a href="/category/coffee-tea">Coffee and tea</a> is the natural choice, and so is anything they can eat at a desk. For a promotion, something a little more generous makes sense, since the news is already certain. The <a href="/occasions/new-job">new job baskets</a> are chosen with this in mind. If it is a colleague who is leaving your team, a group gift from everyone is the usual way, and our <a href="/guides/retirement-gift-ideas-coworker-boss-parent">retirement guide</a> explains how to collect for one without awkwardness.</p>

<h2>The occasions that have no card</h2>

<p>Some of the biggest days in a person's life are not on any shelf at the card shop. The citizenship ceremony. The permanent residence approval after two years of waiting. The last chemotherapy session. The final mortgage payment. A driving test passed at the fourth attempt. The thesis submitted.</p>

<p>These are the gifts people remember longest, because almost nobody thinks to send one. You do not need a themed basket. Choose from the <a href="/occasions/congratulations">congratulations</a> or <a href="/occasions/just-because">just-because</a> collections and let the card name the occasion. If the day is today, an order placed before noon can be delivered in most of the GTA the same day. The <a href="/guides/same-day-gift-delivery-mississauga-toronto-gta">same-day delivery guide</a> has the details.</p>

<h2>What to write</h2>

<p>On a special occasion, say what the day means, not only "congratulations". One sentence about them, one about what comes next.</p>

<ul>
<li>Engagement: "We knew before you did. So happy for you both, and looking forward to the wedding already."</li>
<li>Wedding, not attending: "We are sorry to miss the day and will be thinking of you at four o'clock. Have a wonderful start to married life."</li>
<li>Graduation: "Four years, two part-time jobs and far too many group projects. You earned every letter after your name."</li>
<li>New job: "They are lucky to have you. Go easy on yourself in week one."</li>
<li>Citizenship: "Welcome home, officially. Canada got a good one."</li>
</ul>

<p>For more, see <a href="/guides/what-to-write-in-a-gift-message">what to write in a gift message</a>.</p>

<h2>The occasions with their own guides</h2>

<p>We have written separately about <a href="/guides/birthday-gift-basket-ideas">birthdays</a>, <a href="/guides/anniversary-gift-ideas-by-year">anniversaries</a>, <a href="/guides/what-to-send-when-a-friend-has-a-baby">new babies</a>, <a href="/guides/housewarming-gift-ideas-how-much-to-spend">housewarmings</a> and <a href="/guides/retirement-gift-ideas-coworker-boss-parent">retirements</a>. If none of our baskets fits what you have in mind, the <a href="/guides/custom-gift-hamper-how-to-order">custom hamper guide</a> explains how to have one made, and <a href="/occasions">every occasion we cover</a> is listed in one place.</p>`,

    fr: `<p>Les anniversaires ont ceci de facile qu'ils reviennent chaque année : on peut se reprendre. Des fiançailles, une remise de diplôme ou un premier jour dans un nouvel emploi n'arrivent qu'une fois. C'est pourquoi on cherche plus longtemps ces cadeaux et qu'on s'inquiète davantage de se tromper.</p>

<p>L'inquiétude est le plus souvent mal placée. Pour presque toutes les grandes occasions, le cadeau lui-même compte moins que deux autres choses : qu'il arrive pendant que la nouvelle est encore fraîche, et que la carte dise quelque chose que vous seul pouviez écrire. Voici ce que cela donne pour les occasions dont on nous parle le plus.</p>

<h2>Le bon moment, en un coup d'œil</h2>

<table>
<thead>
<tr><th>Occasion</th><th>Quand le cadeau doit arriver</th><th>Où l'envoyer</th></tr>
</thead>
<tbody>
<tr><td>Fiançailles</td><td>Dans les deux semaines qui suivent la nouvelle</td><td>À la maison</td></tr>
<tr><td>Mariage</td><td>Les deux semaines avant, ou les semaines après le voyage de noces</td><td>À la maison, pas à la salle</td></tr>
<tr><td>Remise de diplôme</td><td>La semaine de la cérémonie</td><td>Là où la personne loge cette semaine-là</td></tr>
<tr><td>Nouvel emploi ou promotion</td><td>La fin de semaine d'avant, ou la fin de la première semaine</td><td>À la maison</td></tr>
<tr><td>Une étape qui n'a pas de nom</td><td>Le jour où vous l'apprenez</td><td>Là où la personne se trouve</td></tr>
</tbody>
</table>

<h2>Des fiançailles</h2>

<p>Personne n'est tenu d'envoyer un cadeau de fiançailles, et c'est pour cela qu'on le remarque. Le couple va passer un an à répondre à des questions sur la date, la salle et la liste d'invités. Un panier qui arrive dans les deux premières semaines, avant que tout cela commence, est un cadeau pour le beau moment.</p>

<p>Restez modeste et pensez-le pour deux. Du chocolat et quelque chose de sucré à partager, ou un panier avec des fleurs si vous voulez qu'il ait l'air d'une fête. Nous ne vendons pas d'alcool : il n'y a donc pas de champagne dans nos cadeaux, ce qui convient à un couple dont les familles ne boivent pas. La <a href="/fr/occasions/proposal">collection demande en mariage et fiançailles</a> est pensée pour cela, et tout ce qui s'y trouve avec des fleurs fraîches demande un préavis de deux jours.</p>

<p>Si c'est vous qui faites la demande et que vous voulez que quelque chose attende à la maison au retour, donnez-nous la date et <a href="/fr/custom-basket">envoyez une demande sur mesure</a>. Notre guide pour <a href="/fr/guides/anniversary-surprise-ideas-personalised-gift">préparer une surprise</a> a été écrit pour les anniversaires de mariage, et presque tout s'applique ici aussi.</p>

<h2>Un mariage</h2>

<p>Si le couple a une liste de mariage, servez-vous-en. Si la coutume dans sa communauté est d'offrir de l'argent dans une enveloppe, faites cela. Un panier ne remplace ni l'un ni l'autre. Il a sa place dans quatre situations.</p>

<ul>
<li><strong>Vous n'y assistez pas.</strong> Vous êtes invité et ne pouvez pas y aller, ou vous n'êtes pas invité et tenez quand même à souligner l'événement. Un panier envoyé à la maison avec une carte chaleureuse est exactement ce qu'il faut, et il n'a pas à égaler ce qu'un invité donnerait.</li>
<li><strong>Le shower ou le mehndi.</strong> Il y a souvent plusieurs événements avant le grand jour, et chacun appelle un petit quelque chose. Un <a href="/fr/category/spa-wellness">panier spa</a> pour la mariée la semaine d'avant est une gentillesse quand elle dort quatre heures par nuit.</li>
<li><strong>Les parents et les hôtes.</strong> Ceux qui ont payé et organisé le mariage reçoivent rarement un cadeau. Un panier pour les parents de la mariée ou du marié la semaine suivante, quand la maison s'est vidée, reste en mémoire pendant des années.</li>
<li><strong>Le retour à la maison.</strong> Un panier prévu pour le jour du retour du voyage de noces leur offre le déjeuner et le café avant que quiconque soit allé à l'épicerie.</li>
</ul>

<p>Quel que soit votre choix, envoyez-le à la maison. Un gros panier apporté à une réception doit être surveillé toute la soirée, puis transporté à minuit par un proche en souliers vernis. Et ne vous inquiétez pas si vous êtes en retard. Un cadeau de mariage un mois après le jour reste tout à fait poli. La <a href="/fr/occasions/wedding">collection mariage</a> propose des paniers pensés pour un couple, pas pour une seule personne.</p>

<h2>Une remise de diplôme</h2>

<p>En Ontario, les collations des grades universitaires ont lieu en deux saisons, la plupart en juin et une plus petite série à l'automne, et les écoles secondaires terminent à la fin de juin. Vérifiez de quelle semaine il s'agit, car un diplômé a généralement quitté son adresse d'étudiant quelques jours après la cérémonie. Envoyez le cadeau là où il dormira cette semaine-là, souvent chez ses parents.</p>

<p>Un diplômé s'apprête à perdre trois choses d'un coup : une routine, un budget d'étudiant et des colocataires. Les cadeaux qui aident pour la suite sont les bienvenus. Du bon café pour le premier emploi, des collations pour un premier appartement aux armoires vides, ou quelque chose à partager avec la famille qui a payé les droits de scolarité. S'il déménage dans une autre ville pour le travail, choisissez un panier qui peut voyager par messager et faites-le arriver la semaine de son installation. Voyez les <a href="/fr/occasions/graduation">paniers de remise de diplôme</a>, ou la <a href="/fr/occasions/congratulations">collection félicitations</a>, plus large.</p>

<h2>Un nouvel emploi ou une promotion</h2>

<p>Envoyez-le à la maison. La première semaine dans un nouveau milieu de travail, personne ne veut être celui qui a un panier sur son bureau, et nos livraisons en semaine dans le Grand Toronto arrivent en soirée, quand la plupart des bureaux sont fermés. La fin de semaine qui précède le premier jour est un bon moment, puisque c'est là que la nervosité est à son comble. Le vendredi de la première semaine en est un autre.</p>

<p>Le <a href="/fr/category/coffee-tea">café et le thé</a> sont le choix naturel, comme tout ce qui se mange à un bureau. Pour une promotion, on peut être un peu plus généreux, puisque la nouvelle est déjà confirmée. Les <a href="/fr/occasions/new-job">paniers nouvel emploi</a> sont choisis dans cet esprit. S'il s'agit d'un collègue qui quitte votre équipe, un cadeau collectif est la façon habituelle de faire, et notre <a href="/fr/guides/retirement-gift-ideas-coworker-boss-parent">guide des cadeaux de retraite</a> explique comment organiser une collecte sans malaise.</p>

<h2>Les occasions qui n'ont pas de carte</h2>

<p>Certains des plus grands jours d'une vie ne se trouvent sur aucun présentoir de cartes. La cérémonie de citoyenneté. La résidence permanente accordée après deux ans d'attente. La dernière séance de chimiothérapie. Le dernier versement hypothécaire. Un examen de conduite réussi au quatrième essai. La thèse déposée.</p>

<p>Ce sont les cadeaux dont on se souvient le plus longtemps, parce que presque personne ne pense à en envoyer. Vous n'avez pas besoin d'un panier à thème. Choisissez dans les collections <a href="/fr/occasions/congratulations">félicitations</a> ou <a href="/fr/occasions/just-because">sans raison particulière</a> et laissez la carte nommer l'occasion. Si le grand jour est aujourd'hui, une commande passée avant midi peut être livrée le jour même dans la plus grande partie du Grand Toronto. Le <a href="/fr/guides/same-day-gift-delivery-mississauga-toronto-gta">guide de la livraison le jour même</a> donne les détails.</p>

<h2>Quoi écrire</h2>

<p>Pour une grande occasion, dites ce que le jour représente, pas seulement « félicitations ». Une phrase sur la personne, une sur ce qui s'en vient.</p>

<ul>
<li>Fiançailles : « Nous le savions avant vous. Nous sommes si heureux pour vous deux, et nous avons déjà hâte au mariage. »</li>
<li>Mariage, sans y assister : « Nous regrettons de manquer ce jour et nous penserons à vous à seize heures. Bon début de vie à deux. »</li>
<li>Diplôme : « Quatre ans, deux emplois à temps partiel et beaucoup trop de travaux d'équipe. Tu as mérité chaque lettre après ton nom. »</li>
<li>Nouvel emploi : « Ils ont de la chance de t'avoir. Vas-y doucement la première semaine. »</li>
<li>Citoyenneté : « Bienvenue chez toi, officiellement. Le Canada a fait une bonne affaire. »</li>
</ul>

<p>Pour d'autres idées, voyez <a href="/fr/guides/what-to-write-in-a-gift-message">quoi écrire dans un message de cadeau</a>.</p>

<h2>Les occasions qui ont leur propre guide</h2>

<p>Nous avons écrit séparément sur les <a href="/fr/guides/birthday-gift-basket-ideas">anniversaires</a>, les <a href="/fr/guides/anniversary-gift-ideas-by-year">anniversaires de mariage</a>, les <a href="/fr/guides/what-to-send-when-a-friend-has-a-baby">naissances</a>, les <a href="/fr/guides/housewarming-gift-ideas-how-much-to-spend">pendaisons de crémaillère</a> et les <a href="/fr/guides/retirement-gift-ideas-coworker-boss-parent">départs à la retraite</a>. Si aucun de nos paniers ne correspond à ce que vous avez en tête, le <a href="/fr/guides/custom-gift-hamper-how-to-order">guide du panier sur mesure</a> explique comment en faire préparer un, et <a href="/fr/occasions">toutes les occasions que nous couvrons</a> sont réunies au même endroit.</p>`,
  },
};
