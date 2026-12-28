/* Salsa, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Arsenio Rodríguez, Benny Moré, Celia Cruz, Machito, Palladium Ballroom, Tito Puente, Pérez Prado, Joe Cuba, Fania Records, Willie Colón, Héctor Lavoe, Fania All-Stars, Young Lords, La Lupe, Eddie Palmieri, Ray Barretto, Salsa music, Siembra, Pedro Navaja, Rubén Blades, Joe Arroyo, Oscar D'León, El Gran Combo de Puerto Rico, Grupo Niche, Salsa romántica, Marc Anthony, Los Van Van, Feria de Cali, Buena Vista Social Club, Orquesta de la Luz. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  cuba: {
    when: "Années 1930-1940", place: "La Havane", title: "Deux morceaux de bois",
    here: "La Havane, dans les années 1930. Un musicien tape deux petits bâtons l'un contre l'autre. Trois coups, puis deux. Tout l'orchestre se règle dessus.", open: "more",
    story: [
      {h: "La clé"},
      {p: "Ces bâtons s'appellent des claves, la clé en espagnol. Leur rythme vient d'Afrique, apporté par des hommes et des femmes réduits en esclavage. On ne l'entend pas toujours, mais chaque musicien l'a dans la tête. Jouer à côté, c'est comme parler sans grammaire.", pic: "claves"},
      {p: "Avec les claves, une guitare et des voix, les Cubains jouent le son. On commence par une chanson tranquille. Puis vient un moment où le chanteur improvise, et où le chœur lui répond la même phrase, encore et encore. C'est là que les danseurs se lâchent."},
      {p: "Tout commence dans l'est de l'île, à la campagne. On y chante en dansant, avec une petite guitare à trois paires de cordes, le tres. Au début du siècle, des soldats et des ouvriers apportent cette musique à La Havane. On la trouve trop noire pour les beaux quartiers. Vingt ans plus tard, elle passe à la radio."},
      {who: "Arsenio Rodríguez", role: "Aveugle depuis l'âge de sept ans", p: "Dans les années 1940, il trouve le son trop maigre. Il ajoute un piano, plusieurs trompettes et un gros tambour que l'on jouait surtout dans la rue, la conga. Il écrit près de deux cents chansons. Presque tout ce que l'on appellera salsa est déjà dans son orchestre. On l'appelle le Merveilleux Aveugle. Il part à New York pour se faire opérer des yeux. Un médecin lui dit qu'il n'y a rien à faire. Il rentre à l'hôtel et écrit une chanson, La vida es un sueño : la vie est un songe."},
      {h: "Les nuits de La Havane"},
      {p: "La ville est pleine de cabarets, d'hôtels et de touristes américains. Dehors, la plupart des gens sont pauvres. Dans la rue, les cireurs de chaussures tapent le rythme sur leur boîte. Les orchestres noirs jouent parfois dans des clubs où ils ne pourraient pas s'asseoir.", pic: "rue"},
      {p: "Au Tropicana, on danse sous les arbres, avec des orchestres de vingt musiciens.", pic: "tropicana"},
      {p: "On y invente sans arrêt de nouvelles danses. Le mambo est nerveux et brillant. Le cha-cha-cha, plus sage, naît vers 1953 dans l'orchestre du violoniste Enrique Jorrín. Il a remarqué que les danseurs se trompaient, et il leur écrit une musique plus facile à suivre. Leurs pieds, en frottant le sol, lui donnent son nom."},
      {p: "Le plus aimé de tous s'appelle Benny Moré. Il dirige son grand orchestre avec sa canne, son chapeau et ses pieds. Il meurt à 43 ans, et l'île entière le pleure. Il n'a jamais appris à lire la musique. Il chante les idées à ses musiciens, qui les écrivent."},
      {note: "Une musique qui voyage", p: "Les marins, les disques et la radio emportent ces rythmes jusqu'à New York. Des musiciens cubains et portoricains s'y installent. Ils ne savent pas encore qu'ils emportent la salsa dans leurs valises.", pic: "tropicana2"}
    ],
    keep: ["Tout part de Cuba : la clave, le son et ses réponses entre le chanteur et le chœur.", "Arsenio Rodríguez lui donne ses cuivres, son piano et ses congas."],
    next: "À New York, le froid surprend, le travail est dur, et les loyers sont chers. Mais il y a des salles immenses, des orchestres de jazz et des oreilles curieuses. Près de Broadway, un ancien cours de danse a du mal à remplir ses lundis."
  },
  palladium: {
    when: "1948-1964", place: "New York", title: "Le Palladium, au coin de Broadway",
    here: "New York, au début des années 1950. Au coin de Broadway et de la 53e rue, un escalier mène à une salle où l'on danse le mambo.", open: "puente",
    story: [
      {h: "Un orchestre à deux passeports"},
      {who: "Machito et Graciela", role: "Le frère et la sœur adoptive", pic: "graciela", p: "En 1940, le chanteur Machito fonde à New York un orchestre qu'il appelle les Afro-Cubans. Le mot africain, écrit en grand sur une affiche, est un geste courageux. Son directeur musical, Mario Bauzá, mélange les tambours de La Havane et les cuivres du jazz de Harlem. Un de leurs morceaux, Tanga, passe pour le premier mariage réussi entre le jazz et le rythme cubain."},
      {p: "Le jazz écoute avec attention. En 1947, le trompettiste Dizzy Gillespie engage un joueur de conga de La Havane, Chano Pozo. Ils n'ont presque pas de langue commune. Ils écrivent pourtant Manteca, et le jazz change de hanches. L'année suivante, Pozo est tué dans un bar de Harlem."},
      {p: "Cette musique attire tout le monde. Au Palladium, on trouve des Portoricains du quartier, des Italiens, des Juifs, des Noirs américains et des vedettes de cinéma. Dans une ville où beaucoup de salles séparent encore les gens, ici, on ne regarde que vos pieds. Le mercredi, il y a des concours, et l'on vient voir les meilleurs danseurs comme on irait au cirque.", pic: "machito"},
      {h: "Le roi des timbales"},
      {p: "Tito Puente est né à Harlem de parents portoricains. Il place ses tambours, les timbales, tout devant et joue debout. Avec Machito et Tito Rodríguez, il se dispute chaque semaine le titre du meilleur orchestre. Ce sont les danseurs qui votent, avec leurs jambes. On l'appelle El Rey, le roi."},
      {p: "Aujourd'hui, une rue de son quartier porte son nom.", pic: "way"},
      {p: "En 1963, il enregistre Oye Cómo Va. Sept ans plus tard, un jeune guitariste né au Mexique, Carlos Santana, en fera un succès mondial.", pic: "timbales"},
      {p: "Au même moment, Pérez Prado, un Cubain au cri reconnaissable entre mille, emmène le mambo en tête des ventes aux États-Unis. Sa version de Cerisiers roses et Pommiers blancs, une chanson française, reste dix semaines au sommet en 1955.", pic: "prado"},
      {h: "La porte se ferme"},
      {p: "En 1959, la révolution triomphe à Cuba. Bientôt, les États-Unis coupent les ponts avec l'île. Plus de disques, plus d'orchestres invités. À New York, les musiciens doivent maintenant inventer tout seuls. Des musiciens se retrouvent coincés d'un côté ou de l'autre, parfois séparés de leur famille pour toujours."},
      {note: "L'exil de Celia Cruz", p: "En 1960, la chanteuse la plus célèbre de Cuba part jouer au Mexique avec son orchestre. Elle ne reviendra pas. Le gouvernement ne la laissera même pas rentrer pour l'enterrement de sa mère. Sur scène, elle ne montre rien. Elle chante, elle rit, elle porte des robes comme des feux d'artifice. Son mari, le trompettiste Pedro Knight, l'accompagne partout. Elle lui doit, dit-elle, de tenir debout.", pic: "celia57"}
    ],
    keep: ["Au Palladium, New York apprend le mambo et les gens dansent ensemble, quelle que soit leur couleur.", "Quand Cuba se ferme, l'avenir de cette musique se joue à New York."],
    next: "Le Palladium perd le droit de vendre de l'alcool, et ferme en 1966. Les grands orchestres coûtent trop cher. Dans les quartiers, des adolescents nés ici parlent espagnol à leur mère et anglais à leurs copains. Ils veulent une musique qui fasse pareil."
  },
  barrio: {
    when: "1965-1970", place: "Le Bronx, El Barrio", title: "Des disques dans un coffre de voiture",
    here: "Le Bronx, 1967. Un garçon de 17 ans enregistre son premier album. Il joue du trombone, et il joue fort.", open: "cosa",
    story: [
      {note: "Avant la colère, une fête en anglais", p: "Vers 1966, les jeunes Portoricains de New York inventent le boogaloo : un peu de mambo, beaucoup de soul, et des paroles en anglais. I Like It Like That, de Pete Rodríguez, tourne dans toutes les fêtes. La mode dure deux ou trois ans. Cinquante ans plus tard, la rappeuse Cardi B en fera un tube mondial."},
      {h: "Fania"},
      {p: "Le musicien dominicain Johnny Pacheco trouve qu'on le paie mal. En 1964, avec un avocat, Jerry Masucci, il crée sa propre maison de disques, Fania. Au début, il livre lui-même les magasins, avec les disques dans le coffre de sa voiture. Masucci s'occupe des contrats, Pacheco des oreilles. Peu à peu, ils signent presque tous les bons musiciens de la ville.", pic: "pacheco"},
      {who: "Willie Colón", role: "Tromboniste, né dans le Bronx", p: "Il a 15 ans quand Fania lui fait signer un contrat, et 17 quand sort son premier album. Son trombone gronde comme un camion. Sur ses pochettes, il joue au gangster pour se moquer de l'image que l'on donne des Portoricains. Il est mort en février 2026."},
      {p: "À côté de lui, il y a un chanteur maigre et drôle, arrivé de Ponce, à Porto Rico, à 16 ans. Héctor Lavoe a la voix des paysans de son île. À eux deux, ils réunissent la campagne perdue et la rue de New York. Il ne sait pas danser, dit-il en riant, et fait danser tout le monde.", pic: "colonlavoe"},
      {h: "Des cuivres en colère"},
      {p: "Eddie Palmieri avait montré la voie dès 1961 en remplaçant les trompettes par des trombones. Son piano part parfois si loin que les danseurs s'arrêtent pour écouter. On les compare à un troupeau d'éléphants qui rugit. Il n'a jamais cessé d'étudier l'harmonie, comme un savant qui aurait le sens de la fête.", pic: "palmieri"},
      {p: "À cette époque, un tromboniste coûte moins cher que quatre trompettistes, et il fait plus de bruit. Les petites salles du Bronx n'en demandaient pas davantage. Une question d'argent vient de créer un son."},
      {p: "Le quartier va mal. Les immeubles brûlent, les ordures s'entassent, l'hôpital tombe en ruine. En 1970, de jeunes Portoricains, les Young Lords, occupent l'hôpital Lincoln pour demander qu'on soigne les gens dignement. Ils y restent une journée, avec des médecins volontaires.", pic: "hopital"},
      {p: "Leurs affiches réclament la santé, la nourriture, le logement et l'école. La musique du quartier devient, elle aussi, une façon de se tenir droit.", pic: "younglords"},
      {note: "La reine que rien n'arrête", p: "La Cubaine La Lupe pleure, rit, mord ses bijoux et jette ses chaussures dans le public. En 1967, New York la proclame reine de la soul latine. Née à Santiago de Cuba, elle a dû quitter l'île, où l'on trouvait ses gestes trop scandaleux. Elle finira sa vie dans la foi, loin des scènes, presque sans argent.", pic: "lupe"}
    ],
    keep: ["La salsa grandit chez les enfants portoricains de New York, dans des quartiers abandonnés.", "Le trombone de Willie Colón et la voix d'Héctor Lavoe lui donnent son caractère."],
    next: "Il y a maintenant une maison de disques, des quartiers entiers de musiciens et un public qui se reconnaît. Il manque deux choses : un lieu assez grand pour tout le monde, et un mot que l'on puisse écrire sur une affiche."
  },
  fania: {
    when: "1971-1977", place: "Manhattan, le Bronx, Kinshasa", title: "Quarante mille personnes sur la pelouse",
    here: "New York, 26 août 1971. Dans une salle nommée le Cheetah, toutes les vedettes de Fania montent sur scène en même temps. Les caméras tournent.", open: "stade",
    story: [
      {h: "Un mot pour tout cela"},
      {p: "Le public du Cheetah danse, crie et lève les bras. De cette nuit, on tire quatre disques et un film, Our Latin Thing. Le film ne montre pas que la scène : on y voit des enfants, des toits, des marchands de glaces, un quartier qui se regarde enfin au cinéma."},
      {p: "Il y avait le mambo, le son, la guaracha, la plena. Pour vendre des disques, c'est compliqué. Au début des années 1970, un seul mot s'impose dans les magazines et à la télévision : salsa, la sauce. Tito Puente grogne : la seule salsa qu'il connaît, dit-il, se vend en bouteille. D'autres protestent : pourquoi changer le nom d'une musique cubaine ? Mais le mot se crie facilement, et il fait saliver."},
      {p: "Le 24 août 1973, les Fania All-Stars jouent au Yankee Stadium, le temple du baseball. Plus de 40 000 personnes viennent. Pendant un duel de congas entre Ray Barretto et Mongo Santamaría, le public saute les barrières et envahit la pelouse. Le concert doit s'arrêter."},
      {p: "À quelques rues du stade, des quartiers entiers sont en ruine. Pour une nuit, le Bronx était le centre du monde. Les propriétaires laissent brûler les immeubles, et les pompiers ne savent plus où aller.", pic: "bronx73"},
      {h: "La voix de tous"},
      {who: "Héctor Lavoe", role: "El Cantante, le chanteur", pic: "lavoe", p: "En 1974, Willie Colón le pousse à chanter seul. Il arrive en retard à presque tous ses concerts, et en fait une plaisanterie : c'est vous qui êtes venus trop tôt. Derrière les blagues, il y a la drogue et des deuils. Il meurt en 1993. Son public chante autour de son cercueil dans les rues de New York. La chanson El Cantante, écrite pour lui par Rubén Blades, raconte un homme que l'on applaudit sans jamais lui demander comment il va."},
      {p: "À Ponce, sa ville, sa statue regarde la mer. On y laisse des fleurs, et parfois une bière.", pic: "statue"},
      {p: "Ray Barretto, lui, joue des congas comme on raconte une vie. Il a appris à en jouer comme jeune soldat en Allemagne, en écoutant des disques de jazz.", pic: "barretto"},
      {p: "À Porto Rico, El Gran Combo, fondé en 1962 par le pianiste Rafael Ithier, devient l'orchestre de toutes les fêtes. On l'appelle l'université de la salsa. Cinquante ans plus tard, il tourne encore.", pic: "combo"},
      {note: "Un combat de boxe et une chanteuse", p: "En septembre 1974, avant le combat entre Ali et Foreman, un festival réunit à Kinshasa James Brown et Celia Cruz. Au Zaïre, le public connaît déjà ces rythmes. La clave était partie d'Afrique. La voilà de retour. Celia Cruz, qui vient de rejoindre la famille Fania, chante devant des dizaines de milliers de gens. Il n'y a pas besoin de traduire.", pic: "celiadress"}
    ],
    keep: ["Dans les années 1970, un mot, salsa, et un label, Fania, réunissent toutes ces musiques.", "Au Yankee Stadium, les Latinos de New York découvrent combien ils sont nombreux."],
    next: "La fête est immense, et les affaires sont bonnes. Pourtant, un jeune homme qui trie les lettres dans les bureaux de Fania s'ennuie un peu. Il aime danser, mais il trouve que les chansons pourraient aussi raconter une histoire, avec un début et une fin."
  },
  siembra: {
    when: "1978-1986", place: "New York, Caracas, Cali", title: "Des chansons qui racontent la rue",
    here: "New York, décembre 1978. Une chanson de plus de sept minutes raconte la mort d'un petit bandit au coin d'une rue. Les radios la trouvent trop longue.", open: "blades",
    story: [
      {h: "Un étudiant en droit au courrier"},
      {who: "Rubén Blades", role: "Chanteur et avocat, né au Panama", p: "Arrivé à New York, il trie d'abord le courrier de Fania. Puis il écrit pour les autres, et enfin il chante. Dans Pedro Navaja, un voyou à la dent en or attaque une femme, et rien ne se passe comme prévu. Il s'est inspiré d'une vieille chanson allemande, Mack the Knife."},
      {p: "L'album s'appelle Siembra, les semailles. Willie Colón le produit. Il devient le disque de salsa le plus vendu de l'histoire. On découvre qu'on peut danser et réfléchir en même temps. En 1994, Blades se présente à l'élection présidentielle de son pays. Il perd, mais deviendra ministre dix ans plus tard. Une autre chanson, Plástico, se moque des gens qui n'aiment que les apparences, sur un début presque disco. À la fin, on appelle un par un les pays d'Amérique latine, et les salles répondent : présent."},
      {p: "Tout cela ne plaît pas à tous. Des patrons de radio trouvent ces paroles trop politiques, et à Miami, certaines chansons sont longtemps mal vues. Le public, lui, apprend les textes par cœur, comme des petits films que l'on se raconte."},
      {h: "Le continent répond"},
      {p: "Au Venezuela, Oscar D'León conduisait un taxi et travaillait à l'usine. En 1974, il chante Llorarás. Il danse avec sa contrebasse comme avec une cavalière. On l'appelle le Lion, et il rugit volontiers.", pic: "dleon"},
      {p: "En Colombie, Joe Arroyo sort Rebelión, l'histoire d'un esclave de Carthagène, au XVIIe siècle, qui se révolte parce qu'on frappe sa femme. C'est l'une des chansons les plus dansées du continent, et l'une des plus graves. Il avait commencé enfant, en chantant dans des bars de Carthagène. Il invente même son propre mélange, plein de rythmes de la côte et des îles voisines, et le nomme le joeson.", pic: "arroyo"},
      {p: "La salsa passe ainsi de ville en ville, et chaque ville garde l'accent. À Caracas, on aime les longues parties de piano. À Porto Rico, on veut des cuivres impeccables. En Colombie, il faut que cela coure."},
      {p: "À Cali, le Grupo Niche écrit en 1984 un hymne à sa ville, Cali Pachanguero. On le joue encore à chaque Noël, dans toutes les rues. Son fondateur, Jairo Varela, vient du Chocó, une région noire et pauvre, au bord du Pacifique.", pic: "niche"},
      {note: "La ville qui passait les disques trop vite", p: "À Cali, les danseurs trouvaient les disques de New York trop lents. Des DJ se sont mis à passer les 33 tours en 45. Pour suivre, il a fallu inventer des jeux de jambes incroyables. On danse encore comme cela aujourd'hui. Les pieds vont si vite que le haut du corps semble ne pas être au courant.", pic: "museo"}
    ],
    keep: ["Avec Siembra, la salsa parle de politique, de pauvreté et d'espoir.", "Venezuela, Colombie, Panama : chaque pays a maintenant la sienne."],
    next: "Les grandes histoires fatiguent un peu les radios. Fania a des ennuis d'argent, les musiciens réclament leur dû, et une danse dominicaine, le merengue, remplit les pistes. Pour survivre, la salsa va baisser la voix et se rapprocher de l'oreille."
  },
  romantica: {
    when: "1987-2003", place: "Porto Rico, New York, La Havane", title: "Des mots doux et des chemises en soie",
    here: "Porto Rico, à la fin des années 1980. À la radio, on n'entend plus parler de la rue. On entend parler de draps, de nuits et de baisers.", open: "vanvan",
    story: [
      {h: "La salsa romantique"},
      {p: "Eddie Santiago, Frankie Ruiz ou Jerry Rivera chantent des histoires d'amour sur un rythme plus lisse. Les anciens s'étranglent et parlent de salsa de chambre à coucher. Les ventes, elles, explosent. Les cuivres se font plus discrets, la batterie électronique arrive, et le chanteur devient plus important que l'orchestre.", pic: "santiago"},
      {p: "En 1992, Jerry Rivera a 19 ans quand son album Cuenta Conmigo bat des records. On l'appelle le bébé de la salsa. Des collégiennes découpent sa photo.", pic: "rivera"},
      {p: "Gilberto Santa Rosa fait le pont. Il a la douceur des nouveaux et l'art d'improviser des anciens. Donnez-lui un mot du public, il en fait un couplet.", pic: "santarosa"},
      {h: "Des enfants de la house"},
      {who: "Marc Anthony", role: "Né à New York de parents portoricains", pic: "marc", p: "Il débute dans les clubs de house et ne chante qu'en anglais. En 1993, il passe à l'espagnol. Sa voix monte comme à l'opéra. En quelques années, il devient le chanteur de salsa le plus vendu de tous, et remplit les plus grandes salles de New York. Au cinéma, en 2006, il jouera Héctor Lavoe, avec Jennifer Lopez."},
      {p: "La chanteuse La India vient des mêmes clubs. Sur scène, elle fume parfois le cigare. Beaucoup de femmes reprennent ses chansons comme des déclarations d'indépendance. En 1994, elle chante avec Marc Anthony Vivir lo nuestro, un duo où chacun essaie de monter plus haut que l'autre.", pic: "india"},
      {h: "Pendant ce temps, à Cuba"},
      {p: "À La Havane, on n'a jamais cessé de chercher. Depuis 1969, Los Van Van ajoutent basse électrique, trombones et batterie. Leur musique, la timba, est plus rapide et plus imprévisible. Après la chute de l'Union soviétique, Cuba manque de tout. On fait la queue pour le pain, l'électricité se coupe, et l'on danse quand même, avec des paroles pleines de sous-entendus."},
      {note: "Les grands-pères de La Havane", p: "En mars 1996, l'Américain Ry Cooder réunit de vieux musiciens cubains, dont certains ne jouaient plus. L'album Buena Vista Social Club fait le tour du monde. Des millions de gens découvrent la musique dont la salsa est l'enfant. Compay Segundo a presque 90 ans et un cigare. Ibrahim Ferrer cirait des chaussures pour vivre. Rubén González n'avait même plus de piano chez lui. En quelques mois, ils jouent à Amsterdam, puis au Carnegie Hall de New York."},
      {p: "Le film de l'Allemand Wim Wenders les montre marchant dans Manhattan, le nez en l'air, comme des enfants. On sort de la salle avec l'envie d'embrasser son grand-père."},
      {p: "Le 16 juillet 2003, Celia Cruz meurt à 77 ans. Dans son cercueil, on a glissé un peu de terre de Cuba. À New York, des gens font la queue pendant des heures, sous la pluie, pour lui dire au revoir."}
    ],
    keep: ["La salsa romantique perd un peu de sa colère et gagne un public immense.", "Cuba, elle, invente la timba, sa cousine nerveuse."],
    next: "La reine est partie, et l'on se demande qui portera la musique. La réponse n'est pas une personne. C'est une ville entière, posée au pied des Andes, où l'on répète après l'école, dans des cours et des garages, avec des paillettes cousues à la maison."
  },
  aujourdhui: {
    when: "Depuis 2004", place: "Cali, New York, le monde entier", title: "Un cours de danse à chaque coin de rue",
    here: "Cali, Colombie, un 25 décembre. Plus de mille danseurs descendent l'avenue en paillettes. Le Salsódromo commence.", open: "cali",
    story: [
      {h: "La capitale a déménagé"},
      {p: "Cali se dit capitale mondiale de la salsa. Pendant sa grande fête de fin d'année, qui existe depuis 1957, les écoles de danse défilent pendant des heures. Des enfants de huit ans y font des pas que l'œil n'arrive pas à suivre. Les costumes changent, les pieds ne se reposent pas."},
      {p: "Chaque année, la ville organise aussi un festival mondial, avec des couples venus de partout.", pic: "mondial"},
      {p: "Chaque ville a maintenant sa façon de danser. À Los Angeles, on se déplace sur une ligne droite, avec des figures. À New York, on part sur le deuxième temps. À Cuba, on tourne en cercle, et l'on change de partenaire quand quelqu'un crie le nom de la figure. On peut se disputer là-dessus toute une nuit."},
      {h: "Tout le monde s'y met"},
      {p: "Les vieux regardent les pieds des jeunes, et font la moue. C'est bon signe."},
      {p: "De Quito à Tokyo, on apprend la salsa le soir, après le travail. Le Japon a même son grand orchestre, l'Orquesta de la Luz, qui chante en espagnol. En 1990, il était arrivé en tête des ventes de musique latine aux États-Unis. Aucun de ses musiciens n'est né en Amérique latine. Personne ne demande de passeport à l'entrée de la piste, et cela repose tout le monde.", pic: "quito"},
      {p: "L'été, on danse dehors, sur une place ou dans un parc, avec des inconnus. On ne demande pas le prénom tout de suite. On demande d'abord : tu danses ?", pic: "parc"},
      {who: "Marc Anthony", role: "Une chanson venue d'Algérie", pic: "marc2", p: "En 2013, il sort Vivir Mi Vida. Beaucoup de gens reconnaissent l'air : c'est C'est la vie, du chanteur de raï Khaled. La chanson passe d'Oran à New York, change de langue et devient un tube de mariage sur deux continents. Khaled reçoit même un nouveau public, qui le découvre à l'envers."},
      {p: "À Porto Rico, Víctor Manuelle garde l'art d'improviser. La Portoricaine La India et les anciens remplissent encore les places. Et en 2025, Bad Bunny, la plus grande vedette de l'île, termine un album de reggaeton par une vraie salsa, Baile inolvidable, jouée par de jeunes élèves d'une école de musique."},
      {p: "Les anciens s'en vont. Johnny Pacheco meurt en 2021, Eddie Palmieri en août 2025, Willie Colón en février 2026. Mais leurs disques passent toujours aux mêmes fêtes.", pic: "colon17"},
      {note: "Azúcar !", p: "Celia Cruz criait ce mot, sucre, au début de chaque chanson. En 2024, les États-Unis gravent son visage et son cri sur une pièce de 25 cents. C'est la première Afro-Latina à y figurer. On entend presque sa voix en la faisant rouler sur la table.", pic: "piece"},
      {p: "Une musique née de l'exil sert aujourd'hui de drapeau. Il suffit de deux bouts de bois, trois coups, puis deux. Essaie, sur le bord d'une chaise. Tu verras que les pieds suivent.", pic: "parade"}
    ],
    keep: ["La salsa n'a plus un pays : elle se danse à Cali, à New York, à Paris et à Tokyo.", "Deux petits bâtons donnent toujours le rythme."]
  }
};
