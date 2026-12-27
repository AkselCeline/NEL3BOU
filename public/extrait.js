'use strict'
const weddingSet={
  "stages": [
    "Les invitations",
    "Les gâteaux",
    "La tessdira",
    "Le cortège",
    "La salle",
    "Le bouquet"
  ],
  "roles": [
    [
      "Yasmine",
      "العروسة",
      "La mariée",
      "Le jour de la tessdira ou du cortège, paie 2 de moins sur un choix C.",
      "فالتصديرة ولا الكورتيج، نقصي زوج من ثمن C.",
      "#006955"
    ],
    [
      "Samir",
      "العريس",
      "Le marié",
      "Si tu prends B ou C avec au moins un autre clan, récupère 2 pièces après paiement.",
      "كي تختار B ولا C مع جماعة أخرى، رجّع زوج قطع بعد ما تخلّص.",
      "#a0322b"
    ],
    [
      "Khalti Zohra",
      "خالتي زهرة",
      "La tante",
      "Si tu partages une lettre, gagne le point de choix unique quand même.",
      "كي تختاري كيف كيف مع جماعة أخرى، زيدي نقطة التفرّد.",
      "#aa265b"
    ],
    [
      "Ammi Rachid",
      "عمّي رشيد",
      "Le musicien",
      "Après un choix A, récupère 2 pièces de la réserve.",
      "كي تختار A، رجّع زوج قطع من الصندوق.",
      "#2650a0"
    ]
  ],
  "rounds": [
    {
      "id": "F01",
      "fr": "Khalti a invité trente personnes de plus. Où les installer ?",
      "dz": "خالتي زادت عرضت ثلاثين واحد. وين نقعّدوهم؟",
      "a": "Les voisins prêtent des chaises",
      "b": "On ouvre la cour",
      "c": "On loue le salon d’à côté",
      "ad": "كراسي الجيران",
      "bd": "نحلّو الحوش",
      "cd": "نكريو الصالون اللي حذاه",
      "cost": [
        0,
        1,
        3
      ]
    },
    {
      "id": "F09",
      "fr": "Le miel coule de la boîte de baklawa sur le siège du voisin.",
      "dz": "العسل تاع البقلاوة راه يسيل على كرسي الجار!",
      "a": "Grand nettoyage en famille",
      "b": "Un plateau pour le voisin",
      "c": "Nettoyage et boîte neuve",
      "ad": "ننقّيوه كامل",
      "bd": "صينية للجار",
      "cd": "غسيل وعلبة جديدة",
      "cost": [
        0,
        1,
        2
      ]
    },
    {
      "id": "F14",
      "fr": "Le henné est posé. Le téléphone de la mariée sonne sans arrêt.",
      "dz": "العروسة دارت الحنّة والتيليفون ما حبّش يسكت.",
      "a": "La sœur répond",
      "b": "Le cousin installe un support",
      "c": "Un coin vidéo pour les absents",
      "ad": "تردّ ختها",
      "bd": "ولد عمّها يركّب حامل",
      "cd": "ڤيديو للّي ما جاوش",
      "cost": [
        0,
        2,
        3
      ]
    },
    {
      "id": "F22",
      "fr": "À la sortie de la maison, deux troupes de zorna se présentent.",
      "dz": "قدّام الدار جاو زوج فرق تاع الزرنة في نفس الوقت!",
      "a": "On partage le temps prévu",
      "b": "Une troupe ouvre le cortège",
      "c": "Un duo géant à l’arrivée",
      "ad": "نقسمو الوقت",
      "bd": "فرقة تسبق الكورتيج",
      "cd": "يدخلو بزوج",
      "cost": [
        0,
        1,
        4
      ]
    },
    {
      "id": "F25",
      "fr": "Le DJ n’est pas là. La piste est pleine et khalti attend son raï.",
      "dz": "الديجي ما جاش، البيست عامرة وخالتي تستنّى فالراي!",
      "a": "Le cousin sort la derbouka",
      "b": "Une enceinte chez le voisin",
      "c": "Un DJ de secours",
      "ad": "ولد عمّي يجيب الدربوكة",
      "bd": "بافلة من عند الجار",
      "cd": "ديجي آخر",
      "cost": [
        0,
        1,
        3
      ]
    },
    {
      "id": "F33",
      "fr": "Un oncle demande une dernière photo de groupe. Le car va partir.",
      "dz": "عمّي حاب تصويرة جماعية لخرة والكار رايح يروح!",
      "a": "Selfie devant le car",
      "b": "Une courte pause du chauffeur",
      "c": "Un tirage souvenir pour tous",
      "ad": "سيلفي قدّام الكار",
      "bd": "الشيفور يستنّى شوية",
      "cd": "نسخة لكل واحد",
      "cost": [
        0,
        1,
        2
      ]
    }
  ],
  "deck": [
    {
      "id": "F01",
      "fr": "Khalti a invité trente personnes de plus. Où les installer ?",
      "dz": "خالتي زادت عرضت ثلاثين واحد. وين نقعّدوهم؟",
      "a": "Les voisins prêtent des chaises",
      "b": "On ouvre la cour",
      "c": "On loue le salon d’à côté",
      "ad": "كراسي الجيران",
      "bd": "نحلّو الحوش",
      "cd": "نكريو الصالون اللي حذاه",
      "cost": [
        0,
        1,
        3
      ]
    },
    {
      "id": "F02",
      "fr": "Ton oncle exige une table « juste pour les cousins ». Ils sont quarante.",
      "dz": "عمّي حاب طابلة لولاد العمّ برك. راهم ربعين!",
      "a": "On mélange les générations",
      "b": "Deux grandes tablées",
      "c": "Une tente dans la cour",
      "ad": "نخلطو الصغار والكبار",
      "bd": "زوج طوابل كبار",
      "cd": "خيمة فالحوش",
      "cost": [
        0,
        2,
        3
      ]
    },
    {
      "id": "F03",
      "fr": "Tout le quartier a reçu le vocal « marhba bikoum ». C’était un essai.",
      "dz": "الڤوكال تاع «مرحبا بيكم» راح للحومة كامل. كان غير تجربة!",
      "a": "On rappelle tout le monde",
      "b": "Un café pour le quartier",
      "c": "Un goûter sur la terrasse",
      "ad": "نعيّطولهم كامل",
      "bd": "قهوة للحومة",
      "cd": "ڨوطي فالسطح",
      "cost": [
        0,
        1,
        2
      ]
    },
    {
      "id": "F04",
      "fr": "Les invités d’Oran arrivent la veille. Tu n’as qu’une chambre libre.",
      "dz": "ضياف وهران وصلوا قبل بنهار وعندك بيت وحدة فارغة.",
      "a": "Matelas chez les cousins",
      "b": "Nuit chez les voisins avec repas",
      "c": "Un appart pour la famille",
      "ad": "مطاريح عند ولاد عمّي",
      "bd": "عشا ورقاد عند الجيران",
      "cd": "نكريو شقّة",
      "cost": [
        0,
        1,
        4
      ]
    },
    {
      "id": "F05",
      "fr": "La famille de Sétif et celle de Blida ont choisi la même table.",
      "dz": "عايلة سطيف وعايلة البليدة حابّين نفس الطابلة.",
      "a": "On tire au sort",
      "b": "On réunit les tables",
      "c": "Deux salons face à la scène",
      "ad": "نديرو القرعة",
      "bd": "نلصقو الطوابل",
      "cd": "زوج صالونات قدّام البيست",
      "cost": [
        0,
        2,
        4
      ]
    },
    {
      "id": "F06",
      "fr": "Le prénom du marié est mal écrit sur les invitations déjà distribuées.",
      "dz": "غلطوا فاسم العريس والعرضات راهي توزّعت!",
      "a": "Un vocal du marié",
      "b": "Un tampon fait maison",
      "c": "De nouvelles invitations",
      "ad": "ڤوكال من العريس",
      "bd": "طامبو فالدار",
      "cd": "عرضات جداد",
      "cost": [
        0,
        1,
        3
      ]
    },
    {
      "id": "F07",
      "fr": "Makrout de Constantine ou de Tlemcen ? Les tantes guettent le plateau des nsab.",
      "dz": "مقروط قسنطينة ولا تلمسان؟ الخالات يعسّو صينية النساب!",
      "a": "On goûte en famille",
      "b": "Un mélange en caissettes",
      "c": "Des coffrets avec rubans",
      "ad": "نذوقو كامل",
      "bd": "نخلطو فالكيسات",
      "cd": "علب بالروبان",
      "cost": [
        0,
        1,
        3
      ]
    },
    {
      "id": "F08",
      "fr": "La cousine a pris les fleurs en sucre des gâteaux pour décorer sa coiffure.",
      "dz": "بنت خالتي دارت ورد السكر تاع الحلوى في شعرها!",
      "a": "Des motifs à la fourchette",
      "b": "Des amandes grillées",
      "c": "La pâtissière refait les fleurs",
      "ad": "نزخرفو بالفرشيطة",
      "bd": "لوز محمّص",
      "cd": "الحلوانية تعاود الورد",
      "cost": [
        0,
        2,
        3
      ]
    },
    {
      "id": "F09",
      "fr": "Le miel coule de la boîte de baklawa sur le siège du voisin.",
      "dz": "العسل تاع البقلاوة راه يسيل على كرسي الجار!",
      "a": "Grand nettoyage en famille",
      "b": "Un plateau pour le voisin",
      "c": "Nettoyage et boîte neuve",
      "ad": "ننقّيوه كامل",
      "bd": "صينية للجار",
      "cd": "غسيل وعلبة جديدة",
      "cost": [
        0,
        1,
        2
      ]
    },
    {
      "id": "F10",
      "fr": "La voisine apporte du mchewek quand toutes les boîtes sont fermées.",
      "dz": "الجارة جابت المشوّك بعد ما سكّرنا قاع البواطات.",
      "a": "On l’offre avec le café",
      "b": "On rouvre les boîtes",
      "c": "Un joli sachet en supplément",
      "ad": "نقدّموه مع القهوة",
      "bd": "نحلّو العلب",
      "cd": "ساشي وحدو",
      "cost": [
        0,
        1,
        4
      ]
    },
    {
      "id": "F11",
      "fr": "Le gâteau à trois étages ne rentre pas dans le frigo.",
      "dz": "الڨاطو تاع ثلاث طوابق ما دخلش للفريجيدار.",
      "a": "On sépare les étages",
      "b": "On appelle le glacier du coin",
      "c": "On loue une vitrine froide",
      "ad": "نفرّقو الطوابق",
      "bd": "نعيّطو لمول لاكريم",
      "cd": "نكريو ڤيترينة باردة",
      "cost": [
        0,
        2,
        4
      ]
    },
    {
      "id": "F12",
      "fr": "Il manque deux douzaines de cornes de gazelle. Qui prend le relais ?",
      "dz": "خصّونا زوج دزينات تاع تشاراك. شكون يكمّل؟",
      "a": "Les tantes sortent les moules",
      "b": "On complète avec des dattes",
      "c": "Commande express chez la voisine",
      "ad": "الخالات يوجدو القوالب",
      "bd": "نزيدو التمر",
      "cd": "نوصّيو الجارة بالزربة",
      "cost": [
        0,
        1,
        3
      ]
    },
    {
      "id": "F13",
      "fr": "Le karakou est prêt. Le fil doré a accroché la housse.",
      "dz": "الكاراكو واجد وخيط المجبود تشبّك فالغلاف.",
      "a": "Les doigts de yemma",
      "b": "Une broche sur la retouche",
      "c": "La couturière vient sur place",
      "ad": "يمّا تسلكها",
      "bd": "بروش تخبّي الرتوش",
      "cd": "تجي الخيّاطة",
      "cost": [
        0,
        1,
        3
      ]
    },
    {
      "id": "F14",
      "fr": "Le henné est posé. Le téléphone de la mariée sonne sans arrêt.",
      "dz": "العروسة دارت الحنّة والتيليفون ما حبّش يسكت.",
      "a": "La sœur répond",
      "b": "Le cousin installe un support",
      "c": "Un coin vidéo pour les absents",
      "ad": "تردّ ختها",
      "bd": "ولد عمّها يركّب حامل",
      "cd": "ڤيديو للّي ما جاوش",
      "cost": [
        0,
        2,
        3
      ]
    },
    {
      "id": "F15",
      "fr": "La chedda est à Tlemcen. La voiture qui la ramène est encore au garage.",
      "dz": "الشدّة راهي في تلمسان والطوموبيل ما زالت عند الميكانيكي.",
      "a": "On inverse la tessdira",
      "b": "Le cousin fait un détour",
      "c": "On envoie un chauffeur",
      "ad": "نبدّلو ترتيب اللبسة",
      "bd": "ولد عمّي يعرّج عليها",
      "cd": "نبعثو شيفور",
      "cost": [
        0,
        1,
        2
      ]
    },
    {
      "id": "F16",
      "fr": "Le photographe a confondu les housses de la gandoura et du burnous.",
      "dz": "المصوّر خلط بين غلاف القندورة وغلاف البرنوس.",
      "a": "On ouvre tout ensemble",
      "b": "Des étiquettes en couleur",
      "c": "Une habilleuse gère la suite",
      "ad": "نحلّو كلش",
      "bd": "لاصقات بالألوان",
      "cd": "ماشطة تتكفّل",
      "cost": [
        0,
        1,
        4
      ]
    },
    {
      "id": "F17",
      "fr": "Les filles veulent toutes le même foulard pour accompagner la mariée.",
      "dz": "البنات ڨاع حابّين نفس المحرمة باش يرافقوا العروسة.",
      "a": "On assortit les couleurs",
      "b": "Des rubans pour tout le monde",
      "c": "On achète la série au marché",
      "ad": "نوحّدو الألوان",
      "bd": "روبان لكل وحدة",
      "cd": "نشريوهم من السوق",
      "cost": [
        0,
        2,
        4
      ]
    },
    {
      "id": "F18",
      "fr": "Le bracelet de la mariée a disparu juste avant la tessdira.",
      "dz": "السوار تاع العروسة غاب قبل التصديرة بدقيقة!",
      "a": "On fouille les coussins",
      "b": "La tante prête le sien",
      "c": "Le bijoutier livre une parure",
      "ad": "نقلّبو بين المخاد",
      "bd": "خالتي تسلّف سوارها",
      "cd": "الصايغي يجيب طاقم",
      "cost": [
        0,
        1,
        3
      ]
    },
    {
      "id": "F19",
      "fr": "Le cortège suit la mauvaise Clio blanche. On arrive à un autre 3ers !",
      "dz": "الكورتيج تبع كليو بيضا غالطة، وصلنا لعرس وحد آخر!",
      "a": "Rendez-vous à la salle",
      "b": "Le cousin guide au carrefour",
      "c": "Un minibus rassemble la troupe",
      "ad": "نتلاقاو فالقاعة",
      "bd": "ولد عمّي يدلّهم",
      "cd": "ميني بيس يلمّهم",
      "cost": [
        0,
        1,
        3
      ]
    },
    {
      "id": "F20",
      "fr": "Le ruban de la voiture des mariés s’est envolé avant le départ.",
      "dz": "الروبان تاع طوموبيل العرسان طار قبل ما نخرجو!",
      "a": "Un foulard de la famille",
      "b": "Quelques fleurs du marché",
      "c": "Le fleuriste revient tout refaire",
      "ad": "محرمة من الدار",
      "bd": "ورد من السوق",
      "cd": "مول الورد يعاود يزيّن",
      "cost": [
        0,
        2,
        3
      ]
    },
    {
      "id": "F21",
      "fr": "Le bus de la famille attend devant une autre salle du même nom.",
      "dz": "كار العايلة راه قدّام قاعة أخرى بنفس الاسم.",
      "a": "Une position sur le groupe",
      "b": "Le voisin part les guider",
      "c": "Une navette prend le relais",
      "ad": "نبعثو اللوكاليساسيون",
      "bd": "الجار يروح يدلّهم",
      "cd": "نبعثو كار آخر",
      "cost": [
        0,
        1,
        2
      ]
    },
    {
      "id": "F22",
      "fr": "À la sortie de la maison, deux troupes de zorna se présentent.",
      "dz": "قدّام الدار جاو زوج فرق تاع الزرنة في نفس الوقت!",
      "a": "On partage le temps prévu",
      "b": "Une troupe ouvre le cortège",
      "c": "Un duo géant à l’arrivée",
      "ad": "نقسمو الوقت",
      "bd": "فرقة تسبق الكورتيج",
      "cd": "يدخلو بزوج",
      "cost": [
        0,
        1,
        4
      ]
    },
    {
      "id": "F23",
      "fr": "Tout le monde veut monter avec les mariés pour la photo.",
      "dz": "ڨاع حابّين يركبوا مع العرسان على جال التصويرة.",
      "a": "Selfie devant la voiture",
      "b": "Une photo par famille",
      "c": "Un décor de voiture au salon",
      "ad": "سيلفي قدّام الطوموبيل",
      "bd": "تصويرة لكل عايلة",
      "cd": "ديكور طوموبيل فالصالون",
      "cost": [
        0,
        2,
        4
      ]
    },
    {
      "id": "F24",
      "fr": "La Mercedes du cortège cale devant le café. Les dominos sont déjà dehors.",
      "dz": "المرسيدس حبست قدّام القهوة، والجماعة خرجو الدومينو!",
      "a": "On décore la 4L de tonton",
      "b": "On appelle le cousin mécano",
      "c": "On loue une autre voiture",
      "ad": "نزيّنو الكاترال تاع عمّي",
      "bd": "نعيّطو لولد عمّي الميكانيكي",
      "cd": "نكريو طوموبيل أخرى",
      "cost": [
        0,
        1,
        3
      ]
    },
    {
      "id": "F25",
      "fr": "Le DJ n’est pas là. La piste est pleine et khalti attend son raï.",
      "dz": "الديجي ما جاش، البيست عامرة وخالتي تستنّى فالراي!",
      "a": "Le cousin sort la derbouka",
      "b": "Une enceinte chez le voisin",
      "c": "Un DJ de secours",
      "ad": "ولد عمّي يجيب الدربوكة",
      "bd": "بافلة من عند الجار",
      "cd": "ديجي آخر",
      "cost": [
        0,
        1,
        3
      ]
    },
    {
      "id": "F26",
      "fr": "La chorba est servie. Le pain est encore à la boulangerie.",
      "dz": "حطّينا الشربة والخبز ما زال فالكوشة!",
      "a": "On partage la kesra maison",
      "b": "Le voisin va chercher le pain",
      "c": "Des petits pains tout chauds",
      "ad": "نقسمو الكسرة",
      "bd": "الجار يجيب الخبز",
      "cd": "خبزات صغار سخونين",
      "cost": [
        0,
        2,
        3
      ]
    },
    {
      "id": "F27",
      "fr": "Le traiteur apporte du couscous. Une table attend de la rechta.",
      "dz": "الطيّاب جاب الكسكس وطابلة تستنّى فالرشتة!",
      "a": "On explique le menu",
      "b": "Les tantes sortent la marmite",
      "c": "Un deuxième plat pour la salle",
      "ad": "نفسّرو واش طيّبنا",
      "bd": "الخالات يوجدو القدرة",
      "cd": "طبق ثاني للناس كامل",
      "cost": [
        0,
        1,
        2
      ]
    },
    {
      "id": "F28",
      "fr": "Les youyous ont commencé pendant le discours du grand-père.",
      "dz": "الزغاريد بداو وجدّي ما زال يهدر فالميكرو!",
      "a": "On fait une pause en riant",
      "b": "On rapproche le micro",
      "c": "Un écran pour son message",
      "ad": "نحبسو ونضحكو",
      "bd": "نقرّبولو الميكرو",
      "cd": "شاشة لكلمتو",
      "cost": [
        0,
        1,
        4
      ]
    },
    {
      "id": "F29",
      "fr": "Le serveur cherche les numéros de table. Les enfants en ont fait un jeu.",
      "dz": "السرباي يحوّس على نيمروات الطوابل، الدراري راهُم يلعبوا بيهم!",
      "a": "Les enfants font les guides",
      "b": "Des noms de villes en papier",
      "c": "Un panneau fleuri à l’accueil",
      "ad": "الدراري يدلّو الضياف",
      "bd": "أسامي مدن فالورق",
      "cd": "بانّو بالورد",
      "cost": [
        0,
        2,
        4
      ]
    },
    {
      "id": "F30",
      "fr": "Deux familles lancent chacune une danse à un bout de la salle.",
      "dz": "كل عايلة بدات الشطيح في جهة من القاعة!",
      "a": "On relie les deux rondes",
      "b": "Le batteur va au milieu",
      "c": "Un final avec les deux troupes",
      "ad": "نلمّو الدورتين",
      "bd": "الطبّال فالوسط",
      "cd": "الفرقتين يختمو مع بعض",
      "cost": [
        0,
        1,
        3
      ]
    },
    {
      "id": "F31",
      "fr": "Le photographe ouvre sa housse. Il a oublié son appareil.",
      "dz": "المصوّر حلّ الساك. نسى لاباراي فالدار!",
      "a": "Les cousins prennent les photos",
      "b": "On lui fait livrer son appareil",
      "c": "Un second photographe arrive",
      "ad": "ولاد عمّي يصوّرو",
      "bd": "يجيبولُه لاباراي",
      "cd": "مصوّر ثاني",
      "cost": [
        0,
        1,
        3
      ]
    },
    {
      "id": "F32",
      "fr": "La mariée lance le bouquet. Il atterrit sur le lustre.",
      "dz": "العروسة رمات البوكي، تعلّق فالثريّا!",
      "a": "On pose dessous pour la photo",
      "b": "Les demoiselles en refont un",
      "c": "Le fleuriste livre un bouquet",
      "ad": "نتصوّرو تحتو",
      "bd": "صحاباتها يديرو واحد",
      "cd": "مول الورد يجيب بوكي",
      "cost": [
        0,
        2,
        3
      ]
    },
    {
      "id": "F33",
      "fr": "Un oncle demande une dernière photo de groupe. Le car va partir.",
      "dz": "عمّي حاب تصويرة جماعية لخرة والكار رايح يروح!",
      "a": "Selfie devant le car",
      "b": "Une courte pause du chauffeur",
      "c": "Un tirage souvenir pour tous",
      "ad": "سيلفي قدّام الكار",
      "bd": "الشيفور يستنّى شوية",
      "cd": "نسخة لكل واحد",
      "cost": [
        0,
        1,
        2
      ]
    },
    {
      "id": "F34",
      "fr": "Deux invités repartent avec les mauvais plateaux de gâteaux.",
      "dz": "زوج ضياف بدّلوا صواني الحلوى بالغلط كي راحو!",
      "a": "Échange au café demain",
      "b": "Le cousin fait la tournée",
      "c": "Un coffret en plus pour chacun",
      "ad": "نبدّلوهم غدوة مع القهوة",
      "bd": "ولد عمّي يدور عليهم",
      "cd": "علبة زيادة لكل واحد",
      "cost": [
        0,
        1,
        4
      ]
    },
    {
      "id": "F35",
      "fr": "La salle ferme. Personne n’a vu qui a pris le couvercle du couscoussier.",
      "dz": "القاعة راهي تسكّر. شكون دا غطا الكسكاس؟",
      "a": "Un appel sur le groupe",
      "b": "On en emprunte un pour demain",
      "c": "Un nouveau pour la cuisinière",
      "ad": "نسقسيو فالڨروب",
      "bd": "نتسلّفو غطا",
      "cd": "نشريو واحد جديد",
      "cost": [
        0,
        2,
        4
      ]
    },
    {
      "id": "F36",
      "fr": "La sono est rangée et les tantes redemandent une dernière danse.",
      "dz": "لمّينا الصونو والخالات زادو طلبوا شطحة لخرة!",
      "a": "Les mains donnent le rythme",
      "b": "La derbouka revient",
      "c": "On prolonge la salle et le DJ",
      "ad": "نصفّقو بيدينا",
      "bd": "نرجّعو الدربوكة",
      "cd": "نزيدو ساعة مع الديجي",
      "cost": [
        0,
        1,
        3
      ]
    }
  ]
}
