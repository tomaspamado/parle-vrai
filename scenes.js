/* ---------- ACCEPTED ANSWERS FOR SCENES ---------- */
const T=(t,...x)=>x.map(z=>[t,z]);
const V={
"s1-1":{k:[["va","bien","tranquille","ok"],["fatigue","creve","claque","mort","epuise","naze","cuit"]],a:[
 ...T(3,"Ça va, j'suis un peu fatigué.","Ça va, juste un peu crevé.","Ouais ça va, un peu crevé.","Ça va, mais chuis crevé.","Ça va ça va, un peu claqué.","Ouais, tranquille. Juste un peu fatigué.","Ça va, j'suis un peu mort.","Ça va, un peu naze.","Ouais, ça va. Un peu fatigué, c'est tout.","Ça va, j'suis un peu cuit."),
 ...T(2,"Oui, ça va, je suis un peu fatigué.","Ça va bien, merci. Je suis un peu fatigué.","Ça va, mais je suis un peu épuisé."),
 ...T(1,"Je vais bien, je suis un peu fatigué.","Je vais bien, mais je suis un peu fatigué.")]},
"s1-3":{k:[["rien","grand","chose","glande","chille","traine"],["reste","chez","maison"]],a:[
 ...T(3,"Rien de spécial, j'suis resté chez moi.","Pas grand-chose, j'suis resté chez moi.","Rien, j'suis resté à la maison.","Pas grand-chose, j'ai glandé chez moi.","J'ai pas fait grand-chose, j'suis resté chez moi.","Rien du tout, j'suis resté chez moi.","J'ai rien fait, en vrai. Chez moi.","Rien de ouf, j'suis resté chez moi.","J'ai traîné chez moi.","Bah, j'ai pas fait grand-chose, j'suis resté chez moi."),
 ...T(2,"J'ai rien fait, je suis resté à la maison.","J'ai chillé chez moi, rien de spécial.","Pas grand-chose, je suis resté chez moi."),
 ...T(1,"Je n'ai rien fait, je suis resté chez moi.","Je n'ai rien fait de spécial, je suis resté à la maison.")]},
"s1-5":{k:[["peux","peut","pas","non","complique"],["truc","chose","prevu","quelque","rdv"],["demain"]],a:[
 ...T(3,"Ce soir j'peux pas, j'ai un truc. Demain, par contre, ouais !","J'peux pas ce soir, j'ai un truc de prévu. Demain, ok !","Ah, j'peux pas, j'ai un truc. Mais demain, grave !","Ce soir, c'est compliqué, j'ai un truc. Demain, ouais !","Pas ce soir, j'ai un truc. Demain, carrément !","J'peux pas, j'ai déjà un truc. Mais demain, ça marche !","J'peux pas ce soir, j'ai un truc. Mais demain, avec plaisir.","Non, j'peux pas, j'ai un truc. Demain, j'suis là !"),
 ...T(2,"Ce soir je peux pas, j'ai quelque chose de prévu. Demain, oui !","Désolé, j'ai un truc ce soir. Mais demain, oui."),
 ...T(1,"Non, ce soir je ne peux pas, j'ai quelque chose. Mais demain oui.","Ce soir je ne peux pas, j'ai un engagement. Demain, avec plaisir.")]},
"s2-1":{k:[["sais","idee","aucune","importe","fiche"],["envie","veux","dis","manger","idee","toi"]],a:[
 ...T(3,"Chais pas, et toi, t'as envie de quoi ?","J'sais pas, t'as envie de quoi, toi ?","Aucune idée, t'as envie de quoi ?","J'sais pas, t'en dis quoi ?","Chais pas, toi, tu veux manger quoi ?","Moi, j'm'en fiche, t'as envie de quoi ?","Peu importe, moi j'suis ok pour tout. Toi, tu veux quoi ?"),
 ...T(2,"J'sais pas, t'as une idée ?","Chais pas, j'ai pas d'idée, et toi ?","J'sais pas, qu'est-ce que t'as envie de manger ?"),
 ...T(1,"Je ne sais pas, tu as envie de quoi ?","Je ne sais pas, qu'est-ce que tu veux manger ?")]},
"s2-3":{k:[["ouais","oui","ok","accord","carrement","grave","marche","va","bon","partant","chaud","idee","yes","parfait","pourquoi"]],a:[
 ...T(3,"Ouais, carrément !","Ouais, ça marche !","Ouais, ça me va.","Ah ouais, bonne idée !","Ça marche pour moi.","Grave, j'suis chaud !","Ouais, j'suis partant.","Yes, parfait !","Ouais, pourquoi pas ?","Ouais, ok, ça me va.","Ouais, c'est bon pour moi.","Ouais, trop bien !","Carrément, une pizza, c'est bien."),
 ...T(2,"Oui, c'est une bonne idée.","Oui, pourquoi pas.","D'accord, ça me va."),
 ...T(1,"Oui, d'accord, ça me convient.","Oui, c'est parfait pour moi.")]},
"s2-5":{k:[["inquiete","souci","panique","tranquille","bon","ok","allez","ouais","probleme","raison"],["va","vas","allons","partons","y","go"]],a:[
 ...T(3,"T'inquiète, on y va, on y va !","Ouais, ouais, on y va !","C'est bon, on y va !","Pas de souci, on y va !","Ok, ok, on y va !","Tranquille, on y va !","Allez, on y va !","Ouais t'as raison, on y va !","T'inquiète pas, on y va !","Pas de panique, on y va !"),
 ...T(2,"T'inquiète, allons-y !","Pas de problème, allons-y."),
 ...T(1,"Ne t'inquiète pas, on y va.","Ne t'inquiète pas, allons-y.")]},
"s3-1":{k:[["arrive","route","la","presque","suis"],["dix","10"],["minutes","min","minute"]],a:[
 ...T(3,"J'arrive ! Dans dix minutes, genre.","J'arrive, j'suis là dans dix minutes !","J'arrive, j'arrive ! Dix minutes max !","J'arrive, encore dix minutes !","J'suis en route, j'arrive dans dix minutes.","J'suis là dans dix minutes !","Dix minutes et j'suis là !","J'arrive ! Allez, dix minutes.","J'suis presque là, dix minutes !","J'arrive, j'arrive, dix petites minutes."),
 ...T(2,"J'arrive dans environ dix minutes.","Je suis en route, j'arrive dans dix minutes.","J'arrive dans une dizaine de minutes."),
 ...T(1,"Je vais arriver dans dix minutes.","J'arriverai dans dix minutes.")]},
"s3-3":{k:[["desole","pardon","sorry","excuse","dsl"],["metro"],["relou","galere","enfer","retard","bloque","probleme","lent","penible","chiant","ouf","panne"]],a:[
 ...T(3,"Désolé, le métro, c'était un enfer.","Sorry, le métro, c'était l'enfer !","Désolé, y avait un problème dans le métro.","Pardon, le métro, c'était galère.","Désolé, le métro était bloqué.","Désolé, le métro, c'était la galère.","Je sais, désolé, le métro, c'était relou.","Désolé, le métro a mis un temps de ouf.","Désolé, le métro, c'était chiant."),
 ...T(2,"Excuse-moi, le métro était très lent.","Désolé, le métro était vraiment pénible.","Pardon, il y avait des problèmes dans le métro.","Dsl, le métro, c'était ouf."),
 ...T(1,"Je suis désolé, le métro était en retard.","Excusez-moi, le métro avait du retard.")]},
"s3-5":{k:[["inquiete","panique","souci","ouais","oui"],["cours","depeche","accelere","courant","vite","arrive"]],a:[
 ...T(3,"T'inquiète, j'me dépêche !","J'cours, j'cours !","Ouais, j'me dépêche !","J'accélère, t'inquiète !","T'inquiète, j'arrive en courant !","Ouais, ouais, j'cours !","Je cours, t'inquiète.","J'me dépêche, j'me dépêche !"),
 ...T(2,"J'suis en train de courir !","Pas de panique, j'arrive !","Je me dépêche, t'inquiète pas.","Oui, oui, je cours !"),
 ...T(1,"Ne t'inquiète pas, je me dépêche.","Ne t'inquiète pas, je cours.")]},
"s4-1":{k:[["nan","non","quoi","serieux","vraiment","bon","ouais","attends","blague","hein"],["ouf","dingue","incroyable","fou","vrai","pourquoi","croire","alors"]],a:[
 ...T(3,"Quoi ?! Sérieux ?","Nan, mais sérieux ?!","Ah bon ? C'est ouf !","Hein ? Pour de vrai ?","Nan, c'est une blague ?","Sérieux ? J'y crois pas !","C'est pas vrai !","Nan, c'est ouf, ça !","Attends, quoi ?","Non mais attends, sérieux ?","Sérieux ?! C'est dingue !"),
 ...T(2,"Ah bon ? Vraiment ?","Vraiment ? C'est incroyable !","C'est vrai ? C'est dingue.","Non, vraiment ? C'est fou !","Quoi ? Mais pourquoi ?","Ah bah ça alors !","Wesh, sérieux ?"),
 ...T(1,"Vraiment ? Je n'arrive pas à y croire.","Ah bon ? C'est surprenant.")]},
"s4-3":{k:[["avoue","clair","grave","comprends","ouais","oui","trop","normal"],["relou","chiant","craint","enervant","agacant","pauvre","cool","ouf","embetant","triste","nul","dur","difficile"]],a:[
 ...T(3,"Ouais, j'comprends, c'est relou.","Ah ouais, j'avoue, c'est chiant.","Ouais, c'est normal, c'est trop relou.","C'est clair, c'est relou.","Grave, c'est relou.","Ouais, j'la comprends.","Trop, c'est relou ça.","Ouais, j'avoue, ça craint.","Ah, la pauvre !","Ouais, c'est pas cool."),
 ...T(2,"Oui, je comprends, c'est agaçant.","Oui, c'est vraiment énervant.","Ouais, c'est embêtant."),
 ...T(1,"Oui, je comprends, c'est ennuyeux.","Oui, je la comprends, c'est désagréable.")]},
"s4-5":{k:[["fais","prevu","programme","plans","sortir","chaud","dispo","libre"],["soir"]],a:[
 ...T(3,"Bref, tu fais quoi ce soir ?","Sinon, tu fais quoi ce soir ?","Du coup, tu fais quoi ce soir ?","Et sinon, t'as prévu quoi ce soir ?","Bon, t'as quelque chose de prévu ce soir ?","Sinon, t'as un truc de prévu ce soir ?","Ouais. Et ce soir, tu fais quoi ?","Tu fais quoi ce soir, toi ?","T'as prévu quoi ce soir ?"),
 ...T(2,"Qu'est-ce que tu fais ce soir ?","Et ce soir, t'es chaud pour sortir ?"),
 ...T(1,"Que fais-tu ce soir ?","Qu'as-tu prévu ce soir ?")]},
"s5-1":{k:[["ouais","oui"],["samedi"],["stresse","stress","peur","trac","nerveux","pression","angoisse","anxieux"]],a:[
 ...T(3,"Ouais, samedi. J'stresse un peu.","Ouais, samedi, et j'ai un peu le stress.","Ouais, samedi. J'suis un peu stressé.","Ouais, samedi. J'ai un peu la pression.","Ouais, samedi. Ça stresse un peu, j'avoue.","Ouais, samedi, j'ai un peu peur.","Ouais, samedi. Un peu le trac, quand même.","Ouais, samedi, mais j'stresse un peu."),
 ...T(2,"Oui, samedi. J'suis un peu stressé.","Ouais, samedi, j'suis un peu nerveux.","Oui, samedi. Je suis un peu stressé.","Oui, j'ai match samedi, je stresse un peu."),
 ...T(1,"Oui, j'ai un match samedi, je suis un peu nerveux.","Oui, samedi. Je suis un peu anxieux.")]},
"s5-3":{k:[["merci","cimer","mrc","sympa","plaisir"],["viens","venir","voir","regarder","encourager","match","stade"]],a:[
 ...T(3,"Merci ! Tu viens nous voir ?","Merci ! Tu viens regarder ?","Cimer, tu viens nous voir jouer ?","Ça fait plaisir ! Tu viens nous voir ?","Cimer ! Tu viens au match ?","Merci, t'es sympa ! Tu viens nous voir ?","Merci ! Tu viens nous encourager ?","Merci ! T'as prévu de venir nous voir ?","Merci frérot ! Tu viens voir le match ?","Merci ! Tu viens au stade ?","Ça m'aide, merci ! Tu viens nous voir ?","Cimer ! Tu veux pas venir nous voir ?"),
 ...T(2,"Merci beaucoup ! Est-ce que tu viens nous voir ?","Merci ! Tu vas venir nous voir ?"),
 ...T(1,"Merci. Viens-tu nous voir ?","Je te remercie. Viendras-tu nous voir ?")]},
"s5-5":{k:[["bien","super","genial","top","cool","nickel","parfait","yes","trop","formidable","merci"],["plus","samedi","bientot","revoir","vite","prochaine","demain","tard"]],a:[
 ...T(3,"Super ! À plus !","Génial ! À samedi !","Top ! À samedi alors !","Cool ! À plus tard !","Trop bien ! À samedi !","Nickel ! À plus !","Merci ! À samedi !","Super, à samedi !","Yes ! À plus !","Trop cool, à plus !","Parfait, à samedi !","Ça va être trop bien ! À plus !","Top, à bientôt !"),
 ...T(2,"C'est génial ! À bientôt.","Super ! À très vite.","C'est super, à samedi."),
 ...T(1,"C'est formidable ! Au revoir.","Très bien. À bientôt.")]}
};
