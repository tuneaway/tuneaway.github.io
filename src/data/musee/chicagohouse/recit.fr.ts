/* Chicago House, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : House music, Frankie Knuckles, The Warehouse, Ron Hardy, Disco Demolition Night, Jesse Saunders, Vince Lawrence, Hot Mix 5, Trax Records, Marshall Jefferson, Larry Heard, Jamie Principle, Phuture, Acid Tracks, Steve Silk Hurley, Farley Jackmaster Funk, Darryl Pandy, Second Summer of Love, The Haçienda, Crystal Waters, Cajmere, DJ Rashad, Honey Dijon, Renaissance. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  warehouse: {
    when: "1977-1982", place: "Chicago, South Jefferson Street", title: "L'entrepôt",
    here: "Chicago, un samedi de 1978, minuit passé. Dans une rue d'entrepôts, une seule porte est éclairée. On monte un escalier, on paie quelques dollars, on descend vers la piste. Il fait déjà une chaleur de sauna.", open: "ville",
    story: [
      {h: "Un New-Yorkais à Chicago"},
      {who: "Frankie Knuckles", role: "DJ, venu du Bronx", pic: "knuckles", p: "À New York, il a appris le métier dans des bains publics, avec son meilleur ami Larry Levan. En 1977, on lui propose un club à Chicago, le Warehouse, c'est-à-dire l'entrepôt. Il accepte. On y vient surtout des quartiers noirs et latinos, et la plupart des danseurs sont gays. Le patron, Robert Williams, avait d'abord demandé à Larry Levan, qui a préféré rester à New York. Chicago a donc hérité du deuxième choix, et ne l'a jamais regretté."},
      {p: "Pour eux, sortir n'est pas simple. Dans beaucoup de bars du centre, on demande trois papiers d'identité aux Noirs. Au Warehouse, il n'y a pas d'alcool, juste du jus de fruits et de la musique jusqu'à midi. On danse, on se repose contre un mur, on y retourne. Personne ne demande à personne ce qu'il fait là."},
      {p: "Knuckles passe du disco, de la soul, des disques italiens. Quand un morceau est trop court, il le découpe et le rallonge avec un magnétophone. La même phrase revient dix fois, vingt fois. Les danseurs attendent la suite, et elle ne vient pas encore. Quand elle arrive enfin, la salle entière crie. Toute la house tient dans cet art de faire attendre."},
      {h: "La nuit où l'on a brûlé le disco"},
      {p: "Le 12 juillet 1979, au stade de baseball, un animateur de rock promet l'entrée pour 98 cents à qui apporte un disque de disco. Il en remplit une caisse et la fait exploser. Des milliers de jeunes envahissent la pelouse. Le match qui devait suivre est annulé. Dans les mois qui viennent, les grandes radios abandonnent le disco, et les maisons de disques ferment les services qui s'en occupaient.", pic: "stade"},
      {p: "Vince Lawrence, un adolescent noir, est placeur ce soir-là. Il a pris ce travail pour se payer un synthétiseur. Il remarque que beaucoup de disques jetés ne sont pas du disco, mais simplement de la musique noire. Pour lui, la soirée ne ressemblait pas à une blague.", pic: "foule"},
      {h: "Un mot dans une vitrine"},
      {p: "Les disquaires reçoivent des clients qui demandent la musique du Warehouse. On écrit house sur les bacs. Le mot reste. Au début, ce n'est donc pas un style. C'est une adresse, et le souvenir d'une nuit que l'on voudrait rapporter chez soi."},
      {p: "Au Warehouse, il n'y a pas de vedette sur scène ni de rideau. Le DJ est dans un coin, presque invisible. C'est la première chose que cette musique apprend au monde : on peut remplir une salle sans personne à regarder."},
      {note: "Une maison, justement", p: "On raconte aussi que house vient des disques que l'on gardait à la maison. Personne n'a tort. Un club, une cave, une famille que l'on se choisit : tout le monde y a mis ce qu'il voulait.", pic: "cite"}
    ],
    keep: ["Au Warehouse, Frankie Knuckles fait danser ceux que l'on refuse ailleurs.", "Le club donne son nom à la house, juste après la mort annoncée du disco."],
    next: "Knuckles règne sur la nuit, mais il lui faut des disques nouveaux, et le disco n'en donne presque plus. Dans les chambres du South Side, des adolescents qui n'ont jamais pris une leçon vont se mettre à les fabriquer pour lui."
  },
  maison: {
    when: "1983-1985", place: "Chicago, le South Side", title: "Fabriqué dans la chambre",
    here: "Chicago, 1984. Un jeune DJ s'est fait voler son disque préféré. Il décide de le refaire lui-même, avec une boîte à rythmes et un synthétiseur. Il ne sait pas jouer. Tant mieux.", open: "platine",
    story: [
      {h: "Le premier disque"},
      {p: "Knuckles a quitté le Warehouse pour ouvrir son propre club, le Power Plant. Un jeune de Detroit, Derrick May, lui vend une boîte à rythmes. Pendant les morceaux, il ajoute des coups de grosse caisse. Le sol tremble. Un DJ choisissait des disques. Celui-ci commence à en jouer, comme on joue d'un instrument.", pic: "neuf"},
      {who: "Jesse Saunders", role: "DJ et étudiant", p: "Avec Vince Lawrence, l'ancien placeur du stade, il enregistre On and On en 1984. C'est très simple : une basse, un rythme, une voix qui répète. On le tient souvent pour le premier disque de house. Dans tout le South Side, des gamins l'écoutent et se disent : moi aussi, je peux. Le mot est lâché : il ne faut plus d'orchestre, ni de studio, ni de permission."},
      {p: "Les boîtes à rythmes d'occasion valent le prix d'un vélo. On en trouve une par immeuble, et on se la prête.", pic: "sept"},
      {p: "Un autre DJ, Ron Hardy, prend la nuit au Music Box. Il joue plus vite et plus fort que Knuckles, et il accepte les cassettes que des inconnus lui tendent. Un morceau fabriqué l'après-midi peut ainsi être dansé le soir même. Aucune école ne corrige aussi vite."},
      {h: "La radio s'en mêle"},
      {p: "Cinq DJ, les Hot Mix 5, mixent le samedi soir sur la station WBMX. On dit que deux millions de personnes écoutent. On enregistre l'émission sur cassette, on la fait tourner au lycée. Farley, l'un des cinq, ajoute une boîte à rythmes par-dessus les disques. Il se fait appeler Jackmaster Funk."},
      {p: "Pour sortir un disque, on va voir Larry Sherman. Il possède la seule usine de pressage de la ville et crée le label Trax. Il recycle de vieux vinyles : les disques craquent. Il paie mal, ou pas du tout. Presque tous les pionniers s'en plaindront. Il a un rival en ville, le label DJ International. À eux deux, ils sortiront presque tout ce qui compte.", pic: "presse"},
      {h: "Des mots d'amour"},
      {p: "Un garçon timide, Jamie Principle, écrit un poème pour sa petite amie. Il en fait Your Love. Knuckles passe la bande pendant plus d'un an avant qu'elle devienne un disque. La voix est basse, presque chuchotée, très loin des grandes chanteuses du disco. On dirait quelqu'un qui parle dans le noir."},
      {note: "Jack", p: "Les danseurs ont un mot pour ce mouvement où le torse ondule d'avant en arrière : to jack. On le retrouve dans des dizaines de titres. Ce n'est pas un prénom, c'est un ordre donné au corps. L'un des premiers disques de Chip E., Time to Jack, ne dit presque rien d'autre que son titre. C'est assez.", pic: "grille"}
    ],
    keep: ["En 1984, On and On montre que chacun peut faire un disque chez soi.", "La radio WBMX et le label Trax répandent la house dans la ville."],
    next: "Le South Side a ses clubs, sa radio, ses labels et son mot de passe. En dehors de Chicago, personne n'est au courant. Un employé de la poste s'apprête à tout envoyer beaucoup plus loin que prévu."
  },
  jack: {
    when: "1986-1987", place: "Chicago, Londres", title: "Du piano et une diva",
    here: "Londres, été 1986. À la télévision anglaise, un homme très large en smoking lance une note si haute que le présentateur recule. Personne, dans le studio, ne sait d'où vient cette musique.", open: "jefferson",
    story: [
      {h: "Le postier"},
      {who: "Marshall Jefferson", role: "Employé de nuit à la poste", p: "Il trie des lettres et achète un synthétiseur à crédit. Il ne sait pas jouer ? Il enregistre au ralenti, puis accélère la bande. En 1986, il pose un piano de gospel sur le rythme. Son patron de label lui dit que ce n'est pas de la house. Move Your Body en devient l'hymne. Les voix sont celles de collègues de la poste. Au Music Box, Ron Hardy passe la bande plusieurs fois de suite, et les gens en redemandent."},
      {p: "Larry Heard, batteur de jazz, cherche autre chose. Seul chez lui, avec un clavier et une boîte à rythmes, il compose Can You Feel It. C'est doux, profond, presque triste. La deep house commence ici. Il signe ses disques Mr. Fingers. On l'imagine mal en vedette : il parle peu, sourit, et retourne à son clavier.", pic: "heard"},
      {p: "Son instrument n'a rien de luxueux : un synthétiseur Roland, et beaucoup de patience. Avec le chanteur Robert Owens, il formera Fingers Inc., et la house aura ses premières vraies chansons d'amour malheureux.", pic: "poly"},
      {h: "Premiers en Angleterre"},
      {p: "Farley Jackmaster Funk transforme une vieille chanson d'Isaac Hayes en Love Can't Turn Around. Darryl Pandy, chanteur d'église, la porte jusqu'aux dix premières places du classement anglais. Il ondule, il sue à grosses gouttes, il monte encore d'un ton. La house n'avait pas de visage : elle en a un, et on ne l'oublie pas.", pic: "londres"},
      {p: "En janvier 1987, Jack Your Body, de Steve Silk Hurley, devient numéro 1 au Royaume-Uni. Presque pas de paroles, une basse qui bégaie. À Chicago, son auteur peut encore prendre le bus sans être reconnu. Au printemps, une petite troupe de Chicago part en tournée en Angleterre. Ces garçons découvrent des salles pleines de gens qui connaissent leurs disques par cœur.", pic: "downtown"},
      {p: "L'Europe découvre une musique que l'Amérique ne remarque pas. Les grandes radios des États-Unis ne la passent pas : trop noire, trop gay, trop bizarre."},
      {p: "En 1987, Joe Smooth imagine avec Promised Land un pays où l'on marcherait tous ensemble, frères et sœurs. On dirait un sermon posé sur une ligne de basse."},
      {note: "L'église du samedi soir", p: "Beaucoup de voix de la house viennent des chœurs de gospel. On y chante l'amour, la joie, la délivrance, avec les mêmes mots que le dimanche matin. Pour certains danseurs, rejetés par leur paroisse, le club est la seule église qui reste. Loleatta Holloway, née à Chicago, a chanté avec les Caravans, un grand groupe de gospel, avant de passer au disco. Sa voix sera découpée et réutilisée dans des dizaines de tubes, et l'on oubliera souvent de citer son nom."}
    ],
    keep: ["Marshall Jefferson met du piano dans la house, Larry Heard y met de la mélancolie.", "En janvier 1987, Jack Your Body est numéro 1 en Angleterre."],
    next: "Du piano, des chœurs, de la joie : la house aurait pu en rester là et devenir une musique de fête bien élevée. Au Music Box, un homme cherche plutôt un son qui dérange. On va le lui apporter sur une cassette."
  },
  acid: {
    when: "1985-1989", place: "Chicago, Manchester, Londres", title: "Le sourire jaune",
    here: "Chicago, au Music Box, vers 1986. Le DJ passe une bande inconnue. La piste se vide. Il la repasse une heure plus tard, puis encore. À la quatrième fois, des danseurs marchent sur les mains.", open: "tb",
    story: [
      {h: "Un appareil raté"},
      {p: "En 1981, la marque japonaise Roland vend une petite boîte argentée, la TB-303. Elle doit remplacer un bassiste. Elle sonne comme un moustique en colère, et on arrête de la fabriquer trois ans plus tard. Pour lui apprendre un air, il faut entrer les notes une à une, puis leur longueur, dans un ordre que presque personne ne comprend."},
      {who: "Phuture", role: "DJ Pierre, Spanky et Herb J", pic: "pierre", p: "Spanky en trouve une d'occasion. Personne n'a le mode d'emploi. DJ Pierre tourne tous les boutons pendant qu'elle joue. Le son se tord, miaule, gonfle. Ils laissent tourner la bande douze minutes et portent la cassette au DJ le plus fou de la ville. Au Music Box, personne ne connaît le titre. On demande simplement le morceau acide de Ron Hardy, et le mot reste."},
      {p: "Ce DJ, c'est Ron Hardy. Il joue trop fort, trop vite, parfois à l'envers. Il meurt en 1992, à 33 ans, presque sans avoir laissé de disque. Tous les anciens parlent de lui avec des étoiles dans les yeux."},
      {p: "Acid Tracks sort en 1987. L'acid house est née. Marshall Jefferson, venu les aider en studio, leur conseille de le ralentir un peu, pour que New York puisse suivre.", pic: "trax"},
      {h: "L'été anglais"},
      {p: "En 1988, des Anglais rentrent d'Ibiza bronzés et transformés. Ils ouvrent des clubs minuscules, puis occupent des hangars et des champs. À Manchester, la Haçienda ne désemplit plus. On appelle cela le deuxième été de l'amour. À Londres, le Shoom s'installe dans une salle de gymnastique remplie de fumée parfumée à la fraise. On y danse en salopette, et des inconnus tombent dans les bras les uns des autres.", pic: "hacienda"},
      {p: "Un sourire jaune devient l'emblème. Les journaux s'affolent, à cause d'une drogue, l'ecstasy, qui circule et qui tue parfois. Des magasins retirent les tee-shirts de leurs vitrines, et des radios évitent le mot acid. Les ventes doublent.", pic: "smiley"},
      {p: "À Ibiza, on danse jusqu'au matin sur des disques fabriqués dans des chambres du South Side. Au club Amnesia, un Argentin, Alfredo, mélange sans gêne le rock, la pop et la house. Les Anglais rapportent aussi cette liberté dans leurs valises.", pic: "ibiza"},
      {p: "En 1989, Lil Louis, de Chicago, ose ralentir un morceau jusqu'à l'arrêt complet, puis le relance. Dans la salle, on retient son souffle. French Kiss, trop osé pour certaines radios, monte quand même à la deuxième place en Angleterre."},
      {note: "Tourne le bouton", p: "L'acid n'a presque pas de mélodie. Il y a une petite phrase de seize notes, toujours la même, et un bouton que l'on tourne lentement. C'est ton oreille qui voyage, pas la musique."}
    ],
    keep: ["Phuture détourne une machine ratée et invente l'acid house.", "En 1988, l'Angleterre en fait la musique d'une génération."],
    next: "L'Europe a maintenant ses propres producteurs, ses clubs et ses vedettes. Elle n'a plus vraiment besoin de Chicago. Reste à savoir qui s'en souviendra. À Paris, deux garçons ont fait la liste."
  },
  quatrevingtdix: {
    when: "1990-1999", place: "Chicago, New York, Paris", title: "Les enfants reconnaissants",
    here: "Paris, 1996. Deux jeunes hommes enregistrent dans une chambre. Sur l'un de leurs morceaux, une voix de robot récite des noms : Paul Johnson, DJ Sneak, Lil' Louis. Ce sont leurs professeurs.", open: "boite",
    story: [
      {h: "Le grand public"},
      {p: "En 1991, Crystal Waters chante une femme élégante qui dort dans la rue. Tout le monde fredonne le refrain sans remarquer le sujet. Un an après, un producteur suédois transforme Show Me Love, de Robin S. Sa basse d'orgue servira pendant trente ans. Gypsy Woman, c'est le titre, est inspirée d'une vraie femme de Washington, toujours soigneusement maquillée, que la chanteuse croisait devant un hôtel.", pic: "waters"},
      {h: "Rester bizarre"},
      {who: "Curtis Jones", role: "Cajmere le jour, Green Velvet la nuit", pic: "green", p: "Étudiant en chimie, il laisse tomber son diplôme pour la musique. Sous le nom de Cajmere, il fait un tube avec un bruit de cafetière. Sous celui de Green Velvet, cheveux verts et lunettes noires, il raconte des histoires absurdes sur des basses énormes. Dans l'une d'elles, un homme rentre chez lui, écoute son répondeur, et chaque message annonce une catastrophe. Le refrain décide que c'en est trop."},
      {p: "Derrick Carter mixe comme on raconte une blague, avec du disco, du jazz et des voix coupées en morceaux. Le public anglais l'adore. À Chicago, il vit tranquille. Avec Mark Farina, DJ Sneak et Gene Farris, il forme une deuxième génération, plus joueuse que la première. Le public lui demande des tubes, il répond par des surprises : une fanfare, un éclat de rire, un silence au mauvais endroit.", pic: "carter"},
      {p: "Felix da Housecat avait 15 ans quand DJ Pierre l'a fait enregistrer. Il devient une vedette en Europe. Son Silver Screen, en 2001, sera l'un des hymnes des nuits européennes.", pic: "felix"},
      {p: "À New York, Louie Vega et Kenny Dope, sous le nom de Masters at Work, ramènent de vrais musiciens dans la house. Leur projet Nuyorican Soul, en 1997, réunit un maître des percussions latines, Tito Puente, et le guitariste George Benson."},
      {h: "Plus vite, plus cru"},
      {p: "Dans les quartiers pauvres, le label Dance Mania vend de la ghetto house : trois sons, des paroles très crues, et une vitesse folle. Les parents détestent. Les enfants la dansent dans les gymnases. Deux de ses artistes, DJ Deeon et DJ Milton, sont eux aussi dans la liste des Français. Ces disques coûtent peu, se fabriquent vite, et l'on n'en espère rien d'autre qu'une bonne soirée."},
      {p: "Pendant ce temps, à Chicago, la police ferme les fêtes, et le Music Box a disparu depuis longtemps. Un règlement oblige les salles sans alcool à fermer aussi tôt que les bars. Les vieux clubs s'éteignent un à un.", pic: "musee"},
      {note: "Professeurs", p: "Daft Punk a nommé ses maîtres dans Teachers, en 1997. Beaucoup de Français ont ainsi découvert Chicago. Paul Johnson, cité en premier, mixait en fauteuil roulant. Deux ans après, il fait à son tour danser le monde avec Get Get Down."}
    ],
    keep: ["Dans les années 1990, la house devient une musique de tubes, de New York à Paris.", "À Chicago, Cajmere, Derrick Carter et Dance Mania restent imprévisibles."],
    next: "Pendant que l'Europe remplit des stades avec la house, les gamins de Chicago la trouvent bien trop lente. Dans les gymnases, ils ont trouvé un jeu : poser les pieds là où personne ne les attend."
  },
  footwork: {
    when: "2000-2014", place: "Chicago, South et West Side", title: "Les pieds plus vite que les yeux",
    here: "Chicago, un gymnase, 2009. Un cercle, deux danseurs face à face. Leurs pieds vont si vite qu'on ne voit plus les chaussures. Le DJ regarde leurs genoux et ajuste le rythme.", open: "rue",
    story: [
      {h: "160 battements par minute"},
      {p: "Des DJ du South Side ont accéléré la ghetto house. On l'appelle d'abord juke, puis footwork, comme la danse. À 160 coups par minute, la grosse caisse trébuche exprès, les voix bégaient, et le silence compte autant que le bruit. Les danseurs s'entraînent dans la cuisine, sur le lino, et s'affrontent le dimanche. Pas de jury : c'est le cercle qui décide, en criant.", pic: "rashad"},
      {who: "DJ Rashad", role: "Danseur, puis producteur", p: "Il a commencé dans les cercles, et cela s'entend : il compose pour des jambes. Avec DJ Spinn et leur équipe Teklife, il emmène cette musique de quartier au Japon et en Russie. Son album Double Cup, en 2013, mêle le footwork à la soul et au jazz. Il meurt à 34 ans, au printemps suivant. En 2010, un label anglais, Planet Mu, réunit ces inconnus sur une compilation, Bangs & Works. L'Europe tombe des nues."},
      {p: "À Gary, la ville voisine, Jerrilynn Patton, dite Jlin, travaille dans une aciérie. La nuit, elle compose un footwork fait de silences et de chocs, presque sans mélodie. Son album Dark Energy, en 2015, étonne jusqu'aux chorégraphes de danse contemporaine, qui lui commandent des musiques."},
      {h: "Une plaque au coin de la rue"},
      {p: "En 2004, la ville donne le nom de Frankie Knuckles au bout de rue où se trouvait le Warehouse. Un jeune sénateur local a soutenu l'idée. Il s'appelle Barack Obama. C'est l'un de ces panneaux bruns que Chicago accroche sous le vrai nom des rues, pour ne pas oublier les gens. Le Warehouse, lui, n'est alors qu'un immeuble ordinaire, et les employés du quartier passent devant sans lever les yeux."},
      {p: "Knuckles continue de jouer, même après l'amputation d'un pied. Il meurt le 31 mars 2014. Obama, devenu président, écrit à ses proches. Des milliers de gens dansent au bord du lac pour lui dire au revoir. En 1998, il avait reçu le tout premier Grammy donné à un remixeur.", pic: "mighty"},
      {p: "Pendant ces années, la musique électronique remplit enfin les stades américains. On l'appelle EDM. Peu de festivaliers savent que tout a commencé à quelques stations de métro. Les affiches promettent des écrans géants, des lasers et des feux d'artifice. Les anciens regardent cela avec un mélange de fierté et d'amertume : la fête est immense, mais leur nom n'est pas sur l'affiche.", pic: "spring"},
      {note: "Regarde les pieds", p: "Cherche une vidéo de footwork et coupe le son. Tu verras le rythme quand même. Dans cette danse, le haut du corps flotte, presque immobile, et les pieds écrivent. Le torse raconte le calme, les jambes racontent l'urgence. Essaie dix secondes : tu comprendras pourquoi ils s'entraînent tous les jours.", pic: "gratte"}
    ],
    keep: ["Le footwork, à 160 battements par minute, naît de la danse des gymnases.", "Frankie Knuckles meurt en 2014, et sa rue porte son nom."],
    next: "Frankie Knuckles n'est plus là, et beaucoup pensent que l'histoire de la house appartient désormais aux livres. Il manque une voix assez célèbre pour la raconter à la planète entière. Elle a grandi à Houston."
  },
  aujourdhui: {
    when: "Depuis 2015", place: "Chicago, le monde", title: "Retour à la maison",
    here: "Été 2022. Une chanson sort, et tout le monde reconnaît la basse. C'est celle de Show Me Love, trente ans après. La chanteuse s'appelle Beyoncé, et l'album est une déclaration d'amour à la house.", open: "tournee",
    story: [
      {h: "Renaissance"},
      {p: "Pour cet album, Beyoncé invite des gens de Chicago, dont Honey Dijon et Green Velvet. Elle le dédie à son oncle Johnny, homosexuel, qui lui avait fait découvrir cette musique. En 2023, Renaissance reçoit le Grammy du meilleur album de danse. Break My Soul, le premier extrait, est numéro un aux États-Unis. Quarante ans plus tôt, les radios du pays refusaient cette musique.", pic: "beyonce"},
      {who: "Honey Dijon", role: "DJ, née à Chicago", p: "Adolescente, elle entrait dans les clubs avec de faux papiers. Femme noire et trans, elle rappelle à chaque interview d'où vient cette musique, et pour qui elle a été faite. Elle joue pour les défilés de mode comme pour les petites salles. Elle a participé à la production de deux morceaux du disque."},
      {p: "La tournée ressemble à une immense piste de danse, avec un cheval couvert de miroirs."},
      {h: "Sauver l'entrepôt"},
      {p: "En 2023, l'immeuble du Warehouse allait être vendu. Des milliers de personnes signent une pétition. La ville le classe monument historique. Une ancienne usine, sans rien de beau, sauvée parce qu'on y a dansé. L'appel est parti d'une association, Preservation Chicago. L'escalier, la porte et les murs de brique resteront donc debout.", pic: "skyline"},
      {p: "Des pionniers ont porté plainte contre Trax pour récupérer leurs droits. Quarante ans après, certains touchent enfin quelque chose. Larry Heard et Robert Owens ont ainsi retrouvé la propriété de leurs chansons. C'est une petite révolution.", pic: "presse2"},
      {p: "Les anciens jouent encore, et leurs enfants aussi. En 2018, Larry Heard a publié un nouvel album sous son vieux nom, Mr. Fingers, toujours aussi doux.", pic: "heard2"},
      {h: "Le pique-nique"},
      {p: "Chaque été, dans un parc du South Side, des dizaines de milliers de personnes viennent en famille au pique-nique des Chosen Few, l'équipe de Jesse Saunders. Barbecue, chaises pliantes, grands-mères qui dansent. Il n'y a pas de meilleur musée. L'idée est née en 1990, d'une réunion de famille, derrière le musée des Sciences. On avait apporté des platines avec la salade de pommes de terre."},
      {note: "Un rythme, quatre coups", p: "Presque toute la musique de danse d'aujourd'hui garde ce battement régulier, un, deux, trois, quatre. On l'entend dans la pop, l'afro house et la piano house. Il a été programmé, un soir, dans une chambre de Chicago. Un mois avant Beyoncé, le rappeur Drake avait lui aussi sorti un album de house. Des millions de gens ont dansé dessus sans connaître l'adresse de départ.", pic: "quatre"},
      {p: "Toi, tu la connais maintenant : 206 South Jefferson Street, trois étages de briques, une porte sans enseigne. Si tu y passes un jour, le bâtiment ne paie pas de mine. Reste quand même une minute devant, et tape du pied."}
    ],
    keep: ["Avec Renaissance, en 2022, Beyoncé rend la house à ses inventeurs.", "L'immeuble du Warehouse est classé monument de Chicago en 2023."]
  }
};
