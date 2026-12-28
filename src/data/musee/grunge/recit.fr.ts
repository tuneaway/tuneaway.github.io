/* Grunge, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Grunge, Green River, Deep Six, Sub Pop, Jack Endino, Mudhoney, Soundgarden, Melvins, Bleach, Kurt Cobain, Krist Novoselic, Dave Grohl, Nevermind, Smells Like Teen Spirit, Mother Love Bone, Temple of the Dog, Pearl Jam, Alice in Chains, L7, Bikini Kill, Great Grunge Hoax, In Utero, MTV Unplugged in New York, Screaming Trees, Chris Cornell, Foo Fighters. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  pluie: {
    when: "1977-1985", place: "Seattle, Aberdeen, Washington", title: "Le coin où il pleut",
    here: "Aberdeen, 1983. Une ville de bûcherons au bord d'une rivière grise. Derrière un supermarché, sur un parking, un groupe branche ses amplis. Un gamin blond, 16 ans, reste planté devant, la bouche ouverte.", open: "riviere",
    story: [
      {h: "Loin de tout"},
      {p: "Seattle est coincée dans un angle des États-Unis, à trois jours de route de New York. Les tournées l'évitent. Il pleut une bonne partie de l'année, alors on répète. Le groupe d'ici joue pour le groupe d'à côté. On n'attend pas de découvreur. Personne ne vient. Alors personne ne cherche à plaire.", pic: "pluie"},
      {p: "La ville vit de Boeing et du bois. Quand l'un licencie ou que l'autre ferme, tout le monde le sent. On s'habille dans les surplus et les friperies : chemises de bûcheron, grosses chaussures, un caleçon long sous le short, parce qu'il fait froid.", pic: "boeing"},
      {p: "Il y a pourtant une tradition. Dans les années 1960, les Sonics, de Tacoma, jouaient déjà plus fort et plus mal que tout le monde, exprès. Leur chanteur hurle comme si l'on venait de lui marcher sur le pied, et le micro sature. Quarante ans après, on entend encore leur chanson Have Love, Will Travel dans des publicités.", pic: "sonics"},
      {h: "Trop lent"},
      {who: "Les Melvins", role: "Le groupe du parking", pic: "buzz", p: "Buzz Osborne et ses amis viennent de Montesano, tout près d'Aberdeen. Les punks jouent vite ? Eux jouent lentement, si lentement que cela devient menaçant. Le gamin blond s'appelle Kurt Cobain. Il portera leurs amplis et notera ce concert dans son journal comme une révélation. Cela donne une musique qui traîne les pieds dans la boue. Il faut un certain courage pour jouer lentement devant des gens venus se bousculer."},
      {p: "Son ami Krist Novoselic, immense, fils d'émigrés croates, écoute les mêmes cassettes. Ils habitent une ville où il n'y a rien à faire, sauf cela. La grande photo montre la rivière de leur ville, large, plate et couleur de plomb."},
      {h: "Le mot"},
      {p: "À Seattle, Green River se forme en 1984. Son chanteur, Mark Arm, avait écrit à un fanzine pour insulter son propre groupe d'avant : du pur grunge, de la pure saleté. Le mot désigne la crasse entre les orteils. Les membres de Green River se disputent sans arrêt : les uns veulent rester sales, les autres rêvent d'une grande maison de disques. Ils se sépareront en deux camps, et chaque camp deviendra célèbre à sa façon."},
      {note: "Punk ou métal ?", p: "À New York ou à Los Angeles, il fallait choisir son camp. À Seattle, il y avait trop peu de monde. Les fans de Black Sabbath et les fans de punk se retrouvaient dans la même cave. Le grunge est ce qui arrive quand on les laisse ensemble."},
      {p: "Un autre exemple vient de Portland, plus au sud. Les Wipers de Greg Sage jouent un punk inquiet, avec de longues guitares tournantes. Leur Youth of America, en 1981, dure plus de dix minutes, alors que les punks n'en veulent que deux. Kurt Cobain les citera toute sa vie."}
    ],
    keep: ["Isolés dans le nord-ouest, des groupes mélangent le punk et le métal.", "Les Melvins, très lents, décident de la vie du jeune Kurt Cobain."],
    next: "Des groupes, de la pluie et des caves : il manque quelqu'un pour raconter tout cela au reste du monde. Deux passionnés vont s'en charger. Ils n'ont pas d'argent, mais ils savent très bien exagérer."
  },
  subpop: {
    when: "1986-1989", place: "Seattle", title: "Le label qui se moquait de lui-même",
    here: "Seattle, 1988. Dans un bureau minuscule, deux associés n'ont plus de quoi payer le téléphone. Ils impriment quand même un tee-shirt avec un seul mot, en grosses lettres : LOSER. Perdant.", open: "deepsix",
    story: [
      {note: "Vendre un défaut", p: "D'ordinaire, une maison de disques vante la beauté, la jeunesse, la réussite. Sub Pop fait le contraire. Ses groupes ont les cheveux sales, ses affiches se moquent des clients, et son tee-shirt traite de perdant celui qui l'achète. Les gens adorent. Enfin quelqu'un qui ne leur ment pas."},
      {h: "Sub Pop"},
      {who: "Bruce Pavitt et Jonathan Poneman", role: "Fondateurs de Sub Pop", pic: "pavitt", p: "Le premier écrivait un fanzine, le second passait des disques à la radio. Ils ont peu d'argent et un talent fou pour la publicité. Ils promettent la domination du monde, vendent des disques en nombre limité, et font croire que Seattle est peuplée de bûcherons furieux. Le photographe Charles Peterson leur donne une image : des photos en noir et blanc, floues, pleines de cheveux et de sueur. On ne voit pas les visages, on sent le choc."},
      {p: "En 1986, une compilation, Deep Six, réunit six groupes de la ville. Les ventes sont minuscules. Mais tout est là. On y entend Green River, les Melvins, Soundgarden. La fête de la grande photo est celle de sa sortie."},
      {p: "Presque tous passent chez Jack Endino, dans un studio grand comme un garage. Il enregistre vite, sans rien nettoyer, et demande à peine de quoi manger. Ses disques donnent l'impression d'être dans la pièce, un peu trop près de l'ampli.", pic: "endino"},
      {h: "Premières secousses"},
      {p: "Mudhoney sort Touch Me I'm Sick en 1988. Une guitare branchée sur une pédale bon marché, un cri, deux minutes trente. Le son du grunge est déjà là, en entier. La chanson parle d'être malade et de contaminer les autres. Sur la face, l'image imprimée est celle d'une cuvette de toilettes.", pic: "mudhoney"},
      {p: "Soundgarden a un autre atout : Chris Cornell, une voix de quatre octaves, et des rythmes bancals. À la guitare, Kim Thayil, fils d'immigrés indiens, mêle le métal et des accords étranges venus d'ailleurs. Sur scène, Cornell chante torse nu, suspendu aux tuyaux du plafond.", pic: "soundgarden"},
      {p: "En juin 1989, Nirvana publie Bleach. La facture du studio est imprimée au dos : 606 dollars et 17 cents. C'est un ami guitariste qui a payé. Il s'appelle Jason Everman. On le voit sur la pochette, alors qu'il n'a pas joué une note du disque. Il quittera le groupe peu après, et deviendra soldat.", pic: "bleach"},
      {p: "Sub Pop invente aussi un club : chaque mois, un disque par la poste, sans dire lequel. Le premier disque du club est signé Nirvana. Il se revend aujourd'hui très cher.", pic: "single"},
      {note: "Un journaliste dans la valise", p: "En 1989, le label est presque ruiné, mais il paie l'avion à un journaliste anglais. Everett True rentre à Londres et raconte une ville extraordinaire. L'Angleterre y croit aussitôt. L'Amérique mettra deux ans de plus."}
    ],
    keep: ["Sub Pop, fondé par deux fans sans argent, invente l'image de Seattle.", "Mudhoney, Soundgarden et Nirvana enregistrent vite, sale et pour presque rien."],
    next: "La ville a son label, son photographe et sa légende. Il lui manque une vraie vedette, avec un sourire et des rêves de stade. Elle existe, elle chante tous les week-ends, et tout le monde est sûr qu'elle ira très loin."
  },
  veille: {
    when: "1990", place: "Seattle", title: "Le premier mort",
    here: "Seattle, mars 1990. Un chanteur aux longs cheveux blonds, qui rêvait de stades, s'éteint à l'hôpital. L'album de son groupe devait sortir dans quelques jours. Ses amis jouent dans le salon de l'un d'eux jusqu'au matin.", open: "sonicyouth",
    story: [
      {h: "Andrew Wood"},
      {p: "Il se maquillait, portait des chapeaux extravagants et parlait au public d'un petit club comme à une foule de cent mille personnes. Avec Mother Love Bone, il allait devenir la vedette de la ville. L'héroïne le tue à 24 ans. Il riait de lui-même tout en y croyant dur comme fer. À Seattle, où l'on se méfie des vedettes, on lui pardonnait tout."},
      {p: "Chris Cornell était son colocataire. Il écrit deux chansons pour lui et réunit les musiciens orphelins. Ils s'appellent Temple of the Dog. Un inconnu arrivé de Californie se met à chanter dans un coin du local : il se nomme Eddie Vedder. Sur Hunger Strike, leurs deux voix se répondent, l'une aiguë, l'autre grave. C'est la première fois que Vedder chante sur un disque.", pic: "cornell"},
      {h: "Une cassette et une planche de surf"},
      {who: "Eddie Vedder", role: "Pompiste de nuit à San Diego", pic: "vedder", p: "On lui a envoyé une cassette de Seattle, sans voix. Il l'écoute, part surfer dans le brouillard, et revient avec des paroles. Une semaine après son arrivée, le groupe donne son premier concert. Il s'appellera Pearl Jam. Il est si timide qu'il tourne parfois le dos au public. Quelques mois plus tard, il grimpera aux décors et sautera du balcon."},
      {h: "Les autres"},
      {p: "Alice in Chains vient du métal. Layne Staley et Jerry Cantrell chantent à deux des harmonies malades, magnifiques. Leur premier album sort en août 1990. Leur chanson Man in the Box, avec sa guitare qui parle comme une bouche, passe en boucle à la télévision. C'est le premier groupe de la ville à avoir un disque d'or.", pic: "aic"},
      {p: "Staley a une voix qui semble venir d'une autre pièce. Ses textes parlent déjà de ce qui le détruit.", pic: "staley"},
      {p: "À New York, Sonic Youth vient de signer chez une grande maison de disques. Le groupe recommande à tout le monde un trio de Seattle que personne n'écoute. Eux ont dix ans de métier, et jouent comme si la musique venait d'être inventée."},
      {p: "À Los Angeles, quatre femmes, L7, jouent plus lourd que la plupart des garçons. Elles organisent aussi des concerts pour défendre le droit à l'avortement, et entraînent leurs amis célèbres avec elles.", pic: "l7"},
      {p: "Et à l'automne, Nirvana trouve enfin son batteur. Dave Grohl, 21 ans, frappe si fort qu'il casse les peaux. Il dort sur le canapé de Kurt Cobain, dans un appartement d'Olympia où l'on mange surtout des saucisses panées.", pic: "grohl"},
      {note: "Un poison de ville", p: "L'héroïne est partout à Seattle, bon marché, et l'on s'en vante presque. Ce n'est pas un détail romantique. Elle emportera Wood, Staley et bien d'autres. Ceux qui restent n'en parlent jamais avec nostalgie."}
    ],
    keep: ["La mort d'Andrew Wood, en 1990, réunit les musiciens de Seattle.", "De ce deuil naissent Temple of the Dog et Pearl Jam."],
    next: "Un batteur, un canapé, une cinquantaine de brouillons de chansons. Au printemps, Nirvana part en camionnette pour Los Angeles, avec assez d'argent pour l'essence. Le studio où ils s'arrêtent a déjà servi à Fleetwood Mac."
  },
  nevermind: {
    when: "1991-1992", place: "Seattle, Los Angeles", title: "Un bébé dans une piscine",
    here: "11 janvier 1992. Aux États-Unis, on publie la liste des albums les plus vendus. Michael Jackson n'est plus premier. À sa place, il y a trois garçons mal coiffés d'une ville pluvieuse.", open: "pearljam",
    story: [
      {note: "Le bébé de la pochette", p: "Un bébé nage sous l'eau, vers un billet d'un dollar accroché à un hameçon. Kurt Cobain avait vu une émission sur les naissances dans l'eau. La photo a pris quelques minutes, dans une piscine de Californie. Devenu adulte, le bébé a porté plainte contre le groupe."},
      {h: "Le déodorant"},
      {p: "Un soir de fête, Kathleen Hanna, du groupe Bikini Kill, écrit sur le mur de Kurt Cobain qu'il sent le Teen Spirit. Il y voit un slogan révolutionnaire. C'est la marque d'un déodorant pour adolescentes. Il l'apprendra des mois après la sortie de la chanson. Il lui faut aussi une musique : quatre accords, un départ sec, et un mot, hello, répété comme par quelqu'un qui n'attend pas de réponse.", pic: "hanna"},
      {who: "Kurt Cobain", role: "Guitare et voix", pic: "nirvana", p: "Des couplets chuchotés, des refrains hurlés : il a pris l'idée aux Pixies et ne s'en cache pas. Il adore les Beatles autant que le punk. Il porte des robes pour embêter les brutes, et demande aux racistes et aux sexistes de ne pas acheter ses disques. Il répète souvent que ces chansons sont trop simples, et il en a presque honte."},
      {p: "Le producteur Butch Vig ruse pour lui faire doubler sa voix : John Lennon le faisait aussi, lui dit-il. Ensuite, un autre technicien rend le tout brillant. Le groupe trouvera le résultat trop propre. C'est pourtant ce mélange, une colère sale dans un son net, qui passe à la radio.", pic: "vig"},
      {p: "Le label espérait vendre 250 000 exemplaires de Nevermind. Au bout de quelques mois, on en vend plus que cela chaque semaine."},
      {h: "La ruée"},
      {p: "Ten, de Pearl Jam, sorti un mois plus tôt, décolle à son tour. Les maisons de disques envoient des avocats dans tous les bars de Seattle. On signe des groupes qui n'ont pas dix chansons. Alive raconte un secret de famille : un garçon apprend que son père n'est pas son père. C'est l'histoire vraie du chanteur. Le public, lui, la chante comme une victoire."},
      {p: "La chemise de friperie arrive dans les magazines. En novembre 1992, le créateur Marc Jacobs fait défiler du grunge en soie à New York. Il est renvoyé peu après. Ce que l'on portait par manque d'argent devient un objet de luxe.", pic: "carreaux"},
      {p: "À Olympia, tout près, Bikini Kill demande aux filles de venir devant et aux garçons de reculer. Leur mouvement, les riot grrrls, refuse de parler à la presse. Les cahiers circulent de main en main, et l'on écrit des mots sur ses bras au feutre avant de monter sur scène.", pic: "olympia"},
      {note: "Le faux dictionnaire", p: "Le New York Times veut connaître le vocabulaire du grunge. Au téléphone, une employée de disques, Megan Jasper, invente tout : un perdant serait un cob nobbler, traîner se dirait swingin' on the flippity-flop. Le journal imprime la liste, très sérieusement."}
    ],
    keep: ["En janvier 1992, Nevermind prend la première place à Michael Jackson.", "La mode et la presse se jettent sur Seattle, parfois sans rien comprendre."],
    next: "Être le premier du classement ne guérit de rien. Kurt Cobain a mal au ventre, il dort peu, et il voit au premier rang ceux qui le frappaient au lycée. Il demande des lys et des bougies noires."
  },
  poids: {
    when: "1993-1994", place: "New York, Seattle", title: "Des lys et des bougies",
    here: "New York, 18 novembre 1993. Sur le plateau de MTV, Kurt Cobain a demandé des lys et des bougies noires. Comme pour un enterrement ? demande le producteur. Oui, répond-il. Exactement comme cela.", open: "jam",
    story: [
      {h: "Trop grand"},
      {p: "Tout le monde veut un morceau de Seattle. Des groupes d'autres villes imitent la voix grave et la chemise. Cobain, lui, supporte mal de voir dans la foule les brutes qu'il fuyait au lycée. En 1994, Soundgarden sort Superunknown, avec Black Hole Sun, une chanson douce comme un cauchemar en plein soleil. L'album entre directement à la première place.", pic: "seattle94"},
      {p: "Pour l'album In Utero, Nirvana choisit Steve Albini, qui déteste les grandes maisons de disques. Le résultat gratte et saigne. Il est numéro 1 quand même. Une photo de la guitare préférée de Cobain, une Mustang, fabriquée à l'origine pour les débutants : elle tenait bien dans ses mains.", pic: "mustang"},
      {p: "Au MTV Unplugged, le groupe ne joue presque aucun tube. Il préfère des chansons des autres, dont un très vieux blues de Leadbelly. La dernière note est un souffle. Il chante la bouche presque fermée, dans un gilet vert troué. Entre deux morceaux, il plaisante. L'assistance rit, et ne sait pas très bien pourquoi elle a la gorge serrée."},
      {h: "Avril"},
      {p: "Cobain souffre d'un mal de ventre que personne n'explique, de dépression et de l'héroïne. Il meurt chez lui, à Seattle, le 5 avril 1994. Il avait 27 ans et une petite fille. Des milliers de jeunes se rassemblent près de la tour de la ville avec des bougies. La radio de la ville passe ses disques toute la nuit. On pleure avec des inconnus, sans micro ni scène."},
      {p: "Une semaine plus tard sort Live Through This, l'album de Hole. Courtney Love, sa femme, y crie sa colère. Le disque était prêt depuis longtemps. On y entend Doll Parts, une chanson de poupée cassée. Beaucoup de gens refusent de croire qu'une femme ait pu l'écrire seule. Elle, elle leur répond sur scène. Elle sait ce qu'elle a écrit.", pic: "courtney"},
      {h: "Ceux qui résistent"},
      {who: "Pearl Jam", role: "Contre la billetterie", p: "Le groupe ne tourne plus de clips et donne peu d'interviews. En 1994, il attaque Ticketmaster, le vendeur de billets, qui prend trop de frais selon lui. Il va témoigner au Congrès. Il perd, et joue pendant des années dans des lieux impossibles pour s'en passer. Leur troisième album, Vitalogy, se vend à près de neuf cent mille exemplaires en une semaine, sans un seul clip. Le public suit."},
      {p: "Les Stone Temple Pilots, de Californie, accusés d'être des copieurs, vendent des millions de disques.", pic: "weiland"},
      {note: "Si tu vas mal", p: "Cobain n'est pas mort parce qu'il était un génie. Il était malade et n'a pas été soigné à temps. Si tu as des idées noires, parles-en à quelqu'un. En France, le 3114 répond jour et nuit, gratuitement.", pic: "pont"}
    ],
    keep: ["Kurt Cobain meurt le 5 avril 1994, à 27 ans.", "Pearl Jam refuse les clips et attaque Ticketmaster."],
    next: "À Seattle, chacun rentre chez soi et baisse le volume. Le batteur de Nirvana, lui, n'arrive même plus à écouter la radio. En octobre, il loue un studio près de chez lui, pour six jours, sans prévenir personne."
  },
  apres: {
    when: "1995-2009", place: "Seattle, le monde", title: "Le batteur prend le micro",
    here: "Seattle, octobre 1994. Seul dans un studio, un batteur en deuil enregistre toutes les parties de quinze chansons en six jours. Il ne veut pas de nom sur la cassette. Il a honte de sa voix.", open: "foo",
    story: [
      {h: "Foo Fighters"},
      {p: "Dave Grohl croyait avoir fini la musique. Pendant des mois, il ne pouvait même plus allumer la radio. Sa cassette, signée Foo Fighters pour que l'on croie à un groupe, sort en 1995. Vingt ans plus tard, il remplit des stades. Il a refusé de devenir le batteur d'un autre groupe célèbre, pour essayer d'abord cela. Ses premières paroles n'ont presque aucun sens : il les écrit en vingt minutes, de peur que l'on y cherche des messages."},
      {h: "Les uns s'arrêtent"},
      {p: "Alice in Chains donne un dernier grand concert avec Layne Staley en 1996. Puis il disparaît chez lui. On le trouve mort le 19 avril 2002, deux semaines après son décès. Il était mort un 5 avril, comme Cobain. Un an plus tôt, avec un groupe d'amis, Mad Season, il avait enregistré River of Deceit, une chanson douce où il dit que sa douleur est choisie. Tous s'étaient rencontrés pour essayer d'arrêter la drogue. Deux n'y sont pas parvenus.", pic: "cantrell"},
      {p: "Soundgarden se sépare en 1997, les Screaming Trees en 2000. Personne n'est fâché, ou presque. On est fatigué. Les Screaming Trees, avec leurs deux frères géants à la guitare et à la basse, n'ont jamais eu le succès qu'on leur promettait chaque année.", pic: "trees"},
      {who: "Mark Lanegan", role: "La voix de gravier", pic: "lanegan", p: "Chanteur des Screaming Trees, ami proche de Cobain et de Staley, il survit de justesse. Il devient l'une des grandes voix du blues moderne, chante avec Isobel Campbell et les Queens of the Stone Age. Il meurt en 2022, en Irlande, où il avait trouvé la paix. Dans ses souvenirs, il raconte cette époque sans rien embellir, avec un humour très noir."},
      {h: "Les autres copient"},
      {p: "En Australie, trois lycéens, Silverchair, gagnent un concours et deviennent célèbres à 15 ans. Leur chanson Tomorrow est enregistrée en quelques heures, grâce au concours. Leurs parents les accompagnent en tournée.", pic: "silver"},
      {p: "Aux États-Unis, une deuxième vague, plus propre, occupe les radios : Creed, Bush, Nickelback. On l'appelle post-grunge. Les voix sont graves, les refrains énormes, la crasse a disparu. Les anciens lèvent les yeux au ciel, et les stades se remplissent. C'est souvent ainsi que finit une révolution : quelqu'un la repeint.", pic: "creed"},
      {p: "Chris Cornell, avec trois musiciens de Rage Against the Machine, fonde Audioslave. En 2005, le groupe joue à Cuba, en plein air, devant des dizaines de milliers de personnes. Peu de groupes de rock américains l'avaient fait.", pic: "audioslave"},
      {note: "Ceux qui n'ont pas changé", p: "Mudhoney, le groupe qui avait lancé le son, n'a jamais eu de tube. Mark Arm a travaillé longtemps à l'entrepôt de Sub Pop. Il emballait des disques, parfois les siens, et partait en tournée pendant ses congés."}
    ],
    keep: ["Dave Grohl fonde Foo Fighters avec une cassette faite tout seul.", "Layne Staley meurt en 2002, et une deuxième vague plus lisse envahit les radios."],
    next: "Les années passent. Des groupes se reforment, des enfants découvrent les disques de leurs parents. Et chaque semaine, quelqu'un descend sous un petit pont d'Aberdeen, avec un feutre dans la poche."
  },
  aujourdhui: {
    when: "Depuis 2010", place: "Seattle, Aberdeen", title: "Ce qui reste quand il a plu",
    here: "Aberdeen, un matin de semaine. Au bout d'une rue tranquille, un petit pont. Dessous, dans la boue, des centaines de messages au feutre, dans toutes les langues. Une fille de 15 ans en ajoute un.", open: "mopop",
    story: [
      {p: "Une autre musicienne de la région, Brandi Carlile, a grandi à la campagne, près de Seattle, avec les disques de Pearl Jam et de Soundgarden. Elle a depuis gagné une dizaine de Grammy Awards, et chante avec les survivants de cette époque.", pic: "carlile"},
      {h: "Lieux de mémoire"},
      {p: "Kurt Cobain racontait avoir dormi sous ce pont. Ses proches en doutent. Les visiteurs s'en moquent. À l'entrée de la ville, un panneau dit Come As You Are : viens comme tu es. La Ville a fini par y installer un petit parc.", pic: "pontdessous"},
      {p: "À Seattle, un musée en tôle ondulée de toutes les couleurs garde les guitares cassées, les affiches et les pulls troués. C'est un ancien patron de Microsoft, fan de Jimi Hendrix, qui a payé le bâtiment, dessiné par l'architecte Frank Gehry."},
      {h: "Une nuit à Detroit"},
      {who: "Chris Cornell", role: "1964-2017", pic: "cornell2", p: "Soundgarden s'était reformé en 2010. Le 18 mai 2017, après un concert à Detroit, Cornell met fin à ses jours. Il avait 52 ans. Ses amis se sont longtemps battus pour que l'on parle de la dépression, y compris chez les gens qui ont l'air d'aller bien. Le jour de ses adieux, à Los Angeles, ses compagnons de toujours jouent ses chansons. Personne n'essaie vraiment d'imiter sa voix."},
      {h: "Toujours là"},
      {p: "Pearl Jam n'a jamais arrêté. Le groupe change la liste des chansons chaque soir et laisse ses fans enregistrer. En 2024, leur album Dark Matter est enregistré en trois semaines, presque en direct, dans la même pièce, comme au début.", pic: "pj"},
      {p: "Les Melvins jouent encore, et Buzz Osborne a les mêmes cheveux, en gris. Alice in Chains tourne aussi, avec un nouveau chanteur, William DuVall, qui ne cherche pas à remplacer l'ancien.", pic: "melvins"},
      {p: "Mudhoney aussi. L'employée qui avait inventé le faux dictionnaire, Megan Jasper, dirige maintenant Sub Pop. En 2018, le label a fêté ses trente ans sur une plage de Seattle, avec des concerts gratuits et le même humour sur ses affiches. Le mot perdant est toujours imprimé sur le tee-shirt, et il se vend toujours aussi bien.", pic: "mark"},
      {p: "Seattle est devenue la ville d'Amazon et de Microsoft. Un musicien sans argent ne peut plus y louer une cave. Les prochains gamins trempés sont sans doute ailleurs, dans une ville dont personne ne parle."},
      {note: "Un tee-shirt", p: "On vend le visage souriant de Nirvana dans tous les supermarchés du monde. Certains le portent sans connaître une chanson. Avant de te moquer, fais-leur écouter About a Girl. C'est ainsi que cela a commencé pour tout le monde. Regarde ensuite la pluie par la fenêtre, et monte un peu le volume."}
    ],
    keep: ["Chris Cornell meurt en 2017, et Pearl Jam continue.", "Seattle garde ses guitares au musée, mais ses musiciens n'ont plus de caves."]
  }
};
