/* Reggae, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Sound system (Jamaican), Prince Buster, The Skatalites, Millie Small, Coxsone Dodd, Duke Reid, Rocksteady, Toots and the Maytals, Desmond Dekker, The Harder They Come, Catch a Fire, King Tubby, Lee Scratch Perry, Smile Jamaica Concert, One Love Peace Concert, Alpha Blondy, Lucky Dube, Aux armes et cætera, Under Mi Sleng Teng, Reggaeton, Reggae (UNESCO), Koffee. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  ska: {
    when: "1948-1965", place: "Kingston, Jamaïque", title: "Des haut-parleurs grands comme des armoires",
    here: "Kingston, un samedi soir des années 1950. La Jamaïque est encore une colonie britannique. Presque personne n'a de tourne-disque chez soi. Alors, on sort écouter la rue.",
    story: [
      {h: "Le sound system"},
      {p: "Un camion s'arrête sur un terrain vague. On en descend des enceintes hautes comme des armoires, un groupe électrogène, des caisses de bière. C'est un sound system. Les basses font vibrer les murs, et des centaines de gens dansent sur des disques américains.", pic: "kingston"},
      {p: "Deux patrons se font la guerre. Coxsone Dodd, qui a rapporté des disques introuvables des États-Unis, et Duke Reid, un ancien policier qui arrive à ses fêtes avec des pistolets à la ceinture. Pour garder l'avantage, ils effacent le nom des chansons sur les étiquettes."},
      {h: "À l'envers"},
      {p: "Vers 1959, l'Amérique passe à un rock plus lisse, et Kingston s'ennuie. Les sound systems se mettent à enregistrer leurs propres musiciens. Ceux-ci gardent le rythme américain, mais appuient là où personne n'appuie : entre les temps. On appelle ça le ska."},
      {p: "Le 6 août 1962, l'île devient indépendante, après des années de combat politique. Le ska, rapide et joyeux, devient la bande-son de la fête.", pic: "manley"},
      {p: "Prince Buster, un ancien boxeur, fait venir des percussionnistes rastas dans un studio, ce que personne n'osait.", pic: "buster"},
      {p: "En 1964, les meilleurs musiciens de l'île forment les Skatalites. Le groupe ne tient que quatorze mois environ, mais il fixe le style pour toujours.", pic: "skatalites"},
      {who: "Millie Small", role: "Une adolescente au sommet, 1964", pic: "millie", p: "Elle a 16 ans quand elle enregistre à Londres My Boy Lollipop. La chanson monte à la deuxième place en Angleterre et aux États-Unis, et se vend par millions. Pour beaucoup d'Européens, c'est la première fois qu'ils entendent la Jamaïque."},
      {note: "Le contretemps", p: "Compte un, deux, trois, quatre. Maintenant, tape dans tes mains entre les chiffres. Tu viens de jouer la guitare du ska."}
    ],
    keep: ["Les sound systems font naître une industrie du disque à Kingston, et le ska avec elle.", "L'accent tombe entre les temps. Il suffit maintenant de ralentir."]
  },
  rocksteady: {
    when: "1966-1971", place: "Kingston et Londres", title: "Trop chaud pour danser vite",
    here: "Kingston, été 1966. On raconte qu'il a fait si chaud, cette année-là, que les danseurs ne tenaient plus le rythme. Les orchestres ralentissent.",
    story: [
      {h: "Deux ans de velours"},
      {p: "Le rocksteady ne dure que deux étés environ. La basse prend la première place, les cuivres se taisent, les voix chantent à trois. On danse presque sans bouger les pieds. On y parle d'amour, et aussi des rude boys, ces jeunes sans travail qui font peur aux journaux."},
      {h: "Le jour où l'empereur est venu"},
      {p: "Le 21 avril 1966, une foule immense envahit l'aéroport de Kingston. L'empereur d'Éthiopie, Haïlé Sélassié, arrive en visite. Les rastas voient en lui un messie, annoncé pour ramener les Noirs vers l'Afrique. Rita Marley est dans la foule. Beaucoup de musiciens vont se tourner vers cette foi."},
      {p: "Le quartier de Trench Town est l'un des plus pauvres de la ville. Dans ces cours où l'on partage la cuisine, trois garçons s'exercent à chanter ensemble. Ils s'appellent Bob Marley, Peter Tosh et Bunny Livingston.", pic: "mere"},
      {h: "Un mot nouveau"},
      {who: "Toots Hibbert", role: "Il a donné son nom au reggae", pic: "toots", p: "Fils de prédicateur, il chante comme à l'église. En 1968, avec les Maytals, il sort Do the Reggay. C'est la première chanson à employer le mot. La musique a encore ralenti, l'orgue fait des bulles, et la guitare découpe l'air."},
      {p: "La même année, Desmond Dekker chante Israelites, l'histoire d'un homme qui travaille trop et gagne trop peu. En 1969, elle est numéro un en Angleterre. À Londres, des jeunes ouvriers blancs au crâne rasé, les premiers skinheads, dansent sur ces disques avec leurs voisins jamaïcains.", pic: "dekker"},
      {p: "À Kingston, chaque coin de rue a sa petite boutique, et chaque boutique sa radio.", pic: "boutique"},
      {note: "Et les paroles ?", p: "Le reggae parle souvent de Babylone. Dans la Bible, c'est la ville qui a déporté tout un peuple. Pour les rastas, c'est la police, l'argent et l'injustice, ici et maintenant."}
    ],
    keep: ["Le ska ralentit, devient rocksteady, puis reggae en 1968. La basse mène.", "La foi rasta donne à la musique un message. Il lui faut un messager."]
  },
  roots: {
    when: "1972-1976", place: "Kingston", title: "Le reggae sort de l'île",
    here: "1972. Au cinéma, à Kingston, la foule casse les portes pour entrer. Pour la première fois, on voit sur l'écran la vraie ville, avec son accent.",
    story: [
      {h: "Un film et un disque"},
      {p: "Le film s'appelle The Harder They Come. Jimmy Cliff y joue un chanteur pauvre qui devient hors-la-loi. La bande originale fait le tour du monde. Le reggae a son premier visage.", pic: "cliff"},
      {who: "Bob Marley", role: "Le garçon de Trench Town", pic: "marley", p: "Sa mère est noire, son père est un Blanc qu'il a très peu connu. En 1972, les Wailers sont coincés en Angleterre, sans argent. Ils frappent à la porte d'Island Records. Le patron, Chris Blackwell, leur avance une somme sans contrat. On lui dit qu'il ne reverra jamais ses billets. Il reçoit Catch a Fire."},
      {p: "Blackwell, qui a grandi en Jamaïque, ajoute des guitares pour attirer le public du rock. Le disque se vend d'abord peu, puis de plus en plus.", pic: "blackwell"},
      {h: "Le réparateur de radios"},
      {p: "King Tubby répare des postes et des amplis à Kingston. Un jour, il coupe la voix d'une chanson et garde la basse et la batterie. Il ajoute de l'écho, fait disparaître un instrument, puis le ramène. Le public devient fou. Il vient d'inventer le dub, et avec lui le remix."},
      {p: "Pour la première fois, l'artiste est celui qui tourne les boutons.", pic: "console"},
      {p: "Lee Scratch Perry va plus loin. Dans son jardin, il construit un studio, le Black Ark, souffle de la fumée sur ses bandes et enterre des micros. Il y enregistre des chefs-d'œuvre, puis le studio part en fumée. Il dira qu'il y a mis le feu lui-même.", pic: "perry"},
      {p: "Pendant ce temps, Burning Spear chante la mémoire de l'esclavage, d'une voix presque en transe.", pic: "spear"},
      {note: "Parler sur le disque", p: "Dans les sound systems, un animateur parle et rime par-dessus la version sans voix. L'un d'eux s'appelle U-Roy. Un Jamaïcain émigré à New York, Kool Herc, emporte l'idée avec lui. Le hip-hop n'est pas loin."}
    ],
    keep: ["Un film, un album et un patron audacieux font sortir le reggae de l'île.", "Dans l'ombre, le dub invente le remix. Mais la politique se rapproche dangereusement de Marley."]
  },
  monde: {
    when: "1977-1984", place: "Londres, Kingston, Abidjan", title: "Une musique pour ceux qu'on n'écoute pas",
    here: "Le 3 décembre 1976, des hommes armés entrent chez Bob Marley et tirent. Il est touché au bras. Deux jours plus tard, il monte quand même sur scène, devant 80 000 personnes. Puis il part pour Londres.",
    story: [
      {h: "L'exil et le retour"},
      {p: "À Londres, il enregistre Exodus, sorti en 1977. En Jamaïque, les partisans des deux grands partis se tuent dans la rue."},
      {who: "Le concert One Love", role: "Deux ennemis main dans la main, 1978", pic: "crystal", p: "Le 22 avril 1978, Marley rentre chanter à Kingston. En pleine chanson, il appelle les deux chefs politiques rivaux, Michael Manley et Edward Seaga, et leur prend la main au-dessus de sa tête. Les violences ne s'arrêtent pas ce soir-là. Mais l'image reste."},
      {p: "Michael Manley dirige le pays. Il se servait lui-même des chansons de reggae dans ses campagnes.", pic: "premier"},
      {p: "Peter Tosh, qui a quitté le groupe, refuse ces belles images. Ce qu'il réclame, dit-il, c'est l'égalité des droits, pas la paix.", pic: "tosh"},
      {p: "Atteint d'un cancer, Bob Marley donne ses derniers concerts en 1980. Il meurt le 11 mai 1981. Il avait 36 ans.", pic: "ithrees"},
      {h: "Londres, Birmingham, Coventry"},
      {p: "En Angleterre, des enfants d'immigrés racontent la police et le froid. Linton Kwesi Johnson lit ses poèmes sur du dub. Steel Pulse vient de Birmingham.", pic: "lkj"},
      {p: "À Coventry, les Specials mêlent musiciens noirs et blancs, ska et punk, costumes noirs et blancs. En 1981, Ghost Town décrit une ville qui se vide, et elle est numéro un pendant que des quartiers entiers se révoltent.", pic: "specials"},
      {h: "Paris et l'Afrique"},
      {p: "En 1979, Serge Gainsbourg enregistre La Marseillaise en reggae, à Kingston. Des anciens parachutistes veulent empêcher un concert. Il la chante alors sans musique, le poing levé.", pic: "gainsbourg"},
      {p: "En Côte d'Ivoire, Alpha Blondy chante en dioula une bavure policière, Brigadier Sabari. Le reggae est rentré en Afrique, et il y trouve des millions d'oreilles. En Afrique du Sud, Lucky Dube suit.", pic: "blondy"}
    ],
    keep: ["Bob Marley meurt en 1981. Il est devenu la voix de ceux qui n'en ont pas, partout dans le monde.", "Le reggae se chante en anglais, en français et en dioula. À Kingston, les jeunes veulent autre chose."]
  },
  dancehall: {
    when: "1985-1999", place: "Kingston et Johannesburg", title: "Un petit clavier bon marché",
    here: "Kingston, février 1985. Deux jeunes jouent avec un clavier Casio, presque un jouet. L'un d'eux appuie sur la touche rock. Une boucle démarre.",
    story: [
      {h: "La nuit de Sleng Teng"},
      {p: "Wayne Smith et Noel Davey ralentissent la boucle et la portent au producteur King Jammy. Under Mi Sleng Teng n'a ni basse ni batterie jouées à la main. Lors d'une bataille de sound systems, le morceau écrase tout. En quelques semaines, chaque studio de l'île veut son rythme électronique."},
      {h: "La salle de danse"},
      {p: "On appelle ça le dancehall, du nom des salles où l'on danse. Yellowman en est la première grande star. Albinos, élevé dans un orphelinat et moqué toute son enfance, il a retourné la moquerie en rimes.", pic: "yellowman"},
      {p: "Au début des années 1990, une voix très grave s'impose : Buju Banton. Il a 19 ans quand son album devient le plus vendu de l'histoire de l'île. Une de ses chansons appelle à la violence contre les homosexuels. Elle lui vaudra des concerts annulés pendant des années.", pic: "buju"},
      {p: "Beenie Man et Bounty Killer se disputent le trône à coups de chansons.", pic: "beenie"},
      {h: "Le reggae contre l'apartheid"},
      {who: "Lucky Dube", role: "La voix de l'Afrique du Sud", pic: "dube", p: "Il était une vedette de musique zouloue. En 1984, il passe au reggae contre l'avis de sa maison de disques. Le régime de l'apartheid interdit un de ses albums. Il devient pourtant l'un des plus gros vendeurs de reggae au monde. Il est tué en 2007, à Johannesburg, lors d'un vol de voiture."},
      {h: "Un rythme prend le bateau"},
      {p: "En 1990, Shabba Ranks enregistre Dem Bow sur un rythme de Kingston. Au Panama et à Porto Rico, des jeunes s'en emparent et chantent dessus en espagnol. Ce rythme, à peine changé, bat aujourd'hui sous presque tout le reggaeton."},
      {note: "Le riddim", p: "En Jamaïque, une même musique sans voix, le riddim, sert à des dizaines de chanteurs. Personne ne crie au vol. Le jeu, c'est de faire mieux que les autres sur la même base."}
    ],
    keep: ["Un clavier bon marché fait basculer la Jamaïque dans l'électronique : c'est le dancehall.", "Ses rythmes voyagent, jusqu'à devenir le cœur du reggaeton."]
  },
  aujourdhui: {
    when: "Depuis 2000", place: "Le monde entier", title: "Une petite île, une très grande voix",
    here: "Nous y sommes. Le 29 novembre 2018, l'Unesco inscrit le reggae de Jamaïque au patrimoine de l'humanité, parmi les trésors à protéger. En réalité, il se porte plutôt bien.",
    story: [
      {h: "Les héritiers"},
      {p: "Le plus jeune fils de Bob Marley, Damian, avait 2 ans à la mort de son père. En 2005, Welcome to Jamrock montre l'île que les touristes ne voient pas. Il gagne deux Grammy Awards le même soir.", pic: "damian"},
      {p: "Sean Paul, lui, fait entrer le dancehall dans toutes les soirées du monde. En 2003, Get Busy est numéro un aux États-Unis. Avant la musique, il nageait dans l'équipe nationale de water-polo.", pic: "sean"},
      {p: "Spice s'impose dans un milieu très masculin et parle de tout, sans rougir.", pic: "spice"},
      {h: "Le retour aux racines"},
      {who: "Chronixx", role: "Ni nostalgie, ni copie", pic: "chronixx", p: "Fils de chanteur, né en 1992, il reprend les instruments et le message des années 1970 avec le son d'aujourd'hui. Autour de lui, on parle d'un renouveau du reggae, avec Protoje, Jah9 ou Kabaka Pyramid."},
      {p: "Protoje a aussi aidé une lycéenne de Spanish Town à se lancer. Elle s'appelle Koffee. En janvier 2020, à 19 ans, elle devient la première femme à gagner le Grammy du meilleur album de reggae.", pic: "protoje"},
      {h: "Partout chez lui"},
      {p: "Tiken Jah Fakoly, menacé en Côte d'Ivoire, vit au Mali et chante contre les présidents qui s'accrochent.", pic: "tiken"},
      {p: "Près de Lyon, à Saint-Étienne, Dub Inc remplit des salles dans toute l'Europe en mélangeant français, anglais et kabyle, presque sans passer à la radio. En 2018, l'Unesco inscrit le reggae de Jamaïque au patrimoine de l'humanité.", pic: "dubinc"},
      {note: "La maison de Hope Road", p: "La maison où l'on a tiré sur Bob Marley est devenue son musée. On peut encore y voir les impacts dans le mur. Des visiteurs du monde entier s'y arrêtent, et baissent la voix.", pic: "museum"}
    ],
    keep: ["Le reggae est devenu une langue mondiale, protégée par l'Unesco et toujours en colère.", "Du camion de Kingston au reggaeton, l'île continue de donner le rythme."]
  }
};
