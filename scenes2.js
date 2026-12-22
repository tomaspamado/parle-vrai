/* ---------- EVERYDAY SCENES (scenes2) ---------- */
const SCENES_MORE=[
{
"id": "d1",
"title": "Ordering a coffee",
"gist": "Order, takeaway, pay by card",
"t": [
[
"f",
"Bonjour ! Qu'est-ce que je vous sers ?",
"Hello! What can I get you?"
],
[
"me",
"Un café et un croissant, s'il vous plaît.",
"Order a coffee and a croissant, please."
],
[
"f",
"Sur place ou à emporter ?",
"Here or to take away?"
],
[
"me",
"À emporter, merci.",
"Say takeaway, thanks."
],
[
"f",
"Ça fera quatre euros cinquante. Vous payez par carte ?",
"That's 4.50. Paying by card?"
],
[
"me",
"Oui, par carte. Le sans contact, ça marche ?",
"Say yes, by card, and ask if contactless works."
]
]
},
{
"id": "d2",
"title": "At the bakery",
"gist": "Order bread and pastries, pay",
"t": [
[
"f",
"Bonjour, vous désirez ?",
"Hello, what would you like?"
],
[
"me",
"Une baguette et deux pains au chocolat, s'il vous plaît.",
"Order a baguette and two pains au chocolat."
],
[
"f",
"Voilà. Avec ceci ?",
"Here you go. Anything else?"
],
[
"me",
"Ce sera tout, merci. C'est combien ?",
"Say that's all, ask how much."
],
[
"f",
"Trois euros vingt.",
"3.20."
],
[
"me",
"Voilà. Merci, bonne journée !",
"Hand over the money, thank them, wish a good day."
]
]
},
{
"id": "d3",
"title": "Asking directions",
"gist": "Ask where the station is, check, thank",
"t": [
[
"f",
"Oui ? Vous cherchez quelque chose ?",
"Yes? Are you looking for something?"
],
[
"me",
"Excusez-moi, vous savez où est la gare ?",
"Ask if they know where the station is."
],
[
"f",
"Oui, c'est tout droit, puis la deuxième rue à gauche.",
"Straight ahead, then the second street on the left."
],
[
"me",
"Tout droit, puis la deuxième à gauche, c'est ça ?",
"Check: straight, then second on the left?"
],
[
"f",
"Exactement. C'est à cinq minutes à pied.",
"Exactly. It's five minutes on foot."
],
[
"me",
"Super, merci beaucoup ! Bonne journée.",
"Thank them warmly and say have a good day."
]
]
},
{
"id": "d4",
"title": "Supermarket checkout",
"gist": "Loyalty card, bag, card payment, receipt",
"t": [
[
"f",
"Bonjour. Vous avez la carte de fidélité ?",
"Hello. Do you have the loyalty card?"
],
[
"me",
"Non, je l'ai pas, désolé.",
"Say no, you don't have it, sorry."
],
[
"f",
"Pas de souci. Vous voulez un sac ?",
"No worries. Do you want a bag?"
],
[
"me",
"Oui, un sac s'il vous plaît, j'ai pas pris le mien.",
"Say yes please, you didn't bring yours."
],
[
"f",
"Ça fait vingt-trois euros quarante. Carte ou espèces ?",
"23.40. Card or cash?"
],
[
"me",
"Par carte. Je peux avoir le ticket ?",
"Say card, ask for the receipt."
]
]
},
{
"id": "d5",
"title": "At the pharmacy",
"gist": "Describe a headache and sore throat, ask how long",
"t": [
[
"f",
"Bonjour, je peux vous aider ?",
"Hello, can I help you?"
],
[
"me",
"Oui, j'ai mal à la tête depuis ce matin.",
"Say you've had a headache since this morning."
],
[
"f",
"D'accord. Vous avez de la fièvre ?",
"Okay. Do you have a fever?"
],
[
"me",
"Non, pas de fièvre, mais j'ai un peu mal à la gorge.",
"Say no fever, but a bit of a sore throat."
],
[
"f",
"Prenez ça : un comprimé, trois fois par jour, pendant les repas.",
"Take this: one tablet, three times a day, with meals."
],
[
"me",
"D'accord, merci. Je le prends pendant combien de temps ?",
"Say okay thanks, ask for how long you take it."
]
]
},
{
"id": "d6",
"title": "At the restaurant",
"gist": "Reservation, order for two, ask for the bill",
"t": [
[
"f",
"Bonsoir ! Vous avez réservé ?",
"Good evening! Do you have a reservation?"
],
[
"me",
"Oui, au nom de Martin, pour deux.",
"Say yes, under the name Martin, for two."
],
[
"f",
"Parfait. Alors, qu'est-ce que je vous sers ?",
"Perfect. So, what can I get you?"
],
[
"me",
"Je vais prendre le burger, et lui, les pâtes.",
"Order the burger, and the pasta for your friend."
],
[
"f",
"Très bien. Un dessert ou un café, peut-être ?",
"Very good. A dessert or a coffee, maybe?"
],
[
"me",
"Non merci, l'addition s'il vous plaît. On paye séparément.",
"Say no thanks, the bill please, you're paying separately."
]
]
},
{
"id": "d7",
"title": "Booking an appointment",
"gist": "Phone the clinic, change the day, confirm",
"t": [
[
"f",
"Cabinet du docteur Silva, bonjour.",
"Dr Silva's office, hello."
],
[
"me",
"Bonjour, je voudrais prendre rendez-vous, s'il vous plaît.",
"Say hello, you'd like to make an appointment."
],
[
"f",
"Oui. Vous êtes disponible jeudi à dix heures ?",
"Yes. Are you free Thursday at ten?"
],
[
"me",
"Jeudi, ça va être compliqué. Vous avez autre chose vendredi ?",
"Say Thursday is tricky, ask if they have something Friday."
],
[
"f",
"Vendredi à quatorze heures, ça vous va ?",
"Friday at two p.m., does that suit you?"
],
[
"me",
"Oui, parfait. C'est au nom de Martin. Merci, au revoir.",
"Say yes perfect, the name is Martin, thanks, goodbye."
]
]
},
{
"id": "d8",
"title": "Meeting someone new",
"gist": "Introduce yourself, say what you do, where you're from",
"t": [
[
"f",
"Salut ! Moi, c'est Camille, une amie de Léo.",
"Hi! I'm Camille, a friend of Léo's."
],
[
"me",
"Salut Camille ! Moi, c'est Tomás, enchanté.",
"Say hi, you're Tomás, nice to meet you."
],
[
"f",
"Tu fais quoi dans la vie ?",
"What do you do?"
],
[
"me",
"Je suis étudiant en ingénierie électronique, et je joue au rugby.",
"Say you study electronic engineering and play rugby."
],
[
"f",
"Ah cool ! Et tu viens d'où ?",
"Oh cool! And where are you from?"
],
[
"me",
"Je suis portugais, j'habite à Lisbonne.",
"Say you're Portuguese, you live in Lisbon."
]
]
},
{
"id": "d9",
"title": "Rugby club trial",
"gist": "First training session, your position, experience",
"t": [
[
"f",
"Salut ! C'est ton premier entraînement avec nous ?",
"Hi! Is this your first training with us?"
],
[
"me",
"Ouais, c'est mon premier. J'suis un peu stressé.",
"Say yes, your first, you're a bit nervous."
],
[
"f",
"T'inquiète pas. Tu joues à quel poste ?",
"Don't worry. What position do you play?"
],
[
"me",
"Je joue demi de mêlée.",
"Say you play scrum-half."
],
[
"f",
"Cool, on en cherche un ! T'as déjà joué en France ?",
"Cool, we need one! Have you played in France before?"
],
[
"me",
"Non, jamais. Je viens du Portugal.",
"Say no, never, you're from Portugal."
]
]
},
{
"id": "d10",
"title": "Flatmates",
"gist": "Dishes, bins, shopping",
"t": [
[
"f",
"Eh, c'est toi qui as laissé la vaisselle dans l'évier ?",
"Hey, was it you who left the dishes in the sink?"
],
[
"me",
"Ah oui, pardon, j'étais pressé. Je la fais tout de suite.",
"Say oh yes, sorry, you were in a rush, you'll do it right now."
],
[
"f",
"Merci. Et sinon, c'est ton tour de sortir les poubelles.",
"Thanks. And by the way, it's your turn to take out the bins."
],
[
"me",
"Ah ouais, c'est vrai. Je les sors ce soir.",
"Say oh yeah, true, you'll take them out tonight."
],
[
"f",
"Au fait, on fait les courses demain ? Il n'y a plus de lait.",
"By the way, shall we do the shopping tomorrow? There's no milk left."
],
[
"me",
"Ouais, bonne idée. J'peux y aller en rentrant des cours.",
"Say yeah good idea, you can go after classes."
]
]
}
];
Object.assign(V,{"d1-1": {"k": [["cafe", "expresso"], ["croissant"]], "a": [[3, "Un café et un croissant, s'il vous plaît."], [3, "Je vais prendre un café et un croissant, s'il vous plaît."], [3, "Un café et un croissant, svp."], [3, "Je prendrai un café et un croissant."], [3, "Euh, un café et un croissant, s'il vous plaît."], [2, "Bonjour, un café et un croissant, s'il vous plaît."], [2, "Un café, un croissant, merci."], [2, "Un café et un croissant, merci."], [1, "Je voudrais un café et un croissant, s'il vous plaît."], [1, "Pourrais-je avoir un café et un croissant ?"]]}, "d1-3": {"k": [["emporter", "dehors"], ["merci", "plait"]], "a": [[3, "À emporter, merci."], [3, "À emporter, s'il vous plaît."], [3, "Je l'emporte, merci."], [3, "À emporter, svp."], [2, "Je vais le prendre à emporter, merci."], [2, "Ce sera à emporter, merci."], [1, "Je souhaiterais le prendre à emporter, merci."]]}, "d1-5": {"k": [["carte"], ["contact", "marche", "passe", "fonctionne"]], "a": [[3, "Oui, par carte. Le sans contact, ça marche ?"], [3, "Par carte, oui. Ça passe en sans contact ?"], [3, "Carte, oui. Le sans contact, ça marche ?"], [3, "Oui, carte. Sans contact, ça passe ?"], [2, "Oui, par carte. Est-ce que le sans contact marche ?"], [2, "Oui, par carte. Je peux payer sans contact ?"], [1, "Oui, par carte. Le paiement sans contact est-il possible ?"]]}, "d2-1": {"k": [["baguette"], ["pains", "pain", "chocolat"], ["deux"]], "a": [[3, "Une baguette et deux pains au chocolat, s'il vous plaît."], [3, "Je vais prendre une baguette et deux pains au chocolat."], [3, "Une baguette et deux pains au chocolat, svp."], [3, "Euh, une baguette, et deux pains au chocolat, s'il vous plaît."], [2, "Bonjour, une baguette et deux pains au chocolat, s'il vous plaît."], [2, "Une baguette, deux pains au chocolat, merci."], [1, "Je voudrais une baguette et deux pains au chocolat, s'il vous plaît."]]}, "d2-3": {"k": [["tout", "rien"], ["combien", "doit", "devez"]], "a": [[3, "Ce sera tout, merci. C'est combien ?"], [3, "Ce sera tout. Je vous dois combien ?"], [3, "C'est tout, merci. Ça fait combien ?"], [3, "Ça sera tout. C'est combien ?"], [2, "Ce sera tout, merci. Combien je vous dois ?"], [2, "C'est tout, merci. Combien ça coûte ?"], [1, "Ce sera tout, merci. Combien vous dois-je ?"]]}, "d2-5": {"k": [["voila", "tenez", "voici"], ["journee", "merci"]], "a": [[3, "Voilà. Merci, bonne journée !"], [3, "Voilà, bonne journée !"], [3, "Tenez, merci, bonne journée !"], [3, "Voilà. Merci, bonne journée à vous !"], [2, "Voici, merci. Bonne journée."], [2, "Voilà, merci. Passez une bonne journée."], [1, "Je vous remercie, bonne journée."]]}, "d3-1": {"k": [["gare"], ["ou", "savez", "sait", "par"]], "a": [[3, "Excusez-moi, vous savez où est la gare ?"], [3, "Pardon, vous savez où c'est, la gare ?"], [3, "Excusez-moi, la gare, c'est par où ?"], [3, "Excuse-moi, tu sais où est la gare ?"], [2, "Bonjour, vous savez où est la gare, s'il vous plaît ?"], [2, "Excusez-moi, où est la gare ?"], [1, "Pourriez-vous m'indiquer où se trouve la gare ?"]]}, "d3-3": {"k": [["droit"], ["deuxieme", "seconde"], ["gauche"]], "a": [[3, "Tout droit, puis la deuxième à gauche, c'est ça ?"], [3, "Donc tout droit, puis la deuxième à gauche ?"], [3, "Ok, tout droit et la deuxième à gauche, c'est ça ?"], [3, "Tout droit, deuxième à gauche, ok."], [2, "Alors tout droit, et ensuite la deuxième rue à gauche ?"], [1, "Si je comprends bien, il faut aller tout droit puis tourner à la deuxième rue à gauche ?"]]}, "d3-5": {"k": [["merci"], ["journee", "soiree", "bon"]], "a": [[3, "Super, merci beaucoup ! Bonne journée."], [3, "Top, merci beaucoup, bonne journée !"], [3, "Génial, merci ! Bonne journée !"], [3, "Merci beaucoup, bonne journée !"], [2, "Parfait, merci beaucoup, bonne journée."], [1, "Je vous remercie beaucoup. Bonne journée."]]}, "d4-1": {"k": [["non", "pas"], ["desole", "carte", "fidelite"]], "a": [[3, "Non, j'l'ai pas, désolé."], [3, "Non, j'en ai pas, désolé."], [3, "Non, je l'ai pas."], [3, "Non, pas de carte, désolé."], [2, "Non, je ne l'ai pas, désolé."], [1, "Non, je n'en possède pas, désolé."]]}, "d4-3": {"k": [["sac"], ["oui", "plait"], ["pris", "mien", "oublie", "pas"]], "a": [[3, "Oui, un sac, s'il vous plaît."], [3, "Ouais, un sac, j'ai oublié le mien."], [3, "Oui, un sac, j'ai pas pris le mien."], [3, "Oui, j'ai oublié mon sac, donc un sac s'il vous plaît."], [2, "Oui, un sac s'il vous plaît, j'ai oublié le mien."], [1, "Oui, s'il vous plaît, je n'ai pas pris le mien."]]}, "d4-5": {"k": [["carte"], ["ticket", "recu"]], "a": [[3, "Par carte. Je peux avoir le ticket ?"], [3, "Carte. Je peux avoir le ticket, s'il vous plaît ?"], [3, "Par carte, et le ticket, s'il vous plaît."], [3, "Carte. Vous pouvez me donner le ticket ?"], [2, "Par carte. Est-ce que je peux avoir le ticket ?"], [1, "Par carte. Pourrais-je avoir le ticket de caisse ?"]]}, "d5-1": {"k": [["mal"], ["tete", "crane"], ["matin", "depuis"]], "a": [[3, "J'ai mal à la tête depuis ce matin."], [3, "Oui, j'ai mal au crâne depuis ce matin."], [3, "Ouais, j'ai super mal à la tête depuis ce matin."], [3, "Depuis ce matin, j'ai mal à la tête."], [2, "Oui, j'ai mal à la tête depuis ce matin."], [2, "Bonjour, j'ai un mal de tête depuis ce matin."], [1, "Oui, je souffre d'un mal de tête depuis ce matin."]]}, "d5-3": {"k": [["non", "pas"], ["fievre"], ["gorge"]], "a": [[3, "Non, pas de fièvre, mais j'ai un peu mal à la gorge."], [3, "Non, de fièvre j'en ai pas, mais j'ai mal à la gorge."], [3, "Non, pas de fièvre. Juste un peu mal à la gorge."], [3, "Non, j'ai pas de fièvre, mais j'ai mal à la gorge."], [2, "Non, je n'ai pas de fièvre, mais j'ai un peu mal à la gorge."], [1, "Non, pas de fièvre, mais une légère douleur à la gorge."]]}, "d5-5": {"k": [["combien"], ["temps", "jours", "longtemps"], ["prendre", "prends", "dois"]], "a": [[3, "D'accord, merci. Je le prends pendant combien de temps ?"], [3, "Ok, merci. Combien de temps je dois le prendre ?"], [3, "D'accord, et je le prends combien de temps ?"], [3, "Ok merci, et je le prends pendant combien de jours ?"], [2, "D'accord, merci. Je dois le prendre pendant combien de temps ?"], [1, "Je vous remercie. Pendant combien de temps dois-je le prendre ?"]]}, "d6-1": {"k": [["reserve", "nom", "reservation"], ["deux", "personnes"]], "a": [[3, "Oui, au nom de Martin, pour deux."], [3, "Oui, j'ai réservé au nom de Martin, pour deux personnes."], [3, "Ouais, au nom de Martin, on est deux."], [3, "Oui, une table pour deux au nom de Martin."], [2, "Oui, j'ai une réservation au nom de Martin pour deux."], [1, "Oui, j'ai réservé une table pour deux personnes au nom de Martin."]]}, "d6-3": {"k": [["burger", "prendre", "prends", "prendrai"], ["pates", "lui", "elle", "ami"]], "a": [[3, "Moi, je prends le burger, et lui, les pâtes."], [3, "Un burger pour moi, et les pâtes pour lui."], [3, "Le burger pour moi, et les pâtes pour lui."], [3, "Je vais prendre le burger, et lui, les pâtes."], [2, "Je vais prendre un burger et lui prendra les pâtes."], [1, "Je prendrai le burger, et mon ami prendra les pâtes."]]}, "d6-5": {"k": [["non", "merci"], ["addition", "note"], ["separement", "separe", "chacun"]], "a": [[3, "Non merci, l'addition s'il vous plaît. On paye séparément."], [3, "Non, ça ira, l'addition s'il vous plaît."], [3, "Non merci, on va prendre l'addition. On paye séparé."], [3, "Non, juste l'addition, s'il vous plaît. On paye séparément."], [2, "Non merci. L'addition, s'il vous plaît. On va payer séparément."], [1, "Non, merci. Pourrions-nous avoir l'addition, s'il vous plaît ?"]]}, "d7-1": {"k": [["rendez", "rdv"], ["prendre", "voudrais", "veux", "aimerais"]], "a": [[3, "Bonjour, je voudrais prendre rendez-vous, s'il vous plaît."], [3, "Bonjour, j'aimerais prendre rendez-vous."], [3, "Bonjour, je voudrais un rendez-vous, s'il vous plaît."], [3, "Bonjour, c'est pour prendre un rendez-vous."], [2, "Bonjour, je souhaiterais prendre rendez-vous."], [1, "Bonjour, je souhaiterais obtenir un rendez-vous, s'il vous plaît."]]}, "d7-3": {"k": [["jeudi"], ["pas", "complique", "possible"], ["vendredi", "autre"]], "a": [[3, "Jeudi, ça va être compliqué. Vous avez autre chose vendredi ?"], [3, "Jeudi, c'est compliqué. Vous avez quelque chose vendredi ?"], [3, "Jeudi, j'peux pas. Vous avez autre chose vendredi ?"], [3, "Jeudi, ça passe pas. Vous auriez vendredi ?"], [2, "Jeudi, ce n'est pas possible pour moi. Auriez-vous autre chose vendredi ?"], [1, "Malheureusement, jeudi ne me convient pas. Auriez-vous une disponibilité vendredi ?"]]}, "d7-5": {"k": [["oui", "parfait", "super", "marche", "ok"], ["nom", "martin"], ["merci", "revoir"]], "a": [[3, "Oui, parfait. C'est au nom de Martin. Merci, au revoir."], [3, "Oui, ça marche. Au nom de Martin. Merci, bonne journée."], [3, "Oui, super. C'est Martin. Merci, au revoir !"], [3, "Ok parfait, au nom de Martin, merci !"], [2, "Oui, ça me convient. Au nom de Martin. Merci, au revoir."], [1, "Oui, cela me convient. Le rendez-vous est au nom de Martin. Merci, au revoir."]]}, "d8-1": {"k": [["salut", "enchante", "bonjour"], ["tomas"]], "a": [[3, "Salut Camille ! Moi, c'est Tomás, enchanté."], [3, "Salut ! Moi, c'est Tomás, enchanté."], [3, "Enchanté Camille, moi c'est Tomás."], [3, "Salut Camille, moi c'est Tomás, content de te rencontrer."], [2, "Salut Camille, je m'appelle Tomás, enchanté."], [1, "Bonjour Camille, je m'appelle Tomás, enchanté de faire votre connaissance."]]}, "d8-3": {"k": [["etudiant", "etudie", "etudes", "fac"], ["rugby", "ingenierie", "electronique"]], "a": [[3, "Je suis étudiant en ingénierie électronique, et je joue au rugby."], [3, "Je fais des études d'ingénieur en électronique, et je joue au rugby."], [3, "Je suis étudiant en électronique, et à côté je joue au rugby."], [3, "J'étudie l'ingénierie électronique, et je fais du rugby."], [2, "Je suis étudiant en ingénierie électronique et je pratique le rugby."], [1, "Je poursuis des études d'ingénierie électronique et je pratique le rugby."]]}, "d8-5": {"k": [["portugal", "portugais", "lisbonne"], ["habite", "vis", "viens", "suis"]], "a": [[3, "Je suis portugais, j'habite à Lisbonne."], [3, "Je viens du Portugal, j'habite à Lisbonne."], [3, "Du Portugal, j'habite à Lisbonne."], [3, "Chuis portugais, j'habite à Lisbonne."], [2, "Je viens du Portugal, mais j'habite à Lisbonne."], [1, "Je suis originaire du Portugal et j'habite à Lisbonne."]]}, "d9-1": {"k": [["premier"], ["stresse", "stress", "nerveux"]], "a": [[3, "Ouais, c'est mon premier, j'suis un peu stressé."], [3, "Ouais, mon tout premier. Je stresse un peu."], [3, "Ouais, c'est le premier. J'avoue, j'stresse un peu."], [3, "Oui, c'est mon premier, j'suis un peu stressé."], [2, "Oui, c'est mon premier entraînement. Je suis un peu stressé."], [1, "Oui, c'est mon premier entraînement, je suis un peu nerveux."]]}, "d9-3": {"k": [["demi", "melee", "neuf"], ["joue", "poste", "suis"]], "a": [[3, "Je joue demi de mêlée."], [3, "Demi de mêlée."], [3, "Moi, j'suis demi de mêlée."], [3, "J'joue neuf, demi de mêlée."], [2, "Je joue au poste de demi de mêlée."], [1, "Mon poste est demi de mêlée."]]}, "d9-5": {"k": [["non", "jamais"], ["portugal", "portugais", "premiere"]], "a": [[3, "Non, jamais. Je viens du Portugal."], [3, "Non, jamais, j'viens du Portugal."], [3, "Non, c'est la première fois. J'viens du Portugal."], [3, "Non, jamais en France. Chuis portugais."], [2, "Non, jamais en France. Je viens du Portugal."], [1, "Non, c'est la première fois que je joue en France."]]}, "d10-1": {"k": [["pardon", "desole", "oups"], ["vaisselle", "tout", "suite", "fais", "maintenant", "occupe"]], "a": [[3, "Ah oui, pardon, j'étais pressé. Je la fais tout de suite."], [3, "Ah ouais, désolé, j'étais speed. Je m'en occupe tout de suite."], [3, "Ah oui, pardon ! Je la fais maintenant."], [3, "Oups, pardon, j'étais à la bourre. Je la fais tout de suite."], [2, "Ah oui, désolé, j'étais pressé. Je la fais immédiatement."], [1, "Oui, excuse-moi, j'étais pressé. Je vais la faire de suite."]]}, "d10-3": {"k": [["vrai", "ouais", "oui", "oublie"], ["sors", "poubelles", "soir", "tour"]], "a": [[3, "Ah ouais, c'est vrai. Je les sors ce soir."], [3, "Ah oui, j'avais oublié. Je les sors ce soir."], [3, "Ah ouais, c'est mon tour. Je les sors ce soir."], [3, "Ah oui, mince. Je les sors tout à l'heure."], [2, "Oui, c'est vrai. Je les sortirai ce soir."], [1, "Oui, c'est exact. Je les sortirai ce soir sans faute."]]}, "d10-5": {"k": [["idee", "ouais", "ok", "carrement"], ["courses", "aller", "cours", "rentrant", "magasin", "fac"]], "a": [[3, "Ouais, bonne idée. J'peux y aller en rentrant des cours."], [3, "Ouais, ok. J'passe au magasin en rentrant des cours."], [3, "Bonne idée. J'peux faire les courses en rentrant."], [3, "Ouais, carrément. J'y vais en rentrant de la fac."], [2, "Oui, bonne idée. Je peux y aller en rentrant des cours."], [1, "Oui, bonne idée. Je pourrai m'en charger en rentrant des cours."]]}});
Object.assign(GLOSS,{
"sers":"serve. 'Qu'est-ce que je vous sers ?' is what the waiter says: what can I get you?","et":"and.","croissant":"croissant, the crescent pastry.","plaît":"'s'il vous plaît': please. Often shortened to 'svp'.","sur":"on. 'Sur place': eat in.","ou":"or.","emporter":"to take away. 'À emporter': takeaway.","quatre":"four.","euros":"euros.","cinquante":"fifty. 'Quatre euros cinquante': 4.50.","payez":"you pay. 'Vous payez par carte ?': paying by card?","par":"by, through. 'Par carte': by card. 'C'est par où ?': which way is it?","carte":"card. Also the menu or a map.","sans":"without. 'Sans contact': contactless.","contact":"contact. 'Sans contact': contactless payment.","désirez":"you wish. 'Vous désirez ?': what would you like? Shop talk.","baguette":"baguette, the long loaf.","deux":"two.","pains":"breads. 'Pain au chocolat': chocolate pastry.","chocolat":"chocolate.","avec":"with. 'Avec ceci ?': anything else with that?","ceci":"this. 'Avec ceci ?': shop talk for 'anything else?'","sera":"will be. 'Ce sera tout': that'll be all.","bonne":"good (feminine). 'Bonne journée': have a good day.","journée":"day. 'Bonne journée !': have a good day.","cherchez":"you look for. 'Vous cherchez quelque chose ?': looking for something?","quelque":"some. 'Quelque chose': something.","chose":"thing. 'Quelque chose': something. 'Pas grand-chose': not much.","excusez":"excuse. 'Excusez-moi': excuse me.","savez":"you know (a fact). 'Vous savez où... ?': do you know where...?","droit":"straight. 'Tout droit': straight ahead.","deuxième":"second. 'La deuxième rue': the second street.","rue":"street.","gauche":"left. 'À gauche': on the left. 'À droite': on the right.","exactement":"exactly.","cinq":"five.","pied":"foot. 'À pied': on foot, walking.","avez":"you have (vous). 'Vous avez... ?': do you have...?","fidélité":"loyalty. 'Carte de fidélité': loyalty card.","mien":"mine. 'Le mien': mine (masculine).","quarante":"forty.","espèces":"cash. 'En espèces': in cash.","ticket":"ticket, receipt. At a shop: 'le ticket (de caisse)'.","aider":"to help. 'Je peux vous aider ?': can I help you?","matin":"morning. 'Ce matin': this morning.","fièvre":"fever.","gorge":"throat. 'Mal à la gorge': sore throat.","prenez":"take (vous, command). 'Prenez ça': take this.","comprimé":"tablet, pill.","fois":"time, occasion. 'Trois fois par jour': three times a day.","jour":"day. 'Par jour': per day.","pendant":"during, for. 'Pendant combien de temps ?': for how long?","repas":"meal. 'Pendant les repas': with meals.","bonsoir":"good evening. Used from the late afternoon.","réservé":"booked. 'Vous avez réservé ?': do you have a reservation?","nom":"name. 'Au nom de Martin': under the name Martin.","martin":"a very common French surname.","burger":"burger.","pâtes":"pasta.","dessert":"dessert.","paye":"pay (je/on). 'On paye séparément': we pay separately.","séparément":"separately. 'Payer séparément': split the bill.","cabinet":"office, practice. 'Cabinet du docteur': doctor's surgery.","docteur":"doctor.","silva":"surname, here the doctor's name.","êtes":"you are (vous). 'Vous êtes disponible ?': are you free?","disponible":"available, free.","autre":"other. 'Autre chose': something else.","jeudi":"Thursday.","vendredi":"Friday.","quatorze":"fourteen. 'À quatorze heures': at 2 p.m. (24h clock).","revoir":"to see again. 'Au revoir': goodbye.","camille":"a first name, used for girls and boys.","amie":"female friend.","léo":"a first name, short for Léopold or Léonard.","enchanté":"nice to meet you.","vie":"life. 'Tu fais quoi dans la vie ?': what do you do for a living?","étudiant":"student (male). Female: 'étudiante'.","ingénierie":"engineering.","électronique":"electronic(s).","ah":"oh, ah.","cool":"cool.","portugais":"Portuguese (man). Woman: 'portugaise'.","premier":"first. 'Mon premier entraînement': my first training.","joues":"you play. 'Tu joues à quel poste ?': what position do you play?","poste":"position, post. In sport, your position.","demi":"half. 'Demi de mêlée': scrum-half.","mêlée":"scrum, in rugby.","cherche":"look(s) for. 'On en cherche un': we're looking for one.","france":"France.","portugal":"Portugal.","eh":"hey.","laissé":"left (past participle of laisser).","vaisselle":"dishes. 'Faire la vaisselle': do the washing-up.","pardon":"sorry, pardon.","pressé":"in a hurry.","suite":"continuation. 'Tout de suite': right away.","tour":"turn. 'C'est ton tour': it's your turn.","poubelles":"bins. 'Sortir les poubelles': take the bins out.","courses":"shopping, errands. 'Faire les courses': do the groceries.","lait":"milk.","idée":"idea. 'Bonne idée': good idea.","rentrant":"coming home. 'En rentrant': on my way back.","des":"some, of the. 'Des cours': classes.",
"fidelite":"loyalty.","evier":"sink.","évier":"kitchen sink.","dis":"say."});
