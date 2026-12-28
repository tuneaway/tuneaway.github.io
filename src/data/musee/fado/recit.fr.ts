/* Fado, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Fado, Maria Severa, Guitarra portuguesa, Augusto Hilário, Alfredo Marceneiro, Ercília Costa, Hermínia Silva, Amália Rodrigues, Alain Oulman, Carnation Revolution, José Afonso, Carlos Paredes, Carlos do Carmo, Mísia, Madredeus, Mariza, Camané, Ana Moura, Carminho, Salvador Sobral, Museu do Fado. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  severa: {
    when: "1820-1868", place: "Lisbonne, Mouraria", title: "La fille de la taverne",
    here: "Lisbonne, 1845. Dans une ruelle de la Mouraria, un comte pousse la porte d'une taverne. Il est venu écouter une femme que sa famille ne recevra jamais.",
    story: [
      {h: "Une ville de marins"},
      {p: "Le roi du Portugal avait fui au Brésil devant Napoléon. En 1821, la cour revient à Lisbonne, avec des danses que l'on pratiquait à Rio. Dans les bas quartiers, ces rythmes rencontrent les chansons des marins, des anciens esclaves et des gens venus de la campagne.", pic: "ville"},
      {p: "Le mot fado vient du latin fatum, le destin. Vers 1840, on appelle ainsi des chansons lentes que l'on entend dans les tavernes. Elles parlent de crimes, d'amours et de départs en mer."},
      {h: "A Severa"},
      {who: "Maria Severa Onofriana", role: "Chanteuse et prostituée", pic: "maison", p: "Née en 1820, fille d'une tenancière de taverne, elle est belle et ne craint personne. Elle chante en jouant de la guitare. Le comte de Vimioso, amateur de taureaux, en tombe amoureux. Elle meurt de la tuberculose à 26 ans, en 1846, dans une chambre de la Mouraria."},
      {p: "Il ne reste d'elle aucun enregistrement, et aucun portrait certain. Un roman, une pièce, puis le premier film parlant portugais ont raconté sa vie. On dit que les chanteuses portent un châle noir en signe de deuil pour elle.", pic: "ruelle"},
      {p: "Sa petite rue existe toujours. Des chanteurs y ont grandi, siècle après siècle.", pic: "place"},
      {h: "Saudade"},
      {p: "Un mot revient sans cesse : saudade. C'est le manque de quelqu'un ou de quelque chose que l'on a aimé, avec un peu de douceur dedans. Dans un pays où l'on part en mer pour des mois, tout le monde connaît.", pic: "capelao"},
      {note: "Des vers que l'on échange", p: "Beaucoup de fados anciens partagent les mêmes musiques. On garde la mélodie, et chacun pose dessus ses propres vers. Encore aujourd'hui, un chanteur peut annoncer un vieux fado et lui donner des mots écrits la veille."}
    ],
    keep: ["Le fado naît vers 1840 dans les tavernes de Lisbonne.", "Maria Severa, morte à 26 ans, en est la première légende."]
  },
  guitare: {
    when: "1869-1925", place: "Lisbonne, Coimbra", title: "Douze cordes et une cape noire",
    here: "Coimbra, la nuit, vers 1890. Des étudiants enveloppés dans des capes noires s'arrêtent sous une fenêtre. L'un d'eux accorde sa guitare. La lumière s'allume, puis s'éteint : on les écoute.",
    story: [
      {h: "L'instrument en forme de larme"},
      {p: "La guitare portugaise descend d'un instrument à la mode au XVIIIe siècle, venu en partie d'Angleterre. Elle a un corps rond et douze cordes de métal, par paires. On la joue avec des ongles posés sur les doigts. Elle ne fait pas qu'accompagner : elle répond, elle pleure, elle se moque.", pic: "guitares"},
      {p: "Elle entre dans les salons. Des jeunes filles de bonne famille l'apprennent, et l'on vend des partitions de fado pour piano.", pic: "madere"},
      {h: "Lisbonne et Coimbra"},
      {p: "À Lisbonne, le fado sort des tavernes. On le chante dans les fêtes populaires, les théâtres et les arènes. Des ouvriers écrivent des fados contre les patrons, d'autres pour la République, proclamée en 1910.", pic: "tramway"},
      {who: "Augusto Hilário", role: "Étudiant en médecine, à Coimbra", p: "À Coimbra, vieille ville d'université, le fado appartient aux étudiants, tous des hommes. Hilário en est la première vedette. Il meurt à 32 ans, en 1896, sans avoir fini ses études. Son fado le plus connu se chante encore sous les fenêtres."},
      {p: "Dans cette ville, la tradition veut que l'on n'applaudisse pas une sérénade. On tousse, comme pour s'éclaircir la voix. C'est la manière la plus élégante de dire merci."},
      {h: "Ce que le disque change"},
      {p: "Les premiers disques arrivent vers 1900. Il faut faire tenir la chanson en trois minutes. Les longues histoires se raccourcissent. En échange, une voix de Lisbonne peut s'entendre à Porto, au Brésil ou en Afrique.", pic: "detail"},
      {note: "Trois musiciens, pas un de plus", p: "La formule se fixe peu à peu : une voix, une guitare portugaise qui brode, une guitare classique qui tient le rythme et les basses. Tout le fado tient dans ce triangle."}
    ],
    keep: ["La guitare portugaise, à douze cordes, devient la seconde voix du fado.", "À Coimbra, il appartient aux étudiants en cape noire."]
  },
  dictature: {
    when: "1926-1938", place: "Lisbonne, Bairro Alto", title: "Une carte pour chanter",
    here: "Lisbonne, 1930. Avant de monter sur scène, une chanteuse tend ses textes à un fonctionnaire. Il lit, raye deux lignes, tamponne. Elle peut y aller.",
    story: [
      {h: "Le tampon et le crayon"},
      {p: "En 1926, des militaires prennent le pouvoir. António Salazar, un professeur d'économie, dirige bientôt le pays, et le gardera presque quarante ans. Il ferme les partis et surveille les journaux.", pic: "bureau"},
      {p: "Pour chanter le fado, il faut désormais une carte professionnelle. Les paroles passent à la censure. Les chansons sur la faim, les grèves ou la police disparaissent. Restent l'amour, la mère, la mer et le destin."},
      {h: "Les maisons de fado"},
      {p: "On ne chante plus au coin de la rue, mais dans des restaurants. Ce sont les casas de fado. Certaines du Bairro Alto existent encore. On y mange, puis la lumière baisse. Plus un bruit : le fado va commencer.", pic: "luso"},
      {who: "Alfredo Marceneiro", role: "Le menuisier", pic: "marceneiro", p: "Son surnom veut dire ébéniste, et il a longtemps travaillé le bois. Il chante debout, une écharpe au cou, avec un filet de voix. Il fait éteindre les lampes pour que l'on écoute les mots. Il a composé des mélodies que tout le monde chante encore."},
      {h: "Des vedettes et un mépris"},
      {p: "Ercília Costa est l'une des premières à chanter hors du Portugal. Hermínia Silva fait rire et pleurer les théâtres de revue.", pic: "ercilia"},
      {p: "Le régime, lui, n'aime guère cette musique. À la radio nationale, des voix la traitent de chanson de vaincus, qui rendrait le peuple mou. Plus tard, voyant son succès auprès des touristes, il changera d'avis et en fera une carte postale.", pic: "radio"},
      {note: "On ferme les yeux", p: "Un bon chanteur ne fait presque aucun geste. Il penche la tête en arrière et serre les mains. Entre deux vers, il peut s'arrêter très longtemps. Les guitaristes le surveillent et attendent."}
    ],
    keep: ["Sous la dictature, chanteurs et paroles doivent être autorisés.", "Le fado quitte la rue pour des maisons où l'on écoute dans le noir."]
  },
  amalia: {
    when: "1939-1961", place: "Lisbonne, Paris", title: "La marchande de fruits",
    here: "Paris, 1956. À l'Olympia, une inconnue en robe noire entre derrière deux guitaristes. Elle ne sourit pas. Dix minutes plus tard, la salle est à elle.",
    story: [
      {h: "Amália"},
      {who: "Amália Rodrigues", role: "Née à Lisbonne en 1920, dans une famille très pauvre", pic: "amalia", p: "Élevée par ses grands-parents, elle quitte l'école à 12 ans. Elle brode, repasse, et vend des fruits sur les quais d'Alcântara. On s'arrête pour l'entendre. En 1939, elle débute dans une maison de fado. Un an plus tard, on refuse du monde."},
      {p: "Avant elle, les chanteuses se tenaient en retrait. Elle se place devant les guitaristes, tout en noir, et occupe la scène entière. Sa voix monte, tourne et s'attarde, comme dans le chant arabe ou le flamenco.", pic: "affiche"},
      {p: "Le Brésil l'adopte, puis Paris. Elle tourne partout, de New York à Tel-Aviv. Le fado a trouvé son ambassadrice.", pic: "israel"},
      {h: "Les poètes entrent dans la taverne"},
      {p: "En 1962, elle rencontre un compositeur né dans une famille d'éditeurs, Alain Oulman. Il met en musique de grands poètes, jusqu'à Camões, le Victor Hugo du Portugal. Des puristes crient au sacrilège. Elle les laisse crier.", pic: "maison2"},
      {p: "L'un de ces fados parle d'un prisonnier derrière une fenêtre. Tout le monde pense aux adversaires de Salazar enfermés dans le fort de Peniche. En 1966, la police politique arrête Oulman, qui devra partir pour la France."},
      {h: "Une petite sœur"},
      {p: "Sa sœur Celeste chante aussi, plus simplement, et n'a jamais cherché la même gloire. Elle chantera jusqu'à 95 ans.", pic: "celeste"},
      {note: "Deux vérités", p: "On a reproché à Amália d'avoir été l'image du régime. On a su plus tard qu'elle avait donné de l'argent, en secret, à des opposants communistes. Les deux sont vrais. Elle disait surtout qu'elle n'était qu'une chanteuse.", pic: "pave"}
    ],
    keep: ["Amália Rodrigues, née pauvre, fait connaître le fado au monde entier.", "Avec Alain Oulman, elle fait chanter les plus grands poètes."]
  },
  oeillets: {
    when: "1962-1989", place: "Lisbonne, Grândola", title: "Des œillets dans les fusils",
    here: "Lisbonne, 25 avril 1974, minuit vingt. Une radio passe une chanson interdite. Dans les casernes, des officiers regardent leur montre. C'est le signal.",
    story: [
      {h: "Une chanson pour commencer"},
      {who: "José Afonso", role: "Il venait du fado de Coimbra", pic: "zeca", p: "Étudiant, il chantait des sérénades. Puis il quitte la cape et chante la fraternité, la faim, la guerre que le Portugal mène en Afrique. On l'arrête, on l'interdit. Les militaires qui veulent renverser la dictature choisissent sa chanson Grândola, Vila Morena."},
      {p: "À l'aube, les chars entrent dans Lisbonne. Une employée de restaurant, Celeste Caeiro, distribue des œillets aux soldats, qui les glissent dans leurs fusils. Presque personne ne tire. En une journée, quarante-huit ans de dictature s'écroulent.", pic: "grandola"},
      {h: "Le fado puni"},
      {p: "Dans la joie, on cherche les coupables. Le régime vantait le fado, le football et Fátima. On accuse donc le fado d'avoir endormi le peuple. Les radios l'écartent. Amália, attaquée, continue de chanter à l'étranger."},
      {p: "Le guitariste Carlos Paredes, lui, sort grandi. Communiste, il avait été enfermé en 1958. En cellule, raconte-t-on, il bougeait les doigts dans le vide pour ne pas oublier sa musique. Il a travaillé toute sa vie aux archives d'un hôpital.", pic: "paredes"},
      {h: "Celui qui a réparé le lien"},
      {p: "Carlos do Carmo, fils de chanteuse, aime Sinatra et Brel. En 1977, son disque Um Homem na Cidade parle du Lisbonne d'après la révolution, de ses tramways et de ses marchés. Le fado redevient une musique de tous.", pic: "carmo"},
      {p: "Le vieux Marceneiro reçoit encore des visiteurs et explique son art.", pic: "marceneiro75"},
      {note: "La nuit des amateurs", p: "Dans des bistrots, on chante sans contrat ni micro. C'est le fado vadio, le fado vagabond. Le cuisinier sort de sa cuisine, chante deux fados, et retourne à ses casseroles. C'est là que l'on apprend."}
    ],
    keep: ["En 1974, une chanson de José Afonso donne le signal de la révolution des Œillets.", "Le fado, accusé d'avoir servi la dictature, est mis de côté, puis retrouvé."]
  },
  nouvelles: {
    when: "1990-2010", place: "Lisbonne, le monde", title: "Le deuil et la relève",
    here: "Lisbonne, 6 octobre 1999. Amália est morte ce matin. Des taxis ont mis un ruban noir. Trois jours de deuil national commencent.",
    story: [
      {h: "Des chemins de traverse"},
      {p: "Dans les années 1990, Madredeus mélange guitares classiques, accordéon et voix d'église. Ce n'est pas tout à fait du fado, mais le monde entier y entend Lisbonne, surtout après un film de Wim Wenders, en 1994.", pic: "madredeus"},
      {p: "En 1993, Dulce Pontes reprend Canção do Mar avec un orchestre. Hollywood s'en sert.", pic: "pontes"},
      {p: "Camané, chanteur discret, ne change rien aux règles. Il chante seulement avec une exactitude qui coupe le souffle.", pic: "camane"},
      {h: "L'héritage"},
      {p: "Des centaines de milliers de personnes suivent le cercueil d'Amália. En 2001, elle entre au Panthéon national. C'est la première femme à y reposer. Mísia lui consacre un disque enregistré à l'ancienne."},
      {who: "Mariza", role: "Née au Mozambique, grandie dans la Mouraria", pic: "mariza", p: "Ses parents tiennent une taverne dans le quartier de la Severa. Enfant, elle chante debout sur une chaise. Avant qu'elle sache lire, son père lui dessine les histoires des fados. Cheveux presque blancs, robes immenses, elle chante en 2001 comme si le fado venait de naître."},
      {p: "Sept ans plus tard, une foule géante l'écoute devant la tour de Belém.", pic: "belem"},
      {p: "Ana Moura a une voix sombre, un peu voilée. Les Rolling Stones l'invitent en 2007 dans un stade de Lisbonne. Prince vient la voir chanter et partage ensuite une scène avec elle.", pic: "moura"},
      {note: "Une vieille pompe à eau", p: "En 1998, un musée du fado ouvre dans l'Alfama, dans une ancienne station de pompage. On y voit des guitares, des affiches, et des cartes de chanteurs avec le tampon de la censure.", pic: "musee"}
    ],
    keep: ["À la mort d'Amália, en 1999, le Portugal prend trois jours de deuil.", "Mariza, Camané et Ana Moura rendent le fado à la jeunesse."]
  },
  aujourdhui: {
    when: "Depuis 2011", place: "Lisbonne, l'Alfama", title: "Silence, on chante",
    here: "Une nuit d'été, dans l'Alfama. Des valises roulent sur les pavés. Derrière une porte entrouverte, une voix se lève, et même les touristes posent leur téléphone.",
    story: [
      {h: "Un trésor de l'humanité"},
      {p: "Le 27 novembre 2011, l'UNESCO inscrit le fado au patrimoine de l'humanité. Dans les quartiers, la nouvelle est fêtée comme un but de football.", pic: "fresque"},
      {p: "Carminho a commencé enfant, dans la maison de fado de sa mère. Elle a chanté avec les géants du Brésil. On la voit dans un film d'Hollywood, Pauvres Créatures, à une fenêtre, avec sa guitare.", pic: "carminho"},
      {p: "Gisela João vient du nord du pays et chante en baskets. En 2013, son premier disque est élu meilleur de l'année par la presse portugaise.", pic: "gisela"},
      {h: "La voix sans l'habit"},
      {p: "António Zambujo, de la région de l'Alentejo, mêle au fado les chœurs lents des paysans et la bossa-nova. Il chante presque en murmurant.", pic: "zambujo"},
      {who: "Salvador Sobral", role: "Vainqueur de l'Eurovision 2017", pic: "sobral", p: "Au milieu des flammes et des paillettes, il arrive avec une veste trop grande et une chanson de sa sœur. Amar Pelos Dois n'est pas un fado, mais on y entend la même pudeur. Le Portugal gagne pour la première fois. Il attendait alors une greffe du cœur, reçue la même année."},
      {p: "Sara Correia, du quartier populaire de Chelas, fréquente les maisons de fado depuis ses 3 ans. Sa voix pourrait se passer de micro.", pic: "sara"},
      {h: "Quand la ville change"},
      {p: "Les loyers ont flambé. Des familles de l'Alfama et de la Mouraria sont parties, remplacées par des locations de vacances. Des chanteurs s'en inquiètent dans leurs textes. Le fado parle, encore une fois, de ce que l'on perd."},
      {note: "Fado et machines", p: "En 2022, Ana Moura change tout. Elle mélange le fado aux rythmes d'Angola, le pays de sa mère, et à l'électronique. Certains regrettent le châle noir. La Severa, elle, aurait sans doute ri."}
    ],
    keep: ["En 2011, le fado entre au patrimoine de l'UNESCO.", "Carminho, Gisela João et Sara Correia le gardent vivant, d'autres le mélangent."]
  }
};
