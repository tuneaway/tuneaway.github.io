/* Chicago House, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : House music, Frankie Knuckles, The Warehouse, Ron Hardy, Disco Demolition Night, Jesse Saunders, Vince Lawrence, Hot Mix 5, Trax Records, Marshall Jefferson, Larry Heard, Jamie Principle, Phuture, Acid Tracks, Steve Silk Hurley, Farley Jackmaster Funk, Darryl Pandy, Second Summer of Love, The Haçienda, Crystal Waters, Cajmere, DJ Rashad, Honey Dijon, Renaissance. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  warehouse: {
    when: "1977-1982", place: "Chicago, South Jefferson Street", title: "L'entrepôt",
    here: "Chicago, un samedi de 1978, minuit passé. Dans une rue d'entrepôts, une seule porte est éclairée. On monte un escalier, on paie quelques dollars, on descend vers la piste. Il fait déjà une chaleur de sauna.",
    story: [
      {h: "Un New-Yorkais à Chicago"},
      {who: "Frankie Knuckles", role: "DJ, venu du Bronx", pic: "knuckles", p: "À New York, il a appris le métier dans des bains publics, avec son meilleur ami Larry Levan. En 1977, on lui propose un club à Chicago, le Warehouse, c'est-à-dire l'entrepôt. Il accepte. On y vient surtout des quartiers noirs et latinos, et la plupart des danseurs sont gays."},
      {p: "Pour eux, sortir n'est pas simple. Dans beaucoup de bars du centre, on demande trois papiers d'identité aux Noirs. Au Warehouse, il n'y a pas d'alcool, juste du jus de fruits et de la musique jusqu'à midi.", pic: "ville"},
      {p: "Knuckles passe du disco, de la soul, des disques italiens. Quand un morceau est trop court, il le découpe et le rallonge avec un magnétophone."},
      {h: "La nuit où l'on a brûlé le disco"},
      {p: "Le 12 juillet 1979, au stade de baseball, un animateur de rock promet l'entrée pour 98 cents à qui apporte un disque de disco. Il en remplit une caisse et la fait exploser. Des milliers de jeunes envahissent la pelouse.", pic: "stade"},
      {p: "Vince Lawrence, un adolescent noir, est placeur ce soir-là. Il a pris ce travail pour se payer un synthétiseur. Il remarque que beaucoup de disques jetés ne sont pas du disco, mais simplement de la musique noire.", pic: "foule"},
      {h: "Un mot dans une vitrine"},
      {p: "Les disquaires reçoivent des clients qui demandent la musique du Warehouse. On écrit house sur les bacs. Le mot reste."},
      {note: "Une maison, justement", p: "On raconte aussi que house vient des disques que l'on gardait à la maison. Personne n'a tort. Un club, une cave, une famille que l'on se choisit : tout le monde y a mis ce qu'il voulait.", pic: "cite"}
    ],
    keep: ["Au Warehouse, Frankie Knuckles fait danser ceux que l'on refuse ailleurs.", "Le club donne son nom à la house, juste après la mort annoncée du disco."]
  },
  maison: {
    when: "1983-1985", place: "Chicago, le South Side", title: "Fabriqué dans la chambre",
    here: "Chicago, 1984. Un jeune DJ s'est fait voler son disque préféré. Il décide de le refaire lui-même, avec une boîte à rythmes et un synthétiseur. Il ne sait pas jouer. Tant mieux.",
    story: [
      {h: "Le premier disque"},
      {p: "Knuckles a quitté le Warehouse pour ouvrir son propre club, le Power Plant. Un jeune de Detroit, Derrick May, lui vend une boîte à rythmes. Pendant les morceaux, il ajoute des coups de grosse caisse. Le sol tremble.", pic: "neuf"},
      {who: "Jesse Saunders", role: "DJ et étudiant", p: "Avec Vince Lawrence, l'ancien placeur du stade, il enregistre On and On en 1984. C'est très simple : une basse, un rythme, une voix qui répète. On le tient souvent pour le premier disque de house. Dans tout le South Side, des gamins l'écoutent et se disent : moi aussi, je peux."},
      {p: "Les boîtes à rythmes d'occasion valent le prix d'un vélo. On en trouve une par immeuble, et on se la prête.", pic: "sept"},
      {h: "La radio s'en mêle"},
      {p: "Cinq DJ, les Hot Mix 5, mixent le samedi soir sur la station WBMX. On dit que deux millions de personnes écoutent. On enregistre l'émission sur cassette, on la fait tourner au lycée.", pic: "platine"},
      {p: "Pour sortir un disque, on va voir Larry Sherman. Il possède la seule usine de pressage de la ville et crée le label Trax. Il recycle de vieux vinyles : les disques craquent. Il paie mal, ou pas du tout. Presque tous les pionniers s'en plaindront.", pic: "presse"},
      {h: "Des mots d'amour"},
      {p: "Un garçon timide, Jamie Principle, écrit un poème pour sa petite amie. Il en fait Your Love. Knuckles passe la bande pendant plus d'un an avant qu'elle devienne un disque."},
      {note: "Jack", p: "Les danseurs ont un mot pour ce mouvement où le torse ondule d'avant en arrière : to jack. On le retrouve dans des dizaines de titres. Ce n'est pas un prénom, c'est un ordre donné au corps.", pic: "grille"}
    ],
    keep: ["En 1984, On and On montre que chacun peut faire un disque chez soi.", "La radio WBMX et le label Trax répandent la house dans la ville."]
  },
  jack: {
    when: "1986-1987", place: "Chicago, Londres", title: "Du piano et une diva",
    here: "Londres, été 1986. À la télévision anglaise, un homme très large en smoking lance une note si haute que le présentateur recule. Personne, dans le studio, ne sait d'où vient cette musique.",
    story: [
      {h: "Le postier"},
      {who: "Marshall Jefferson", role: "Employé de nuit à la poste", pic: "jefferson", p: "Il trie des lettres et achète un synthétiseur à crédit. Il ne sait pas jouer ? Il enregistre au ralenti, puis accélère la bande. En 1986, il pose un piano de gospel sur le rythme. Son patron de label lui dit que ce n'est pas de la house. Move Your Body en devient l'hymne."},
      {p: "Larry Heard, batteur de jazz, cherche autre chose. Seul chez lui, avec un clavier et une boîte à rythmes, il compose Can You Feel It. C'est doux, profond, presque triste. La deep house commence ici.", pic: "heard"},
      {p: "Son instrument n'a rien de luxueux : un synthétiseur Roland, et beaucoup de patience.", pic: "poly"},
      {h: "Premiers en Angleterre"},
      {p: "Farley Jackmaster Funk transforme une vieille chanson d'Isaac Hayes en Love Can't Turn Around. Darryl Pandy, chanteur d'église, la porte jusqu'aux dix premières places du classement anglais.", pic: "londres"},
      {p: "En janvier 1987, Jack Your Body, de Steve Silk Hurley, devient numéro 1 au Royaume-Uni. Presque pas de paroles, une basse qui bégaie. À Chicago, son auteur peut encore prendre le bus sans être reconnu.", pic: "downtown"},
      {p: "L'Europe découvre une musique que l'Amérique ne remarque pas. Les grandes radios des États-Unis ne la passent pas : trop noire, trop gay, trop bizarre."},
      {note: "L'église du samedi soir", p: "Beaucoup de voix de la house viennent des chœurs de gospel. On y chante l'amour, la joie, la délivrance, avec les mêmes mots que le dimanche matin. Pour certains danseurs, rejetés par leur paroisse, le club est la seule église qui reste."}
    ],
    keep: ["Marshall Jefferson met du piano dans la house, Larry Heard y met de la mélancolie.", "En janvier 1987, Jack Your Body est numéro 1 en Angleterre."]
  },
  acid: {
    when: "1985-1989", place: "Chicago, Manchester, Londres", title: "Le sourire jaune",
    here: "Chicago, au Music Box, vers 1986. Le DJ passe une bande inconnue. La piste se vide. Il la repasse une heure plus tard, puis encore. À la quatrième fois, des danseurs marchent sur les mains.",
    story: [
      {h: "Un appareil raté"},
      {p: "En 1981, la marque japonaise Roland vend une petite boîte argentée, la TB-303. Elle doit remplacer un bassiste. Elle sonne comme un moustique en colère, et on arrête de la fabriquer trois ans plus tard.", pic: "tb"},
      {who: "Phuture", role: "DJ Pierre, Spanky et Herb J", pic: "pierre", p: "Spanky en trouve une d'occasion. Personne n'a le mode d'emploi. DJ Pierre tourne tous les boutons pendant qu'elle joue. Le son se tord, miaule, gonfle. Ils laissent tourner la bande douze minutes et portent la cassette au DJ le plus fou de la ville."},
      {p: "Ce DJ, c'est Ron Hardy. Il joue trop fort, trop vite, parfois à l'envers. Il meurt en 1992, à 33 ans, presque sans avoir laissé de disque. Tous les anciens parlent de lui avec des étoiles dans les yeux."},
      {p: "Acid Tracks sort en 1987. L'acid house est née.", pic: "trax"},
      {h: "L'été anglais"},
      {p: "En 1988, des Anglais rentrent d'Ibiza bronzés et transformés. Ils ouvrent des clubs minuscules, puis occupent des hangars et des champs. À Manchester, la Haçienda ne désemplit plus. On appelle cela le deuxième été de l'amour.", pic: "hacienda"},
      {p: "Un sourire jaune devient l'emblème. Les journaux s'affolent, à cause d'une drogue, l'ecstasy, qui circule et qui tue parfois.", pic: "smiley"},
      {p: "À Ibiza, on danse jusqu'au matin sur des disques fabriqués dans des chambres du South Side.", pic: "ibiza"},
      {note: "Tourne le bouton", p: "L'acid n'a presque pas de mélodie. Il y a une petite phrase de seize notes, toujours la même, et un bouton que l'on tourne lentement. C'est ton oreille qui voyage, pas la musique."}
    ],
    keep: ["Phuture détourne une machine ratée et invente l'acid house.", "En 1988, l'Angleterre en fait la musique d'une génération."]
  },
  quatrevingtdix: {
    when: "1990-1999", place: "Chicago, New York, Paris", title: "Les enfants reconnaissants",
    here: "Paris, 1996. Deux jeunes hommes enregistrent dans une chambre. Sur l'un de leurs morceaux, une voix de robot récite des noms : Paul Johnson, DJ Sneak, Lil' Louis. Ce sont leurs professeurs.",
    story: [
      {h: "Le grand public"},
      {p: "En 1991, Crystal Waters chante une femme élégante qui dort dans la rue. Tout le monde fredonne le refrain sans remarquer le sujet. Un an après, un producteur suédois transforme Show Me Love, de Robin S. Sa basse d'orgue servira pendant trente ans.", pic: "waters"},
      {h: "Rester bizarre"},
      {who: "Curtis Jones", role: "Cajmere le jour, Green Velvet la nuit", pic: "green", p: "Étudiant en chimie, il laisse tomber son diplôme pour la musique. Sous le nom de Cajmere, il fait un tube avec un bruit de cafetière. Sous celui de Green Velvet, cheveux verts et lunettes noires, il raconte des histoires absurdes sur des basses énormes."},
      {p: "Derrick Carter mixe comme on raconte une blague, avec du disco, du jazz et des voix coupées en morceaux. Le public anglais l'adore. À Chicago, il vit tranquille.", pic: "carter"},
      {p: "Felix da Housecat avait 15 ans quand DJ Pierre l'a fait enregistrer. Il devient une vedette en Europe.", pic: "felix"},
      {h: "Plus vite, plus cru"},
      {p: "Dans les quartiers pauvres, le label Dance Mania vend de la ghetto house : trois sons, des paroles très crues, et une vitesse folle. Les parents détestent. Les enfants la dansent dans les gymnases.", pic: "boite"},
      {p: "Pendant ce temps, à Chicago, la police ferme les fêtes, et le Music Box a disparu depuis longtemps.", pic: "musee"},
      {note: "Professeurs", p: "Daft Punk a nommé ses maîtres dans Teachers, en 1997. Beaucoup de Français ont ainsi découvert Chicago. Paul Johnson, cité en premier, mixait en fauteuil roulant. Deux ans après, il fait à son tour danser le monde avec Get Get Down."}
    ],
    keep: ["Dans les années 1990, la house devient une musique de tubes, de New York à Paris.", "À Chicago, Cajmere, Derrick Carter et Dance Mania restent imprévisibles."]
  },
  footwork: {
    when: "2000-2014", place: "Chicago, South et West Side", title: "Les pieds plus vite que les yeux",
    here: "Chicago, un gymnase, 2009. Un cercle, deux danseurs face à face. Leurs pieds vont si vite qu'on ne voit plus les chaussures. Le DJ regarde leurs genoux et ajuste le rythme.",
    story: [
      {h: "160 battements par minute"},
      {p: "Des DJ du South Side ont accéléré la ghetto house. On l'appelle d'abord juke, puis footwork, comme la danse. À 160 coups par minute, la grosse caisse trébuche exprès, les voix bégaient, et le silence compte autant que le bruit.", pic: "rashad"},
      {who: "DJ Rashad", role: "Danseur, puis producteur", p: "Il a commencé dans les cercles, et cela s'entend : il compose pour des jambes. Avec DJ Spinn et leur équipe Teklife, il emmène cette musique de quartier au Japon et en Russie. Son album Double Cup, en 2013, mêle le footwork à la soul et au jazz. Il meurt à 34 ans, au printemps suivant."},
      {h: "Une plaque au coin de la rue"},
      {p: "En 2004, la ville donne le nom de Frankie Knuckles au bout de rue où se trouvait le Warehouse. Un jeune sénateur local a soutenu l'idée. Il s'appelle Barack Obama.", pic: "rue"},
      {p: "Knuckles continue de jouer, même après l'amputation d'un pied. Il meurt le 31 mars 2014. Obama, devenu président, écrit à ses proches. Des milliers de gens dansent au bord du lac pour lui dire au revoir.", pic: "mighty"},
      {p: "Pendant ces années, la musique électronique remplit enfin les stades américains. On l'appelle EDM. Peu de festivaliers savent que tout a commencé à quelques stations de métro.", pic: "spring"},
      {note: "Regarde les pieds", p: "Cherche une vidéo de footwork et coupe le son. Tu verras le rythme quand même. Dans cette danse, le haut du corps flotte, presque immobile, et les pieds écrivent.", pic: "gratte"}
    ],
    keep: ["Le footwork, à 160 battements par minute, naît de la danse des gymnases.", "Frankie Knuckles meurt en 2014, et sa rue porte son nom."]
  },
  aujourdhui: {
    when: "Depuis 2015", place: "Chicago, le monde", title: "Retour à la maison",
    here: "Été 2022. Une chanson sort, et tout le monde reconnaît la basse. C'est celle de Show Me Love, trente ans après. La chanteuse s'appelle Beyoncé, et l'album est une déclaration d'amour à la house.",
    story: [
      {h: "Renaissance"},
      {p: "Pour cet album, Beyoncé invite des gens de Chicago, dont Honey Dijon et Green Velvet. Elle le dédie à son oncle Johnny, homosexuel, qui lui avait fait découvrir cette musique. En 2023, Renaissance reçoit le Grammy du meilleur album de danse.", pic: "beyonce"},
      {who: "Honey Dijon", role: "DJ, née à Chicago", p: "Adolescente, elle entrait dans les clubs avec de faux papiers. Femme noire et trans, elle rappelle à chaque interview d'où vient cette musique, et pour qui elle a été faite. Elle joue pour les défilés de mode comme pour les petites salles."},
      {p: "La tournée ressemble à une immense piste de danse, avec un cheval couvert de miroirs.", pic: "tournee"},
      {h: "Sauver l'entrepôt"},
      {p: "En 2023, l'immeuble du Warehouse allait être vendu. Des milliers de personnes signent une pétition. La ville le classe monument historique. Une ancienne usine, sans rien de beau, sauvée parce qu'on y a dansé.", pic: "skyline"},
      {p: "Des pionniers ont porté plainte contre Trax pour récupérer leurs droits. Quarante ans après, certains touchent enfin quelque chose.", pic: "presse2"},
      {p: "Les anciens jouent encore, et leurs enfants aussi.", pic: "heard2"},
      {h: "Le pique-nique"},
      {p: "Chaque été, dans un parc du South Side, des dizaines de milliers de personnes viennent en famille au pique-nique des Chosen Few, l'équipe de Jesse Saunders. Barbecue, chaises pliantes, grands-mères qui dansent. Il n'y a pas de meilleur musée."},
      {note: "Un rythme, quatre coups", p: "Presque toute la musique de danse d'aujourd'hui garde ce battement régulier, un, deux, trois, quatre. On l'entend dans la pop, l'afro house et la piano house. Il a été programmé, un soir, dans une chambre de Chicago.", pic: "quatre"}
    ],
    keep: ["Avec Renaissance, en 2022, Beyoncé rend la house à ses inventeurs.", "L'immeuble du Warehouse est classé monument de Chicago en 2023."]
  }
};
