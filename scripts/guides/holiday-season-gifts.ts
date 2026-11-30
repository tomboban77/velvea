import type { GuideSeed } from "./types";

/**
 * The seven Christmas guides all stop at 25 December. This one covers the rest
 * of the season, which is what "holiday gift hamper", "Hanukkah gift basket",
 * "New Year gift hamper", "Orthodox Christmas gift" and "Lunar New Year gift
 * basket" searches are about, and it gives anyone who missed Christmas a
 * second date to aim for.
 *
 * Dates are written for the 2026-27 season and move every year: Hanukkah from
 * sundown Fri 4 Dec to Sat 12 Dec 2026, Christmas Fri 25 Dec, New Year's Day
 * Fri 1 Jan 2027, Orthodox Christmas Thu 7 Jan 2027, Lunar New Year Sat 6 Feb
 * 2027. Rewrite the table and every dated line each autumn in both locales,
 * then re-run the seeder with `--write --force`.
 *
 * Deliberately not stated: which days over the holidays we deliver. Checkout
 * only offers open days, and the copy says exactly that. The kosher/halal line
 * says the baskets carry no certification as a whole, which is the cautious
 * reading; change it if that ever stops being true.
 *
 * No product names and no prices, same rule as the other guides.
 */
export const holidaySeasonGifts: GuideSeed = {
  slug: "holiday-gift-hampers-hanukkah-new-year-orthodox-christmas",
  category: "SEASONAL",
  readMinutes: 6,
  featured: false,
  title: {
    en: "Holiday gift hampers beyond Christmas Day: Hanukkah, New Year's, Orthodox Christmas and Lunar New Year",
    fr: "Paniers-cadeaux des Fêtes au-delà du 25 décembre : Hanoukka, jour de l'An, Noël orthodoxe et Nouvel An lunaire",
  },
  excerpt: {
    en: "The holiday season in the GTA runs from early December to February, and most of it is not Christmas Day. The 2026-27 dates, what suits each celebration, what to avoid, and why a gift sent in January is often the one people remember.",
    fr: "Dans le Grand Toronto, la saison des Fêtes va du début de décembre à février, et l'essentiel ne se passe pas le 25. Les dates 2026-2027, ce qui convient à chaque célébration, ce qu'il faut éviter, et pourquoi un cadeau envoyé en janvier est souvent celui dont on se souvient.",
  },
  seoTitle: {
    en: "Holiday Gift Hampers: Hanukkah, New Year's and Beyond (2026-27)",
    fr: "Paniers-cadeaux des Fêtes : Hanoukka, jour de l'An et plus",
  },
  seoDescription: {
    en: "Holiday gift hampers for the whole season: Hanukkah, Christmas week, New Year's, Orthodox Christmas and Lunar New Year. 2026-27 dates, what to send, and delivery across the GTA and Canada.",
    fr: "Des paniers-cadeaux pour toute la saison des Fêtes : Hanoukka, la semaine de Noël, le jour de l'An, le Noël orthodoxe et le Nouvel An lunaire. Dates 2026-2027, idées et livraison dans le Grand Toronto et au Canada.",
  },
  body: {
    en: `<p>Ask ten households in Mississauga or Toronto when their holiday is, and you will not get ten answers of "the 25th". One family lights the first candle in the first week of December. Another has its big dinner on the evening of 6 January. A third does the real celebrating in February, with red envelopes and a table that takes two days to cook. "Holiday season" here means about nine weeks.</p>

<p>That is good news if you send gifts. It means there are several right days, not one, and that being late for Christmas does not make you late for everything. This guide goes through the season in order.</p>

<h2>The 2026-27 season at a glance</h2>

<table>
<thead>
<tr><th>Occasion</th><th>Date</th><th>What usually suits</th></tr>
</thead>
<tbody>
<tr><td>Hanukkah</td><td>Sundown Friday 4 December to Saturday 12 December</td><td>Something small for the household, chocolate, tea, a candle</td></tr>
<tr><td>Christmas Day</td><td>Friday 25 December</td><td>A basket the whole house can open</td></tr>
<tr><td>Boxing Day and the visiting week</td><td>26 to 30 December</td><td>Host gifts: food to share, coffee, snacks</td></tr>
<tr><td>New Year's Eve and New Year's Day</td><td>Thursday 31 December and Friday 1 January</td><td>Treats for midnight, or a fresh-start gift</td></tr>
<tr><td>Orthodox Christmas</td><td>Thursday 7 January</td><td>Sweets, tea and coffee, food for a family table</td></tr>
<tr><td>Lunar New Year</td><td>Saturday 6 February</td><td>Sweets, tea, anything in red and gold</td></tr>
</tbody>
</table>

<h2>Hanukkah</h2>

<p>Hanukkah lasts eight nights, which makes it forgiving. A gift that arrives on the fourth night is as welcome as one that arrives on the first, so there is still time once the festival has started. Presents are traditionally modest. This is a holiday of candles, fried food and small things for the children, and a very large hamper can feel out of scale. Chocolate, good tea or coffee and something for the table are all at home here.</p>

<p>Two cautions. Avoid anything dressed for Christmas: red-and-green boxes, Santa mugs and candy canes turn a kind gesture into an awkward one. And if the household keeps kosher, ask before you send food. Our baskets do not carry a kosher certification as a whole, though every product page lists what is inside by name, and we will gladly tell you more if you <a href="/contact">write to us</a>. When in doubt, a <a href="/category/spa-wellness">spa basket</a> sidesteps the question.</p>

<h2>Christmas week</h2>

<p>We have covered Christmas itself at length, so here are the three pages most people need: <a href="/guides/christmas-gift-baskets-gta">who to send a Christmas basket to and when to order</a>, <a href="/guides/christmas-host-gifts-what-to-bring-to-christmas-dinner">what to bring to Christmas dinner</a>, and the <a href="/guides/last-minute-christmas-gifts-gta-delivery-deadlines">2026 order deadlines</a> for courier and same-day delivery.</p>

<p>The quiet days after the 25th are worth a thought as well. From Boxing Day to the 30th, people visit the relatives and friends they did not see on the day, and nobody wants to arrive with empty hands. A basket of <a href="/category/gourmet">snacks</a> or <a href="/category/coffee-tea">coffee and tea</a> is right for a house that has already had its fill of turkey and still has guests to feed.</p>

<h2>New Year's</h2>

<p>A New Year's gift does two jobs. The first is the party. If you are going to someone's house on the 31st, bring something that can be opened that night: <a href="/category/chocolate">chocolate</a>, nuts, good biscuits. We do not sell alcohol, so there is no champagne in our baskets, and plenty of hosts are grateful for a gift that every guest at the table can share.</p>

<p>The second job is the one people overlook. January is when gifts stop arriving. The tree is down, the weather is at its worst, and a basket on the doorstep in the first week of the year has no competition at all. If you missed Christmas, send a New Year gift on purpose and write the card for the year ahead. Businesses do the same with good reason: a thank-you in January gets read, where one in mid-December sits in a pile. Our guide to <a href="/guides/christmas-gifts-for-clients-employees-coworkers">gifts at work</a> explains the timing, and the <a href="/occasions/thank-you">thank-you baskets</a> are the place to look.</p>

<h2>Orthodox Christmas</h2>

<p>Many Serbian, Russian, Coptic, Ethiopian and Eritrean families in the GTA keep Christmas on 7 January, with the main meal on the evening of the 6th. Ukrainian families are divided: some have moved to 25 December in recent years and others keep the January date, so ask which one they observe.</p>

<p>There is one thing to know about timing. Many observant families fast in the weeks before Christmas and go without meat and dairy, and in some traditions without all animal products. A basket full of milk chocolate that arrives on 20 December will sit unopened until the feast. Time it for the 6th or 7th, when it can go straight on the table, or choose tea, coffee, nuts and dried fruit if you are sending early.</p>

<h2>Lunar New Year</h2>

<p>Lunar New Year falls on Saturday 6 February 2027, and for Chinese, Vietnamese and Korean families it is the main celebration of the year, with visits that carry on for days afterwards. Gifts are brought to the home, and sweets, tea and fruit are the classics.</p>

<ul>
<li>Red and gold are the lucky colours. White and black wrapping are associated with mourning, so avoid them.</li>
<li>Skip clocks, sharp objects and anything in a set of four.</li>
<li>Give with both hands, and do not expect it to be opened in front of you.</li>
</ul>

<p>Families differ, and younger households are often relaxed about all of this. The safe choice is a basket of sweets and tea in warm colours with a card that wishes them health and a good year.</p>

<h2>Getting it there on the right day</h2>

<p>For addresses in Mississauga, Toronto and most of the GTA, an order placed before noon can be delivered the same day, and Durham Region and the north GTA get next-day delivery. Baskets with fresh flowers need two days. The rest of Ontario and most of Canada are reached by tracked courier in a few business days. The <a href="/guides/same-day-gift-delivery-mississauga-toronto-gta">same-day delivery guide</a> and the <a href="/shipping">delivery page</a> have the detail.</p>

<p>You can also choose the delivery date at checkout, which is the easy way to handle a season with this many dates in it. Order the January and February gifts while you are thinking about them and pick the day each should arrive. Checkout only shows the days we are delivering, so a date that does not appear over the holidays is closed or already full.</p>

<h2>What to write on the card</h2>

<p>Name the holiday they keep, not the one you keep. If you are unsure, wish them a good new year, which is true for everybody.</p>

<ul>
<li>"Happy Hanukkah to all of you. Something small for one of the eight nights."</li>
<li>"Happy New Year. We missed you at Christmas, so this is to start January properly."</li>
<li>"Merry Christmas on the 7th. Thinking of your family around the table."</li>
<li>"Wishing you health and good fortune in the new year."</li>
</ul>

<p>More wording for every occasion is in <a href="/guides/what-to-write-in-a-gift-message">what to write in a gift message</a>. When you are ready to choose, the <a href="/occasions/holiday">holiday collection</a> has everything that suits the season, and the <a href="/occasions/christmas">Christmas baskets</a> are there for the 25th.</p>`,

    fr: `<p>Demandez à dix foyers de Mississauga ou de Toronto quand tombe leur fête, et vous n'obtiendrez pas dix fois « le 25 ». Une famille allume la première bougie dans la première semaine de décembre. Une autre fait son grand souper le soir du 6 janvier. Une troisième célèbre surtout en février, avec des enveloppes rouges et une table qui demande deux jours de cuisine. Ici, la « saison des Fêtes » dure environ neuf semaines.</p>

<p>C'est une bonne nouvelle pour qui envoie des cadeaux. Il y a plusieurs bons jours, pas un seul, et être en retard pour Noël ne veut pas dire être en retard pour tout. Ce guide parcourt la saison dans l'ordre.</p>

<h2>La saison 2026-2027 en un coup d'œil</h2>

<table>
<thead>
<tr><th>Occasion</th><th>Date</th><th>Ce qui convient le plus souvent</th></tr>
</thead>
<tbody>
<tr><td>Hanoukka</td><td>Du coucher du soleil le vendredi 4 décembre au samedi 12 décembre</td><td>Un petit cadeau pour la maisonnée, du chocolat, du thé, une bougie</td></tr>
<tr><td>Noël</td><td>Vendredi 25 décembre</td><td>Un panier que toute la maison peut ouvrir</td></tr>
<tr><td>Le lendemain de Noël et la semaine des visites</td><td>Du 26 au 30 décembre</td><td>Cadeaux d'hôte : de quoi partager, du café, des collations</td></tr>
<tr><td>La veille et le jour de l'An</td><td>Jeudi 31 décembre et vendredi 1er janvier</td><td>Des douceurs pour minuit, ou un cadeau de nouveau départ</td></tr>
<tr><td>Noël orthodoxe</td><td>Jeudi 7 janvier</td><td>Des sucreries, du thé et du café, de quoi garnir une table familiale</td></tr>
<tr><td>Nouvel An lunaire</td><td>Samedi 6 février</td><td>Des sucreries, du thé, tout ce qui est rouge et or</td></tr>
</tbody>
</table>

<h2>Hanoukka</h2>

<p>Hanoukka dure huit soirs, ce qui laisse de la marge. Un cadeau qui arrive le quatrième soir est aussi bienvenu que celui qui arrive le premier : il reste donc du temps une fois la fête commencée. Les cadeaux sont traditionnellement modestes. C'est une fête de bougies, de fritures et de petites choses pour les enfants, et un très gros panier peut sembler démesuré. Du chocolat, un bon thé ou un bon café et quelque chose pour la table y ont tout à fait leur place.</p>

<p>Deux précautions. Évitez tout ce qui est habillé pour Noël : les boîtes rouge et vert, les tasses de père Noël et les cannes de bonbon transforment un geste gentil en malaise. Et si la maison mange casher, posez la question avant d'envoyer de la nourriture. Nos paniers ne portent pas de certification casher dans leur ensemble, mais chaque fiche produit nomme ce qu'ils contiennent, et nous vous en dirons volontiers davantage si vous <a href="/fr/contact">nous écrivez</a>. Dans le doute, un <a href="/fr/category/spa-wellness">panier spa</a> évite la question.</p>

<h2>La semaine de Noël</h2>

<p>Nous avons déjà beaucoup écrit sur Noël, alors voici les trois pages dont la plupart des gens ont besoin : <a href="/fr/guides/christmas-gift-baskets-gta">à qui envoyer un panier de Noël et quand commander</a>, <a href="/fr/guides/christmas-host-gifts-what-to-bring-to-christmas-dinner">quoi apporter au souper de Noël</a>, et les <a href="/fr/guides/last-minute-christmas-gifts-gta-delivery-deadlines">dates limites de commande 2026</a> pour l'expédition et la livraison le jour même.</p>

<p>Les jours tranquilles qui suivent le 25 méritent aussi qu'on y pense. Du lendemain de Noël au 30, on rend visite aux parents et aux amis qu'on n'a pas vus le jour même, et personne ne veut arriver les mains vides. Un panier de <a href="/fr/category/gourmet">collations</a> ou de <a href="/fr/category/coffee-tea">café et thé</a> convient à une maison qui a eu sa part de dinde et qui a encore des invités à nourrir.</p>

<h2>Le jour de l'An</h2>

<p>Un cadeau du jour de l'An remplit deux rôles. Le premier, c'est la fête. Si vous allez chez quelqu'un le 31, apportez quelque chose qui s'ouvre le soir même : du <a href="/fr/category/chocolate">chocolat</a>, des noix, de bons biscuits. Nous ne vendons pas d'alcool, donc il n'y a pas de champagne dans nos paniers, et bien des hôtes apprécient un cadeau que tous les invités peuvent partager.</p>

<p>Le deuxième rôle est celui qu'on oublie. En janvier, les cadeaux cessent d'arriver. Le sapin est rangé, le temps est à son pire, et un panier sur le perron dans la première semaine de l'année n'a aucune concurrence. Si vous avez manqué Noël, envoyez un cadeau du Nouvel An de façon voulue et écrivez la carte pour l'année qui commence. Les entreprises font de même, avec raison : un merci en janvier est lu, alors qu'à la mi-décembre il attend dans une pile. Notre guide des <a href="/fr/guides/christmas-gifts-for-clients-employees-coworkers">cadeaux au travail</a> explique le calendrier, et les <a href="/fr/occasions/thank-you">paniers de remerciement</a> sont l'endroit où regarder.</p>

<h2>Le Noël orthodoxe</h2>

<p>Beaucoup de familles serbes, russes, coptes, éthiopiennes et érythréennes du Grand Toronto fêtent Noël le 7 janvier, avec le repas principal le soir du 6. Les familles ukrainiennes sont partagées : certaines sont passées au 25 décembre ces dernières années et d'autres gardent la date de janvier. Demandez laquelle elles observent.</p>

<p>Un point à connaître pour le moment de l'envoi. Beaucoup de familles pratiquantes jeûnent dans les semaines qui précèdent Noël et se privent de viande et de produits laitiers, et dans certaines traditions de tout produit animal. Un panier rempli de chocolat au lait qui arrive le 20 décembre restera fermé jusqu'à la fête. Visez le 6 ou le 7, pour qu'il aille directement sur la table, ou choisissez du thé, du café, des noix et des fruits séchés si vous envoyez plus tôt.</p>

<h2>Le Nouvel An lunaire</h2>

<p>Le Nouvel An lunaire tombe le samedi 6 février 2027. Pour les familles chinoises, vietnamiennes et coréennes, c'est la grande fête de l'année, avec des visites qui se poursuivent pendant plusieurs jours. Les cadeaux s'apportent à la maison, et les sucreries, le thé et les fruits sont les classiques.</p>

<ul>
<li>Le rouge et l'or portent chance. Les emballages blancs et noirs sont associés au deuil : évitez-les.</li>
<li>Oubliez les horloges, les objets tranchants et tout ce qui vient par quatre.</li>
<li>Offrez à deux mains, et ne vous attendez pas à ce que le cadeau soit ouvert devant vous.</li>
</ul>

<p>Les familles diffèrent, et les jeunes ménages sont souvent plus détendus sur tout cela. Le choix sûr est un panier de sucreries et de thé aux couleurs chaudes, avec une carte qui souhaite la santé et une bonne année.</p>

<h2>Le faire arriver le bon jour</h2>

<p>Pour les adresses de Mississauga, de Toronto et de la plus grande partie du Grand Toronto, une commande passée avant midi peut être livrée le jour même. La région de Durham et le nord du Grand Toronto sont livrés le lendemain. Les paniers avec des fleurs fraîches demandent deux jours. Le reste de l'Ontario et la plus grande partie du Canada sont desservis par messager avec suivi, en quelques jours ouvrables. Le <a href="/fr/guides/same-day-gift-delivery-mississauga-toronto-gta">guide de la livraison le jour même</a> et la <a href="/fr/shipping">page de livraison</a> donnent le détail.</p>

<p>Vous pouvez aussi choisir la date de livraison à la caisse, ce qui est la façon simple de gérer une saison qui compte autant de dates. Commandez les cadeaux de janvier et de février pendant que vous y pensez et choisissez le jour où chacun doit arriver. La caisse n'affiche que les jours où nous livrons : une date qui n'apparaît pas pendant les Fêtes est fermée ou déjà complète.</p>

<h2>Quoi écrire sur la carte</h2>

<p>Nommez la fête que la personne célèbre, pas la vôtre. Si vous n'êtes pas certain, souhaitez une bonne année, ce qui vaut pour tout le monde.</p>

<ul>
<li>« Joyeuse Hanoukka à vous tous. Un petit quelque chose pour l'un des huit soirs. »</li>
<li>« Bonne année. Vous nous avez manqué à Noël, alors voici de quoi bien commencer janvier. »</li>
<li>« Joyeux Noël en ce 7 janvier. Nous pensons à votre famille réunie autour de la table. »</li>
<li>« Santé et prospérité pour la nouvelle année. »</li>
</ul>

<p>Vous trouverez d'autres formulations pour chaque occasion dans <a href="/fr/guides/what-to-write-in-a-gift-message">quoi écrire dans un message de cadeau</a>. Quand vous serez prêt à choisir, la <a href="/fr/occasions/holiday">collection des Fêtes</a> réunit tout ce qui convient à la saison, et les <a href="/fr/occasions/christmas">paniers de Noël</a> sont là pour le 25.</p>`,
  },
};
