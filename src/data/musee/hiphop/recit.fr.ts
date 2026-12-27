/* Le hip-hop, raconté (français). Faits relus le 27/12/2026 sur Wikipédia (en et fr) : DJ Kool Herc, 1520 Sedgwick Avenue, Cross Bronx Expressway, Grandmaster Flash, Grand Wizzard Theodore, Sylvia Robinson, Rapper's Delight,
   The Message, Planet Rock, Roland TR-808, Run-DMC, H.I.P. H.O.P., Walk This Way, Def Jam, Rakim, Paid in Full, Akai MPC, It Takes a Nation of Millions, Straight Outta Compton, Grand Upright v. Warner, Rapattitude, Queen Latifah,
   The Chronic, Illmatic, Enter the Wu-Tang, Tupac Shakur, The Notorious B.I.G., MC Solaar, Suprême NTM, L'École du micro d'argent, The Miseducation of Lauryn Hill, Speakerboxxx/The Love Below, Missy Elliott, The Marshall Mathers LP,
   Donuts, Diam's, 808s & Heartbreak, Kanye West, Orelsan, Nekfeu, PNL, To Pimp a Butterfly, Damn, Super Bowl LVI et LIX, Little Simz, Breaking at the 2024 Summer Olympics, Ami, Danis Civil. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  bronx: {
    when: "1973-1978", place: "Le Bronx, New York", title: "Une fête d'immeuble change la musique",
    here: "Le sud du Bronx, à New York, en 1973. La musique qu'on va y inventer n'a pas besoin d'orchestre : seulement de disques.",
    story: [
      {h: "Un quartier qu'on laisse tomber"},
      {p: "Pour faire passer une autoroute, la ville a coupé le Bronx en deux et chassé des familles de chez elles. Les immeubles se dégradent. Des propriétaires y mettent même le feu pour toucher l'argent de l'assurance. Les jeunes ont peu de travail, et peu d'endroits où sortir. Alors, la fête, ils la font eux-mêmes.", pic: "fumee"},
      {p: "Ils signent aussi la ville. Des prénoms, des numéros, puis des lettres géantes couvrent les métros qui traversent New York. Pour les autorités, c'est du vandalisme. Pour ceux qui tiennent la bombe, c'est une façon de dire : j'existe.", pic: "metro"},
      {h: "La fête de Cindy"},
      {p: "Le 11 août 1973, Cindy Campbell veut gagner de quoi s'acheter des vêtements pour la rentrée. Elle loue la salle commune de son immeuble, au 1520 Sedgwick Avenue. Elle écrit les invitations à la main et fait payer l'entrée : 25 cents pour les filles, 50 pour les garçons. À la musique, elle met son grand frère Clive, 18 ans.", pic: "sedgwick"},
      {who: "DJ Kool Herc", role: "Le DJ qui fait durer le meilleur moment", pic: "herc", p: "C'est le nom de scène de Clive. Il est né à Kingston, en Jamaïque, où d'énormes sonos font danser les quartiers. Dans les disques de funk, il ne garde que le passage où la batterie joue seule : le break. Il pose le même disque sur deux platines et passe de l'une à l'autre. Quelques secondes deviennent cinq minutes. Ceux qui dansent dessus, il les appelle les b-boys et les b-girls."},
      {h: "La platine devient un instrument"},
      {p: "Un autre jeune du Bronx, Grandmaster Flash, a appris au lycée à réparer des appareils électriques. Il transforme l'idée de Herc en technique précise : retrouver l'endroit exact sur le vinyle, revenir en arrière du bout des doigts, relancer sans perdre le rythme.", pic: "platine"},
      {note: "Un accident dans une chambre", p: "En 1975, un garçon nommé Theodore écoute ses disques trop fort. Sa mère entre pour le gronder. Pour l'écouter, il retient le disque avec la main, le fait bouger d'avant en arrière, et entend un bruit nouveau. Il s'entraîne, puis le joue dans une fête. C'est le scratch."},
      {p: "Au micro, des amis saluent la foule, puis se mettent à rimer sur le rythme : on les appelle les MC. Le DJ, le MC, la danse, le graffiti : tout est là. Mais pour l'entendre, il faut encore habiter le quartier."}
    ],
    keep: ["Avec deux platines et un micro, des jeunes du Bronx transforment des disques en nouvelle musique.", "Tout se passe en direct, dans des fêtes. Il manque un disque pour sortir du quartier."]
  },
  disque: {
    when: "1979-1985", place: "New York", title: "Le jour où la fête tient sur un disque",
    here: "New York, en 1979. Le hip-hop a six ans, et presque personne ne le connaît hors de la ville. Une femme va changer cela en quelques semaines.",
    story: [
      {h: "Une pizzeria et une voiture"},
      {who: "Sylvia Robinson", role: "Chanteuse devenue patronne de label, 1979", pic: "sugarhill", p: "Les rappeurs des fêtes ne veulent pas enregistrer : pour eux, le rap se vit sur place. Sylvia Robinson insiste. On raconte qu'elle repère un jeune homme qui rappe dans la pizzeria où il travaille. Il passe son audition devant la boutique, un autre la passe dans sa voiture. Le trio s'appelle le Sugarhill Gang."},
      {p: "Leur Rapper's Delight entre dans le top 40 américain. Il reprend la musique de Good Times, un tube du groupe Chic, sans avoir demandé. Les auteurs menacent d'aller au tribunal et obtiennent leur part. Dès son premier succès, le rap pose la question qui va le suivre longtemps : à qui appartient une boucle ?"},
      {h: "Raconter ce qu'on voit"},
      {p: "En 1982, The Message, de Grandmaster Flash and the Furious Five, ralentit tout. Ce n'est plus la fête : c'est la rue, la misère, l'envie de craquer. Le rap prouve qu'il peut dire la réalité. Vingt ans plus tard, ce sera le premier disque de hip-hop choisi par la Bibliothèque du Congrès pour être conservé.", pic: "ruine"},
      {h: "Une machine et un carton"},
      {p: "La même année, Planet Rock mélange le rap et les mélodies électroniques des Allemands de Kraftwerk. Son battement vient d'une boîte à rythmes qui s'est très mal vendue : la TR-808. Ses sons ne ressemblent pas à une vraie batterie, et sa grosse caisse fait trembler le sol. Vendue d'occasion pour pas cher, elle va devenir le battement de cœur du hip-hop.", pic: "tr808"},
      {p: "La danse, elle, voyage encore plus vite. En 1984, on tourne sur le dos à New York, à Amsterdam et à Paris. Il suffit d'un poste à cassettes et d'un bout de sol lisse.", pic: "breakdance"},
      {note: "Et en France ?", p: "En janvier 1984, TF1 lance H.I.P. H.O.P., la première émission de télévision au monde entièrement consacrée à cette culture. Sidney la présente : c'est aussi le premier animateur noir de la télévision française. Elle s'arrête en décembre, mais toute une génération a appris à danser devant."},
      {p: "Au même moment, dans le Queens, trois amis jettent les costumes de scène. Run-DMC porte un chapeau, des baskets sans lacets, et rappe sur une batterie sèche. En 1984, leur premier album devient le premier disque d'or d'un groupe de hip-hop."}
    ],
    keep: ["Un premier tube en 1979, un premier grand texte sur la réalité en 1982 : le rap est sorti du Bronx.", "La danse et la télévision l'emmènent jusqu'en France. Il lui reste à conquérir les radios et MTV."]
  },
  agedor: {
    when: "1986-1991", place: "New York et Compton", title: "L'âge d'or : tout découper, tout essayer",
    here: "New York, en 1986. Le hip-hop a treize ans. En cinq ans, il va inventer presque toutes ses façons d'écrire et de produire.",
    story: [
      {h: "Le mur tombe"},
      {p: "Le label Def Jam est né dans la chambre d'un étudiant, Rick Rubin. C'est lui qui fait écouter un vieux disque de rock à Run-DMC. Sur scène, ils en passent déjà les premières secondes en boucle, sans connaître la suite. Avec deux membres d'Aerosmith, ils reprennent Walk This Way en entier. Le titre monte à la quatrième place aux États-Unis. Dans le clip, un mur sépare les deux groupes, puis il s'effondre.", pic: "rundmc"},
      {who: "Rakim", role: "Le rappeur qui a joué du saxophone, 1987", pic: "ericb", p: "La plupart des rappeurs crient. Rakim, lui, parle presque bas. Il a joué du saxophone et admire John Coltrane. Au lieu de rimer seulement en fin de phrase, il cache des rimes à l'intérieur. Avec le DJ Eric B., son album Paid in Full devient un modèle pour ceux qui écrivent après lui."},
      {h: "Rejouer les disques des autres"},
      {p: "En décembre 1988 sort une machine japonaise, l'Akai MPC60, imaginée avec l'ingénieur Roger Linn. On y enregistre un bout de disque, on le découpe, on le rejoue en tapant sur des carrés. Cela s'appelle un sample. Le groupe Public Enemy en empile jusqu'à fabriquer un mur de bruit, sur lequel Chuck D parle de politique.", pic: "chuckd"},
      {p: "D'autres préfèrent l'humour et les fleurs, comme De La Soul. Et les femmes prennent le micro : Salt-N-Pepa font danser avec Push It, et Queen Latifah sort Ladies First à dix-neuf ans.", pic: "pushit"},
      {h: "La lettre du FBI"},
      {p: "À Compton, près de Los Angeles, le groupe N.W.A raconte les gangs et la police, sans filtre. Les radios le passent à peine, et pourtant son album dépasse le million de ventes. En août 1989, un responsable du FBI écrit à sa maison de disques pour se plaindre d'une chanson. La lettre rend le groupe encore plus célèbre.", pic: "fbi"},
      {note: "Et en France ?", p: "En mai 1990 sort Rapattitude, la première compilation de rap français, avec NTM, Assassin et Dee Nasty. L'année suivante, MC Solaar fait connaître le rap à tout le pays avec Bouge de là."},
      {p: "En 1991, un juge de New York donne tort au rappeur Biz Markie : prendre un sample sans autorisation, c'est interdit. Empiler les disques des autres devient risqué, et cher. Il va falloir trouver un autre son."}
    ],
    keep: ["Rimes cachées, samples empilés, humour ou colère : en cinq ans, le rap devient un art d'album.", "Avec N.W.A, une deuxième capitale apparaît : Los Angeles. New York n'est plus seule."]
  },
  cotes: {
    when: "1992-1997", place: "Los Angeles, New York, Paris, Marseille", title: "Deux côtes, deux morts, et une voix en France",
    here: "Los Angeles, fin avril 1992. Des policiers filmés en train de frapper un automobiliste noir, Rodney King, viennent d'être acquittés. La ville s'embrase.",
    story: [
      {h: "La basse et le soleil"},
      {p: "Pendant plusieurs jours, des quartiers brûlent et l'armée patrouille. Ce que N.W.A racontait quatre ans plus tôt est maintenant à la télévision, partout dans le monde.", pic: "feu"},
      {p: "En décembre, Dr. Dre, un ancien du groupe, sort The Chronic. Il ralentit le tempo, emprunte ses grosses basses au funk de Parliament-Funkadelic et ajoute un synthé qui siffle. C'est le G-funk, une musique faite pour rouler lentement, vitres baissées. Un débutant y rappe d'une voix traînante : Snoop Dogg.", pic: "lowrider"},
      {h: "New York répond"},
      {who: "Nas", role: "Vingt ans, et un premier album, 1994", pic: "nas", p: "Nas a grandi à Queensbridge, un immense ensemble de logements sociaux. Il a commencé à écrire à seize ans. Dans Illmatic, il décrit ses voisins, ses amis disparus, ce qu'il voit de sa fenêtre. À sa sortie, l'album se vend peu. Il est aujourd'hui l'un des plus admirés de toute l'histoire du rap."},
      {p: "À Staten Island, neuf amateurs de films de kung-fu s'entassent dans un petit studio pas cher. En 1993, le Wu-Tang Clan impose un son sale et sombre, à l'opposé du soleil californien.", pic: "wutang"},
      {p: "Entre les deux côtes, la rivalité tourne mal. 2Pac, à l'ouest, et The Notorious B.I.G., à l'est, avaient été amis. Ils sont tués par balles à six mois d'écart, en septembre 1996 et en mars 1997. Ils avaient 25 et 24 ans."},
      {h: "La France trouve sa voix"},
      {p: "En France, le rap grandit vite, et dans tous les sens. MC Solaar, né à Dakar et élevé en région parisienne, joue avec les mots comme un poète. Son album Prose combat sort en 1994.", pic: "solaar"},
      {p: "NTM, de Saint-Denis, choisit la colère. Après un concert où le groupe insulte la police, un premier jugement, en 1996, condamne ses deux rappeurs à de la prison ferme et leur interdit d'exercer leur métier pendant six mois. Le pays entier se demande ce qu'une chanson a le droit de dire.", pic: "ntm"},
      {p: "À Marseille, IAM préfère les longues histoires et les films de sabre. Le 18 mars 1997, L'École du micro d'argent paraît. Il s'en vendra plus d'un million.", pic: "iam"}
    ],
    keep: ["Le soleil de Los Angeles contre l'ombre de New York : la rivalité donne des chefs-d'œuvre, et deux morts.", "En France, Solaar, NTM et IAM prouvent que le rap peut parler une autre langue que l'anglais."]
  },
  monde: {
    when: "1998-2007", place: "Atlanta, Virginie, Detroit", title: "Le hip-hop devient la musique de tout le monde",
    here: "Nous sommes en 1998. Le hip-hop a vingt-cinq ans. Après le deuil, il change de visages et de villes, et il va arriver tout en haut.",
    story: [
      {h: "Une femme au sommet"},
      {who: "Lauryn Hill", role: "Elle rappe, chante, écrit et produit, 1998", pic: "lauryn", p: "Pendant une pause de son groupe, les Fugees, Lauryn Hill enregistre un album à elle, en partie à Kingston, en Jamaïque. Elle y mélange le rap, la soul et le reggae, et parle d'amour et d'éducation. En 1999, The Miseducation of Lauryn Hill est sacré album de l'année aux Grammy Awards. C'est la première fois pour un album de hip-hop."},
      {h: "Des laboratoires partout"},
      {p: "En Virginie, Missy Elliott et son ami Timbaland fabriquent des rythmes pleins de trous et de bruits bizarres. En 2002, dans Work It, elle fait même tourner un bout de refrain à l'envers. Vingt et un ans plus tard, elle sera la première rappeuse à entrer au Rock and Roll Hall of Fame.", pic: "missy"},
      {p: "À Atlanta, André 3000 et Big Boi, alias OutKast, mélangent le rap, le funk et la pop. En 2003, Hey Ya! fait danser la planète. L'année suivante, leur double album devient à son tour album de l'année.", pic: "outkast"},
      {p: "À Detroit, un rappeur blanc produit par Dr. Dre provoque tout le monde, y compris lui-même. En 2000, Eminem vend 1,76 million d'albums en une seule semaine aux États-Unis.", pic: "robin"},
      {h: "Le musicien de la machine"},
      {p: "Toujours à Detroit, J Dilla joue de sa MPC comme d'une batterie. Ses rythmes trébuchent un peu, et c'est ce qui les rend humains. Gravement malade, il termine Donuts, trente et un morceaux sans paroles, courts comme des souvenirs. L'album sort le 7 février 2006, le jour de ses 32 ans. Il meurt trois jours plus tard.", pic: "mpc"},
      {note: "Et en France ?", p: "Diam's est née à Chypre et a grandi en région parisienne. En 2006, elle sort Dans ma bulle, écrit après les émeutes de 2005 dans les banlieues. L'album devient disque de diamant. Beaucoup de filles se reconnaissent enfin dans une rappeuse."},
      {p: "En trente-quatre ans, une fête d'immeuble est devenue une musique qu'on entend partout. Mais les disques, eux, commencent à disparaître des magasins."}
    ],
    keep: ["Le hip-hop n'a plus de capitale : Atlanta, la Virginie, Detroit et la France inventent chacune leur son.", "Lauryn Hill puis OutKast reçoivent le plus grand prix de l'industrie. Reste à survivre à Internet."]
  },
  ecrans: {
    when: "2008-2016", place: "Sur Internet", title: "Une chambre, un ordinateur, un public",
    here: "Nous sommes en 2008. On achète moins de disques, on regarde des clips en ligne, puis on écoute en streaming. Qui a encore besoin d'une maison de disques ?",
    story: [
      {h: "Le droit d'être triste"},
      {p: "Kanye West a perdu sa mère. En novembre 2008, au lieu de rapper, il chante, la voix déformée par un logiciel, l'Auto-Tune. Derrière lui, le battement de la TR-808, la vieille machine de 1980. 808s & Heartbreak surprend, puis devient un modèle : le rap mélancolique d'aujourd'hui lui doit beaucoup. À partir de 2022, ses propos antisémites lui feront perdre une grande partie de ses soutiens."},
      {h: "Se faire connaître tout seul"},
      {p: "À Caen, Orelsan met ses chansons sur le site MySpace. Il y parle d'ennui, de petites villes et de gens qui n'ont pas l'air de rappeurs. Le public se reconnaît.", pic: "orelsan"},
      {p: "Avec son ami Gringe, il forme les Casseurs Flowters. Leur nom est un jeu de mots avec les deux cambrioleurs maladroits du film Maman, j'ai raté l'avion.", pic: "casseurs"},
      {p: "À Paris, Nekfeu grandit en groupe, avec S-Crew et 1995. Le 1er décembre 2016, devant la salle pleine de Bercy, il annonce un nouvel album, Cyborg. Il est déjà en ligne : pas d'affiche, pas d'attente. Le téléphone a remplacé le magasin.", pic: "nekfeu"},
      {who: "PNL", role: "Deux frères qui ne parlent qu'en musique, 2015", p: "Ademo et N.O.S viennent des Tarterêts, à Corbeil-Essonnes. Ils ne donnent aucune interview. À la place, des clips tournés comme des films. Le monde ou rien, filmé en partie dans un quartier de Naples, sort en juin 2015 et les rend célèbres. Leur silence fait parler tout le monde."},
      {h: "Un album pour toute une histoire"},
      {p: "En 2015, Kendrick Lamar, de Compton, sort To Pimp a Butterfly. Il y invite des musiciens de jazz, dont le saxophoniste Kamasi Washington, et y rassemble le funk, la soul et le rap. C'est l'histoire de la musique noire américaine en un seul disque.", pic: "kendrick"},
      {note: "Une chanson dans la rue", p: "Un titre de cet album, Alright, est repris dans les manifestations du mouvement Black Lives Matter, contre les violences policières. Trente-trois ans après The Message, le rap raconte toujours ce que la rue voit. Mais cette fois, la rue chante avec lui."}
    ],
    keep: ["Internet permet de se lancer sans maison de disques, et le rap est le premier à en profiter.", "Il devient plus intime, plus chanté, plus musical. Il ne lui manque que d'être pris au sérieux."]
  },
  aujourdhui: {
    when: "Depuis 2017", place: "Partout", title: "Du 1520 Sedgwick Avenue au reste du monde",
    here: "Nous y sommes. Le hip-hop a plus de cinquante ans. Les portes qui lui étaient fermées s'ouvrent les unes après les autres.",
    story: [
      {h: "Pris au sérieux"},
      {p: "En 2018, l'album DAMN., de Kendrick Lamar, reçoit le prix Pulitzer de musique. Jusque-là, ce prix américain n'était allé qu'à des artistes classiques ou de jazz. Un rappeur de Compton entre dans la même liste."},
      {p: "Le 13 février 2022, Dr. Dre, Snoop Dogg, Eminem, Mary J. Blige et Kendrick Lamar jouent à la mi-temps du Super Bowl. C'est la première entièrement consacrée au hip-hop. Kendrick Lamar y retourne en vedette trois ans plus tard, devant 133,5 millions de personnes."},
      {p: "Le rap entre même dans les ministères. En 2023, Rakim, l'homme aux rimes cachées de 1987, joue au département d'État, à Washington, là où travaillent les diplomates.", pic: "rakim"},
      {h: "Une langue que tout le monde parle"},
      {who: "Little Simz", role: "Londres, prix Mercury 2022", pic: "simz", p: "Ses parents viennent du Nigeria. Elle grandit dans un logement social de Londres et sort ses trois premiers albums sans grande maison de disques. Le quatrième, ample comme un film, gagne le prix Mercury, le plus réputé au Royaume-Uni."},
      {p: "Aux États-Unis, Tyler, the Creator construit pour chaque album un personnage, un décor et une couleur. Un concert de rap ressemble désormais à un film.", pic: "tyler"},
      {p: "En France, PNL sort en 2019 un clip filmé en partie sur la tour Eiffel, vu plus de douze millions de fois en deux jours. Selon une étude de 2022, le pays est devenu le plus grand marché du hip-hop en Europe."},
      {note: "Des b-boys aux Jeux olympiques", p: "Les 9 et 10 août 2024, place de la Concorde, à Paris, la danse née sur les breaks de Kool Herc devient une épreuve olympique. La Japonaise Ami gagne l'or. Chez les hommes, le Français Dany Dann prend l'argent."},
      {h: "Retour à la maison"},
      {p: "Et la salle du début ? L'immeuble est toujours debout. L'État de New York l'a reconnu en 2007 comme le lieu de naissance du hip-hop. Des légendes y passent encore, et Cindy Campbell y revient. Sa fête à 25 cents dure depuis plus de cinquante ans.", pic: "cindy"}
    ],
    keep: ["Prix Pulitzer, Super Bowl, Jeux olympiques : le hip-hop est entré partout où on ne l'attendait pas.", "Deux disques, un micro, une piste de danse : quand tu entends une boucle, tu entends encore le Bronx."]
  }
};
