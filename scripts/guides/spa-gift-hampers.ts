import type { GuideSeed } from "./types";

/**
 * Spa & Wellness is the second-largest category in the catalogue and had no
 * guide. Targets "spa gift hamper", "spa gift basket Toronto / Mississauga",
 * "pamper hamper for her", "self-care gift basket", "spa gift for new mom",
 * "what to put in a spa hamper".
 *
 * Checked against the live catalogue on 29 Nov 2026:
 * - Spa baskets with fresh flowers exist and are local only with a two-day
 *   lead time; the others ship by courier. The copy points at the product page
 *   instead of saying which is which, because that changes with the range.
 * - There are grooming boxes for men in the category.
 * - Product pages list contents by brand and name, which is what makes the
 *   "check the list" advice on scent and skin workable.
 *
 * No health claims: nothing here says a product treats, heals or is safe for a
 * condition. Scent and skin advice stops at "choose unscented and let them
 * decide". No prices, same rule as the other guides.
 *
 * Unlike the other guides, this one names and links two products (owner's
 * request, 29 Nov 2026): the Serenity & Comfort Luxury Spa Hamper and the
 * Blush & Bloom Luxury Spa Gift Basket. If either is renamed, archived or has
 * its contents changed, the "Two of our spa hampers" section must follow.
 */
