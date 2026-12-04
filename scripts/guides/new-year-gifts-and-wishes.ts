import type { GuideSeed } from "./types";

/**
 * New Year gets three paragraphs in `holiday-season-gifts.ts` and nothing
 * else. This is the full page for the week after Christmas: "what to bring
 * to a New Year's Eve party", "New Year's Eve host gift", "non-alcoholic
 * host gift", "New Year gift ideas", "Dry January gift", and "Happy New Year
 * wishes / messages 2027". The late-Christmas-gift argument already lives in
 * the deadlines guide, so here it is one linked sentence.
 *
 * Dated for the 2026-27 season: New Year's Eve is Thursday 31 December 2026
 * and New Year's Day Friday 1 January 2027. Rewrite those lines and the
 * "2027" in the wishes each autumn, in both locales, then re-seed with
 * `--write --force`.
 *
 * Traditions named (general knowledge): Hogmanay first-footing, twelve
 * grapes at midnight in Spain and Latin America, lentils in Italy, round
 * fruit in the Philippines, vasilopita in Greece, toshikoshi soba in Japan,
 * and the jour de l'An as the big family day in French Canada.
 *
 * Deliberately not stated: which days between 26 December and 2 January we
 * deliver. Checkout only offers open days and the copy says exactly that.
 * No product names and no prices.
 */
