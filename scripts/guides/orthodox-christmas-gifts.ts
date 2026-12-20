import type { GuideSeed } from "./types";

/**
 * The holiday-season guide gives Orthodox Christmas two paragraphs. The
 * searches are their own thing ("Orthodox Christmas gifts", "Serbian Christmas
 * gift", "Coptic Christmas gift", "what to bring to Orthodox Christmas Eve
 * dinner"), and Mississauga is in the middle of the communities that keep the
 * day: it is the seat of a Coptic diocese and has large Serbian, Ukrainian,
 * Russian, Macedonian, Ethiopian and Eritrean populations nearby.
 *
 * Dated for 2027. Rewrite the table and every weekday each December, in both
 * locales, then re-seed with `--write --force --only=<slug>`. Christmas Eve is
 * Wednesday 6 January, Christmas Day Thursday 7 January, Julian New Year
 * Thursday 14 January, Theophany Tuesday 19 January. The three Serbian
 * Sundays (Detinjci, Materice, Oci) are 20 and 27 December 2026 and
 * 3 January 2027.
 *
 * Facts checked 20 Dec 2026 and kept to what is broadly true across sources:
 * - Who keeps 7 January: Russian, Serbian, Georgian, Macedonian and Jerusalem
 *   churches, plus the Coptic, Ethiopian and Eritrean churches. Greek,
 *   Romanian, Bulgarian and Antiochian churches keep 25 December. The Armenian
 *   Apostolic Church keeps 6 January.
 * - Ukrainians: the Orthodox Church of Ukraine and the Ukrainian Greek
 *   Catholic Church moved to 25 December in 2023, and the Ukrainian Orthodox
 *   Church of Canada adopted the revised calendar the same year. Families
 *   differ, so the guide says ask.
 * - The fast: 40 days from 28 November in the Slavic churches, 43 days from
 *   25 November in the Coptic, Ethiopian and Eritrean churches. No meat, dairy
 *   or eggs; rules on fish, oil and wine vary, so the guide does not list them.
 * - Serbian gift-giving falls on the three Sundays before Christmas, Russian
 *   on New Year's Eve, and Ethiopian Genna has little gift-giving at all. That
 *   is why the advice is "bring something for the table".
 *
 * We do not make kutia, česnica, kahk or injera, and the guide says so, the
 * same stance as the Diwali and Lohri guides. Alcohol wording follows the
 * owner's rule ("no wine, beer or spirits", confectionery exception stated).
 * Delivery lines follow the owner's rules (noon same-day in most of the GTA,
 * 7 pm for next day, flowers two days). No product names and no prices.
 */
