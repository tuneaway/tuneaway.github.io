/* Islande, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Rímur, Tvísöngur, Langspil, Snorri Sturluson, Jón Leifs, Base aérienne de Keflavík, Surtsey, Eldfell, Bubbi Morthens, The Sugarcubes, Björk, Sigur Rós, Iceland Airwaves, Ólafur Arnalds, Jóhann Jóhannsson, Hildur Guðnadóttir, Hatari, Laufey. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  sagas: {
    when: "874-1943", place: "Fermes d'Islande", title: "La longue veillée",
    here: "Une ferme de tourbe, décembre 1780. Le soleil s'est couché à quinze heures. Toute la maisonnée est sur les lits, à carder la laine. Un homme de passage s'éclaircit la voix. Il commence une histoire de Vikings. Elle durera jusqu'à dimanche.",
    story: [
      {h: "Des mots plutôt que des notes"},
      {p: "Les Norvégiens s'installent vers 874, avec leurs esclaves et leurs moutons. Ils n'emportent presque pas d'instruments, mais une manie : écrire. Au XIIIe siècle, sur des peaux de veau, ils notent les dieux, les meurtres et les procès.", pic: "codex"},
      {who: "Snorri Sturluson", role: "Poète, riche et assassiné", pic: "snorri", p: "C'est par ce chef de clan que l'on connaît Odin et Thor. Il explique aussi comment fabriquer un vers, avec des règles si dures que l'on dirait un code. En 1241, soixante-dix hommes viennent le tuer dans sa cave. Ses livres, eux, sont bien cachés."},
      {h: "Rímur"},
      {p: "Pendant six siècles, l'Islande chante des rímur : de longs poèmes sur quelques notes, sans accompagnement. Les bons chanteurs vont de ferme en ferme, payés en repas. Il existe des centaines de rythmes différents."},
      {p: "Dans ces maisons de terre et d'herbe, il n'y a guère de quoi danser. L'Église, d'ailleurs, n'aime pas la danse.", pic: "ferme"},
      {p: "Le seul instrument courant, le langspil, est une boîte longue avec une ou deux cordes. On le joue à l'archet, sur une table.", pic: "langspil"},
      {h: "L'homme qui écrivait des volcans"},
      {p: "Dans les années 1920, Jón Leifs parcourt l'île avec une machine à cylindres et enregistre les vieux chanteurs. Il étudie en Allemagne et rêve d'une musique qui sonne comme son pays. Il y arrivera : pour décrire l'éruption du volcan Hekla, il demandera des enclumes, des chaînes, des pierres et des canons. Les musiciens se mettront du coton dans les oreilles.", pic: "leifs"},
      {note: "Tvísöngur", p: "Le chant à deux voix. Elles avancent ensemble, toujours à la même distance, puis se croisent. Pour une oreille moderne, c'est vide et un peu effrayant. Garde ce son en tête."}
    ],
    keep: ["Sans instruments, l'Islande a fait de la voix et des mots toute sa musique.", "En 1940, des bateaux gris entrent dans le port. Ils ont des disques à bord."]
  },
  base: {
    when: "1944-1979", place: "Keflavík, Reykjavík", title: "La radio des soldats",
    here: "Keflavík, 1957. Un village de pêcheurs, du vent, du poisson qui sèche. De l'autre côté du grillage, une base américaine. Dans une cuisine, un garçon tourne lentement le bouton du poste. Entre deux grésillements, quelqu'un hurle : a-wop-bop-a-loo-bop.",
    story: [
      {h: "Le grillage"},
      {p: "Pendant la guerre, les Anglais puis les Américains débarquent par dizaines de milliers dans un pays de 120 000 habitants. Il y a presque un soldat pour chaque homme islandais. Ils apportent du chocolat, des routes et du jazz.", pic: "camp"},
      {p: "Le 17 juin 1944, sous une pluie battante, l'Islande devient indépendante. En 1951, les Américains s'installent pour de bon à Keflavík.", pic: "avions"},
      {p: "En 1949, l'entrée dans l'OTAN provoque une émeute à Reykjavík. Tout le monde n'aime pas la base. Mais tous les adolescents écoutent sa radio.", pic: "police"},
      {who: "Hljómar", role: "Les Beatles de la morue", pic: "surtsey", p: "Ils viennent de Keflavík, évidemment, et jouent dès 1963. L'année même où, au sud, une île sort de la mer dans un panache de cendres. Sous le nom de Thor's Hammer, ils enregistrent à Londres un disque anglais, Umbarumbamba. Presque personne ne l'achète. Il vaut aujourd'hui une fortune."},
      {h: "Le jeudi, on parle"},
      {p: "La télévision nationale commence en 1966. Elle s'arrête le jeudi, pour que les gens se voient, et tout le mois de juillet, pour qu'ils prennent l'air. Cela durera jusqu'aux années 1980. La bière forte, elle, reste interdite jusqu'en 1989."},
      {p: "En janvier 1973, la terre s'ouvre en pleine nuit à Heimaey. Cinq mille personnes s'enfuient en bateau de pêche. Avec de l'eau de mer, on arrive à arrêter la lave juste avant le port.", pic: "heimaey"},
      {p: "Le chanteur Megas choque avec des paroles où les héros des sagas boivent et se droguent. Et en 1977, une fillette de 11 ans sort un album de reprises. Elle y joue aussi de la flûte, et sa mère a dessiné la pochette. Björk Guðmundsdóttir."},
      {note: "Le nom du père", p: "Les Islandais n'ont pas de nom de famille. Björk est la fille de Guðmundur, son frère serait le fils de Guðmundur. Dans l'annuaire, on classe tout le monde par prénom, même le président."}
    ],
    keep: ["La base américaine met le rock dans les postes, et l'île s'électrifie.", "La fillette de 11 ans rase ses sourcils. Un ouvrier du poisson attrape une guitare."]
  },
  punk: {
    when: "1980-1992", place: "Reykjavík", title: "Du mauvais goût",
    here: "Reykjavík, 1982. Une caméra filme un concert dans une salle de lycée. Un groupe de punks fait craquer des amplis trop petits. Au micro, une fille en robe de poupée, avec des ronds rouges sur les joues, saute sur place comme un ressort.",
    story: [
      {h: "Les usines"},
      {who: "Bubbi Morthens", role: "Le blues de l'ours polaire", pic: "bubbi", p: "Il a quitté l'école, suivi les bateaux et travaillé dans les conserveries de tout le pays. En 1980, son premier album raconte le froid, les mains gelées et les patrons. Les poètes sont choqués, les ouvriers achètent. Il reste l'un des chanteurs les plus vendus de l'histoire du pays."},
      {p: "Cette même année, l'Islande élit Vigdís Finnbogadóttir. C'est la première femme au monde élue présidente au suffrage universel. Elle dirigeait un théâtre.", pic: "vigdis"},
      {h: "Sorcellerie"},
      {p: "Björk, toujours mineure, enchaîne les groupes. L'un d'eux s'appelle KUKL, sorcellerie en vieil islandais. Les anarchistes anglais de Crass publient leurs disques.", pic: "crass"},
      {h: "Le 8 juin 1986"},
      {p: "Les survivants de ces groupes décident de fonder un faux groupe de pop, pour rire. La date de naissance officielle est le jour où Björk accouche de son fils. Ils ouvrent aussi un label, Smekkleysa, le mauvais goût, avec librairie et poésie.", pic: "sugarcubes"},
      {p: "En octobre, Reagan et Gorbatchev se rencontrent dans une maison blanche de Reykjavík. Le label imprime une carte postale souvenir. Elle se vend si bien qu'elle finance le premier disque.", pic: "sommet"},
      {p: "Birthday, en 1987, bouleverse la presse anglaise. Personne n'a jamais entendu une voix pareille : un murmure, un cri, un hoquet. The Sugarcubes tournent dans le monde entier et n'en reviennent pas. Leur plaisanterie a trop bien marché. Ils arrêtent en 1992. Leur chanteuse, elle, ne fait que commencer.", pic: "tokyo"},
      {note: "Pas de public, pas de peur", p: "Dans une ville de cent mille habitants, on ne peut pas vivre de son groupe. Alors on ne cherche pas à plaire. Beaucoup d'Islandais voient là le secret de leur musique."}
    ],
    keep: ["Des punks poètes fondent un faux groupe de pop et deviennent célèbres par erreur.", "La chanteuse prend un bateau pour Londres avec des chansons dans les poches."]
  },
  bjork: {
    when: "1993-2001", place: "Londres, Reykjavík", title: "Paysages d'urgence",
    here: "Reykjavík, octobre 1999. Un hangar d'avions, au bord de la piste. Il fait froid, on garde son manteau. Sur scène, un garçon très mince frotte sa guitare avec un archet de violoncelle. Autour, des gens de maisons de disques. Certains pleurent. C'est mauvais pour leur métier.",
    story: [
      {h: "Debut"},
      {who: "Björk", role: "Un volcan en baskets", pic: "bjork", p: "En 1993, à 27 ans, elle s'installe à Londres et appelle son disque Debut, comme si rien n'avait existé avant. De la house, des cordes indiennes, une harpe. Sa maison de disques espérait vendre quarante mille exemplaires. Ce sera des millions. Avec Michel Gondry et Chris Cunningham, elle fait de chaque clip un petit monde : une forêt, un camion, deux robots qui s'embrassent."},
      {p: "On ne sait dans quel rayon la ranger. Elle en crée un.", pic: "debut"},
      {p: "En 1997, Homogenic mélange un octuor à cordes et des rythmes comme des éruptions. Elle voulait que l'on entende l'Islande : les violons pour la vieille mélancolie, les machines pour la terre qui bouge. En 2000, elle reçoit à Cannes le prix d'interprétation et jure de ne plus jamais faire de cinéma."},
      {h: "Sigur Rós"},
      {p: "Le groupe porte le prénom de la petite sœur du chanteur, née la même semaine. Jónsi est aveugle d'un œil et chante comme un chœur d'enfants. Souvent, il invente les mots : le vonlenska, un charabia d'espoir, dit-il. Le public y met ce qu'il veut.", pic: "goggi"},
      {p: "En 1999, ils sortent Ágætis byrjun, un bon début. Ils collent eux-mêmes les pochettes, et la colle abîme une partie des disques. Tout le reste est parfait."},
      {h: "Le hangar"},
      {p: "GusGus, collectif de cinéastes et d'acteurs, fait danser les gens intelligents.", pic: "gusgus"},
      {p: "En octobre 1999, une compagnie aérienne organise un soir de concerts dans un hangar. Iceland Airwaves devient un festival annuel : pendant une semaine, on joue aussi dans les librairies, les piscines et les salons de coiffure."},
      {note: "La vieille quinte", p: "Écoute les voix de Sigur Rós ou les violons de Björk. Deux lignes qui avancent côte à côte, à distance fixe. C'est le vieux chant à deux, celui des fermes de tourbe."}
    ],
    keep: ["Björk et Sigur Rós font de l'Islande un son que le monde entier reconnaît.", "Une foule de timides à bonnets de laine sort des chambres. Les banques achètent la planète."]
  },
  brume: {
    when: "2002-2010", place: "Tout autour de l'île", title: "À la maison",
    here: "Djúpavík, été 2006. Un fjord au bout d'une piste, une conserverie de harengs abandonnée depuis cinquante ans. Un groupe célèbre dans le monde entier installe ses câbles sans prévenir personne. Les gens des fermes arrivent avec des enfants et des thermos.",
    story: [
      {h: "Heima"},
      {who: "Sigur Rós", role: "Un tour gratuit de l'île", pic: "sigur", p: "Pour rentrer d'une tournée mondiale, ils jouent dans des salles des fêtes, des champs et une grotte, sans vendre de billets. Le film s'appelle Heima, à la maison. On y voit des grands-pères écouter, bras croisés, une musique où il ne se passe presque rien. Puis on les voit s'essuyer un œil."},
      {p: "La conserverie de Djúpavík existe toujours. On y expose de l'art.", pic: "usine"},
      {h: "Les timides"},
      {p: "múm joue avec des mélodicas et des jouets, et chante à voix si basse que l'on se penche.", pic: "mum"},
      {p: "Emilíana Torrini, de père italien, prend le métro de Londres et note des chansons. En 2009, Jungle Drum est numéro un en Allemagne. Elle a aussi écrit pour Kylie Minogue.", pic: "emiliana"},
      {h: "Les pianos"},
      {p: "Ólafur Arnalds était batteur de hardcore. Un jour, un groupe de métal lui demande une introduction au piano. Il ne revient jamais à la batterie. En 2009, il compose une chanson par jour pendant une semaine et les donne sur Internet.", pic: "olafur"},
      {p: "Jóhann Jóhannsson retrouve des bandes de son père, qui faisait chanter un ordinateur IBM dans les années 1960. Il compose un requiem pour la machine.", pic: "johann"},
      {h: "Le krach et le volcan"},
      {p: "En octobre 2008, les trois grandes banques du pays s'effondrent en une semaine. Björk venait de donner un grand concert gratuit pour protéger les rivières. On tape sur des casseroles devant le Parlement, et le gouvernement tombe. En avril 2010, un volcan au nom imprononçable bloque les avions de toute l'Europe. Le monde entier apprend à dire Islande.", pic: "bjork2"},
      {note: "Le pêcheur qui chantait", p: "Steindór Andersen, marin, a sauvé les vieux rímur en les chantant sur scène avec Sigur Rós. Les poèmes de la veillée ont fini sur les scènes du monde entier."}
    ],
    keep: ["La musique islandaise prend son temps et fait du silence un instrument.", "Après la crise, une fanfare de copains remporte un concours et part pour l'Amérique."]
  },
  aujourdhui: {
    when: "Depuis 2011", place: "Reykjavík, Hollywood, Tel-Aviv", title: "Des cordes pour le Joker",
    here: "Nous y sommes. Berlin, un appartement, 2018. Une violoncelliste lit un scénario et improvise dans la foulée, seule. Elle envoie l'enregistrement. Sur un tournage à New York, on le passe à un acteur dans des toilettes publiques. Il se met à danser, très lentement. La scène n'était pas prévue.",
    story: [
      {h: "Dans les stades"},
      {p: "Of Monsters and Men gagne en 2010 un petit concours local. Un an plus tard, Little Talks et ses hé criés en chœur font le tour des radios américaines.", pic: "monsters"},
      {p: "Ásgeir vend son premier album à environ un Islandais sur dix. Les paroles sont de son père, poète de plus de 70 ans.", pic: "asgeir"},
      {h: "Hollywood"},
      {who: "Hildur Guðnadóttir", role: "Le violoncelle qui respire", pic: "hildur", p: "C'est elle, la violoncelliste. Elle a joué dans des groupes de Reykjavík et chanté dans une vraie centrale nucléaire pour la série Chernobyl. En février 2020, Joker lui vaut l'Oscar, le premier donné à une compositrice depuis plus de vingt ans. À la tribune, elle dit aux filles qui entendent de la musique en elles de parler plus fort."},
      {p: "Son ami Jóhann Jóhannsson, qui l'avait emmenée vers le cinéma, était mort deux ans plus tôt, à 48 ans."},
      {h: "Cuir et pull vert"},
      {p: "En 2019, Hatari, du latex et des pointes, chante à l'Eurovision, à Tel-Aviv, que la haine vaincra. Au moment des votes, le groupe déroule des écharpes palestiniennes. La télévision islandaise paie l'amende.", pic: "hatari"},
      {p: "Daði Freyr, un géant en pull vert pixelisé, allait gagner en 2020. L'Eurovision est annulée. Toute l'Europe danse sa chorégraphie dans son salon.", pic: "dadi"},
      {h: "L'île aujourd'hui"},
      {p: "Laufey, violoncelliste de mère chinoise, remet le jazz de 1950 dans les téléphones des adolescents. Deux Grammy.", pic: "laufey"},
      {p: "Víkingur Ólafsson joue Bach comme si l'encre n'était pas sèche.", pic: "vikingur"},
      {p: "Sólstafir chante du métal en islandais, avec des allures de western sous la neige.", pic: "solstafir"},
      {p: "Et Björk, en 2022, reprend ses chansons avec seulement un orchestre et un costume de coquillage. Elle vit de nouveau à Reykjavík. On la croise à la piscine.", pic: "orkestral"},
      {note: "Un livre à Noël", p: "En Islande, on s'offre des livres le soir du 24 et l'on se couche tôt pour les lire. La longue veillée n'a jamais vraiment fini."}
    ],
    keep: ["Une île sans violon a appris au cinéma comment sonnent la peur et la beauté.", "Il fait nuit, il y a du vent, quelqu'un raconte. Le reste est de l'électricité."]
  }
};
