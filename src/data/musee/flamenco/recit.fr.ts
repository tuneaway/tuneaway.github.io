/* Flamenco, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Flamenco, Café cantante, Silverio Franconetti, Antonio Chacón, Concurso de Cante Jondo, Manuel de Falla, Federico García Lorca, Carmen Amaya, Sabicas, Antonio Mairena, Camarón de la Isla, Paco de Lucía, Enrique Morente, Rosalía. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  origines: {
    when: "1842-1909", place: "Séville, Jerez, Cadix", title: "Le café chantant",
    here: "Séville, vers 1885. Une salle pleine de fumée et de verres. Sur une petite estrade, des femmes en châle sont assises en demi-cercle. Un homme tient sa guitare presque debout. Quelqu'un crie : olé. Le silence tombe d'un coup.",
    story: [
      {h: "Avant la scène"},
      {p: "Les Gitans sont arrivés en Espagne au XVe siècle, après un très long voyage commencé en Inde. On les a chassés, enfermés, interdits de parler leur langue. En 1749, un roi en fait arrêter des milliers en une nuit. Dans les forges de Triana et de Jerez, ils mêlent leurs chants à ceux des Andalous, aux airs arabes et juifs restés dans les murs, aux rythmes revenus d'Amérique avec les bateaux."},
      {p: "Longtemps, cela reste dans les cours et les noces. On n'invite pas les voisins.", pic: "grenade"},
      {h: "Les premiers patrons"},
      {who: "Silverio Franconetti", role: "Le fils d'Italien", pic: "silverio", p: "Son père est romain. Lui, enfant, traîne près des forges et apprend les chants gitans. Il part en Amérique du Sud, y devient soldat et picador, puis revient chanter. À Séville, il ouvre un café cantante, un café chantant. On paie, on boit, on écoute. Les puristes crient à la trahison. Les artistes, eux, touchent enfin un salaire."},
      {p: "En vingt ans, on ouvre ces cafés dans toute l'Espagne. La guitare devient un métier, la danse devient virtuose, et les styles reçoivent des noms : soleá, siguiriya, bulería.", pic: "cafe"},
      {p: "Juan Breva chante devant le roi. Paco de Lucena joue d'une seule main pour épater la galerie.", pic: "breva"},
      {h: "Don Antonio"},
      {p: "À Jerez, le jeune Antonio Chacón, fils de cordonnier, n'est pas gitan et a une voix très haute. On lui donnera du Don, comme à un monsieur. C'est une première.", pic: "chacon"},
      {note: "Le compás", p: "Le cœur du flamenco est un cycle de douze temps, avec des accents irréguliers. On l'apprend en frappant dans ses mains depuis l'enfance. Si tu te trompes, tout le monde te regarde."}
    ],
    keep: ["Né dans des familles pauvres et rejetées, le flamenco devient un métier grâce aux cafés chantants.", "À force de plaire, il s'adoucit. Un poète et un compositeur s'inquiètent."]
  },
  grenade: {
    when: "1910-1935", place: "Grenade, Paris", title: "Une nuit à l'Alhambra",
    here: "Grenade, 13 juin 1922. Quatre mille personnes s'assoient dans la cour des Citernes, entre les murs rouges de l'Alhambra. Les femmes ont mis leurs plus vieilles robes à fleurs. Un vieil homme s'avance, courbé. On dit qu'il a marché plus de cent kilomètres pour venir.",
    story: [
      {h: "Deux amis inquiets"},
      {who: "Federico García Lorca", role: "Il a 24 ans et cherche le duende", pic: "lorca", p: "Avec le compositeur Manuel de Falla, il organise un concours réservé aux amateurs. Ils craignent que le vieux chant profond, le cante jondo, ne meure dans les théâtres. Falla veut le sauver comme on sauve une langue. Lorca, lui, cherche ce qu'il appelle le duende : un frisson noir, qui ne vient pas quand on l'appelle et qui fait que l'on déchire sa chemise."},
      {p: "Le père de L'Amour sorcier est un homme minuscule et très pieux, terrifié par les microbes.", pic: "falla"},
      {p: "Le deuxième soir, il pleut. Personne ne part. On met les chaises sur les têtes.", pic: "alhambra"},
      {h: "Les vainqueurs"},
      {p: "Le vieil homme s'appelle Diego Bermúdez, dit El Tenazas. Un coup de couteau lui a abîmé un poumon. Il gagne. L'autre prix va à un garçon de 12 ans, Manolo Ortega, que l'on appellera Manolo Caracol. Souviens-toi de lui."},
      {h: "Des reines"},
      {p: "Pastora Imperio danse avec les bras, que l'on dit les plus beaux d'Espagne. C'est pour elle que Falla a écrit L'Amour sorcier.", pic: "imperio"},
      {p: "La Argentina porte les castagnettes jusqu'à New York et Tokyo.", pic: "argentina"},
      {p: "Pastora Pavón, La Niña de los Peines, enregistre plus de deux cents faces. Lorca raconte qu'un soir, à Cadix, elle chantait trop bien et que la salle restait froide. Elle a bu un grand verre d'alcool, s'est levée et a chanté sans voix, sans souffle, la gorge brûlée. Là, le duende est venu.", pic: "peines"},
      {note: "Trop beau pour être vrai ?", p: "Le concours n'a pas sauvé le flamenco, qui se portait bien sans lui. Mais il l'a fait entrer dans les livres, et des poètes l'ont pris au sérieux."}
    ],
    keep: ["Grenade donne au flamenco ses poètes et un mot magnifique, le duende.", "Quatorze ans plus tard, Lorca est assassiné. L'Espagne se déchire."]
  },
  exil: {
    when: "1936-1959", place: "Buenos Aires, New York, Madrid", title: "Des sardines au palace",
    here: "New York, 1942. Une petite femme maigre en pantalon d'homme entre en scène. Ses pieds partent si vite que les gens du premier rang se penchent pour vérifier qu'elle n'a pas un moteur.",
    story: [
      {h: "La guerre"},
      {p: "En août 1936, un mois après le début de la guerre civile, des hommes armés emmènent Federico García Lorca et le fusillent près de Grenade. On n'a jamais retrouvé son corps. Beaucoup d'artistes prennent un bateau. Le général Franco gagne en 1939 et gardera le pouvoir trente-six ans."},
      {who: "Carmen Amaya", role: "Un ouragan de Barcelone", pic: "carmen", p: "Née dans une cabane de Somorrostro, une plage de Barcelone, elle danse dans les tavernes à l'âge de l'école. En exil avec sa famille, elle conquiert Buenos Aires puis Carnegie Hall. Elle frappe du talon comme un homme, ce qui ne se faisait pas. Le président Roosevelt l'invite. La légende dit que les siens ont grillé des sardines sur le sommier d'un lit, dans le plus chic hôtel de New York."},
      {p: "Sur l'affiche, on promet une tornade humaine. Personne n'a demandé à être remboursé.", pic: "affiche"},
      {p: "Avec elle, le guitariste Sabicas. Il ne reviendra en Espagne que trente ans plus tard. À New York, il montre au monde qu'une guitare flamenca peut tenir seule toute une soirée."},
      {h: "Le décor de Franco"},
      {p: "À Madrid, la dictature aime le flamenco des cartes postales : robes à pois, sourires, œillets. Lola Flores et Manolo Caracol remplissent les théâtres avec un spectacle fiévreux. Le reste, les chants de prison et de faim, on ne l'imprime pas.", pic: "lola"},
      {p: "Dans les années 1950, on ouvre des tablaos, des cabarets pour touristes et stars de cinéma. Le meilleur du flamenco y travaille toutes les nuits, devant des gens qui dînent.", pic: "tablao"},
      {h: "La clé"},
      {p: "Antonio Mairena, un forgeron de la région de Séville, passe sa vie à recueillir les chants des vieilles familles gitanes, un par un. En 1962, on lui remet la Clé d'or du chant. Il en fait un trésor, et des règles assez sévères.", pic: "mairena"},
      {note: "Une guitare sèche", p: "La guitare flamenca est plus légère que la classique, avec un son court et claquant. On y colle une plaque pour la protéger des coups de doigts, qui font partie de la musique."}
    ],
    keep: ["La guerre envoie le flamenco à travers le monde, et la dictature en fait une carte postale.", "Près de Cadix, un enfant blond chante dans le tramway pour nourrir ses frères."]
  },
  camaron: {
    when: "1960-1979", place: "San Fernando, Madrid", title: "La crevette et le guitariste",
    here: "San Fernando, près de Cadix, vers 1960. Dans une auberge au bord de la route, on fait lever un enfant à 2 heures du matin. Il est maigre, blond, pâle. Son oncle l'a surnommé Camarón, la crevette. Il chante. Les vieux posent leur verre.",
    story: [
      {h: "Deux garçons"},
      {who: "Camarón de la Isla", role: "Il chante comme on se noie", pic: "camaron", p: "Son père, forgeron, est mort jeune. À Madrid, il a 18 ans quand il rencontre un guitariste de 21 ans. Ils ne se quittent plus. Entre 1969 et 1977, ils enregistrent neuf albums. Il est timide, il parle tout bas, il ne lit pas la musique. Des mères lui tendent leur bébé pour qu'il pose la main dessus."},
      {who: "Paco de Lucía", role: "Dix heures par jour", pic: "paco", p: "À Algésiras, son père ne pouvait plus payer l'école. Il a donc décidé que le petit jouerait de la guitare jusqu'à devenir le meilleur. Cela a marché. Il croise les jambes pour jouer, ce que les anciens trouvent honteux. En 1973, une rumba improvisée en fin de séance, Entre dos aguas, faite pour remplir le disque, devient numéro un."},
      {p: "Dans une rue de Cadix, ils jouent toujours ensemble, sur un mur.", pic: "duo"},
      {h: "La fin d'un monde"},
      {p: "Franco meurt en novembre 1975. On peut tout dire, tout essayer. À Séville, des groupes comme Triana mélangent chant andalou et rock."},
      {p: "Le danseur Antonio Gades, communiste et tranchant, réduit la danse à l'essentiel.", pic: "gades"},
      {p: "À Barcelone, Peret et la rumba catalane font danser tout le monde.", pic: "peret"},
      {h: "Le disque rendu au magasin"},
      {p: "En 1979, Camarón enregistre sans Paco La leyenda del tiempo, sur des vers de Lorca. Il y a une basse, une batterie, un sitar, des synthétiseurs. Des Gitans rapportent le disque à la boutique : ce n'est pas lui, on nous a trompés. Il s'en vend moins de six mille. C'est aujourd'hui l'album de flamenco le plus admiré de l'histoire."},
      {note: "Le cante, d'abord", p: "Dans l'ordre, il y a le chant, la guitare et la danse. Les touristes pensent l'inverse. Un vrai amateur vient pour la voix, et ferme les yeux."}
    ],
    keep: ["Camarón et Paco de Lucía rendent le flamenco à la jeunesse, sans rien lui enlever.", "Paco part en tournée au Pérou. Il va en rapporter une caisse."]
  },
  nuevo: {
    when: "1980-1999", place: "Lima, Madrid, Grenade", title: "La caisse du Pérou",
    here: "Lima, à la fin des années 1970. Une réception. Un homme est assis sur une caisse en bois et la frappe avec les mains. Paco de Lucía s'approche. On dirait le talon d'une danseuse. Il achète la caisse le soir même.",
    story: [
      {h: "Un meuble devenu espagnol"},
      {p: "Le cajón vient des esclaves noirs du Pérou, à qui l'on interdisait les tambours. Ils ont tapé sur des caisses de fruits et de poisson. Paco le met dans son sextet. Dix ans plus tard, tout le monde croit qu'il a toujours été là.", pic: "cajon"},
      {p: "Avec John McLaughlin et Al Di Meola, Paco remplit des stades de jazz. Il avouera avoir eu très peur : eux connaissaient les accords, lui non.", pic: "trio"},
      {h: "Tomatito"},
      {p: "Camarón a désormais un autre guitariste, José Fernández, dit Tomatito, la petite tomate. En 1987, à Paris, ils triomphent au Cirque d'Hiver. Mais Camarón fume trop, et l'héroïne est entrée dans les quartiers. Il meurt d'un cancer le 2 juillet 1992, à 41 ans. À San Fernando, des dizaines de milliers de personnes se pressent autour du cercueil, recouvert d'un drapeau gitan.", pic: "tomatito"},
      {h: "Oméga"},
      {who: "Enrique Morente", role: "L'enfant de Grenade", pic: "morente", p: "Ancien enfant de chœur, il a appris les chants des plus vieux, puis il a tout remis en question. En 1996, il chante Lorca et Leonard Cohen avec un groupe de rock assourdissant, Lagartija Nick. On l'insulte. On le traite de fossoyeur. Quinze ans après, on joue Omega dans les plus grands théâtres."},
      {p: "Deux frères gitans de Séville, Raimundo et Rafael Amador, font du blues avec l'accent. Leur groupe s'appelle Pata Negra, comme le meilleur jambon.", pic: "patanegra"},
      {p: "Joaquín Cortés danse torse nu en jupe de couturier, et la salle hurle.", pic: "cortes"},
      {p: "Le cinéaste Carlos Saura filme tout le monde, vieux et jeunes, dans une gare de Séville vide. Si tu ne dois voir qu'un film, c'est Flamenco, de 1995.", pic: "saura"},
      {note: "Payo et gitano", p: "Un payo est quelqu'un qui n'est pas gitan. À qui appartient le flamenco ? On en débat depuis Silverio. Beaucoup de grands ne l'étaient pas, mais rien n'existerait sans les familles gitanes."}
    ],
    keep: ["Une caisse péruvienne, du jazz et du rock entrent dans la famille, qui râle puis applaudit.", "Camarón est mort, mais une enfant de Catalogne va l'entendre sortir d'une voiture."]
  },
  aujourdhui: {
    when: "Depuis 2000", place: "Séville, Barcelone, le monde", title: "Une fille, un parking, une voiture",
    here: "Nous y sommes, ou presque. Banlieue de Barcelone, vers 2006. Une fille de 13 ans traîne avec des amis devant le lycée. Une voiture ouvre ses portières, la musique à fond. C'est Camarón. Elle dira plus tard que sa tête a explosé.",
    story: [
      {h: "Rosalía"},
      {who: "Rosalía", role: "Dix ans d'école, puis le grand saut", p: "Elle étudie le chant flamenco pendant des années et s'abîme même les cordes vocales. En 2018, El mal querer raconte une histoire d'amour prison, d'après un roman du XIIIe siècle, avec des palmas, des moteurs de moto et des basses de club. C'était son travail de fin d'études. Le monde entier danse. Des associations gitanes rappellent, avec raison, d'où viennent ces sons et ces mots."},
      {p: "À San Fernando, l'auberge où Camarón chantait enfant est devenue un lieu de pèlerinage.", pic: "auberge"},
      {h: "Le corps change"},
      {p: "Israel Galván danse avec une chaise, avec une fanfare, en silence, presque nu ou en robe. Certains quittent la salle. Les autres ne respirent plus.", pic: "galvan"},
      {p: "Sara Baras remplit les théâtres de Paris avec une danse d'une précision d'horlogère.", pic: "baras"},
      {h: "Les héritiers"},
      {p: "Estrella Morente chante depuis l'âge de 7 ans avec son père, Enrique, mort en 2010.", pic: "estrella"},
      {p: "Miguel Poveda, d'une famille ouvrière près de Barcelone, a appris en écoutant la radio de sa mère.", pic: "poveda"},
      {p: "Rocío Márquez va chanter au fond d'une mine pour soutenir des mineurs en grève, puis enregistre avec un producteur électronique.", pic: "marquez"},
      {p: "María José Llergo, petite-fille d'un paysan de Cordoue, garde la terre dans la voix et ajoute des machines.", pic: "llergo"},
      {h: "Adieu, Paco"},
      {p: "Paco de Lucía est mort en février 2014, au Mexique, où il pêchait et jouait au football avec ses enfants. À Algésiras, des guitaristes ont porté le cercueil.", pic: "cercueil"},
      {p: "Depuis 2010, le flamenco est inscrit au patrimoine de l'humanité. Mais le meilleur se passe encore après, au fond d'un bar de Jerez, quand les touristes sont partis et que quelqu'un frappe sur la table.", pic: "jerez"},
      {note: "Olé, mode d'emploi", p: "On ne crie pas olé n'importe quand. On le dit doucement, juste après une phrase, quand elle t'a fait mal. Si tu as un doute, tais-toi : c'est très bien aussi."}
    ],
    keep: ["Le flamenco se dispute avec lui-même depuis le premier café, et c'est ce qui le garde vivant.", "Une voix sort d'une voiture, une enfant s'arrête. Tout recommence comme ça."]
  }
};
