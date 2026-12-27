'use strict';
(()=>{
const {catalog,pictures,events,voices,stories,athletes}={"catalog":{"original":{"name":"KORAA Original","rules":[["Deux équipes · زوج فرق","De 2 à 6 par équipe. Préparez un chrono, un crayon et une feuille de score. Chaque équipe dispose d’un seul Double. Mélangez séparément les 48 Dzair, 48 Monde et 84 Défi. ⟡ كل فرقة فيها من زوج لستّة. وجّدو كرونو وقلم وورقة السكور. عند كل فرقة دوبل واحد. خلّطو كل رزمة وحدها، 48 دزاير و48 عالم و84 تحدّي."],["Première partie ? · أول مرّة؟","Pour le mode Découverte, gardez uniquement les questions « Au choix » dans Dzair et Monde. Gardez tous les défis. En mode classique, jouez avec les trois piles complètes. ⟡ فطريقة التعلّم خلّيو غير الأسئلة اللّي فيها زوج اختيارات في دزاير والعالم. خلّيو كامل التحدّيات. فالعادية العبو بالرزمات كاملين."],["Quatre manches · ربعة جولات","Tirez au sort l’équipe qui commence. Dans chaque manche, les deux équipes attaquent une fois chacune. Inversez l’ordre à chaque manche. Le plus de buts après huit attaques gagne. ⟡ ديرو القرعة على شكون يبدا. فكل جولة كل فرقة تهجم مرّة. بدّلو شكون يبدا فكل جولة. بعد ثمن هجمات يربح اللّي ماركا كثر."],["Une attaque, trois cartes · هجمة بثلاث كارطات","Toujours une Dzair, une Monde puis un Défi. Choisissez un capitaine pour répondre et un meneur pour faire deviner. Changez les rôles à chaque nouvelle attaque de votre équipe. ⟡ ديما كارطة دزاير، بعدها العالم ومن بعد التحدّي. خيّرو كابتن يجاوب وواحد يخلّي الفرقة تحزر. بدّلو الأدوار مع كل هجمة جديدة تاعكم."],["Quiz – 20 s par carte · 20 ثانية لكل سؤال","Un adversaire lit toute la consigne sans la solution, puis lance le chrono. Discutez. Seule la première réponse définitive du capitaine compte. Pour « Chkoun ana ? », identifiez le club ou le joueur. Pour « Au choix », donnez une des deux options. ⟡ واحد من الخصم يقرا السؤال كامل بلا جواب، ومن بعد يبدا الوقت. تشاورو، نحسبو غير أول جواب نهائي تاع الكابتن. في «شكون أنا؟» اعرفو النادي ولا اللّاعب. كي يكونو زوج اختيارات خيّرو واحد."],["Les bonnes réponses · الأجوبة المقبولة","Acceptez un nom de famille sans ambiguïté, un surnom reconnu ou la bonne réponse dans une autre langue. Pour les défis, une formulation équivalente et précise suffit. ⟡ اقبلو اللقب إذا كان واضح، اسم شهرة معروف ولا الجواب الصحيح بلغة أخرى. فالتحدّي يكفي المعنى يكون صحيح ودقيق."],["Mime – 30 s · تمثيل بلا هدرة","Le meneur lit en secret. Son équipe a autant d’essais qu’elle veut. Mimez sans son, sans bouger les lèvres, sans écrire, dessiner ni montrer d’objet. Une infraction annule le défi. ⟡ اللّي يمثّل يقرا وحدو. الفريق يقدر يجرّب قدّ ما يحب. بلا صوت، بلا ما تحرّك شفايفك، لا كتابة لا رسم وما تورّي حتى حاجة. إذا خالفت يروح التحدّي."],["Mots interdits – 30 s · كلمات ممنوعة","Même principe, mais décrivez à voix haute. Aucun geste, aucune épellation. Interdiction de dire la cible, ses dérivés ou les mots interdits, même traduits. Si vous dérapez, zéro. ⟡ هنا فسّر بالهدرة والفرقة تحزر. ما تديرش إشارات وما تهجّيش الحروف. ممنوع تقول الجواب، كلمة من نفس الأصل ولا الكلمات الممنوعة حتى لو تترجمهم. الغلطة بصفر."],["Un but ou zéro · بيت ولا والو","Une réussite vaut 1 but. Passe, erreur ou temps écoulé valent zéro. Pas de vol de point. Défaussez chaque carte dans sa pile et inscrivez le résultat. ⟡ كل جواب صحيح ببيت. إذا فوّتّو، غلطتو ولا كمل الوقت تاخذو صفر. الخصم ما يديش النقطة. حطّو كل كارطة وحدها مع المستعمل تاع رزمتها واكتبو النتيجة."],["Le Double · الدوبل","Une fois par équipe, dites « Double » avant de voir la carte. Réussite = 2 buts en tout. Échec = 0. Le joker est dépensé dans les deux cas. Maximum de 13 buts par équipe. ⟡ مرّة لكل فرقة قولو «دوبل» قبل ما تشوفو الكارطة. إذا نجحتو زوج بيوت فالمجموع، وإلا صفر. الدوبل يروح فالحالتين. الماكسيموم 13 بيت للفرقة."],["Litige ou pile vide · خلاف ولا رزمة فارغة","Carte ambiguë, fausse ou révélée par erreur ? Écartez-la, notez son numéro et remplacez-la dans la même pile. Gardez le Double. Pile vide ? Annoncez-le et mélangez sa défausse sans les cartes contestées. Sans carte valide, suspendez pour correction. ⟡ كارطة غالطة، ماشي واضحة ولا بانت بالغلط؟ نحّيوها وسجّلو رقمها وبدّلوها من نفس الرزمة. الدوبل يبقى. كي تفرغ رزمة قولوها وخلّطو المستعمل بلا كارطات الخلاف. ما بقات حتى وحدة صالحة؟ حبسو حتى تصلحو."],["Égalité – tirs au but · التعادل والبيلانتيات","Une question différente par équipe dans la même pile, 10 s chacune, sans Double. Commencez par Dzair. Terminez la paire avant de comparer. Toujours à égalité ? Continuez avec Monde puis alternez. Notez les tirs à part. ⟡ كل فريق يدي سؤال مختلف من نفس الرزمة. عشر ثواني لكل واحد بلا دوبل. ابداو بدزاير وكمّلو الزوج قبل ما تقارنو. إذا تعادلتو زيدو بالعالم ومن بعد بدّلو كل مرّة. سجّلو البيلانتيات وحدهم."]],"goal":"Deux équipes jouent un match de foot avec des questions et des mimes. Chaque bonne réponse ou défi réussi marque un but.","dz":"زوج فرق يلعبو ماتش بالأسئلة والتمثيل. كل جواب صحيح ولا تحدّي ناجح بهدف."},"houma":{"name":"KORAA Houma","rules":[["Répartissez les neuf cartes · فرّقو التسع كوارط","Deux équipes de 1 à 3 joueurs. Chacune prend trois tactiques et une carte Virage. Placez le mémo au centre. Tirez au sort la première attaque. ⟡ زوج فرق، من واحد لثلاثة في كل فرقة. كل فرقة تاخذ ثلاث خطط وكارطة الفيراج. حطّو المذكّرة فالوسط وديرو القرعة على شكون يهجم اللّول."],["Traversez quatre étapes · العبو في أربع مدن","Alger, Oran, Constantine et Annaba. À chaque étape, alternez quatre attaques, deux par équipe. Inversez le premier attaquant à chaque étape et changez de porte-parole à chaque duel. ⟡ الجزاير، وهران، قسنطينة وعنّابة. في كل مدينة ديرو أربع هجمات بالتناوب، زوج لكل فرقة. بدّلوا الفرقة اللّي تبدا في كل مدينة، والناطق في كل مواجهة."],["Annoncez votre coup · أعلن على الحركة","Petit pont, centre ou frappe ? L’attaque annonce une tactique et peut bluffer. Les deux camps posent une carte face cachée, puis la dévoilent ensemble. Même numéro, la défense arrête le tir. Numéros différents, l’attaque marque. Reprenez vos cartes. ⟡ بين الرجلين، سانتر ولا تسديدة؟ الهجوم يقول واش يلعب ويقدر يبلّف. كل فرقة تحط كارطة مقلوبة، وتقلبوهم مع بعضاكم. نفس الرقم، الدفاع يحبسها. أرقام مختلفة، هدف للهجوم. رجّعو كوارطكم."],["Faites monter le Virage · شعّل الفيراج","Tournez votre carte Virage de 90° à chaque arrêt. À deux arrêts, vous gagnez une relance. Après une attaque bloquée, vous pouvez retourner le Virage pour rejouer immédiatement cette attaque. La défense garde son arrêt. Une seule relance par équipe. ⟡ كل تصدّي دوّر كارطة الفيراج ربع دورة. بزوج تصدّيات تربح فرصة ثانية. كي يحبسولك هجمة تقدر تقلب الفيراج وتعاودها ديراكت. التصدّي يبقى محسوب للدفاع. فرصة وحدة لكل فرقة فالماتش."],["Gagnez la finale · اربح الفينال","Additionnez les buts des quatre étapes. À égalité, jouez une attaque par équipe sans Virage. Poursuivez par paires jusqu’à la victoire. ⟡ اجمعو أهداف المدن الأربعة. كي تتعادلو كل فرقة تهجم مرّة بلا فيراج. عاودو زوج هجمات كل مرّة حتى تربح فرقة."]],"goal":"Deux équipes s’affrontent. En attaque, essaie de jouer une carte différente de celle que la défense va choisir.","dz":"زوج فرق. كي تهجم حاول تلعب كارطة مختلفة على تاع الدفاع."},"mercato":{"name":"KORAA Mercato","rules":[["Montez vos clubs · كوّنو النوادي","De 2 à 6 présidents autour de la table. Chaque club reçoit 12 crédits fictifs, deux juniors permanents (chacun avec 2 en attaque et 2 en défense) inscrits sur sa fiche et trois tactiques différentes. Les juniors ne se vendent pas. Mélangez séparément les 36 joueurs et les 18 Coulisses. Tirez au sort le premier capitaine. Prévoyez du papier et un crayon par club. ⟡ من زوج لستّة رؤساء. كل نادي يبدا باثناش رصيد، زوج شبّان ما يتباعوش، كل واحد فيهم عندو زوج هجوم وزوج دفاع، وثلاث خطط مختلفة. سجّلهم في ورقتك. خلّطو 36 لعّاب و18 كواليس كل رزمة وحدها. ديرو القرعة على الكابتن اللّول. ورقة وقلم لكل نادي."],["Ouvrez la journée · ابداو الجولة","Jouez quatre journées. À partir de la deuxième, chaque club touche 3 crédits en début de journée. Retournez une carte Coulisses commune. Son texte prime sur la règle habituelle pour cette journée seulement. Si personne ne remplit sa condition, continuez. Les crédits et transferts acquis restent définitifs. ⟡ العبو أربع جولات. من الثانية كل نادي يدي ثلاثة رصيد قبل ما تبدا الجولة. اقلبو كارطة كواليس للجميع. كلامها يسبق القاعدة غير هذي الجولة. إذا حتى واحد ما يحقّق الشرط كمّلو عادي. الرصيد والانتقالات يبقاو."],["Misez en secret · زايدو بالخف","Exposez un joueur par club au centre. Chacun note en secret un seul numéro de joueur et une mise entière de 1 à son solde disponible, ou passe. Révélez ensemble. Par joueur, la meilleure offre valide gagne. À égalité, priorité au capitaine puis dans le sens horaire. Seuls les gagnants paient la banque. Défaussez les invendus. ⟡ حطّو فالوسط لعّاب لكل نادي. كل واحد يكتب بالخف رقم لعّاب واحد وسومة صحيحة من واحد حتى لرصيدو، ولا يفوت. بيّنو مع بعضاكم. أعلى عرض صحيح يربح اللعّاب. في التعادل الأولوية للكابتن ومن بعد مع عقارب الساعة. غير الرابحين يخلّصو البنك. نحّيو اللّي ما تباعوش."],["Négociez pendant 60 secondes · تفاوضو في دقيقة","Annoncez vos prix, bluffez et négociez. Chaque club peut conclure un seul accord avec un autre club. Vendez une recrue contre des crédits ou échangez une recrue contre une autre, avec appoint possible. Accord à haute voix, paiement immédiat en crédits entiers. Aucun prêt, aucune dette. Soldes et effectifs restent publics. ⟡ قول سومك، بلّف وتفاوض. صفقة وحدة لكل نادي مع نادي آخر. تبيع لعّاب شريتو بالرصيد ولا تبدّلو بلعّاب آخر وتقدرو تزيدو الفرق. الاتفاق بصوت عالي والخلاص فالحين بوحدات كاملة. لا سلف لا دين. الرصيد واللعّابة باينين للجميع."],["Choisissez vos titulaires · خيّرو الأساسيين","Alignez deux joueurs, juniors compris, face visible. Le capitaine choisit en premier, puis on tourne dans le sens horaire. Additionnez leurs attaques A et leurs défenses D. Gardez les autres sur le banc. Posez chacun une tactique face cachée et retournez-les ensemble. Cette carte sert en attaque et en défense. ⟡ الكابتن يبدا ومن بعد مع عقارب الساعة. حط زوج لعّابة مكشوفين، تقدر تدخل الشبّان. اجمع الهجوم والدفاع كل واحد وحدو. الباقي احتياط. حطّو خطّة مخبيّة واقلبوها مع بعضاكم. نفس الخطّة للهجوم والدفاع."],["Jouez les deux duels · العبو المواجهتين","Journées 1 et 3, attaquez votre voisin de gauche et défendez contre celui de droite. Inversez le sens aux journées 2 et 4. À deux, ciblez toujours le même adversaire. Pressing bat Relance courte, qui bat Bloc bas, qui bat Pressing. Pour chaque tir, la tactique gagnante ajoute 3 au seul total de son club utilisé dans ce duel. Même tactique, aucun bonus. ⟡ في الجولة الأولى والثالثة اهجم على اللّي على يسارك ودافع ضدّ اللّي على يمينك. في الثانية والرابعة اعكسو. كي تكونو زوج نفس الخصم. الضغط يغلب الخروج القصير، الخروج القصير يغلب البلوك الهابط، والبلوك الهابط يغلب الضغط. في كل تسديدة الرابح يزيد ثلاثة غير للمجموع اللّي راه يلعب بيه. نفس الخطّة بلا زيادة."],["Comptez les buts · احسبو الأهداف","Résolvez un tir par club. L’attaque doit dépasser strictement la défense adverse pour marquer un but. Sinon, arrêt. Comparez votre but marqué et votre but encaissé, même face à deux voisins différents. Une victoire vaut 3 points, un nul 1 et une défaite 0. Reprenez vos trois tactiques, gardez vos recrues et passez le brassard au voisin de gauche. ⟡ كل نادي يسدّد مرّة. باش تماركي لازم هجومك يفوت دفاع الخصم، وإلّا تتصدّ. قارن الهدف اللّي ماركيت باللّي دخل عليك حتى لو ضدّ زوج جيران مختلفين. الربح ثلاثة نقاط، التعادل نقطة، الخسارة صفر. رجّعو الخطط الثلاث، خلّيو اللعّابة ومرّرو الشارة لليسار."],["Décrochez le titre · اربحو اللقب","Après quatre journées, le plus grand total de points gagne. À égalité, comparez les différences de buts, puis les crédits restants. Si l’égalité persiste, partagez le titre. ⟡ بعد أربع جولات اللّي عندو نقاط كثر يربح. إذا تتعادلو شوفو فرق الأهداف ومن بعد الرصيد الباقي. إذا بقى التعادل تقاسمو اللقب."]],"goal":"Tu diriges un club. Achète des joueurs, choisis tes deux titulaires et gagne des matchs. Même sans recrue, tu as deux juniors.","dz":"نتا رئيس نادي. اشري لعّابة، خيّر زوج أساسيين واربح الماتشات. عندك زوج شبّان حتى بلا شراء."},"excuses":{"name":"1000 EXCUSES","rules":[["Le principe · واش نديرو؟","De 4 à 12, inventez une excuse qui explique la situation. Le plus grand total de points gagne. Avant de jouer, choisissez la formule classique, express ou duo. ⟡ من ربعة لثناش، كل واحد يلقالنا سبّة تفسّر واش صرا. يربح اللّي يجمع نقاط كثر. قبل ما تبداو خيّرو العادية، الخفيفة ولا زوج بزوج."],["Trois piles · ثلاث رزمات","Mélangez séparément les 80 situations violettes, les 100 mots jaunes et les 36 défis rouges. Préparez un chrono, du papier et un crayon. Mélangez la défausse si une pile se vide. ⟡ خلّطو كل رزمة وحدها. 80 موقف بالموف، 100 كلمة بالصفر و36 تحدّي بالحمر. وجّدو كرونو وورقة وقلم. كي تفرغ رزمة عاودو خلّطو كارطاتها اللّي لعبتو بيهم."],["Qui commence ? · شكون يبدا؟","Tirez au sort la première personne, puis tournez dans le sens des aiguilles d’une montre. Le voisin de gauche gère le temps et coche les mots. En duo, ce rôle revient au duo suivant. ⟡ ديرو القرعة على اللّي يبدا، ودورو مع عقارب الساعة. اللّي على اليسار يشدّ الوقت ويعلّم على الكلمات. فالثنائيات، الزوج اللّي من بعد يشدّ الوقت."],["Une situation et trois mots · موقف وثلاث كلمات","Lisez les quatre cartes et gardez-les visibles dans l’ordre tiré. Une situation gêne quelqu’un ? Remplacez-la sans demander pourquoi. Tout est imaginaire. Darija, français ou mélange des deux. ⟡ اقراو الربعة كارطات وخلّيوهم باينين بالترتيب. إذا الموقف حرّج واحد بدّلوه بلا ما تسقسيو علاش. الحكاية من الخيال. اهدرو بالدارجة، بالفرونسي ولا خلّطوهم."],["30 s pour convaincre · ثلاثين ثانية باش تقنعهم","Reliez les trois mots à votre excuse avant la sonnerie. Pluriels et versions imprimées acceptés. Une liste ne compte pas. Même si vous oubliez un mot, jouez le défi. ⟡ دخّل الثلاث كلمات فالحجّة قبل ما يرنّ الكرونو. الجمع والزوج لغات مقبولين. ما تسردهمش وحدهم. حتى إذا نسيت كلمة دير التحدّي."],["Un imprévu de 15 s · تحدّي في 15 ثانية","Retournez le premier défi. Lisez-le et préparez le témoin ou la question avant de lancer les 15 s. Le public intervient seulement si la carte le demande. ⟡ اقلب أول تحدّي واقراه. وجّد الشاهد ولا السؤال قبل ما تبدا الـ15 ثانية. الجمهور يدخل غير كي تطلب الكارطة."],["1 point pour les mots · نقطة للكلمات","Le chronométreur tranche. Les trois mots placés dans le récit à temps valent 1 point. Sinon, zéro. Un mot ajouté pendant le défi ne rattrape pas un oubli. ⟡ اللّي يشدّ الوقت يحكم. إذا دخلت الكلمات الثلاثة فالحكاية فالوقت تربح نقطة، وإلا صفر. كلمة تقولها فالتحدّي ما تعوّضش اللّي نسيتها."],["1 point pour le public · نقطة من الجمهور","Tout le public vote, y compris le témoin et le chronométreur. Le narrateur ou le duo s’abstient. Fermez les yeux. Pouce levé si le récit et le défi convainquent, baissé sinon. Figez les votes puis ouvrez les yeux. Plus de la moitié de oui vaut 1 point, même avec un mot oublié. Égalité = 0. ⟡ غير الجمهور يصوّت، حتى الشاهد والموقّت. غمّضو عينيكم. اللّي قنعاتو الحكاية مع التحدّي يطلّع صبعو، والباقي يهبّطوه. ثبّتو يديكم وحلّو عينيكم. كثر من النص نعم تزيد نقطة حتى لو نقصت كلمة. التعادل بصفر."],["Classique · العادية","À 4 ou 5, faites trois tours par personne. De 6 à 12, faites-en deux. Après chaque tour, défaussez les cartes et notez de 0 à 2 points. Additionnez à la fin. ⟡ إذا كنتو ربعة ولا خمسة كل واحد يلعب ثلاث مرّات. من ستّة لثناش كل واحد يلعب مرّتين. بعد كل دور نحّيو الكارطات واكتبو من صفر لزوج نقاط. اجمعو فاللّخر."],["Express – environ 10 min · خفيفة في حوالي 10 دقايق","De 4 à 6, faites un seul tour chacun avec le défi. De 7 à 12, faites un seul tour chacun sans défi. Votez sur l’histoire seule dans ce cas. ⟡ من ربعة لستّة دور واحد لكل واحد بالتحدّي. من سبعة لثناش دور واحد بلا تحدّي وصوّتو على الحكاية وحدها."],["Duo – 4, 6, 8, 10 ou 12 · زوج بزوج","Formez des binômes. L’un raconte avec les trois mots, l’autre relève le défi. Deux tours par duo, rôles inversés au second. Chacun des autres joueurs vote. Un score commun par duo. ⟡ ديرو زوج بزوج. واحد يحكي بالثلاث كلمات والآخر يدير التحدّي. زوج أدوار لكل ثنائي، بدّلو الأدوار فالثاني. كل واحد من الجمهور يصوّت وحدو. النقاط للزوج مع بعض."],["Finale des ex æquo · الفينال كي تتعادلو","En cas d’égalité en tête, révélez une situation et trois mots communs. Chaque finaliste ou duo a 15 s, sans défi. Comptez les mots intégrés, de 0 à 3. Le meilleur gagne. Si nécessaire, partagez le titre. ⟡ إذا تعادلتو فالمرتبة اللولة، اسحبو نفس الموقف ونفس الثلاث كلمات للمتأهّلين كامل. كل واحد ولا ثنائي عندو 15 ثانية بلا تحدّي. احسبو من صفر لثلاثة كلمات دخلو فالحكاية. الأكثر يربح، وإذا تعادلتو تقاسمو اللقب."]],"goal":"On te reproche quelque chose. Invente une excuse avec trois mots imposés pour faire voter les autres en ta faveur.","dz":"لقَى سبّة بثلاث كلمات مفروضين عليك واقنع الجماعة."},"el3ers":{"name":"EL 3ERS","rules":[["Le but · الهدف","Après six imprévus, le clan le plus avancé gagne. Les pièces ne servent à départager les clans qu’à la fin. ⟡ بعد ستّة مفاجآت، يربح اللّي وصل بعيد. القطع يفرّقو بيناتكم غير كي تتعادلو فاللّخر."],["De 2 à 8 joueurs · من زوج لثمانية","Formez 2 à 4 clans de 1 ou 2. Chacun prend un personnage différent, son pion, ses cartes A, B, C et 8 pièces visibles. Pions au centre, sur le 0. ⟡ ديرو من زوج لربعة عايلات، كل وحدة فيها واحد ولا زوج. كل عايلة تدي شخصية مختلفة، البيون تاعها، الحروف الثلاثة و8 قطع باينين. حطّو البيونات فالوسط فالصفر."],["Les six piles · ستّة رزمات","Triez les 36 situations par étape et mélangez chaque pile. Gardez les 2 mémos, le reste des 36 pièces et un chrono à portée de main. Une seule carte par étape. ⟡ فرّقو الـ36 موقف على حساب المرحلة وخلّطو كل رزمة وحدها. خلّيو زوج كارطات المعاونة، باقي القطع والكرونو قدّامكم. اسحبو كارطة وحدة فكل مرحلة."],["À deux clans · كي تكونو زوج عايلات","Mélangez les trois lettres d’un clan inutilisé et posez-en une sans la voir. Cette invitée joue à chaque étape. Elle compte pour les lettres partagées, sans payer ni avancer. Remélangez les trois à chaque tour. ⟡ خلّطو حروف عايلة ما تلعبش وحطّو واحد مقلوب. هذي ضيفة تحسبو حرفها مع حروفكم، ما تخلّص ما تتقدّم. عاودو خلّطو الثلاثة قبل كل دور."],["30 secondes pour négocier · ثلاثين ثانية هدرة","Le dernier arrivé lit le problème, les trois solutions, leurs prix et le bonus. Passez la lecture à gauche au tour suivant. Négociez ou bluffez. Ni prêt, ni cadeau. ⟡ اللّي جا لخر يقرا المشكل والحلول الثلاثة، السومة والبونيس. الدور الجاي يقرا اللّي على يسارو. تقدروا تفاوضو وتبلوفيو، بلا سلف وبلا هدايا."],["Cachez, puis révélez · خبّيو ومن بعد ورّيو","En duo, décidez à voix basse. Posez une lettre face cachée. Retournez tout ensemble, invitée comprise. Yasmine peut réduire son prix avant le paiement. Sans assez de pièces, passez à A. ⟡ إذا كنتو زوج تشاورو بالشوية. حطّو حرف مقلوب واقلبو كامل مع بعض حتى الضيفة. ياسمين تقدر تنقّص السومة قبل الخلاص. اللّي ما يكفيهش الصرف يرجع للحرف A."],["Payez et comparez · خلّصو وقارنو","Versez le prix jaune à la réserve. A vaut 1 case, B en vaut 2 et C en vaut 3. Seul sur votre lettre finale ? Ajoutez 1 case. Appliquez ensuite le bonus de la situation et les pouvoirs. ⟡ ردّو السومة اللّي فالدائرة الصفرا للصندوق. الحرف A بخانة، B بزوج وC بثلاثة. إذا كنت وحدك على حرفك زيد خانة. من بعد طبّقو بونيس الموقف والقدرات."],["Avancez une seule fois · تقدّمو مرّة وحدة","Suivez les flèches. Atteindre ou dépasser 5, 10 ou 15 rapporte 1 pièce par seuil franchi. Chaque clan garde au plus 8 pièces après tous les gains. Plusieurs pions peuvent partager une case. Reprenez vos lettres. ⟡ تبعو السهام. كي توصل ولا تفوت 5 ولا 10 ولا 15، خوذ قطعة على كل وحدة دزت عليها. بعد الربح خلّي عندك 8 قطع بالزايد. تقدرو تكونو فنفس الخانة. رجّعو حروفكم."],["Le bas de la carte · تحت فالكارطة","Le bonus concerne seulement la lettre indiquée. Une pièce ● vient de la réserve. Une étoile ★ ajoute une case. B « à plusieurs » exige au moins une autre lettre B, même celle de l’invitée. ⟡ البونيس غير للحرف المكتوب. الدائرة قطعة من الصندوق والنجمة خانة زايدة. باش تربح مع الجماعة لازم واحد آخر يختار B حتى لو كانت الضيفة."],["Faites le spectacle · ديرو الجوّ","Si la carte le propose, improvisez une phrase de vocal sans téléphone, prenez une pose ou tapez un rythme. Chaque clan concerné a 10 s. Un geste suffit pour gagner l’étoile. On peut passer sans la gagner. ⟡ إذا الكارطة طلبت، قلّد ڤوكال بجملة بلا تيليفون، دير بوز ولا صفّق بالميزان. كل عايلة معنيّة عندها 10 ثواني. يكفي تديرها باش تزيد خانة. تقدر تفوّت بلا بونيس."],["Un pouvoir par partie · قدرة مرّة فاللعبة","Retournez le personnage après usage. Yasmine paie 2 de moins sur C à la tessdira ou au cortège. Samir récupère 2 pièces sur B ou C partagé. Zohra ajoute 1 case sur une lettre partagée. Rachid récupère 2 pièces sur A. ⟡ اقلب الشخصية كي تستعمل قدرتها. ياسمين تنحّي زوج من ثمن C فالتصديرة ولا الكورتيج. سمير يردّ زوج قطع إذا شارك B ولا C. زهرة تزيد خانة كي تشارك حرفها. رشيد يردّ زوج قطع مع A."],["Le bouquet · البوكي","Arrêtez les pions à 24, même en cas de dépassement. Jouez les six étapes. À égalité de cases, le clan qui a le plus de pièces gagne. Encore à égalité ? Victoire partagée. ⟡ حبّسو البيونات في 24 حتى إذا زاد الحساب. كمّلو الست مراحل. كي تتعادلو يربح اللّي عندو قطع كثر. إذا بقيتو كيف كيف تربحو مع بعض."]],"goal":"Chaque équipe organise un mariage. Pour gagner, avance plus loin que les autres sur le plateau avec tes 8 pièces de départ.","dz":"كل فرقة تنظّم عرس. ابدا بثمان قطع وحاول تسبق الفرق الأخرى."},"benna":{"name":"BENNA","rules":[["Le défi · التحدّي","De 2 à 5 cuistots. Gagne le plus de points avec tes plats et tes invités. Les symboles sont des familles de jeu, pas des recettes complètes. ⟡ من زوج لخمسة طيّابين. جمع كثر نقاط بالأطباق والضياف. الرموز غير للّعبة، ماشي وصفات كاملة."],["La table · الطابلة","Mélange chaque famille de cartes séparément. Donne 3 ingrédients à chacun, en main secrète. Retourne au centre 5 ingrédients pour le marché, 4 plats et 2 invités. Laisse les autres en pioches séparées. ⟡ خلّط كل نوع وحدو. مدّ لكل واحد 3 مكوّنات يخبّيهم. حطّ في الوسط 5 مكوّنات للسوق و4 أطباق وزوج ضياف باينين. خلّي باقي الرزمات مقلوبين."],["Les manches · الدورات","À 2 ou 3, joue 6 manches. À 4, joue 5 manches. À 5, joue 4 manches. Prépare autant d’imprévus au hasard, range les autres. Le dernier qui a fait la vaisselle commence. ⟡ زوج ولا ثلاثة يلعبو 6 دورات، ربعة يلعبو 5، وخمسة يلعبو 4. حضّر قدّهم مفاجآت بالزهر ونحّي الباقي. آخر واحد غسل الماعن يبدا."],["La surprise · المفاجأة","Retourne 1 imprévu au début de la manche. Il modifie la règle pour tous. Chacun joue une fois dans le sens des aiguilles d’une montre. À la manche suivante, le voisin de gauche du premier commence. ⟡ اقلب مفاجأة في أوّل الدورة. حكمها على الجميع. كل واحد يلعب مرّة مع عقارب الساعة. الدورة الجاية يبدا اللّي على يسار اللّي بدا."],["Au marché · في السوق","Prends 2 ingrédients visibles, un par un. Remplace aussitôt chaque carte prise. Si la pioche est vide, mélange la défausse des ingrédients pour la refaire. ⟡ دي زوج مكوّنات باينين، وحدة بوحدة. عوّض كل ورقة في بلاصتها. كي تفرغ الرزمة، خلّط المكوّنات المستعملة وعاود استعملهم."],["On troque ? · نبدّلو؟","Après le marché, fais au plus 1 offre en 15 secondes. Montre 1 ingrédient et demande un autre symbole. Choisis parmi les volontaires et échangez 1 contre 1. Même en cas de refus, tu peux servir. ⟡ بعد السوق، عندك عرض واحد في 15 ثانية. ورّي مكوّن واطلب رمز آخر. خيّر واحد من اللّي قبلو وبدّل ورقة بورقة. حتى لو يرفضو، تقدر تقدّم طبقك."],["À table ! · بالصّحة!","Tu peux servir 1 plat visible. Défausse 1 ingrédient par symbole, même répété. Une cocotte remplace 1 symbole. Maximum 1 remplacement par plat, imprévu compris. Garde le plat et révèle le suivant. ⟡ تقدر تقدّم طبق واحد باين. حطّ مكوّن لكل رمز حتى لو تعاود. القدرة تعوّض رمز واحد. تبديل واحد برك في الطبق حتى مع المفاجأة. خلّي الطبق عندك واقلب اللّي بعدو."],["Le coup de main · وقفة معاك","Garde la carte reçue à part. Si tu l’utilises pour ce plat, ton partenaire pioche 1 ingrédient caché. Sinon garde-la sans bonus. Aucun échange ne coûte de tour. ⟡ خلّي ورقة التبدال وحدها. إذا استعملتها في هاد الطبق، صاحبك يجبد مكوّن مقلوب. وإلّا خلّيها بلا بونيس. التبدال ما يضيّعش دورك."],["Un invité ravi · الضيف فرحان","Prends au plus 1 invité visible dont le symbole est imprimé sur le plat servi, même si tu as joué un joker. Il vaut 2 points. Remplace-le si possible. ⟡ دي ضيف واحد برك إذا الرمز تاعو مرسوم على الطبق، حتى لو لعبت جوكر. تربح زوج نقاط. عوّض الضيف إذا بقى."],["Fin du tour · نهاية الدور","Si tu ne sers rien, tu peux remplacer 1 plat en le glissant sous sa pile. À la fin de chaque tour, tous gardent au plus 6 ingrédients et défaussent le surplus. ⟡ إذا ما قدّمت والو، تقدر تبدّل طبق واحد وتحطّو تحت الرزمة. في آخر كل دور، كل واحد يخلّي 6 مكوّنات على الأكثر وينحّي الزايد."],["Le menu · المينو","Après la dernière manche, additionne les points des plats et 2 par invité. Ajoute 2 une seule fois si tu as au moins un salé et un sucré. Les ingrédients restants ne valent rien. ⟡ كي تسالي آخر دورة، اجمع نقاط الأطباق وزيد زوج لكل ضيف. زيد زوج مرّة وحدة إذا عندك مالح وحلو. المكوّنات الباقية ما يتحسبوش."],["Qui gagne ? · شكون ربح؟","Le plus grand total gagne. En cas d’égalité, le plus d’invités départage, puis partagez la victoire. ⟡ يربح اللّي جمع كثر نقاط. كي تتعادلو، يربح اللّي عندو كثر ضياف. إذا بقيتو كيف كيف تربحو مع بعض."]],"goal":"Tu cuisines avec des cartes. Gagne le plus d’étoiles en servant des plats et en invitant des gens.","dz":"طيّب بالكوارط واجمع النجوم بالأطباق والضياف."},"wach":{"name":"Wach Teqsed ?","rules":[["Préparez la partie · وجّدوا رواحكم","Mélangez les 54 cartes. Préparez trois papiers A, B, C et une feuille de score. Le dernier arrivé commence. Chacun parle une fois par manche, vers la gauche. ⟡ خلّطو 54 كارطة. وجّدو 3 وريقات A وB وC وورقة للنقاط. اللّي جا لخر يبدا، كل واحد يلعب مرّة فالدورة على اليسار."],["Choisis le mode · خيّر الطريقة","Découverte avec A et B seulement. Classique avec A, B et C. Montre la carte. Lisez les intentions en jeu. Tire un papier en secret parmi les lettres en jeu et remets-le après le vote. ⟡ للتعلّم العبوا غير بـ A وB. في العادية زيدو C. ورّي الكارطة واقراو المعاني. اسحب حرف بالخف من الحروف اللّي تلعبو بيهم ورجّعو بعد التصويت."],["Fais passer le message · وصّل المعنى","Dis la phrase une seule fois en darija ou en français. Joue avec la voix et le visage. Pas de geste des mains, de mot ajouté ou de code entre joueurs. ⟡ قول الجملة مرّة وحدة بالدارجة ولا بالفرونسي. العب بصوتك ووجهك. ما تحرّكش يديك وما تزيد حتّى كلمة. ممنوع تتّافقو على إشارة."],["Votez ensemble · صوّتو مع بعض","Comptez jusqu’à trois. Les autres montrent ensemble 1, 2 ou 3 doigts pour A, B ou C. Dévoile le papier. Chaque bonne réponse vaut 1 point. Tu marques 1 point si au moins la moitié des autres trouvent. ⟡ عدّو حتى 3. الباقي يورّيو 1 ولا 2 ولا 3 صباع مع بعض على حساب الحرف. بيّن الورقة. كل واحد صاب يربح نقطة. ونتا تربح نقطة إذا النصّ ولا كثر صابو."],["Un exemple à quatre · مثال بأربعة","« Tu arrives tôt ! » Tu tires B et tu le dis en soupirant. Deux sur trois devinent que le match est fini. Ces deux joueurs et toi gagnez chacun 1 point. ⟡ «بكّرت اليوم!» طاحلك B وقلتها وانت تتنهّد. زوج من ثلاثة فهمو بلّي الماتش خلص. تربح نتا وهما نقطة لكل واحد."],["Qui gagne ? · شكون يربح؟","Défausse la carte. Après 3 manches complètes, le plus haut score gagne. En cas d’égalité, les premiers partagent la victoire. ⟡ حطّ الكارطة على جهة. بعد ثلاث دورات كاملين، اللّي عندو كثر نقاط يربح. إذا تعادلتو فالمركز اللّول، تربحو مع بعض."]],"goal":"Fais deviner ce que tu veux vraiment dire, juste avec ta voix et ton visage. Les autres connaissent les sens possibles.","dz":"خلّيهم يفهمو واش تقصد غير بصوتك ووجهك. راهم عارفين المعاني."},"souk":{"name":"Souk","rules":[["Ouvrez le marché · حلّو السوق","Mélangez les 54 cartes, 9 exemplaires de chaque famille numérotée de 1 à 6. Distribuez 3 cartes visibles par personne. Retournez 3 autres cartes au centre et gardez le reste en pioche. ⟡ خلّطو 54 كارطة، تسعود من كل نوع. الأنواع مرقّمين من 1 لـ 6. وزّعو ثلاثة مكشوفين لكل واحد، وحلّو ثلاثة فالوسط. الباقي خلوه كومة."],["Choisis ton lot · خيّر سلعتك","Le dernier à avoir fait le marché commence. À ton tour, prends 1 des 3 cartes du centre, pose-la devant toi et remplace-la aussitôt avec la pioche. Toutes les cartes des joueurs restent visibles. ⟡ اللّي راح للسوق لخر يبدا. فدورك خذ كارطة من الثلاثة، حطّها قدّامك وعمّر بلاصتها من الكومة. السلعة تاع كامل اللعّابة تبقى باينة."],["Marchande en 15 secondes · ساوم في 15 ثانية","Tu peux proposer un seul échange à la table. Montre 1 carte et demande 1 famille en retour. Choisis parmi ceux qui acceptent et échangez aussitôt. Un refus ne coûte rien. Pas de promesse. ⟡ تقدر تعرض تبديلة وحدة. ورّي كارطة وسمّي النوع اللّي تحتاجو. خيّر واحد من اللّي قبلو وبدّلو في بلاصتكم. إذا رفضو ما تخسر والو. بلا وعود."],["Six tours chacun · ستّة أدوار لكل واحد","Passe à gauche. Après 6 tours par personne, chacun a 9 cartes. Fermez le marché. Avant cela, tous les lots restent échangeables, même les trios. ⟡ دوّر على اليسار. كي يلعب كل واحد ستّ مرّات، تلقاو تسعود كارطات لكل واحد. سدّو السوق. قبلها تقدر تبدّل حتّى من الثلاثيات."],["Compte tes trios · احسب الثلاثيات","Forme 3 groupes de 3 sans réutiliser de carte. Trois numéros identiques valent 5 points, trois différents valent 2 points et une paire avec un autre numéro vaut 0. Choisis le meilleur regroupement. ⟡ دير ثلاث مجموعات، كل وحدة فيها ثلاث كارطات. نفس الرقم ثلاث مرّات يجيب خمس نقاط، ثلاثة مختلفين يجيبو زوج، زوج كيف كيف مع واحد مختلف بصفر. خيّر أحسن تقسيمة."],["Exemple et victoire · مثال وشكون يربح","Trois dattes et trois oranges valent 10 points. Un trio olives, figues et piments ajoute 2 points. Total 12. Option Commande dès le départ, chacun tire en secret un numéro de 1 à 6 sans remise. Un trio identique de ce numéro rapporte 2 points de plus, une fois. Le meilleur total gagne, égalité partagée. ⟡ ثلاث تمرات وثلاث تشينات يجيبو عشر نقاط. زيتون وكرموس وفلفل يزيدو زوج. المجموع 12. في طريقة الطلبية، من اللّول كل واحد يسحب رقم بالخف من 1 حتى 6 بلا ما يرجّعو. ثلاثية من هاد النوع تزيدلك زوج نقاط مرّة وحدة. اللّي يجمع كثر يربح، التعادل تربحو مع بعض."]],"goal":"Tu fais ton marché pour former trois groupes de trois cartes. Essaie de réunir des produits identiques.","dz":"دير السوق ولمّ ثلاث مجموعات، في كل وحدة ثلاث كوارط. حاول تجمع نفس السلعة."}},"pictures":{"b-i0":"/b-i0.webp","b-i1":"/b-i1.webp","b-i2":"/b-i2.webp","b-i3":"/b-i3.webp","b-i4":"/b-i4.webp","b-i5":"/b-i5.webp","houma0":"/houma0.webp","houma1":"/houma1.webp","houma2":"/houma2.webp","lite-benna":"/lite-benna.webp","lite-el3ers":"/lite-el3ers.webp","lite-excuses":"/lite-excuses.webp","lite-houma":"/lite-houma.webp","lite-mercato":"/lite-mercato.webp","lite-original":"/lite-original.webp","lite-souk":"/lite-souk.webp","lite-wach":"/lite-wach.webp","mini-benna":"/mini-benna.webp","mini-el3ers":"/mini-el3ers.webp","mini-excuses":"/mini-excuses.webp","mini-houma":"/mini-houma.webp","mini-mercato":"/mini-mercato.webp","mini-original":"/mini-original.webp","mini-souk":"/mini-souk.webp","mini-wach":"/mini-wach.webp"},"events":[{"id":"F01","fr":"Khalti a invité trente personnes de plus. Où les installer ?","dz":"خالتي زادت عرضت ثلاثين واحد. وين نقعّدوهم؟","a":"Les voisins prêtent des chaises","b":"On ouvre la cour","c":"On loue le salon d’à côté","ad":"كراسي الجيران","bd":"نحلّو الحوش","cd":"نكريو الصالون اللي حذاه","cost":[0,1,3]},{"id":"F07","fr":"Makrout de Constantine ou de Tlemcen ? Les tantes guettent le plateau des nsab.","dz":"مقروط قسنطينة ولا تلمسان؟ الخالات يعسّو صينية النساب!","a":"On goûte en famille","b":"Un mélange en caissettes","c":"Des coffrets avec rubans","ad":"نذوقو كامل","bd":"نخلطو فالكيسات","cd":"علب بالروبان","cost":[0,1,3]},{"id":"F13","fr":"Le karakou est prêt. Le fil doré a accroché la housse.","dz":"الكاراكو واجد وخيط المجبود تشبّك فالغلاف.","a":"Les doigts de yemma","b":"Une broche sur la retouche","c":"La couturière vient sur place","ad":"يمّا تسلكها","bd":"بروش تخبّي الرتوش","cd":"تجي الخيّاطة","cost":[0,1,3]},{"id":"F19","fr":"Le cortège suit la mauvaise Clio blanche. On arrive à un autre 3ers !","dz":"الكورتيج تبع كليو بيضا غالطة، وصلنا لعرس وحد آخر!","a":"Rendez-vous à la salle","b":"Le cousin guide au carrefour","c":"Un minibus rassemble la troupe","ad":"نتلاقاو فالقاعة","bd":"ولد عمّي يدلّهم","cd":"ميني بيس يلمّهم","cost":[0,1,3]},{"id":"F25","fr":"Le DJ n’est pas là. La piste est pleine et khalti attend son raï.","dz":"الديجي ما جاش، البيست عامرة وخالتي تستنّى فالراي!","a":"Le cousin sort la derbouka","b":"Une enceinte chez le voisin","c":"Un DJ de secours","ad":"ولد عمّي يجيب الدربوكة","bd":"بافلة من عند الجار","cd":"ديجي آخر","cost":[0,1,3]},{"id":"F31","fr":"Le photographe ouvre sa housse. Il a oublié son appareil.","dz":"المصوّر حلّ الساك. نسى لاباراي فالدار!","a":"Les cousins prennent les photos","b":"On lui fait livrer son appareil","c":"Un second photographe arrive","ad":"ولاد عمّي يصوّرو","bd":"يجيبولُه لاباراي","cd":"مصوّر ثاني","cost":[0,1,3]}],"voices":[{"id":"W01","fr":"C’est bon comme ça.","dz":"هكدا مليح.","a":"C’est parfait","ad":"هايل","b":"Arrête un peu","bd":"حبس شوية","c":"Je n’ose pas te vexer","cd":"حشمت نزعّفك"},{"id":"W02","fr":"Je suis en bas.","dz":"راني لتحت.","a":"Devant chez toi","ad":"قدّام داركم","b":"Encore en pyjama","bd":"ما زلت بالبيجاما","c":"J’attends depuis une heure","cd":"راني نستنى من ساعة"},{"id":"W06","fr":"Tu arrives tôt !","dz":"بكّرت اليوم!","a":"Avant tout le monde","ad":"سبقت الناس كامل","b":"Le match est fini","bd":"الماتش خلص","c":"Tu m’as pris par surprise","cd":"فاجأتني"}],"stories":[["Tu es au mariage sans invitation. Et tu es sur toutes les photos.","رحت للعرس بلا عرضة وزدت خرجت في كامل التصاور.",["Poule · دجاجة","Taxi · طاكسي","WhatsApp · واتساب"],"Choisis un témoin. Il confirme ton histoire en une phrase, puis tu conclus.","خيّر شاهد يأكّد حكايتك بجملة وانت كمّل."],["Yemma te croit à la bibliothèque. La télé vient de te filmer dans le virage.","يمّاك تحسبك فالمكتبة والتلفزيون جابك فالڤيراج.",["Cadenas · كادنا","Billet de 200 DA · ورقة تاع ميتين","Mouton · كبش"],"Annonce ta mésaventure comme au journal télévisé.","قدّم واش صرالك كيما فنشرة الأخبار."],["Tu as envoyé à ton oncle le vocal où tu imites sa façon de dire « sahha ».","بعثت لعمّك الڤوكال وين راك تقلّدو كي يقول «صحّا».",["Pastèque · دلّاعة","Bourek · بوراك","Coussin · مخدّة"],"Invente une autre excuse avec un des trois mots.","بدّل السبّة واستعمل كلمة من الثلاثة."],["Tout le cortège a suivi ta Clio blanche. Tu allais acheter du lait.","الكورتيج كامل تبع الكليو البيضا تاعك، وانت رايح تشري الحليب.",["Gant · ڨان","Mariage · عرس","Fourmi · نملة"],"Raconte la fin comme un but à la dernière minute.","عاود النهاية كيما معلّق على بيت فالدقيقة لخرة."],["Tu as rendu à la voisine son assiette vide. Toute la cage d'escalier en parle.","رجّعت للجارَة طبسيلها فارغ، الدروج كامل يهدرو عليك.",["Anniversaire · عيد الميلاد","Clés · سوارت","Facteur · فاكتور"],"Fais semblant de laisser un message à ta tante. Pas de vrai téléphone.","دير روحك تبعث ڤوكال لخالتك بلا تليفون."],["Tu as réclamé la VAR au match de la houma. Le seul témoin est le chat du gardien.","طلبت الڤار فماتش الحومة، غير قطّ الڨارديان شاف اللقطة.",["Vélo · بيكلا","Montre · ساعة","Sachet · شكارة"],"Les deux voisins posent chacun une question courte. Réponds aux deux.","الجيران تاعك كلّ واحد يسقسي سؤال قصير. جاوبهم بالزوج."]],"athletes":[{"nom":"Reda Radar","dz":"رضا الرادار","a":5,"d":1},{"nom":"Momo Le Roc","dz":"مومو الصخرة","a":1,"d":5},{"nom":"Sofiane Moteur","dz":"سفيان الموتور","a":3,"d":3},{"nom":"Zaki Turbo","dz":"زكي التوربو","a":4,"d":2},{"nom":"Walid Béton","dz":"وليد البيطون","a":2,"d":4},{"nom":"Amine Boussole","dz":"أمين البوصلة","a":3,"d":3},{"nom":"Hichem Maestro","dz":"هشام المايسترو","a":3,"d":4},{"nom":"Lyes Le Mur","dz":"إلياس الحيط","a":1,"d":5}]}
// Une seule partie en mémoire. Les jeux n'ont accès ni aux commandes ni au panier.
const q=s=>document.querySelector(s),board=q('#board'),dlg=q('dialog')
const txt=(fr,dz)=>arabic?dz:fr
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const list=a=>a.join(''),random=n=>Math.floor(Math.random()*n)
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=random(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const button=(act,label,cls='',off=false)=>`<button data-do="${act}" class="${cls}" ${act.startsWith("line:")?`aria-pressed="${cls.includes("selected")}"`:""} ${off?'disabled':''}>${label}</button>`
const row=(...a)=>'<div class="row">'+a.flat().join('')+'</div>'
const stat=s=>'<div class="stat">'+s+'</div>',note=s=>'<div class="note">'+s+'</div>'
const chip=s=>'<span class="chip">'+s+'</span>',tag=s=>'<div class="tag">'+s+'</div>'
const tile=(a,b,c='')=>`<div class="tile"><i>${a}</i>${b}<em>${c}</em></div>`
const next=(label=txt('Tour suivant','الدور الجاي'))=>button('next',label+'　'+txt('→','←'),'go')
const who=i=>txt('Joueur ','اللاعب ')+(i+1)
const scores=a=>row(a.map((v,i)=>stat(who(i)+'　<b>'+v+'</b>')))
const match=(a,b)=>row(stat(txt('Toi','نتا')+'　<b>'+a+'</b>'),stat(txt('Rival','الخصم')+'　<b>'+b+'</b>'))
const result=(a,b)=>a>b?txt('Tu as gagné !','ربحت!'):a<b?txt('Ton rival gagne','الخصم ربح'):txt('Égalité !','تعادل!')
const winner=a=>{const w=a.flatMap((v,i)=>v===Math.max(...a)?[who(i)]:[]);return w.length===1?w[0]+txt(' gagne !',' ربح!'):txt('Victoire partagée','ربحتو مع بعض')+' · '+w.join(' / ')}
let arabic=false,id,game,s,ticker,paused,started=false
const pic=(name,alt='')=>`<img src="${pictures[name]}" alt="${esc(alt)}">`
function view(stage,field,tip,commands,progress=0){
 board.innerHTML=`<div class="table"><div class="bar"><span dir="ltr">${catalog[id].name}</span><b>${stage}</b></div><div class="track"><div style="width:${100*progress}%"></div></div><div class="field">${field}</div><div class="dock" aria-live="polite"><p>${tip}</p>${row(commands)}</div></div>`
}
function end(title,field,summary){
 s.finished=true
 view(txt('Fin de partie','نهاية اللعبة'),tag('NEL3BOU　✦')+'<h2>'+title+'</h2>'+field,summary,[button('restart',txt('Rejouer','عاود العب'),'go'),button('rules',txt('Règles complètes','القواعد كامل'),'mild')],1)
}
function level(i,n){return txt('Tour ','الدور ')+`<bdi>${i+1} / ${n}</bdi>`}
function intro(){
 const p=catalog[id]
 view(txt('Partie guidée','لعبة بالتدريج'),`<div class="intro">${pic('lite-'+id,p.name)}<div>${tag(game.format())}<h2 dir="ltr">${p.name}</h2><p>${txt(p.goal,p.dz)}</p></div></div>`,game.prompt(),game.options?game.options():button('start',txt('Commencer la partie →','نبداو اللعب ←'),'go'))
}
function controls(){
 q('html').lang=arabic?'ar-DZ':'fr';q('html').dir=arabic?'rtl':'ltr'
 q('#fr').setAttribute('aria-pressed',!arabic);q('#dz').setAttribute('aria-pressed',arabic)
 q('h1').textContent=txt('Joue ta première partie avec moi','العب معايا أوّل مرّة')
 if(q('.back'))q('.back').textContent=txt('La collection ↗','المجموعة ↗')
 q('#reset').textContent=txt('Recommencer','عاود من اللّول')
 q('#help').textContent=txt('Règles complètes','القواعد كامل')
 q('#games').setAttribute('aria-label',txt('Jeux','الألعاب'))
}
function render(){
 clearInterval(ticker)
 if(!started)intro();else game.show()
}
function choose(key){
 id=Object.hasOwn(games,key)?key:'souk';s={};game=games[id];started=false;board.dataset.id=id
 for(const el of q('nav').children)el.setAttribute('aria-pressed',el.dataset.id===id)
 centerGame();render()
}
function centerGame(){
 const nav=q('nav'),el=nav.querySelector('[aria-pressed=true]')
 nav.scrollLeft+=el.getBoundingClientRect().left-nav.getBoundingClientRect().left+(el.offsetWidth-nav.clientWidth)/2
}
function modal(markup){
 if(s.until){paused=Math.max(0,s.until-Date.now());clearInterval(ticker)}
 q('#modal').innerHTML=markup;dlg.showModal();dlg.scrollTop=0
}
function showRules(){
 const p=catalog[id]
 modal(`<h2>${p.name}</h2><b>${txt('Dans la partie guidée','في اللعبة الموجّهة')}</b><p>${game.prompt()}</p><h3>${txt('Avec la boîte','بالكوارط')}</h3>`+p.rules.map(([t,b],i)=>`<h3>${i+1} · ${esc(t.split(' · ')[+arabic]||t)}</h3><p>${esc(b.split(' ⟡ ')[+arabic]||b)}</p>`).join(''))
}
function leave(key){
 if(started&&!s.finished)modal('<h3>'+txt('Quitter la partie en cours ?','تحب تخرج من اللعبة؟')+'</h3><p>'+txt('Le score sera effacé.','النقاط يروحو.')+'</p>'+row(button('leave:'+key,txt('Quitter','اخرج'),'action'),button('close',txt('Continuer à jouer','كمّل اللعب'))))
 else activate(key)
}
function activate(key){if(location.hash!=='#'+key)location.hash=key;choose(key)}
function mount(){
 q('nav').innerHTML=Object.keys(games).map(key=>`<button data-id="${key}">${pic('mini-'+key)}<span dir="ltr">${catalog[key].name}</span></button>`).join('')
 controls();choose(location.hash.slice(1))
 window.addEventListener('hashchange',()=>{if(location.hash.slice(1)!==id){dlg.close();choose(location.hash.slice(1))}})
 dlg.addEventListener('close',()=>{if(s.until&&paused!=null){s.until=Date.now()+paused;render()}paused=null})
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return
  if(b.id==='fr'||b.id==='dz'){arabic=b.id==='dz';controls();centerGame();render();return}
  if(b.dataset.id){if(b.dataset.id!==id)leave(b.dataset.id);return}
  if(b.id==='reset'){leave(id);return}
  if(b.id==='help'||b.dataset.do==='rules'){showRules();return}
  if(!b.dataset.do)return
  const [action,value]=b.dataset.do.split(':')
  if(action==='close'||action==='leave'){dlg.close();if(action==='leave')activate(value);return}
  if(action==='restart')choose(id)
  else{
   if(action==='start'){started=true;s=game.init(value)}
   else game.act(action,value)
   render()
  }
  board.focus({preventScroll:true})
  const rect=board.getBoundingClientRect()
  if(rect.top<0||rect.bottom>innerHeight)board.scrollIntoView({block:'start'})
 })
}

const fruits=['🍊','🌴','🫒','🌶️','🟣','🍉']
const fruit=i=>txt(['Orange','Datte','Olive','Piment','Figue','Pastèque'][i],['تشينة','تمرة','زيتونة','فلفلة','كرموسة','دلّاعة'][i])
const goods=a=>row(a.map(i=>chip(fruits[i]+' '+fruit(i))))
const trio=a=>[0,5,0,2][new Set(a).size]
function optimal(hand,goal=-1){
 const memo=new Map()
 function solve(a,available){
  const key=Number(available)+':'+a.join('')
  if(memo.has(key))return memo.get(key)
  if(!a.length)return {points:0,bonus:0,total:0,sets:[]}
  let best={total:-1}
  for(let i=1;i<a.length;i++)for(let j=i+1;j<a.length;j++){
   const group=[a[0],a[i],a[j]],base=trio(group)
   const earns=available&&group[0]===goal&&base===5
   const rest=solve(a.filter((_,k)=>k&&i!==k&&j!==k),available&&!earns)
   const points=base+rest.points,bonus=earns?2:rest.bonus,total=points+bonus
   if(total>best.total)best={points,bonus,total,sets:[group,...rest.sets]}
  }
  memo.set(key,best);return best
 }
 return solve([...hand].sort(),goal>=0)
}
function collection(a,goal){
 const r=optimal(a,goal)
 return row(r.sets.map(g=>tile(g.map(i=>fruits[i]).join(''),'+ '+trio(g))))+(goal>=0?stat(txt('Commande','طلبية')+' '+fruit(goal)+'　+'+r.bonus):'')
}
function value(a,k){return a.filter(n=>n===k).length%3}
const souk={
 format:()=>txt('Solo contre Lina · 6 tours','ضدّ لينا · 6 أدوار'),
 prompt:()=>txt('Chacun commence avec 3 cartes. Prends un produit, puis propose un échange si tu veux. En mode Commande, un trio du produit secret rapporte 2 points de plus, une fois.','كل واحد يبدا بـ 3 كوارط. خذ سلعة وتقدر تبدّل. في الطلبية، ثلاثية من النوع السرّي تزيدلك زوج نقاط مرّة وحدة.'),
 options:()=>[button('start:e',txt('Marché découverte','السوق البسيط'),'go'),button('start:c',txt('Commande secrète','طلبية سرّية'),'mild')],
 init(mode){
  const goals=mode==='c'?shuffle([0,1,2,3,4,5]).slice(0,2):[-1,-1]
  const pile=shuffle([6,6,7,8,9,9].flatMap((n,i)=>Array(n).fill(i)))
  return {a:[1,1,2],b:[0,0,1],market:[0,2,3],goals,pile,i:0,phase:'take'}
 },
 act(a,v){
  if(a==='take'){s.a.push(s.market[v]);s.market[v]=s.pile.pop();s.phase='offer'}
  if(a==='give'){s.give=+v;s.phase='ask'}
  if(a==='back')s.phase='offer'
  if(a==='deal'||a==='pass'){
   s.response='pass'
   if(a==='deal'){
    let give=s.a[s.give],want=s.b[v]
    const before=value(s.b,want),need=value(s.b,give)
    const accept=need===2||before===1&&need>=1
    s.response=accept?'yes':'no'
    if(accept)[s.a[s.give],s.b[v]]=[want,give]
   }
   const rank=n=>value(s.b,n)*3+Number(n===s.goals[1])
   const k=s.market.map(rank).indexOf(Math.max(...s.market.map(rank)))
   s.bot=s.market[k];s.b.push(s.bot);s.market[k]=s.pile.pop();s.phase='review'
  }
  if(a==='next'){s.i++;s.phase='take'}
 },
 show(){
  if(s.i===6){
   const a=optimal(s.a,s.goals[0]),b=optimal(s.b,s.goals[1])
   return end(result(a.total,b.total),match(a.total,b.total)+tag(txt('Tes trios','ثلاثياتك'))+collection(s.a,s.goals[0])+tag(txt('Les trios de Lina','ثلاثيات لينا'))+collection(s.b,s.goals[1]),txt('Meilleure répartition calculée. Trois identiques valent 5, trois différentes 2, une paire et une autre carte 0.','حسبنا أحسن تقسيمة. 3 كيف كيف بـ5، 3 مختلفين بزوج، زوج كيف كيف والثالث مختلف بصفر.'))
  }
  const rack=(a,act)=>row(a.map((x,i)=>button(act+':'+i,fruits[x]+' '+fruit(x),'chip',act==='deal'&&x===s.a[s.give])))
  let field=(s.goals[0]>=0?stat(txt('Ta commande','طلبيتك')+' +2 · '+fruit(s.goals[0])):'')+tag(txt('Ta main','كوارطك')+' · '+s.a.length+'/9')+(s.phase==='offer'?rack(s.a,'give'):goods(s.a))
  let tip,commands=[]
  if(s.phase==='take'){
   field+=tag(txt('Au marché','في السوق'))+row(s.market.map((n,i)=>button('take:'+i,'<i>'+fruits[n]+'</i>'+fruit(n),'tile')))
   tip=s.i===0?txt('Tu as deux dattes. Prends une orange et propose-la à Lina, qui en a déjà deux. Un trio identique vaut 5 points.','عندك زوج تمرات. خذ تشينة واقترحها على لينا، عندها زوج. ثلاثية كيف كيف تسوى 5 نقاط.'):txt('Prends une carte au marché. Essaie de compléter un trio.','خذ كارطة من السوق وحاول تكمّل ثلاثية.')
  }
  field+=tag(txt('Chez Lina','عند لينا'))+(s.phase==='ask'?rack(s.b,'deal'):goods(s.b))
  if(s.phase==='offer'||s.phase==='ask'){
   tip=s.phase==='offer'?txt('Quelle carte de ta main veux-tu donner ? Une seule offre par tour.','واش تعطيلها من كوارطك؟ عرض واحد في الدور.'):txt('Tu proposes une carte « '+fruit(s.a[s.give])+' ». Choisis ce que tu demandes à Lina.','راك تعرض '+fruit(s.a[s.give])+'. خيّر واش تطلب من لينا.')
   if(s.phase==='ask')commands.push(button('back',txt('Changer ma carte','بدّل الكارطة'),'mild'))
   commands.push(button('pass',txt('Garder ma main','نخلّي كوارطي')))
  }
  if(s.phase==='review'){
   tip=({yes:txt('Lina accepte. Les deux cartes ont changé de main.','لينا قبلت وبدّلتو.'),no:txt('Lina refuse. Tu gardes tes cartes.','لينا رفضت. خلّي كوارطك.'),pass:txt('Tu gardes tes cartes.','خلّيت كوارطك.')})[s.response]+txt(' À son tour, Lina prend une carte « ',' في دورها لينا خذات ')+fruit(s.bot)+txt(' » et passe le troc.',' وما بدّلتش.')
   commands=[next(s.i===5?txt('Compter les trios','احسب الثلاثيات'):undefined)]
  }
  view(level(s.i,6),field,tip,commands,s.i/6)
 }
}
const foods={C:['Céréales','حبوب'],L:['Légumes','خضرة'],V:['Viande','لحم'],P:['Légumineuses','قطاني'],S:['Sucré','حلو'],A:['Amandes','لوز'],J:['Cocotte','قدرة']}
const label=k=>txt(...foods[k])
const food=k=>k==='J'?'<i>🍲</i>'+label(k):pic('b-i'+'CLVPSA'.indexOf(k))+label(k)
const recipes=[['Couscous','كسكس','CLVP',5],['Rechta','رشتة','CLV',3],['Kalb el louz','قلب اللوز','CCSA',5]]
function missing(target,hand){
 let left=[...hand],missing=[]
 for(let k of target){let j=left.indexOf(k);if(j<0)missing.push(k);else left.splice(j,1)}
 if(left.includes('J')&&missing.length)missing.shift()
 return missing
}
const benna={
 format:()=>txt('Solo · 3 commandes','وحدك · 3 طلبيات'),
 prompt:()=>txt('Sers au moins deux plats. Chaque exercice repart avec une nouvelle main. Pas d’imprévu ni d’invité ici. Prends deux cartes et échange uniquement si tu en as besoin.','قدّم على الأقل زوج أطباق. كل طلبية تبدا بكوارط جدد، بلا مفاجآت ولا ضياف. خذ زوج وبدّل غير كي تحتاج.'),
 init:()=>({i:0,served:0,points:0,hand:'CLA',market:'VPSAC',phase:'pick',picked:0}),
 act(a,v){
  if(a==='pick'){
   s.hand+=s.market[v];s.market=s.market.slice(0,+v)+s.market.slice(+v+1)
   if(++s.picked===2)s.phase='trade'
  }
  if(a==='swap'){s.hand=s.hand.replace(['A','S','L'][s.i],['P','V','A'][s.i]);s.deal=true;s.phase='serve'}
  if(a==='skip')s.phase='serve'
  if(a==='retry'){s.hand=['CLA','CSA','CLV'][s.i];s.market=['VPSAC','LPASC','CJPSV'][s.i];s.picked=0;s.phase='pick';s.deal=false}
  if(a==='plate'||a==='miss'){
   s.ok=a==='plate';if(s.ok){s.served++;s.points+=recipes[s.i][3]}s.phase='review'
  }
  if(a==='next'){if(++s.i<3)this.act('retry')}
 },
 show(){
  if(s.i===3)return end(s.served>=2?txt('Service réussi !','صحّة!'):txt('Encore un essai ?','نعاودو؟'),'<div class="num">'+s.points+' ★</div>'+stat(s.served+' / 3 '+txt('plats servis','أطباق')),txt('Dans la partie complète, chaque invité compatible rapporte 2 étoiles supplémentaires.','فاللعبة الكاملة كل ضيف يناسب الطبق يزيد زوج نجوم.'))
  const [fr,dz,code,pts]=recipes[s.i],give=['A','S','L'][s.i],get=['P','V','A'][s.i]
  let field='<h2>'+txt(fr,dz)+' · '+pts+' ★</h2>'+row([...code].map(k=>'<div class="tile">'+food(k)+'</div>'))+tag(txt('Ta main','كوارطك'))+row([...s.hand].map(k=>chip((k==='J'?'🍲 ':'')+label(k))))
  let commands=[],tip
  const need=missing(code,s.hand)
  if(s.phase==='pick'){
   field+=tag(txt('Marché','السوق'))+row([...s.market].map((k,i)=>button('pick:'+i,food(k),'tile')))
   tip=txt('Choisis encore '+(2-s.picked)+' ingrédient(s). ','خيّر '+(2-s.picked)+' من السوق. ')+[txt('Prends la viande et les légumineuses. Tu pourras refuser l’échange.','خذ اللحم والقطاني. تقدر ترفض التبديلة.'),txt('Prends les légumes. Garde le sucré pour obtenir la viande.','خذ الخضرة وخلّي الحلو باش تبدّل باللحم.'),txt('Prends la cocotte et les céréales. La cocotte remplace le sucre. Échange les légumes contre des amandes.','خذ القدرة والحبوب. القدرة تعوّض الحلو، بدّل الخضرة باللوز.')][s.i]
  }
  if(s.phase==='trade'){
   tip=txt('Ton voisin propose '+label(get)+' contre '+label(give)+'. Si ton plat est prêt, tu peux refuser.','جارك يعرض '+label(get)+' مقابل '+label(give)+'. إذا الطبق واجد تقدر ترفض.')
   commands=[button('swap',txt('Échanger','نبدّل'),'go'),button('skip',txt('Refuser','نرفض'))]
  }
  if(s.phase==='serve'){
   tip=need.length?txt('Il manque encore ','ما زال ناقص ')+need.map(label).join(' · '):txt('Tous les ingrédients sont là. Tu peux servir !','كلش واجد. قدّم الطبق!')
   commands=need.length?[button('retry',txt('Refaire le marché','عاود السوق'),'go'),button('miss',txt('Passer ce plat','فوّت الطبق'))]:[button('plate',txt('Servir','قدّم الطبق'),'go')]
  }
  if(s.phase==='review'){
   const used=s.deal&&missing(code,s.hand.replace(get,'')).length>0
   field+=stat('+'+(s.ok?pts:0)+' ★')
   tip=!s.ok?txt('Tu passes sans marquer.','فوّت بلا نقاط.'):used?txt('Tu as utilisé la carte reçue. Ton voisin pioche un ingrédient.','استعملت الكارطة اللّي بدّلتها. جارك يجبد مكوّن.'):txt('Tu as servi avec tes ingrédients. Aucun bonus de troc.','قدّمت بمكوّناتك. بلا بونيس تبديلة.')
   commands=[next(s.i===2?txt('Voir le score','شوف النتيجة'):undefined)]
  }
  view(level(s.i,3),field,tip,commands,s.i/3)
 }
}

const mariage={
 format:()=>txt('Famille · Toi et deux clans simulés','العائلة · ضدّ زوج عايلات آليين'),
 prompt:()=>txt('Six imprévus, 8 pièces par clan. Choisis A, B ou C pour avancer de 1, 2 ou 3 cases. Si personne ne joue ta lettre, ajoute une case. Ici, pas de pouvoirs, de bonus de carte ni de gains aux seuils.','6 مفاجآت و8 قطع لكل عايلة. خيّر A ولا B ولا C باش تتقدّم 1 ولا 2 ولا 3 خانات. إذا كنت وحدك زيد خانة. هنا بلا قدرات ولا بونيس الكارطة ولا قطع فالطريق.'),
 init:()=>({i:0,money:[8,8,8],points:[0,0,0],phase:'play'}),
 act(a,v){
  if(a==='next'){s.i++;s.phase='play';return}
  const i=s.i,prices=events[i].cost
  s.votes=[+v,...s.money.slice(1).map((coins,n)=>{
   const valid=[0,1,2].filter(j=>prices[j]<=coins)
   return !i?[0,2][n]:i===5?valid.at(-1):shuffle(valid)[0]
  })]
  s.gains=s.votes.map((letter,j)=>{
   const solo=s.votes.filter(k=>k===letter).length===1
   const gain=1+letter+Number(solo)
   s.money[j]-=prices[letter];s.points[j]+=gain;return gain
  });s.phase='reveal'
 },
 show(){
  const names=[txt('Toi','نتا'),'Samir','Zohra']
  const scores=row(s.points.map((p,j)=>stat(names[j]+'　<b>'+p+' ★</b>　'+s.money[j]+' ●')))
  if(s.i===6){
   const rank=s.points.map((x,j)=>x*10+s.money[j]),wins=names.filter((_,j)=>rank[j]===Math.max(...rank))
   return end((wins.length>1?txt('Égalité','تعادل'):txt('Victoire','الفائز'))+' · '+wins.join(' / '),scores,txt('On compare les cases, puis les pièces restantes si les cases sont à égalité.','نقارنو الخانات ومن بعد القطع الباقية كي تتعادلو.'))
  }
  const ev=events[s.i],reveal=s.phase==='reveal'
  const field=scores+note(txt(ev.fr,ev.dz))+(reveal?row(s.votes.map((k,j)=>tile('ABC'[k],names[j],'+'+s.gains[j]+' ★'))):row(ev.cost.map((price,j)=>button('vote:'+j,'<i>'+'ABC'[j]+'</i>'+ev['abc'[j]+(arabic?'d':'')]+'<em>'+price+' ●　→　+'+(j+1)+' ★</em>','tile',price>s.money[0]))))
  const gain=s.gains?.[0],k=s.votes?.[0]
  const tip=reveal?txt('Tu dépenses '+ev.cost[k]+' pièce(s). '+(gain>k+1?'Ta lettre est unique, +1 case.':'Lettre partagée, aucun supplément.')+' Tu avances de '+gain+' cases.','خلّصت '+ev.cost[k]+' قطع. '+(gain>k+1?'وحدك، زيد خانة.':'نفس الحرف، بلا زيادة.')+' تقدّمت '+gain+' خانات.'):txt('● indique le prix, ★ les cases. Essaie de choisir une lettre différente des deux autres clans. Les options trop chères sont grisées.','● السومة، ★ الخانات. حاول تخيّر حرف مختلف على الزوج الآخرين. الغالي بزاف بالرمادي.')
  view(level(s.i,6),field,tip,reveal?[next(s.i===5?txt('Classement','الترتيب'):undefined)]:[],s.i/6)
 }
}
const wach={
 format:()=>txt('3 personnes · Téléphone à partager','3 أشخاص · تلفون واحد'),
 prompt:()=>txt('Un tour de table. Le téléphone choisit en secret le sens à jouer. Les deux autres votent en même temps avec les doigts. En mode sans indices, ils proposent un sens à voix haute avant la révélation.','دورة وحدة. التلفون يخيّر المعنى بالخف. الزوج الآخرين يصوّتو مع بعض بالصوابع. بلا تلميحات، كل واحد يقول المعنى قبل ما تكشفو.'),
 options:()=>[button('start:2',txt('Découverte A/B','تعلّم A/B'),'go'),button('start:3',txt('Classique A/B/C','عادي A/B/C')),button('start:4',txt('Sans indices','بلا تلميحات'),'mild')],
 init:v=>({i:0,turns:shuffle(voices),count:Math.min(3,+v),blind:v==='4',answer:random(Math.min(3,+v)),score:[0,0,0],phase:'read'}),
 act(a,v){
  if(a==='next'){s.i++;s.phase='read';s.answer=random(s.count);return}
  if(a==='mark'){
   const n=+v
   if(n)s.score[s.i]++
   if(n&1)s.score[(s.i+1)%3]++
   if(n&2)s.score[(s.i+2)%3]++
   s.mark=n;s.phase='points';return
  }
  s.phase=a
 },
 show(){
  if(s.i===3)return end(winner(s.score),scores(s.score),txt('Chacun a joué les deux rôles. Dans la boîte, faites trois tours de table.','كل واحد لعب الدورين. في اللعبة الكاملة ديرو 3 دورات.'))
  const card=s.turns[s.i],one=who((s.i+1)%3),two=who((s.i+2)%3)
  const meaning=i=>'ABC'[i]+' · '+card['abc'[i]+(arabic?'d':'')]
  let field=tag(who(s.i)+' · '+txt('à toi de parler','دورك تهدر'))+note('« '+txt(card.fr,card.dz)+' »')
  const meanings=row(Array.from({length:s.count},(_,i)=>chip(meaning(i))))
  let commands,tip
  switch(s.phase){
   case 'read':
    if(!s.blind)field+=meanings
    tip=txt('Lisez ensemble. Ensuite, seul le joueur qui parle regarde l’écran.','اقراو مع بعض. من بعد غير اللّي يهدر يشوف الشاشة.')
    commands=[button('secret',txt('Je suis seul à regarder','غير أنا نشوف'),'go')];break
   case 'secret':
    field+=stat('🔒 '+meaning(s.answer))
    tip=txt('Mémorise cette intention sans la lire à voix haute. Masque-la avant de jouer.','احفظ المعنى بلا ما تقولُه. خبّيه قبل ما تلعب.')
    commands=[button('hide',txt('Masquer mon intention','خبّي المعنى'),'go')];break
   case 'hide':
    if(!s.blind)field+=meanings
    tip=txt('Dis seulement la phrase, une fois. '+(s.blind?'Les autres décrivent le sens. Vous jugerez ensemble les réponses.':'Au signal, les deux autres votent. 1 doigt pour A, 2 pour B'+(s.count===3?', 3 pour C':'')+'.'),'قول الجملة مرّة وحدة. '+(s.blind?'الآخرين يفسّرو المعنى. احكمو مع بعض.':'صوّتو مع بعض. صبع لـ A، زوج لـ B'+(s.count===3?' وثلاثة لـ C':'')+''))
    commands=[button('reveal',txt('Votes faits · Révéler','صوّتنا · اكشف'),'go')];break
   case 'reveal':
    field+=stat(meaning(s.answer));tip=txt('Qui a trouvé ? Chaque bonne réponse vaut un point. Une seule suffit pour que la personne qui parle marque aussi.','شكون صاب؟ كل جواب صحيح بنقطة. واحد يكفي باش اللّي هدر يربح نقطة ثاني.')
    commands=[button('mark:1',one),button('mark:2',two),button('mark:3',txt('Les deux','الزوج'),'go'),button('mark:0',txt('Personne','حتى واحد'),'mild')];break
   default:
    field+=scores(s.score)
    tip=txt('Pour la personne qui parle, '+(s.mark?'1 point.':'aucun point cette fois.'),'اللّي هدر '+(s.mark?'ربح نقطة.':'ما ربحش هاد المرّة.'))
    commands=[next()]
  }
  view(level(s.i,3),field,tip,commands,s.i/3)
 }
}
const excuses={
 format:()=>txt('4 personnes · 1 tour de table','4 أشخاص · دورة وحدة'),
 prompt:()=>txt('Chaque personne invente une excuse en 30 secondes avec trois mots. En découverte, votez aussitôt. Avec défi, ajoutez 15 secondes avant le vote. Vous contrôlez le chrono et le score.','كل واحد يخترع سبّة في 30 ثانية بـ3 كلمات. للتعلّم صوّتو ديراكت، بالتحدّي زيدو 15 ثانية. نتوما تحسبو الوقت والنقاط.'),
 options:()=>[button('start:simple',txt('Découverte','تعلّم'),'go'),button('start:challenge',txt('Avec défi','بالتحدّي'))],
 init:v=>({phase:'prepare',i:0,rounds:shuffle(stories),score:[0,0,0,0],challenge:v==='challenge'}),
 act(a,v){
  if(a==='change'){s.rounds.push(s.rounds.splice(s.i,1)[0]);return}
  s.until=null
  if(a==='next'){s.i++;s.phase='prepare'}
  if(a==='begin'||a==='challenge'){s.phase=a;s.until=Date.now()+(a==='begin'?30000:15000)}
  if(a==='stop')s.phase=s.phase==='begin'&&s.challenge?'read':'words'
  if(a==='words'){s.words=+v;s.phase='poll'}
  if(a==='poll'){s.votes=+v;s.score[s.i]=s.words+Number(s.votes>=2);s.phase='review'}
 },
 show(){
  if(s.i===4)return end(winner(s.score),scores(s.score),txt('En cas d’égalité pour cet essai, la victoire est partagée.','في هاد التجربة، كي تتعادلو تربحو مع بعض.'))
  const [fr,dz,words,twist,ar]=s.rounds[s.i]
  let field=tag(who(s.i))+note(txt(fr,dz))+row(words.map(w=>chip(w.split(' · ')[+arabic])))
  let tip,commands
  if(s.phase==='read'||s.phase==='challenge')field+=stat(txt(twist,ar))
  if(s.until){
   field+='<div id="clock"></div>'
   tip=s.phase==='begin'?txt('Raconte ton excuse avec les trois mots. Ton voisin les vérifie.','احكي سبّتك بالثلاث كلمات. جارك يحسب.'):txt('Relève le défi. Les mots oubliés ne comptent plus.','دير التحدّي. الكلمات المنسيّة ما تتحسبش.')
   commands=[button('stop',txt('Terminé','كمّلت'),'go')]
  }else if(s.phase==='prepare'){
   tip=txt('Les trois mots doivent faire partie du récit. Change de situation sans te justifier si elle te gêne.','استعمل الكلمات في الحكاية. إذا الموقف يقلقك بدّلو بلا ما تشرح.')
   commands=[button('begin',txt('Démarrer · 30 s','ابدا · 30 ثا'),'go'),button('change',txt('Autre situation','موقف آخر'),'mild')]
  }else if(s.phase==='read'){
   tip=txt('Prépare le défi avant de lancer le chrono.','وجّد التحدّي قبل الكرونو.')
   commands=[button('challenge',txt('Défi · 15 s','تحدّي · 15 ثا'),'go')]
  }else if(s.phase==='words'){
   tip=txt('Le voisin confirme-t-il que les trois mots ont été intégrés à temps ?','الجار يأكّد بلّي الكلمات الثلاث جاو فالوقت؟')
   commands=[button('words:1',txt('Oui · +1','إيه · +1')),button('words:0',txt('Non · 0','لا · 0'))]
  }else if(s.phase==='poll'){
   tip=txt('Les trois autres votent ensemble. Combien de pouces levés ? Une majorité rapporte 1 point, même avec un mot oublié.','الثلاثة الآخرين يصوّتو. شحال رفعو صبعهم؟ الأغلبية بنقطة حتى لو نسيت كلمة.')
   commands=[0,1,2,3].map(n=>button('poll:'+n,n+' 👍'))
  }else{
   field+=scores(s.score);tip=txt('Mots +','الكلمات +')+s.words+txt(' · Vote +',' · التصويت +')+Number(s.votes>=2)
   commands=[next()]
  }
  view(level(s.i,4),field,tip,commands,s.i/4)
  if(s.until){
   const tick=()=>{let left=Math.max(0,Math.ceil((s.until-Date.now())/1000));q('#clock').textContent=left+' s';if(!left){this.act('stop');render()}}
   ticker=setInterval(tick,200);tick()
  }
 }
}

const gesture=i=>txt(['Petit pont','Centre','Frappe'][i],['بين الرجلين','سانتر','تسديدة'][i])
const houma={
 format:()=>txt('Solo · 2 villes ou 4','وحدك · زوج مدن ولا ربعة'),
 prompt:()=>txt('À tour de rôle, annonce un geste puis joue ta vraie carte. Deux cartes différentes font but. En découverte, joue à Alger et Oran sans relance. En classique, deux arrêts débloquent une seconde chance en attaque.','كل واحد يعلن حركة ويلعب كارطة. إذا مختلفين راه هدف. للتعلّم العب في الجزائر ووهران بلا إعادة. في العادية، زوج تصدّيات يعطوك فرصة تعاود هجمة.'),
 options:()=>[button('start:8',txt('Découverte','تعلّم'),'go'),button('start:16',txt('Classique','عادي'))],
 init:v=>({i:0,n:+v,phase:'announce',goals:[0,0],stops:[0,0],used:[false,false]}),
 act(action,v){
  if(action==='retry'){s.used[s.att]=true;s.phase='announce';return}
  if(action==='next'){
   if(s.can&&s.att===1){this.act('retry');return}
   s.i++;s.phase='announce'
   if((s.i+Math.floor(s.i/4))%2){s.ann=random(3);s.actual=random(3);s.phase='block'}
   return
  }
  if(action==='announce'){s.ann=+v;s.def=random(2)?+v:random(3);s.phase='shoot';return}
  s.att=action==='shoot'?0:1
  if(s.att)s.def=+v;else s.actual=+v
  s.goal=s.actual!==s.def
  if(s.goal)s.goals[s.att]++;else s.stops[1-s.att]++
  s.can=s.n===16&&!s.goal&&!s.used[s.att]&&s.stops[s.att]>=2
  s.phase='review'
 },
 show(){
  if(s.i===s.n)return end(result(...s.goals),match(...s.goals),txt('Cette initiation accepte le nul. En cas d’égalité dans la boîte, continuez par paires d’attaques sans Virage.','في التدريب نقدرو نتعادلو. في اللعبة الكاملة زيدو هجمة لكل فريق بلا فيراج حتى يبان الفايز.'))
  const city=txt(['Alger','Oran','Constantine','Annaba'],['الجزائر','وهران','قسنطينة','عنابة'])[Math.floor(s.i/4)]
  let field=match(...s.goals)+(s.n===16?tag(txt('Tes arrêts','تصدّياتك')+' · '+s.stops[0]+'　'+(s.used[0]?txt('Relance utilisée','استعملت الإعادة'):s.stops[0]>=2?txt('Relance prête','الإعادة واجدة'):'')):'')
  let tip,commands
  if(s.phase==='review'){
   field+='<h2>'+(s.goal?txt('But !','هدف!'):txt('Arrêt !','تصدّي!'))+'</h2>'+row(tile('⚽',gesture(s.actual),txt('Attaque','الهجوم')),tile('🧤',gesture(s.def),txt('Défense','الدفاع')))
   tip=(s.att?txt('Le rival attaque. ','الخصم يهجم. '):txt('Tu attaques. ','نتا تهجم. '))+(s.goal?txt('Cartes différentes, un but pour l’attaque.','مختلفين، هدف للهجوم.'):txt('Même geste, la défense bloque.','نفس الحركة، الدفاع حبسها.'))
   if(s.can)tip+=s.att?txt(' Le rival utilise sa relance.',' الخصم يعاود الهجمة.'):txt(' Tu peux rejouer ce tir une fois.',' تقدر تعاود هذي الهجمة مرّة.')
   commands=s.can&&!s.att?[button('retry',txt('Utiliser le Virage','استعمل الفيراج'),'go'),button('next',txt('Garder ma relance','نخلّيها'))]:[next()]
  }else{
   const first=s.phase==='announce',block=s.phase==='block'
   field+='<h2>'+(first?txt('Annonce ton geste','قول حركتك'):(block?txt('Il annonce ','هو قال '):txt('Tu as annoncé ','قلت '))+gesture(s.ann))+'</h2>'
   tip=first?txt('Choisis ce que tu dis au gardien. Tu pourras le bluffer ensuite.','خيّر واش تقول للحارس. تقدر تبلّف من بعد.'):block?txt('Il peut mentir. Joue la même carte que lui pour arrêter son tir.','يقدر يبلّف. العب نفس الكارطة باش تحبس التسديدة.'):txt('Le gardien a fait son choix. Joue maintenant ta vraie carte.','الحارس خيّر. العب الكارطة الصحّ.')
   commands=[0,1,2].map(i=>button(s.phase+':'+i,pic('houma'+i)+gesture(i),'tile'))
  }
  view(city+' · '+level(s.i,s.n),field,tip,commands,s.i/s.n)
 }
}
const quiz=[
 ['Qui marque le seul but de la finale de la CAN 2019 ?','شكون ماركا الهدف الوحيد في فينال كان 2019؟',['Bounedjah','Mahrez','Feghouli'],0,'Dzair'],
 ['Quel pays a remporté la Coupe du monde 2022 ?','شكون ربح كأس العالم 2022؟',['France','Argentine','Brésil'],1,'Monde'],
 ['Quel mot évoquent « mailles », « cage » et « ballon au fond » ?','وش تربط بين الخيوط والمرمى والبالون كي يدخل؟',['Corner','Tribune','Filet'],2,'Défi'],
 ['Quelle couleur accompagne le blanc et le rouge sur le drapeau algérien ?','واش هو اللون مع البيض والحمر في علم الجزائر؟',['Bleu','Vert','Doré'],1,'Dzair'],
 ['À combien débute une équipe de football à onze au complet ?','بشحال من لاعب يبدا فريق كامل في بالون 11؟',['11','10','9'],0,'Monde'],
 ['Je siffle et je sors des cartons. Qui suis-je ?','نصفّر ونخرج الكوارط. شكون أنا؟',['Gardien','Capitaine','Arbitre'],2,'Défi']
]
const answersDZ=[['بونجاح','محرز','فيغولي'],['فرنسا','الأرجنتين','البرازيل'],['ركنية','المدرّج','الشبكة'],['أزرق','أخضر','ذهبي'],['11','10','9'],['الحارس','الكابتن','الحكم']]
const original={
 format:()=>txt('Solo · 2 attaques de 3 cartes','وحدك · هجمتين بـ3 كوارط'),
 prompt:()=>txt('Marque au moins 4 buts en 6 cartes. Chaque attaque enchaîne Dzair, Monde et Défi. Ici, une devinette remplace le mime en équipe. Annonce ton Double avant de voir la question.','ماركي 4 أهداف ولا كثر في 6 كوارط. دزاير، العالم وتحدّي. هنا لغز بلاصة التمثيل الجماعي. قول دوبل قبل السؤال.'),
 init:()=>({i:0,total:0,used:false,phase:'ready',indices:random(2)?[0,1,2,3,4,5]:[3,4,5,0,1,2]}),
 act(a,v){
  if(a==='next'){s.i++;s.phase=s.used?'ask':'ready';s.double=false}
  if(a==='draw'){s.double=v==='2';if(s.double)s.used=true;s.phase='ask'}
  if(a==='answer'){s.gain=+v===quiz[s.indices[s.i]][3]?(s.double?2:1):0;s.total+=s.gain;s.phase='review'}
 },
 show(){
  if(s.i===6)return end(s.total>=4?txt('Défi gagné !','ربحت التحدّي!'):txt('Match terminé','سالـا الماتش'),'<div class="num">⚽ '+s.total+' / 7</div>',txt('À table, chaque équipe joue quatre attaques. Le meilleur score gagne.','فالماتش الكامل كل فرقة تهجم 4 مرات. اللّي ماركا كثر يربح.'))
  const j=s.indices[s.i],[fr,dz,opts,correct,type]=quiz[j]
  let field=stat('⚽ '+s.total+'　·　'+txt('Objectif 4','الهدف 4'))+tag(type+' · '+txt('Attaque ','هجمة ')+(1+Math.floor(s.i/3)))
  if(s.phase==='ready')return view(level(s.i,6),field+'<h2>'+txt('Jouer le Double ?','تلعب الدوبل؟')+'</h2>',txt('Une seule fois, une bonne réponse vaut 2 buts. Une erreur dépense aussi le Double.','مرّة وحدة، الصح بزوج أهداف. حتى لو تغلط يروح الدوبل.'),[button('draw:1',txt('Tirer · 1 but','اسحب · هدف'),'go'),button('draw:2',txt('Double · 2 buts','دوبل · هدفين'))],s.i/6)
  field+=note(txt(fr,dz))
  const options=txt(opts,answersDZ[j]),done=s.phase==='review'
  view(level(s.i,6),field+(done?stat('+'+s.gain+' ⚽　'+options[correct]):''),done?(s.gain?txt('Bonne réponse !','صحّيت!'):txt('La bonne réponse est affichée au-dessus. Aucun but.','الجواب الصحيح راهو فوق. ما كاش هدف.')):txt('Choisis ta réponse. Cette carte vaut ','خيّر الجواب. الكارطة تسوى ')+(s.double?2:1)+' ⚽',done?[next()]:options.map((opt,i)=>button('answer:'+i,opt)),s.i/6)
 }
}
const tactics=i=>txt(['Pressing','Relance courte','Bloc bas'][i],['الضغط','الخروج القصير','البلوك الهابط'][i])
const player=(p,i)=>button('line:'+i,'<b>'+txt(p.nom,p.dz)+'</b><em>⚽ '+p.a+'　🛡 '+p.d+'</em>','tile'+(s.line.includes(i)?' selected':''))
const junior={nom:'Junior',dz:'شاب',a:2,d:2}
function totals(line){return ['a','d'].map(key=>line.reduce((n,p)=>n+p[key],0))}
const mercato={
 format:()=>txt('Solo · 2 clubs · 4 journées','وحدك · زوج نوادي · 4 جولات'),
 prompt:()=>txt('Achète un joueur aux enchères puis aligne deux titulaires. Choisis une tactique pour attaquer et défendre. Ici, pas de négociation ni de Coulisses. Victoire 3 points, nul 1, défaite 0.','زايد على لعّاب وخيّر زوج أساسيين وخطّة للهجوم والدفاع. بلا تفاوض وبلا كواليس. الربح بـ3، التعادل بنقطة والخسارة بصفر.'),
 init:()=>({i:0,cash:[12,12],points:[0,0],diff:0,clubs:[[junior,junior],[junior,junior]],pool:shuffle(athletes),phase:'auction',line:[],bot:random(2),bid:2+random(4)}),
 act(a,v){
  if(a==='bid'||a==='pass'){
   let n=a==='bid'?Number(q('#money').value):0
   if(a==='bid'&&(!Number.isInteger(n)||n<1||n>s.cash[0])){s.invalid=true;return}
   s.invalid=false
   const other=Math.min(s.cash[1],s.bid)
   s.paid=[0,0]
   for(let j=0;j<2;j++){
    const mine=+v===j?n:0,theirs=s.bot===j?other:0
    if(!mine&&!theirs)continue
    const win=mine>theirs||mine===theirs&&s.i%2===0?0:1
    s.paid[win]=Math.max(mine,theirs);s.cash[win]-=s.paid[win]
    s.clubs[win].push(s.pool[s.i*2+j])
   }
   s.phase='pick';s.opp=shuffle(s.clubs[1].slice(0,2).concat(s.clubs[1].slice(2))).sort((a,b)=>b.a+b.d-a.a-a.d).slice(0,2)
   s.tactic=random(3)
  }
  if(a==='line'){const i=+v;if(s.line.includes(i))s.line=s.line.filter(x=>x!==i);else if(s.line.length<2)s.line.push(i)}
  if(a==='tactics')s.phase='tactic'
  if(a==='move'){
   const [att,def]=totals(s.line.map(k=>s.clubs[0][k])),[oa,od]=totals(s.opp)
   const mine=(+v+1)%3===s.tactic?3:0,theirs=(s.tactic+1)%3===+v?3:0
   s.mod=[mine,theirs];s.powers=[att+mine,od+theirs,oa+theirs,def+mine];s.my=+v
   const [x,y,z,w]=s.powers
   s.score=[Number(x>y),Number(z>w)]
   const net=s.score[0]-s.score[1];s.diff+=net
   s.points[0]+=net>0?3:net===0?1:0;s.points[1]+=net<0?3:net===0?1:0
   s.phase='review'
  }
  if(a==='next'){s.i++;if(s.i<4)s.cash=s.cash.map(n=>n+3);s.phase='auction';s.line=[];s.bid=2+random(4);s.bot=random(2)}
 },
 show(){
  const cash=stat(txt('Crédits','الرصيد')+'　'+s.cash.join(' / '))
  if(s.i===4){
   const delta=s.points[0]-s.points[1]||s.diff||s.cash[0]-s.cash[1]
   return end(result(delta,0),match(...s.points)+cash+tag(txt('Ta différence de buts ','فرق الأهداف ')+s.diff),txt('Classement par points, puis différence de buts, puis crédits.','النقاط، من بعد فرق الأهداف، من بعد الرصيد.'))
  }
  const lab=level(s.i,4),p=s.i/4
  let field=tag(txt('Championnat · points','البطولة · النقاط'))+match(...s.points)+cash
  if(s.phase==='auction'){
   field+=tag(txt('Capitaine prioritaire en cas d’égalité · ','الأولوية للكابتن كي تتعادلو · ')+(s.i%2?txt('rival','الخصم'):txt('toi','نتا')))
   const candidates=s.pool.slice(s.i*2,s.i*2+2)
   return view(lab,field+'<h2>'+txt('Les enchères','المزاد')+'</h2>'+row(candidates.map((o,i)=>tile(i?'B':'A',txt(o.nom,o.dz),'⚽ '+o.a+'　🛡 '+o.d))),s.invalid?txt('Saisis une mise entière entre 1 et ','حطّ عدد صحيح من 1 حتى ')+s.cash[0]:txt('Chaque junior vaut 2 en attaque et 2 en défense. Règle la mise puis choisis un joueur. Seul le gagnant paie. +3 crédits dès la deuxième journée, à chaque début de journée.','كل شاب عندو 2 هجوم و2 دفاع. حطّ السومة واختار لعّاب. غير الرابح يخلّص. من الجولة الثانية تزيد 3 كل جولة.'),['<label>'+txt('Mise ','السومة ')+'<input id="money" type="number" min="1" max="'+s.cash[0]+'" value="'+Math.min(3,s.cash[0])+'"></label>',button('bid:0',txt('Miser A','زايد A'),'go'),button('bid:1',txt('Miser B','زايد B'),'go'),button('pass',txt('Passer','فوّت'),'mild')],p)
  }
  const [a,d]=totals(s.line.map(k=>s.clubs[0][k])),[oa,od]=totals(s.opp)
  if(s.phase==='pick')return view(lab,field+tag(txt('Achats · ','الشرا · ')+s.paid.map((v,i)=>v?txt(s.clubs[i].at(-1).nom,s.clubs[i].at(-1).dz)+' (−'+v+')':'—').join(' / '))+row(s.clubs[0].map(player))+stat(s.line.length+'/2　⚽ '+a+'　🛡 '+d),txt('Choisis deux joueurs. Touche à nouveau pour retirer un joueur.','خيّر زوج لعّابة. عاود اضغط باش تنحّي.'),[button('tactics',txt('Valider mes titulaires','ثبّت الأساسيين'),'go',s.line.length!==2)],p)
  if(s.phase==='tactic')return view(lab,field+stat(txt('Toi','نتا')+' ⚽ '+a+' 🛡 '+d+'　·　'+txt('Rival','الخصم')+' ⚽ '+oa+' 🛡 '+od),txt('Pressing bat Relance courte, qui bat Bloc bas, qui bat Pressing. Le gagnant ajoute 3 en attaque et en défense pour les deux tirs.','الضغط يغلب الخروج القصير، الخروج القصير يغلب البلوك الهابط، والبلوك الهابط يغلب الضغط. الرابح يزيد 3 في الهجوم والدفاع.'),[0,1,2].map(i=>button('move:'+i,tactics(i))),p)
  const [x,y,z,w]=s.powers
  view(lab,field+tag(tactics(s.my)+' +'+s.mod[0]+' / '+tactics(s.tactic)+' +'+s.mod[1])+'<div class="num" dir="ltr">'+s.score.join(' – ')+'</div>'+row(stat(txt('Ton tir','تسديدتك')+' ⚽ '+x+' / 🛡 '+y),stat(txt('Son tir','تسديدتو')+' ⚽ '+z+' / 🛡 '+w)),txt('Un but seulement si l’attaque dépasse la défense. Les points du championnat sont à jour.','لازم الهجوم يفوت الدفاع باش تماركي. حسبنا نقاط البطولة.'),[next()],p)
 }
}

const games={souk,benna,el3ers:mariage,wach,excuses,original,houma,mercato}
mount()
})()