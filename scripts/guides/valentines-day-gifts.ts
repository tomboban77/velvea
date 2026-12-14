import type { GuideSeed } from "./types";

/**
 * Published in January on purpose. Valentine's searches start climbing in the
 * third week of January and the /occasions/valentines collection had no guide
 * behind it: "Valentine's Day gift ideas for him / her", "Valentine's gift
 * baskets Toronto / Mississauga", "Valentine's Day delivery GTA", "Galentine's
 * gifts", "Valentine's gift new relationship", "long distance Valentine's
 * gift", "Valentine's gifts for coworkers".
 *
 * Dated for 2027: Valentine's Day is Sunday 14 February, Galentine's Day
 * Saturday 13 February, and Family Day in Ontario is Monday 15 February, so
 * the 14th sits inside a long weekend. That drives the delivery advice (send
 * to a workplace on Friday the 12th, send to a home on the weekend, ask where
 * they will be). Rewrite those lines, the table and every "2027" each January,
 * in both locales, then re-seed with `--write --force`.
 *
 * Delivery lines follow the owner's rules: noon same-day in most of the GTA,
 * 7 pm for next day, fresh flowers two days, three or more baskets in one
 * order two days, courier in business days. Whether we deliver on Sunday the
 * 14th is deliberately not promised: checkout only offers open days, and the
 * copy says exactly that.
 *
 * The gift styles are quote-only looks (see CLAUDE.md), so they are described
 * as presentations to ask about, never as products with fixed contents.
 * Alcohol wording is "no wine, beer or spirits". No product names, no prices.
 */