export const orthodoxChristmasGifts: GuideSeed = {
  slug: "orthodox-christmas-gifts-january-7-gta",
  category: "SEASONAL",
  readMinutes: 8,
  featured: false,
  title: {
    en: "Orthodox Christmas gifts: what to give and what to bring on 7 January 2027",
    fr: "Cadeaux du Noël orthodoxe : quoi offrir et quoi apporter le 7 janvier 2027",
  },
  excerpt: {
    en: "Orthodox Christmas falls on Thursday 7 January 2027. Who keeps the date, why the fast decides what you send and when, what to bring to a Serbian, Ukrainian, Russian, Coptic or Ethiopian home, the greetings for the card, and delivery in Mississauga, Toronto and the GTA.",
    fr: "Le Noël orthodoxe tombe le jeudi 7 janvier 2027. Qui observe cette date, pourquoi le jeûne décide de ce qu'on envoie et quand, quoi apporter dans un foyer serbe, ukrainien, russe, copte ou éthiopien, les vœux pour la carte, et la livraison à Mississauga, à Toronto et dans le Grand Toronto.",
  },
  seoTitle: {
    en: "Orthodox Christmas Gifts 2027: What to Give on 7 January",
    fr: "Cadeaux du Noël orthodoxe 2027 : quoi offrir le 7 janvier",
  },
  seoDescription: {
    en: "Orthodox Christmas is Thursday 7 January 2027. Gift ideas for Serbian, Ukrainian, Russian, Coptic and Ethiopian families, what to send during the fast, greetings for the card, and gift basket delivery in Mississauga and the GTA.",
    fr: "Le Noël orthodoxe est le jeudi 7 janvier 2027. Idées de cadeaux pour les familles serbes, ukrainiennes, russes, coptes et éthiopiennes, quoi envoyer pendant le jeûne, vœux pour la carte et livraison de paniers à Mississauga et dans le Grand Toronto.",
  },
  body: {
    en: `<p>By the first week of January most of the GTA has taken the tree down. In a good many homes in Mississauga, Etobicoke, Scarborough and Oakville the main event has not happened yet. Serbian, Russian, Macedonian, Georgian, Coptic, Ethiopian and Eritrean families keep Christmas on 7 January, and a fair number of Ukrainian families do as well. Mississauga is the seat of a Coptic Orthodox diocese, so the city has more of these households than most.</p>

<p>If you have been invited to one of those tables, or you work beside someone who will be at church late on the 6th, this guide covers what to give, when to send it, and what to write.</p>

<h2>The dates in 2027</h2>

<table>
<thead>
<tr><th>Day</th><th>Date</th><th>What happens</th></tr>
</thead>
<tbody>
<tr><td>Christmas Eve</td><td>Wednesday 6 January</td><td>The last day of the fast. A meatless supper in Slavic homes, and church late into the night for Coptic, Ethiopian and Eritrean families</td></tr>
<tr><td>Christmas Day</td><td>Thursday 7 January</td><td>Morning liturgy, then the feast and visits</td></tr>
<tr><td>Julian New Year</td><td>Thursday 14 January</td><td>Serbian New Year, and Old New Year in Russian and some Ukrainian homes</td></tr>
<tr><td>Theophany</td><td>Tuesday 19 January</td><td>The blessing of the waters. Timkat for Ethiopian and Eritrean families</td></tr>
</tbody>
</table>

<p>The date is the same Christmas, counted on an older calendar. These churches keep the Julian calendar for feast days, and it currently runs thirteen days behind the one on the wall, so 25 December lands on 7 January.</p>

<h2>Who keeps 7 January, and who does not</h2>

<p>Not every Orthodox family does, and it is worth knowing before you send anything. Greek, Romanian, Bulgarian and Antiochian churches moved to 25 December during the last century. Armenian families keep 6 January.</p>

<p>Ukrainian families are the ones to ask. The main churches in Ukraine moved Christmas to 25 December in 2023, and the Ukrainian Orthodox Church of Canada changed its calendar the same year. Plenty of people who grew up with Sviat Vechir on 6 January still set that table at home, and some now keep both. A simple "which Christmas does your family keep?" is a welcome question, and nobody minds being asked.</p>

<h2>Gifts are not the centre of this Christmas</h2>

<p>This is the part that surprises people who know only the December version. In most of these traditions, presents belong to a different day.</p>

<ul>
<li>In Serbian homes, gifts are exchanged on the three Sundays before Christmas: Detinjci, Materice and Oci, the days of children, mothers and fathers. This season they fall on 20 December, 27 December and 3 January.</li>
<li>In Russian homes, the presents come at New Year, and Christmas is kept for church and the family table.</li>
<li>Ukrainian children traditionally get their gifts from St. Nicholas in December.</li>
<li>Ethiopian and Eritrean Genna has very little gift-giving. New clothes for the children are the usual custom.</li>
</ul>

<p>What this means for a guest or a friend is simple. You are not expected to arrive with wrapped presents for everyone. You are expected not to arrive with empty hands. Bring something for the household: food for the table, something sweet for the days of visiting that follow, or a small thing for the children.</p>

<h2>The fast decides what you send, and when</h2>

<p>Observant families fast before Christmas. In the Slavic churches the fast runs for forty days from 28 November. In the Coptic, Ethiopian and Eritrean churches it is forty-three days from 25 November. The details differ from one church to the next, but the core is the same everywhere: no meat, no dairy and no eggs until the feast.</p>

<p>That has a practical effect on a gift basket. Milk chocolate, butter biscuits and cheese are all off the menu until the 7th. A box that arrives on the 28th of December is not unwelcome, but it will sit on the sideboard for ten days with the children looking at it.</p>

<p>So you have two choices. Time the gift for the 6th or 7th, when everything in it can go straight onto the table. Or, if you are sending earlier, choose things that suit the fast: tea, coffee, nuts, dried fruit, honey, jam, and dark chocolate made without milk. Our <a href="/category/coffee-tea">coffee and tea</a> baskets are the easiest fit. If you want to know exactly what is in a basket before you order, <a href="/contact">ask us</a>. Each one is packed by hand, so we can tell you.</p>

<p>Christmas Eve itself is the strictest day. In many homes nobody eats until the first star is out. If you are a guest at that supper, bring something that keeps to the fast, and save the chocolate for the next day.</p>

<h2>What to bring, home by home</h2>

<p>We should be plain about what we are not. We do not bake česnica or kahk, and we do not make kutia or injera. Those come from the family's own kitchen or from the bakery they have used for years. A basket sits beside them. It feeds the visitors who come through over the following days, and it is the part you can send when you cannot be in the room.</p>

<h3>A Serbian home</h3>

<p>Christmas Eve is Badnji dan, named for the badnjak, the oak branch brought into the house. On Christmas morning the family breaks the česnica, a round loaf with a coin baked into it, and whoever finds the coin is said to have luck for the year. The first visitor through the door that morning is the položajnik, who is thought to bring the household its fortune and is given a gift by the hosts for doing so. If you have been asked to come early on the 7th, that may be you.</p>

<p>Bring something for the table and the coffee afterwards. Christmas Day is a feast with roast meat at the centre, so sweets, chocolate and good coffee are all welcome once the fast is over. The <a href="/category/gourmet">gourmet baskets</a> suit a house that will have people in and out for three days.</p>

<h3>A Ukrainian home</h3>

<p>The Christmas Eve meal is Sviat Vechir, the Holy Supper: twelve meatless dishes, one for each apostle, starting with kutia, a dish of wheat, poppy seeds and honey. A sheaf of wheat called the didukh stands in the corner, and carollers may come to the door.</p>

<p>For the supper itself, bring something that keeps to the fast. Honey, nuts, dried fruit and tea all belong on that table already. For Christmas Day and the visits after it, a basket of sweets and biscuits is a good choice, and our <a href="/recipients/family">gifts for family</a> are sized for a full house.</p>

<h3>A Russian home</h3>

<p>Christmas in Russian homes is quieter than New Year. The gifts and the big party were a week ago, and the 7th is for church and a family meal. A modest gift is right here: tea, which is served at every visit, and something sweet to go with it. A large showy basket would be out of step with the day.</p>

<h3>A Coptic home</h3>

<p>Coptic families go to church on the evening of the 6th, and the liturgy runs past midnight. They come home and break the fast in the small hours, traditionally with fatta, a dish of rice, bread and meat. Christmas Day is for visiting relatives, and trays of kahk, the sugar-dusted biscuits, go from house to house.</p>

<p>Sweets and <a href="/category/chocolate">chocolate</a> fit that round of visits well. Time the delivery for the 6th during the day or the afternoon of the 7th. Nobody will be home late on the 6th, and nobody will be awake early on the 7th.</p>

<h3>An Ethiopian or Eritrean home</h3>

<p>Genna, or Lidet, follows a night at church with everyone dressed in white. The feast afterwards is doro wat, a spiced chicken stew served on injera, and then coffee, roasted and brewed in front of the guests. The coffee ceremony is made with green beans roasted at home, so a coffee basket is not a substitute for it. What goes with the coffee is the better gift: biscuits, sweets and snacks to pass around while it is poured.</p>

<h2>If the family avoids alcohol</h2>

<p>None of our baskets contains wine, beer or spirits, so nothing here will clash with the fast or with a household that does not drink. A few include chocolates made with ice wine or a liqueur filling. Tell us if that matters and we will point you to one without.</p>

<h2>For a colleague or a client</h2>

<p>The 7th is not a public holiday in Canada, and people who keep it usually take the day off or come in tired after a late night at church. A card on their desk that says "Merry Christmas" in January tells them somebody was paying attention. If several people on a team celebrate, a shared basket in the break room on the 8th works well, once the fast is over and everyone is back. The <a href="/recipients/employees">gifts for employees</a> are a starting point, and for several addresses you can <a href="/corporate/quote">ask for a quote</a>.</p>

<h2>What to write on the card</h2>

<p>The traditional greetings are a call and a reply, and using one will be noticed. You write the first half. The family answers with the second.</p>

<ul>
<li>Serbian: "Hristos se rodi!" The reply is "Vaistinu se rodi!" It means "Christ is born" and "Indeed he is born".</li>
<li>Ukrainian: "Khrystos narodyvsia!" The reply is "Slavimo Yoho!", which means "Let us glorify him".</li>
<li>Russian: "S Rozhdestvom!", which is simply "Merry Christmas".</li>
<li>Coptic families from Egypt: "Eid Milad Majid", a glorious feast of the birth.</li>
<li>Ethiopian: "Melkam Genna", a good Christmas.</li>
</ul>

<p>If you are unsure of the spelling, "Merry Christmas to you and your family" on 7 January does the same job. There is more help with wording in <a href="/guides/what-to-write-in-a-gift-message">what to write in a gift message</a>.</p>

<h2>Delivery for 6 and 7 January</h2>

<p>We deliver by hand in <a href="/delivery/mississauga">Mississauga</a>, <a href="/delivery/toronto">Toronto</a>, <a href="/delivery/etobicoke">Etobicoke</a>, <a href="/delivery/oakville">Oakville</a>, <a href="/delivery/brampton">Brampton</a> and the rest of the Greater Toronto Area. In most of the GTA an order placed before noon can go out the same day, and an order placed before 7 pm can go out the next. Bouquets and baskets with fresh flowers need two days.</p>

<p>Tuesday the 5th and Wednesday the 6th are the safest delivery days. The household is at home cooking, and the basket is ready for Thursday. If you choose the 7th, expect the family to be at church in the morning. Gifts for the rest of Ontario and Canada travel by courier and take a few business days, so order those before the new year. Not every basket can travel by courier, and each product page says which can. Fees and dates for any postal code are on the <a href="/delivery">delivery page</a>.</p>

<p>If you are ordering from Serbia, Ukraine, Egypt or anywhere else abroad for family here, you can pay by card from any country. The steps are in our guide to <a href="/guides/send-a-gift-to-canada-from-usa-uk-abroad">sending a gift to Canada from abroad</a>.</p>

<h2>Common questions</h2>

<h3>Do people exchange gifts at Orthodox Christmas?</h3>

<p>Less than at Christmas on 25 December. In several traditions the presents are given on other days, and the 7th is for church and the family meal. A gift for the household is always welcome.</p>

<h3>Can I send a chocolate basket before 7 January?</h3>

<p>You can, but an observant family will not open the milk chocolate until the fast ends. Send it for the 6th or 7th, or choose tea, coffee, nuts and dried fruit if it has to arrive earlier.</p>

<h3>Is it too late after the 7th?</h3>

<p>No. Visiting goes on for days, Serbian New Year is on the 14th, and the season runs to Theophany on the 19th. A basket in the second week of January arrives when the house is still full.</p>

<h3>Do all Orthodox Christians celebrate on 7 January?</h3>

<p>No. Greek, Romanian and Bulgarian families keep 25 December, Armenian families keep 6 January, and Ukrainian families are split between the two dates. Ask.</p>

<p>For the other dates of the season, see our guide to <a href="/guides/holiday-gift-hampers-hanukkah-new-year-orthodox-christmas">holiday gifts beyond Christmas Day</a>. When you are ready, browse <a href="/baskets">all gift baskets</a>, or <a href="/contact">write to us</a> with a question about what is inside one.</p>`,

    fr: `<p>Dès la première semaine de janvier, la plupart des maisons du Grand Toronto ont rangé le sapin. Dans bien des foyers de Mississauga, d'Etobicoke, de Scarborough et d'Oakville, la fête principale n'a pas encore eu lieu. Les familles serbes, russes, macédoniennes, géorgiennes, coptes, éthiopiennes et érythréennes célèbrent Noël le 7 janvier, tout comme bon nombre de familles ukrainiennes. Mississauga est le siège d'un diocèse copte orthodoxe, et la ville compte plus de ces foyers que la plupart des autres.</p>

<p>Si vous êtes invité à l'une de ces tables, ou si vous travaillez avec quelqu'un qui sera à l'église tard le 6, ce guide explique quoi offrir, quand l'envoyer et quoi écrire.</p>

<h2>Les dates en 2027</h2>

<table>
<thead>
<tr><th>Jour</th><th>Date</th><th>Ce qui se passe</th></tr>
</thead>
<tbody>
<tr><td>Veille de Noël</td><td>Le mercredi 6 janvier</td><td>Dernier jour du jeûne. Un souper sans viande dans les foyers slaves, et l'église jusque tard dans la nuit pour les familles coptes, éthiopiennes et érythréennes</td></tr>
<tr><td>Jour de Noël</td><td>Le jeudi 7 janvier</td><td>La liturgie du matin, puis le festin et les visites</td></tr>
<tr><td>Nouvel An julien</td><td>Le jeudi 14 janvier</td><td>Le Nouvel An serbe, et le « vieux Nouvel An » dans les foyers russes et certains foyers ukrainiens</td></tr>
<tr><td>Théophanie</td><td>Le mardi 19 janvier</td><td>La bénédiction des eaux. Timkat pour les familles éthiopiennes et érythréennes</td></tr>
</tbody>
</table>

<p>C'est le même Noël, compté selon un calendrier plus ancien. Ces Églises suivent le calendrier julien pour les fêtes, et il a aujourd'hui treize jours de retard sur celui qui est accroché au mur. Le 25 décembre tombe donc le 7 janvier.</p>

<h2>Qui célèbre le 7 janvier, et qui ne le fait pas</h2>

<p>Toutes les familles orthodoxes ne le font pas, et il vaut mieux le savoir avant d'envoyer quoi que ce soit. Les Églises grecque, roumaine, bulgare et antiochienne sont passées au 25 décembre au cours du siècle dernier. Les familles arméniennes célèbrent le 6 janvier.</p>

<p>Pour les familles ukrainiennes, il faut poser la question. Les principales Églises d'Ukraine ont déplacé Noël au 25 décembre en 2023, et l'Église orthodoxe ukrainienne du Canada a changé de calendrier la même année. Bien des gens qui ont grandi avec le Sviat Vetchir du 6 janvier dressent encore cette table à la maison, et certains fêtent maintenant les deux. Un simple « quel Noël fêtez-vous dans votre famille? » est bien reçu, et personne ne s'en offusque.</p>

<h2>Les cadeaux ne sont pas au centre de ce Noël</h2>

<p>C'est ce qui étonne ceux qui ne connaissent que la version de décembre. Dans la plupart de ces traditions, les cadeaux appartiennent à un autre jour.</p>

<ul>
<li>Dans les foyers serbes, on s'offre des cadeaux les trois dimanches avant Noël : Detinjci, Materice et Oci, les jours des enfants, des mères et des pères. Cette saison, ils tombent le 20 décembre, le 27 décembre et le 3 janvier.</li>
<li>Dans les foyers russes, les cadeaux arrivent au Nouvel An, et Noël est réservé à l'église et à la table familiale.</li>
<li>Les enfants ukrainiens reçoivent traditionnellement leurs cadeaux de saint Nicolas, en décembre.</li>
<li>Le Genna éthiopien et érythréen compte très peu de cadeaux. La coutume, ce sont des vêtements neufs pour les enfants.</li>
</ul>

<p>Pour un invité ou un ami, la conclusion est simple. On ne s'attend pas à ce que vous arriviez avec un cadeau emballé pour chacun. On s'attend à ce que vous n'arriviez pas les mains vides. Apportez quelque chose pour la maisonnée : de quoi garnir la table, une douceur pour les jours de visites qui suivent, ou une petite chose pour les enfants.</p>

<h2>Le jeûne décide de ce qu'on envoie, et du moment</h2>

<p>Les familles pratiquantes jeûnent avant Noël. Dans les Églises slaves, le jeûne dure quarante jours à partir du 28 novembre. Dans les Églises copte, éthiopienne et érythréenne, il dure quarante-trois jours à partir du 25 novembre. Les détails varient d'une Église à l'autre, mais l'essentiel est partout le même : ni viande, ni produits laitiers, ni œufs jusqu'à la fête.</p>

<p>Cela change quelque chose pour un panier-cadeau. Le chocolat au lait, les biscuits au beurre et le fromage sont tous exclus jusqu'au 7. Une boîte qui arrive le 28 décembre n'est pas mal reçue, mais elle restera dix jours sur le buffet sous le regard des enfants.</p>

<p>Vous avez donc deux choix. Faites livrer le cadeau le 6 ou le 7, quand tout ce qu'il contient peut aller directement sur la table. Ou, si vous envoyez plus tôt, choisissez ce qui respecte le jeûne : thé, café, noix, fruits séchés, miel, confiture et chocolat noir sans lait. Nos paniers <a href="/fr/category/coffee-tea">café et thé</a> sont le choix le plus simple. Si vous voulez savoir exactement ce que contient un panier avant de commander, <a href="/fr/contact">demandez-le-nous</a>. Chacun est préparé à la main, alors nous pouvons vous le dire.</p>

<p>La veille de Noël est le jour le plus strict. Dans bien des foyers, personne ne mange avant que la première étoile paraisse. Si vous êtes invité à ce souper, apportez quelque chose qui respecte le jeûne et gardez le chocolat pour le lendemain.</p>

<h2>Quoi apporter, foyer par foyer</h2>

<p>Disons clairement ce que nous ne sommes pas. Nous ne faisons ni česnica ni kahk, ni koutia ni injera. Tout cela vient de la cuisine de la famille ou de la boulangerie qu'elle fréquente depuis des années. Un panier se place à côté. Il nourrit les visiteurs qui passent dans les jours suivants, et c'est la part que vous pouvez envoyer quand vous ne pouvez pas être là.</p>

<h3>Un foyer serbe</h3>

<p>La veille de Noël s'appelle Badnji dan, du nom du badnjak, la branche de chêne qu'on fait entrer dans la maison. Le matin de Noël, la famille rompt la česnica, un pain rond dans lequel on a caché une pièce, et celui qui trouve la pièce aura de la chance toute l'année, dit-on. Le premier visiteur à franchir la porte ce matin-là est le položajnik : on croit qu'il apporte la bonne fortune au foyer, et les hôtes lui remettent un cadeau pour cela. Si on vous a demandé de venir tôt le 7, c'est peut-être vous.</p>

<p>Apportez quelque chose pour la table et pour le café qui suit. Le jour de Noël est un festin avec un rôti au centre : les douceurs, le chocolat et le bon café sont donc tous bienvenus une fois le jeûne terminé. Les <a href="/fr/category/gourmet">paniers gourmets</a> conviennent à une maison où l'on entre et sort pendant trois jours.</p>

<h3>Un foyer ukrainien</h3>

<p>Le repas de la veille est le Sviat Vetchir, le Saint Souper : douze plats sans viande, un pour chaque apôtre, en commençant par la koutia, un plat de blé, de graines de pavot et de miel. Une gerbe de blé appelée didoukh se tient dans un coin, et des chanteurs de noëls peuvent frapper à la porte.</p>

<p>Pour le souper lui-même, apportez quelque chose qui respecte le jeûne. Le miel, les noix, les fruits séchés et le thé ont déjà leur place sur cette table. Pour le jour de Noël et les visites qui suivent, un panier de douceurs et de biscuits est un bon choix, et nos <a href="/fr/recipients/family">cadeaux pour la famille</a> sont pensés pour une maison pleine.</p>

<h3>Un foyer russe</h3>

<p>Dans les foyers russes, Noël est plus calme que le Nouvel An. Les cadeaux et la grande fête ont eu lieu une semaine plus tôt, et le 7 est consacré à l'église et à un repas en famille. Un cadeau modeste convient : du thé, qu'on sert à chaque visite, et quelque chose de sucré pour l'accompagner. Un gros panier voyant ne serait pas dans le ton de la journée.</p>

<h3>Un foyer copte</h3>

<p>Les familles coptes vont à l'église le soir du 6, et la liturgie se poursuit après minuit. Elles rentrent et rompent le jeûne au petit matin, traditionnellement avec la fatta, un plat de riz, de pain et de viande. Le jour de Noël se passe en visites chez la parenté, et des plateaux de kahk, des biscuits saupoudrés de sucre, vont d'une maison à l'autre.</p>

<p>Les douceurs et le <a href="/fr/category/chocolate">chocolat</a> s'accordent bien avec cette tournée de visites. Prévoyez la livraison le 6 pendant la journée ou l'après-midi du 7. Personne ne sera à la maison tard le 6, et personne ne sera réveillé tôt le 7.</p>

<h3>Un foyer éthiopien ou érythréen</h3>

<p>Genna, ou Lidet, suit une nuit à l'église où tout le monde est vêtu de blanc. Le festin qui suit est le doro wat, un ragoût de poulet épicé servi sur de l'injera, puis vient le café, torréfié et préparé devant les invités. La cérémonie du café se fait avec des grains verts torréfiés à la maison : un panier de café ne la remplace pas. Ce qui accompagne le café fait un meilleur cadeau : des biscuits, des douceurs et des collations à faire circuler pendant qu'on le verse.</p>

<h2>Si la famille évite l'alcool</h2>

<p>Aucun de nos paniers ne contient de vin, de bière ou de spiritueux. Rien ici ne heurtera donc le jeûne ni un foyer où l'on ne boit pas. Quelques-uns comprennent des chocolats faits avec du vin de glace ou fourrés à la liqueur. Dites-nous si cela compte, et nous vous en indiquerons un qui n'en a pas.</p>

<h2>Pour un collègue ou un client</h2>

<p>Le 7 n'est pas un jour férié au Canada. Ceux qui le célèbrent prennent habituellement congé, ou arrivent fatigués après une longue soirée à l'église. Une carte sur leur bureau qui dit « Joyeux Noël » en janvier leur montre que quelqu'un a fait attention. Si plusieurs personnes d'une équipe célèbrent, un panier à partager dans la salle de pause le 8 convient bien, une fois le jeûne terminé et tout le monde de retour. Les <a href="/fr/recipients/employees">cadeaux pour les employés</a> sont un point de départ, et pour plusieurs adresses vous pouvez <a href="/fr/corporate/quote">demander une soumission</a>.</p>

<h2>Quoi écrire sur la carte</h2>

<p>Les vœux traditionnels sont un appel et une réponse, et en employer un sera remarqué. Vous écrivez la première moitié. La famille répond par la seconde.</p>

<ul>
<li>En serbe : « Hristos se rodi! » La réponse est « Vaistinu se rodi! » Cela veut dire « Le Christ est né » et « En vérité, il est né ».</li>
<li>En ukrainien : « Khrystos narodyvsia! » La réponse est « Slavimo Yoho! », c'est-à-dire « Glorifions-le ».</li>
<li>En russe : « S Rojdestvom! », tout simplement « Joyeux Noël ».</li>
<li>Pour les familles coptes d'Égypte : « Eid Milad Majid », une glorieuse fête de la Nativité.</li>
<li>En amharique, pour une famille éthiopienne : « Melkam Genna », un bon Noël.</li>
</ul>

<p>Si vous doutez de l'orthographe, « Joyeux Noël à vous et à votre famille », écrit un 7 janvier, fait le même effet. D'autres conseils de rédaction se trouvent dans <a href="/fr/guides/what-to-write-in-a-gift-message">quoi écrire dans un message de cadeau</a>.</p>

<h2>La livraison pour les 6 et 7 janvier</h2>

<p>Nous livrons en main propre à <a href="/fr/delivery/mississauga">Mississauga</a>, à <a href="/fr/delivery/toronto">Toronto</a>, à <a href="/fr/delivery/etobicoke">Etobicoke</a>, à <a href="/fr/delivery/oakville">Oakville</a>, à <a href="/fr/delivery/brampton">Brampton</a> et dans le reste du Grand Toronto. Dans la plus grande partie de la région, une commande passée avant midi peut partir le jour même, et une commande passée avant 19 h peut partir le lendemain. Les bouquets et les paniers avec des fleurs fraîches demandent deux jours.</p>

<p>Le mardi 5 et le mercredi 6 sont les jours de livraison les plus sûrs. La famille est à la maison à cuisiner, et le panier est prêt pour le jeudi. Si vous choisissez le 7, attendez-vous à ce que la famille soit à l'église le matin. Les cadeaux destinés au reste de l'Ontario et du Canada partent par messager et prennent quelques jours ouvrables : commandez-les avant le Nouvel An. Tous les paniers ne peuvent pas voyager par messager, et chaque page de produit indique ceux qui le peuvent. Les frais et les dates pour un code postal donné sont sur la <a href="/fr/delivery">page de livraison</a>.</p>

<p>Si vous commandez de la Serbie, de l'Ukraine, de l'Égypte ou d'ailleurs à l'étranger pour de la famille d'ici, vous pouvez payer par carte à partir de n'importe quel pays. Les étapes sont dans notre guide pour <a href="/fr/guides/send-a-gift-to-canada-from-usa-uk-abroad">envoyer un cadeau au Canada depuis l'étranger</a>.</p>

<h2>Questions fréquentes</h2>

<h3>Échange-t-on des cadeaux au Noël orthodoxe?</h3>

<p>Moins qu'au Noël du 25 décembre. Dans plusieurs traditions, les cadeaux s'offrent d'autres jours, et le 7 est consacré à l'église et au repas de famille. Un cadeau pour la maisonnée est toujours bienvenu.</p>

<h3>Puis-je envoyer un panier de chocolats avant le 7 janvier?</h3>

<p>Oui, mais une famille pratiquante n'ouvrira pas le chocolat au lait avant la fin du jeûne. Faites-le livrer le 6 ou le 7, ou choisissez du thé, du café, des noix et des fruits séchés s'il doit arriver plus tôt.</p>

<h3>Est-il trop tard après le 7?</h3>

<p>Non. Les visites durent plusieurs jours, le Nouvel An serbe est le 14, et la saison va jusqu'à la Théophanie, le 19. Un panier dans la deuxième semaine de janvier arrive quand la maison est encore pleine.</p>

<h3>Tous les chrétiens orthodoxes célèbrent-ils le 7 janvier?</h3>

<p>Non. Les familles grecques, roumaines et bulgares fêtent le 25 décembre, les familles arméniennes le 6 janvier, et les familles ukrainiennes se partagent entre les deux dates. Posez la question.</p>

<p>Pour les autres dates de la saison, voyez notre guide des <a href="/fr/guides/holiday-gift-hampers-hanukkah-new-year-orthodox-christmas">cadeaux des Fêtes au-delà du jour de Noël</a>. Quand vous serez prêt, parcourez <a href="/fr/baskets">tous les paniers-cadeaux</a>, ou <a href="/fr/contact">écrivez-nous</a> si vous avez une question sur le contenu de l'un d'eux.</p>`,
  },
};
