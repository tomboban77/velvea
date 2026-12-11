import type { GuideSeed } from "./types";

/**
 * The January page for work. `christmas-gifts-at-work.ts` mentions the
 * January gift in one paragraph and `new-year-gifts-and-wishes.ts` in one
 * heading; neither answers "new year gifts for employees", "corporate new
 * year gifts", "new year gifts for clients", "new year gift for boss /
 * coworkers" or "new year message to employees / clients". This one does.
 * Tax, hamper selection, remote teams and December etiquette each have a
 * guide already, so they are linked and not repeated.
 *
 * Calendar lines are written for January 2027: New Year's Day Friday
 * 1 January, offices back Monday 4 January, Lunar New Year Saturday
 * 6 February. Rewrite the table and every "2027" each autumn, in both
 * locales, then re-seed with `--write --force`.
 *
 * Service claims (branded cards, per-recipient messages, delivery to every
 * address across Ontario, courier beyond, one invoice, one-business-day
 * quote reply, ready-to-send boxes on /corporate) match messages/*.json and
 * the corporate guides. The ten-basket online limit is MAX_ORDER_ITEMS in
 * src/lib/order-limits.ts. The CRA line restates only what
 * `corporate-gifting.ts` already says ($500 non-cash, counted per year) and
 * sends the reader there. Alcohol wording is "no wine, beer or spirits".
 * No product names and no prices.
 */
