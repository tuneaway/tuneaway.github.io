/* Flamenco, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Flamenco, Café cantante, Silverio Franconetti, Antonio Chacón, Concurso de Cante Jondo, Manuel de Falla, Federico García Lorca, Carmen Amaya, Sabicas, Antonio Mairena, Camarón de la Isla, Paco de Lucía, Enrique Morente, Rosalía. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  origines: {
    when: "1842-1909", place: "Séville, Jerez, Cadix", title: "Le café chantant",
    here: "Séville, vers 1885. Une salle pleine de fumée et de verres. Sur une petite estrade, des femmes en châle sont assises en demi-cercle. Un homme tient sa guitare presque debout. Quelqu'un crie : olé. Le silence tombe d'un coup.", open: "cafe",
    story: [
      {h: "Avant la scène"},
      {p: "Les Gitans sont arrivés en Espagne au XVe siècle, après un très long voyage commencé en Inde. On les a chassés, enfermés, interdits de parler leur langue. En 1749, un roi en fait arrêter des milliers en une nuit. Dans les forges de Triana et de Jerez, ils mêlent leurs chants à ceux des Andalous, aux airs arabes et juifs restés dans les murs, aux rythmes revenus d'Amérique avec les bateaux. Le mot flamenco, lui, reste un mystère. On a proposé dix explications, et aucune n'a encore gagné."},
      {p: "Le premier chanteur dont on garde une trace s'appelle El Planeta. Un écrivain le décrit dans une fête de Triana, vers 1840, au milieu de guitares, de rires et de robes à volants."},
      {p: "Longtemps, cela reste dans les cours et les noces. On n'invite pas les voisins. À Grenade, des familles vivent dans des grottes blanchies à la chaux. Des voyageurs y viennent chercher l'Espagne de leurs rêves, et paient pour voir danser.", pic: "grenade"},
      {h: "Les premiers patrons"},
      {who: "Silverio Franconetti", role: "Le fils d'Italien", pic: "silverio", p: "Son père est romain. Lui, enfant, traîne près des forges et apprend les chants gitans. Il part en Amérique du Sud, y devient soldat et picador, puis revient chanter. À Séville, il ouvre un café cantante, un café chantant. On paie, on boit, on écoute. Les puristes crient à la trahison. Les artistes, eux, touchent enfin un salaire."},
      {p: "En vingt ans, on ouvre ces cafés dans toute l'Espagne. La guitare devient un métier, la danse devient virtuose, et les styles reçoivent des noms : soleá, siguiriya, bulería. La soleá est grave comme un adieu. La siguiriya regarde la mort en face. La bulería se moque de tout le monde, à commencer par celui qui la chante."},
      {p: "Juan Breva chante devant le roi. Paco de Lucena joue d'une seule main pour épater la galerie.", pic: "breva"},
      {h: "Don Antonio"},
      {p: "À Jerez, le jeune Antonio Chacón, fils de cordonnier, n'est pas gitan et a une voix très haute. On lui donnera du Don, comme à un monsieur. C'est une première. On dit qu'il a une voix à faire pleurer les propriétaires.", pic: "chacon"},
      {p: "Les paroles tiennent en trois ou quatre vers. Elles parlent de la mère, de la prison, du pain et de l'amour. On n'explique rien. On dit une seule chose, et on la tient jusqu'à ce qu'elle fasse mal."},
      {note: "Le compás", p: "Le cœur du flamenco est un cycle de douze temps, avec des accents irréguliers. On l'apprend en frappant dans ses mains depuis l'enfance. Si tu te trompes, tout le monde te regarde."}
    ],
    keep: ["Né dans des familles pauvres et rejetées, le flamenco devient un métier grâce aux cafés chantants.", "À force de plaire, il s'adoucit. Un poète et un compositeur s'inquiètent."],
    next: "Le flamenco a maintenant des tarifs, des affiches et des vedettes. Certains applaudissent, d'autres ont peur que l'on perde le plus précieux. À Grenade, un jeune poète et un musicien très nerveux décident de lancer un appel aux inconnus."
  },
  grenade: {
    when: "1910-1935", place: "Grenade, Paris", title: "Une nuit à l'Alhambra",
    here: "Grenade, 13 juin 1922. Quatre mille personnes s'assoient dans la cour des Citernes, entre les murs rouges de l'Alhambra. Les femmes ont mis leurs plus vieilles robes à fleurs. Un vieil homme s'avance, courbé. On dit qu'il a marché plus de cent kilomètres pour venir.", open: "alhambra",
    story: [
      {h: "Deux amis inquiets"},
      {who: "Federico García Lorca", role: "Il a 24 ans et cherche le duende", pic: "lorca", p: "Avec le compositeur Manuel de Falla, il organise un concours réservé aux amateurs. Ils craignent que le vieux chant profond, le cante jondo, ne meure dans les théâtres. Falla veut le sauver comme on sauve une langue. Lorca, lui, cherche ce qu'il appelle le duende : un frisson noir, qui ne vient pas quand on l'appelle et qui fait que l'on déchire sa chemise. Leur appel promet un prix à ceux qui n'ont jamais chanté pour de l'argent."},
      {p: "Le père de L'Amour sorcier est un homme minuscule et très pieux, terrifié par les microbes. Il connaît Paris, Debussy et Ravel, et il pense pourtant que le plus moderne se trouve chez un vieux berger.", pic: "falla"},
      {p: "Le deuxième soir, il pleut. Personne ne part. On met les chaises sur les têtes. Un vieil homme."},
      {h: "Les vainqueurs"},
      {p: "Le vieil homme s'appelle Diego Bermúdez, dit El Tenazas. Un coup de couteau lui a abîmé un poumon. Il gagne. L'autre prix va à un garçon de 12 ans, Manolo Ortega, que l'on appellera Manolo Caracol. Souviens-toi de lui. Il a appris ses chants d'un maître mort depuis longtemps, et personne ne les connaissait plus."},
      {h: "Des reines"},
      {p: "Pastora Imperio danse avec les bras, que l'on dit les plus beaux d'Espagne. C'est pour elle que Falla a écrit L'Amour sorcier.", pic: "imperio"},
      {p: "Le guitariste Ramón Montoya, venu d'une famille de marchands de mules, invente des passages si beaux que l'on commence à écouter la guitare pour elle-même."},
      {p: "La Argentina porte les castagnettes jusqu'à New York et Tokyo. Elle danse seule, dans des robes de peintre, et montre que l'on peut faire de cet art un spectacle entier.", pic: "argentina"},
      {p: "Pastora Pavón, La Niña de los Peines, enregistre plus de deux cents faces. Lorca raconte qu'un soir, à Cadix, elle chantait trop bien et que la salle restait froide. Elle a bu un grand verre d'alcool, s'est levée et a chanté sans voix, sans souffle, la gorge brûlée. Là, le duende est venu.", pic: "peines"},
      {p: "Dans les années 1920, l'opéra paie moins d'impôts que les autres spectacles. Un organisateur malin baptise donc ses tournées opéra flamenca, et remplit des arènes entières. On y préfère les airs légers, revenus de Cuba et d'Argentine. Pepe Marchena y chante debout, en beau costume, devant des milliers de personnes. Les puristes en sont malades."},
      {note: "Trop beau pour être vrai ?", p: "Le concours n'a pas sauvé le flamenco, qui se portait bien sans lui. Mais il l'a fait entrer dans les livres, et des poètes l'ont pris au sérieux."}
    ],
    keep: ["Grenade donne au flamenco ses poètes et un mot magnifique, le duende.", "Quatorze ans plus tard, Lorca est assassiné. L'Espagne se déchire."],
    next: "Les arènes sont pleines, les poètes sont heureux, et une République toute jeune ouvre des écoles dans les villages. Cela dure cinq ans. En juillet 1936, des généraux se soulèvent, et chacun doit choisir un camp ou un bateau."
  },
  exil: {
    when: "1936-1959", place: "Buenos Aires, New York, Madrid", title: "Des sardines au palace",
    here: "New York, 1942. Une petite femme maigre en pantalon d'homme entre en scène. Ses pieds partent si vite que les gens du premier rang se penchent pour vérifier qu'elle n'a pas un moteur.", open: "affiche",
    story: [
      {h: "La guerre"},
      {p: "En août 1936, un mois après le début de la guerre civile, des hommes armés emmènent Federico García Lorca et le fusillent près de Grenade. On n'a jamais retrouvé son corps. Beaucoup d'artistes prennent un bateau. Le général Franco gagne en 1939 et gardera le pouvoir trente-six ans."},
      {who: "Carmen Amaya", role: "Un ouragan de Barcelone", pic: "carmen", p: "Née dans une cabane de Somorrostro, une plage de Barcelone, elle danse dans les tavernes à l'âge de l'école. En exil avec sa famille, elle conquiert Buenos Aires puis Carnegie Hall. Elle frappe du talon comme un homme, ce qui ne se faisait pas. Le président Roosevelt l'invite. La légende dit que les siens ont grillé des sardines sur le sommier d'un lit, dans le plus chic hôtel de New York. Malade des reins, elle dansera presque jusqu'au bout, et mourra en 1963 dans sa maison au bord de la mer."},
      {p: "Sur l'affiche, on promet une tornade humaine. Personne n'a demandé à être remboursé."},
      {p: "Avec elle, le guitariste Sabicas. Il ne reviendra en Espagne que trente ans plus tard. À New York, il montre au monde qu'une guitare flamenca peut tenir seule toute une soirée. Quand un jeune prodige nommé Paco vient jouer devant lui, il lui conseille de cesser de copier les autres et d'écrire sa propre musique. Le garçon n'oubliera pas."},
      {h: "Le décor de Franco"},
      {p: "À Madrid, la dictature aime le flamenco des cartes postales : robes à pois, sourires, œillets. Lola Flores et Manolo Caracol remplissent les théâtres avec un spectacle fiévreux. Le reste, les chants de prison et de faim, on ne l'imprime pas.", pic: "lola"},
      {p: "Caracol, tu t'en souviens, était l'enfant du concours de 1922. Le voici sur un disque longue durée, une nouveauté dans les vitrines.", pic: "caracol"},
      {p: "Dans les années 1950, on ouvre des tablaos, des cabarets pour touristes et stars de cinéma. Le meilleur du flamenco y travaille toutes les nuits, devant des gens qui dînent. Le Corral de la Morería ouvre à Madrid en 1956. À la fin du service, quand les clients sont partis, les artistes chantent enfin pour eux.", pic: "tablao"},
      {h: "La clé"},
      {p: "Antonio Mairena, un forgeron de la région de Séville, passe sa vie à recueillir les chants des vieilles familles gitanes, un par un. En 1962, on lui remet la Clé d'or du chant. Il en fait un trésor, et des règles assez sévères.", pic: "mairena"},
      {note: "Une guitare sèche", p: "La guitare flamenca est plus légère que la classique, avec un son court et claquant. On y colle une plaque pour la protéger des coups de doigts, qui font partie de la musique. Les doigts frappent, grattent et roulent. Une seule guitare peut remplacer un petit orchestre, avec sa batterie."}
    ],
    keep: ["La guerre envoie le flamenco à travers le monde, et la dictature en fait une carte postale.", "Près de Cadix, un enfant blond chante dans le tramway pour nourrir ses frères."],
    next: "Sous les cartes postales, le vieux chant continue dans les familles, à voix basse, aux baptêmes et aux enterrements. Sur la côte de Cadix, une maison de forgeron n'a plus de père. Le petit dernier a trouvé comment rapporter quelques pièces."
  },
  camaron: {
    when: "1960-1979", place: "San Fernando, Madrid", title: "La crevette et le guitariste",
    here: "San Fernando, près de Cadix, vers 1960. Dans une auberge au bord de la route, on fait lever un enfant à 2 heures du matin. Il est maigre, blond, pâle. Son oncle l'a surnommé Camarón, la crevette. Il chante. Les vieux posent leur verre.", open: "duo",
    story: [
      {h: "Deux garçons"},
      {who: "Camarón de la Isla", role: "Il chante comme on se noie", pic: "camaron", p: "Son père, forgeron, est mort jeune. À Madrid, il a 18 ans quand il rencontre un guitariste de 21 ans. Ils ne se quittent plus. Entre 1969 et 1977, ils enregistrent neuf albums. Il est timide, il parle tout bas, il ne lit pas la musique. Des mères lui tendent leur bébé pour qu'il pose la main dessus. La nuit, il chante dans un cabaret pour touristes, le Torres Bermejas. Après le service, il recommence pour les amis."},
      {who: "Paco de Lucía", role: "Dix heures par jour", pic: "paco", p: "À Algésiras, son père ne pouvait plus payer l'école. Il a donc décidé que le petit jouerait de la guitare jusqu'à devenir le meilleur. Cela a marché. Il croise les jambes pour jouer, ce que les anciens trouvent honteux. En 1973, une rumba improvisée en fin de séance, Entre dos aguas, faite pour remplir le disque, devient numéro un."},
      {p: "À Utrera, deux sœurs, Fernanda et Bernarda, chantent en famille depuis toujours. Leur père a longtemps refusé qu'elles se montrent en public. Fernanda a une voix cassée, presque éteinte, et personne n'a jamais chanté la soleá comme elle."},
      {p: "Dans une rue de Cadix, ils jouent toujours ensemble, sur un mur."},
      {h: "La fin d'un monde"},
      {p: "Franco meurt en novembre 1975. On peut tout dire, tout essayer. À Séville, des groupes comme Triana mélangent chant andalou et rock."},
      {p: "Leur premier album mélange un orgue, une guitare électrique et la plainte des vieux chants. Il met des années à être aimé.", pic: "triana"},
      {p: "Le danseur Antonio Gades, communiste et tranchant, réduit la danse à l'essentiel. Avec le cinéaste Carlos Saura, il tournera Noces de sang, puis Carmen, et le monde entier découvrira une danse sans éventail.", pic: "gades"},
      {p: "À Barcelone, Peret et la rumba catalane font danser tout le monde.", pic: "peret"},
      {p: "À Madrid, deux sœurs gitanes, Las Grecas, posent des guitares saturées derrière leurs voix. En 1974, elles sont en tête des ventes, et des cousins très sérieux se bouchent les oreilles."},
      {h: "Le disque rendu au magasin"},
      {p: "En 1979, Camarón enregistre sans Paco La leyenda del tiempo, sur des vers de Lorca. Il y a une basse, une batterie, un sitar, des synthétiseurs. Des Gitans rapportent le disque à la boutique : ce n'est pas lui, on nous a trompés. Il s'en vend moins de six mille. C'est aujourd'hui l'album de flamenco le plus admiré de l'histoire. Il l'a préparé avec de jeunes rockeurs de Séville, dans une maison de campagne."},
      {note: "Le cante, d'abord", p: "Dans l'ordre, il y a le chant, la guitare et la danse. Les touristes pensent l'inverse. Un vrai amateur vient pour la voix, et ferme les yeux."}
    ],
    keep: ["Camarón et Paco de Lucía rendent le flamenco à la jeunesse, sans rien lui enlever.", "Paco part en tournée au Pérou. Il va en rapporter une caisse."],
    next: "Camarón chante désormais avec le monde entier dans les oreilles, et Paco ne tient plus en place. Il joue avec des musiciens de jazz, il écoute tout, il s'ennuie dans les cocktails. Justement, dans un salon de Lima, quelqu'un frappe sur un meuble."
  },
  nuevo: {
    when: "1980-1999", place: "Lima, Madrid, Grenade", title: "La caisse du Pérou",
    here: "Lima, à la fin des années 1970. Une réception. Un homme est assis sur une caisse en bois et la frappe avec les mains. Paco de Lucía s'approche. On dirait le talon d'une danseuse. Il achète la caisse le soir même.", open: "trio",
    story: [
      {h: "Un meuble devenu espagnol"},
      {p: "Le cajón vient des esclaves noirs du Pérou, à qui l'on interdisait les tambours. Ils ont tapé sur des caisses de fruits et de poisson. Paco le met dans son sextet. Dix ans plus tard, tout le monde croit qu'il a toujours été là.", pic: "cajon"},
      {p: "Avec John McLaughlin et Al Di Meola, Paco remplit des stades de jazz. Il avouera avoir eu très peur : eux connaissaient les accords, lui non. Leur concert de San Francisco, en décembre 1980, devient l'un des disques de guitare les plus vendus au monde."},
      {h: "Tomatito"},
      {p: "Camarón a désormais un autre guitariste, José Fernández, dit Tomatito, la petite tomate. En 1987, à Paris, ils triomphent au Cirque d'Hiver. Mais Camarón fume trop, et l'héroïne est entrée dans les quartiers. Il meurt d'un cancer le 2 juillet 1992, à 41 ans. À San Fernando, des dizaines de milliers de personnes se pressent autour du cercueil, recouvert d'un drapeau gitan.", pic: "tomatito"},
      {p: "En France, près d'Arles, des familles gitanes venues de Catalogne forment les Gipsy Kings. En 1987, Bamboleo fait danser la planète. Les puristes lèvent les yeux, et les mariages disent merci."},
      {h: "Oméga"},
      {who: "Enrique Morente", role: "L'enfant de Grenade", pic: "morente", p: "Ancien enfant de chœur, il a appris les chants des plus vieux, puis il a tout remis en question. En 1996, il chante Lorca et Leonard Cohen avec un groupe de rock assourdissant, Lagartija Nick. On l'insulte. On le traite de fossoyeur. Quinze ans après, on joue Omega dans les plus grands théâtres."},
      {p: "Deux frères gitans de Séville, Raimundo et Rafael Amador, font du blues avec l'accent. Leur groupe s'appelle Pata Negra, comme le meilleur jambon. On y entend le blues du Mississippi et celui des cités, avec beaucoup d'humour.", pic: "patanegra"},
      {p: "Ketama, des cousins d'une grande famille de guitaristes de Grenade, mêlent la bulería et la salsa. En 1988, ils enregistrent Songhai avec un maître malien de la kora, Toumani Diabaté. La kora est une harpe à vingt et une cordes. On dirait deux cousins qui se retrouvent après cinq siècles."},
      {p: "Joaquín Cortés danse torse nu en jupe de couturier, et la salle hurle.", pic: "cortes"},
      {p: "Le cinéaste Carlos Saura filme tout le monde, vieux et jeunes, dans une gare de Séville vide. Si tu ne dois voir qu'un film, c'est Flamenco, de 1995. On n'y entend aucune explication, seulement des corps, des voix et de la lumière.", pic: "saura"},
      {note: "Payo et gitano", p: "Un payo est quelqu'un qui n'est pas gitan. À qui appartient le flamenco ? On en débat depuis Silverio. Beaucoup de grands ne l'étaient pas, mais rien n'existerait sans les familles gitanes."}
    ],
    keep: ["Une caisse péruvienne, du jazz et du rock entrent dans la famille, qui râle puis applaudit.", "Camarón est mort, mais une enfant de Catalogne va l'entendre sortir d'une voiture."],
    next: "Les anciens ont tout essayé, tout mélangé, et l'on croit qu'il ne reste rien à inventer. La relève n'habite pas forcément à Séville. Elle peut avoir 13 ans, des baskets, et ne pas connaître un seul mot du vocabulaire. Il suffit d'un parking."
  },
  aujourdhui: {
    when: "Depuis 2000", place: "Séville, Barcelone, le monde", title: "Une fille, un parking, une voiture",
    here: "Nous y sommes, ou presque. Banlieue de Barcelone, vers 2006. Une fille de 13 ans traîne avec des amis devant le lycée. Une voiture ouvre ses portières, la musique à fond. C'est Camarón. Elle dira plus tard que sa tête a explosé.", open: "baras",
    story: [
      {h: "Rosalía"},
      {who: "Rosalía", role: "Dix ans d'école, puis le grand saut", p: "Elle étudie le chant flamenco pendant des années et s'abîme même les cordes vocales. En 2018, El mal querer raconte une histoire d'amour prison, d'après un roman du XIIIe siècle, avec des palmas, des moteurs de moto et des basses de club. C'était son travail de fin d'études. Le monde entier danse. Des associations gitanes rappellent, avec raison, d'où viennent ces sons et ces mots."},
      {p: "Un rappeur de Madrid, C. Tangana, invite en 2020 une chanteuse populaire, La Húngara, et un rebelle du flamenco, Niño de Elche. Tú me dejaste de querer passe partout, des taxis aux discothèques, et les palmas reviennent au premier rang."},
      {p: "À San Fernando, l'auberge où Camarón chantait enfant est devenue un lieu de pèlerinage.", pic: "auberge"},
      {h: "Le corps change"},
      {p: "Israel Galván danse avec une chaise, avec une fanfare, en silence, presque nu ou en robe. Certains quittent la salle. Les autres ne respirent plus. Son père et sa mère étaient danseurs. Il connaît donc toutes les règles qu'il casse. Certains sortent avant la fin.", pic: "galvan"},
      {p: "Sara Baras remplit les théâtres de Paris avec une danse d'une précision d'horlogère."},
      {h: "Les héritiers"},
      {p: "Estrella Morente chante depuis l'âge de 7 ans avec son père, Enrique, mort en 2010.", pic: "estrella"},
      {p: "Miguel Poveda, d'une famille ouvrière près de Barcelone, a appris en écoutant la radio de sa mère. Personne, chez lui, n'était du métier, et il a gagné les concours les plus difficiles.", pic: "poveda"},
      {p: "Rocío Márquez va chanter au fond d'une mine pour soutenir des mineurs en grève, puis enregistre avec un producteur électronique.", pic: "marquez"},
      {p: "María José Llergo, petite-fille d'un paysan de Cordoue, garde la terre dans la voix et ajoute des machines.", pic: "llergo"},
      {p: "À Cordoue, Vicente Amigo joue de la guitare comme on raconte un rêve. Et des femmes prennent enfin cet instrument, que l'on réservait aux hommes : Antonia Jiménez accompagne aujourd'hui les plus grandes voix."},
      {h: "Adieu, Paco"},
      {p: "Paco de Lucía est mort en février 2014, au Mexique, où il pêchait et jouait au football avec ses enfants. À Algésiras, des guitaristes ont porté le cercueil.", pic: "cercueil"},
      {p: "Depuis 2010, le flamenco est inscrit au patrimoine de l'humanité. Mais le meilleur se passe encore après, au fond d'un bar de Jerez, quand les touristes sont partis et que quelqu'un frappe sur la table. Quelqu'un ferme la porte. On ne filme pas. Dehors, il fait presque jour.", pic: "jerez"},
      {note: "Olé, mode d'emploi", p: "On ne crie pas olé n'importe quand. On le dit doucement, juste après une phrase, quand elle t'a fait mal. Si tu as un doute, tais-toi : c'est très bien aussi."}
    ],
    keep: ["Le flamenco se dispute avec lui-même depuis le premier café, et c'est ce qui le garde vivant.", "Une voix sort d'une voiture, une enfant s'arrête. Tout recommence comme ça."]
  }
};
