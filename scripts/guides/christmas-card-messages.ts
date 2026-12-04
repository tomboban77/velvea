import type { GuideSeed } from "./types";

/**
 * "What to write in a Christmas card" is one of the largest December searches
 * and none of the Christmas guides answers it: `gift-message.ts` has no
 * Christmas examples at all, and the work guide only covers the office card.
 * Targets "what to write in a Christmas card", "Christmas card messages for
 * family / friends / coworkers", "Christmas message for someone grieving",
 * "short Christmas wishes", and in French "quoi écrire dans une carte de
 * Noël", "vœux de Noël".
 *
 * The French body is written for French speakers, not translated line by
 * line: the wishes are the ones people actually use in Quebec and Ontario
 * ("Joyeuses Fêtes", "santé, bonheur", "le paradis à la fin de vos jours").
 *
 * Our own facts: every gift carries a printed message card with room for a
 * few sentences (checkout caps it; the copy gives no number). No product
 * names and no prices. Messages are plain lists on purpose, and there is no
 * bold-lead list anywhere in the guide.
 */
export const christmasCardMessages: GuideSeed = {
  slug: "what-to-write-in-a-christmas-card-messages-wishes",
  category: "ETIQUETTE",
  readMinutes: 7,
  featured: false,
  title: {
    en: "What to write in a Christmas card: messages for family, friends, coworkers and the hard cases",
    fr: "Quoi écrire dans une carte de Noël : des vœux pour la famille, les amis, les collègues et les cas délicats",
  },
  excerpt: {
    en: "The card is open, the pen is in your hand, and \"Merry Christmas, love from us\" is all that comes. Here are messages you can copy or adapt for parents, grandparents, friends far away, coworkers, clients, and the people who are having a hard December.",
    fr: "La carte est ouverte, le stylo est dans votre main, et rien ne vient après « Joyeux Noël ». Voici des vœux à copier ou à adapter pour les parents, les grands-parents, les amis au loin, les collègues, les clients et ceux pour qui décembre est difficile.",
  },
  seoTitle: {
    en: "What to Write in a Christmas Card: 40+ Messages and Wishes",
    fr: "Quoi écrire dans une carte de Noël : plus de 40 idées de vœux",
  },
  seoDescription: {
    en: "Christmas card messages for family, friends, coworkers, clients and neighbours, plus what to write to someone grieving or alone this year, short wishes for gift tags, and Merry Christmas or Happy Holidays.",
    fr: "Des vœux de Noël pour la famille, les amis, les collègues, les clients et les voisins, quoi écrire à une personne en deuil ou seule cette année, des mots courts pour une étiquette, et Joyeux Noël ou Joyeuses Fêtes.",
  },
  body: {
    en: `<p>Most people write the same eight words in every Christmas card and feel slightly guilty about it. The trouble is rarely a lack of feeling. It is that a blank card asks you to sum up a year and a relationship in a space the size of a playing card, with twenty more cards waiting.</p>

<p>The messages below are meant to be taken. Copy one as it is, or change a name and a detail and make it yours.</p>

<h2>A simple way to write any card</h2>

<p>A good card has three parts and none of them is long. Start with the greeting. Add one line that could only be written to this person: something that happened this year, something you are looking forward to, a thank-you. Then close with a wish for the year ahead. The middle line does all the work. "Merry Christmas, hope you have a lovely day" could go to anyone. "Merry Christmas. I still think about that weekend at the lake" could only go to one person.</p>

<h2>Parents</h2>

<ul>
<li>"Merry Christmas, Mum and Dad. Every year I notice a bit more how much you did to make this day what it was for us. Thank you."</li>
<li>"Merry Christmas. The house, the food, the noise: it is still my favourite day of the year, and that is your doing."</li>
<li>"To Mum and Dad. We cannot wait to be at your table. Save me the corner piece."</li>
<li>"Merry Christmas, Dad. Thank you for answering the phone every time the car made a noise this year."</li>
</ul>

<h2>Grandparents</h2>

<ul>
<li>"Merry Christmas, Grandma. Nobody's shortbread comes close. I am coming for the recipe in January, and for the visit."</li>
<li>"Merry Christmas, Nana and Grandpa. The children talk about your house all year. We will see you on Boxing Day."</li>
<li>"Wishing you a warm and easy Christmas. I think of you every time it snows."</li>
</ul>

<h2>Your partner</h2>

<ul>
<li>"Merry Christmas. Another year, and you are still the person I want to tell everything to first."</li>
<li>"Our first Christmas in our own place. I would not change a thing, except possibly the tree stand."</li>
<li>"Merry Christmas, my love. Thank you for this year, the hard parts included."</li>
</ul>

<h2>Brothers, sisters and grown-up children</h2>

<ul>
<li>"Merry Christmas. You are still not getting the remote. Love you."</li>
<li>"Merry Christmas to you and the kids. I am proud of the year you have had, even if I do not say it."</li>
<li>"Your first Christmas in the new house. May the oven behave and the guests leave on time."</li>
</ul>

<h2>Friends</h2>

<ul>
<li>"Merry Christmas. This year would have been a lot harder without you in it."</li>
<li>"Happy Christmas to all of you. Let us make a plan for January and keep it this time."</li>
<li>"Merry Christmas from our chaos to yours."</li>
</ul>

<h2>Family and friends far away</h2>

<p>When someone is in another city or another country, say the distance out loud. It is what you are both thinking.</p>

<ul>
<li>"Merry Christmas from all of us. There is an empty chair with your name on it, and we are holding it for next year."</li>
<li>"We will call on Christmas morning, your time. Until then, open this and think of home."</li>
<li>"Merry Christmas. The miles feel longest this week. We love you and we are counting down to the summer."</li>
</ul>

<p>If you are sending a gift with the card, our guide to <a href="/guides/send-a-gift-to-canada-from-usa-uk-abroad">sending a Christmas gift to Canada from abroad</a> covers the practical side.</p>

<h2>Neighbours, teachers and people you see every week</h2>

<ul>
<li>"Merry Christmas, and thank you for keeping an eye on the house in August. We are lucky to live next door to you."</li>
<li>"Thank you for everything you have done for Maya this term. She comes home happy, and that is down to you. Merry Christmas."</li>
<li>"Wishing you a good Christmas and a quiet week off. You have earned it."</li>
</ul>

<p>For teachers, the <a href="/guides/teacher-christmas-gifts-how-much-to-spend-class-gift">teacher gift guide</a> has more on what to give and how much.</p>

<h2>Coworkers, your boss and clients</h2>

<p>Keep work cards short and specific, and leave out anything you would not say across a desk. One real thank-you beats three lines of good wishes.</p>

<ul>
<li>"Merry Christmas. Thanks for making Mondays bearable this year."</li>
<li>"Happy holidays, and thank you for your patience with every one of my questions since March."</li>
<li>"Thank you for a year of steady leadership. I hope you have a real break."</li>
<li>"Thank you for your trust this year. It has been a pleasure working with your team, and we look forward to 2027."</li>
</ul>

<p>There is more on this, including who should sign a card to the boss, in our guide to <a href="/guides/christmas-gifts-for-clients-employees-coworkers">Christmas gifts at work</a>.</p>

<h2>Merry Christmas or Happy Holidays?</h2>

<p>Write "Merry Christmas" to people you know celebrate it. Write "Happy Holidays" or "Season's Greetings" when you do not know, or when the card goes to a whole office or a client list. If they keep another holiday in December or January, name that one. Our <a href="/guides/holiday-gift-hampers-hanukkah-new-year-orthodox-christmas">guide to the wider holiday season</a> has the dates. When in doubt, "Wishing you a happy new year" is true for everyone.</p>

<h2>When Christmas is hard for them</h2>

<p>These are the cards people put off, and the ones that matter most. Do not write "Merry", and do not try to cheer anyone up. Say that you know, and that you are there.</p>

<h3>The first Christmas after a death</h3>

<ul>
<li>"I know this Christmas will not be like the others. I am thinking of you, and of him, and I am here whenever you want company."</li>
<li>"No need to reply or to be cheerful. I only wanted you to know you are on my mind this week."</li>
<li>"Her chair will be missed at every table this year. Holding you close."</li>
</ul>

<h3>Someone who is ill, or caring for someone who is</h3>

<ul>
<li>"Wishing you a gentle Christmas and an easier year. I am bringing dinner on the 27th and I will not take no for an answer."</li>
<li>"Thinking of you both. Rest is a fine way to spend Christmas."</li>
</ul>

<h3>Someone spending it alone</h3>

<ul>
<li>"Merry Christmas. I will ring you on the day at eleven, so have the kettle on."</li>
<li>"There is a place for you at ours on Boxing Day, and we mean it."</li>
</ul>

<p>Our <a href="/guides/sympathy-gift-ideas-what-to-send-when-someone-dies">sympathy guide</a> has more on what to say, and what to leave out, after a loss.</p>

<h2>Short wishes for a gift tag</h2>

<ul>
<li>"Merry Christmas. Open before the 25th at your own risk."</li>
<li>"With love and far too much chocolate."</li>
<li>"For the whole house. Share nicely."</li>
<li>"Thinking of you this Christmas."</li>
<li>"Thank you for this year."</li>
<li>"Warm wishes from our family to yours."</li>
</ul>

<h2>Funny ones, for people who will take it well</h2>

<ul>
<li>"Merry Christmas. Please accept this in place of the phone calls I owe you."</li>
<li>"I was going to write something from the heart, but there is a gift attached, so we are even."</li>
<li>"Another year of putting up with me. This is the least I could do, and I checked."</li>
</ul>

<h2>For a card with faith in it</h2>

<ul>
<li>"May the peace and joy of Christmas be with you and your family, today and through the year."</li>
<li>"Wishing you a blessed Christmas. You are in our prayers."</li>
</ul>

<h2>What to leave out</h2>

<p>Leave out the year's news in full, which belongs in a letter or a phone call. Leave out advice, however kindly meant. Do not apologise at length for being out of touch, because one line is enough: "I have been a terrible correspondent and I think of you often." And do not mention the gift's price, the trouble it took, or what you hope to get back.</p>

<h2>If the card travels with a gift</h2>

<p>Every Velvea basket goes out with a printed message card, and you type the message at checkout. It has room for a few sentences, so choose one of the shorter messages above and sign it with the names they call you. If the gift is going to a household, address the card to all of them.</p>

<p>The <a href="/occasions/christmas">Christmas baskets</a> are here, and if you are running short of time, the <a href="/guides/last-minute-christmas-gifts-gta-delivery-deadlines">Christmas deadlines guide</a> has the last order dates. For the week after, our <a href="/guides/new-years-eve-gifts-what-to-bring-new-year-wishes">New Year guide</a> has wishes for 2027, and for other occasions, see <a href="/guides/what-to-write-in-a-gift-message">what to write in a gift message</a>.</p>`,

    fr: `<p>La plupart des gens écrivent les mêmes six mots dans toutes leurs cartes de Noël et s'en veulent un peu. Ce n'est presque jamais par manque de sentiment. Une carte blanche demande de résumer une année et une relation dans un espace grand comme une carte à jouer, pendant que vingt autres cartes attendent.</p>

<p>Les vœux qui suivent sont là pour être pris. Copiez-en un tel quel, ou changez un prénom et un détail pour le faire vôtre.</p>

<h2>Une façon simple d'écrire n'importe quelle carte</h2>

<p>Une bonne carte tient en trois parties, toutes courtes. Commencez par la salutation. Ajoutez une phrase qui ne pourrait s'adresser qu'à cette personne : un moment de l'année, un projet à venir, un merci. Terminez par un souhait pour l'année qui vient. C'est la phrase du milieu qui fait tout le travail. « Joyeux Noël, passe une belle journée » peut aller à n'importe qui. « Joyeux Noël. Je repense encore à notre fin de semaine au chalet » ne peut aller qu'à une seule personne.</p>

<h2>Les parents</h2>

<ul>
<li>« Joyeux Noël, maman et papa. Chaque année, je vois un peu mieux tout ce que vous avez fait pour que cette journée soit ce qu'elle était pour nous. Merci. »</li>
<li>« Joyeux Noël. La maison, la bouffe, le bruit : c'est encore ma journée préférée de l'année, et c'est grâce à vous. »</li>
<li>« À maman et papa. On a hâte d'être à votre table. Gardez-moi un morceau de tourtière. »</li>
<li>« Joyeux Noël, papa. Merci d'avoir répondu au téléphone chaque fois que l'auto a fait un bruit cette année. »</li>
</ul>

<h2>Les grands-parents</h2>

<ul>
<li>« Joyeux Noël, grand-maman. Personne ne fait le sucre à la crème comme toi. Je viens chercher la recette en janvier, et te voir par la même occasion. »</li>
<li>« Joyeux Noël, mamie et papi. Les enfants parlent de votre maison toute l'année. On se voit le 26. »</li>
<li>« Je vous souhaite un Noël doux et tranquille. Je pense à vous chaque fois qu'il neige. »</li>
</ul>

<h2>Votre conjoint ou votre conjointe</h2>

<ul>
<li>« Joyeux Noël. Une année de plus, et tu es encore la première personne à qui je veux tout raconter. »</li>
<li>« Notre premier Noël chez nous. Je ne changerais rien, sauf peut-être le pied du sapin. »</li>
<li>« Joyeux Noël, mon amour. Merci pour cette année, même pour les bouts difficiles. »</li>
</ul>

<h2>Frères, sœurs et enfants devenus grands</h2>

<ul>
<li>« Joyeux Noël. Tu n'auras toujours pas la télécommande. Je t'aime. »</li>
<li>« Joyeux Noël à toi et aux enfants. Je suis fier de l'année que tu viens de passer, même si je ne le dis pas. »</li>
<li>« Ton premier Noël dans la nouvelle maison. Que le four se tienne tranquille et que la visite parte à l'heure. »</li>
</ul>

<h2>Les amis</h2>

<ul>
<li>« Joyeux Noël. Cette année aurait été pas mal plus dure sans toi. »</li>
<li>« Joyeux Noël à vous tous. On se fait un plan pour janvier, et cette fois on le respecte. »</li>
<li>« Joyeux Noël, de notre chaos au vôtre. »</li>
</ul>

<h2>La famille et les amis au loin</h2>

<p>Quand la personne vit dans une autre ville ou un autre pays, nommez la distance. C'est ce que vous avez tous les deux en tête.</p>

<ul>
<li>« Joyeux Noël de nous tous. Il y a une chaise vide à ton nom, et on te la garde pour l'an prochain. »</li>
<li>« On t'appelle le matin de Noël, à ton heure. D'ici là, ouvre ceci et pense à la maison. »</li>
<li>« Joyeux Noël. Les kilomètres paraissent plus longs cette semaine. On t'aime et on compte les jours jusqu'à l'été. »</li>
</ul>

<p>Si un cadeau accompagne la carte, notre guide pour <a href="/fr/guides/send-a-gift-to-canada-from-usa-uk-abroad">envoyer un cadeau de Noël au Canada depuis l'étranger</a> traite du côté pratique.</p>

<h2>Les voisins, les enseignants et les gens qu'on voit chaque semaine</h2>

<ul>
<li>« Joyeux Noël, et merci d'avoir surveillé la maison en août. Nous avons de la chance de vous avoir comme voisins. »</li>
<li>« Merci pour tout ce que vous avez fait pour Maya cet automne. Elle rentre de l'école contente, et c'est grâce à vous. Joyeux Noël. »</li>
<li>« Je vous souhaite un beau Noël et une semaine de congé tranquille. Vous l'avez bien méritée. »</li>
</ul>

<p>Pour les enseignants, le <a href="/fr/guides/teacher-christmas-gifts-how-much-to-spend-class-gift">guide des cadeaux pour les enseignants</a> en dit plus sur quoi offrir et combien dépenser.</p>

<h2>Les collègues, le patron et les clients</h2>

<p>Au travail, faites court et précis, et laissez de côté ce que vous ne diriez pas de vive voix. Un vrai merci vaut mieux que trois lignes de bons vœux.</p>

<ul>
<li>« Joyeux Noël. Merci d'avoir rendu les lundis supportables cette année. »</li>
<li>« Joyeuses Fêtes, et merci pour ta patience devant chacune de mes questions depuis mars. »</li>
<li>« Merci pour une année menée avec constance. J'espère que vous prendrez de vraies vacances. »</li>
<li>« Merci de votre confiance cette année. Ce fut un plaisir de travailler avec votre équipe, et nous avons hâte à 2027. »</li>
</ul>

<p>Notre guide sur les <a href="/fr/guides/christmas-gifts-for-clients-employees-coworkers">cadeaux de Noël au travail</a> en dit plus, y compris sur qui devrait signer la carte du patron.</p>

<h2>Joyeux Noël ou Joyeuses Fêtes?</h2>

<p>Écrivez « Joyeux Noël » aux gens dont vous savez qu'ils le célèbrent. Écrivez « Joyeuses Fêtes » ou « Meilleurs vœux » quand vous ne le savez pas, ou quand la carte s'adresse à tout un bureau ou à une liste de clients. Si la personne célèbre une autre fête en décembre ou en janvier, nommez celle-là. Notre <a href="/fr/guides/holiday-gift-hampers-hanukkah-new-year-orthodox-christmas">guide de la saison des Fêtes</a> en donne les dates. Dans le doute, « Bonne et heureuse année » convient à tout le monde, et les vœux traditionnels aussi : « Santé, bonheur et prospérité, et le paradis à la fin de vos jours. »</p>

<h2>Quand Noël est difficile pour la personne</h2>

<p>Ce sont les cartes qu'on remet à plus tard, et celles qui comptent le plus. N'écrivez pas « Joyeux », et n'essayez pas de remonter le moral de qui que ce soit. Dites que vous savez, et que vous êtes là.</p>

<h3>Le premier Noël après un décès</h3>

<ul>
<li>« Je sais que ce Noël ne ressemblera pas aux autres. Je pense à toi, et à lui, et je suis là dès que tu veux de la compagnie. »</li>
<li>« Pas besoin de répondre ni d'avoir le cœur à la fête. Je voulais seulement que tu saches que je pense à toi cette semaine. »</li>
<li>« Sa chaise manquera à toutes les tables cette année. Je te serre fort. »</li>
</ul>

<h3>Une personne malade, ou qui prend soin d'un malade</h3>

<ul>
<li>« Je te souhaite un Noël doux et une année plus facile. J'apporte le souper le 27, et je n'accepterai pas de refus. »</li>
<li>« Je pense à vous deux. Se reposer est une très bonne façon de passer Noël. »</li>
</ul>

<h3>Une personne qui le passe seule</h3>

<ul>
<li>« Joyeux Noël. Je t'appelle le 25 à onze heures, prépare ton café. »</li>
<li>« Il y a une place pour toi chez nous le 26, et ce n'est pas une politesse. »</li>
</ul>

<p>Notre <a href="/fr/guides/sympathy-gift-ideas-what-to-send-when-someone-dies">guide sur les condoléances</a> en dit plus sur quoi écrire, et quoi taire, après un deuil.</p>

<h2>Des mots courts pour une étiquette</h2>

<ul>
<li>« Joyeux Noël. À ouvrir avant le 25 à tes risques. »</li>
<li>« Avec amour et beaucoup trop de chocolat. »</li>
<li>« Pour toute la maisonnée. On partage. »</li>
<li>« Je pense à toi en ce temps des Fêtes. »</li>
<li>« Merci pour cette année. »</li>
<li>« De notre famille à la vôtre, nos meilleurs vœux. »</li>
</ul>

<h2>Des vœux drôles, pour ceux qui le prendront bien</h2>

<ul>
<li>« Joyeux Noël. Accepte ceci à la place des appels que je te dois. »</li>
<li>« J'allais écrire quelque chose de touchant, mais il y a un cadeau avec la carte, alors on est quittes. »</li>
<li>« Une autre année à m'endurer. C'était la moindre des choses, et j'ai vérifié. »</li>
</ul>

<h2>Pour une carte où la foi a sa place</h2>

<ul>
<li>« Que la paix et la joie de Noël soient avec vous et votre famille, aujourd'hui et tout au long de l'année. »</li>
<li>« Je vous souhaite un saint et joyeux Noël. Vous êtes dans nos prières. »</li>
</ul>

<h2>Ce qu'il vaut mieux laisser de côté</h2>

<p>Laissez de côté le récit complet de l'année, qui a sa place dans une lettre ou un appel. Laissez de côté les conseils, même bien intentionnés. Ne vous excusez pas longuement d'avoir donné peu de nouvelles, une phrase suffit : « Je donne rarement des nouvelles et je pense souvent à toi. » Et ne parlez ni du prix du cadeau, ni du mal qu'il a donné, ni de ce que vous espérez recevoir en retour.</p>

<h2>Si la carte accompagne un cadeau</h2>

<p>Chaque panier Velvea part avec une carte-message imprimée, et vous écrivez le message à la caisse. Il y a de la place pour quelques phrases : choisissez l'un des vœux les plus courts de cette page et signez avec les noms que la personne vous donne. Si le cadeau va à une maisonnée, adressez la carte à tout le monde.</p>

<p>Les <a href="/fr/occasions/christmas">paniers de Noël</a> sont ici, et si le temps presse, le <a href="/fr/guides/last-minute-christmas-gifts-gta-delivery-deadlines">guide des dates limites de Noël</a> donne les dernières dates de commande. Pour la semaine suivante, notre <a href="/fr/guides/new-years-eve-gifts-what-to-bring-new-year-wishes">guide du jour de l'An</a> propose des vœux pour 2027, et pour les autres occasions, voyez <a href="/fr/guides/what-to-write-in-a-gift-message">quoi écrire dans un message de cadeau</a>.</p>`,
  },
};