export const spaGiftHampers: GuideSeed = {
  slug: "spa-gift-hamper-guide-what-to-send",
  category: "RECIPIENTS",
  readMinutes: 6,
  featured: false,
  title: {
    en: "Spa gift hampers: what goes in a good one, who to send it to, and how to choose a scent for someone else",
    fr: "Paniers-cadeaux spa : ce que contient un bon panier, à qui l'offrir et comment choisir un parfum pour quelqu'un d'autre",
  },
  excerpt: {
    en: "A spa hamper is the gift people want and do not buy for themselves. It is also the easiest one to get slightly wrong, because scent and skin are personal. What a good one contains, the questions to ask first, who it suits and who it does not.",
    fr: "Un panier spa est le cadeau que les gens veulent et ne s'achètent pas. C'est aussi le plus facile à rater de peu, parce que les parfums et la peau sont une affaire personnelle. Ce que contient un bon panier, les questions à se poser d'abord, à qui il convient et à qui il ne convient pas.",
  },
  seoTitle: {
    en: "Spa Gift Hampers: What to Send and How to Choose One",
    fr: "Paniers-cadeaux spa : quoi offrir et comment choisir",
  },
  seoDescription: {
    en: "How to choose a spa gift hamper: what a good one contains, picking a scent, sensitive skin, and who it suits, from new mothers to nurses. Spa gift baskets delivered in Mississauga, Toronto and the GTA.",
    fr: "Comment choisir un panier-cadeau spa : ce qu'il doit contenir, le choix du parfum, les peaux sensibles et à qui il convient. Paniers spa livrés à Mississauga, à Toronto et dans le Grand Toronto.",
  },
  body: {
    en: `<p>Most people own a bottle of shower gel and consider that their self-care sorted. Ask them whether they would like a quiet evening with a bath, a candle, something good on their skin and nobody knocking on the door, and nearly all of them say yes. They do not arrange it for themselves, and that is the reason a spa hamper works as a gift. It hands someone permission as much as products.</p>

<p>It is also a gift with more ways to miss than a box of chocolates. Scent is personal. Skin is personal. A basket that suits your sister may be the wrong thing for a colleague. This guide covers what a good spa hamper contains and how to choose one for a particular person.</p>

<h2>What a good spa hamper contains</h2>

<p>The test is simple. Could the person build a whole evening out of this basket without adding anything? A good one covers five things.</p>

<ul>
<li><strong>Something for the water.</strong> Bath salts or fizzies if they have a tub, a shower gel or body wash if they do not. Many condos in Toronto and Mississauga have a shower only, so a basket built entirely around the bath can be half useless.</li>
<li><strong>Something for the skin.</strong> A body cream or butter, a scrub, a hand cream. This is the item that gets used every day afterwards.</li>
<li><strong>Something for the room.</strong> A candle changes an ordinary bathroom more than anything else in the basket.</li>
<li><strong>Something soft.</strong> A throw, a sleep mask, a face cloth. It is what makes the basket feel generous when it is opened.</li>
<li><strong>Something to eat or drink.</strong> Tea for the bath, chocolate for afterwards. A spa hamper with no treat in it feels like a trip to the pharmacy.</li>
</ul>

<p>A basket does not need all five. But one that is six bottles of the same kind of product is a shelf, not an evening.</p>

<h2>Scent is the decision that matters</h2>

<p>If the person dislikes how a basket smells, nothing else in it will be used. So think about scent before anything else.</p>

<p>Most products sit in one of a few families. Floral scents such as rose, cherry blossom and lavender are the classic choice and the one most people picture. Fresh scents such as eucalyptus, mint and citrus feel clean and suit people who find florals too sweet. Warm scents such as vanilla, amber and sandalwood are the cosy ones, and the ones most men's products use.</p>

<p>You probably know more than you think. What does their house smell like? What is the hand soap by their sink, or the perfume they have worn for years? Somebody who always smells faintly of vanilla will not thank you for eucalyptus. If you have no idea, there are two safe routes. Choose something light and floral, which few people object to, or choose a basket where most of the items are unscented and only the candle carries a fragrance. Every product page on our site lists what is inside by brand and name, so you can see exactly which scents you are sending.</p>

<h2>Skin, allergies and the unscented option</h2>

<p>Some people cannot use scented products at all. Eczema, migraines, asthma and plain sensitive skin are all common, and people undergoing cancer treatment often find strong smells hard to bear. For anyone in those groups, look for a basket built on unscented or very lightly scented products with short ingredient lists, and lean towards the things that touch the skin least: a blanket, a sleep mask, tea.</p>

<p>The same goes for pregnancy and the first weeks with a newborn. Many women go off fragrance completely in those months, and new parents tend to keep strong scents away from the baby. Unscented is the kind choice, and she can decide for herself about anything else.</p>

<p>If you are not sure, ask someone close to them, or <a href="/contact">ask us</a> which baskets are the gentlest. We would rather answer the question than have a gift go unused.</p>

<h2>Two of our spa hampers</h2>

<p>The two ends of that choice are both in our range. The <a href="/products/serenity-comfort-luxury-spa-hamper">Serenity &amp; Comfort Luxury Spa Hamper</a> is the gentle one. It is built around a soft cotton throw, a sleep mask and organic cotton washcloths, with a body oil, shea butter, jojoba oil, an unscented soap and lip balm, and a bar of chocolate. It is the hamper we point people to for a new mother, for someone recovering, or for anyone whose taste in scent you do not know.</p>

<p>The <a href="/products/blush-bloom-luxury-spa-gift-basket">Blush &amp; Bloom Luxury Spa Gift Basket</a> is the fragrant one: a matching mist, body lotion and candle, a rose shower gel, a cherry blossom hand cream and a box of chocolates, finished with pink and ivory flowers. Choose it for someone who loves a floral scent and likes a gift to look like an occasion. It needs two days of preparation.</p>

<h2>Who a spa hamper suits</h2>

<h3>A new mother</h3>

<p>Everything that arrives after a birth is for the baby. A spa basket is for her, and it is often the only gift that is. Send it in the second or third week, once the visitors have thinned out. Our guide on <a href="/guides/what-to-send-when-a-friend-has-a-baby">what to send when a friend has a baby</a> has more on timing, and the <a href="/recipients/new-parents">gifts for new parents</a> are here.</p>

<h3>Someone recovering, or caring for someone who is</h3>

<p>After surgery or a long illness, a person spends weeks at home being looked after, and comfort matters more than treats. Send it to the house, not the ward. Many Ontario hospitals ask visitors to avoid scented products, and a basket of them will be sent home again. The same gift suits the person doing the caring, who is usually the more tired of the two. See the <a href="/guides/get-well-gift-ideas-after-surgery-illness">get well guide</a> for what helps at each stage.</p>

<h3>Your mother, on any day at all</h3>

<p>Mothers are the people most likely to say "you shouldn't have" and then use every item. A spa basket is right for her birthday or Mother's Day, and just as right in the middle of February for no reason. Look at the <a href="/recipients/for-her">gifts for her</a>.</p>

<h3>A friend after a hard stretch</h3>

<p>A break-up, a layoff, a house move, a term of exams. When you cannot fix the problem, an evening off is a good thing to send. The <a href="/occasions/thinking-of-you">thinking-of-you baskets</a> are made for this.</p>

<h3>A bride, the week before</h3>

<p>She has a seating plan, forty unanswered messages and no sleep. A spa basket delivered a few days before the wedding is one of the few gifts that helps with the week itself.</p>

<h3>Men</h3>

<p>Men like a good shower, a decent face wash and a scent that suits them as much as anyone does. The grooming boxes in our range are built around exactly that, with warmer scents in place of floral ones. They are in the <a href="/recipients/for-him">gifts for him</a>.</p>

<h2>When to choose something else</h2>

<p>A spa hamper is a personal gift, and that is its limit. For a client, a manager or a colleague you know only from meetings, body lotion is too familiar. Send food, coffee or tea. Our guide to <a href="/guides/how-to-choose-a-gift-basket">choosing a gift basket</a> explains where the line sits. And for a household, pick something everyone can share, since a spa basket only has one owner.</p>

<h2>Delivery, flowers and timing</h2>

<p>Most spa baskets travel well, because very little in them can melt or spoil. Many can be delivered the same day in Mississauga, Toronto and most of the GTA when ordered before noon, and can go by courier to the rest of Ontario and most of Canada. Some of ours are finished with fresh flowers. Those need two days of preparation and are delivered locally only. Each product page says which kind it is, and checkout tells you before you pay if a basket cannot reach the address. The <a href="/guides/same-day-gift-delivery-mississauga-toronto-gta">same-day delivery guide</a> has the cutoffs for each city.</p>

<h2>If you want a particular scent or brand</h2>

<p>You may know exactly what she likes: one fragrance, one brand of hand cream, nothing with coconut. Tell us through a <a href="/custom-basket">custom request</a>, with the occasion, the date and your budget, and we will reply with a price before anything is charged. Our guide to <a href="/guides/custom-gift-hamper-how-to-order">ordering a custom hamper</a> explains what to include.</p>

<h2>What to write on the card</h2>

<p>The card for a spa hamper has one job, which is to tell them to use it. People save nice things for a special day that never comes.</p>

<ul>
<li>"Lock the bathroom door. Everyone can manage without you for an hour."</li>
<li>"For the mother, not the baby. You are doing wonderfully."</li>
<li>"You have looked after everybody else all year. This one is yours."</li>
<li>"Do not save this for a special occasion. Tonight will do."</li>
</ul>

<p>More examples are in <a href="/guides/what-to-write-in-a-gift-message">what to write in a gift message</a>. When you are ready, the whole range is in <a href="/category/spa-wellness">spa and wellness gift baskets</a>.</p>`,

    fr: `<p>La plupart des gens ont une bouteille de gel douche et estiment que la question du bien-être est réglée. Demandez-leur s'ils aimeraient une soirée tranquille avec un bain, une bougie, quelque chose de bon pour la peau et personne qui frappe à la porte, et presque tous répondent oui. Ils ne se l'organisent pas eux-mêmes, et c'est pour cela qu'un panier spa fonctionne comme cadeau. Il donne une permission autant que des produits.</p>

<p>C'est aussi un cadeau qui offre plus de façons de se tromper qu'une boîte de chocolats. Les parfums sont une affaire personnelle. La peau aussi. Un panier qui convient à votre sœur peut être le mauvais choix pour une collègue. Ce guide explique ce que contient un bon panier spa et comment en choisir un pour une personne en particulier.</p>

<h2>Ce que contient un bon panier spa</h2>

<p>Le test est simple. La personne pourrait-elle bâtir toute une soirée avec ce panier sans rien ajouter? Un bon panier couvre cinq choses.</p>

<ul>
<li><strong>Quelque chose pour l'eau.</strong> Des sels ou des bombes de bain si elle a une baignoire, un gel douche ou un nettoyant pour le corps sinon. Beaucoup de condos à Toronto et à Mississauga n'ont qu'une douche, et un panier entièrement pensé pour le bain peut alors être à moitié inutile.</li>
<li><strong>Quelque chose pour la peau.</strong> Une crème ou un beurre pour le corps, un exfoliant, une crème à mains. C'est l'article qui servira tous les jours par la suite.</li>
<li><strong>Quelque chose pour la pièce.</strong> Une bougie transforme une salle de bain ordinaire plus que tout le reste du panier.</li>
<li><strong>Quelque chose de doux.</strong> Un jeté, un masque de sommeil, une débarbouillette. C'est ce qui donne au panier son air généreux quand on l'ouvre.</li>
<li><strong>Quelque chose à manger ou à boire.</strong> Du thé pour le bain, du chocolat pour après. Un panier spa sans gâterie ressemble à une visite à la pharmacie.</li>
</ul>

<p>Un panier n'a pas besoin des cinq. Mais six bouteilles du même genre de produit, c'est une tablette, pas une soirée.</p>

<h2>Le parfum est la décision qui compte</h2>

<p>Si la personne n'aime pas l'odeur d'un panier, rien d'autre ne servira. Pensez donc au parfum avant tout le reste.</p>

<p>La plupart des produits appartiennent à quelques familles. Les parfums floraux comme la rose, la fleur de cerisier et la lavande sont le choix classique, celui que la plupart des gens imaginent. Les parfums frais comme l'eucalyptus, la menthe et les agrumes donnent une impression de propreté et conviennent à ceux qui trouvent les floraux trop sucrés. Les parfums chauds comme la vanille, l'ambre et le santal sont les plus enveloppants, et ceux qu'on retrouve dans la plupart des produits pour hommes.</p>

<p>Vous en savez probablement plus que vous ne le croyez. Que sent sa maison? Quel savon y a-t-il près de son lavabo, quel parfum porte-t-elle depuis des années? Une personne qui sent toujours un peu la vanille ne vous remerciera pas pour de l'eucalyptus. Si vous n'en avez aucune idée, il y a deux voies sûres. Choisissez quelque chose de léger et de floral, que peu de gens refusent, ou un panier dont la plupart des articles sont sans parfum et où seule la bougie est parfumée. Chaque fiche produit de notre site nomme le contenu, marque comprise, et vous voyez donc exactement quels parfums vous envoyez.</p>

<h2>La peau, les allergies et l'option sans parfum</h2>

<p>Certaines personnes ne peuvent utiliser aucun produit parfumé. L'eczéma, les migraines, l'asthme et les peaux simplement sensibles sont courants, et les personnes qui suivent un traitement contre le cancer supportent souvent mal les odeurs fortes. Pour elles, cherchez un panier composé de produits sans parfum ou très peu parfumés, avec de courtes listes d'ingrédients, et misez sur ce qui touche le moins la peau : une couverture, un masque de sommeil, du thé.</p>

<p>Il en va de même pendant la grossesse et les premières semaines avec un nouveau-né. Beaucoup de femmes ne supportent plus aucun parfum durant ces mois, et les nouveaux parents gardent en général les odeurs fortes loin du bébé. Le sans-parfum est le choix prévenant, et elle décidera elle-même du reste.</p>

<p>Si vous hésitez, demandez à un proche, ou <a href="/fr/contact">demandez-nous</a> quels paniers sont les plus doux. Nous préférons répondre à la question que voir un cadeau rester sur une tablette.</p>

<h2>Deux de nos paniers spa</h2>

<p>Les deux extrémités de ce choix se trouvent dans notre gamme. Le <a href="/fr/products/serenity-comfort-luxury-spa-hamper">Panier Spa de Luxe Sérénité et Confort</a> est le plus doux. Il est composé autour d'un jeté de coton, d'un masque de sommeil et de débarbouillettes en coton biologique, avec une huile pour le corps, du beurre de karité, de l'huile de jojoba, un savon et un baume à lèvres sans parfum, et une tablette de chocolat. C'est le panier que nous conseillons pour une nouvelle maman, pour une personne en convalescence ou pour quelqu'un dont vous ne connaissez pas les goûts en matière de parfum.</p>

<p>Le <a href="/fr/products/blush-bloom-luxury-spa-gift-basket">Panier-cadeau spa de luxe Douceur Florale</a> est le plus parfumé : une brume, une lotion pour le corps et une bougie assorties, un gel douche à la rose, une crème à mains à la fleur de cerisier et une boîte de chocolats, le tout garni de fleurs roses et ivoire. Choisissez-le pour une personne qui aime les parfums floraux et qui aime qu'un cadeau ait l'air d'une fête. Il demande deux jours de préparation.</p>

<h2>À qui convient un panier spa</h2>

<h3>Une nouvelle maman</h3>

<p>Tout ce qui arrive après une naissance est pour le bébé. Un panier spa est pour elle, et c'est souvent le seul cadeau qui le soit. Envoyez-le la deuxième ou la troisième semaine, quand les visites se font plus rares. Notre guide sur <a href="/fr/guides/what-to-send-when-a-friend-has-a-baby">quoi envoyer à la naissance d'un bébé</a> en dit plus sur le bon moment, et les <a href="/fr/recipients/new-parents">cadeaux pour nouveaux parents</a> sont ici.</p>

<h3>Une personne en convalescence, ou celle qui en prend soin</h3>

<p>Après une opération ou une longue maladie, on passe des semaines à la maison à se faire soigner, et le confort compte plus que les gâteries. Envoyez le panier à la maison, pas à l'hôpital. Beaucoup d'hôpitaux ontariens demandent aux visiteurs d'éviter les produits parfumés, et un panier qui en est rempli repartira à la maison. Le même cadeau convient à la personne qui prend soin du malade, souvent la plus fatiguée des deux. Voyez le <a href="/fr/guides/get-well-gift-ideas-after-surgery-illness">guide des cadeaux de prompt rétablissement</a> pour savoir ce qui aide à chaque étape.</p>

<h3>Votre mère, n'importe quel jour</h3>

<p>Les mères sont les personnes les plus susceptibles de dire « il ne fallait pas », puis d'utiliser chaque article. Un panier spa convient pour son anniversaire ou la fête des Mères, et tout autant en plein mois de février, sans raison. Regardez les <a href="/fr/recipients/for-her">cadeaux pour elle</a>.</p>

<h3>Une amie après une période difficile</h3>

<p>Une rupture, une mise à pied, un déménagement, une session d'examens. Quand on ne peut pas régler le problème, une soirée de congé est une bonne chose à envoyer. Les <a href="/fr/occasions/thinking-of-you">paniers « je pense à toi »</a> sont faits pour cela.</p>

<h3>Une mariée, la semaine d'avant</h3>

<p>Elle a un plan de table, quarante messages sans réponse et plus de sommeil. Un panier spa livré quelques jours avant le mariage est l'un des rares cadeaux qui aident pendant la semaine elle-même.</p>

<h3>Les hommes</h3>

<p>Les hommes aiment une bonne douche, un bon nettoyant pour le visage et un parfum qui leur va, autant que n'importe qui. Les coffrets de soins de notre gamme sont composés exactement autour de cela, avec des parfums plus chauds à la place des floraux. Ils se trouvent parmi les <a href="/fr/recipients/for-him">cadeaux pour lui</a>.</p>

<h2>Quand choisir autre chose</h2>

<p>Un panier spa est un cadeau personnel, et c'est sa limite. Pour un client, une gestionnaire ou un collègue que vous ne connaissez que par les réunions, une lotion pour le corps est trop familière. Envoyez de la nourriture, du café ou du thé. Notre guide pour <a href="/fr/guides/how-to-choose-a-gift-basket">choisir un panier-cadeau</a> explique où passe la ligne. Et pour une maisonnée, prenez quelque chose que tout le monde peut partager, puisqu'un panier spa n'a qu'un seul propriétaire.</p>

<h2>Livraison, fleurs et délais</h2>

<p>La plupart des paniers spa voyagent bien, parce que presque rien n'y peut fondre ou se gâter. Beaucoup peuvent être livrés le jour même à Mississauga, à Toronto et dans la plus grande partie du Grand Toronto quand la commande est passée avant midi, et partir par messager vers le reste de l'Ontario et la plus grande partie du Canada. Certains des nôtres sont garnis de fleurs fraîches. Ceux-là demandent deux jours de préparation et ne sont livrés que localement. Chaque fiche produit précise de quel type il s'agit, et la caisse vous prévient avant le paiement si un panier ne peut pas se rendre à l'adresse. Le <a href="/fr/guides/same-day-gift-delivery-mississauga-toronto-gta">guide de la livraison le jour même</a> donne les heures limites pour chaque ville.</p>

<h2>Si vous voulez un parfum ou une marque en particulier</h2>

<p>Vous savez peut-être exactement ce qu'elle aime : un seul parfum, une marque de crème à mains, rien à la noix de coco. Dites-le-nous dans une <a href="/fr/custom-basket">demande sur mesure</a>, avec l'occasion, la date et votre budget, et nous vous répondrons avec un prix avant toute facturation. Notre guide pour <a href="/fr/guides/custom-gift-hamper-how-to-order">commander un panier sur mesure</a> explique quoi indiquer.</p>

<h2>Quoi écrire sur la carte</h2>

<p>La carte d'un panier spa n'a qu'un rôle : dire à la personne de s'en servir. Les gens gardent les belles choses pour un grand jour qui ne vient jamais.</p>

<ul>
<li>« Verrouille la porte de la salle de bain. Tout le monde peut se passer de toi pendant une heure. »</li>
<li>« Pour la maman, pas pour le bébé. Tu t'en sors à merveille. »</li>
<li>« Tu as pris soin de tout le monde toute l'année. Celui-ci est pour toi. »</li>
<li>« Ne garde pas ceci pour une grande occasion. Ce soir fera l'affaire. »</li>
</ul>

<p>Vous trouverez d'autres exemples dans <a href="/fr/guides/what-to-write-in-a-gift-message">quoi écrire dans un message de cadeau</a>. Quand vous serez prêt, toute la gamme se trouve dans les <a href="/fr/category/spa-wellness">paniers-cadeaux spa et bien-être</a>.</p>`,
  },
};