export const newYearGiftsAndWishes: GuideSeed = {
  slug: "new-years-eve-gifts-what-to-bring-new-year-wishes",
  category: "SEASONAL",
  readMinutes: 7,
  featured: false,
  title: {
    en: "New Year's Eve and New Year's Day: what to bring, what to send and what to write for 2027",
    fr: "Veille et jour de l'An : quoi apporter, quoi envoyer et quoi écrire pour 2027",
  },
  excerpt: {
    en: "Everyone arrives at a New Year's Eve party with a bottle. Here is what to bring that the host will be glad of, gifts for the people who do not drink, who deserves a New Year gift of their own, and Happy New Year wishes you can copy for 2027.",
    fr: "Tout le monde arrive au party du 31 avec une bouteille. Voici quoi apporter pour faire plaisir à vos hôtes, des idées pour ceux qui ne boivent pas, les personnes qui méritent un cadeau du jour de l'An, et des vœux de bonne année à copier pour 2027.",
  },
  seoTitle: {
    en: "New Year's Eve Host Gifts, New Year Gift Ideas and Wishes for 2027",
    fr: "Jour de l'An : cadeaux d'hôte, idées et vœux de bonne année 2027",
  },
  seoDescription: {
    en: "What to bring to a New Year's Eve party, non-alcoholic host gifts, New Year gift ideas for family and clients, Dry January gifts, and Happy New Year messages for 2027 to copy into a card.",
    fr: "Quoi apporter à un party de la veille du jour de l'An, des cadeaux d'hôte sans alcool, des idées de cadeaux du Nouvel An pour la famille et les clients, et des vœux de bonne année 2027 à copier dans une carte.",
  },
  body: {
    en: `<p>Christmas gets weeks of planning. New Year's Eve gets a text on the 29th that says "come to ours, bring whatever". This year the 31st falls on a Thursday and New Year's Day on a Friday, which gives most people a long weekend and a full calendar of parties, open houses and visits. Almost nobody has thought about what to arrive with.</p>

<h2>What to bring to a New Year's Eve party</h2>

<p>A New Year's Eve party is not a Christmas dinner. It starts late, people stand up, and the food is eaten with fingers over five hours. A good gift fits that kind of evening.</p>

<p>Bring something that can be opened at eleven and passed around without plates: <a href="/category/chocolate">chocolate</a>, nuts, good biscuits, something sweet for the countdown. Or bring something for the next morning, which is the gift hosts remember. Whoever threw the party wakes on 1 January to a wrecked kitchen and a house full of overnight guests, and a basket of <a href="/category/coffee-tea">coffee, tea</a> and things to eat with them is worth more at that hour than anything opened the night before.</p>

<p>The usual rule for host gifts applies here as well: nothing that needs a vase, an oven or the host's attention while the door is still ringing. Our guide on <a href="/guides/christmas-host-gifts-what-to-bring-to-christmas-dinner">what to bring to Christmas dinner</a> goes through the reasoning, and all of it holds a week later.</p>

<h2>The gift that is not another bottle</h2>

<p>By ten o'clock on the 31st, the average host has more sparkling wine than they can chill. A bottle is the one thing they did not need from you.</p>

<p>There is a better reason to bring something else. At any party, a fair number of the guests are not drinking: the ones driving home, the ones who are pregnant and have not said so yet, the ones who stopped for their own reasons, and the ones starting Dry January in two hours. A gift that everyone in the room can share is the more generous one. Every basket we make is alcohol-free, so you do not have to check.</p>

<h2>New Year's Day, and the customs you may walk into</h2>

<p>In a great many households the real occasion is the first of January, not the night before, and a lot of the customs involve arriving with food. Around the Toronto area you can meet most of them on one street.</p>

<ul>
<li>In Scottish families, the first person through the door after midnight is the first-footer, and tradition has them bring shortbread or something else to eat.</li>
<li>In Spanish and Latin American homes, twelve grapes are eaten at midnight, one for each stroke of the clock.</li>
<li>Italian tables have lentils for a prosperous year.</li>
<li>Filipino families set out round fruit, often twelve kinds, for luck.</li>
<li>Greek households cut the vasilopita, a cake with a coin baked into it.</li>
<li>In French Canada, the jour de l'An has long been the big family gathering, larger than Christmas Day in many homes.</li>
</ul>

<p>Most of these come down to the same idea: start the year with something sweet, and share it. If you are invited to a table whose customs you do not know, a basket of <a href="/category/gourmet">sweets and snacks</a> for the household is right nearly everywhere, and it is fine to ask your host what the day involves. People like explaining.</p>

<h2>Who should get a New Year gift of their own</h2>

<p>A New Year gift is not a late Christmas gift with a different card, although it can do that job, as our <a href="/guides/last-minute-christmas-gifts-gta-delivery-deadlines">Christmas deadlines guide</a> explains. Some people are better served by a gift in January than one in December.</p>

<h3>Whoever hosted you over the holidays</h3>

<p>If you stayed three nights at your sister's or ate two dinners at your in-laws', a <a href="/occasions/thank-you">thank-you basket</a> that arrives in the first week of January says you noticed the work. It also arrives when the house is quiet and the leftovers are gone.</p>

<h3>People with a birthday in the first days of January</h3>

<p>They have spent their whole lives being handed one present "for both". Send a <a href="/occasions/birthday">birthday gift</a> that is plainly a birthday gift, with no holly on it, and write the card about them and not about the season.</p>

<h3>Clients and business contacts</h3>

<p>December gifts to an office compete with twenty others and often arrive after everyone has left. A gift in the first working week of January has the desk to itself, and a card that looks ahead to the year reads as intent, not habit. The <a href="/guides/christmas-gifts-for-clients-employees-coworkers">guide to gifts at work</a> covers the etiquette.</p>

<h3>Anyone starting something</h3>

<p>January is when people begin a new job, move to a new city or go back to school. The <a href="/occasions/new-job">new job</a> and <a href="/occasions/congratulations">congratulations</a> baskets are made for that.</p>

<h2>Gifts for a fresh start, and for Dry January</h2>

<p>After a month of rich food and late nights, most people want January to be calmer. Gifts that suit the mood are quiet ones: tea in place of the evening drink, something for a long bath from the <a href="/category/spa-wellness">spa and wellness baskets</a>, a candle, good coffee for the earlier mornings.</p>

<p>One caution. Give comfort, not a programme. A gift that hints at what someone ought to fix about themselves in the new year, however kindly meant, is a resolution you have made on their behalf.</p>

<h2>Getting it there between Christmas and New Year</h2>

<p>For addresses in Mississauga, Toronto and most of the Greater Toronto Area, an order placed before noon can be delivered the same day on the days we are delivering. Checkout shows only those days, so if a date in the last week of December does not appear, it is closed or already full. Choose the next one, or pick a day in the first week of January. The <a href="/guides/same-day-gift-delivery-mississauga-toronto-gta">same-day delivery guide</a> has the detail by city, and anything going by courier to the rest of Canada needs a few business days.</p>

<p>If the gift is for a party, send it to your own address a day or two ahead and carry it in. Hosts are not at the door for deliveries on the afternoon of the 31st.</p>

<h2>Happy New Year wishes for 2027</h2>

<p>A New Year card is easier to write than a Christmas card, because it looks forward. Say one thing about the year behind and one about the year ahead.</p>

<h3>Family</h3>

<ul>
<li>"Happy New Year to all of you. May 2027 bring good health, good news and a few more Sunday dinners together."</li>
<li>"Happy New Year, Mum and Dad. This is the year we finally take that trip. I am holding you to it."</li>
<li>"A new year, and the same wish as always: that you are well, and that we see more of you."</li>
</ul>

<h3>Friends</h3>

<ul>
<li>"Happy New Year. Thank you for getting me through the last one. The first round of 2027 is mine."</li>
<li>"Here is to a year with more evenings like the good ones and fewer group chats about scheduling."</li>
<li>"Happy 2027. Same resolutions as last year, since they are still in mint condition."</li>
</ul>

<h3>After a hard year</h3>

<ul>
<li>"I know 2026 asked a lot of you. I hope the new year is kinder, and I will be around for all of it."</li>
<li>"No big wishes this year. Only steadier days, and people nearby. Count me among them."</li>
</ul>

<h3>Hosts</h3>

<ul>
<li>"Thank you for having us. For the morning after, with our love."</li>
<li>"Happy New Year, and thank you for the best table of the holidays."</li>
</ul>

<h3>Coworkers and clients</h3>

<ul>
<li>"Happy New Year. Thank you for your trust in 2026. We look forward to working with you again this year."</li>
<li>"Wishing you and your team a healthy and successful 2027."</li>
<li>"Happy New Year. Here is to fewer meetings and better coffee."</li>
</ul>

<p>For Christmas itself, see <a href="/guides/what-to-write-in-a-christmas-card-messages-wishes">what to write in a Christmas card</a>. And if the celebration you are sending for comes later, such as Orthodox Christmas on 7 January or Lunar New Year in February, our <a href="/guides/holiday-gift-hampers-hanukkah-new-year-orthodox-christmas">guide to the wider holiday season</a> has the dates. The <a href="/occasions/holiday">holiday collection</a> is the place to start looking.</p>`,

    fr: `<p>Noël se prépare pendant des semaines. La veille du jour de l'An, elle, s'organise par un texto reçu le 29 : « venez chez nous, apportez ce que vous voulez ». Cette année, le 31 tombe un jeudi et le jour de l'An un vendredi, ce qui donne à la plupart des gens une longue fin de semaine et un calendrier rempli de partys, de portes ouvertes et de visites. Presque personne n'a réfléchi à ce qu'il apportera.</p>

<h2>Quoi apporter à un party du 31</h2>

<p>Un party de la veille du jour de l'An n'est pas un souper de Noël. Il commence tard, on reste debout, et on mange avec les doigts pendant cinq heures. Un bon cadeau s'accorde avec ce genre de soirée.</p>

<p>Apportez quelque chose qui s'ouvre à onze heures et qui circule sans assiettes : du <a href="/fr/category/chocolate">chocolat</a>, des noix, de bons biscuits, une douceur pour le décompte. Ou apportez quelque chose pour le lendemain matin, et c'est le cadeau dont les hôtes se souviennent. La personne qui a reçu se réveille le 1er janvier dans une cuisine dévastée, avec une maison pleine d'invités restés à coucher. Un panier de <a href="/fr/category/coffee-tea">café, de thé</a> et de quoi les accompagner vaut plus, à cette heure-là, que tout ce qu'on a ouvert la veille.</p>

<p>La règle habituelle des cadeaux d'hôte s'applique ici aussi : rien qui demande un vase, un four ou l'attention de l'hôte pendant que la sonnette retentit encore. Notre guide sur <a href="/fr/guides/christmas-host-gifts-what-to-bring-to-christmas-dinner">quoi apporter au souper de Noël</a> en explique les raisons, et tout cela vaut encore une semaine plus tard.</p>

<h2>Le cadeau qui n'est pas une bouteille de plus</h2>

<p>Le 31 à dix heures du soir, l'hôte moyen a plus de mousseux qu'il ne peut en refroidir. Une bouteille est la seule chose dont il n'avait pas besoin.</p>

<p>Il y a une meilleure raison d'apporter autre chose. Dans n'importe quel party, bon nombre d'invités ne boivent pas : ceux qui conduisent, celle qui est enceinte et ne l'a pas encore annoncé, ceux qui ont arrêté pour des raisons qui leur appartiennent, et ceux qui commencent leur mois de janvier sans alcool dans deux heures. Un cadeau que tout le monde dans la pièce peut partager est le plus généreux. Tous nos paniers sont sans alcool : vous n'avez pas à vérifier.</p>

<h2>Le jour de l'An, et les coutumes que vous pourriez croiser</h2>

<p>Au Québec et dans bien des familles francophones, le jour de l'An a longtemps été la grande réunion de famille de l'année, plus importante que le jour de Noël, avec la bénédiction paternelle et une table qui ne se vide pas. Ailleurs aussi, la vraie fête est souvent le 1er janvier et non la veille, et bien des coutumes veulent qu'on arrive avec quelque chose à manger. Dans la région de Toronto, on peut les croiser presque toutes dans la même rue.</p>

<ul>
<li>Dans les familles écossaises, la première personne qui franchit la porte après minuit apporte, selon la tradition, des sablés ou autre chose à manger.</li>
<li>Dans les foyers espagnols et latino-américains, on mange douze raisins à minuit, un par coup d'horloge.</li>
<li>Les tables italiennes servent des lentilles pour une année prospère.</li>
<li>Les familles philippines disposent des fruits ronds, souvent de douze sortes, pour la chance.</li>
<li>Les foyers grecs coupent la vassilopita, un gâteau où l'on a caché une pièce.</li>
</ul>

<p>La plupart de ces coutumes reviennent à la même idée : commencer l'année par quelque chose de sucré, et le partager. Si vous êtes invité à une table dont vous ne connaissez pas les usages, un panier de <a href="/fr/category/gourmet">douceurs et de collations</a> pour la maisonnée convient presque partout, et vous pouvez très bien demander à vos hôtes comment se passe la journée. Les gens aiment l'expliquer.</p>

<h2>Qui mérite un cadeau du jour de l'An</h2>

<p>Un cadeau du Nouvel An n'est pas un cadeau de Noël en retard avec une autre carte, même s'il peut jouer ce rôle, comme l'explique notre <a href="/fr/guides/last-minute-christmas-gifts-gta-delivery-deadlines">guide des dates limites de Noël</a>. Certaines personnes sont mieux servies par un cadeau en janvier qu'en décembre.</p>

<h3>Ceux qui vous ont reçu pendant les Fêtes</h3>

<p>Si vous avez dormi trois nuits chez votre sœur ou mangé deux soupers chez vos beaux-parents, un <a href="/fr/occasions/thank-you">panier de remerciement</a> livré dans la première semaine de janvier montre que vous avez vu le travail. Il arrive aussi quand la maison est redevenue calme et que les restes sont finis.</p>

<h3>Les personnes nées dans les premiers jours de janvier</h3>

<p>Elles ont passé leur vie à recevoir un seul cadeau « pour les deux ». Envoyez un <a href="/fr/occasions/birthday">cadeau d'anniversaire</a> qui en est clairement un, sans houx, et écrivez une carte qui parle d'elles et non de la saison.</p>

<h3>Les clients et les relations d'affaires</h3>

<p>En décembre, un cadeau envoyé à un bureau en côtoie vingt autres et arrive souvent après le départ de tout le monde. Dans la première semaine de travail de janvier, il a le bureau à lui seul, et une carte tournée vers l'année qui vient montre une intention, pas une habitude. Le <a href="/fr/guides/christmas-gifts-for-clients-employees-coworkers">guide des cadeaux au travail</a> traite des usages.</p>

<h3>Quiconque commence quelque chose</h3>

<p>Janvier est le mois où l'on entre dans un nouvel emploi, où l'on déménage dans une autre ville, où l'on retourne aux études. Les paniers <a href="/fr/occasions/new-job">nouvel emploi</a> et <a href="/fr/occasions/congratulations">félicitations</a> sont faits pour cela.</p>

<h2>Des cadeaux pour un nouveau départ, et pour un janvier sans alcool</h2>

<p>Après un mois de repas copieux et de nuits courtes, la plupart des gens veulent un mois de janvier plus calme. Les cadeaux qui conviennent sont tranquilles : du thé à la place du verre du soir, de quoi prendre un long bain parmi les <a href="/fr/category/spa-wellness">paniers spa et bien-être</a>, une bougie, du bon café pour les matins qui commencent plus tôt.</p>

<p>Une mise en garde. Offrez du réconfort, pas un programme. Un cadeau qui laisse entendre ce que la personne devrait corriger chez elle cette année, même avec les meilleures intentions, est une résolution que vous avez prise à sa place.</p>

<h2>Le faire arriver entre Noël et le jour de l'An</h2>

<p>Pour les adresses de Mississauga, de Toronto et de la plus grande partie du Grand Toronto, une commande passée avant midi peut être livrée le jour même, les jours où nous livrons. La caisse n'affiche que ces jours-là : si une date de la dernière semaine de décembre n'apparaît pas, c'est qu'elle est fermée ou déjà complète. Choisissez la suivante, ou un jour de la première semaine de janvier. Le <a href="/fr/guides/same-day-gift-delivery-mississauga-toronto-gta">guide de la livraison le jour même</a> donne le détail par ville, et tout ce qui part par messager vers le reste du Canada demande quelques jours ouvrables.</p>

<p>Si le cadeau est destiné à un party, faites-le livrer chez vous un jour ou deux avant et apportez-le vous-même. Les hôtes ne sont pas à la porte pour recevoir des livraisons l'après-midi du 31.</p>

<h2>Des vœux de bonne année pour 2027</h2>

<p>Une carte du Nouvel An s'écrit plus facilement qu'une carte de Noël, parce qu'elle regarde en avant. Dites une chose sur l'année qui finit et une autre sur celle qui commence.</p>

<h3>La famille</h3>

<ul>
<li>« Bonne année à vous tous. Que 2027 vous apporte la santé, de bonnes nouvelles et quelques soupers du dimanche de plus ensemble. »</li>
<li>« Bonne année, maman et papa. C'est cette année qu'on fait enfin ce voyage. Je ne vous lâcherai pas. »</li>
<li>« Bonne et heureuse année. Santé, bonheur et prospérité, et le paradis à la fin de vos jours. »</li>
</ul>

<h3>Les amis</h3>

<ul>
<li>« Bonne année. Merci de m'avoir aidé à traverser la dernière. La première tournée de 2027 est pour moi. »</li>
<li>« À une année avec plus de soirées comme les bonnes, et moins de messages pour trouver une date. »</li>
<li>« Bonne année 2027. Mêmes résolutions que l'an dernier, elles sont encore comme neuves. »</li>
</ul>

<h3>Après une année difficile</h3>

<ul>
<li>« Je sais que 2026 t'en a demandé beaucoup. J'espère que la nouvelle année sera plus douce, et je serai là du début à la fin. »</li>
<li>« Pas de grands vœux cette année. Seulement des jours plus calmes, et du monde autour de toi. Compte-moi dans le lot. »</li>
</ul>

<h3>Les hôtes</h3>

<ul>
<li>« Merci de nous avoir reçus. Pour le lendemain matin, avec toute notre affection. »</li>
<li>« Bonne année, et merci pour la plus belle table des Fêtes. »</li>
</ul>

<h3>Les collègues et les clients</h3>

<ul>
<li>« Bonne année. Merci de votre confiance en 2026. Nous avons hâte de travailler de nouveau avec vous cette année. »</li>
<li>« Nous vous souhaitons, à vous et à votre équipe, une année 2027 en santé et pleine de succès. »</li>
<li>« Bonne année. À moins de réunions et à du meilleur café. »</li>
</ul>

<p>Pour Noël même, voyez <a href="/fr/guides/what-to-write-in-a-christmas-card-messages-wishes">quoi écrire dans une carte de Noël</a>. Et si la fête pour laquelle vous envoyez un cadeau vient plus tard, le Noël orthodoxe du 7 janvier ou le Nouvel An lunaire en février, notre <a href="/fr/guides/holiday-gift-hampers-hanukkah-new-year-orthodox-christmas">guide de la saison des Fêtes</a> en donne les dates. La <a href="/fr/occasions/holiday">collection des Fêtes</a> est un bon point de départ.</p>`,
  },
};
