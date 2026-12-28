/* Detroit Techno, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Detroit techno, Juan Atkins, Derrick May, Kevin Saunderson, Eddie Fowlkes, The Electrifying Mojo, Cybotron, Metroplex, Inner City, Underground Resistance, Jeff Mills, Robert Hood, Drexciya, Tresor, Carl Craig, Richie Hawtin, Moodymann, Theo Parrish, K-Hand, Detroit Electronic Music Festival, Packard Automotive Plant. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  motor: {
    when: "1955-1976", place: "Detroit, Michigan", title: "La ville-moteur",
    here: "Detroit, 1955. Sept heures du matin, changement d'équipe. Des dizaines de milliers d'ouvriers se croisent devant les portes de Ford. Ça tape, ça siffle, ça recommence, exactement pareil.",
    story: [
      {h: "Une voiture par minute"},
      {p: "Dans l'usine de River Rouge, le minerai entre d'un côté, l'automobile sort de l'autre. Près de deux millions de gens vivent à Detroit. Beaucoup de familles noires ont quitté le Sud pour ces salaires.", pic: "rouge"},
      {p: "Un ouvrier peut acheter sa maison, sa voiture, un piano. Cette petite classe moyenne noire est rare aux États-Unis. Retiens-la : les inventeurs de la techno en viendront.", pic: "famille"},
      {h: "Motown, puis le feu"},
      {p: "Berry Gordy a travaillé sur une chaîne de montage avant de créer Motown, en 1959. Il fabrique ses vedettes comme des voitures, poste après poste. Toute la ville chante."},
      {p: "En juillet 1967, une descente de police dans un bar tourne à l'émeute. Cinq jours, quarante-trois morts, des rues entières brûlées. Les départs s'accélèrent. Les Blancs partent en banlieue, puis les commerces, puis les usines.", pic: "emeute"},
      {p: "En 1972, Motown déménage à Los Angeles. La gare immense voit passer de moins en moins de trains.", pic: "gare"},
      {who: "Berry Gordy", role: "Fondateur de Motown", p: "Son départ laisse un silence. À la place, il reste la radio, des caves de pavillons, et des enfants qui entendent parler de robots. Dans les usines, les premiers bras mécaniques remplacent des hommes. Le futur est arrivé à Detroit plus tôt qu'ailleurs, et il n'a pas l'air gentil."},
      {note: "La beauté du répétitif", p: "Une chaîne répète le même geste toute la journée. On peut trouver cela horrible. On peut aussi y entendre un rythme. Quand la techno arrivera, beaucoup y reconnaîtront le bruit des ateliers où travaillaient leurs parents.", pic: "vuerouge"}
    ],
    keep: ["Detroit vit de l'automobile, et ses ouvriers noirs forment une classe moyenne rare.", "Après 1967, la ville se vide, et Motown s'en va."]
  },
  belleville: {
    when: "1977-1984", place: "Belleville, Michigan", title: "Le vaisseau se pose à dix heures",
    here: "Belleville, 1980. Une petite ville au bord d'un lac, à une demi-heure de Detroit. Un adolescent est couché dans le noir, la radio contre l'oreille. Ce soir encore, le vaisseau va se poser.",
    story: [
      {h: "The Electrifying Mojo"},
      {p: "Chaque soir, un animateur mystérieux annonce l'atterrissage du vaisseau-mère. Il demande aux auditeurs d'allumer leurs phares pour le guider. Puis il passe ce qu'il veut : Prince, Parliament, les B-52's, et des disques entiers de Kraftwerk. Personne ne connaît son visage.", pic: "kraft"},
      {p: "Une radio noire qui passe quatre Allemands en cravate, sans demander l'avis de personne : c'est l'école de toute une génération."},
      {h: "Trois au lycée"},
      {p: "Juan Atkins, Derrick May et Kevin Saunderson sont parmi les rares élèves noirs du lycée de Belleville. Ils jouent au football, échangent des cassettes et passent des nuits à imaginer à quoi pensait l'auteur d'un disque en le faisant.", pic: "rue"},
      {who: "Juan Atkins", role: "Le parrain", pic: "atkins", p: "Il joue de la basse dans des garages, puis achète un synthétiseur. En 1981, il forme Cybotron avec Rick Davis, un vétéran du Viêt Nam passionné de science-fiction. Leur premier disque, Alleys of Your Mind, se vend à des milliers d'exemplaires dans la région, grâce à Mojo."},
      {p: "Il a lu un livre d'Alvin Toffler sur le monde de demain, où l'on parle de rebelles de la technologie. Le mot lui reste. En 1984, Cybotron sort Techno City.", pic: "ms"},
      {p: "Des boîtes à rythmes japonaises, mal vendues, finissent chez les prêteurs sur gages. Elles ne sonnent pas comme de vraies batteries. C'est justement ce qui leur plaît.", pic: "boites"},
      {note: "Une musique sans ville", p: "Rien, à Belleville, ne ressemble à la techno. Un lac, des arbres, l'ennui. Le futur s'invente souvent là où il ne se passe rien.", pic: "lac"}
    ],
    keep: ["L'animateur Mojo fait découvrir Kraftwerk et Prince aux jeunes de Detroit.", "Avec Cybotron, Juan Atkins pose les bases dès 1981."]
  },
  techno: {
    when: "1985-1988", place: "Detroit, Eastern Market", title: "Le nouveau son de Detroit",
    here: "Londres, printemps 1988. Un disque doit sortir, il lui faut un titre. On hésite avec house music de Detroit. Juan Atkins secoue la tête : non, nous, on appelle ça techno.",
    story: [
      {h: "Trois bureaux dans la même rue"},
      {p: "En 1985, Atkins crée sa marque, Metroplex, et signe Model 500. May fonde Transmat, Saunderson KMS. Ils s'installent côte à côte près du marché couvert, dans des locaux que plus personne ne loue. On presse, on colle, on livre soi-même.", pic: "market"},
      {p: "Un petit clavier Yamaha bon marché fait presque toutes les basses.", pic: "fm"},
      {who: "Derrick May", role: "L'innovateur", pic: "may", p: "Sa mère habite Chicago. Il y découvre les clubs où l'on danse sur des boîtes à rythmes, et comprend ce qui manque à Detroit : des corps. En 1987, à partir d'un morceau de piano de son ami Michael James, il fabrique Strings of Life. Pas de basse, des violons affolés. Les danseurs lèvent les bras."},
      {p: "May a trouvé la formule la plus célèbre pour décrire cette musique : George Clinton et Kraftwerk enfermés dans un ascenseur, avec un synthétiseur pour seule compagnie."},
      {h: "Le tube"},
      {p: "Kevin Saunderson, ancien joueur de football universitaire, rencontre la chanteuse Paris Grey. Ensemble, ils sont Inner City. Big Fun, en 1988, entre dans les classements de toute l'Europe.", pic: "saunderson"},
      {p: "La même année, un Anglais, Neil Rushton, réunit ces inconnus sur une compilation : Techno! The New Dance Sound of Detroit. Le genre a un nom.", pic: "neuf"},
      {note: "Le quatrième homme", p: "Eddie Fowlkes, dit Flashin', était là aussi, avec son propre disque dès 1986. Mais il ne venait pas du lycée de Belleville. La légende adore les trios, et elle l'a longtemps oublié."}
    ],
    keep: ["Atkins, May et Saunderson créent chacun leur marque, dans la même rue.", "En 1988, une compilation anglaise donne son nom à la techno."]
  },
  resistance: {
    when: "1989-1994", place: "Detroit, Berlin", title: "Sans visage",
    here: "Berlin, mars 1991. On descend un escalier, puis un autre. Derrière une grille rouillée, l'ancienne chambre forte d'un grand magasin. Des centaines de coffres éventrés, de la fumée, et une musique venue de Detroit.",
    story: [
      {h: "Fermé pour cause de légende"},
      {p: "Au Music Institute, sur Broadway, on dansait sans alcool jusqu'à l'aube. Le club n'a tenu qu'un peu plus d'un an. On dit que le dernier disque, une nuit de novembre 1989, s'est mêlé aux cloches de la ville.", pic: "broadway"},
      {h: "Underground Resistance"},
      {who: "Mad Mike Banks", role: "Musicien et fondateur, avec Jeff Mills", pic: "ur", p: "Il refuse les photos et les interviews, et joue le visage couvert. Ses disques sortent sans portrait, avec des messages gravés dans la cire. Pour lui, les grandes maisons de disques volent les musiciens noirs depuis toujours. Autant ne rien leur montrer."},
      {p: "Jeff Mills, dit le Sorcier, mixait à la radio à une vitesse folle, avec trois platines. Robert Hood les rejoint, puis invente la techno minimale : presque rien, mais au millimètre.", pic: "mills"},
      {h: "La chambre forte"},
      {p: "Le mur vient de tomber. À Berlin-Est, des bâtiments n'ont plus de propriétaire. Le club Tresor, le coffre en allemand, ouvre dans les sous-sols d'un magasin détruit. Son premier disque vient de Detroit.", pic: "tresor"},
      {p: "Les musiciens américains n'en reviennent pas : ici, des jeunes Blancs et des ouvriers de l'Est dansent sur leurs machines comme si leur vie en dépendait.", pic: "porte"},
      {p: "En face de Detroit, de l'autre côté du fleuve, il y a le Canada. Richie Hawtin traverse le pont chaque week-end et lance sa marque, Plus 8, en 1990.", pic: "hawtin"},
      {note: "Le peuple sous la mer", p: "Le duo Drexciya imagine un pays sous l'Atlantique. Ses habitants sont les enfants des femmes enceintes jetées des bateaux d'esclaves, nés en sachant respirer dans l'eau. Aucune parole sur les disques : tout est dans les pochettes et les titres."}
    ],
    keep: ["Underground Resistance fait de la techno une musique de combat, sans visage.", "À Berlin, le Tresor adopte Detroit au lendemain de la chute du Mur."]
  },
  ruines: {
    when: "1995-1999", place: "Detroit, est de la ville", title: "Danser chez Packard",
    here: "Detroit, une nuit de 1995. Une usine d'automobiles fermée depuis trente-sept ans, sans vitres ni électricité. Un générateur ronronne. Quelqu'un a branché une sono et une seule lampe rouge.",
    story: [
      {h: "Fêtes interdites"},
      {p: "L'usine Packard s'étire sur plus d'un kilomètre. Dans les années 1990, on y organise des fêtes secrètes. L'adresse circule au dernier moment. Il fait un froid terrible. La musique semble sortir du béton.", pic: "packard"},
      {p: "Quelques années plus tôt, des ouvriers y montaient des moteurs. Maintenant, leurs petits-enfants y dansent sur des machines.", pic: "interieur"},
      {h: "La deuxième vague"},
      {who: "Carl Craig", role: "Le peintre", pic: "craig", p: "Son cousin éclairait des fêtes, et l'a emmené tout jeune. Élève de Derrick May, il crée Planet E en 1991. Il aime le jazz, la lenteur, les accidents. En 1992, son morceau Bug in the Bassbin, joué trop vite par des Anglais, contribue à la naissance de la drum and bass."},
      {p: "Kelli Hand crée sa propre marque dès 1990, dans un milieu où l'on demandait aux femmes d'attendre au vestiaire.", pic: "hand"},
      {h: "Ceux qui ralentissent"},
      {p: "Moodymann passe ses disques derrière un drap ou un rideau, et parle au public avec une voix de velours. Il échantillonne le gospel, la soul, les bruits de la rue. Pour lui, la ville est noire et sa musique aussi, et il tient à le rappeler.", pic: "moody"},
      {p: "Theo Parrish, venu de Chicago, joue pendant des heures en tournant les boutons comme un sculpteur.", pic: "parrish"},
      {note: "Le jaguar", p: "En 1999, DJ Rolando, d'Underground Resistance, sort Knights of the Jaguar, un titre magnifique aux couleurs latines. La branche allemande de Sony en publie une copie sans permission. Des fans du monde entier protestent, et la copie est retirée."}
    ],
    keep: ["Dans l'usine Packard abandonnée, la jeunesse de Detroit organise ses fêtes.", "Carl Craig, Moodymann et Theo Parrish ramènent le jazz, la soul et la lenteur."]
  },
  festival: {
    when: "2000-2012", place: "Detroit, Hart Plaza", title: "Enfin prophètes",
    here: "Detroit, mai 2000. Au bord du fleuve, une place de béton entre les tours. Des familles avec des poussettes, des Allemands, des grands-mères sous des parapluies. Et une musique que la ville avait inventée sans le savoir.",
    story: [
      {h: "Un million, peut-être"},
      {p: "Pour la première fois, Detroit fête sa techno en plein centre, et c'est gratuit. Carl Craig choisit les artistes. Les organisateurs annoncent un million d'entrées en trois jours. Personne n'a vraiment compté. Tout le monde a pleuré.", pic: "place"},
      {p: "L'année suivante, il est renvoyé, et des affiches de soutien couvrent la ville. Le festival change de nom et de patron plusieurs fois. Il existe toujours, sous le nom de Movement.", pic: "nuit"},
      {who: "Kevin Saunderson", role: "Un festival en famille", pic: "kevin", p: "En 2003 et 2004, May et Saunderson prennent le relais et y laissent beaucoup d'argent. Mais la place est pleine. Plus tard, les fils de Saunderson mixeront à leur tour. À Detroit, la techno est devenue un métier que l'on transmet."},
      {h: "Au musée"},
      {p: "Jeff Mills compose pour de vieux films muets, puis avec un orchestre symphonique, au pont du Gard, en 2005. La France le décore. Il raconte des voyages dans l'espace, toujours en costume.", pic: "millsfr"},
      {p: "Juan Atkins rejoue ses morceaux de 1985 sous le nom de Model 500. Ils n'ont pas pris une ride.", pic: "model"},
      {h: "La ville autour"},
      {p: "Pendant ce temps, Detroit continue de se vider. Des quartiers entiers redeviennent des prairies. Un artiste, Tyree Guyton, couvre les maisons vides de sa rue de poupées et de points de couleur. On vient les voir du monde entier.", pic: "maison"},
      {note: "Entrée discrète", p: "Underground Resistance a son immeuble, avec un petit musée à l'étage, Exhibit 3000. Il faut écrire avant de venir. Une machine à écrire, des boîtes à rythmes, des lettres de fans : trente ans de futur sur des étagères."}
    ],
    keep: ["En 2000, Detroit offre enfin un festival gratuit à sa propre musique.", "Jeff Mills emmène la techno dans les cinémas et les orchestres."]
  },
  aujourdhui: {
    when: "Depuis 2013", place: "Detroit", title: "La gare a rouvert",
    here: "Detroit, juin 2024. La gare fermée depuis trente-six ans rallume ses lustres. Des anciens touchent les murs. Au printemps, sur la place, les basses ont repris, comme chaque année.",
    story: [
      {h: "Faillite et retour"},
      {p: "En juillet 2013, Detroit se déclare en faillite. C'est la plus grosse jamais déposée par une ville américaine. On parle même de vendre les tableaux du musée pour payer les dettes. Des habitants plantent des potagers, rachètent des maisons, ouvrent des studios.", pic: "ruine"},
      {p: "Dix ans plus tard, la ville gagne de nouveau des habitants, pour la première fois depuis les années 1950. C'est peu, mais la courbe a changé de sens. Ford a restauré la gare.", pic: "tour"},
      {h: "Les anciens et les jeunes"},
      {p: "DJ Minx a fondé en 1996 un collectif de femmes, Women on Wax. Après trente ans de métier, elle joue enfin en tête d'affiche, à Detroit comme en Europe.", pic: "minx"},
      {p: "Theo Parrish continue d'ouvrir ses nuits avec du jazz. Des jeunes groupes comme HiTech mélangent la techno, le rap et la ghettotech, une version très rapide et très insolente du son local.", pic: "theo"},
      {h: "Adieu au parrain"},
      {who: "Juan Atkins", role: "1962-2026", pic: "juan", p: "Il meurt le 31 octobre 2026, à 64 ans. Quarante-cinq ans plus tôt, dans une chambre de banlieue, il cherchait déjà ce que l'homme et la machine pouvaient faire ensemble. Aujourd'hui, tout le monde se pose la question. Lui avait commencé par danser."},
      {p: "Derrick May et Kevin Saunderson restent les derniers témoins des nuits de Belleville.", pic: "mayau"},
      {note: "Une musique noire", p: "Demande autour de toi d'où vient la techno. Beaucoup répondront Berlin. C'est faux, et tu peux maintenant raconter la vraie histoire : trois lycéens noirs du Michigan, une radio, un lac.", pic: "skyline"}
    ],
    keep: ["Detroit, en faillite en 2013, reprend vie, et sa gare rouvre en 2024.", "Juan Atkins, l'inventeur, meurt en 2026."]
  }
};
