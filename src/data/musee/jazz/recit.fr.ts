/* Le Jazz, raconté (français). Faits relus le 27/12/2026 sur Wikipédia (en) : Congo Square, Fisk Jubilee Singers, Scott Joplin, Buddy Bolden, Storyville, Original Dixieland Jass Band,
   James Reese Europe, Louis Armstrong, Great Migration, Duke Ellington, Savoy Ballroom, Benny Goodman, Billie Holiday, Strange Fruit, Minton's Playhouse, Charlie Parker, Kind of Blue, Miles Davis,
   Nina Simone, Mississippi Goddam, A Love Supreme, Bitches Brew, Head Hunters, Kamasi Washington, Ezra Collective. Aucune citation inventée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  racines: {
    when: "Avant 1900", place: "Sud des États-Unis", title: "Avant le jazz, trois musiques qui se cherchent",
    here: "Dans le sud des États-Unis, au dix-neuvième siècle. Le mot jazz n'existe pas encore, mais tous ses ingrédients sont déjà là.",
    story: [
      {h: "Le dimanche, sur une place"},
      {p: "Imagine La Nouvelle-Orléans, un dimanche, il y a deux cents ans. Toute la semaine, des milliers de personnes esclaves travaillent sans salaire et sans droits. Mais le dimanche, la ville leur laisse un peu de temps. En 1817, le maire décide qu'elles ne pourront se réunir qu'à un seul endroit : une place, juste derrière le quartier français. On l'appelle Congo Square.", pic: "congo"},
      {p: "Là, on vend des légumes, on se retrouve, et surtout on joue. Des tambours, des voix, des danses venues d'Afrique de l'Ouest et du Centre. Presque partout ailleurs dans le Sud, les tambours sont interdits, parce que les maîtres en ont peur. Ici, un rythme survit. Il ne disparaîtra plus."},
      {h: "Des chants qui voyagent"},
      {p: "L'esclavage est aboli en 1865. La liberté est écrite sur le papier, mais la misère reste. Dans les champs et sur les chantiers, on chante pour tenir : une voix lance une phrase, le groupe répond. Dans les églises, on fait pareil avec les negro spirituals, des chants religieux qui parlent aussi, à mots couverts, de s'enfuir et d'être libre."},
      {who: "Les Fisk Jubilee Singers", role: "Des étudiants qui sauvent leur école, 1871", pic: "fisk", p: "À Nashville, une université ouverte pour les anciens esclaves est presque ruinée. Neuf étudiants partent en tournée pour récolter de l'argent. Au début, ils ne chantent pas les spirituals en public : ces chants sont sacrés pour leurs parents. Quand ils osent enfin, la salle bascule. Pour beaucoup de spectateurs du Nord, c'est la première rencontre avec cette musique."},
      {p: "À la fin du siècle, dans le Sud profond, ces chants de travail deviennent plus personnels. Une seule voix, une guitare, et des notes un peu tordues, entre la joie et la peine : c'est le blues.", pic: "blues"},
      {h: "Un piano qui boite exprès"},
      {p: "La troisième musique vient des pianistes de bar. Elle s'appelle le ragtime, le « temps déchiré ». La main gauche marche au pas, bien régulière. La main droite, elle, tombe toujours un peu à côté. Ce décalage donne envie de bouger. Son nom savant est la syncope, et c'est l'un des secrets du jazz.", pic: "joplin"},
      {note: "Le premier tube imprimé", p: "En 1899, Scott Joplin, fils d'un ancien esclave, publie le Maple Leaf Rag. Pas de disque, pas de radio : on achète la partition et on la joue chez soi. C'est le plus grand succès du ragtime, et il assure à Joplin de quoi vivre.", pic: "maple"}
    ],
    keep: ["Des rythmes africains, des chants d'église, le blues et le ragtime : les ingrédients du jazz existent avant lui.", "Il manque une ville où tout le monde se croise. Ce sera La Nouvelle-Orléans."]
  },
  orleans: {
    when: "1900-1917", place: "La Nouvelle-Orléans", title: "La Nouvelle-Orléans allume la mèche",
    here: "Un port, au bout du Mississippi, vers 1900. On y parle anglais, français et espagnol, et on y fait de la musique pour tout : les bals, les défilés, et même les enterrements.",
    story: [
      {h: "Une ville où tout se mélange"},
      {p: "Pourquoi ici, et pas à New York ? Parce que La Nouvelle-Orléans a été française, puis espagnole, avant d'être américaine. Dans la même rue, tu entends une fanfare militaire, un air d'opéra, un blues et une danse des Caraïbes. Les instruments à vent se trouvent facilement. Et chaque quartier a son orchestre.", pic: "rue"},
      {who: "Buddy Bolden", role: "Cornettiste, le premier roi du jazz", pic: "bolden", p: "Bolden joue d'oreille, et il joue fort. Vers 1900, il fait une chose toute simple : il remplace la jolie musique de bal par du blues à danser. Les cordes gardent le rythme, et le cornet, la clarinette et le trombone passent devant. C'est déjà la forme d'un orchestre de jazz. En 1907, à trente ans, il est interné. Il ne jouera plus jamais, et aucun enregistrement de lui n'a été retrouvé."},
      {h: "Jouer ensemble, sans partition"},
      {p: "Ce qui est nouveau, c'est la façon de jouer. Le cornet tient la mélodie, la clarinette tourne autour, le trombone répond en dessous. Personne ne lit la même feuille : chacun invente sa part en écoutant les autres. Cela s'appelle l'improvisation. C'est une conversation, et c'est le cœur du jazz jusqu'à aujourd'hui."},
      {p: "On gagne sa vie où l'on peut. Beaucoup de musiciens jouent à Storyville, le quartier où la prostitution est tolérée de 1897 à 1917. Dans les salons, des pianistes comme Jelly Roll Morton font patienter les clients. Musique de mauvaise réputation, disent les gens bien. C'est aussi pour cela qu'elle est libre.", pic: "storyville"},
      {note: "Une drôle d'injustice", p: "En 1917, le premier disque de jazz de l'histoire est enregistré à New York par l'Original Dixieland Jass Band : cinq musiciens blancs de La Nouvelle-Orléans. Les inventeurs noirs, eux, n'ont pas encore été enregistrés. Le disque se vend énormément et fait connaître le mot dans tout le pays.", pic: "odjb"},
      {p: "La même année, Storyville ferme, et l'Amérique entre en guerre. Au nord, les usines cherchent des bras. Les musiciens de La Nouvelle-Orléans commencent à regarder les trains qui partent."}
    ],
    keep: ["À La Nouvelle-Orléans, on mélange tout et on improvise ensemble : le jazz est né.", "Le disque le fait connaître partout, et ses musiciens vont prendre le train vers le nord."]
  },
  nord: {
    when: "Années 1920", place: "Chicago et New York", title: "Prendre le train, et prendre la parole",
    here: "Chicago, puis New York, dans les années vingt. L'alcool est interdit, on danse dans des clubs clandestins, et des centaines de milliers de familles noires viennent d'arriver du Sud.",
    story: [
      {h: "Partir pour respirer"},
      {p: "Dans le Sud, la loi sépare les Noirs et les Blancs, et les lynchages font régner la peur. Alors on part. Entre 1910 et 1940, environ un million six cent mille Afro-Américains quittent les campagnes du Sud pour les villes du Nord. On appelle cela la Grande Migration. Dans les valises, il y a des vêtements, des photos, et une musique.", pic: "migration"},
      {note: "Le jazz débarque en France", p: "En 1918, un régiment noir de New York est envoyé combattre avec l'armée française, car l'armée américaine refuse de l'aligner à côté des soldats blancs. Son orchestre, dirigé par James Reese Europe, joue dans les villes et les hôpitaux. Beaucoup de Français entendent là leurs premières notes de jazz.", pic: "europe"},
      {h: "Un cornet au fond de la pièce"},
      {p: "En 1922, un jeune homme de La Nouvelle-Orléans descend du train à Chicago. Il s'appelle Louis Armstrong. Il a grandi dans la misère et a appris le cornet dans un foyer pour enfants. Son maître, King Oliver, l'engage dans son orchestre.", pic: "oliver"},
      {p: "Au premier enregistrement, en 1923, il y a un problème : Armstrong joue tellement fort qu'on n'entend plus son patron. On le place à presque cinq mètres des autres, dans un coin. Sa femme, la pianiste Lil Hardin, comprend avant lui : il ne doit pas rester au fond. Elle le pousse à jouer sous son propre nom."},
      {who: "Louis Armstrong", role: "Trompettiste et chanteur, 1901-1971", pic: "armstrong", p: "Avec ses groupes, les Hot Five puis les Hot Seven, il change la règle du jeu. Avant lui, tout le monde improvise ensemble. Avec lui, les autres accompagnent, et une seule voix s'avance pour raconter son histoire : c'est le solo. Il chante aussi sans paroles, avec des syllabes inventées. Cela s'appelle le scat."},
      {p: "Au même moment, des chanteuses comme Bessie Smith vendent des disques de blues par centaines de milliers. L'industrie comprend qu'il existe un public noir, et que les Blancs achètent aussi. Le jazz n'est plus une musique de quartier. Il lui faut maintenant de plus grandes salles.", pic: "bessie"}
    ],
    keep: ["Le jazz suit les familles qui fuient le Sud. À Chicago, Louis Armstrong invente le grand solo.", "Le jazz a maintenant des vedettes et des disques. Il est prêt à devenir la musique de tout un pays."]
  },
  swing: {
    when: "Années 1930", place: "Harlem, New York", title: "Quand toute l'Amérique danse",
    here: "New York, dans les années trente. La crise a mis des millions de gens au chômage. Pour quelques sous, on danse, et le jazz devient la musique la plus populaire du pays.",
    story: [
      {h: "Plus de monde sur scène"},
      {p: "Pour faire danser une salle de deux mille personnes, sans vraie sono, cinq musiciens ne suffisent plus. Les orchestres passent à une quinzaine : une rangée de trompettes, une de trombones, une de saxophones. On écrit une partie de la musique, on garde des trous pour les solos. Et le rythme se met à balancer. Ce balancement a un nom : le swing.", pic: "basie"},
      {who: "Duke Ellington", role: "Pianiste et chef d'orchestre", pic: "ellington", p: "À partir de 1927, il joue chaque soir au Cotton Club, à Harlem. Les artistes sont noirs, mais la clientèle est blanche et riche. La radio diffuse les concerts dans tout le pays. Ellington en profite : il compose pour chacun de ses musiciens, comme un peintre choisit ses couleurs."},
      {h: "Une piste pour tout le monde"},
      {p: "Quelques rues plus loin, le Savoy Ballroom fait le contraire. Sa piste est longue comme un pâté de maisons, et Noirs et Blancs y dansent ensemble, ce qui est rare en Amérique. C'est là que triomphe le lindy hop, avec ses portés acrobatiques.", pic: "savoy"},
      {p: "En 1935, le clarinettiste blanc Benny Goodman fait exploser le swing auprès des jeunes Blancs. Une bonne partie de ses arrangements sont pourtant signés d'un chef d'orchestre noir, Fletcher Henderson. Goodman prend aussi un risque : il joue avec le pianiste noir Teddy Wilson, quand presque tous les groupes restent séparés. En janvier 1938, le jazz entre au Carnegie Hall, le temple de la musique classique.", pic: "goodman"},
      {note: "Pendant ce temps, à Paris", p: "En 1934, un guitariste manouche qui a perdu l'usage de deux doigts dans un incendie fonde un quintette avec un violoniste. Django Reinhardt et Stéphane Grappelli inventent un swing sans batterie ni trompette, et prouvent que le jazz peut naître loin de l'Amérique.", pic: "django"},
      {who: "Billie Holiday", role: "Chanteuse, 1915-1959", pic: "billie", p: "Elle n'a pas une grande voix, mais elle dit chaque mot comme s'il venait de lui arriver. En 1939, dans un club de New York, elle chante Strange Fruit, un poème sur les Noirs lynchés dans le Sud. La salle est plongée dans le noir, plus personne ne danse. Pour la première fois, une chanson de jazz oblige à regarder l'Amérique en face."}
    ],
    keep: ["Avec les grands orchestres, le jazz devient la musique qui fait danser toute l'Amérique.", "Mais les musiciens noirs s'y sentent à l'étroit : bientôt, ils voudront qu'on les écoute, pas seulement qu'on danse."]
  },
  bebop: {
    when: "Années 1940", place: "Harlem et la 52e Rue", title: "La nuit où le jazz a accéléré",
    here: "Harlem, vers 1941, à deux heures du matin. Les grands orchestres ont fini leur soirée. Dans un petit club, les musiciens se retrouvent entre eux, et là, plus personne ne leur dit quoi jouer.",
    story: [
      {h: "Le laboratoire"},
      {p: "Le club s'appelle le Minton's. Il a été ouvert en 1938 par un saxophoniste, Henry Minton. Le batteur s'appelle Kenny Clarke, le pianiste Thelonious Monk. Après le travail, on vient s'y mesurer aux autres. Pour décourager les moins bons, on joue de plus en plus vite, avec des accords de plus en plus étranges.", pic: "minton"},
      {p: "Ce n'est pas qu'un jeu. Ces musiciens en ont assez de sourire et de faire danser, soir après soir, les mêmes morceaux. Ils veulent être considérés comme des artistes. Leur musique dit : asseyez-vous, et écoutez."},
      {who: "Charlie Parker", role: "Saxophoniste, surnommé « Bird », 1920-1955", pic: "parker", p: "À quinze ans, à Kansas City, il monte sur scène avec des musiciens confirmés et se perd dans le morceau. Le batteur Jo Jones jette une cymbale à ses pieds pour le faire sortir. Au lieu d'abandonner, il s'entraîne jusqu'à quinze heures par jour. Quelques années plus tard, personne au monde ne joue aussi vite, ni avec autant d'idées à la seconde."},
      {who: "Dizzy Gillespie", role: "Trompettiste, 1917-1993", pic: "dizzy", p: "Avec ses joues gonflées, son béret et ses lunettes, il devient le visage du mouvement. Parker a le feu, Gillespie a la méthode : il explique les nouveaux accords à tous ceux qui veulent apprendre."},
      {h: "Une bombe à retardement"},
      {p: "Le public ne voit rien venir. De 1942 à 1944, une grève bloque presque tous les enregistrements : le bebop grandit sans laisser de traces. Quand Parker enregistre Ko-Ko, en novembre 1945, le choc est immense. Certains crient au génie, d'autres n'entendent que du bruit.", pic: "rue52"},
      {note: "L'élève qui sèche les cours", p: "En 1944, un trompettiste de dix-huit ans arrive à New York pour étudier dans une grande école de musique. En réalité, il passe ses nuits à chercher Charlie Parker de club en club. Il finit par le trouver, joue avec lui, et quitte l'école. Il s'appelle Miles Davis.", pic: "milesjeune"}
    ],
    keep: ["Le bebop fait passer le jazz de la piste de danse à la salle d'écoute : il devient un art.", "Il perd une partie de son public, mais il gagne une liberté dont la génération suivante va se servir pour parler du monde."]
  },
  peuple: {
    when: "1955-1969", place: "New York et le Sud", title: "Quand le jazz devient la voix d'un peuple",
    here: "Les États-Unis, à la fin des années cinquante. Un homme noir peut être une vedette le soir, et se voir refuser une chambre d'hôtel une heure plus tard. Les marches pour les droits civiques commencent.",
    story: [
      {h: "Respirer autrement"},
      {p: "Après la vitesse du bebop, Miles Davis cherche l'inverse : moins de notes, plus d'espace. En 1959, il enregistre Kind of Blue en deux séances. Ses musiciens découvrent les morceaux presque au moment de les jouer. C'est aujourd'hui l'un des disques de jazz les plus vendus de l'histoire.", pic: "miles"},
      {note: "Quelques jours plus tard", p: "Le disque vient de sortir. Devant le Birdland, le club new-yorkais où il joue ce soir-là, Miles Davis raccompagne une femme blanche à son taxi. Un policier lui ordonne de circuler. Il refuse, et il est frappé à coups de matraque. Être célèbre ne protège pas."},
      {who: "Nina Simone", role: "Pianiste et chanteuse, 1933-2003", pic: "nina", p: "Petite, elle rêve d'être la première grande pianiste classique noire. Une école prestigieuse la refuse, et elle restera convaincue que c'est à cause de sa couleur. Pour payer ses leçons, elle joue dans un bar d'Atlantic City, où le patron exige qu'elle chante aussi. Voilà comment naît cette voix, entre Bach, le blues et le gospel."},
      {h: "1963, l'année où tout déborde"},
      {p: "En septembre 1963, une bombe posée dans une église de Birmingham, en Alabama, tue quatre fillettes noires. Nina Simone écrit Mississippi Goddam en moins d'une heure : une musique joyeuse, avec des mots de colère. En mars 1964, elle la chante au Carnegie Hall, devant un public presque entièrement blanc. Plusieurs États du Sud interdisent le disque.", pic: "marche"},
      {who: "John Coltrane", role: "Saxophoniste, 1926-1967", pic: "coltrane", p: "Lui répond sans un mot. Deux mois après l'attentat, il enregistre Alabama, une plainte lente au saxophone. Puis, en décembre 1964, en une seule séance, A Love Supreme : une prière de trente-trois minutes, devenue l'un des disques les plus admirés du siècle."},
      {p: "D'autres vont encore plus loin. Dès 1959, Ornette Coleman abandonne la grille d'accords, cette route que tout le monde suivait. On appellera cela le free jazz. Dans ces années-là, le mot liberté veut dire la même chose dans la musique et dans la rue.", pic: "ornette"}
    ],
    keep: ["Dans les années soixante, le jazz raconte la lutte pour l'égalité et devient une musique de l'âme.", "Mais les jeunes écoutent maintenant le rock et la soul : le jazz va devoir se brancher, ou se faire oublier."]
  },
  aujourdhui: {
    when: "1969 à aujourd'hui", place: "Du monde entier", title: "Branché, samplé, vivant",
    here: "Août 1969. Au lendemain du festival de Woodstock, Miles Davis entre en studio avec des pianos électriques. Le jazz s'apprête à changer de corps, et il ne va plus s'arrêter.",
    story: [
      {h: "Le jazz prend le courant"},
      {p: "Miles Davis a quarante-trois ans. Il écoute James Brown, Sly Stone et Jimi Hendrix, et il voit bien que la jeunesse est là. Il réunit un groupe électrique et enregistre Bitches Brew : de longues transes, à mi-chemin entre le jazz et le rock. Une partie de ses admirateurs crie à la trahison. Le disque se vend à un million d'exemplaires.", pic: "mileselec"},
      {who: "Herbie Hancock", role: "Pianiste, né en 1940", pic: "herbie", p: "Ancien pianiste de Miles Davis, il écoute le funk de Sly Stone et sort Head Hunters en 1973. Une ligne de basse jouée au synthétiseur, un rythme qui colle au corps : le jazz fait de nouveau danser."},
      {p: "Jazz et rock ensemble, cela s'appelle la fusion. Des groupes comme Weather Report jouent dans des salles de concert rock, et le piano électrique devient l'un des sons de l'époque.", pic: "weather"},
      {h: "La mémoire et la machine"},
      {p: "Dans les années quatre-vingt, le mouvement se sépare en deux. D'un côté, le trompettiste Wynton Marsalis défend la tradition, et fait entrer le jazz dans les grandes institutions, comme la musique classique.", pic: "wynton"},
      {p: "De l'autre, des producteurs de rap achètent de vieux vinyles et en découpent des boucles. Un accord de piano, une ligne de contrebasse, et voilà un morceau de hip-hop. Des millions de jeunes écoutent du jazz sans le savoir."},
      {who: "Kamasi Washington", role: "Saxophoniste, né en 1981 à Los Angeles", pic: "kamasi", p: "En 2015, il joue sur To Pimp a Butterfly, le disque du rappeur Kendrick Lamar nourri de jazz. Deux mois plus tard, il sort The Epic, presque trois heures de musique. Une nouvelle génération découvre qu'un saxophone peut encore remplir une salle debout."},
      {h: "Et maintenant ?"},
      {p: "À Londres, des musiciens mêlent le jazz à l'afrobeat, au reggae et aux rythmes de club. En 2023, Ezra Collective est le premier groupe de jazz à gagner le Mercury Prize, le grand prix du disque britannique. Deux ans plus tard, il est élu groupe de l'année aux Brit Awards.", pic: "ezra"},
      {p: "Et à La Nouvelle-Orléans, le dimanche, on défile toujours derrière les fanfares. Des tambours, une rue, des gens qui répondent : l'histoire est revenue à son point de départ, et elle continue.", pic: "secondline"}
    ],
    keep: ["Rock, funk, hip-hop, musiques de club : le jazz survit en se mélangeant, comme au premier jour.", "Quand tu entends un solo, une boucle de rap ou un groove de basse, tu entends encore Congo Square."]
  }
};
