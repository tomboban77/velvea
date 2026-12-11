import type { GuideSeed } from "./types";

/**
 * The recipient page for New Year. `new-year-gifts-and-wishes.ts` owns the
 * party (what to bring on the 31st, host gifts, card wishes) and
 * `new-year-corporate-gifts.ts` owns work. Nothing answered the broad
 * searches: "new year gift ideas", "new year gifts for him / her / parents /
 * wife / husband / friends", "new year gift basket", "lucky new year gifts",
 * "do you give gifts on New Year's". This one does, and links out for the
 * party and the card instead of repeating them.
 *
 * Dated for the 2026-27 season: New Year's Day is Friday 1 January 2027 and
 * Lunar New Year Saturday 6 February 2027. Rewrite those lines and every
 * "2027" each autumn, in both locales, then re-seed with `--write --force`.
 *
 * Customs named (general knowledge): étrennes in France and French Canada,
 * New Year as the gift day in Russia and much of eastern Europe, St Basil's
 * Day in Greece, oseibo and otoshidama in Japan, red envelopes and the
 * clock / sets-of-four taboos at Lunar New Year, wishes until 31 January in
 * France.
 *
 * Delivery lines follow the owner's rules (noon same-day in most of the GTA,
 * 7 pm for next day, flowers two days, courier in business days). Which days
 * we deliver between Christmas and New Year is deliberately not stated:
 * checkout only offers open days. Alcohol wording is "no wine, beer or
 * spirits", never "alcohol-free", because of the liqueur chocolates.
 * No product names and no prices.
 */
