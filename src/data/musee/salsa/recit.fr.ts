/* Salsa, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Arsenio Rodríguez, Benny Moré, Celia Cruz, Machito, Palladium Ballroom, Tito Puente, Pérez Prado, Joe Cuba, Fania Records, Willie Colón, Héctor Lavoe, Fania All-Stars, Young Lords, La Lupe, Eddie Palmieri, Ray Barretto, Salsa music, Siembra, Pedro Navaja, Rubén Blades, Joe Arroyo, Oscar D'León, El Gran Combo de Puerto Rico, Grupo Niche, Salsa romántica, Marc Anthony, Los Van Van, Feria de Cali, Buena Vista Social Club, Orquesta de la Luz. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  cuba: {
    when: "Années 1930-1940", place: "La Havane", title: "Deux morceaux de bois",
    here: "La Havane, dans les années 1930. Un musicien tape deux petits bâtons l'un contre l'autre. Trois coups, puis deux. Tout l'orchestre se règle dessus.",
    story: [
      {h: "La clé"},
      {p: "Ces bâtons s'appellent des claves, la clé en espagnol. Leur rythme vient d'Afrique, apporté par des hommes et des femmes réduits en esclavage. On ne l'entend pas toujours, mais chaque musicien l'a dans la tête. Jouer à côté, c'est comme parler sans grammaire.", pic: "claves"},
      {p: "Avec les claves, une guitare et des voix, les Cubains jouent le son. On commence par une chanson tranquille. Puis vient un moment où le chanteur improvise, et où le chœur lui répond la même phrase, encore et encore. C'est là que les danseurs se lâchent."},
      {who: "Arsenio Rodríguez", role: "Aveugle depuis l'âge de sept ans", p: "Dans les années 1940, il trouve le son trop maigre. Il ajoute un piano, plusieurs trompettes et un gros tambour que l'on jouait surtout dans la rue, la conga. Il écrit près de deux cents chansons. Presque tout ce que l'on appellera salsa est déjà dans son orchestre."},
      {h: "Les nuits de La Havane"},
      {p: "La ville est pleine de cabarets, d'hôtels et de touristes américains. Dehors, la plupart des gens sont pauvres.", pic: "rue"},
      {p: "Au Tropicana, on danse sous les arbres, avec des orchestres de vingt musiciens.", pic: "tropicana"},
      {p: "Le plus aimé de tous s'appelle Benny Moré. Il dirige son grand orchestre avec sa canne, son chapeau et ses pieds. Il meurt à 43 ans, et l'île entière le pleure.", pic: "more"},
      {note: "Une musique qui voyage", p: "Les marins, les disques et la radio emportent ces rythmes jusqu'à New York. Des musiciens cubains et portoricains s'y installent. Ils ne savent pas encore qu'ils emportent la salsa dans leurs valises.", pic: "tropicana2"}
    ],
    keep: ["Tout part de Cuba : la clave, le son et ses réponses entre le chanteur et le chœur.", "Arsenio Rodríguez lui donne ses cuivres, son piano et ses congas."]
  },
  palladium: {
    when: "1948-1964", place: "New York", title: "Le Palladium, au coin de Broadway",
    here: "New York, au début des années 1950. Au coin de Broadway et de la 53e rue, un escalier mène à une salle où l'on danse le mambo.",
    story: [
      {h: "Un orchestre à deux passeports"},
      {who: "Machito et Graciela", role: "Le frère et la sœur adoptive", pic: "graciela", p: "En 1940, le chanteur Machito fonde à New York un orchestre qu'il appelle les Afro-Cubans. Le mot africain, écrit en grand sur une affiche, est un geste courageux. Son directeur musical, Mario Bauzá, mélange les tambours de La Havane et les cuivres du jazz de Harlem."},
      {p: "Cette musique attire tout le monde. Au Palladium, on trouve des Portoricains du quartier, des Italiens, des Juifs, des Noirs américains et des vedettes de cinéma. Dans une ville où beaucoup de salles séparent encore les gens, ici, on ne regarde que vos pieds.", pic: "machito"},
      {h: "Le roi des timbales"},
      {p: "Tito Puente est né à Harlem de parents portoricains. Il place ses tambours, les timbales, tout devant et joue debout. Avec Machito et Tito Rodríguez, il se dispute chaque semaine le titre du meilleur orchestre. Ce sont les danseurs qui votent, avec leurs jambes.", pic: "puente"},
      {p: "En 1963, il enregistre Oye Cómo Va. Sept ans plus tard, un jeune guitariste né au Mexique, Carlos Santana, en fera un succès mondial.", pic: "timbales"},
      {p: "Au même moment, Pérez Prado, un Cubain au cri reconnaissable entre mille, emmène le mambo en tête des ventes aux États-Unis.", pic: "prado"},
      {h: "La porte se ferme"},
      {p: "En 1959, la révolution triomphe à Cuba. Bientôt, les États-Unis coupent les ponts avec l'île. Plus de disques, plus d'orchestres invités. À New York, les musiciens doivent maintenant inventer tout seuls."},
      {note: "L'exil de Celia Cruz", p: "En 1960, la chanteuse la plus célèbre de Cuba part jouer au Mexique avec son orchestre. Elle ne reviendra pas. Le gouvernement ne la laissera même pas rentrer pour l'enterrement de sa mère.", pic: "celia57"}
    ],
    keep: ["Au Palladium, New York apprend le mambo et les gens dansent ensemble, quelle que soit leur couleur.", "Quand Cuba se ferme, l'avenir de cette musique se joue à New York."]
  },
  barrio: {
    when: "1965-1970", place: "Le Bronx, El Barrio", title: "Des disques dans un coffre de voiture",
    here: "Le Bronx, 1967. Un garçon de 17 ans enregistre son premier album. Il joue du trombone, et il joue fort.",
    story: [
      {h: "Fania"},
      {p: "Le musicien dominicain Johnny Pacheco trouve qu'on le paie mal. En 1964, avec un avocat, Jerry Masucci, il crée sa propre maison de disques, Fania. Au début, il livre lui-même les magasins, avec les disques dans le coffre de sa voiture.", pic: "pacheco"},
      {who: "Willie Colón", role: "Tromboniste, né dans le Bronx", pic: "cosa", p: "Il a 15 ans quand Fania lui fait signer un contrat, et 17 quand sort son premier album. Son trombone gronde comme un camion. Sur ses pochettes, il joue au gangster pour se moquer de l'image que l'on donne des Portoricains. Il est mort en février 2026."},
      {p: "À côté de lui, il y a un chanteur maigre et drôle, arrivé de Ponce, à Porto Rico, à 16 ans. Héctor Lavoe a la voix des paysans de son île. À eux deux, ils réunissent la campagne perdue et la rue de New York.", pic: "colonlavoe"},
      {h: "Des cuivres en colère"},
      {p: "Eddie Palmieri avait montré la voie dès 1961 en remplaçant les trompettes par des trombones. Son piano part parfois si loin que les danseurs s'arrêtent pour écouter.", pic: "palmieri"},
      {p: "Le quartier va mal. Les immeubles brûlent, les ordures s'entassent, l'hôpital tombe en ruine. En 1970, de jeunes Portoricains, les Young Lords, occupent l'hôpital Lincoln pour demander qu'on soigne les gens dignement.", pic: "hopital"},
      {p: "Leurs affiches réclament la santé, la nourriture, le logement et l'école. La musique du quartier devient, elle aussi, une façon de se tenir droit.", pic: "younglords"},
      {note: "La reine que rien n'arrête", p: "La Cubaine La Lupe pleure, rit, mord ses bijoux et jette ses chaussures dans le public. En 1967, New York la proclame reine de la soul latine.", pic: "lupe"}
    ],
    keep: ["La salsa grandit chez les enfants portoricains de New York, dans des quartiers abandonnés.", "Le trombone de Willie Colón et la voix d'Héctor Lavoe lui donnent son caractère."]
  },
  fania: {
    when: "1971-1977", place: "Manhattan, le Bronx, Kinshasa", title: "Quarante mille personnes sur la pelouse",
    here: "New York, 26 août 1971. Dans une salle nommée le Cheetah, toutes les vedettes de Fania montent sur scène en même temps. Les caméras tournent.",
    story: [
      {h: "Un mot pour tout cela"},
      {p: "Il y avait le mambo, le son, la guaracha, la plena. Pour vendre des disques, c'est compliqué. Au début des années 1970, un seul mot s'impose dans les magazines et à la télévision : salsa, la sauce. Tito Puente grogne : la seule salsa qu'il connaît, dit-il, se vend en bouteille."},
      {p: "Le 24 août 1973, les Fania All-Stars jouent au Yankee Stadium, le temple du baseball. Plus de 40 000 personnes viennent. Pendant un duel de congas entre Ray Barretto et Mongo Santamaría, le public saute les barrières et envahit la pelouse. Le concert doit s'arrêter.", pic: "stade"},
      {p: "À quelques rues du stade, des quartiers entiers sont en ruine. Pour une nuit, le Bronx était le centre du monde.", pic: "bronx73"},
      {h: "La voix de tous"},
      {who: "Héctor Lavoe", role: "El Cantante, le chanteur", pic: "lavoe", p: "En 1974, Willie Colón le pousse à chanter seul. Il arrive en retard à presque tous ses concerts, et en fait une plaisanterie : c'est vous qui êtes venus trop tôt. Derrière les blagues, il y a la drogue et des deuils. Il meurt en 1993. Son public chante autour de son cercueil dans les rues de New York."},
      {p: "Ray Barretto, lui, joue des congas comme on raconte une vie. Il a appris à en jouer comme jeune soldat en Allemagne, en écoutant des disques de jazz.", pic: "barretto"},
      {p: "À Porto Rico, El Gran Combo, fondé en 1962 par le pianiste Rafael Ithier, devient l'orchestre de toutes les fêtes. On l'appelle l'université de la salsa.", pic: "combo"},
      {note: "Un combat de boxe et une chanteuse", p: "En septembre 1974, avant le combat entre Ali et Foreman, un festival réunit à Kinshasa James Brown et Celia Cruz. Au Zaïre, le public connaît déjà ces rythmes. La clave était partie d'Afrique. La voilà de retour.", pic: "celiadress"}
    ],
    keep: ["Dans les années 1970, un mot, salsa, et un label, Fania, réunissent toutes ces musiques.", "Au Yankee Stadium, les Latinos de New York découvrent combien ils sont nombreux."]
  },
  siembra: {
    when: "1978-1986", place: "New York, Caracas, Cali", title: "Des chansons qui racontent la rue",
    here: "New York, décembre 1978. Une chanson de plus de sept minutes raconte la mort d'un petit bandit au coin d'une rue. Les radios la trouvent trop longue.",
    story: [
      {h: "Un étudiant en droit au courrier"},
      {who: "Rubén Blades", role: "Chanteur et avocat, né au Panama", pic: "blades", p: "Arrivé à New York, il trie d'abord le courrier de Fania. Puis il écrit pour les autres, et enfin il chante. Dans Pedro Navaja, un voyou à la dent en or attaque une femme, et rien ne se passe comme prévu. Il s'est inspiré d'une vieille chanson allemande, Mack the Knife."},
      {p: "L'album s'appelle Siembra, les semailles. Willie Colón le produit. Il devient le disque de salsa le plus vendu de l'histoire. On découvre qu'on peut danser et réfléchir en même temps. En 1994, Blades se présente à l'élection présidentielle de son pays. Il perd, mais deviendra ministre dix ans plus tard."},
      {h: "Le continent répond"},
      {p: "Au Venezuela, Oscar D'León conduisait un taxi et travaillait à l'usine. En 1974, il chante Llorarás. Il danse avec sa contrebasse comme avec une cavalière.", pic: "dleon"},
      {p: "En Colombie, Joe Arroyo sort Rebelión, l'histoire d'un esclave de Carthagène, au XVIIe siècle, qui se révolte parce qu'on frappe sa femme. C'est l'une des chansons les plus dansées du continent, et l'une des plus graves.", pic: "arroyo"},
      {p: "À Cali, le Grupo Niche écrit en 1984 un hymne à sa ville, Cali Pachanguero. On le joue encore à chaque Noël, dans toutes les rues.", pic: "niche"},
      {note: "La ville qui passait les disques trop vite", p: "À Cali, les danseurs trouvaient les disques de New York trop lents. Des DJ se sont mis à passer les 33 tours en 45. Pour suivre, il a fallu inventer des jeux de jambes incroyables. On danse encore comme cela aujourd'hui.", pic: "museo"}
    ],
    keep: ["Avec Siembra, la salsa parle de politique, de pauvreté et d'espoir.", "Venezuela, Colombie, Panama : chaque pays a maintenant la sienne."]
  },
  romantica: {
    when: "1987-2003", place: "Porto Rico, New York, La Havane", title: "Des mots doux et des chemises en soie",
    here: "Porto Rico, à la fin des années 1980. À la radio, on n'entend plus parler de la rue. On entend parler de draps, de nuits et de baisers.",
    story: [
      {h: "La salsa romantique"},
      {p: "Eddie Santiago, Frankie Ruiz ou Jerry Rivera chantent des histoires d'amour sur un rythme plus lisse. Les anciens s'étranglent et parlent de salsa de chambre à coucher. Les ventes, elles, explosent.", pic: "santiago"},
      {p: "En 1992, Jerry Rivera a 19 ans quand son album Cuenta Conmigo bat des records.", pic: "rivera"},
      {p: "Gilberto Santa Rosa fait le pont. Il a la douceur des nouveaux et l'art d'improviser des anciens.", pic: "santarosa"},
      {h: "Des enfants de la house"},
      {who: "Marc Anthony", role: "Né à New York de parents portoricains", pic: "marc", p: "Il débute dans les clubs de house et ne chante qu'en anglais. En 1993, il passe à l'espagnol. Sa voix monte comme à l'opéra. En quelques années, il devient le chanteur de salsa le plus vendu de tous, et remplit les plus grandes salles de New York."},
      {p: "La chanteuse La India vient des mêmes clubs. Sur scène, elle fume parfois le cigare. Beaucoup de femmes reprennent ses chansons comme des déclarations d'indépendance.", pic: "india"},
      {h: "Pendant ce temps, à Cuba"},
      {p: "À La Havane, on n'a jamais cessé de chercher. Depuis 1969, Los Van Van ajoutent basse électrique, trombones et batterie. Leur musique, la timba, est plus rapide et plus imprévisible.", pic: "vanvan"},
      {note: "Les grands-pères de La Havane", p: "En mars 1996, l'Américain Ry Cooder réunit de vieux musiciens cubains, dont certains ne jouaient plus. L'album Buena Vista Social Club fait le tour du monde. Des millions de gens découvrent la musique dont la salsa est l'enfant."},
      {p: "Le 16 juillet 2003, Celia Cruz meurt à 77 ans. Dans son cercueil, on a glissé un peu de terre de Cuba."}
    ],
    keep: ["La salsa romantique perd un peu de sa colère et gagne un public immense.", "Cuba, elle, invente la timba, sa cousine nerveuse."]
  },
  aujourdhui: {
    when: "Depuis 2004", place: "Cali, New York, le monde entier", title: "Un cours de danse à chaque coin de rue",
    here: "Cali, Colombie, un 25 décembre. Plus de mille danseurs descendent l'avenue en paillettes. Le Salsódromo commence.",
    story: [
      {h: "La capitale a déménagé"},
      {p: "Cali se dit capitale mondiale de la salsa. Pendant sa grande fête de fin d'année, qui existe depuis 1957, les écoles de danse défilent pendant des heures. Des enfants de huit ans y font des pas que l'œil n'arrive pas à suivre.", pic: "cali"},
      {p: "Chaque année, la ville organise aussi un festival mondial, avec des couples venus de partout.", pic: "mondial"},
      {h: "Tout le monde s'y met"},
      {p: "De Quito à Tokyo, on apprend la salsa le soir, après le travail. Le Japon a même son grand orchestre, l'Orquesta de la Luz, qui chante en espagnol. En 1990, il était arrivé en tête des ventes de musique latine aux États-Unis.", pic: "quito"},
      {p: "L'été, on danse dehors, sur une place ou dans un parc, avec des inconnus.", pic: "parc"},
      {who: "Marc Anthony", role: "Une chanson venue d'Algérie", pic: "marc2", p: "En 2013, il sort Vivir Mi Vida. Beaucoup de gens reconnaissent l'air : c'est C'est la vie, du chanteur de raï Khaled. La chanson passe d'Oran à New York, change de langue et devient un tube de mariage sur deux continents."},
      {p: "Les anciens s'en vont. Johnny Pacheco meurt en 2021, Eddie Palmieri en août 2025, Willie Colón en février 2026. Mais leurs disques passent toujours aux mêmes fêtes.", pic: "colon17"},
      {note: "Azúcar !", p: "Celia Cruz criait ce mot, sucre, au début de chaque chanson. En 2024, les États-Unis gravent son visage et son cri sur une pièce de 25 cents. C'est la première Afro-Latina à y figurer.", pic: "piece"},
      {p: "Une musique née de l'exil sert aujourd'hui de drapeau. Il suffit de deux bouts de bois, trois coups, puis deux.", pic: "parade"}
    ],
    keep: ["La salsa n'a plus un pays : elle se danse à Cali, à New York, à Paris et à Tokyo.", "Deux petits bâtons donnent toujours le rythme."]
  }
};
