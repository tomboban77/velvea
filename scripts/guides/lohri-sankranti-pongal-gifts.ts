import type { GuideSeed } from "./types";

/**
 * Mid-January is the second South Asian gifting moment of our year after
 * Diwali, and nothing on the site answered it: "Lohri gifts", "first Lohri
 * gift for baby / newly married couple", "Makar Sankranti gift hamper",
 * "Pongal gifts Toronto / Scarborough / Brampton". Same honest stance as the
 * Diwali guide: we do not make the festival sweets, and the hamper sits
 * beside them.
 *
 * Dated for 2027 and the dates move. Lohri is fixed on 13 January. Sankranti
 * and Thai Pongal follow the sun's entry into Capricorn, which in 2027 falls
 * on Thursday 14 January in Toronto (morning) and after sunset the same day in
 * India, so Indian calendars print Friday 15 January. The guide says both and
 * tells the reader to ask the family. Rewrite the table, the weekend dates and
 * every "2027" each December, in both locales, then re-seed with
 * `--write --force`.
 *
 * Customs are kept to what is broadly true (bonfire and first Lohri, til-gul,
 * kites, the pot boiling over, kolam, shagun in amounts ending in one) and the
 * time-zone line is arithmetic: noon in Toronto is 10:30 pm in India while
 * Ontario is on standard time.
 *
 * Alcohol wording follows the owner's rule: "no wine, beer or spirits", with
 * the confectionery exception stated because a strict household would want to
 * know. Delivery lines follow the owner's rules (noon same-day in most of the
 * GTA, 7 pm for next day, flowers two days). No product names and no prices.
 */