export const valentinesDayGifts: GuideSeed = {
  slug: "valentines-day-gift-ideas-gift-baskets-delivery-gta",
  category: "SEASONAL",
  readMinutes: 8,
  featured: false,
  title: {
    en: "Valentine's Day 2027 gift ideas: what to give, and why to order in January",
    fr: "Idées de cadeaux pour la Saint-Valentin 2027 : quoi offrir, et pourquoi commander dès janvier",
  },
  excerpt: {
    en: "Valentine's Day falls on a Sunday in 2027, in the middle of the Family Day long weekend. Gift ideas for a new relationship, a long marriage, him, her, friends and long-distance couples, how much to spend, and the ordering dates for delivery in the GTA.",
    fr: "En 2027, la Saint-Valentin tombe un dimanche, en plein long congé du jour de la Famille. Des idées de cadeaux pour une relation toute neuve, un long mariage, lui, elle, les amies et les couples à distance, combien dépenser, et les dates pour commander en vue d'une livraison dans le Grand Toronto.",
  },
  seoTitle: {
    en: "Valentine's Day Gift Ideas 2027: Gift Baskets Delivered in the GTA",
    fr: "Saint-Valentin 2027 : idées de cadeaux et paniers livrés à Toronto",
  },
  seoDescription: {
    en: "Valentine's Day is Sunday 14 February 2027. Gift ideas for him, her, a new relationship, friends and long-distance couples, how much to spend, and when to order for delivery in Mississauga, Toronto and the GTA.",
    fr: "La Saint-Valentin est le dimanche 14 février 2027. Idées de cadeaux pour lui, pour elle, pour une nouvelle relation, les amies et les couples à distance, le budget, et quand commander pour une livraison à Mississauga, à Toronto et dans le Grand Toronto.",
  },
  body: {
    en: `<p>Most Valentine's gifts are bought in the last three days, in a hurry, from whatever is left. That is why so many of them look alike. The people who do it well are not more romantic than the rest of us. They decided in January.</p>

<p>This year there is a second reason to plan. Valentine's Day 2027 falls on a Sunday, and in Ontario the Monday is Family Day, so the 14th sits in the middle of a long weekend. Restaurants will be booked, some people will be away, and nobody will be at the office. This guide covers what to give, how much to spend, and the dates that matter.</p>

<h2>The dates for 2027</h2>

<table>
<thead>
<tr><th>Date</th><th>What it is</th><th>What it means for a gift</th></tr>
</thead>
<tbody>
<tr><td>End of January</td><td>The sensible time to decide</td><td>Full choice, and time to ask for something made to order</td></tr>
<tr><td>Friday 12 February</td><td>Last working day before the weekend</td><td>The day to deliver to an office</td></tr>
<tr><td>Saturday 13 February</td><td>Galentine's Day</td><td>Gifts between friends</td></tr>
<tr><td>Sunday 14 February</td><td>Valentine's Day</td><td>Deliver to a home address</td></tr>
<tr><td>Monday 15 February</td><td>Family Day in Ontario</td><td>Many people are away for the weekend, so ask first</td></tr>
</tbody>
</table>

<h2>What makes a good Valentine's gift</h2>

<p>It should show that you know the person. That is the whole test, and it is why a dozen red roses bought at the last minute can feel like less than a box of the exact biscuits she buys for herself.</p>

<p>Three things help. Choose something that can be shared, because the best part of the day is the hour you spend together over it. Choose something in their taste and not in the taste of the holiday: not everyone likes red, hearts or milk chocolate. And write the card yourself. A printed verse with your name under it says very little.</p>

<p>A gift basket suits the day for the first reason. It is an evening in a box: something to eat, something to drink, sometimes a candle. Our <a href="/occasions/valentines">Valentine's Day collection</a> is the place to start.</p>

<h2>Ideas by stage of relationship</h2>

<h3>A new relationship</h3>

<p>If you have been seeing each other for a few weeks or months, the risk is doing too much. A large gift puts weight on something that is still light. Keep it small and easy to enjoy: good <a href="/category/chocolate">chocolate</a>, or a modest basket of things to share on the sofa. Leave jewellery and grand statements for later. The card can be warm without making promises.</p>

<h3>A partner of several years</h3>

<p>You know their habits by now, so use them. Which tea do they drink, what do they reach for at nine in the evening, what do they never buy for themselves? A basket built around the answer beats anything with a heart on it. The <a href="/recipients/couples">baskets for couples</a> are made for two people and one evening.</p>

<h3>A husband or wife of many years</h3>

<p>After twenty years the day is easy to skip, and that is the reason not to. It does not have to be large. It has to be deliberate: delivered and not picked up on the way home, with a card that mentions something only the two of you would know. If your anniversary is close to February, keep them apart and give each its own gift. Our guide to <a href="/guides/anniversary-gift-ideas-by-year">anniversary gifts by year</a> will help with the other one.</p>

<h3>If you are planning to propose</h3>

<p>Valentine's Day is one of the most popular days of the year for it. If that is your plan, the gift's job is to set the scene and stay out of the way of the ring. The <a href="/occasions/proposal">proposal collection</a> was put together for this, and we are glad to help with the details if you <a href="/contact">write to us</a>.</p>

<h2>For her and for him</h2>

<p>For her, the common mistake is buying what the shop window suggests. Think about how she spends a free evening. If the answer is a bath and a book, look at the <a href="/category/spa-wellness">spa and wellness baskets</a>, and read our <a href="/guides/spa-gift-hamper-guide-what-to-send">spa hamper guide</a> before choosing a scent. If the answer is a film and something sweet, choose chocolate. More ideas are in <a href="/recipients/for-her">gifts for her</a>.</p>

<p>For him, shops offer very little in February beyond socks with hearts on them. Food is the better road: savoury snacks, good coffee, dark chocolate, something he would not buy for himself. Men are given gifts on Valentine's Day far less often than they give them, which is why one is remembered. Look through <a href="/recipients/for-him">gifts for him</a>.</p>

<h2>Flowers, and something that lasts longer</h2>

<p>Roses are the gift of the day and there is nothing wrong with that. They do have two limits. They are finished within a week, and on 14 February everyone else is sending them too.</p>

<p>If you want flowers, pair them with something that stays. Some of our baskets combine fresh blooms with chocolate or spa items, and there are bouquets in the <a href="/category/flowers">flowers range</a>. Anything with fresh flowers needs two days' notice, so order those by Friday 12 February for delivery on the 14th, and earlier if you can.</p>

<p>We also make a few presentations to order, such as a <a href="/custom-basket?style=chocolate-roses-box">chocolate and roses box</a> and a <a href="/custom-basket?style=rose-bouquet-gift">rose bouquet with a gift hidden inside</a>. These are quoted one at a time and built around what you tell us about the person, so ask before the end of January to leave time to agree on the details.</p>

<h2>Galentine's Day and gifts for friends</h2>

<p>Galentine's Day is 13 February, the day before, and it is for friends. It began as a joke on a television comedy and turned into a real habit, because it answers a real need: plenty of people would like to be thought of on the 14th and are not part of a couple.</p>

<p>A small basket for a close friend, a sister, or a mother who is on her own does a great deal of good in the middle of February. Keep the card light. The <a href="/recipients/a-friend">gifts for a friend</a> are the right size. If the person has had a hard year, the <a href="/occasions/thinking-of-you">thinking of you baskets</a> may suit better than anything pink.</p>

<h2>When you are in different cities</h2>

<p>For couples living apart, the gift has to carry the whole day. Order it to arrive on the 14th, or on Friday the 12th if it is going by courier, and arrange a video call for the moment it is opened. Some couples order the same basket for each address and open them together on screen.</p>

<p>If you live abroad and your partner is in the Toronto area, you can order from anywhere and pay by card. Our guide to <a href="/guides/send-a-gift-to-canada-from-usa-uk-abroad">sending a gift to Canada from abroad</a> covers time zones and addresses.</p>

<h2>At work</h2>

<p>Valentine's Day at the office is about appreciation, and it should stay there. A shared box of treats for a team on Friday the 12th is welcome. A personal gift from a manager to one employee is not, however kindly meant. If you want to thank your staff, send the same thing to everyone. The <a href="/recipients/employees">gifts for employees</a> are a place to begin, and for several addresses you can <a href="/corporate/quote">ask for a quote</a>.</p>

<h2>How much to spend</h2>

<p>There is no correct figure, but there is a rule: the two of you should be in roughly the same range. A gift that is far larger than the one coming back embarrasses both people. For a new relationship, spend what you would on a good dinner for one. For an established couple, the amount matters less than the evidence of thought, and a small gift with a good card beats an expensive one without. If money is tight after the holidays, say so to each other and agree a limit. Many couples do.</p>

<h2>What to write on the card</h2>

<ul>
<li>"Three months in, and I am very glad I said yes to that coffee."</li>
<li>"Still my favourite person to do nothing with."</li>
<li>"Twenty-two years, and I would choose you again on Sunday."</li>
<li>"Wish I were there. Open this at eight and I will call."</li>
<li>"Happy Galentine's Day. You are the best thing that came out of that job."</li>
</ul>

<p>Use a detail that belongs to the two of you. There is more help in <a href="/guides/what-to-write-in-a-gift-message">what to write in a gift message</a>.</p>

<h2>When to order for delivery in the GTA</h2>

<p>We deliver by hand across Mississauga, Toronto and the Greater Toronto Area. In most of the GTA an order placed before noon can go out the same day, and an order placed before 7 pm can go out the next. Bouquets and baskets with fresh flowers need two days, and so does any order of three baskets or more.</p>

<p>You can choose your delivery date at checkout, so nothing stops you from ordering in January for the 14th. Checkout shows only the days we are delivering, and the days around Valentine's fill up. Three points for this year in particular:</p>

<ul>
<li>If the gift is going to a workplace, choose Friday 12 February. The office will be closed on the 14th and again on Family Day.</li>
<li>If it is going to a home, check that the person will be there. A long weekend is when people go away.</li>
<li>Gifts for the rest of Ontario and Canada travel by courier and take a few business days. Order those in the first week of February. Not every basket can go by courier, and each product page says which can.</li>
</ul>

<p>Fees and timing for any postal code are on the <a href="/delivery">delivery page</a>, and the cutoffs are explained in the <a href="/guides/same-day-gift-delivery-mississauga-toronto-gta">same-day delivery guide</a>.</p>

<h2>Common questions</h2>

<h3>When should I order a Valentine's Day gift?</h3>

<p>By the end of January if you want the widest choice or something made to order. By Friday 12 February for anything with fresh flowers. Same-day delivery is possible in most of the GTA for orders before noon, on the days checkout offers.</p>

<h3>Can I order now and have it delivered on the 14th?</h3>

<p>Yes. Pick the date at checkout. The gift is prepared for that day, not the day you order.</p>

<h3>Do your Valentine's baskets include wine or champagne?</h3>

<p>No. None of our baskets contains wine, beer or spirits. Some include a non-alcoholic sparkling drink, and each product page lists what is inside.</p>

<h3>What is a good Valentine's gift for someone you have just started seeing?</h3>

<p>Something small that you can share: chocolate, or a modest basket for an evening in. Save the larger gestures for next year.</p>

<h3>Is it too late on the 14th itself?</h3>

<p>Not always. If checkout offers same-day delivery for the address, order before noon. If it does not, send it for Monday with a card that owns up to it. Late and honest is better than nothing.</p>

<p>Have a look at the <a href="/occasions/valentines">Valentine's Day collection</a> or <a href="/baskets">all gift baskets</a>, and choose while you still have time to think about it.</p>`,

    fr: `<p>La plupart des cadeaux de la Saint-Valentin s'achètent dans les trois derniers jours, à la course, parmi ce qui reste. C'est pour cela qu'ils se ressemblent autant. Ceux qui réussissent leur coup ne sont pas plus romantiques que les autres. Ils se sont décidés en janvier.</p>

<p>Cette année, il y a une deuxième raison de s'y prendre d'avance. La Saint-Valentin 2027 tombe un dimanche et, en Ontario, le lundi est le jour de la Famille : le 14 se trouve donc au milieu d'un long congé. Les restaurants seront complets, certaines personnes seront parties, et il n'y aura personne au bureau. Ce guide explique quoi offrir, combien dépenser, et quelles dates retenir.</p>

<h2>Les dates de 2027</h2>

<table>
<thead>
<tr><th>Date</th><th>Ce que c'est</th><th>Ce que cela change pour un cadeau</th></tr>
</thead>
<tbody>
<tr><td>Fin janvier</td><td>Le bon moment pour se décider</td><td>Tout le choix, et le temps de demander quelque chose sur mesure</td></tr>
<tr><td>Vendredi 12 février</td><td>Dernier jour de travail avant le congé</td><td>Le jour pour livrer à un bureau</td></tr>
<tr><td>Samedi 13 février</td><td>La « Galentine »</td><td>Les cadeaux entre amies</td></tr>
<tr><td>Dimanche 14 février</td><td>La Saint-Valentin</td><td>Livrez à une adresse résidentielle</td></tr>
<tr><td>Lundi 15 février</td><td>Jour de la Famille en Ontario</td><td>Bien des gens s'absentent pour le congé, alors informez-vous d'abord</td></tr>
</tbody>
</table>

<h2>Ce qui fait un bon cadeau de la Saint-Valentin</h2>

<p>Il doit montrer que vous connaissez la personne. C'est le seul critère, et c'est pourquoi une douzaine de roses rouges achetées à la dernière minute peut compter moins qu'une boîte des biscuits exacts qu'elle s'achète elle-même.</p>

<p>Trois choses aident. Choisissez quelque chose qui se partage, parce que le meilleur moment de la journée est l'heure que vous passerez ensemble autour. Choisissez selon ses goûts à elle ou à lui, et non selon ceux de la fête : tout le monde n'aime pas le rouge, les cœurs ou le chocolat au lait. Et écrivez la carte vous-même. Un poème imprimé avec votre nom dessous ne dit pas grand-chose.</p>

<p>Un panier-cadeau convient à la journée pour la première raison. C'est une soirée dans une boîte : quelque chose à manger, quelque chose à boire, parfois une bougie. Notre <a href="/fr/occasions/valentines">collection Saint-Valentin</a> est le bon endroit pour commencer.</p>

<h2>Des idées selon l'étape de la relation</h2>

<h3>Une relation toute neuve</h3>

<p>Si vous vous fréquentez depuis quelques semaines ou quelques mois, le risque est d'en faire trop. Un gros cadeau met du poids sur quelque chose qui est encore léger. Restez dans le petit et le facile à apprécier : du bon <a href="/fr/category/chocolate">chocolat</a>, ou un panier modeste à partager sur le divan. Gardez les bijoux et les grandes déclarations pour plus tard. La carte peut être chaleureuse sans rien promettre.</p>

<h3>Ensemble depuis quelques années</h3>

<p>Vous connaissez maintenant ses habitudes, alors servez-vous-en. Quel thé boit-elle, qu'est-ce qu'il grignote à neuf heures le soir, qu'est-ce qu'ils ne s'achètent jamais? Un panier construit autour de la réponse vaut mieux que n'importe quoi avec un cœur dessus. Les <a href="/fr/recipients/couples">paniers pour couples</a> sont faits pour deux personnes et une soirée.</p>

<h3>Mariés depuis longtemps</h3>

<p>Après vingt ans, la journée est facile à sauter, et c'est la raison de ne pas le faire. Le cadeau n'a pas besoin d'être gros. Il doit être voulu : livré, et non ramassé en revenant du travail, avec une carte qui mentionne quelque chose que vous seuls connaissez. Si votre anniversaire de mariage est proche de février, gardez les deux séparés et donnez à chacun son cadeau. Notre guide des <a href="/fr/guides/anniversary-gift-ideas-by-year">cadeaux d'anniversaire de mariage par année</a> vous aidera pour l'autre.</p>

<h3>Si vous comptez faire la grande demande</h3>

<p>La Saint-Valentin est l'une des journées les plus populaires de l'année pour cela. Si c'est votre projet, le rôle du cadeau est de préparer le décor et de laisser toute la place à la bague. La <a href="/fr/occasions/proposal">collection demande en mariage</a> a été composée pour cela, et nous serons heureux de vous aider avec les détails si vous <a href="/fr/contact">nous écrivez</a>.</p>

<h2>Pour elle et pour lui</h2>

<p>Pour elle, l'erreur courante est d'acheter ce que la vitrine propose. Pensez à ce qu'elle fait d'une soirée libre. Si la réponse est un bain et un livre, regardez les <a href="/fr/category/spa-wellness">paniers spa et bien-être</a>, et lisez notre <a href="/fr/guides/spa-gift-hamper-guide-what-to-send">guide des paniers spa</a> avant de choisir un parfum. Si la réponse est un film et quelque chose de sucré, prenez du chocolat. D'autres idées se trouvent dans les <a href="/fr/recipients/for-her">cadeaux pour elle</a>.</p>

<p>Pour lui, les magasins n'offrent pas grand-chose en février, à part des bas à motifs de cœurs. La nourriture est une meilleure voie : des collations salées, du bon café, du chocolat noir, quelque chose qu'il ne s'achèterait pas. Les hommes reçoivent des cadeaux à la Saint-Valentin bien moins souvent qu'ils en offrent, et c'est pourquoi celui-là reste en mémoire. Parcourez les <a href="/fr/recipients/for-him">cadeaux pour lui</a>.</p>

<h2>Des fleurs, et quelque chose qui dure plus longtemps</h2>

<p>Les roses sont le cadeau de la journée, et il n'y a rien de mal à cela. Elles ont toutefois deux limites. Elles sont fanées en une semaine, et le 14 février, tout le monde en envoie.</p>

<p>Si vous tenez aux fleurs, accompagnez-les de quelque chose qui reste. Certains de nos paniers réunissent des fleurs fraîches et du chocolat ou des produits de spa, et il y a des bouquets au rayon <a href="/fr/category/flowers">fleurs</a>. Tout ce qui contient des fleurs fraîches demande deux jours de préavis : commandez donc au plus tard le vendredi 12 février pour une livraison le 14, et plus tôt si vous le pouvez.</p>

<p>Nous réalisons aussi quelques présentations sur commande, comme un <a href="/fr/custom-basket?style=chocolate-roses-box">coffret chocolats et roses</a> et un <a href="/fr/custom-basket?style=rose-bouquet-gift">bouquet de roses avec un cadeau caché</a>. Chacune fait l'objet d'une soumission et se construit à partir de ce que vous nous dites de la personne. Faites votre demande avant la fin de janvier pour que nous ayons le temps de nous entendre sur les détails.</p>

<h2>La « Galentine » et les cadeaux entre amies</h2>

<p>La « Galentine » se fête le 13 février, la veille, et elle est pour les amies. Elle est née d'une blague dans une comédie télévisée et s'est changée en vraie habitude, parce qu'elle répond à un vrai besoin : bien des gens aimeraient qu'on pense à eux le 14 et ne sont pas en couple.</p>

<p>Un petit panier pour une amie proche, une sœur ou une mère qui vit seule fait beaucoup de bien au milieu de février. Gardez la carte légère. Les <a href="/fr/recipients/a-friend">cadeaux pour une amie ou un ami</a> ont la bonne taille. Si la personne a eu une année difficile, les <a href="/fr/occasions/thinking-of-you">paniers « je pense à toi »</a> conviendront peut-être mieux que n'importe quoi de rose.</p>

<h2>Quand vous habitez deux villes différentes</h2>

<p>Pour les couples qui vivent à distance, le cadeau doit porter toute la journée. Commandez-le pour qu'il arrive le 14, ou le vendredi 12 s'il part par messager, et prévoyez un appel vidéo au moment où il sera ouvert. Certains couples commandent le même panier pour chaque adresse et les ouvrent ensemble à l'écran.</p>

<p>Si vous vivez à l'étranger et que votre moitié est dans la région de Toronto, vous pouvez commander de partout et payer par carte. Notre guide pour <a href="/fr/guides/send-a-gift-to-canada-from-usa-uk-abroad">envoyer un cadeau au Canada depuis l'étranger</a> traite des fuseaux horaires et des adresses.</p>

<h2>Au travail</h2>

<p>Au bureau, la Saint-Valentin est une affaire de reconnaissance, et elle devrait le rester. Une boîte de gâteries à partager pour une équipe le vendredi 12 est bienvenue. Un cadeau personnel d'un gestionnaire à un seul employé ne l'est pas, si bonne que soit l'intention. Si vous voulez remercier votre personnel, envoyez la même chose à tout le monde. Les <a href="/fr/recipients/employees">cadeaux pour les employés</a> sont un point de départ, et pour plusieurs adresses, vous pouvez <a href="/fr/corporate/quote">demander une soumission</a>.</p>

<h2>Combien dépenser</h2>

<p>Il n'y a pas de bon montant, mais il y a une règle : vous devriez être tous les deux à peu près dans la même fourchette. Un cadeau beaucoup plus gros que celui qu'on reçoit en retour gêne les deux personnes. Pour une relation toute neuve, dépensez ce que vous mettriez pour un bon souper pour une personne. Pour un couple établi, le montant compte moins que la preuve qu'on y a pensé, et un petit cadeau avec une bonne carte vaut mieux qu'un cadeau cher sans carte. Si le budget est serré après les Fêtes, dites-le-vous et fixez une limite. Bien des couples le font.</p>

<h2>Quoi écrire sur la carte</h2>

<ul>
<li>« Trois mois déjà, et je suis bien content d'avoir dit oui à ce café. »</li>
<li>« Tu es encore la personne avec qui je préfère ne rien faire. »</li>
<li>« Vingt-deux ans, et je te choisirais encore dimanche. »</li>
<li>« J'aimerais être là. Ouvre ceci à huit heures, je t'appelle. »</li>
<li>« Joyeuse Galentine. Tu es ce que cet emploi m'a donné de mieux. »</li>
</ul>

<p>Servez-vous d'un détail qui vous appartient à tous les deux. D'autres conseils se trouvent dans <a href="/fr/guides/what-to-write-in-a-gift-message">quoi écrire dans un message de cadeau</a>.</p>

<h2>Quand commander pour une livraison dans le Grand Toronto</h2>

<p>Nous livrons en main propre à Mississauga, à Toronto et dans le Grand Toronto. Dans la plus grande partie de la région, une commande passée avant midi peut partir le jour même, et une commande passée avant 19 h peut partir le lendemain. Les bouquets et les paniers avec des fleurs fraîches demandent deux jours, tout comme les commandes de trois paniers ou plus.</p>

<p>Vous choisissez votre date de livraison à la caisse : rien ne vous empêche donc de commander en janvier pour le 14. La caisse n'affiche que les jours où nous livrons, et les journées autour de la Saint-Valentin se remplissent. Trois points à retenir cette année :</p>

<ul>
<li>Si le cadeau va à un lieu de travail, choisissez le vendredi 12 février. Le bureau sera fermé le 14, et encore le jour de la Famille.</li>
<li>S'il va à une maison, vérifiez que la personne y sera. Un long congé, c'est le moment où les gens partent.</li>
<li>Les cadeaux destinés au reste de l'Ontario et du Canada partent par messager et prennent quelques jours ouvrables. Commandez-les dans la première semaine de février. Tous les paniers ne peuvent pas voyager par messager, et chaque page de produit indique ceux qui le peuvent.</li>
</ul>

<p>Les frais et les délais pour un code postal donné sont sur la <a href="/fr/delivery">page de livraison</a>, et les heures limites sont expliquées dans le <a href="/fr/guides/same-day-gift-delivery-mississauga-toronto-gta">guide de la livraison le jour même</a>.</p>

<h2>Questions fréquentes</h2>

<h3>Quand faut-il commander un cadeau de la Saint-Valentin?</h3>

<p>Avant la fin de janvier si vous voulez le plus grand choix ou quelque chose sur mesure. Au plus tard le vendredi 12 février pour tout ce qui contient des fleurs fraîches. La livraison le jour même est possible dans la plus grande partie du Grand Toronto pour les commandes passées avant midi, les jours que la caisse propose.</p>

<h3>Puis-je commander maintenant et faire livrer le 14?</h3>

<p>Oui. Choisissez la date à la caisse. Le cadeau est préparé pour cette journée-là, et non pour le jour de la commande.</p>

<h3>Vos paniers de la Saint-Valentin contiennent-ils du vin ou du champagne?</h3>

<p>Non. Aucun de nos paniers ne contient de vin, de bière ou de spiritueux. Certains comprennent une boisson pétillante sans alcool, et la page de chaque produit en donne le contenu.</p>

<h3>Quoi offrir à quelqu'un qu'on vient tout juste de commencer à fréquenter?</h3>

<p>Quelque chose de petit qui se partage : du chocolat, ou un panier modeste pour une soirée à la maison. Gardez les grands gestes pour l'an prochain.</p>

<h3>Est-il trop tard le 14 même?</h3>

<p>Pas toujours. Si la caisse propose la livraison le jour même pour l'adresse, commandez avant midi. Sinon, envoyez le cadeau pour le lundi avec une carte qui l'avoue. Un cadeau en retard et sincère vaut mieux que rien du tout.</p>

<p>Jetez un œil à la <a href="/fr/occasions/valentines">collection Saint-Valentin</a> ou à <a href="/fr/baskets">tous les paniers-cadeaux</a>, et choisissez pendant que vous avez encore le temps d'y penser.</p>`,
  },
};
