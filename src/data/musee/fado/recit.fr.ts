/* Fado, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Fado, Maria Severa, Guitarra portuguesa, Augusto Hilário, Alfredo Marceneiro, Ercília Costa, Hermínia Silva, Amália Rodrigues, Alain Oulman, Carnation Revolution, José Afonso, Carlos Paredes, Carlos do Carmo, Mísia, Madredeus, Mariza, Camané, Ana Moura, Carminho, Salvador Sobral, Museu do Fado. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  severa: {
    when: "1820-1868", place: "Lisbonne, Mouraria", title: "La fille de la taverne",
    here: "Lisbonne, 1845. Dans une ruelle de la Mouraria, un comte pousse la porte d'une taverne. Il est venu écouter une femme que sa famille ne recevra jamais.", open: "ville",
    story: [
      {h: "Une ville de marins"},
      {p: "Le roi du Portugal avait fui au Brésil devant Napoléon. En 1821, la cour revient à Lisbonne, avec des danses que l'on pratiquait à Rio. Dans les bas quartiers, ces rythmes rencontrent les chansons des marins, des anciens esclaves et des gens venus de la campagne. Au Brésil, le mot fado désigne d'ailleurs d'abord une danse, que les gens sérieux trouvent indécente."},
      {p: "Le mot fado vient du latin fatum, le destin. Vers 1840, on appelle ainsi des chansons lentes que l'on entend dans les tavernes. Elles parlent de crimes, d'amours et de départs en mer."},
      {p: "La Mouraria, elle, tient son nom des Maures, qui eurent le droit d'y vivre après la reprise de la ville par les chrétiens, au XIIe siècle. Les escaliers y remplacent les rues, le linge sèche au-dessus des têtes, et la police s'y montre peu."},
      {p: "On y chante sans estrade et sans contrat. Un marin commence, un cocher répond, la patronne remplit les verres. Celui qui n'a pas de voix a au moins une histoire."},
      {h: "A Severa"},
      {who: "Maria Severa Onofriana", role: "Chanteuse et prostituée", pic: "maison", p: "Née en 1820, fille d'une tenancière de taverne, elle est belle et ne craint personne. Elle chante en jouant de la guitare. Le comte de Vimioso, amateur de taureaux, en tombe amoureux. Elle meurt de la tuberculose à 26 ans, en 1846, dans une chambre de la Mouraria."},
      {p: "Il ne reste d'elle aucun enregistrement, et aucun portrait certain. Un roman, une pièce, puis le premier film parlant portugais ont raconté sa vie. On dit que les chanteuses portent un châle noir en signe de deuil pour elle.", pic: "ruelle"},
      {p: "Sa petite rue existe toujours. Des chanteurs y ont grandi, siècle après siècle. On s'y arrête encore pour lire son nom, et parfois pour chanter. On y vient parfois de très loin, un papier à la main, demander à une voisine où se trouve la porte.", pic: "place"},
      {h: "Saudade"},
      {p: "Un mot revient sans cesse : saudade. C'est le manque de quelqu'un ou de quelque chose que l'on a aimé, avec un peu de douceur dedans. Dans un pays où l'on part en mer pour des mois, tout le monde connaît. On ne peut pas vraiment le traduire. Les Portugais en sont assez fiers.", pic: "capelao"},
      {note: "Des vers que l'on échange", p: "Beaucoup de fados anciens partagent les mêmes musiques. On garde la mélodie, et chacun pose dessus ses propres vers. Encore aujourd'hui, un chanteur peut annoncer un vieux fado et lui donner des mots écrits la veille. C'est comme une maison dont on changerait les meubles à chaque locataire. Les murs, eux, ne bougent pas. On peut donc écrire un fado nouveau sur une musique centenaire."}
    ],
    keep: ["Le fado naît vers 1840 dans les tavernes de Lisbonne.", "Maria Severa, morte à 26 ans, en est la première légende."],
    next: "La Severa n'a laissé ni disque ni photographie, seulement une adresse et un châle. Pour que son chant sorte de la ruelle, il faut un compagnon solide. Il a douze cordes, un ventre rond, et il est arrivé par bateau."
  },
  guitare: {
    when: "1869-1925", place: "Lisbonne, Coimbra", title: "Douze cordes et une cape noire",
    here: "Coimbra, la nuit, vers 1890. Des étudiants enveloppés dans des capes noires s'arrêtent sous une fenêtre. L'un d'eux accorde sa guitare. La lumière s'allume, puis s'éteint : on les écoute.", open: "detail",
    story: [
      {h: "L'instrument en forme de larme"},
      {p: "La guitare portugaise descend d'un instrument à la mode au XVIIIe siècle, venu en partie d'Angleterre. Elle a un corps rond et douze cordes de métal, par paires. On la joue avec des ongles posés sur les doigts. Elle ne fait pas qu'accompagner : elle répond, elle pleure, elle se moque.", pic: "guitares"},
      {p: "Les deux grandes villes du fado n'ont pas tout à fait la même. Celle de Coimbra est accordée plus bas, et sa tête finit en forme de larme. Celle de Lisbonne finit en coquille d'escargot. Un Portugais les reconnaît sans les entendre."},
      {p: "Elle entre dans les salons. Des jeunes filles de bonne famille l'apprennent, et l'on vend des partitions de fado pour piano. Les femmes ne sont pas invitées à chanter. Il faudra très longtemps pour que cela change.", pic: "madere"},
      {h: "Lisbonne et Coimbra"},
      {p: "À Lisbonne, le fado sort des tavernes. On le chante dans les fêtes populaires, les théâtres et les arènes. Des ouvriers écrivent des fados contre les patrons, d'autres pour la République, proclamée en 1910. On les imprime sur des feuilles vendues dans la rue, avec le portrait du chanteur.", pic: "tramway"},
      {who: "Augusto Hilário", role: "Étudiant en médecine, à Coimbra", p: "À Coimbra, vieille ville d'université, le fado appartient aux étudiants, tous des hommes. Hilário en est la première vedette. Il meurt à 32 ans, en 1896, sans avoir fini ses études. Son fado le plus connu se chante encore sous les fenêtres."},
      {p: "Dans cette ville, la tradition veut que l'on n'applaudisse pas une sérénade. On tousse, comme pour s'éclaircir la voix. C'est la manière la plus élégante de dire merci. La nuit, leurs voix montent les escaliers mieux que les voitures."},
      {p: "À Coimbra encore, Artur Paredes, employé de banque, cherche un son plus puissant. Il fait transformer son instrument par des luthiers. Son fils Carlos l'écoute derrière la porte. Il ira plus loin que lui."},
      {h: "Ce que le disque change"},
      {p: "Les premiers disques arrivent vers 1900. Il faut faire tenir la chanson en trois minutes. Les longues histoires se raccourcissent. En échange, une voix de Lisbonne peut s'entendre à Porto, au Brésil ou en Afrique. À Lisbonne, le guitariste Armandinho profite de ces trois minutes. Entre deux vers, il invente de petites réponses, et ne joue jamais deux fois les mêmes. Tous ses successeurs viennent de là."},
      {note: "Trois musiciens, pas un de plus", p: "La formule se fixe peu à peu : une voix, une guitare portugaise qui brode, une guitare classique qui tient le rythme et les basses. Tout le fado tient dans ce triangle. Plus tard, une basse les rejoindra parfois. Mais si l'on enlève un côté, tout tombe. On règle tout d'un regard."}
    ],
    keep: ["La guitare portugaise, à douze cordes, devient la seconde voix du fado.", "À Coimbra, il appartient aux étudiants en cape noire."],
    next: "Le fado a ses instruments, ses villes et ses premiers disques. Il a aussi ses ennemis. En mai 1926, des soldats prennent le train pour Lisbonne, et le pays s'endort en République pour se réveiller en dictature. Désormais, quelqu'un relira les chansons."
  },
  dictature: {
    when: "1926-1938", place: "Lisbonne, Bairro Alto", title: "Une carte pour chanter",
    here: "Lisbonne, 1930. Avant de monter sur scène, une chanteuse tend ses textes à un fonctionnaire. Il lit, raye deux lignes, tamponne. Elle peut y aller.", open: "luso",
    story: [
      {h: "Le tampon et le crayon"},
      {p: "En 1926, des militaires prennent le pouvoir. António Salazar, un professeur d'économie, dirige bientôt le pays, et le gardera presque quarante ans. Il ferme les partis et surveille les journaux.", pic: "bureau"},
      {p: "Pour chanter le fado, il faut désormais une carte professionnelle. Les paroles passent à la censure. Les chansons sur la faim, les grèves ou la police disparaissent. Restent l'amour, la mère, la mer et le destin."},
      {p: "Les poètes apprennent à ruser. On parle d'un oiseau en cage, d'un hiver trop long ou d'une barque qui n'arrive pas. Celui qui tient le tampon ne voit qu'un oiseau. La salle, elle, a compris."},
      {h: "Les maisons de fado"},
      {p: "On ne chante plus au coin de la rue, mais dans des restaurants. Ce sont les casas de fado. Certaines du Bairro Alto existent encore. On y mange, puis la lumière baisse. Plus un bruit : le fado va commencer. Si un client bavarde, on lui répète une phrase que tout Lisbonne connaît : silence, on va chanter le fado."},
      {who: "Alfredo Marceneiro", role: "Le menuisier", pic: "marceneiro", p: "Son surnom veut dire ébéniste, et il a longtemps travaillé le bois. Il chante debout, une écharpe au cou, avec un filet de voix. Il fait éteindre les lampes pour que l'on écoute les mots. Il a composé des mélodies que tout le monde chante encore. Il ne chante jamais deux fois un fado de la même façon, et n'aime pas beaucoup les studios."},
      {h: "Des vedettes et un mépris"},
      {p: "Ercília Costa est l'une des premières à chanter hors du Portugal. Hermínia Silva fait rire et pleurer les théâtres de revue. En 1931, le premier film parlant du pays raconte la vie de la Severa. On fait la queue devant les cinémas, et les spectateurs ressortent en chantant.", pic: "ercilia"},
      {p: "Le régime, lui, n'aime guère cette musique. À la radio nationale, des voix la traitent de chanson de vaincus, qui rendrait le peuple mou. Plus tard, voyant son succès auprès des touristes, il changera d'avis et en fera une carte postale. En attendant, il interdit d'une main et profite de l'autre, puisque les maisons de fado attirent les visiteurs.", pic: "radio"},
      {p: "Les chanteurs vivent mal. Beaucoup ont un vrai métier le jour, dans une usine, sur le port ou derrière un comptoir. La nuit, ils passent d'une maison à l'autre, pour quelques pièces et un repas chaud."},
      {note: "On ferme les yeux", p: "Un bon chanteur ne fait presque aucun geste. Il penche la tête en arrière et serre les mains. Entre deux vers, il peut s'arrêter très longtemps. Les guitaristes le surveillent et attendent. Ce silence fait partie de la musique. Un étranger croit que c'est fini, applaudit, et devient rouge jusqu'aux oreilles."}
    ],
    keep: ["Sous la dictature, chanteurs et paroles doivent être autorisés.", "Le fado quitte la rue pour des maisons où l'on écoute dans le noir."],
    next: "Il manque encore au fado une personne que l'on reconnaisse dans le monde entier, dès la première note. Elle grandit dans une famille si pauvre que personne n'a noté le jour exact de sa naissance. On sait seulement que c'était la saison des cerises."
  },
  amalia: {
    when: "1939-1961", place: "Lisbonne, Paris", title: "La marchande de fruits",
    here: "Paris, 1956. À l'Olympia, une inconnue en robe noire entre derrière deux guitaristes. Elle ne sourit pas. Dix minutes plus tard, la salle est à elle.", open: "affiche",
    story: [
      {h: "Amália"},
      {who: "Amália Rodrigues", role: "Née à Lisbonne en 1920, dans une famille très pauvre", pic: "amalia", p: "Élevée par ses grands-parents, elle quitte l'école à 12 ans. Elle brode, repasse, et vend des fruits sur les quais d'Alcântara. On s'arrête pour l'entendre. En 1939, elle débute dans une maison de fado. Un an plus tard, on refuse du monde. Sa grand-mère l'élève."},
      {p: "Avant elle, les chanteuses se tenaient en retrait. Elle se place devant les guitaristes, tout en noir, et occupe la scène entière. Sa voix monte, tourne et s'attarde, comme dans le chant arabe ou le flamenco. Elle sait aussi se taire, et l'on entend alors les verres que plus personne ne repose. On n'ose plus tousser."},
      {p: "Le Brésil l'adopte, puis Paris. Elle tourne partout, de New York à Tel-Aviv. Le fado a trouvé son ambassadrice. Charles Aznavour écrit pour elle une chanson, en français.", pic: "israel"},
      {p: "En 1955, elle chante Barco Negro dans un film français, Les Amants du Tage. Une femme attend un pêcheur que la mer n'a pas rendu, et refuse d'y croire. Derrière elle, un tambour, presque rien d'autre. Des spectateurs qui ne parlent pas un mot de portugais sortent les mouchoirs."},
      {h: "Les poètes entrent dans la taverne"},
      {p: "En 1962, elle rencontre un compositeur né dans une famille d'éditeurs, Alain Oulman. Il met en musique de grands poètes, jusqu'à Camões, le Victor Hugo du Portugal. Des puristes crient au sacrilège. Elle les laisse crier.", pic: "maison2"},
      {p: "Elle écrit aussi. Estranha forma de vida parle d'un cœur trop indépendant, que l'on ne commande pas. Les paroles sont d'elle, la musique du vieux Marceneiro. C'est peut-être le fado qui lui ressemble le plus."},
      {p: "L'un de ces fados parle d'un prisonnier derrière une fenêtre. Tout le monde pense aux adversaires de Salazar enfermés dans le fort de Peniche. En 1966, la police politique arrête Oulman, qui devra partir pour la France. Le régime laisse passer l'interprète, trop célèbre pour être touchée, et s'en prend à celui qui compose. On cherche des poèmes interdits jusque dans ses disques. Elle, en secret, donne de l'argent à des familles de prisonniers."},
      {h: "Une petite sœur"},
      {p: "Sa sœur Celeste chante aussi, plus simplement, et n'a jamais cherché la même gloire. Elle chantera jusqu'à 95 ans. Les deux sœurs avaient commencé par vendre des fruits et des souvenirs sur le même quai. L'une est devenue un monument, l'autre une voix que l'on va écouter le soir, à deux rues de chez soi.", pic: "celeste"},
      {note: "Deux vérités", p: "On a reproché à Amália d'avoir été l'image du régime. On a su plus tard qu'elle avait donné de l'argent, en secret, à des opposants communistes. Les deux sont vrais. Elle disait surtout qu'elle n'était qu'une chanteuse.", pic: "pave"}
    ],
    keep: ["Amália Rodrigues, née pauvre, fait connaître le fado au monde entier.", "Avec Alain Oulman, elle fait chanter les plus grands poètes."],
    next: "Pendant qu'Amália fait le tour du monde, des jeunes Portugais partent à la guerre en Angola et au Mozambique. À Coimbra, sous les capes noires, on ne chante plus seulement l'amour. Un ancien étudiant écrit pour les ouvriers, et la police note son nom."
  },
  oeillets: {
    when: "1962-1989", place: "Lisbonne, Grândola", title: "Des œillets dans les fusils",
    here: "Lisbonne, 25 avril 1974, minuit vingt. Une radio passe une chanson interdite. Dans les casernes, des officiers regardent leur montre. C'est le signal.", open: "grandola",
    story: [
      {h: "Une chanson pour commencer"},
      {who: "José Afonso", role: "Il venait du fado de Coimbra", pic: "zeca", p: "Étudiant, il chantait des sérénades. Puis il quitte la cape et chante la fraternité, la faim, la guerre que le Portugal mène en Afrique. On l'arrête, on l'interdit. Les militaires qui veulent renverser la dictature choisissent sa chanson Grândola, Vila Morena. Elle parle d'une petite ville du sud où l'on partage tout, et où c'est le peuple qui décide."},
      {p: "À l'aube, les chars entrent dans Lisbonne. Une employée de restaurant, Celeste Caeiro, distribue des œillets aux soldats, qui les glissent dans leurs fusils. Presque personne ne tire. En une journée, quarante-huit ans de dictature s'écroulent."},
      {p: "À l'entrée de Grândola, on a gravé plus tard cette chanson sur un mur. Les enfants la déchiffrent avec le doigt.", pic: "monument"},
      {p: "D'autres voix rentrent d'exil, comme Sérgio Godinho et José Mário Branco. Ils avaient enregistré leurs disques en France, faute de pouvoir le faire chez eux."},
      {h: "Le fado puni"},
      {p: "Dans la joie, on cherche les coupables. Le régime vantait le fado, le football et Fátima. On accuse donc le fado d'avoir endormi le peuple. Les radios l'écartent. Amália, attaquée, continue de chanter à l'étranger. On se dispute dans les familles, et l'on ne met plus certains disques que la fenêtre fermée."},
      {p: "Le guitariste Carlos Paredes, lui, sort grandi. Communiste, il avait été enfermé en 1958. En cellule, raconte-t-on, il bougeait les doigts dans le vide pour ne pas oublier sa musique. Il a travaillé toute sa vie aux archives d'un hôpital. Ses Verdes Anos, écrits pour un film, sont devenus la musique que l'on entend quand on pense à Lisbonne sous la pluie. Il y classait des radiographies.", pic: "paredes"},
      {h: "Celui qui a réparé le lien"},
      {p: "Carlos do Carmo, fils de chanteuse, aime Sinatra et Brel. En 1977, son disque Um Homem na Cidade parle du Lisbonne d'après la révolution, de ses tramways et de ses marchés. Le fado redevient une musique de tous.", pic: "carmo"},
      {p: "Le vieux Marceneiro reçoit encore des visiteurs et explique son art.", pic: "marceneiro75"},
      {p: "Au début des années 1980, un coiffeur barbu, António Variações, veut chanter quelque part entre son village et New York. Il mêle la pop, le folklore et une reprise d'Amália. Il meurt en 1984, à 39 ans, emporté par une maladie que l'on n'ose pas encore nommer. Personne, au Portugal, ne lui ressemblait."},
      {note: "La nuit des amateurs", p: "Dans des bistrots, on chante sans contrat ni micro. C'est le fado vadio, le fado vagabond. Le cuisinier sort de sa cuisine, chante deux fados, et retourne à ses casseroles. C'est là que l'on apprend. On y corrige les débutants avec une tape sur l'épaule, et l'on applaudit surtout ceux qui ont eu peur."}
    ],
    keep: ["En 1974, une chanson de José Afonso donne le signal de la révolution des Œillets.", "Le fado, accusé d'avoir servi la dictature, est mis de côté, puis retrouvé."],
    next: "Le Portugal entre dans l'Europe, construit des autoroutes et apprend l'anglais. Le fado passe pour une affaire de grands-parents. Amália vieillit, seule dans sa grande maison jaune. Il faudra qu'elle s'en aille pour que tout le monde comprenne ce qu'il avait sous la main."
  },
  nouvelles: {
    when: "1990-2010", place: "Lisbonne, le monde", title: "Le deuil et la relève",
    here: "Lisbonne, 6 octobre 1999. Amália est morte ce matin. Des taxis ont mis un ruban noir. Trois jours de deuil national commencent.", open: "madredeus",
    story: [
      {h: "Des chemins de traverse"},
      {p: "Dans les années 1990, Madredeus mélange guitares classiques, accordéon et voix d'église. Ce n'est pas tout à fait du fado, mais le monde entier y entend Lisbonne, surtout après un film de Wim Wenders, en 1994. Trois jours durant, les radios ne passent presque qu'elle."},
      {p: "En 1993, Dulce Pontes reprend Canção do Mar avec un orchestre. Hollywood s'en sert. On l'entend en 1996 dans un film, Peur primale.", pic: "pontes"},
      {p: "Camané, chanteur discret, ne change rien aux règles. Il chante seulement avec une exactitude qui coupe le souffle. Ses deux frères, Hélder et Pedro, chantent aussi. Dans cette famille, on se passe les fados à table. Il a commencé enfant, dans des concours, et il a mis vingt ans à trouver sa voix. Il le raconte sans se plaindre : dans ce métier, dit-il en substance, il faut avoir vécu un peu.", pic: "camane"},
      {h: "L'héritage"},
      {p: "Des centaines de milliers de personnes suivent le cercueil d'Amália. En 2001, elle entre au Panthéon national. C'est la première femme à y reposer. Mísia lui consacre un disque enregistré à l'ancienne."},
      {p: "Cristina Branco découvre Amália à 18 ans, grâce à un disque offert par son grand-père. Elle se fait d'abord connaître aux Pays-Bas. Katia Guerreiro, elle, est médecin. Elle chante le soir, les mains dans le dos."},
      {who: "Mariza", role: "Née au Mozambique, grandie dans la Mouraria", pic: "mariza", p: "Ses parents tiennent une taverne dans le quartier de la Severa. Enfant, elle chante debout sur une chaise. Avant qu'elle sache lire, son père lui dessine les histoires des fados. Cheveux presque blancs, robes immenses, elle chante en 2001 comme si le fado venait de naître. On l'écoute sans bouger."},
      {p: "Sept ans plus tard, une foule géante l'écoute devant la tour de Belém. Elle vient d'enregistrer un disque avec un arrangeur brésilien, et personne ne se demande plus si l'on a le droit. Les disques de fado se retrouvent soudain dans les vitrines de Tokyo et d'Amsterdam, entre le jazz et la bossa-nova.", pic: "belem"},
      {p: "Ana Moura a une voix sombre, un peu voilée. Les Rolling Stones l'invitent en 2007 dans un stade de Lisbonne. Prince vient la voir chanter et partage ensuite une scène avec elle. On y vient désormais du monde entier.", pic: "moura"},
      {p: "En 2007, le cinéaste espagnol Carlos Saura tourne Fados. Camané, Mariza et Carlos do Carmo y croisent des Brésiliens, des Africains et des rappeurs. Le film rappelle que cette musique n'a jamais appartenu à une seule rue. Elle est venue par la mer, et elle repart par la mer."},
      {note: "Une vieille pompe à eau", p: "En 1998, un musée du fado ouvre dans l'Alfama, dans une ancienne station de pompage. On y voit des guitares, des affiches, et des cartes de chanteurs avec le tampon de la censure. On peut s'asseoir, mettre un casque et comparer dix voix sur la même mélodie. On ressort en se demandant laquelle on préfère, ce qui prouve que l'on a bien écouté.", pic: "musee"}
    ],
    keep: ["À la mort d'Amália, en 1999, le Portugal prend trois jours de deuil.", "Mariza, Camané et Ana Moura rendent le fado à la jeunesse."],
    next: "Les disques voyagent, les festivals se remplissent, et le Portugal prépare un gros dossier de papier. Il y explique à des experts du monde entier pourquoi des gens éteignent la lumière pour chanter leur tristesse. La réponse arrive un dimanche de novembre."
  },
  aujourdhui: {
    when: "Depuis 2011", place: "Lisbonne, l'Alfama", title: "Silence, on chante",
    here: "Une nuit d'été, dans l'Alfama. Des valises roulent sur les pavés. Derrière une porte entrouverte, une voix se lève, et même les touristes posent leur téléphone.", open: "gisela",
    story: [
      {h: "Un trésor de l'humanité"},
      {p: "Le 27 novembre 2011, l'UNESCO inscrit le fado au patrimoine de l'humanité. Dans les quartiers, la nouvelle est fêtée comme un but de football. Cela ne change rien le lundi soir, dans une taverne de l'Alfama, mais on se tient un peu plus droit.", pic: "fresque"},
      {p: "Carminho a commencé enfant, dans la maison de fado de sa mère. Elle a chanté avec les géants du Brésil. On la voit dans un film d'Hollywood, Pauvres Créatures, à une fenêtre, avec sa guitare.", pic: "carminho"},
      {p: "Gisela João vient du nord du pays et chante en baskets. En 2013, son premier disque est élu meilleur de l'année par la presse portugaise."},
      {p: "En 2014, Carlos do Carmo reçoit un Grammy latin pour toute sa carrière, une première pour son pays. Il meurt le 1er janvier 2021, et le Portugal prend un jour de deuil."},
      {p: "Celeste Rodrigues, la petite sœur d'Amália, chante presque jusqu'à la fin. Madonna, installée à Lisbonne, vient l'écouter et l'invite chez elle à New York. Celeste a 94 ans. Elle meurt l'année même, en 2018."},
      {h: "La voix sans l'habit"},
      {p: "António Zambujo, de la région de l'Alentejo, mêle au fado les chœurs lents des paysans et la bossa-nova. Il chante presque en murmurant. On l'écoute mieux en s'approchant.", pic: "zambujo"},
      {who: "Salvador Sobral", role: "Vainqueur de l'Eurovision 2017", pic: "sobral", p: "Au milieu des flammes et des paillettes, il arrive avec une veste trop grande et une chanson de sa sœur. Amar Pelos Dois n'est pas un fado, mais on y entend la même pudeur. Le Portugal gagne pour la première fois. Il attendait alors une greffe du cœur, reçue la même année."},
      {p: "Sara Correia, du quartier populaire de Chelas, fréquente les maisons de fado depuis ses 3 ans. Sa voix pourrait se passer de micro. Elle a grandi loin des cartes postales, dans des immeubles sans touristes, et elle tient à ce que cela s'entende. Le public a son âge.", pic: "sara"},
      {h: "Quand la ville change"},
      {p: "Les loyers ont flambé. Des familles de l'Alfama et de la Mouraria sont parties, remplacées par des locations de vacances. Des chanteurs s'en inquiètent dans leurs textes. Le fado parle, encore une fois, de ce que l'on perd. Certaines maisons ferment. D'autres rouvrent plus loin, avec les mêmes chaises et le même silence, et des adolescentes y chantent devant des guitaristes qui ont l'âge de leur grand-père."},
      {note: "Fado et machines", p: "En 2022, Ana Moura change tout. Elle mélange le fado aux rythmes d'Angola, le pays de sa mère, et à l'électronique. Certains regrettent le châle noir. La Severa, elle, aurait sans doute ri. Elle aussi était une fille de port, avec des gens de partout autour de sa table."}
    ],
    keep: ["En 2011, le fado entre au patrimoine de l'UNESCO.", "Carminho, Gisela João et Sara Correia le gardent vivant, d'autres le mélangent."]
  }
};