export const lohriSankrantiPongalGifts: GuideSeed = {
  slug: "lohri-makar-sankranti-pongal-gifts-gta",
  category: "SEASONAL",
  readMinutes: 8,
  featured: false,
  title: {
    en: "Lohri, Makar Sankranti and Pongal gifts in the GTA: what to send in January 2027",
    fr: "Cadeaux de Lohri, de Makar Sankranti et de Pongal dans le Grand Toronto : quoi offrir en janvier 2027",
  },
  excerpt: {
    en: "Three harvest festivals fall on 13 and 14 January 2027. The dates in the Toronto area, what each one celebrates, what to give for a baby's or a couple's first Lohri, the food questions to settle first, and how to have a gift delivered in Brampton, Mississauga, Scarborough or Markham.",
    fr: "Trois fêtes des récoltes tombent les 13 et 14 janvier 2027. Les dates dans la région de Toronto, ce que chacune célèbre, quoi offrir pour le premier Lohri d'un bébé ou d'un couple, les questions alimentaires à régler d'abord, et comment faire livrer un cadeau à Brampton, Mississauga, Scarborough ou Markham.",
  },
  seoTitle: {
    en: "Lohri, Makar Sankranti and Pongal Gifts 2027 in the GTA",
    fr: "Cadeaux de Lohri, Makar Sankranti et Pongal 2027 à Toronto",
  },
  seoDescription: {
    en: "Lohri is 13 January 2027; Makar Sankranti and Thai Pongal are 14 January in Toronto. Gift ideas for family, a first Lohri and the office, vegetarian checks, card wishes, and delivery in Brampton, Mississauga and the GTA.",
    fr: "Lohri est le 13 janvier 2027; Makar Sankranti et Thaï Pongal, le 14 janvier à Toronto. Idées de cadeaux pour la famille, un premier Lohri et le bureau, vérifications végétariennes, vœux et livraison à Brampton, Mississauga et dans le Grand Toronto.",
  },
  body: {
    en: `<p>Mid-January is a quiet stretch on most Canadian calendars. In Brampton, Mississauga, Scarborough and Markham it is one of the busiest weeks of the winter. Three harvest festivals arrive within two days of each other: Lohri for Punjabi families, Makar Sankranti across much of India, and Thai Pongal for Tamil households. All three mark the sun turning north and the days growing longer, and all three involve visits, sweets and something carried to the door.</p>

<p>This guide gives the dates for 2027, a short account of each festival, what makes a good gift, and how to have one delivered in the Toronto area, including when you are ordering from abroad.</p>

<h2>The dates in 2027</h2>

<table>
<thead>
<tr><th>Festival</th><th>Date in the Toronto area</th><th>Who celebrates</th></tr>
</thead>
<tbody>
<tr><td>Lohri</td><td>Wednesday 13 January, in the evening</td><td>Punjabi families, Sikh and Hindu</td></tr>
<tr><td>Makar Sankranti (Uttarayan)</td><td>Thursday 14 January</td><td>Families from Gujarat, Maharashtra, Karnataka, Telangana, Andhra Pradesh and across north India</td></tr>
<tr><td>Thai Pongal</td><td>Thursday 14 January</td><td>Tamil families from India and Sri Lanka</td></tr>
</tbody>
</table>

<p>One note on the 14th. Sankranti and Pongal follow the moment the sun enters Capricorn. In 2027 that moment falls on Thursday morning in Toronto and on Thursday night in India, so calendars printed in India show Friday 15 January, and some families here follow them. Temples and community groups often hold their celebrations on the weekend after, which is 16 and 17 January. If the day matters, ask the family which one they keep. Nobody minds the question.</p>

<p>January is also Tamil Heritage Month in Canada, recognised by the House of Commons in 2016. The Toronto area is home to one of the largest Tamil communities outside South Asia, and Pongal sits at the centre of the month.</p>

<h2>Lohri</h2>

<p>Lohri is a bonfire night. Family and neighbours gather after dark, walk around the fire and throw in sesame sweets, peanuts and popcorn, and there is singing and bhangra until late. It marks the end of the coldest part of the Punjabi winter. In Ontario the fire is often a small one, or the party moves indoors to a hall, but the food and the songs are the same.</p>

<p>The Lohri that matters most is a first one. A baby's first Lohri, and a couple's first Lohri after their wedding, are celebrated on a larger scale, with relatives invited and gifts expected. If you have been asked to one, treat it as you would a baby shower or a wedding reception: bring a gift for the child or the couple, and not only something for the table.</p>

<h2>Makar Sankranti</h2>

<p>Sankranti has many names and as many customs. In Gujarat it is Uttarayan, and the sky fills with kites. In Maharashtra people hand each other til-gul, small sweets of sesame and jaggery, with a phrase that means "take this sweet and speak sweetly". In Karnataka the mixture is called ellu-bella and is carried from house to house. Across the north, families cook khichdi and give to charity. What they share is sesame, jaggery and a visit.</p>

<h2>Thai Pongal</h2>

<p>Pongal is a thanksgiving for the harvest, held over four days, and Thai Pongal is the main one. The dish that gives the festival its name is rice cooked with milk and jaggery in a new pot until it boils over. That is the moment everyone waits for, because the overflow stands for plenty in the year ahead, and the household calls out "Pongalo Pongal!" when it happens. Doorsteps are decorated with kolam, patterns drawn in rice flour. Relatives visit, and children are given new clothes.</p>

<h2>What makes a good gift</h2>

<p>We should say plainly what we are not. We do not make rewri, gajak, til laddoo or sweet pongal, and a gift basket does not stand in for any of them. Those come from the sweet shop or from somebody's kitchen. A hamper sits beside them, the same way it does at <a href="/guides/diwali-gift-hampers-gta">Diwali</a>.</p>

<p>Here is what a hamper does well at these festivals.</p>

<ul>
<li>It feeds visitors. Houses are full for several days, and biscuits, chocolate, snacks and tea go onto the table as soon as the box is opened.</li>
<li>It suits a household. These are family festivals, so a gift for the table goes further than a gift for one person. Our <a href="/recipients/family">gifts for family</a> are sized that way.</li>
<li>It keeps. Fresh sweets are eaten within days. A tin of tea or a box of chocolate is still there the week after, when the visiting has stopped.</li>
<li>It travels. If you cannot be in the room, it is the part of the celebration you can send.</li>
</ul>

<p>Food and tea are the safe ground, as they are at any harvest festival. Start with the <a href="/category/gourmet">gourmet baskets</a> or the <a href="/category/coffee-tea">coffee and tea</a> range. If you would like help matching a basket to a family, read <a href="/guides/how-to-choose-a-gift-basket">how to choose a gift basket</a>.</p>

<h2>Check the food first</h2>

<p>Many of the households celebrating are vegetarian, and some strictly so. Two ingredients are worth checking in any food gift: gelatine, which is in most gummies and marshmallows, and eggs, which are in some biscuits and cakes. None of our baskets contains wine, beer or spirits. A few include chocolates made with ice wine or a champagne flavouring, so tell us if the family avoids alcohol altogether and we will point you to one without.</p>

<p>If you are not sure, <a href="/contact">ask us what a basket contains</a> before you order. Every basket is packed by hand after the order is placed, so we can tell you exactly what is inside. For a strict household, a tea basket or something from the <a href="/category/spa-wellness">spa and wellness</a> range is the simplest answer, and there is a small <a href="/category/vegan">vegan collection</a> as well.</p>

<h2>Gifts for a first Lohri</h2>

<h3>A baby's first Lohri</h3>

<p>The gift is for the baby, and it is fair to think of the parents too. They are hosting a large party a few months after a birth. Something for the child paired with something that looks after the mother and father works well, and the <a href="/occasions/new-baby">new baby baskets</a> are built on that idea. There is more on what new parents use in <a href="/guides/what-to-send-when-a-friend-has-a-baby">what to send when a friend has a baby</a>.</p>

<p>Many guests also give shagun, an envelope of money, usually in an amount that ends in a one, such as $51 or $101. A basket and an envelope together is entirely normal.</p>

<h3>A couple's first Lohri</h3>

<p>For newlyweds the gift is for the two of them and the home they are setting up. Look at the <a href="/recipients/couples">baskets for couples</a> or the <a href="/occasions/wedding">wedding collection</a>. If they have moved into a new house since the wedding, a <a href="/occasions/housewarming">housewarming basket</a> marks both at once.</p>

<h2>At the office</h2>

<p>If part of your team celebrates, a shared hamper in the break room on the 13th or 14th will be noticed, and so will a card that gets the names right. Write "Happy Lohri", "Happy Makar Sankranti" or "Happy Pongal" and not a general "happy holidays" three weeks after the holidays ended. The <a href="/recipients/employees">gifts for employees</a> are a starting point. If you are sending to several homes or offices, <a href="/corporate/quote">ask for a quote</a> and we will handle the addresses.</p>

<h2>What to write on the card</h2>

<ul>
<li>"Happy Lohri. May the fire take the cold with it and leave you a warm year."</li>
<li>"Congratulations on your first Lohri together. Many more to come."</li>
<li>"Happy first Lohri, little one. You have a lot of people in your corner."</li>
<li>"Happy Makar Sankranti. Sweet words and high kites for the year ahead."</li>
<li>"Happy Pongal. May your pot boil over this year and every year."</li>
</ul>

<p>More help with wording is in <a href="/guides/what-to-write-in-a-gift-message">what to write in a gift message</a>.</p>

<h2>Delivery for 13 and 14 January</h2>

<p>We deliver by hand in <a href="/delivery/brampton">Brampton</a>, <a href="/delivery/mississauga">Mississauga</a>, <a href="/delivery/toronto">Toronto</a> including Scarborough, <a href="/delivery/markham">Markham</a> and the rest of the Greater Toronto Area. In most of the GTA an order placed before noon can go out the same day, and an order placed before 7 pm can go out the next. Bouquets and baskets with fresh flowers need two days.</p>

<p>Lohri is an evening gathering, so a gift should be in the house by the afternoon of the 13th. Delivery on the 12th is safer and gives the hosts one less thing to think about on the day. For Sankranti and Pongal, the morning of the 14th or the day before both work. Gifts for the rest of Ontario and Canada travel by courier and take a few business days, so order those in the first week of January. Not every basket can travel by courier, and each product page says which can. Fees and timing for any postal code are on the <a href="/delivery">delivery page</a>.</p>

<h2>Sending from India or from abroad</h2>

<p>A good share of these orders come from parents and grandparents overseas, sending to children and grandchildren who are spending the festival in a Canadian winter. You can order from anywhere and pay by card. Toronto is ten and a half hours behind India in January, which helps: noon here is 10:30 pm in Delhi or Chennai, so an order placed any time during your day arrives before our same-day cutoff. The steps are in our guides to <a href="/guides/send-a-gift-to-canada-from-india">sending a gift to Canada from India</a> and <a href="/guides/send-a-gift-to-canada-from-usa-uk-abroad">from anywhere abroad</a>.</p>

<h2>Common questions</h2>

<h3>Do you give gifts at Lohri?</h3>

<p>At an ordinary family Lohri, guests bring sweets or something for the table. At a first Lohri, for a baby or a newly married couple, a proper gift is expected.</p>

<h3>Is a chocolate or snack hamper appropriate for Pongal or Sankranti?</h3>

<p>Yes, as an addition to the traditional sweets and not a replacement for them. Check for gelatine and eggs if the household is vegetarian.</p>

<h3>Is it too late to send a gift after the 14th?</h3>

<p>No. Pongal runs for four days, community celebrations carry on through the weekend of 16 and 17 January, and Tamil Heritage Month lasts until the 31st.</p>

<p>When you are ready, browse <a href="/baskets">all gift baskets</a>, or <a href="/contact">write to us</a> if you have a question about what is inside one.</p>`,

    fr: `<p>La mi-janvier est une période tranquille dans la plupart des calendriers canadiens. À Brampton, Mississauga, Scarborough et Markham, c'est l'une des semaines les plus occupées de l'hiver. Trois fêtes des récoltes arrivent à deux jours d'intervalle : Lohri pour les familles pendjabies, Makar Sankranti dans une grande partie de l'Inde, et Thaï Pongal pour les familles tamoules. Toutes trois soulignent le retour du soleil vers le nord et les jours qui rallongent, et toutes trois supposent des visites, des sucreries et quelque chose qu'on apporte à la porte.</p>

<p>Ce guide donne les dates de 2027, présente brièvement chaque fête, explique ce qui fait un bon cadeau et comment le faire livrer dans la région de Toronto, y compris quand on commande de l'étranger.</p>

<h2>Les dates en 2027</h2>

<table>
<thead>
<tr><th>Fête</th><th>Date dans la région de Toronto</th><th>Qui la célèbre</th></tr>
</thead>
<tbody>
<tr><td>Lohri</td><td>Le mercredi 13 janvier, en soirée</td><td>Les familles pendjabies, sikhes et hindoues</td></tr>
<tr><td>Makar Sankranti (Uttarayan)</td><td>Le jeudi 14 janvier</td><td>Les familles du Gujarat, du Maharashtra, du Karnataka, du Telangana, de l'Andhra Pradesh et de tout le nord de l'Inde</td></tr>
<tr><td>Thaï Pongal</td><td>Le jeudi 14 janvier</td><td>Les familles tamoules de l'Inde et du Sri Lanka</td></tr>
</tbody>
</table>

<p>Une précision sur le 14. Sankranti et Pongal suivent le moment où le soleil entre dans le Capricorne. En 2027, ce moment tombe le jeudi matin à Toronto et le jeudi soir en Inde. Les calendriers imprimés en Inde indiquent donc le vendredi 15 janvier, et certaines familles d'ici les suivent. Les temples et les associations tiennent souvent leurs célébrations la fin de semaine suivante, soit les 16 et 17 janvier. Si le jour compte, demandez à la famille lequel elle observe. Personne ne s'offusque de la question.</p>

<p>Janvier est aussi le Mois du patrimoine tamoul au Canada, reconnu par la Chambre des communes en 2016. La région de Toronto abrite l'une des plus grandes communautés tamoules hors de l'Asie du Sud, et Pongal est au cœur du mois.</p>

<h2>Lohri</h2>

<p>Lohri est une soirée autour du feu. La famille et les voisins se rassemblent à la nuit tombée, font le tour du feu et y lancent des sucreries au sésame, des arachides et du maïs soufflé, puis on chante et on danse le bhangra jusque tard. La fête marque la fin de la période la plus froide de l'hiver pendjabi. En Ontario, le feu est souvent petit, ou la fête se déplace dans une salle, mais la nourriture et les chansons restent les mêmes.</p>

<p>Le Lohri qui compte le plus est le premier. Le premier Lohri d'un bébé, et le premier Lohri d'un couple après son mariage, se fêtent en plus grand, avec la parenté invitée et des cadeaux attendus. Si vous êtes invité, faites comme pour un shower de bébé ou une réception de mariage : apportez un cadeau pour l'enfant ou pour le couple, et pas seulement quelque chose pour la table.</p>

<h2>Makar Sankranti</h2>

<p>Sankranti porte bien des noms et compte autant de coutumes. Au Gujarat, c'est Uttarayan, et le ciel se remplit de cerfs-volants. Au Maharashtra, on s'échange du til-gul, de petites sucreries de sésame et de jaggery, avec une formule qui veut dire « prends cette douceur et parle avec douceur ». Au Karnataka, le mélange s'appelle ellu-bella et se porte de maison en maison. Dans le nord, les familles préparent du khichdi et donnent aux plus démunis. Le point commun : du sésame, du jaggery et une visite.</p>

<h2>Thaï Pongal</h2>

<p>Pongal est une action de grâce pour les récoltes qui dure quatre jours, et Thaï Pongal en est le jour principal. Le plat qui donne son nom à la fête est un riz cuit avec du lait et du jaggery dans un pot neuf, jusqu'à ce qu'il déborde. C'est le moment que tout le monde attend, parce que le débordement annonce l'abondance pour l'année qui vient, et la maisonnée s'écrie « Pongalo Pongal! » quand il se produit. Les seuils sont décorés de kolams, des motifs tracés à la farine de riz. La parenté vient en visite, et les enfants reçoivent des vêtements neufs.</p>

<h2>Ce qui fait un bon cadeau</h2>

<p>Disons clairement ce que nous ne sommes pas. Nous ne faisons ni rewri, ni gajak, ni laddoos au sésame, ni pongal sucré, et un panier-cadeau ne remplace aucun d'eux. Ceux-là viennent de la confiserie ou de la cuisine de quelqu'un. Un panier se place à côté, comme à <a href="/fr/guides/diwali-gift-hampers-gta">Diwali</a>.</p>

<p>Voici ce qu'un panier fait bien pendant ces fêtes.</p>

<ul>
<li>Il nourrit les visiteurs. Les maisons sont pleines pendant plusieurs jours, et les biscuits, le chocolat, les collations et le thé se retrouvent sur la table dès que la boîte est ouverte.</li>
<li>Il convient à une maisonnée. Ce sont des fêtes de famille : un cadeau pour la table va plus loin qu'un cadeau pour une seule personne. Nos <a href="/fr/recipients/family">cadeaux pour la famille</a> sont pensés ainsi.</li>
<li>Il se conserve. Les sucreries fraîches se mangent en quelques jours. Une boîte de thé ou de chocolats est encore là la semaine suivante, quand les visites ont cessé.</li>
<li>Il voyage. Si vous ne pouvez pas être sur place, c'est la part de la fête que vous pouvez envoyer.</li>
</ul>

<p>La nourriture et le thé sont un terrain sûr, comme à toute fête des récoltes. Commencez par les <a href="/fr/category/gourmet">paniers gourmets</a> ou le rayon <a href="/fr/category/coffee-tea">café et thé</a>. Pour assortir un panier à une famille, lisez <a href="/fr/guides/how-to-choose-a-gift-basket">comment choisir un panier-cadeau</a>.</p>

<h2>Vérifiez d'abord les aliments</h2>

<p>Beaucoup des familles qui célèbrent sont végétariennes, certaines de façon stricte. Deux ingrédients sont à vérifier dans tout cadeau alimentaire : la gélatine, présente dans la plupart des jujubes et des guimauves, et les œufs, présents dans certains biscuits et gâteaux. Aucun de nos paniers ne contient de vin, de bière ou de spiritueux. Quelques-uns comprennent des chocolats faits avec du vin de glace ou un arôme de champagne. Dites-nous si la famille évite complètement l'alcool, et nous vous en indiquerons un qui n'en a pas.</p>

<p>Dans le doute, <a href="/fr/contact">demandez-nous ce que contient un panier</a> avant de commander. Chaque panier est préparé à la main après la commande, alors nous pouvons vous dire exactement ce qu'il y a dedans. Pour une famille stricte, un panier de thé ou un choix du rayon <a href="/fr/category/spa-wellness">spa et bien-être</a> est la réponse la plus simple, et il existe aussi une petite <a href="/fr/category/vegan">collection végane</a>.</p>

<h2>Les cadeaux pour un premier Lohri</h2>

<h3>Le premier Lohri d'un bébé</h3>

<p>Le cadeau est pour le bébé, et il est juste de penser aussi aux parents. Ils reçoivent beaucoup de monde quelques mois après une naissance. Quelque chose pour l'enfant, accompagné de quelque chose qui prend soin de la mère et du père, fait un bon ensemble, et les <a href="/fr/occasions/new-baby">paniers de naissance</a> reposent sur cette idée. Vous trouverez plus de détails sur ce qui sert aux nouveaux parents dans <a href="/fr/guides/what-to-send-when-a-friend-has-a-baby">quoi envoyer quand une amie a un bébé</a>.</p>

<p>Bien des invités offrent aussi le shagun, une enveloppe d'argent, habituellement d'un montant qui se termine par un, comme 51 $ ou 101 $. Un panier et une enveloppe ensemble, c'est tout à fait courant.</p>

<h3>Le premier Lohri d'un couple</h3>

<p>Pour de nouveaux mariés, le cadeau est pour eux deux et pour le foyer qu'ils installent. Regardez les <a href="/fr/recipients/couples">paniers pour couples</a> ou la <a href="/fr/occasions/wedding">collection mariage</a>. S'ils ont emménagé dans une nouvelle maison depuis le mariage, un <a href="/fr/occasions/housewarming">panier de pendaison de crémaillère</a> souligne les deux à la fois.</p>

<h2>Au bureau</h2>

<p>Si une partie de votre équipe célèbre, un panier à partager dans la salle de pause le 13 ou le 14 sera remarqué, tout comme une carte qui nomme la fête correctement. Écrivez « Joyeux Lohri », « Joyeux Makar Sankranti » ou « Joyeux Pongal », et non un « Joyeuses Fêtes » général trois semaines après les Fêtes. Les <a href="/fr/recipients/employees">cadeaux pour les employés</a> sont un point de départ. Si vous envoyez à plusieurs domiciles ou bureaux, <a href="/fr/corporate/quote">demandez une soumission</a> et nous nous occuperons des adresses.</p>

<h2>Quoi écrire sur la carte</h2>

<ul>
<li>« Joyeux Lohri. Que le feu emporte le froid et vous laisse une année chaleureuse. »</li>
<li>« Félicitations pour votre premier Lohri ensemble. Qu'il y en ait beaucoup d'autres. »</li>
<li>« Joyeux premier Lohri, petit trésor. Bien des gens veillent sur toi. »</li>
<li>« Joyeux Makar Sankranti. Des mots doux et des cerfs-volants bien haut pour l'année qui vient. »</li>
<li>« Joyeux Pongal. Que votre pot déborde cette année et toutes les autres. »</li>
</ul>

<p>D'autres conseils de rédaction se trouvent dans <a href="/fr/guides/what-to-write-in-a-gift-message">quoi écrire dans un message de cadeau</a>.</p>

<h2>La livraison pour les 13 et 14 janvier</h2>

<p>Nous livrons en main propre à <a href="/fr/delivery/brampton">Brampton</a>, à <a href="/fr/delivery/mississauga">Mississauga</a>, à <a href="/fr/delivery/toronto">Toronto</a>, Scarborough compris, à <a href="/fr/delivery/markham">Markham</a> et dans le reste du Grand Toronto. Dans la plus grande partie de la région, une commande passée avant midi peut partir le jour même, et une commande passée avant 19 h peut partir le lendemain. Les bouquets et les paniers avec des fleurs fraîches demandent deux jours.</p>

<p>Lohri se fête en soirée : le cadeau devrait donc être dans la maison dans l'après-midi du 13. Une livraison le 12 est plus sûre et enlève un souci aux hôtes le jour même. Pour Sankranti et Pongal, le matin du 14 ou la veille conviennent tous les deux. Les cadeaux destinés au reste de l'Ontario et du Canada partent par messager et prennent quelques jours ouvrables : commandez-les dans la première semaine de janvier. Tous les paniers ne peuvent pas voyager par messager, et chaque page de produit indique ceux qui le peuvent. Les frais et les délais pour un code postal donné sont sur la <a href="/fr/delivery">page de livraison</a>.</p>

<h2>Envoyer de l'Inde ou de l'étranger</h2>

<p>Une bonne part de ces commandes viennent de parents et de grands-parents à l'étranger, pour des enfants et des petits-enfants qui passent la fête dans l'hiver canadien. Vous pouvez commander de partout et payer par carte. En janvier, Toronto a dix heures et demie de retard sur l'Inde, ce qui aide : midi ici, c'est 22 h 30 à Delhi ou à Chennai. Une commande passée à n'importe quel moment de votre journée arrive donc avant notre heure limite pour la livraison le jour même. Les étapes sont dans nos guides pour <a href="/fr/guides/send-a-gift-to-canada-from-india">envoyer un cadeau au Canada depuis l'Inde</a> et <a href="/fr/guides/send-a-gift-to-canada-from-usa-uk-abroad">depuis n'importe où à l'étranger</a>.</p>

<h2>Questions fréquentes</h2>

<h3>Offre-t-on des cadeaux à Lohri?</h3>

<p>Pour un Lohri ordinaire en famille, les invités apportent des sucreries ou quelque chose pour la table. Pour un premier Lohri, celui d'un bébé ou de nouveaux mariés, on attend un vrai cadeau.</p>

<h3>Un panier de chocolats ou de collations convient-il pour Pongal ou Sankranti?</h3>

<p>Oui, en complément des sucreries traditionnelles et non à leur place. Vérifiez la gélatine et les œufs si la famille est végétarienne.</p>

<h3>Est-il trop tard pour envoyer un cadeau après le 14?</h3>

<p>Non. Pongal dure quatre jours, les célébrations communautaires se poursuivent pendant la fin de semaine des 16 et 17 janvier, et le Mois du patrimoine tamoul va jusqu'au 31.</p>

<p>Quand vous serez prêt, parcourez <a href="/fr/baskets">tous les paniers-cadeaux</a>, ou <a href="/fr/contact">écrivez-nous</a> si vous avez une question sur le contenu de l'un d'eux.</p>`,
  },
};
