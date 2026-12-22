const BASE=[];
function k(cat,fr,en,full,use,note,x){BASE.push(Object.assign({id:"c"+BASE.length,cat,fr,en,full:full||"",use:use||"s",note:note||""},x||{}));}
// reductions: the sounds that vanish in fast speech
k("red","Chais pas.","I dunno.","Je ne sais pas.","s","The ne drops, then je + sais melts into one 'sh' sound.",{tts:"chais pas",alt:["je sais pas","j'sais pas"]});
k("red","J'peux pas.","I can't.","Je ne peux pas.","s","Drop ne, squash je into j'.",{alt:["je peux pas"]});
k("red","J'veux pas venir.","I don't want to come.","Je ne veux pas venir.","s","Same pattern: the pas alone carries the negation.",{alt:["je veux pas venir"]});
k("red","T'as faim ?","You hungry?","Tu as faim ?","s","Tu loses its vowel before a vowel. Question = rising voice, no est-ce que.",{alt:["tu as faim"]});
k("red","T'es où ?","Where are you?","Tu es où ?","s","Question word goes at the end.",{alt:["tu es où"]});
k("red","Y a pas de problème.","No problem.","Il n'y a pas de problème.","s","Il y a shrinks to 'ya'.",{tts:"ya pas de problème",alt:["il y a pas de problème","il n'y a pas de problème"]});
k("red","Faut y aller.","We've got to go.","Il faut y aller.","s","The il disappears completely.",{alt:["il faut y aller"]});
k("red","Chuis crevé.","I'm wiped out.","Je suis crevé.","s","Je suis becomes 'shwee'.",{tts:"chui crevé",alt:["je suis crevé","j'suis crevé"]});
k("red","T'inquiète.","Don't worry.","Ne t'inquiète pas.","s","Both ne and pas often vanish.",{alt:["t'inquiète pas","ne t'inquiète pas"]});
k("red","Moi, c'est Tomás.","I'm Tomás.","Je m'appelle Tomás.","s","How people actually introduce themselves.");
k("red","Tu fais quoi ce soir ?","What are you up to tonight?","Qu'est-ce que tu fais ce soir ?","s","Say the question word last, like a statement with a rising end.",{alt:["qu'est-ce que tu fais ce soir"]});
k("red","C'est quoi, ça ?","What's that?","Qu'est-ce que c'est ?","s","Short, flat, everywhere.");
k("red","Y'en a plus.","There's none left.","Il n'y en a plus.","s","Plus often sounds like 'pu' when it means 'no more'.",{tts:"yen a plus",alt:["il n'y en a plus","y en a plus","y en a pu"]});
k("red","J'ai pas mangé.","I haven't eaten.","Je n'ai pas mangé.","s","Just drop the ne.",{alt:["je n'ai pas mangé","j'ai pas mangé"]});
k("red","On y va ?","Shall we go?","Allons-y ?","s","On replaces nous in speech. It takes the il verb form.");
k("red","On mange où ?","Where shall we eat?","Où est-ce que nous mangeons ?","s","On + simple question order.");
k("red","T'as vu l'heure ?","Have you seen the time?","Tu as vu l'heure ?","s","Used to say 'you're late'.",{alt:["tu as vu l'heure"]});
k("red","P't'être demain.","Maybe tomorrow.","Peut-être demain.","s","Peut-être gets squashed into 'ptèt'.",{tts:"peut-être demain",alt:["peut-être demain","peut être demain"]});
k("red","T'as qu'à venir.","Just come.","Tu n'as qu'à venir.","s","T'as qu'à = you just have to.",{alt:["tu as qu'à venir","tu n'as qu'à venir"]});
// fillers
k("fil","Du coup, on fait quoi ?","So, what do we do?","Alors, que faisons-nous ?","s","Du coup is the most common connector. Don't sprinkle it on every sentence, a pause is fine too.",{alt:["du coup on fait quoi"]});
k("fil","Genre, dix minutes.","Like, ten minutes.","Environ dix minutes.","s","Genre = like / roughly.");
k("fil","Bah oui, bien sûr !","Well yeah, of course!","Mais oui, bien sûr !","s","Bah / ben is the lazy form of eh bien.");
k("fil","Tu vois ce que je veux dire ?","You see what I mean?","","s","Tu vois is a check-in, said all the time.",{alt:["tu vois ce que je veux dire","t'vois c'que j'veux dire"]});
k("fil","En fait, j'avais oublié.","Actually, I'd forgotten.","","s","En fait = actually / the thing is.",{alt:["en fait j'avais oublié","en fait j'avais oublié"]});
k("fil","Bref, je suis rentré.","Anyway, I went home.","","s","Bref cuts a story short.",{alt:["bref j'suis rentré","bref je suis rentré"]});
k("fil","C'est compliqué, quoi.","It's complicated, you know.","C'est compliqué.","s","Quoi at the end of a sentence = 'you know / that's it'.");
k("fil","Voilà, c'est tout.","There you go, that's all.","","s","Voilà closes a thought.");
k("fil","Euh, bah, chais pas.","Um, well, dunno.","Euh, je ne sais pas.","s","Euh is the most common filler. Use it instead of freezing.",{alt:["euh bah je sais pas","euh bah j'sais pas"]});
k("fil","T'sais, c'est pas grave.","You know, it's no big deal.","Tu sais, ce n'est pas grave.","s","T'sais = you know.",{alt:["tu sais c'est pas grave","t'sais c'est pas grave"]});
k("fil","En vrai, j'ai pas envie.","Honestly, I don't feel like it.","Honnêtement, je n'ai pas envie.","s","En vrai = honestly. Very common.",{alt:["en vrai j'ai pas envie"]});
k("fil","Franchement, c'était bien.","Honestly, it was good.","","s","");
k("fil","En mode, j'ai pas le temps.","Like, I've got no time.","","s","En mode = in a 'mood' of. Younger speakers.");
// reactions
k("rea","Ouais, j'avoue.","Yeah, true.","Oui, c'est vrai.","s","J'avoue = I admit it / fair.");
k("rea","Nan, sérieux ?","No, seriously?","Non, sérieusement ?","s","Nan = casual non.");
k("rea","N'importe quoi !","That's nonsense!","","s","");
k("rea","Ça roule ?","All good?","","s","Also: ça baigne ?");
k("rea","Bof.","Meh.","Comme ci, comme ça.","s","Say bof instead of 'comme ci comme ça', which people rarely say.");
k("rea","Grave !","Totally!","Tout à fait !","s","Grave = seriously / totally.");
k("rea","Oh là là.","Oh dear.","","s","A real reaction, not just a stereotype.");
k("rea","Ça va mais pas top.","Fine, but not great.","","s","");
k("rea","Il flotte !","It's pouring!","Il pleut beaucoup.","s","Informal for rain. Also: il drache.");
k("rea","Les doigts dans le nez.","Piece of cake.","C'est très facile.","s","Literally 'fingers in the nose'.");
// everyday
k("soc","Salut ! Ça va ?","Hey! How's it going?","Bonjour, comment allez-vous ?","s","With friends, never comment allez-vous.");
k("soc","Coucou !","Hey!","","s","Soft, friendly hello.");
k("soc","Quoi de neuf ?","What's new?","","s","");
k("soc","Tu veux sortir ce soir ?","Do you want to go out tonight?","Voulez-vous sortir ce soir ?","s","No est-ce que, no inversion.");
k("soc","Tu viens à la fête ce soir ?","Are you coming to the party tonight?","","s","");
k("soc","Je pourrais avoir un café ?","Could I get a coffee?","Puis-je avoir un café ?","s","Est-ce que je pourrais / je pourrais is the real everyday form. Puis-je is rare.");
k("soc","Pas de quoi.","You're welcome.","","s","");
k("soc","Désolé, je suis en retard.","Sorry, I'm late.","","s","Often 'dsl' in text.",{alt:["désolé j'suis en retard","désolé je suis en retard"]});
// texting, said aloud
k("txt","T'inquiète, c'est bon.","Don't worry, it's fine.","","s","Written tkt.");
k("txt","J'en peux plus.","I can't take it anymore.","Je n'en peux plus.","s","Written jpp. Ne is missing here too.",{alt:["je n'en peux plus","j'en peux plus"]});
k("txt","À plus !","See you!","À plus tard !","s","Written a+.");
k("txt","Mdr, trop drôle.","LOL, so funny.","","s","Mdr = mort de rire. People say the letters or 'mdr'.",{tts:"M D R, trop drôle"});
k("txt","Jsp, demande-lui.","Dunno, ask him.","Je ne sais pas, demande-lui.","s","Jsp = je sais pas.",{tts:"j'sais pas, demande-lui",alt:["je sais pas demande lui","j'sais pas demande-lui"]});
k("txt","Oklm, on se calme.","Chill, calm down.","","k","Oklm = au calme / on se calme. Mostly written.",{tts:"au calme, on se calme"});
// slang
k("slg","C'est trop bien !","It's so good!","C'est très bien !","s","Trop = very, not 'too much'.");
k("slg","Je kiffe.","I love it.","J'adore.","s","Kiffer = to love / dig.");
k("slg","J'ai trop le seum.","I'm so annoyed.","Je suis très énervé.","s","From Arabic for 'venom'.",{tts:"j'ai trop le seum"});
k("slg","Askip, il est parti.","Apparently, he left.","À ce qu'il paraît, il est parti.","s","Askip = à ce qu'il paraît said as one word.",{tts:"askip, il est parti"});
k("slg","Je suis trop déter.","I'm so locked in.","Je suis très déterminé.","s","Déter = déterminé. Younger speakers.");
k("slg","Salut, frérot !","Hey, bro!","","s","Said between friends. Pote also = buddy.");
k("slg","Wesh, ça va ?","Yo, what's up?","","k","From the banlieues and rap. If you say it as a non-native it can sound ironic, so use it for understanding first.",{tts:"wèche, ça va ?"});
k("slg","C'est un mytho.","He's a liar.","C'est un menteur.","k","Mytho = mythomane.");
k("slg","C'est un bg.","He's good-looking.","C'est un beau gosse.","k","Bg = beau gosse. Mostly written.",{tts:"c'est un B G"});
k("slg","Ça give.","It's got a vibe.","","k","Borrowed from English give. New, may date quickly.",{tts:"ça guive"});
k("slg","Je suis chokbar.","I'm shocked.","Je suis choqué.","k","Choqué + slang suffix -bar.",{tts:"je suis chauk-bar"});
k("slg","J'ai un pain.","I'm heartbroken.","","k","Pain here comes from Nouchi (Ivorian slang). New, may date quickly.");
// verlan
k("vlr","Une meuf.","A woman.","Une femme.","s","Verlan of femme. Say it for friends, not at work.",{tts:"une meuf"});
k("vlr","C'est ouf !","That's crazy!","C'est fou !","s","Verlan of fou.",{tts:"c'est ouf"});
k("vlr","C'est relou.","It's annoying.","C'est lourd.","s","Verlan of lourd.");
k("vlr","C'est chelou.","That's weird.","C'est louche.","s","Verlan of louche.");
k("vlr","Cimer !","Thanks!","Merci !","s","Verlan of merci.",{tts:"simère"});
k("vlr","Mon reuf.","My brother.","Mon frère.","k","Verlan of frère.",{tts:"mon reuf"});
k("vlr","Il est vénère.","He's furious.","Il est énervé.","s","Verlan of énervé.");
k("vlr","Laisse béton.","Forget it.","Laisse tomber.","k","Older verlan: laisse tomber.");
k("vlr","Un keum.","A guy.","Un mec.","k","Verlan of mec. 'Mec' is the safe choice.",{tts:"un keum"});
k("vlr","Les keufs.","The cops.","Les flics.","k","Verlan of flic.",{tts:"les keuf"});
k("vlr","Un céfran.","A French person.","Un Français.","k","Verlan of français.",{tts:"un céfran"});
EXTRA_CARDS.forEach(r=>k(r[0],r[1],r[2],r[3],r[4],r[5],r[6]));
