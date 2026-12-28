/* Detroit Techno, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Detroit techno, Juan Atkins, Derrick May, Kevin Saunderson, Eddie Fowlkes, The Electrifying Mojo, Cybotron, Metroplex, Inner City, Underground Resistance, Jeff Mills, Robert Hood, Drexciya, Tresor, Carl Craig, Richie Hawtin, Moodymann, Theo Parrish, K-Hand, Detroit Electronic Music Festival, Packard Automotive Plant. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  motor: {
    when: "1955-1976", place: "Detroit, Michigan", title: "La ville-moteur",
    here: "Detroit, 1955. Sept heures du matin, changement d'équipe. Des dizaines de milliers d'ouvriers se croisent devant les portes de Ford. Ça tape, ça siffle, ça recommence, exactement pareil.", open: "rouge",
    story: [
      {h: "Une voiture par minute"},
      {p: "Dans l'usine de River Rouge, le minerai entre d'un côté, l'automobile sort de l'autre. Près de deux millions de gens vivent à Detroit. Beaucoup de familles noires ont quitté le Sud pour ces salaires. On y fabrique tout sur place, même l'acier et le verre."},
      {p: "Un ouvrier peut acheter sa maison, sa voiture, un piano. Cette petite classe moyenne noire est rare aux États-Unis. Retiens-la : les inventeurs de la techno en viendront. Mais les postes les plus durs, à la fonderie, leur sont souvent réservés.", pic: "famille"},
      {h: "Motown, puis le feu"},
      {p: "Berry Gordy a travaillé sur une chaîne de montage avant de créer Motown, en 1959. Il fabrique ses vedettes comme des voitures, poste après poste. Toute la ville chante. Dans une petite maison de West Grand Boulevard, il accroche une enseigne : Hitsville U.S.A. On y enregistre jour et nuit. Stevie Wonder y entre à 11 ans."},
      {p: "En juillet 1967, une descente de police dans un bar tourne à l'émeute. Cinq jours, quarante-trois morts, des rues entières brûlées. Les départs s'accélèrent. Les Blancs partent en banlieue, puis les commerces, puis les usines. Le bluesman John Lee Hooker, qui a travaillé dans ces usines, chantera la ville qui brûle.", pic: "emeute"},
      {p: "En 1972, Motown déménage à Los Angeles. La gare immense voit passer de moins en moins de trains. Marvin Gaye a eu le temps d'y enregistrer What's Going On, où il demande ce qui arrive à son pays. Personne ne remplacera ces voix.", pic: "gare"},
      {p: "George Clinton, ancien coiffeur du New Jersey, s'est installé à Detroit. Avec Parliament et Funkadelic, il invente un funk qui descend d'une soucoupe volante, avec des bottes argentées et des basses énormes. Pour des enfants qui voient leur rue se vider, l'espace devient un endroit où l'on aurait sa place."},
      {who: "Berry Gordy", role: "Fondateur de Motown", p: "Son départ laisse un silence. À la place, il reste la radio, des caves de pavillons, et des enfants qui entendent parler de robots. Dans les usines, les premiers bras mécaniques remplacent des hommes. Le futur est arrivé à Detroit plus tôt qu'ailleurs, et il n'a pas l'air gentil. Un adolescent peut avoir peur des machines, ou vouloir apprendre à leur parler."},
      {note: "La beauté du répétitif", p: "Une chaîne répète le même geste toute la journée. On peut trouver cela horrible. On peut aussi y entendre un rythme. Quand la techno arrivera, beaucoup y reconnaîtront le bruit des ateliers où travaillaient leurs parents. Ferme les yeux près d'une photocopieuse, d'un train ou d'une machine à laver. Au bout d'une minute, ton oreille invente une mélodie. C'est exactement ce que feront, plus tard, des adolescents de la région.", pic: "vuerouge"}
    ],
    keep: ["Detroit vit de l'automobile, et ses ouvriers noirs forment une classe moyenne rare.", "Après 1967, la ville se vide, et Motown s'en va."],
    next: "Les parents travaillent à la chaîne, et les enfants ont une chambre à eux, un vélo et du temps. À une demi-heure de là, au bord d'un lac, il ne se passe rien. Sauf le soir, à la radio, quand un inconnu demande d'allumer les phares."
  },
  belleville: {
    when: "1977-1984", place: "Belleville, Michigan", title: "Le vaisseau se pose à dix heures",
    here: "Belleville, 1980. Une petite ville au bord d'un lac, à une demi-heure de Detroit. Un adolescent est couché dans le noir, la radio contre l'oreille. Ce soir encore, le vaisseau va se poser.", open: "rue",
    story: [
      {h: "The Electrifying Mojo"},
      {p: "Chaque soir, un animateur mystérieux annonce l'atterrissage du vaisseau-mère. Il demande aux auditeurs d'allumer leurs phares pour le guider. Puis il passe ce qu'il veut : Prince, Parliament, les B-52's, et des disques entiers de Kraftwerk. Personne ne connaît son visage. Il lui arrive de passer un album entier sans dire un mot, puis de lire un poème.", pic: "kraft"},
      {p: "Une radio noire qui passe quatre Allemands en cravate, sans demander l'avis de personne : c'est l'école de toute une génération. Sur les autres stations, on range la musique par couleur de peau : le rock pour les uns, la soul pour les autres."},
      {h: "Trois au lycée"},
      {p: "Juan Atkins, Derrick May et Kevin Saunderson sont parmi les rares élèves noirs du lycée de Belleville. Ils jouent au football, échangent des cassettes et passent des nuits à imaginer à quoi pensait l'auteur d'un disque en le faisant. May et Saunderson se sont d'abord battus, à cause d'un pari sur un match. Ils sont devenus inséparables."},
      {who: "Juan Atkins", role: "Le parrain", pic: "atkins", p: "Il joue de la basse dans des garages, puis achète un synthétiseur. En 1981, il forme Cybotron avec Rick Davis, un vétéran du Viêt Nam passionné de science-fiction. Leur premier disque, Alleys of Your Mind, se vend à des milliers d'exemplaires dans la région, grâce à Mojo. Clear, en 1983, est encore plus net : une voix froide, une boucle, et le sentiment que quelqu'un vient de faire le ménage dans la musique."},
      {p: "Il a lu un livre d'Alvin Toffler sur le monde de demain, où l'on parle de rebelles de la technologie. Le mot lui reste. En 1984, Cybotron sort Techno City. Le livre s'appelle La Troisième Vague. Il annonce que l'ordinateur changera la vie autant que l'usine l'avait changée.", pic: "ms"},
      {p: "Des boîtes à rythmes japonaises, mal vendues, finissent chez les prêteurs sur gages. Elles ne sonnent pas comme de vraies batteries. C'est justement ce qui leur plaît. La TR-808 a une grosse caisse qui ronronne, et un claquement de mains qui ne ressemble à aucune main.", pic: "boites"},
      {p: "À Detroit même, des lycéens noirs louent des salles et organisent des fêtes très élégantes. On s'habille comme dans les magazines italiens, on danse sur de la disco européenne et des groupes anglais. L'une de ces fêtes s'appelle Charivari. En 1981, un groupe de jeunes, A Number of Names, en tire un disque : Sharevari."},
      {note: "Une musique sans ville", p: "Rien, à Belleville, ne ressemble à la techno. Un lac, des arbres, l'ennui. Le futur s'invente souvent là où il ne se passe rien. Pour danser, il faudrait une voiture et une heure de route. Alors on imagine la fête, dans une chambre, au casque, et on l'imagine beaucoup plus belle qu'elle n'est.", pic: "lac"}
    ],
    keep: ["L'animateur Mojo fait découvrir Kraftwerk et Prince aux jeunes de Detroit.", "Avec Cybotron, Juan Atkins pose les bases dès 1981."],
    next: "Trois amis ont maintenant des machines, des idées et un mot étrange dans la tête. Il leur manque des locaux. À Detroit, au milieu des années 1980, c'est justement la seule chose que l'on trouve partout, et pour presque rien."
  },
  techno: {
    when: "1985-1988", place: "Detroit, Eastern Market", title: "Le nouveau son de Detroit",
    here: "Londres, printemps 1988. Un disque doit sortir, il lui faut un titre. On hésite avec house music de Detroit. Juan Atkins secoue la tête : non, nous, on appelle ça techno.", open: "market",
    story: [
      {h: "Trois bureaux dans la même rue"},
      {p: "En 1985, Atkins crée sa marque, Metroplex, et signe Model 500. May fonde Transmat, Saunderson KMS. Ils s'installent côte à côte près du marché couvert, dans des locaux que plus personne ne loue. On presse, on colle, on livre soi-même. On surnommera ce bout de rue Techno Boulevard. L'odeur est celle des fruits et de la viande du marché."},
      {p: "Le premier disque de Metroplex s'appelle No UFO's. Une voix sans émotion y parle de soucoupes volantes et d'espoir perdu, sur un rythme sec comme une porte qui claque."},
      {p: "Un petit clavier Yamaha bon marché fait presque toutes les basses. Il est assez petit pour tenir sur les genoux, et il marche avec des piles.", pic: "fm"},
      {who: "Derrick May", role: "L'innovateur", pic: "may", p: "Sa mère habite Chicago. Il y découvre les clubs où l'on danse sur des boîtes à rythmes, et comprend ce qui manque à Detroit : des corps. En 1987, à partir d'un morceau de piano de son ami Michael James, il fabrique Strings of Life. Pas de basse, des violons affolés. Les danseurs lèvent les bras. Il vend aussi une boîte à rythmes à Frankie Knuckles, le DJ de Chicago. Les deux villes se prêtent leurs outils, puis se disputent pour savoir qui a commencé."},
      {p: "May a trouvé la formule la plus célèbre pour décrire cette musique : George Clinton et Kraftwerk enfermés dans un ascenseur, avec un synthétiseur pour seule compagnie."},
      {h: "Le tube"},
      {p: "Kevin Saunderson, ancien joueur de football universitaire, rencontre la chanteuse Paris Grey. Ensemble, ils sont Inner City. Big Fun, en 1988, entre dans les classements de toute l'Europe. Good Life suit tout de suite après. Là où ses amis préfèrent les machines seules, Saunderson aime qu'une femme chante la joie par-dessus.", pic: "saunderson"},
      {p: "La même année, un Anglais, Neil Rushton, réunit ces inconnus sur une compilation : Techno! The New Dance Sound of Detroit. Le genre a un nom. Un magazine anglais envoie un journaliste sur place. Il cherche une ville du futur, et trouve des parkings vides, des immeubles fermés, et trois garçons très polis qui parlent de robots. À Londres, on adore l'histoire. À Detroit, la plupart des voisins ne savent même pas que ces disques existent.", pic: "neuf"},
      {note: "Le quatrième homme", p: "Eddie Fowlkes, dit Flashin', était là aussi, avec son propre disque dès 1986. Mais il ne venait pas du lycée de Belleville. La légende adore les trios, et elle l'a longtemps oublié. Quand on te raconte qu'ils étaient trois, demande toujours s'il n'y avait pas un quatrième. Il y en a presque toujours un, et il a souvent une bonne histoire à raconter."}
    ],
    keep: ["Atkins, May et Saunderson créent chacun leur marque, dans la même rue.", "En 1988, une compilation anglaise donne son nom à la techno."],
    next: "L'Europe leur ouvre grand les bras, et les contrats arrivent. Certains se méfient. Dans une ville où l'on a déjà vu partir Motown avec ses vedettes, deux musiciens décident de ne montrer ni leur visage ni leur prix."
  },
  resistance: {
    when: "1989-1994", place: "Detroit, Berlin", title: "Sans visage",
    here: "Berlin, mars 1991. On descend un escalier, puis un autre. Derrière une grille rouillée, l'ancienne chambre forte d'un grand magasin. Des centaines de coffres éventrés, de la fumée, et une musique venue de Detroit.", open: "tresor",
    story: [
      {h: "Fermé pour cause de légende"},
      {p: "Au Music Institute, sur Broadway, on dansait sans alcool jusqu'à l'aube. Le club n'a tenu qu'un peu plus d'un an. On dit que le dernier disque, une nuit de novembre 1989, s'est mêlé aux cloches de la ville. Derrick May y jouait le vendredi. Il n'y avait presque pas de lumière, et l'on venait pour danser, pas pour se montrer.", pic: "broadway"},
      {h: "Underground Resistance"},
      {who: "Mad Mike Banks", role: "Musicien et fondateur, avec Jeff Mills", pic: "ur", p: "Il refuse les photos et les interviews, et joue le visage couvert. Ses disques sortent sans portrait, avec des messages gravés dans la cire. Pour lui, les grandes maisons de disques volent les musiciens noirs depuis toujours. Autant ne rien leur montrer. Un de leurs disques, en 1992, s'appelle Message to the Majors. Tout est dit dès l'étiquette. L'argent des concerts sert à payer le loyer, les machines et parfois les cours de musique des enfants du quartier. Tout le monde se connaît."},
      {p: "Jeff Mills, dit le Sorcier, mixait à la radio à une vitesse folle, avec trois platines. Robert Hood les rejoint, puis invente la techno minimale : presque rien, mais au millimètre. Son disque Minimal Nation, en 1994, sert encore de modèle à des milliers de producteurs.", pic: "mills"},
      {h: "La chambre forte"},
      {p: "Le mur vient de tomber. À Berlin-Est, des bâtiments n'ont plus de propriétaire. Le club Tresor, le coffre en allemand, ouvre dans les sous-sols d'un magasin détruit. Son premier disque vient de Detroit. Son fondateur, Dimitri Hegemann, avait trouvé l'endroit presque par hasard, en cherchant un local avec des amis. L'air y était si humide que l'eau coulait des murs."},
      {p: "Les musiciens américains n'en reviennent pas : ici, des jeunes Blancs et des ouvriers de l'Est dansent sur leurs machines comme si leur vie en dépendait. Jeff Mills et Blake Baxter y vivront un temps. Deux villes blessées se sont reconnues : l'une avait perdu ses usines, l'autre venait de perdre un mur.", pic: "porte"},
      {p: "En face de Detroit, de l'autre côté du fleuve, il y a le Canada. Richie Hawtin traverse le pont chaque week-end et lance sa marque, Plus 8, en 1990. Son père travaille sur les robots de General Motors. À la maison, on parle de circuits à table.", pic: "hawtin"},
      {note: "Le peuple sous la mer", p: "Le duo Drexciya imagine un pays sous l'Atlantique. Ses habitants sont les enfants des femmes enceintes jetées des bateaux d'esclaves, nés en sachant respirer dans l'eau. Aucune parole sur les disques : tout est dans les pochettes et les titres. Les deux musiciens, James Stinson et Gerald Donald, ont longtemps caché leurs noms. Des bandes dessinées et des musées racontent aujourd'hui cette légende."}
    ],
    keep: ["Underground Resistance fait de la techno une musique de combat, sans visage.", "À Berlin, le Tresor adopte Detroit au lendemain de la chute du Mur."],
    next: "À Berlin, on danse dans les ruines d'une guerre. À Detroit, il suffit de regarder autour de soi pour trouver des ruines aussi grandes. La plus belle est une ancienne usine de voitures de luxe, longue comme un quartier."
  },
  ruines: {
    when: "1995-1999", place: "Detroit, est de la ville", title: "Danser chez Packard",
    here: "Detroit, une nuit de 1995. Une usine d'automobiles fermée depuis trente-sept ans, sans vitres ni électricité. Un générateur ronronne. Quelqu'un a branché une sono et une seule lampe rouge.", open: "interieur",
    story: [
      {h: "Fêtes interdites"},
      {p: "L'usine Packard s'étire sur plus d'un kilomètre. Dans les années 1990, on y organise des fêtes secrètes. L'adresse circule au dernier moment. Il fait un froid terrible. La musique semble sortir du béton. Richie Hawtin, venu du Canada, y organise des nuits presque sans lumière.", pic: "packard"},
      {p: "Quelques années plus tôt, des ouvriers y montaient des moteurs. Maintenant, leurs petits-enfants y dansent sur des machines. La police finit parfois par arriver, et renvoie tout le monde sous la neige."},
      {h: "La deuxième vague"},
      {who: "Carl Craig", role: "Le peintre", pic: "craig", p: "Son cousin éclairait des fêtes, et l'a emmené tout jeune. Élève de Derrick May, il crée Planet E en 1991. Il aime le jazz, la lenteur, les accidents. En 1992, son morceau Bug in the Bassbin, joué trop vite par des Anglais, contribue à la naissance de la drum and bass. En 1997, il sort More Songs About Food and Revolutionary Art, un disque de techno que l'on peut écouter assis, avec un thé. Plus tard, il retravaillera des enregistrements d'orchestre, dont le Boléro de Ravel."},
      {p: "Kelli Hand crée sa propre marque dès 1990, dans un milieu où l'on demandait aux femmes d'attendre au vestiaire. En 2017, le conseil municipal la nomme première dame de Detroit. Elle meurt quatre ans plus tard.", pic: "hand"},
      {p: "Jeff Mills, sur son propre label, publie The Bells en 1997. Une cloche, une grosse caisse, presque rien d'autre. Trente ans après, il suffit des premières notes pour que toute une salle lève la tête."},
      {h: "Ceux qui ralentissent"},
      {p: "Moodymann passe ses disques derrière un drap ou un rideau, et parle au public avec une voix de velours. Il échantillonne le gospel, la soul, les bruits de la rue. Pour lui, la ville est noire et sa musique aussi, et il tient à le rappeler. Il organise aussi de grandes fêtes en patins à roulettes, une vieille tradition des familles noires de la ville.", pic: "moody"},
      {p: "Theo Parrish, venu de Chicago, joue pendant des heures en tournant les boutons comme un sculpteur. Une nuit avec lui peut aller du gospel au jazz le plus libre, puis revenir à la techno sans que personne ait vu la porte. Il refuse d'annoncer son programme, et les habitués ne le demandent plus.", pic: "parrish"},
      {note: "Le jaguar", p: "En 1999, DJ Rolando, d'Underground Resistance, sort Knights of the Jaguar, un titre magnifique aux couleurs latines. La branche allemande de Sony en publie une copie sans permission. Des fans du monde entier protestent, et la copie est retirée. Mad Mike, lui, ne fait aucun commentaire. Son label ressort le morceau, avec le bon nom dessus. La petite marque a gagné contre la grande."}
    ],
    keep: ["Dans l'usine Packard abandonnée, la jeunesse de Detroit organise ses fêtes.", "Carl Craig, Moodymann et Theo Parrish ramènent le jazz, la soul et la lenteur."],
    next: "La techno de Detroit remplit des salles à Londres, à Tokyo et à Berlin. Chez elle, elle se cache toujours dans des hangars. Quelques têtus demandent alors à la mairie ce que personne n'avait osé demander : la plus belle place de la ville."
  },
  festival: {
    when: "2000-2012", place: "Detroit, Hart Plaza", title: "Enfin prophètes",
    here: "Detroit, mai 2000. Au bord du fleuve, une place de béton entre les tours. Des familles avec des poussettes, des Allemands, des grands-mères sous des parapluies. Et une musique que la ville avait inventée sans le savoir.", open: "place",
    story: [
      {h: "Un million, peut-être"},
      {p: "Pour la première fois, Detroit fête sa techno en plein centre, et c'est gratuit. Carl Craig choisit les artistes. Les organisateurs annoncent un million d'entrées en trois jours. Personne n'a vraiment compté. Tout le monde a pleuré. De l'autre côté de l'eau, c'est le Canada, et l'on y entend les basses."},
      {p: "L'année suivante, il est renvoyé, et des affiches de soutien couvrent la ville. Le festival change de nom et de patron plusieurs fois. Il existe toujours, sous le nom de Movement.", pic: "nuit"},
      {who: "Kevin Saunderson", role: "Un festival en famille", pic: "kevin", p: "En 2003 et 2004, May et Saunderson prennent le relais et y laissent beaucoup d'argent. Mais la place est pleine. Plus tard, les fils de Saunderson mixeront à leur tour. À Detroit, la techno est devenue un métier que l'on transmet. À partir de 2005, l'entrée devient payante, et la fête trouve son équilibre. Trois jours par an, l'aéroport et les hôtels se remplissent de gens qui savent parfaitement où ils vont."},
      {h: "Au musée"},
      {p: "Jeff Mills compose pour de vieux films muets, puis avec un orchestre symphonique, au pont du Gard, en 2005. La France le décore. Il raconte des voyages dans l'espace, toujours en costume. L'un de ces films est Metropolis, de Fritz Lang, tourné dans les années 1920. On y voit une ville divisée en deux, des ouvriers épuisés et une femme-robot. Mills n'a presque pas besoin d'inventer : c'est son histoire.", pic: "millsfr"},
      {p: "Juan Atkins rejoue ses morceaux de 1985 sous le nom de Model 500. Ils n'ont pas pris une ride. Cette fois, ils sont quatre sur scène, avec de vrais claviers et des lunettes noires.", pic: "model"},
      {p: "Robert Hood, lui, est devenu pasteur. Sous le nom de Floorplan, il glisse des voix de gospel dans une techno très dure, et des clubs entiers chantent des prières à cinq heures du matin. Sa fille Lyric le rejoindra aux platines."},
      {h: "La ville autour"},
      {p: "Pendant ce temps, Detroit continue de se vider. Des quartiers entiers redeviennent des prairies. Un artiste, Tyree Guyton, couvre les maisons vides de sa rue de poupées et de points de couleur. On vient les voir du monde entier. À la même époque, Eminem fait connaître une autre route de Detroit, 8 Mile, avec un film. Deux musiques, deux publics, et la même ville à raconter, avec ses maisons vides et son orgueil.", pic: "maison"},
      {note: "Entrée discrète", p: "Underground Resistance a son immeuble, avec un petit musée à l'étage, Exhibit 3000. Il faut écrire avant de venir. Une machine à écrire, des boîtes à rythmes, des lettres de fans : trente ans de futur sur des étagères."}
    ],
    keep: ["En 2000, Detroit offre enfin un festival gratuit à sa propre musique.", "Jeff Mills emmène la techno dans les cinémas et les orchestres."],
    next: "Le festival va bien, et la ville va de plus en plus mal. Les lampadaires ne s'allument plus dans des quartiers entiers. En 2013, Detroit doit annoncer au monde qu'elle ne peut plus payer."
  },
  aujourdhui: {
    when: "Depuis 2013", place: "Detroit", title: "La gare a rouvert",
    here: "Detroit, juin 2024. La gare fermée depuis trente-six ans rallume ses lustres. Des anciens touchent les murs. Au printemps, sur la place, les basses ont repris, comme chaque année.", open: "skyline",
    story: [
      {h: "Faillite et retour"},
      {p: "En juillet 2013, Detroit se déclare en faillite. C'est la plus grosse jamais déposée par une ville américaine. On parle même de vendre les tableaux du musée pour payer les dettes. Des habitants plantent des potagers, rachètent des maisons, ouvrent des studios. Des fondations réunissent finalement l'argent, et les tableaux restent accrochés.", pic: "ruine"},
      {p: "Dix ans plus tard, la ville gagne de nouveau des habitants, pour la première fois depuis les années 1950. C'est peu, mais la courbe a changé de sens. Ford a restauré la gare. Pour l'ouverture, un grand concert réunit devant les portes Diana Ross, Eminem et Jack White, tous liés à la ville.", pic: "tour"},
      {h: "Les anciens et les jeunes"},
      {p: "DJ Minx a fondé en 1996 un collectif de femmes, Women on Wax. Après trente ans de métier, elle joue enfin en tête d'affiche, à Detroit comme en Europe. Elle a eu envie de mixer en dansant au Music Institute, à la fin des années 1980.", pic: "minx"},
      {p: "Theo Parrish continue d'ouvrir ses nuits avec du jazz. Des jeunes groupes comme HiTech mélangent la techno, le rap et la ghettotech, une version très rapide et très insolente du son local. Omar-S a longtemps travaillé chez Ford, et il presse encore ses disques lui-même, sur son propre label.", pic: "theo"},
      {p: "En 2024, l'Allemagne inscrit la techno de Berlin à son patrimoine culturel. Des danseurs applaudissent. À Detroit, on rappelle avec un sourire que les Berlinois l'ont apprise ici, d'invités qui dormaient sur leurs canapés."},
      {h: "Adieu au parrain"},
      {who: "Juan Atkins", role: "1962-2026", pic: "juan", p: "Il meurt le 31 octobre 2026, à 64 ans. Quarante-cinq ans plus tôt, dans une chambre de banlieue, il cherchait déjà ce que l'homme et la machine pouvaient faire ensemble. Aujourd'hui, tout le monde se pose la question. Lui avait commencé par danser. Ses amis l'appelaient le parrain, ou l'initiateur. Sans lui, le mot même n'existerait pas pour cette musique. La ville entière lui dit merci."},
      {p: "Derrick May et Kevin Saunderson restent les derniers témoins des nuits de Belleville. Autour d'eux, on compte déjà trois générations. Les plus jeunes n'ont jamais vu une chaîne de montage, mais ils en connaissent le rythme. Le reste s'apprend.", pic: "mayau"},
      {p: "Chaque dernier week-end de mai, la place au bord du fleuve se remplit encore. On y voit des enfants avec un casque sur les oreilles, des couples de 70 ans, et des visiteurs venus d'Allemagne ou du Japon comme on va en pèlerinage."},
      {note: "Une musique noire", p: "Demande autour de toi d'où vient la techno. Beaucoup répondront Berlin. C'est faux, et tu peux maintenant raconter la vraie histoire : trois lycéens noirs du Michigan, une radio, un lac."}
    ],
    keep: ["Detroit, en faillite en 2013, reprend vie, et sa gare rouvre en 2024.", "Juan Atkins, l'inventeur, meurt en 2026."]
  }
};