export const newYearCorporateGifts: GuideSeed = {
  slug: "new-year-gifts-for-employees-and-clients",
  category: "CORPORATE",
  readMinutes: 9,
  featured: false,
  title: {
    en: "New Year gifts for employees and clients: why January works, what to send and what to write",
    fr: "Cadeaux du Nouvel An pour les employés et les clients : pourquoi janvier, quoi envoyer et quoi écrire",
  },
  excerpt: {
    en: "A gift in January has the desk to itself. Here is the 2027 calendar for sending New Year gifts to your team and your clients, what suits each list, gifts for the boss and coworkers, messages to copy for the card, and how to order for a long list.",
    fr: "En janvier, un cadeau a le bureau à lui seul. Voici le calendrier 2027 pour envoyer des cadeaux du Nouvel An à votre équipe et à vos clients, ce qui convient à chaque liste, le cadeau au patron et aux collègues, des messages à copier pour la carte et la façon de commander pour une longue liste.",
  },
  seoTitle: {
    en: "New Year Gifts for Employees and Clients (2027 Guide)",
    fr: "Cadeaux du Nouvel An pour employés et clients (guide 2027)",
  },
  seoDescription: {
    en: "Corporate New Year gifts for 2027: when to send to employees and clients in January, what to choose, gift ideas for the boss and coworkers, New Year messages for the card, and ordering for a list in the GTA.",
    fr: "Cadeaux d'entreprise du Nouvel An 2027 : quand envoyer aux employés et aux clients en janvier, quoi choisir, des idées pour le patron et les collègues, des vœux pour la carte et la commande pour une liste dans le Grand Toronto.",
  },
  body: {
    en: `<p>Most companies send their gifts in the second week of December. They arrive with twenty others, get stacked at reception and are shared out in a hurry before the office empties. A month later, the same basket would have been the only one in the building.</p>

<p>That is the case for the New Year gift, and it holds for clients and for your own team. This guide covers when to send in January 2027, what suits each list, and what to put on the card. If you are still sending before Christmas, the <a href="/guides/christmas-gifts-for-clients-employees-coworkers">guide to Christmas gifts at work</a> is the one you want.</p>

<h2>Why January works for business gifts</h2>

<p>A New Year gift is not a December gift that ran late. It does a different job, and in some ways a better one.</p>

<ul>
<li><strong>People are at their desks.</strong> Offices in the GTA thin out from the middle of December and fill up again on Monday 4 January. A gift delivered in the first two weeks of the year reaches the person, not a locked reception.</li>
<li><strong>Nothing else is arriving.</strong> In December a client may receive a dozen gifts in a week and remember none of the senders. In January yours is the one on the desk.</li>
<li><strong>The message looks forward.</strong> "Thank you for last year" closes a file. "Here is to working together in 2027" opens one, which is what you want in front of a client at renewal time.</li>
<li><strong>It includes everyone.</strong> Not every client or colleague celebrates Christmas. Every one of them starts a new year.</li>
<li><strong>The month needs it.</strong> January is the flattest stretch on the calendar. A gift on a grey Tuesday in the second week does more for a team than the same gift in a week already full of parties.</li>
</ul>

<p>If December got away from you, there is nothing to apologise for. Send it as a New Year gift, say so on the card, and it reads as a choice.</p>

<h2>The January 2027 calendar</h2>

<p>New Year's Day is a Friday, so the first working day for most offices is Monday 4 January. Plan around these dates.</p>

<table>
<thead>
<tr><th>When</th><th>What to do</th></tr>
</thead>
<tbody>
<tr><td>Before 18 December</td><td>Settle the list and the budget and send us the brief for a <a href="/corporate/quote">corporate quote</a>, so the order is ready when the office reopens.</td></tr>
<tr><td>21 December to 1 January</td><td>Home addresses only. Offices are closed or half empty, and food left at reception will wait there for two weeks.</td></tr>
<tr><td>4 to 8 January</td><td>The first week back. Good for team gifts timed to a kickoff meeting. For clients, the second half of the week is better than Monday, when everyone is digging through email.</td></tr>
<tr><td>11 to 15 January</td><td>The best week for clients. They are settled in, "Happy New Year" is still being said, and nobody else is sending.</td></tr>
<tr><td>18 to 29 January</td><td>Still fine. Change the card from "Happy New Year" to "Here is to the year ahead" or a plain thank-you.</td></tr>
<tr><td>1 to 5 February</td><td>Lunar New Year gifts, ahead of Saturday 6 February, for clients and colleagues who celebrate it.</td></tr>
</tbody>
</table>

<h2>New Year gifts for employees</h2>

<p>A team gift in January says something a December one cannot: the year starts with them. It works well tied to a moment, such as the first all-hands meeting, the day targets are announced or the first Friday back.</p>

<p>The rules of staff gifting do not change with the month. Everyone receives the same thing, or the tiers follow something visible like years of service. Part-time and contract staff who worked the year with you are on the list, and so are people on parental or medical leave. For hybrid and remote staff, send to homes: ask for a preferred address by a short form and let people choose the office if they would like to. Our guide to <a href="/guides/gifts-for-remote-employees-canada">gifts for remote employees</a> covers how to collect addresses properly.</p>

<p>January has its own occasions as well. New hires tend to start in the first weeks of the year, and a basket on the desk on day one costs little and is remembered for a long time. Promotions take effect, work anniversaries reset, and somebody retires at the end of the fiscal year. The <a href="/occasions/new-job">new job</a>, <a href="/occasions/congratulations">congratulations</a> and <a href="/occasions/retirement">retirement</a> baskets are made for those days, and the full range for teams is under <a href="/recipients/employees">gifts for employees</a>.</p>

<p>On tax, the Canada Revenue Agency's limit for non-cash gifts to an employee is counted by calendar year, so a gift in January falls into 2027 and not into the year you have just closed. The rules, and what they mean for food baskets, are set out in our guide to <a href="/guides/corporate-gifting-ontario-cra-rules-budgets-timing">corporate gifting in Ontario</a>. Check your own case with your accountant.</p>

<h2>New Year gifts for clients</h2>

<p>Sort the client list before you choose anything. Most businesses need two groups and no more.</p>

<p>The first is the handful of accounts the year depended on. They get a larger gift, a line on the card written by the person who manages the account, and delivery to a named person. The second is everyone else, and they get one consistent gift sent well. People at the same client compare, so the two should differ in size, never in care.</p>

<p>Then add the names that most lists forget: the accountant or lawyer who refers work to you, the supplier who pushed a rush order through, the client who went quiet in the autumn. A New Year gift is one of the few natural reasons to get back in touch with a lapsed account, because it asks for nothing.</p>

<p>Banks, insurers, hospitals, school boards and government offices usually limit what staff may accept. The usual answer is one basket addressed to the whole team and set out in the kitchen. If you are unsure, ask your contact before you send. The <a href="/recipients/clients">gifts for clients</a> are the place to start, and <a href="/guides/corporate-gift-hampers-how-to-choose">how to choose a corporate hamper</a> goes into what makes one memorable.</p>

<h2>Gifts for the boss and for coworkers</h2>

<p>These come from your own pocket, and the advice is the same as in December: keep it small and never leave anyone feeling they owe you one.</p>

<p>For a manager, give as a group. The team chips in for one gift, everyone signs the card, and nobody stands out. For the one or two coworkers you work with most closely, something that can be eaten or drunk is plenty: coffee, tea or something sweet. And if you manage people yourself, a small, identical gift for each direct report in the first week back is a good way to open the year.</p>

<h2>What to send</h2>

<p>January calls for different things than December.</p>

<p>For an office, send food that can be opened in the kitchen and shared without plates: <a href="/category/gourmet">gourmet snacks</a>, <a href="/category/chocolate">chocolate</a>, and <a href="/category/coffee-tea">coffee and tea</a>. For a home address, a <a href="/category/spa-wellness">spa and wellness basket</a> suits the month, when most people want quiet after the holidays. Avoid anything that looks like Christmas. Red ribbon and holly in the second week of January say leftover stock.</p>

<p>Avoid the January cliché as well. Planners, fitness gear and anything that hints at self-improvement tell people what you think they should fix. A gift from an employer should be a treat with no homework attached.</p>

<p>None of our baskets contains wine, beer or spirits. That matters more in January than in any other month, because a good share of any team is taking the month off drinking, and some colleagues never drink at all. For mixed lists there is a <a href="/category/vegan">vegan selection</a>, and each product page lists exactly what is inside, so allergies can be checked before you order.</p>

<h2>What to write on a New Year card at work</h2>

<p>Every gift includes a printed message card. On corporate orders we can add your branding or print a different message for each recipient. Keep it to two or three lines, and for key clients let the account manager write their own.</p>

<h3>To employees</h3>

<ul>
<li>"Happy New Year. Thank you for everything you gave to 2026. We are glad to start 2027 with you."</li>
<li>"Welcome back. Last year was a lot of work and you carried it. Here is something for the first week."</li>
<li>"A new year, and the same thanks. We could not do this without you."</li>
<li>For a new hire: "Welcome to the team. We are glad you are starting the year with us."</li>
</ul>

<h3>To clients</h3>

<ul>
<li>"Happy New Year. Thank you for your trust in 2026. We look forward to the work ahead."</li>
<li>"Wishing you and your team a healthy and successful 2027. It is a pleasure working with you."</li>
<li>"We skipped the December rush on purpose. Happy New Year, and thank you for a good year together."</li>
<li>To a client you have not heard from in a while: "It has been a while. Wishing you a good start to 2027, from all of us."</li>
</ul>

<h3>To partners and referral sources</h3>

<ul>
<li>"Thank you for every introduction last year. Here is to more work together in 2027."</li>
<li>"Happy New Year, with our thanks for being so easy to work with."</li>
</ul>

<p>For personal cards to family and friends, see our <a href="/guides/new-years-eve-gifts-what-to-bring-new-year-wishes">New Year wishes for 2027</a>. General advice on wording is in <a href="/guides/what-to-write-in-a-gift-message">what to write in a gift message</a>.</p>

<h2>How to order for a list</h2>

<p>An online order holds up to ten baskets. For anything larger, or for gifts going to many addresses, <a href="/corporate/quote">send us your list and budget</a>. We reply to every quote within one business day. We deliver to each address on the list across Ontario, send by courier beyond it, and return one invoice.</p>

<p>If you need something this week, the ready-to-send boxes on our <a href="/corporate">corporate page</a> go out without waiting for a quote, and much of Mississauga and the GTA has <a href="/delivery">same-day and next-day delivery</a>. Orders of three or more baskets need two days to prepare.</p>

<h2>Common questions</h2>

<h3>Is January too late for a corporate holiday gift?</h3>

<p>No. Sent with a New Year message, it is on time. What reads as late is a Christmas-themed basket arriving on 6 January, so choose a gift with no Christmas on it and write the card for the year ahead.</p>

<h3>Are New Year gifts to employees taxable?</h3>

<p>The CRA treats them like any other non-cash gift. The date changes nothing except the year the gift is counted in. The limits are explained in our <a href="/guides/corporate-gifting-ontario-cra-rules-budgets-timing">corporate gifting guide</a>.</p>

<h3>Should we send Christmas gifts and New Year gifts?</h3>

<p>Most companies choose one. If the budget allows both, keep December for your team and January for clients, since that is when each gets the most attention.</p>

<h3>What about Lunar New Year?</h3>

<p>It falls on Saturday 6 February 2027. For clients and colleagues who celebrate it, a gift in the first week of February matters more than one in December. Sweets and tea are the classics. The customs are in our <a href="/guides/holiday-gift-hampers-hanukkah-new-year-orthodox-christmas">guide to the wider holiday season</a>.</p>

<p>Buying for family and friends as well? See our <a href="/guides/new-year-gift-ideas-for-family-friends-him-her">New Year gift ideas for 2027</a>.</p>`,

    fr: `<p>La plupart des entreprises envoient leurs cadeaux dans la deuxième semaine de décembre. Ils arrivent avec vingt autres, s'empilent à la réception et sont partagés à la hâte avant que le bureau se vide. Un mois plus tard, le même panier aurait été le seul dans l'immeuble.</p>

<p>C'est tout l'argument du cadeau du Nouvel An, et il vaut pour les clients comme pour votre propre équipe. Ce guide explique quand envoyer en janvier 2027, ce qui convient à chaque liste et quoi écrire sur la carte. Si vous envoyez encore avant Noël, c'est le <a href="/fr/guides/christmas-gifts-for-clients-employees-coworkers">guide des cadeaux de Noël au travail</a> qu'il vous faut.</p>

<h2>Pourquoi janvier convient aux cadeaux d'affaires</h2>

<p>Un cadeau du Nouvel An n'est pas un cadeau de décembre arrivé en retard. Il fait un autre travail et, à certains égards, il le fait mieux.</p>

<ul>
<li><strong>Les gens sont à leur poste.</strong> Les bureaux du Grand Toronto se vident à partir de la mi-décembre et se remplissent de nouveau le lundi 4 janvier. Un cadeau livré dans les deux premières semaines de l'année arrive à la personne, pas à une réception fermée.</li>
<li><strong>Rien d'autre n'arrive.</strong> En décembre, un client peut recevoir une douzaine de cadeaux en une semaine et ne se souvenir d'aucun expéditeur. En janvier, le vôtre est celui qui est sur le bureau.</li>
<li><strong>Le message regarde en avant.</strong> « Merci pour l'année dernière » ferme un dossier. « À notre collaboration en 2027 » en ouvre un, et c'est ce que vous voulez sous les yeux d'un client au moment du renouvellement.</li>
<li><strong>Il n'exclut personne.</strong> Tous vos clients et collègues ne fêtent pas Noël. Tous commencent une nouvelle année.</li>
<li><strong>Le mois en a besoin.</strong> Janvier est le creux du calendrier. Un cadeau reçu un mardi gris de la deuxième semaine fait plus pour une équipe que le même cadeau dans une semaine déjà remplie de partys.</li>
</ul>

<p>Si décembre vous a échappé, vous n'avez pas à vous excuser. Envoyez-le comme cadeau du Nouvel An, dites-le sur la carte, et on y verra un choix.</p>

<h2>Le calendrier de janvier 2027</h2>

<p>Le jour de l'An tombe un vendredi. Pour la plupart des bureaux, le premier jour de travail est donc le lundi 4 janvier. Planifiez autour de ces dates.</p>

<table>
<thead>
<tr><th>Quand</th><th>Quoi faire</th></tr>
</thead>
<tbody>
<tr><td>Avant le 18 décembre</td><td>Arrêtez la liste et le budget, puis envoyez-nous votre demande de <a href="/fr/corporate/quote">soumission d'entreprise</a>, pour que la commande soit prête à la réouverture des bureaux.</td></tr>
<tr><td>Du 21 décembre au 1er janvier</td><td>Adresses à domicile seulement. Les bureaux sont fermés ou à moitié vides, et ce qui se mange attendrait deux semaines à la réception.</td></tr>
<tr><td>Du 4 au 8 janvier</td><td>La semaine du retour. Idéale pour les cadeaux d'équipe remis lors d'une réunion de lancement. Pour les clients, la deuxième moitié de la semaine vaut mieux que le lundi, quand tout le monde trie ses courriels.</td></tr>
<tr><td>Du 11 au 15 janvier</td><td>La meilleure semaine pour les clients. Ils sont réinstallés, on se souhaite encore la bonne année et personne d'autre n'envoie quoi que ce soit.</td></tr>
<tr><td>Du 18 au 29 janvier</td><td>Encore très bien. Remplacez « Bonne année » sur la carte par « À l'année qui commence » ou par un simple merci.</td></tr>
<tr><td>Du 1er au 5 février</td><td>Les cadeaux du Nouvel An lunaire, avant le samedi 6 février, pour les clients et les collègues qui le célèbrent.</td></tr>
</tbody>
</table>

<h2>Les cadeaux du Nouvel An pour les employés</h2>

<p>Un cadeau d'équipe en janvier dit une chose qu'un cadeau de décembre ne peut pas dire : l'année commence avec eux. Il fonctionne bien quand on le rattache à un moment précis, comme la première réunion générale, le jour où l'on présente les objectifs ou le premier vendredi du retour.</p>

<p>Les règles des cadeaux au personnel ne changent pas avec le mois. Tout le monde reçoit la même chose, ou les catégories suivent un critère visible comme les années de service. Les employés à temps partiel et les contractuels qui ont travaillé l'année avec vous sont sur la liste, tout comme les personnes en congé parental ou de maladie. Pour le personnel hybride ou à distance, livrez à domicile : demandez l'adresse souhaitée au moyen d'un court formulaire et laissez à chacun la possibilité de choisir le bureau. Notre guide des <a href="/fr/guides/gifts-for-remote-employees-canada">cadeaux pour les employés à distance</a> explique comment recueillir les adresses correctement.</p>

<p>Janvier a aussi ses propres occasions. Les nouvelles recrues arrivent souvent dans les premières semaines de l'année, et un panier sur le bureau le premier jour coûte peu et marque longtemps. Les promotions entrent en vigueur, les anniversaires de service recommencent, et quelqu'un prend sa retraite à la fin de l'exercice. Les paniers <a href="/fr/occasions/new-job">nouvel emploi</a>, <a href="/fr/occasions/congratulations">félicitations</a> et <a href="/fr/occasions/retirement">retraite</a> sont faits pour ces journées, et toute la gamme pour les équipes se trouve sous <a href="/fr/recipients/employees">cadeaux pour employés</a>.</p>

<p>Côté fiscal, la limite de l'Agence du revenu du Canada pour les cadeaux non monétaires à un employé se calcule par année civile. Un cadeau remis en janvier compte donc pour 2027, et non pour l'année que vous venez de fermer. Les règles, et ce qu'elles signifient pour les paniers gourmands, sont expliquées dans notre guide des <a href="/fr/guides/corporate-gifting-ontario-cra-rules-budgets-timing">cadeaux d'entreprise en Ontario</a>. Vérifiez votre situation avec votre comptable.</p>

<h2>Les cadeaux du Nouvel An pour les clients</h2>

<p>Classez la liste de clients avant de choisir quoi que ce soit. La plupart des entreprises ont besoin de deux groupes, pas plus.</p>

<p>Le premier réunit la poignée de comptes dont l'année a dépendu. Ils reçoivent un cadeau plus grand, une ligne sur la carte écrite par la personne qui gère le compte, et une livraison adressée à quelqu'un en particulier. Le second, c'est tout le reste de la clientèle, qui reçoit un seul et même cadeau, bien envoyé. Les gens d'une même entreprise comparent : les deux cadeaux devraient différer par la taille, jamais par le soin.</p>

<p>Ajoutez ensuite les noms que la plupart des listes oublient : le comptable ou l'avocate qui vous envoie des clients, le fournisseur qui a fait passer une commande urgente, le client qui ne donne plus de nouvelles depuis l'automne. Le cadeau du Nouvel An est l'une des rares raisons naturelles de reprendre contact avec un compte inactif, parce qu'il ne demande rien.</p>

<p>Les banques, les assureurs, les hôpitaux, les conseils scolaires et les bureaux gouvernementaux limitent habituellement ce que leur personnel peut accepter. La solution courante est un seul panier adressé à toute l'équipe et déposé dans la cuisine. En cas de doute, posez la question à votre contact avant d'envoyer. Les <a href="/fr/recipients/clients">cadeaux pour clients</a> sont un bon point de départ, et <a href="/fr/guides/corporate-gift-hampers-how-to-choose">comment choisir un panier d'entreprise</a> explique ce qui en fait un dont on se souvient.</p>

<h2>Le cadeau au patron et aux collègues</h2>

<p>Ces cadeaux sortent de votre poche, et le conseil est le même qu'en décembre : restez modeste, et ne donnez jamais à quelqu'un l'impression qu'il vous en doit un.</p>

<p>Pour un gestionnaire, offrez en groupe. L'équipe se cotise pour un seul cadeau, tout le monde signe la carte et personne ne se démarque. Pour les une ou deux personnes avec qui vous travaillez de plus près, quelque chose qui se mange ou se boit suffit amplement : du café, du thé ou une douceur. Et si vous dirigez vous-même une équipe, un petit cadeau identique pour chacun dans la semaine du retour est une belle façon d'ouvrir l'année.</p>

<h2>Quoi envoyer</h2>

<p>Janvier n'appelle pas les mêmes choses que décembre.</p>

<p>Pour un bureau, envoyez de la nourriture qu'on ouvre dans la cuisine et qu'on partage sans assiettes : des <a href="/fr/category/gourmet">collations gourmandes</a>, du <a href="/fr/category/chocolate">chocolat</a>, du <a href="/fr/category/coffee-tea">café et du thé</a>. Pour une adresse à domicile, un <a href="/fr/category/spa-wellness">panier spa et bien-être</a> s'accorde avec le mois, quand la plupart des gens veulent du calme après les Fêtes. Évitez tout ce qui rappelle Noël. Du ruban rouge et du houx dans la deuxième semaine de janvier, cela sent le fond d'inventaire.</p>

<p>Évitez aussi le cliché de janvier. Les agendas, les articles de mise en forme et tout ce qui laisse entendre qu'il faudrait s'améliorer disent aux gens ce que vous pensez qu'ils devraient corriger. Le cadeau d'un employeur devrait être un plaisir, sans devoirs à faire.</p>

<p>Aucun de nos paniers ne contient de vin, de bière ou de spiritueux. C'est encore plus utile en janvier que le reste de l'année : une bonne part de n'importe quelle équipe passe le mois sans alcool, et certains collègues ne boivent jamais. Pour les listes variées, il existe une <a href="/fr/category/vegan">sélection végétalienne</a>, et chaque page de produit indique exactement ce que le panier contient, ce qui permet de vérifier les allergies avant de commander.</p>

<h2>Quoi écrire sur une carte du Nouvel An au travail</h2>

<p>Chaque cadeau comprend une carte-message imprimée. Pour les commandes d'entreprise, nous pouvons y ajouter votre image de marque ou imprimer un message différent pour chaque destinataire. Tenez-vous-en à deux ou trois lignes et, pour les clients clés, laissez le responsable du compte écrire les siennes.</p>

<h3>Aux employés</h3>

<ul>
<li>« Bonne année. Merci pour tout ce que vous avez donné en 2026. Nous sommes heureux de commencer 2027 avec vous. »</li>
<li>« Bon retour. L'an dernier a demandé beaucoup de travail, et vous l'avez porté. Voici de quoi adoucir la première semaine. »</li>
<li>« Une nouvelle année, et les mêmes remerciements. Rien de tout cela ne se ferait sans vous. »</li>
<li>Pour une nouvelle recrue : « Bienvenue dans l'équipe. Nous sommes contents que vous commenciez l'année avec nous. »</li>
</ul>

<h3>Aux clients</h3>

<ul>
<li>« Bonne année. Merci de votre confiance en 2026. Nous avons hâte de poursuivre le travail avec vous. »</li>
<li>« Nous vous souhaitons, à vous et à votre équipe, une année 2027 en santé et pleine de succès. C'est un plaisir de travailler avec vous. »</li>
<li>« Nous avons évité la cohue de décembre exprès. Bonne année, et merci pour cette belle année ensemble. »</li>
<li>À un client dont vous n'avez pas eu de nouvelles depuis un moment : « Cela fait un bout de temps. Toute l'équipe vous souhaite un bon début d'année 2027. »</li>
</ul>

<h3>Aux partenaires et aux sources de recommandations</h3>

<ul>
<li>« Merci pour chaque recommandation l'an dernier. À d'autres projets ensemble en 2027. »</li>
<li>« Bonne année, et merci d'être aussi agréable à côtoyer au travail. »</li>
</ul>

<p>Pour les cartes personnelles à la famille et aux amis, voyez nos <a href="/fr/guides/new-years-eve-gifts-what-to-bring-new-year-wishes">vœux de bonne année pour 2027</a>. Des conseils plus généraux se trouvent dans <a href="/fr/guides/what-to-write-in-a-gift-message">quoi écrire dans un message de cadeau</a>.</p>

<h2>Comment commander pour une liste</h2>

<p>Une commande en ligne peut contenir jusqu'à dix paniers. Au-delà, ou si les cadeaux partent vers plusieurs adresses, <a href="/fr/corporate/quote">envoyez-nous votre liste et votre budget</a>. Nous répondons à chaque demande de soumission en un jour ouvrable. Nous livrons à chaque adresse de la liste partout en Ontario, nous expédions par messager au-delà, et vous recevez une seule facture.</p>

<p>S'il vous faut quelque chose cette semaine, les coffrets prêts à envoyer de notre <a href="/fr/corporate">page entreprises</a> partent sans attendre de soumission, et une grande partie de Mississauga et du Grand Toronto profite de la <a href="/fr/delivery">livraison le jour même ou le lendemain</a>. Les commandes de trois paniers ou plus demandent deux jours de préparation.</p>

<h2>Questions fréquentes</h2>

<h3>Janvier, est-ce trop tard pour un cadeau d'entreprise des Fêtes?</h3>

<p>Non. Envoyé avec un message de bonne année, il est à l'heure. Ce qui a l'air en retard, c'est un panier aux couleurs de Noël qui arrive le 6 janvier. Choisissez donc un cadeau sans rien de Noël et écrivez la carte pour l'année à venir.</p>

<h3>Les cadeaux du Nouvel An aux employés sont-ils imposables?</h3>

<p>L'ARC les traite comme n'importe quel autre cadeau non monétaire. La date ne change rien, sauf l'année dans laquelle le cadeau est compté. Les limites sont expliquées dans notre <a href="/fr/guides/corporate-gifting-ontario-cra-rules-budgets-timing">guide des cadeaux d'entreprise</a>.</p>

<h3>Faut-il envoyer des cadeaux à Noël et au Nouvel An?</h3>

<p>La plupart des entreprises choisissent l'un ou l'autre. Si le budget permet les deux, gardez décembre pour votre équipe et janvier pour les clients, puisque c'est à ce moment que chacun y prête le plus d'attention.</p>

<h3>Et le Nouvel An lunaire?</h3>

<p>Il tombe le samedi 6 février 2027. Pour les clients et les collègues qui le célèbrent, un cadeau dans la première semaine de février compte plus qu'un cadeau en décembre. Les douceurs et le thé sont les classiques. Les usages sont décrits dans notre <a href="/fr/guides/holiday-gift-hampers-hanukkah-new-year-orthodox-christmas">guide de la saison des Fêtes</a>.</p>

<p>Vous achetez aussi pour la famille et les amis? Voyez nos <a href="/fr/guides/new-year-gift-ideas-for-family-friends-him-her">idées de cadeaux du Nouvel An pour 2027</a>.</p>`,
  },
};
