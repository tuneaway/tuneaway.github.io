/* Disco, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : The Loft, Stonewall riots, Soul Makossa, Eddie Kendricks, Earl Young, TSOP, Tom Moulton, Ten Percent, Donna Summer, I Feel Love, Cerrone, Saturday Night Fever, Studio 54, Le Freak, Y.M.C.A., In the Navy, Disco Demolition Night, Rapper's Delight, I'm Coming Out, Paradise Garage, Patrick Cowley, Sylvester, The Warehouse, J'attendrai, I Will Survive, Get Lucky, Future Nostalgia, About Damn Time. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  loft: {
    when: "1970-1973", place: "New York", title: "Une fête dans un appartement",
    here: "New York, février 1970. Dans cette ville, deux hommes qui dansent ensemble risquent encore d'être arrêtés. Danser librement, il faut le faire chez soi.", open: "stonewall",
    story: [
      {h: "Une invitation dans la boîte aux lettres"},
      {p: "Le soir de la Saint-Valentin, David Mancuso ouvre la porte de son appartement, un ancien atelier de Manhattan. Sur l'invitation, il a écrit : Love Saves the Day, l'amour sauve la journée. On ne vend rien, pas même à boire. On vient entre amis, noirs, blancs, latinos, gays ou non, et on danse jusqu'au matin. Il ne se dit pas DJ. Pour lui, il reçoit, comme on reçoit des amis, avec des ballons au plafond et des fruits sur une table."},
      {p: "Huit mois plus tôt, en juin 1969, la police a fait une descente au Stonewall Inn, un bar gay du quartier. Cette fois, les clients se sont défendus, plusieurs nuits de suite. Quelque chose a changé dans la ville. Les gens veulent un endroit à eux."},
      {p: "Mancuso soigne le son comme personne. Il passe les disques en entier, sans parler, et choisit l'ordre pour raconter une histoire. Son appartement prend un nom : le Loft. D'autres salles l'imitent bientôt. La boule à facettes, qu'on accrochait déjà dans les dancings des années 1920, retrouve du travail. Un seul projecteur, des centaines de petits miroirs, et toute la pièce se met à tourner.", pic: "boule"},
      {h: "Le disque que personne n'avait"},
      {who: "Manu Dibango", role: "Saxophoniste camerounais, installé à Paris", pic: "dibango", p: "En 1972, il enregistre un hymne de football. Au dos du disque, il met un autre morceau, Soul Makossa. David Mancuso en trouve un exemplaire à Brooklyn, dans une boutique antillaise. Il le passe au Loft, et tout le monde le veut. Le disque est introuvable, alors des musiciens de New York se dépêchent d'en faire des copies."},
      {note: "Mama-ko, mama-sa", p: "Le refrain de Soul Makossa joue avec un mot du Cameroun, makossa, le nom d'une danse de Douala. Dix ans plus tard, Michael Jackson reprend ces syllabes dans une chanson. Manu Dibango réclame ses droits, et obtient de l'argent. Un air d'Afrique a fait le tour du monde sans que personne demande la permission."},
      {p: "La même année, l'ancien chanteur des Temptations, Eddie Kendricks, sort un morceau de plus de sept minutes. La musique s'arrête presque, puis revient instrument par instrument. À la radio, c'est trop long. Sur la piste, c'est parfait. Le chanteur, lui, reste presque sans voix au milieu de l'orage, puis repart de plus belle.", pic: "kendricks"},
      {note: "Une nouvelle façon de réussir", p: "Avant, un disque devait passer à la radio pour devenir un tube. Désormais, il peut naître dans une salle obscure, parce que des danseurs le réclament au magasin le lendemain."},
      {h: "Deux platines au lieu d'une"},
      {p: "Dans une autre salle, le Sanctuary, une ancienne église, Francis Grasso fait autre chose encore. Avec un casque sur une oreille, il cale un disque sur le rythme du précédent et passe de l'un à l'autre sans trou. Les danseurs ne savent plus où finit une chanson. Le métier de DJ vient de changer."}
    ],
    keep: ["Le disco naît chez des gens qui n'étaient les bienvenus nulle part ailleurs.", "Ce sont les danseurs, et non la radio, qui choisissent les tubes."],
    next: "Les danseurs ont leurs salles, et leur façon de choisir les tubes. Il leur manque un rythme fait exprès pour eux. À Philadelphie, un batteur le joue déjà, sans se douter de ce qu'il déclenche."
  },
  philly: {
    when: "1974-1976", place: "Philadelphie, New York", title: "Un batteur, des violons, douze pouces",
    here: "Philadelphie, 1974. Dans un studio de la ville, un batteur frappe la grosse caisse à chaque temps, et ouvre sa cymbale entre les coups.", open: "ojays",
    story: [
      {h: "Boum, tchi, boum, tchi"},
      {p: "Ce batteur s'appelle Earl Young. En 1973, sur The Love I Lost, il joue une grosse caisse régulière comme un pas de marche. Avec la cymbale qui respire entre deux coups, le corps comprend tout de suite. Ce rythme fera danser la planète. Avant lui, la grosse caisse marquait surtout certains temps. Chez lui, elle marque tout, et la danse n'a plus besoin de réfléchir."},
      {p: "Autour de lui, des dizaines de musiciens forment l'orchestre du studio. En 1974, ils enregistrent avec les Three Degrees le générique d'une émission de danse, Soul Train. Il devient numéro un aux États-Unis. La grande photo montre l'émission. Les O'Jays y chantent Love Train, le train de l'amour, où l'on invite tous les pays du monde à monter.", pic: "degrees"},
      {p: "En Californie, Barry White ajoute des violons par vagues entières. Son Love's Theme n'a pas de paroles. Lui aussi arrive en tête des ventes, au début de 1974, porté par les clubs. Il parle plus qu'il ne chante, d'une voix si grave que les haut-parleurs vibrent.", pic: "white"},
      {h: "Ne plus jamais s'arrêter"},
      {note: "Pourquoi ça marche ?", p: "Un rythme de disco tourne autour de cent vingt battements par minute. C'est à peu près deux fois ton cœur au repos, et c'est la vitesse d'une marche rapide. Le corps n'a rien à apprendre : il sait déjà faire."},
      {who: "Tom Moulton", role: "L'homme qui rallonge les chansons", p: "Il remarque que les danseurs s'arrêtent à la fin de chaque morceau. Alors il découpe des bandes et rallonge les passages qui font bouger. En 1975, sur un album de Gloria Gaynor, il colle trois titres ensemble : une face entière de danse sans un silence. Le mot n'existe pas encore, mais il vient d'inventer un métier : celui qui retravaille une chanson pour la piste."},
      {p: "Gloria Gaynor devient la première reine des clubs. Never Can Say Goodbye n'avait jamais été jouée aussi vite, ni aussi longtemps. Elle reprend là une chanson douce des Jackson 5, et en fait une course.", pic: "gaynor"},
      {p: "Il manque un disque assez grand pour ces longues versions. On prend un 33 tours, on y grave un seul morceau, avec des sillons larges et un son énorme. En 1976, Ten Percent est le premier disque de ce genre vendu au public. On l'appelle le maxi, et les DJ l'utilisent toujours. L'idée est née par hasard. Un jour, Tom Moulton n'avait plus de petit disque pour un essai. On a gravé sa chanson sur un grand. Le volume l'a stupéfié.", pic: "etiquette"},
      {note: "Le mot remix", p: "Refaire une chanson déjà enregistrée, en gardant la voix et en changeant le reste, est une idée de cette époque. Avant le disco, un disque était fini le jour où il sortait."},
      {p: "Les O'Jays montrent bien ce son : des violons, des cuivres, une basse ronde et des paroles qui, parfois, dénoncent la trahison et la pauvreté. On danse, mais on n'est pas obligé d'oublier.", pic: "kendricks2"}
    ],
    keep: ["La grosse caisse à chaque temps vient de la soul de Philadelphie.", "Le remix et le maxi sont inventés pour une seule raison : que la danse ne s'arrête pas."],
    next: "De l'autre côté de l'océan, un producteur italien écoute ces violons et cette grosse caisse infatigable. Il se pose une question : et si l'on enlevait les violons, le batteur, et tout le reste ?"
  },
  machine: {
    when: "1977", place: "Munich, Paris", title: "La chanson venue du futur",
    here: "Munich, 1977. Dans un studio, il n'y a ni violons ni batteur. Il y a une chanteuse américaine et une armoire pleine de câbles.", open: "moog",
    story: [
      {h: "Une voix et une machine"},
      {p: "Donna Summer vit en Allemagne depuis des années. Deux ans plus tôt, elle a enregistré une chanson qu'elle murmure plus qu'elle ne la chante. Un patron de disques américain l'a passée à une fête, chez lui. Ses invités la voulaient encore et encore, alors il en a demandé une version de dix-sept minutes.", pic: "summer77"},
      {p: "Née à Boston, dans une famille très croyante, elle a appris à chanter à l'église. Le disco en fait une reine, un rôle qui la gêne longtemps.", pic: "summer77b"},
      {who: "Giorgio Moroder", role: "Producteur italien, installé à Munich", pic: "moroder", p: "Avec son complice Pete Bellotte, il prépare un album qui voyage d'une époque à l'autre. Pour le dernier titre, il faut un son du futur. Il décide de tout faire avec un synthétiseur."},
      {p: "L'appareil est un Moog modulaire, une machine rare, chère, qui se désaccorde sans arrêt. Il faut enregistrer par petits bouts de quelques secondes. Seule la grosse caisse est jouée par un humain, car le Moog n'arrive pas à en faire une assez solide."},
      {p: "Le morceau s'appelle I Feel Love. Pas de refrain compliqué, une seule pulsation qui tourne, et cette voix qui flotte au-dessus. À Berlin, le musicien Brian Eno le fait écouter à David Bowie en lui disant qu'il vient d'entendre le son de l'avenir. Il a raison : la techno, la house et une bonne partie de la pop viendront de là. Le plus étonnant, c'est la basse : chaque note est aussitôt répétée par un écho, une fois à gauche, une fois à droite. On a l'impression de courir au milieu d'une machine."},
      {h: "L'Europe entre dans la danse"},
      {p: "À Paris, un batteur nommé Cerrone met la grosse caisse plus fort que tout le reste. En septembre 1977, il sort Supernature, une chanson où la nature se venge des produits chimiques. Le disco peut donc aussi parler d'écologie. Un autre Français, Didier Marouani, lance la même année Magic Fly avec le groupe Space, casques de cosmonaute sur la tête."},
      {p: "La mannequin jamaïcaine Grace Jones devient chanteuse la même année. Elle reprend La Vie en rose, de Piaf, sur un rythme de club. Avec elle, le disco devient aussi une affaire d'allure : une coupe de cheveux, une épaule, un regard. Elle posera pour les plus grands photographes, et fera peur à quelques présentateurs de télévision.", pic: "jones"},
      {p: "À la télévision européenne, on voit partout Amanda Lear et sa voix très grave. Elle a été l'amie du peintre Salvador Dalí avant de devenir une vedette du disco.", pic: "lear"},
      {note: "Du disco à la française", p: "En France, Dalida ouvre la voie dès 1976 avec J'attendrai, une vieille chanson habillée pour la danse. Le Suisse Patrick Juvet, Sheila et bien d'autres suivent.", pic: "juvet"}
    ],
    keep: ["En 1977, I Feel Love est faite presque entièrement par une machine : la musique électronique de danse commence.", "Le disco devient européen, avec Munich et Paris comme capitales."],
    next: "Une machine à Munich, une grosse caisse à Paris, des clubs à New York : tout est prêt, mais le grand public ne regarde pas encore. Il suffira d'un pot de peinture à la main et d'un costume blanc."
  },
  fievre: {
    when: "1978", place: "Brooklyn, Manhattan", title: "Tout le monde a la fièvre",
    here: "Hiver 1978. Dans les cinémas du monde entier, un vendeur de peinture de Brooklyn traverse la rue en balançant les épaules.", open: "liberte",
    story: [
      {h: "Un film tiré d'un faux reportage"},
      {p: "La ville du film n'a rien d'un décor de rêve. New York est ruinée, sale et dangereuse. À l'été 1977, une panne de courant l'a plongée dans le noir et des magasins ont été pillés. Danser le samedi n'est pas un luxe : c'est ce qui permet de tenir la semaine.", pic: "ny77"},
      {p: "John Travolta a 23 ans. Il a répété ses pas pendant des mois. Saturday Night Fever raconte un garçon qui s'ennuie toute la semaine et devient un roi le samedi soir. Le film s'inspire d'un article de magazine de 1976. Son auteur, Nik Cohn, avouera bien plus tard qu'il l'avait presque entièrement inventé.", pic: "travolta"},
      {p: "Les Bee Gees écrivent leurs chansons en quelques jours, enfermés dans un château près de Paris, à Hérouville. Ils n'ont pas lu le scénario. Au Royaume-Uni, l'album reste numéro un pendant dix-huit semaines. Pour Stayin' Alive, leur batteur doit partir en urgence. Alors on découpe un petit bout de bande où il joue, on le colle en boucle, et la chanson entière marche dessus. C'est l'une des premières boucles de batterie de la pop.", pic: "beegees"},
      {h: "La porte la plus dure de New York"},
      {p: "Un ancien studio de télévision ouvre en avril 1977 au 254 de la 54e rue Ouest. Dehors, des centaines de gens supplient qu'on les laisse entrer. Dedans, on croise Andy Warhol, Liza Minnelli ou Michael Jackson. Le Loft accueillait ceux que l'on refusait. Le Studio 54, lui, est célèbre pour ceux qu'il refuse. Le décor change chaque soir. Sur la grande photo, une statue de la Liberté dont les yeux sont des gyrophares.", pic: "studio54"},
      {who: "Nile Rodgers et Bernard Edwards", role: "Le guitariste et le bassiste de Chic", pic: "chic", p: "Le soir du Nouvel An 1977, Grace Jones les invite au Studio 54. Le portier ne les laisse pas passer. Furieux, ils rentrent chez eux et composent une chanson pour l'insulter. Ils remplacent le gros mot par Freak out ! Le Freak se vend à des millions d'exemplaires."},
      {h: "Un uniforme pour chacun"},
      {p: "Un policier, un cow-boy, un ouvrier, un Indien : les Village People jouent avec les costumes de la virilité américaine. Leur Y.M.C.A. parle d'un foyer pour jeunes hommes. Beaucoup de gens l'ont chantée sans remarquer le clin d'œil aux clubs gays.", pic: "village"},
      {p: "Le foyer existe vraiment. On y dormait pour pas cher, on y faisait du sport, et on y rencontrait du monde.", pic: "ymca"},
      {note: "La marine américaine se fait avoir", p: "En 1979, la marine prête une vraie frégate, à San Diego, pour tourner le clip de In the Navy. Elle voulait en faire une publicité de recrutement. Finalement, elle préfère ne pas s'en servir.", pic: "navy"},
      {h: "Une voix d'ange à San Francisco"},
      {p: "En Californie, Sylvester chante en robe et en paillettes, avec une voix très haute apprise à l'église. You Make Me Feel sort en 1978. Il y dit qu'on le fait se sentir vrai. Pour des milliers de gens qui se cachent toute la semaine, ce mot compte plus que tous les autres."}
    ],
    keep: ["Un film et un album font du disco la musique de tout le monde.", "En devenant à la mode, il s'éloigne des gens qui l'ont inventé."],
    next: "Quand une musique est partout, elle finit par agacer. Des stations de rock passent au disco du jour au lendemain et renvoient leurs animateurs. À Chicago, l'un d'eux a perdu sa place, et il a une idée."
  },
  rejet: {
    when: "1979-1981", place: "Chicago, New York", title: "La nuit où on a brûlé les disques",
    here: "Chicago, 12 juillet 1979. Il y a match de baseball, mais une bonne partie de la foule n'est pas venue pour le baseball.", open: "comiskey",
    story: [
      {h: "Quatre-vingt-dix-huit cents"},
      {p: "Un animateur de radio rock, Steve Dahl, a perdu son travail quand sa station est passée au disco. Il propose un jeu : l'entrée coûte 98 cents à ceux qui apportent un disque disco à détruire. Les organisateurs espéraient 20 000 personnes. Il en vient au moins 50 000. La veille encore, les joueurs jouaient devant des gradins à moitié vides.", pic: "stade"},
      {p: "Entre les deux matchs, on fait sauter une caisse de disques au milieu du terrain. Des milliers de jeunes envahissent la pelouse, allument des feux, arrachent les bases. La police intervient. Le terrain est si abîmé que l'équipe de Chicago doit déclarer forfait pour le second match. Le stade a été démoli en 1991. De tous les matchs qu'il a connus, on parle encore de celui qui n'a pas été joué.", pic: "explosion"},
      {note: "De quoi avait-on peur ?", p: "Un placeur du stade, Vince Lawrence, un adolescent noir, remarque que beaucoup de disques apportés ne sont pas du disco, mais simplement des disques d'artistes noirs. Pour beaucoup de gens, cette colère visait aussi les Noirs et les gays. Steve Dahl a toujours répondu qu'il se moquait seulement d'une mode."},
      {h: "Le mot devient interdit"},
      {p: "En quelques mois, les maisons de disques changent de vocabulaire. On ne dit plus disco, on dit dance. Pourtant, cette année-là, les plus belles chansons sortent encore. Les stations de radio rechangent de programme, les clubs changent d'enseigne, et des musiciens qui remplissaient les salles n'ont plus de contrat au printemps suivant."},
      {p: "Avec We Are Family, écrite et produite par Chic, les quatre sœurs de Sister Sledge font un hymne pour toutes les familles, même celles qu'on se choisit. On y entend une guitare qui tourne, une basse qui rebondit, et une phrase que tout le monde peut reprendre dès la première écoute.", pic: "sledge"},
      {who: "Gloria Gaynor", role: "Une face B devenue immortelle", pic: "gaynor12", p: "Sa maison de disques met I Will Survive au dos d'un 45 tours. Les DJ retournent le disque. En 1980, elle reçoit le Grammy du meilleur enregistrement disco. Il n'a été remis que cette seule année. La chanson raconte une femme quittée qui se relève. Bientôt, des malades, des minorités, des peuples entiers la chantent pour eux-mêmes."},
      {p: "En 1980, Diana Ross demande un album à Chic. Nile Rodgers a l'idée de I'm Coming Out après avoir croisé, dans un club, plusieurs hommes habillés en Diana Ross. À l'automne 1979 déjà, un groupe inconnu avait rappé sur la musique de leur Good Times : Rapper's Delight. Le hip-hop entrait dans les hit-parades sur une basse disco.", pic: "ross"},
      {note: "Une chute très rapide", p: "À l'été 1979, les six premières chansons du classement américain sont du disco. À la fin de septembre, il n'y en a plus dans les dix premières. Une mode peut mourir en un trimestre. Une musique, elle, déménage."}
    ],
    keep: ["Le 12 juillet 1979, la haine du disco devient un spectacle. Elle vise souvent les gens derrière la musique.", "Le mot disparaît, mais les musiciens et les danseurs continuent."],
    next: "Les projecteurs s'éteignent et les curieux rentrent chez eux. Restent ceux qui dansaient avant la mode. Ils retournent dans des entrepôts et des garages, et là, sans que personne regarde, ils inventent la suite."
  },
  heritage: {
    when: "1982-2000", place: "San Francisco, New York, Chicago", title: "Le disco change de nom et continue",
    here: "New York, 1982. Dans un ancien garage de King Street, on danse jusqu'au matin. À la radio, on dit que cette musique est morte.", open: "knuckles",
    story: [
      {h: "Le garage et l'entrepôt"},
      {p: "Au Paradise Garage, il n'y a pas d'alcool et pas de portier méprisant. Larry Levan y passe les disques comme on dit une messe. Il a appris en allant danser au Loft. Le lieu ouvre à la fin des années 1970 et ferme en 1987. On y vient pour lui, et l'on y vient aussi pour le son : il règle lui-même les haut-parleurs, parfois au milieu de la nuit, pendant que les gens dansent."},
      {who: "Frankie Knuckles", role: "L'ami d'enfance de Larry Levan", p: "En 1977, il quitte New York pour s'occuper d'un club de Chicago, le Warehouse. Quand les nouveaux disques de disco se font rares, il découpe les anciens, ajoute une boîte à rythmes et allonge les passages. Dans les magasins, les clients demandent la musique du Warehouse. On finit par dire house. Il aimait expliquer que la house, c'est la vengeance du disco."},
      {p: "Aujourd'hui, une rue de Chicago porte son nom. Le Warehouse était un ancien entrepôt, et on s'y rendait surtout entre hommes noirs et gays, comme au Loft. Rien n'avait changé, sauf la ville.", pic: "plaque"},
      {h: "San Francisco, vite et fort"},
      {p: "Patrick Cowley vient de la musique électronique. En allongeant I Feel Love jusqu'à presque seize minutes, il crée un disco très rapide, fait de machines. Avec le chanteur Sylvester, il signe Do Ya Wanna Funk en juillet 1982. Il meurt en novembre, à 32 ans. Il est l'une des premières victimes connues du sida dans la musique. On appellera ce son la hi-NRG, pour haute énergie. Il file à toute vitesse, sans un violon. Les clubs de Londres l'adoptent aussitôt.", pic: "cowley"},
      {p: "Sylvester meurt à son tour en 1988. Il laisse tout l'argent que ses chansons rapporteront à des associations de sa ville qui aident les malades. Le sida emporte une grande partie de ceux qui avaient fait le disco : des chanteurs, des DJ, des danseurs. La même année que sa mort, une chanson des Weather Girls, It's Raining Men, est devenue un hymne des clubs. Elles avaient été ses choristes.", pic: "feellove"},
      {h: "Des petits-enfants partout"},
      {p: "Chaka Khan, Madonna, puis toute la dance des années 1990 gardent la grosse caisse à chaque temps. Elle ne s'appelle plus disco, mais les danseurs, eux, ne s'y trompent pas.", pic: "chaka"},
      {note: "La boucle", p: "En France, dans les années 1990, de jeunes musiciens fouillent les bacs à disques usés. Ils prennent deux secondes d'un vieux morceau disco et les font tourner. C'est le début de la French Touch. Daft Punk en sera le visage, ou plutôt le casque. En 1998, trois musiciens parisiens réunis sous le nom de Stardust prennent quelques notes d'un disque de Chaka Khan et en font Music Sounds Better with You.", pic: "daft"}
    ],
    keep: ["La house, la hi-NRG et la French Touch sont du disco qui a changé de nom.", "Le sida a emporté une grande partie de la génération qui l'avait inventé."],
    next: "Pendant vingt ans, on a joué du disco sans prononcer son nom, comme un secret de famille. Il faudra un short doré, deux robots et une guitare blanche pour qu'il puisse de nouveau entrer par la grande porte."
  },
  aujourdhui: {
    when: "Depuis 2001", place: "Londres, Paris, Los Angeles", title: "La boule tourne encore",
    here: "Au début des années 2000, une chanteuse australienne en short doré remet des paillettes dans la pop. Personne n'ose encore dire le mot disco.", open: "chicnow",
    story: [
      {h: "Le retour discret"},
      {p: "Le short doré de Kylie Minogue, dans le clip de Spinning Around, venait d'un marché aux puces. On raconte qu'il a coûté 50 pence. Il est aujourd'hui conservé dans un musée, à Melbourne. Quelques mois plus tard, Can't Get You Out of My Head ajoute un la la la impossible à oublier, sur un rythme de machine qui doit beaucoup à Munich.", pic: "short"},
      {p: "L'Irlandaise Róisín Murphy fait un disco plus étrange, plein d'humour et de chapeaux impossibles. On danse, mais on sourit en coin.", pic: "murphy"},
      {note: "Un sample d'ABBA", p: "En 2005, Madonna veut emprunter quelques secondes de Gimme! Gimme! Gimme! à ABBA. Le groupe refuse presque toujours. Elle envoie quelqu'un à Stockholm avec une lettre et la chanson. Ils disent oui. Hung Up devient numéro un dans plus de quarante pays."},
      {h: "2013, l'année des robots"},
      {who: "Nile Rodgers", role: "La guitare de Chic, trente-cinq ans après", pic: "nile", p: "Il sort d'un cancer quand Daft Punk l'appelle. Pour Get Lucky, il joue comme en 1978, sur la même guitare blanche. La chanson fait le tour du monde. Sur le même album, Giorgio Moroder raconte sa vie au micro, et le morceau porte son nom. Les robots rendent leur dette. L'année suivante, l'album reçoit le Grammy de l'album de l'année, et Rodgers monte sur scène avec eux."},
      {h: "Danser dans sa cuisine"},
      {p: "Le 27 mars 2020, la moitié de la planète est enfermée chez elle. Dua Lipa sort ce jour-là Future Nostalgia, un album pour des pistes de danse qui sont toutes fermées. On danse dans les cuisines. Beaucoup d'artistes repoussent leur disque à plus tard. Le sien a fuité sur Internet : elle le sort en avance, en se demandant si c'est le bon moment pour faire danser.", pic: "dua"},
      {p: "La même année, Jessie Ware et Kylie Minogue publient aussi leur album disco. Celui de Kylie s'appelle simplement Disco. On y retrouve les chœurs, les cordes, les sourires, et même la boule. Personne ne se cache plus : le mot est imprimé en grand sur la pochette.", pic: "ware"},
      {p: "En 2022, Lizzo arrive numéro un aux États-Unis avec About Damn Time, une basse et une flûte que Chic n'aurait pas reniées. Elle a appris la flûte à l'école, et ne s'en sépare jamais. Sur scène, elle la joue en dansant, sans perdre le souffle.", pic: "lizzo"},
      {note: "Au patrimoine", p: "En 2016, la Bibliothèque du Congrès fait entrer I Will Survive dans les enregistrements à conserver pour toujours. La face B que personne ne voulait est rangée à côté des grands discours de l'histoire américaine. C'est aussi le cas d'I Feel Love, la chanson de la machine. Et chaque samedi, quelque part, une boule tourne au plafond d'une salle où des gens se sentent, pour quelques heures, à leur place."}
    ],
    keep: ["Le disco n'est plus une mode : c'est une langue que la pop parle tous les jours.", "Une musique née pour des gens mis à l'écart sert maintenant à réunir tout le monde."]
  }
};