export const newYearGiftIdeas: GuideSeed = {
  slug: "new-year-gift-ideas-for-family-friends-him-her",
  category: "SEASONAL",
  readMinutes: 9,
  featured: false,
  title: {
    en: "New Year gift ideas for 2027: what to give parents, partners, friends and family",
    fr: "Idées de cadeaux du Nouvel An 2027 : quoi offrir aux parents, à votre moitié, aux amis et à la famille",
  },
  excerpt: {
    en: "Do people give gifts at New Year? More than you would think. Here is what makes a good one, ideas for parents, partners, friends, him and her, which gifts are said to bring luck, how much to spend and how late in January you can still send one.",
    fr: "Offre-t-on des cadeaux au Nouvel An? Plus souvent qu'on le croit. Voici ce qui fait un bon cadeau du jour de l'An, des idées pour les parents, votre moitié, les amis, pour lui et pour elle, les cadeaux qui portent chance, combien dépenser et jusqu'à quand en janvier on peut encore l'envoyer.",
  },
  seoTitle: {
    en: "New Year Gift Ideas 2027: for Him, Her, Parents and Friends",
    fr: "Idées de cadeaux du Nouvel An 2027 : lui, elle, parents, amis",
  },
  seoDescription: {
    en: "New Year gift ideas for 2027: what to give parents, a wife or husband, friends, couples and family, gifts that bring good luck, how much to spend, and how late in January you can send one. Delivery across the GTA.",
    fr: "Idées de cadeaux du Nouvel An 2027 : quoi offrir aux parents, à sa conjointe ou son conjoint, aux amis, aux couples et à la famille, les cadeaux porte-bonheur, le budget et jusqu'à quand envoyer en janvier. Livraison dans le Grand Toronto.",
  },
  body: {
    en: `<p>A Christmas gift has a deadline and a wish list. A New Year gift has neither, which is why people stall on it. Nobody tells you whether one is expected, what it should be or how late is too late. This guide answers those questions in order, then goes through the people you are most likely to be buying for.</p>

<h2>Do people give gifts at New Year?</h2>

<p>Yes, and in a good part of the world it is the older habit. In France, New Year gifts have their own name, les étrennes, and in French Canada children once received their presents on New Year's Day, not at Christmas. In Russia and across much of eastern Europe, the tree and the presents belong to New Year's Eve. Greek families exchange gifts on 1 January, the feast of St Basil. In Japan there are year-end gifts for the people you owe thanks to, and envelopes of money for the children on New Year's Day.</p>

<p>In the Toronto area all of these households live on the same streets, so there is no single rule. In practice it comes down to three cases. If you are visiting someone's home on the 31st or the 1st, bring something. If you did not see a person at Christmas, New Year is your second chance and nobody will count it as late. And if someone has had a year you want to mark, good or bad, a gift at the turn of it says so better than one in the pile under the tree.</p>

<h2>What makes a good New Year gift</h2>

<p>It is smaller than a Christmas gift, and it looks forward. The best ones share a few qualities.</p>

<ul>
<li>They can be used up in January. After a month of receiving objects, most people would like something to eat, drink or use, not something to find a shelf for.</li>
<li>They have no Christmas on them. Holly, reindeer and red ribbon make a gift look like one that missed its date. Gold, white, green or plain kraft looks like a new year.</li>
<li>They can be shared. New Year visits tend to involve a full house, and a gift for the table goes further than a gift for one person.</li>
<li>They come with a card about the year ahead. That is the part people keep.</li>
</ul>

<p>A <a href="/baskets">gift basket</a> suits the occasion for those reasons: it is opened the day it arrives and gone by the middle of the month. If you want help matching one to a person, start with <a href="/guides/how-to-choose-a-gift-basket">how to choose a gift basket</a>.</p>

<h2>New Year gift ideas, person by person</h2>

<h3>Parents and grandparents</h3>

<p>They will tell you they need nothing, and they mean it. What they do use is anything that goes with a visit: good tea or coffee, biscuits, preserves, a box of chocolate to put out when people call in during the first week of the year. A basket from the <a href="/category/coffee-tea">coffee and tea</a> or <a href="/category/gourmet">gourmet</a> shelves does that job. If you live in another city or another country, have it delivered on the 31st or the 2nd with a card in your own words, then phone at midnight. The <a href="/recipients/family">gifts for family</a> are sized for a household, not one person.</p>

<h3>Your wife, husband or partner</h3>

<p>You have just exchanged Christmas presents, so this one should be small and aimed at the two of you. January is long and dark in Ontario, and the kindest gift is an evening: something good to eat together, a candle, an agreement that neither of you will cook. If your anniversary falls near the new year, keep the two separate and give the anniversary its own day. The <a href="/recipients/couples">baskets for couples</a> are a place to look, and the <a href="/occasions/anniversary">anniversary collection</a> is there if the date is close.</p>

<h3>For her</h3>

<p>Whoever ran Christmas in your family is tired by the 27th. She planned it, shopped for it, cooked it and cleaned up after it. A basket from the <a href="/category/spa-wellness">spa and wellness</a> range, delivered in the first days of January when the house has emptied, is the gift that gives her time back. Our <a href="/guides/spa-gift-hamper-guide-what-to-send">spa hamper guide</a> explains how to choose a scent for someone else, which is the only hard part. More ideas are in <a href="/recipients/for-her">gifts for her</a>.</p>

<h3>For him</h3>

<p>Men are bought socks and gadgets in December and very little they would have chosen. Food is the safe ground: savoury snacks, good coffee, dark chocolate, something to put on the table when a game is on over the long weekend. Look through <a href="/recipients/for-him">gifts for him</a>. Keep it to things he will finish, because the garage is already full.</p>

<h3>Friends</h3>

<p>Friends are often the people Christmas squeezes out. You meant to get together in December and did not. A New Year gift fixes that without an apology. Send something modest from the <a href="/recipients/a-friend">gifts for a friend</a> with a card that names a date: "Dinner on the 16th, I am booking it." The plan is the gift, and the basket is what makes it arrive at the door.</p>

<h3>Someone who had a hard year</h3>

<p>For anyone who lost a person, a job or their health in 2026, the cheerful messages of late December are hard to sit through. A quiet gift in the first week of January, with a card that does not pretend, is one of the kindest things you can send all year. Keep it simple: tea, something warm, something sweet. The <a href="/occasions/thinking-of-you">thinking of you</a> baskets were put together for this.</p>

<h3>The household you are visiting</h3>

<p>If you are going to a New Year's Eve party or a New Year's Day lunch, that is a host gift, and it has its own rules. They are in our guide to <a href="/guides/new-years-eve-gifts-what-to-bring-new-year-wishes">what to bring on New Year's Eve and New Year's Day</a>.</p>

<h2>Gifts that are said to bring luck</h2>

<p>Nearly every New Year custom is about starting well, and most of them agree on what that looks like.</p>

<p>Sweet things come first, for a sweet year: chocolate, honey, dried fruit, biscuits. Round things stand for coins and for a year that comes full circle, which is why oranges, clementines and round cakes turn up on so many tables. Gold is the colour of the season from Manila to Montréal. And a full basket carries the oldest wish there is, that the house will not go short. A gift of <a href="/category/chocolate">chocolate</a> and sweets is welcome under almost every tradition.</p>

<p>A few things are worth knowing before you choose for a family whose customs are not yours. In Chinese tradition, clocks and sharp objects such as knives and scissors are not given, and sets of four are avoided because the word for four sounds like the word for death. In several cultures an empty container is poor luck, so a jar, a tin or a wallet is given with something in it. None of this is a test, and nobody expects a guest to know all of it. Food and tea are right everywhere.</p>

<h2>How much to spend</h2>

<p>Less than you spent at Christmas, and nobody will think less of you. A New Year gift is a gesture, and its weight is in the timing and the card. As a rough guide:</p>

<table>
<thead>
<tr><th>Who</th><th>Size of gift</th><th>Best day to deliver</th></tr>
</thead>
<tbody>
<tr><td>Hosts on the 31st or the 1st</td><td>Small, to share</td><td>Carry it in with you</td></tr>
<tr><td>Parents and grandparents</td><td>Medium, for the household</td><td>31 December or the first days of January</td></tr>
<tr><td>Partner</td><td>Small, for two</td><td>New Year's Day or the first weekend</td></tr>
<tr><td>Friends</td><td>Small</td><td>Any day in the first two weeks</td></tr>
<tr><td>Family you missed at Christmas</td><td>What you would have given in December</td><td>As early in January as you can</td></tr>
<tr><td>Someone after a hard year</td><td>Small and quiet</td><td>First week of January, on an ordinary weekday</td></tr>
</tbody>
</table>

<p>The one case for spending more is the gift that stands in for Christmas. If you were away or your parcel never left, send what you would have sent, and say so plainly in the card.</p>

<h2>How late can you give a New Year gift?</h2>

<p>Later than most people assume. In France, wishes for the new year are offered until 31 January, and that is a sensible limit for gifts as well. The first two weeks of January are best, while "Happy New Year" is still what people say when they meet. After the middle of the month, send the same gift and change the card: thank you, thinking of you, or congratulations all work on any date.</p>

<p>There is also a second new year on the way. Lunar New Year falls on Saturday 6 February 2027, and for Chinese, Vietnamese and Korean families it is the main celebration of the year. The dates and the customs are in our <a href="/guides/holiday-gift-hampers-hanukkah-new-year-orthodox-christmas">guide to the wider holiday season</a>.</p>

<h2>Getting it delivered for New Year 2027</h2>

<p>New Year's Eve is a Thursday this year and New Year's Day a Friday. For addresses in Mississauga, Toronto and most of the Greater Toronto Area, an order placed before noon can go out the same day, and an order placed before 7 pm can go out the next. Bouquets and baskets with fresh flowers need two days. Checkout shows only the days we are delivering, so the dates you see offered in the last week of December are the ones that are open.</p>

<p>Gifts for the rest of Ontario and Canada travel by courier and take a few business days, and couriers are slow in the week after Christmas. Order those before the 25th if the gift has to be there for the 1st, or aim for the first full week of January and let it be a New Year gift in the proper sense. Not every basket can travel by courier, and each product page says which can. The details are on the <a href="/delivery">delivery page</a> and in the <a href="/guides/same-day-gift-delivery-mississauga-toronto-gta">same-day delivery guide</a>.</p>

<p>If you live abroad and are sending to family in Canada, you can order from anywhere and pay by card. Our guide on <a href="/guides/send-a-gift-to-canada-from-usa-uk-abroad">sending a gift to Canada from abroad</a> covers time zones and addresses.</p>

<h2>Common questions</h2>

<h3>Can a New Year gift replace a Christmas gift?</h3>

<p>Yes. A gift that arrives on 2 January with a card that says "Happy New Year" is on time. The same gift with a card that says "Sorry this is late" is not. Choose the first card.</p>

<h3>What is a good New Year gift for someone who has everything?</h3>

<p>Something that will be gone by February. Food, tea and coffee, or something for the bath. People who have everything are short of shelf space, not of treats.</p>

<h3>Should a New Year gift include champagne?</h3>

<p>It does not have to. Many people start January without drinking, and at any gathering some of the guests do not drink at all. None of our baskets contains wine, beer or spirits, so you do not have to check who is receiving it.</p>

<h3>What do you write in the card?</h3>

<p>One line about the year behind and one about the year ahead. There are messages to copy for family, friends, hosts and colleagues in our <a href="/guides/new-years-eve-gifts-what-to-bring-new-year-wishes">New Year wishes for 2027</a>, and more general help in <a href="/guides/what-to-write-in-a-gift-message">what to write in a gift message</a>.</p>

<p>If you are buying for a team or a client list and not for family, see <a href="/guides/new-year-gifts-for-employees-and-clients">New Year gifts for employees and clients</a>. Otherwise the <a href="/occasions/holiday">holiday collection</a> is the place to start.</p>`,

    fr: `<p>Un cadeau de Noël vient avec une date limite et une liste de souhaits. Un cadeau du Nouvel An n'a ni l'une ni l'autre, et c'est pour cela qu'on hésite. Personne ne vous dit si on en attend un, ce qu'il devrait être, ni à partir de quand il est trop tard. Ce guide répond à ces questions dans l'ordre, puis passe en revue les personnes à qui vous êtes le plus susceptible d'offrir quelque chose.</p>

<h2>Offre-t-on des cadeaux au Nouvel An?</h2>

<p>Oui, et dans une bonne partie du monde, c'est même la plus vieille habitude. En France, les cadeaux du Nouvel An ont leur propre nom, les étrennes, et au Canada français, les enfants ont longtemps reçu leurs cadeaux au jour de l'An plutôt qu'à Noël. En Russie et dans une grande partie de l'Europe de l'Est, le sapin et les cadeaux appartiennent à la veille du jour de l'An. Les familles grecques échangent leurs cadeaux le 1er janvier, à la Saint-Basile. Au Japon, on offre des cadeaux de fin d'année aux personnes à qui l'on doit des remerciements, et des enveloppes d'argent aux enfants le jour de l'An.</p>

<p>Dans la région de Toronto, toutes ces familles habitent les mêmes rues, alors il n'y a pas de règle unique. En pratique, tout se ramène à trois cas. Si vous êtes reçu chez quelqu'un le 31 ou le 1er, apportez quelque chose. Si vous n'avez pas vu une personne à Noël, le Nouvel An est votre deuxième chance, et personne ne dira que vous êtes en retard. Et si quelqu'un a vécu une année que vous voulez souligner, bonne ou mauvaise, un cadeau au tournant de l'année le dit mieux qu'un cadeau de plus sous le sapin.</p>

<h2>Ce qui fait un bon cadeau du Nouvel An</h2>

<p>Il est plus petit qu'un cadeau de Noël, et il regarde en avant. Les meilleurs ont quelques points en commun.</p>

<ul>
<li>Ils se consomment en janvier. Après un mois à recevoir des objets, la plupart des gens préfèrent quelque chose à manger, à boire ou à utiliser, et non une chose de plus à ranger.</li>
<li>Ils ne portent aucune trace de Noël. Le houx, les rennes et le ruban rouge donnent l'air d'un cadeau qui a raté sa date. L'or, le blanc, le vert ou le simple papier kraft ont l'air d'une nouvelle année.</li>
<li>Ils se partagent. Les visites du jour de l'An se font dans des maisons pleines, et un cadeau pour la table va plus loin qu'un cadeau pour une seule personne.</li>
<li>Ils viennent avec une carte qui parle de l'année à venir. C'est ce que les gens gardent.</li>
</ul>

<p>Un <a href="/fr/baskets">panier-cadeau</a> convient à l'occasion pour ces raisons : on l'ouvre le jour où il arrive, et il est terminé à la mi-janvier. Pour bien l'assortir à la personne, commencez par <a href="/fr/guides/how-to-choose-a-gift-basket">comment choisir un panier-cadeau</a>.</p>

<h2>Idées de cadeaux du Nouvel An, personne par personne</h2>

<h3>Les parents et les grands-parents</h3>

<p>Ils vous diront qu'ils n'ont besoin de rien, et c'est vrai. Ce qui leur sert, c'est tout ce qui accompagne une visite : du bon thé ou du bon café, des biscuits, des confitures, une boîte de chocolats à sortir quand la parenté passe pendant la première semaine de l'année. Un panier du rayon <a href="/fr/category/coffee-tea">café et thé</a> ou du rayon <a href="/fr/category/gourmet">gourmet</a> fait ce travail. Si vous habitez une autre ville ou un autre pays, faites-le livrer le 31 ou le 2 avec une carte dans vos mots, puis téléphonez à minuit. Les <a href="/fr/recipients/family">cadeaux pour la famille</a> sont pensés pour une maisonnée, pas pour une seule personne.</p>

<h3>Votre conjointe, votre conjoint, votre moitié</h3>

<p>Vous venez d'échanger vos cadeaux de Noël. Celui-ci devrait donc être petit et pensé pour vous deux. Janvier est long et sombre en Ontario, et le cadeau le plus gentil est une soirée : quelque chose de bon à manger ensemble, une bougie, et l'entente que personne ne cuisine. Si votre anniversaire de couple tombe près du Nouvel An, gardez les deux séparés et donnez à l'anniversaire sa propre journée. Les <a href="/fr/recipients/couples">paniers pour couples</a> sont un bon endroit où chercher, et la <a href="/fr/occasions/anniversary">collection anniversaire de couple</a> est là si la date approche.</p>

<h3>Pour elle</h3>

<p>La personne qui a porté Noël dans votre famille est fatiguée le 27. Elle l'a planifié, a magasiné, a cuisiné et a tout rangé. Un panier de la gamme <a href="/fr/category/spa-wellness">spa et bien-être</a>, livré dans les premiers jours de janvier quand la maison s'est vidée, est le cadeau qui lui redonne du temps. Notre <a href="/fr/guides/spa-gift-hamper-guide-what-to-send">guide des paniers spa</a> explique comment choisir un parfum pour quelqu'un d'autre, et c'est la seule partie difficile. D'autres idées se trouvent dans les <a href="/fr/recipients/for-her">cadeaux pour elle</a>.</p>

<h3>Pour lui</h3>

<p>En décembre, les hommes reçoivent des bas et des gadgets, et très peu de choses qu'ils auraient choisies. La nourriture est un terrain sûr : des collations salées, du bon café, du chocolat noir, de quoi garnir la table quand il y a un match pendant la longue fin de semaine. Parcourez les <a href="/fr/recipients/for-him">cadeaux pour lui</a>. Tenez-vous-en à ce qu'il va finir, parce que le garage est déjà plein.</p>

<h3>Les amis</h3>

<p>Les amis sont souvent ceux que Noël laisse de côté. Vous vouliez vous voir en décembre, et ça ne s'est pas fait. Un cadeau du Nouvel An règle la question sans excuses. Envoyez quelque chose de modeste parmi les <a href="/fr/recipients/a-friend">cadeaux pour un ami</a>, avec une carte qui propose une date : « Souper le 16, je réserve. » Le vrai cadeau, c'est le projet. Le panier, lui, le fait arriver à la porte.</p>

<h3>Quelqu'un qui a eu une année difficile</h3>

<p>Pour ceux qui ont perdu un proche, un emploi ou la santé en 2026, les messages joyeux de la fin de décembre sont durs à entendre. Un cadeau discret dans la première semaine de janvier, avec une carte qui ne fait pas semblant, est l'un des gestes les plus gentils de l'année. Restez simple : du thé, quelque chose de chaud, quelque chose de sucré. Les <a href="/fr/occasions/thinking-of-you">paniers « je pense à toi »</a> ont été composés pour cela.</p>

<h3>La maison où vous êtes invité</h3>

<p>Si vous allez à un party de la veille du jour de l'An ou à un dîner du 1er janvier, il s'agit d'un cadeau d'hôte, et il a ses propres règles. Elles sont dans notre guide sur <a href="/fr/guides/new-years-eve-gifts-what-to-bring-new-year-wishes">quoi apporter la veille et le jour de l'An</a>.</p>

<h2>Les cadeaux qui portent chance</h2>

<p>Presque toutes les coutumes du Nouvel An visent à bien commencer l'année, et la plupart s'entendent sur ce que cela veut dire.</p>

<p>Le sucré vient en premier, pour une année douce : chocolat, miel, fruits séchés, biscuits. Ce qui est rond rappelle les pièces de monnaie et l'année qui boucle son tour, et c'est pourquoi les oranges, les clémentines et les gâteaux ronds se retrouvent sur tant de tables. L'or est la couleur de la saison, de Manille à Montréal. Et un panier plein porte le plus vieux des souhaits, que la maison ne manque de rien. Un cadeau de <a href="/fr/category/chocolate">chocolat</a> et de douceurs est bienvenu dans presque toutes les traditions.</p>

<p>Quelques détails sont bons à savoir avant de choisir pour une famille dont les coutumes ne sont pas les vôtres. Dans la tradition chinoise, on n'offre ni horloge ni objet tranchant comme un couteau ou des ciseaux, et on évite les ensembles de quatre, parce que le mot « quatre » ressemble au mot « mort ». Dans plusieurs cultures, un contenant vide porte malheur : un pot, une boîte ou un portefeuille s'offre avec quelque chose dedans. Rien de tout cela n'est un examen, et personne ne s'attend à ce qu'un invité connaisse tous les usages. La nourriture et le thé conviennent partout.</p>

<h2>Combien dépenser</h2>

<p>Moins qu'à Noël, et personne ne vous en tiendra rigueur. Un cadeau du Nouvel An est un geste, et sa valeur tient au moment choisi et à la carte. À titre indicatif :</p>

<table>
<thead>
<tr><th>Pour qui</th><th>Taille du cadeau</th><th>Meilleur jour de livraison</th></tr>
</thead>
<tbody>
<tr><td>Les hôtes du 31 ou du 1er</td><td>Petit, à partager</td><td>Apportez-le vous-même</td></tr>
<tr><td>Les parents et les grands-parents</td><td>Moyen, pour la maisonnée</td><td>Le 31 décembre ou les premiers jours de janvier</td></tr>
<tr><td>Votre moitié</td><td>Petit, pour deux</td><td>Le jour de l'An ou la première fin de semaine</td></tr>
<tr><td>Les amis</td><td>Petit</td><td>N'importe quel jour des deux premières semaines</td></tr>
<tr><td>La famille que vous n'avez pas vue à Noël</td><td>Ce que vous auriez offert en décembre</td><td>Le plus tôt possible en janvier</td></tr>
<tr><td>Quelqu'un après une année difficile</td><td>Petit et discret</td><td>La première semaine de janvier, un jour de semaine ordinaire</td></tr>
</tbody>
</table>

<p>Le seul cas où il vaut la peine de dépenser plus est le cadeau qui remplace celui de Noël. Si vous étiez au loin ou que votre colis n'est jamais parti, envoyez ce que vous auriez envoyé, et dites-le simplement dans la carte.</p>

<h2>Jusqu'à quand peut-on offrir un cadeau du Nouvel An?</h2>

<p>Plus tard qu'on le pense. En France, on présente ses vœux jusqu'au 31 janvier, et c'est une limite raisonnable pour les cadeaux aussi. Les deux premières semaines de janvier sont les meilleures, tant que « Bonne année » est encore ce qu'on se dit en se croisant. Après la mi-janvier, envoyez le même cadeau et changez la carte : un merci, une pensée ou des félicitations conviennent à n'importe quelle date.</p>

<p>Une deuxième nouvelle année approche aussi. Le Nouvel An lunaire tombe le samedi 6 février 2027 et, pour les familles chinoises, vietnamiennes et coréennes, c'est la grande fête de l'année. Les dates et les usages sont dans notre <a href="/fr/guides/holiday-gift-hampers-hanukkah-new-year-orthodox-christmas">guide de la saison des Fêtes</a>.</p>

<h2>La livraison pour le Nouvel An 2027</h2>

<p>Cette année, la veille du jour de l'An tombe un jeudi et le jour de l'An un vendredi. Pour les adresses de Mississauga, de Toronto et de la plus grande partie du Grand Toronto, une commande passée avant midi peut partir le jour même, et une commande passée avant 19 h peut partir le lendemain. Les bouquets et les paniers avec des fleurs fraîches demandent deux jours. La caisse n'affiche que les jours où nous livrons : les dates proposées pour la dernière semaine de décembre sont donc celles qui sont ouvertes.</p>

<p>Les cadeaux destinés au reste de l'Ontario et du Canada partent par messager et prennent quelques jours ouvrables, et les messagers sont lents dans la semaine qui suit Noël. Commandez-les avant le 25 si le cadeau doit être là pour le 1er, ou visez la première semaine complète de janvier et faites-en un vrai cadeau du Nouvel An. Tous les paniers ne peuvent pas voyager par messager, et chaque page de produit indique ceux qui le peuvent. Les détails sont sur la <a href="/fr/delivery">page de livraison</a> et dans le <a href="/fr/guides/same-day-gift-delivery-mississauga-toronto-gta">guide de la livraison le jour même</a>.</p>

<p>Si vous vivez à l'étranger et que vous envoyez un cadeau à votre famille au Canada, vous pouvez commander de partout et payer par carte. Notre guide pour <a href="/fr/guides/send-a-gift-to-canada-from-usa-uk-abroad">envoyer un cadeau au Canada depuis l'étranger</a> traite des fuseaux horaires et des adresses.</p>

<h2>Questions fréquentes</h2>

<h3>Un cadeau du Nouvel An peut-il remplacer un cadeau de Noël?</h3>

<p>Oui. Un cadeau qui arrive le 2 janvier avec une carte « Bonne année » est à l'heure. Le même cadeau avec une carte « Désolé du retard » ne l'est pas. Choisissez la première carte.</p>

<h3>Quoi offrir au Nouvel An à quelqu'un qui a déjà tout?</h3>

<p>Quelque chose qui aura disparu en février. De la nourriture, du thé et du café, ou de quoi prendre un bain. Les gens qui ont tout manquent de place sur leurs tablettes, pas de petits plaisirs.</p>

<h3>Faut-il du champagne dans un cadeau du Nouvel An?</h3>

<p>Pas nécessairement. Bien des gens commencent janvier sans boire, et dans toute réunion, certains invités ne boivent jamais. Aucun de nos paniers ne contient de vin, de bière ou de spiritueux : vous n'avez pas à vous demander qui le recevra.</p>

<h3>Quoi écrire dans la carte?</h3>

<p>Une ligne sur l'année qui finit et une autre sur celle qui commence. Vous trouverez des messages à copier pour la famille, les amis, les hôtes et les collègues dans nos <a href="/fr/guides/new-years-eve-gifts-what-to-bring-new-year-wishes">vœux de bonne année pour 2027</a>, et des conseils plus généraux dans <a href="/fr/guides/what-to-write-in-a-gift-message">quoi écrire dans un message de cadeau</a>.</p>

<p>Si vous achetez pour une équipe ou une liste de clients plutôt que pour la famille, voyez <a href="/fr/guides/new-year-gifts-for-employees-and-clients">les cadeaux du Nouvel An pour les employés et les clients</a>. Sinon, la <a href="/fr/occasions/holiday">collection des Fêtes</a> est un bon point de départ.</p>`,
  },
};
