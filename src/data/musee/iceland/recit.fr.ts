/* Islande, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Rímur, Tvísöngur, Langspil, Snorri Sturluson, Jón Leifs, Base aérienne de Keflavík, Surtsey, Eldfell, Bubbi Morthens, The Sugarcubes, Björk, Sigur Rós, Iceland Airwaves, Ólafur Arnalds, Jóhann Jóhannsson, Hildur Guðnadóttir, Hatari, Laufey. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  sagas: {
    when: "874-1943", place: "Fermes d'Islande", title: "La longue veillée",
    here: "Une ferme de tourbe, décembre 1780. Le soleil s'est couché à quinze heures. Toute la maisonnée est sur les lits, à carder la laine. Un homme de passage s'éclaircit la voix. Il commence une histoire de Vikings. Elle durera jusqu'à dimanche.", open: "ferme",
    story: [
      {p: "On veille ainsi tout l'hiver. L'un tricote, l'autre répare un filet, les enfants font semblant de dormir. Celui qui raconte a une petite lampe à huile de poisson. Il n'a pas le droit de se tromper : tout le monde connaît l'histoire."},
      {h: "Des mots plutôt que des notes"},
      {p: "Les Norvégiens s'installent vers 874, avec leurs esclaves et leurs moutons. Ils n'emportent presque pas d'instruments, mais une manie : écrire. Au XIIIe siècle, sur des peaux de veau, ils notent les dieux, les meurtres et les procès. On manque de tout, sur cette île, sauf de veaux et de mauvais temps. Un seul livre demande des dizaines de peaux. On s'est privé de viande pour garder des histoires.", pic: "codex"},
      {who: "Snorri Sturluson", role: "Poète, riche et assassiné", pic: "snorri", p: "C'est par ce chef de clan que l'on connaît Odin et Thor. Il explique aussi comment fabriquer un vers, avec des règles si dures que l'on dirait un code. En 1241, soixante-dix hommes viennent le tuer dans sa cave. Ses livres, eux, sont bien cachés. On montre toujours, à Reykholt, son bassin d'eau chaude, où il discutait politique avec de l'eau jusqu'aux épaules."},
      {h: "Rímur"},
      {p: "Pendant six siècles, l'Islande chante des rímur : de longs poèmes sur quelques notes, sans accompagnement. Les bons chanteurs vont de ferme en ferme, payés en repas. Il existe des centaines de rythmes différents. Un chanteur célèbre pouvait tenir trois soirs sans regarder un papier. On lui demandait surtout une belle façon de finir, en traînant la dernière note."},
      {p: "Dans ces maisons de terre et d'herbe, il n'y a guère de quoi danser. L'Église, d'ailleurs, n'aime pas la danse."},
      {p: "Le seul instrument courant, le langspil, est une boîte longue avec une ou deux cordes. On le joue à l'archet, sur une table. Il ressemble à une planche qui aurait appris à se plaindre.", pic: "langspil"},
      {h: "L'homme qui écrivait des volcans"},
      {p: "Dans les années 1920, Jón Leifs parcourt l'île avec une machine à cylindres et enregistre les vieux chanteurs. Il étudie en Allemagne et rêve d'une musique qui sonne comme son pays. Il y arrivera : pour décrire l'éruption du volcan Hekla, il demandera des enclumes, des chaînes, des pierres et des canons. Les musiciens se mettront du coton dans les oreilles. Sa vie est cruelle : marié à une pianiste juive, il passe la guerre à Berlin dans la peur, avec leurs deux filles. En Islande, on le regardera longtemps de travers.", pic: "leifs"},
      {note: "Tvísöngur", p: "Le chant à deux voix. Elles avancent ensemble, toujours à la même distance, puis se croisent. Pour une oreille moderne, c'est vide et un peu effrayant. Garde ce son en tête. Tu l'entendras de nouveau, dans un hangar, avec des guitares électriques."}
    ],
    keep: ["Sans instruments, l'Islande a fait de la voix et des mots toute sa musique.", "En 1940, des bateaux gris entrent dans le port. Ils ont des disques à bord."],
    next: "Mille ans de bruit de vent et de vers récités. Pendant l'hiver, on n'entend rien d'autre, ou un chien. Le 10 mai 1940, des habitants de Reykjavík sont réveillés par un avion, puis par des bottes sur le quai. Les soldats sont anglais, un peu malades, et très polis."
  },
  base: {
    when: "1944-1979", place: "Keflavík, Reykjavík", title: "La radio des soldats",
    here: "Keflavík, 1957. Un village de pêcheurs, du vent, du poisson qui sèche. De l'autre côté du grillage, une base américaine. Dans une cuisine, un garçon tourne lentement le bouton du poste. Entre deux grésillements, quelqu'un hurle : a-wop-bop-a-loo-bop.", open: "police",
    story: [
      {h: "Le grillage"},
      {p: "Pendant la guerre, les Anglais puis les Américains débarquent par dizaines de milliers dans un pays de 120 000 habitants. Il y a presque un soldat pour chaque homme islandais. Ils apportent du chocolat, des routes et du jazz. Les pères s'inquiètent pour leurs filles, et le gouvernement aussi. Les filles, elles, apprennent le jitterbug.", pic: "camp"},
      {p: "Le 17 juin 1944, sous une pluie battante, l'Islande devient indépendante. En 1951, les Américains s'installent pour de bon à Keflavík. On paie bien à la base. Des paysans deviennent maçons, puis électriciens. On découvre le chewing-gum, les jeans et les disques.", pic: "avions"},
      {p: "En 1949, l'entrée dans l'OTAN provoque une émeute à Reykjavík. Tout le monde n'aime pas la base. Mais tous les adolescents écoutent sa radio. On y capte aussi une chaîne de télévision en anglais, avec des dessins animés. Des professeurs signent des pétitions contre elle."},
      {who: "Hljómar", role: "Les Beatles de la morue", pic: "surtsey", p: "Ils viennent de Keflavík, évidemment, et jouent dès 1963. L'année même où, au sud, une île sort de la mer dans un panache de cendres. Sous le nom de Thor's Hammer, ils enregistrent à Londres un disque anglais, Umbarumbamba. Presque personne ne l'achète. Il vaut aujourd'hui une fortune. Le surnom de Beatles, ici, est une affaire sérieuse. Les filles crient, les mères tricotent des pulls au groupe, et le bassiste, Rúnar Júlíusson, restera toute sa vie le parrain du rock de Keflavík."},
      {h: "Le jeudi, on parle"},
      {p: "La télévision nationale commence en 1966. Elle s'arrête le jeudi, pour que les gens se voient, et tout le mois de juillet, pour qu'ils prennent l'air. Cela durera jusqu'aux années 1980. La bière forte, elle, reste interdite jusqu'en 1989. On raconte que les naissances augmentaient neuf mois après certains jeudis. Les statisticiens démentent, sans grande conviction."},
      {p: "En janvier 1973, la terre s'ouvre en pleine nuit à Heimaey. Cinq mille personnes s'enfuient en bateau de pêche. Avec de l'eau de mer, on arrive à arrêter la lave juste avant le port. On chante, l'été suivant, sur une île à moitié noire. Le festival de Heimaey n'a presque jamais manqué une année.", pic: "heimaey"},
      {p: "Le chanteur Megas choque avec des paroles où les héros des sagas boivent et se droguent. Et en 1977, une fillette de 11 ans sort un album de reprises. Elle y joue aussi de la flûte, et sa mère a dessiné la pochette. Björk Guðmundsdóttir. Le disque se vend à des milliers d'exemplaires. On lui propose d'en faire un autre. Elle préfère un groupe avec des amis de son âge."},
      {note: "Le nom du père", p: "Les Islandais n'ont pas de nom de famille. Björk est la fille de Guðmundur, son frère serait le fils de Guðmundur. Dans l'annuaire, on classe tout le monde par prénom, même le président. On se croise tous les jours, il faut bien s'appeler par quelque chose de vrai."}
    ],
    keep: ["La base américaine met le rock dans les postes, et l'île s'électrifie.", "La fillette de 11 ans rase ses sourcils. Un ouvrier du poisson attrape une guitare."],
    next: "La fillette a rangé sa flûte et découvert le bruit. À la fin des années 1970, une poignée de disques anglais arrive avec des épingles et des cris. Dans une île où tout le monde connaît ta mère, être punk demande beaucoup de courage, et un bon manteau."
  },
  punk: {
    when: "1980-1992", place: "Reykjavík", title: "Du mauvais goût",
    here: "Reykjavík, 1982. Une caméra filme un concert dans une salle de lycée. Un groupe de punks fait craquer des amplis trop petits. Au micro, une fille en robe de poupée, avec des ronds rouges sur les joues, saute sur place comme un ressort.", open: "sommet",
    story: [
      {p: "Le film s'appelle Rokk í Reykjavík. Dans ce documentaire, on voit défiler une vingtaine de groupes, dont certains n'ont que trois chansons et beaucoup d'opinions. On y regarde un pays de pêcheurs découvrir qu'il a des enfants bizarres."},
      {h: "Les usines"},
      {who: "Bubbi Morthens", role: "Le blues de l'ours polaire", pic: "bubbi", p: "Il a quitté l'école, suivi les bateaux et travaillé dans les conserveries de tout le pays. En 1980, son premier album raconte le froid, les mains gelées et les patrons. Les poètes sont choqués, les ouvriers achètent. Il reste l'un des chanteurs les plus vendus de l'histoire du pays. Il chante avec un gros accent de port, dans une langue que les livres gardaient au propre. D'un seul coup, on peut dire usine, sueur et lundi dans une chanson islandaise."},
      {p: "Cette même année, l'Islande élit Vigdís Finnbogadóttir. C'est la première femme au monde élue présidente au suffrage universel. Elle dirigeait un théâtre. Elle élève seule sa fille, et des enfants demandent bientôt si un homme peut aussi être président.", pic: "vigdis"},
      {h: "Sorcellerie"},
      {p: "Björk, toujours mineure, enchaîne les groupes. L'un d'eux s'appelle KUKL, sorcellerie en vieil islandais. Les anarchistes anglais de Crass publient leurs disques. À la télévision nationale, elle chante enceinte, le ventre à l'air et les sourcils rasés. Une vieille dame aurait eu un malaise devant son poste. On en parle encore.", pic: "crass"},
      {h: "Le 8 juin 1986"},
      {p: "Les survivants de ces groupes décident de fonder un faux groupe de pop, pour rire. La date de naissance officielle est le jour où Björk accouche de son fils. Ils ouvrent aussi un label, Smekkleysa, le mauvais goût, avec librairie et poésie. Ils y publient des poètes, des farceurs et des cartes de vœux. Leur devise promet la domination du monde, ou la mort.", pic: "sugarcubes"},
      {p: "En octobre, Reagan et Gorbatchev se rencontrent dans une maison blanche de Reykjavík. Le label imprime une carte postale souvenir. Elle se vend si bien qu'elle finance le premier disque. On y voit les deux chefs, en pull de dessin, comme des touristes surpris par la pluie."},
      {p: "Birthday, en 1987, bouleverse la presse anglaise. Personne n'a jamais entendu une voix pareille : un murmure, un cri, un hoquet. The Sugarcubes tournent dans le monde entier et n'en reviennent pas. Leur plaisanterie a trop bien marché. Ils arrêtent en 1992. Leur chanteuse, elle, ne fait que commencer. Sur scène, un trompettiste crie des phrases sans rapport, et une partie des critiques demande qu'on le fasse taire. Le groupe lui donne aussitôt un plus gros micro.", pic: "tokyo"},
      {note: "Pas de public, pas de peur", p: "Dans une ville de cent mille habitants, on ne peut pas vivre de son groupe. Alors on ne cherche pas à plaire. Beaucoup d'Islandais voient là le secret de leur musique. On joue pour ses amis, qui jouent aussi. Le bassiste est au premier rang du concert suivant."}
    ],
    keep: ["Des punks poètes fondent un faux groupe de pop et deviennent célèbres par erreur.", "La chanteuse prend un bateau pour Londres avec des chansons dans les poches."],
    next: "Le faux groupe a fait un vrai tour du monde, et chacun rentre à la maison avec des souvenirs. Elle a vingt-six ans, un fils et une boîte de chansons que les autres trouvaient trop douces. À Londres, les clubs ne ferment pas. Elle prend l'avion avec un enfant et très peu de meubles."
  },
  bjork: {
    when: "1993-2001", place: "Londres, Reykjavík", title: "Paysages d'urgence",
    here: "Reykjavík, octobre 1999. Un hangar d'avions, au bord de la piste. Il fait froid, on garde son manteau. Sur scène, un garçon très mince frotte sa guitare avec un archet de violoncelle. Autour, des gens de maisons de disques. Certains pleurent. C'est mauvais pour leur métier.", open: "debut",
    story: [
      {h: "Debut"},
      {who: "Björk", role: "Un volcan en baskets", pic: "bjork", p: "En 1993, à 27 ans, elle s'installe à Londres et appelle son disque Debut, comme si rien n'avait existé avant. De la house, des cordes indiennes, une harpe. Sa maison de disques espérait vendre quarante mille exemplaires. Ce sera des millions. Avec Michel Gondry et Chris Cunningham, elle fait de chaque clip un petit monde : une forêt, un camion, deux robots qui s'embrassent. Son producteur, Nellee Hooper, connaît les pistes de danse. Elle connaît les oiseaux, les orgues et les horaires d'école. Le mélange prend tout de suite."},
      {p: "On ne sait dans quel rayon la ranger. Elle en crée un."},
      {p: "En 1997, Homogenic mélange un octuor à cordes et des rythmes comme des éruptions. Elle voulait que l'on entende l'Islande : les violons pour la vieille mélancolie, les machines pour la terre qui bouge. En 2000, elle reçoit à Cannes le prix d'interprétation et jure de ne plus jamais faire de cinéma. Elle avait enregistré ce disque-là en Espagne, au soleil, après une année très dure. Un admirateur malade lui avait envoyé un colis piégé, puis s'était tué. Elle avait quitté Londres. Elle voulait des chansons solides, que l'on puisse habiter."},
      {h: "Sigur Rós"},
      {p: "Le groupe porte le prénom de la petite sœur du chanteur, née la même semaine. Jónsi est aveugle d'un œil et chante comme un chœur d'enfants. Souvent, il invente les mots : le vonlenska, un charabia d'espoir, dit-il. Le public y met ce qu'il veut. Sur scène, on ne dit presque rien. On laisse le morceau grandir, comme on regarde venir une tempête, assis à l'abri.", pic: "goggi"},
      {p: "En 1999, ils sortent Ágætis byrjun, un bon début. Ils collent eux-mêmes les pochettes, et la colle abîme une partie des disques. Tout le reste est parfait. On y entend un orgue, des cordes et un archet qui glisse sur une guitare. Le disque part à l'étranger de main en main."},
      {h: "Le hangar"},
      {p: "GusGus, collectif de cinéastes et d'acteurs, fait danser les gens intelligents. Leur musique ne se presse pas et porte de belles chaussures.", pic: "gusgus"},
      {p: "En octobre 1999, une compagnie aérienne organise un soir de concerts dans un hangar. Iceland Airwaves devient un festival annuel : pendant une semaine, on joue aussi dans les librairies, les piscines et les salons de coiffure. Un guitariste peut ainsi donner cinq concerts dans la même journée, le dernier en maillot de bain."},
      {p: "Il faut dire que ce pays compte alors moins de trois cent mille habitants, soit une ville moyenne de France. Le batteur d'un groupe est le cousin du chanteur d'en face. On se prête un ampli, un violoncelle, une voiture. À force, tout le monde a joué avec tout le monde."},
      {note: "La vieille quinte", p: "Écoute les voix de Sigur Rós ou les violons de Björk. Deux lignes qui avancent côte à côte, à distance fixe. C'est le vieux chant à deux, celui des fermes de tourbe. Personne ne leur a demandé de le faire. Elles l'avaient dans l'oreille."}
    ],
    keep: ["Björk et Sigur Rós font de l'Islande un son que le monde entier reconnaît.", "Une foule de timides à bonnets de laine sort des chambres. Les banques achètent la planète."],
    next: "Les journalistes étrangers descendent maintenant de l'avion avec une question toute prête : est-ce à cause des volcans ? Les musiciens répondent oui, pour avoir la paix. Puis ils rentrent chez eux. Quatre d'entre eux, un peu perdus par le succès, décident de jouer pour leurs grands-parents."
  },
  brume: {
    when: "2002-2010", place: "Tout autour de l'île", title: "À la maison",
    here: "Djúpavík, été 2006. Un fjord au bout d'une piste, une conserverie de harengs abandonnée depuis cinquante ans. Un groupe célèbre dans le monde entier installe ses câbles sans prévenir personne. Les gens des fermes arrivent avec des enfants et des thermos.", open: "usine",
    story: [
      {p: "On a tiré un câble depuis une ferme. Le groupe joue dans une vieille cuve à huile de poisson, où chaque note met dix secondes à mourir. Les moutons, dehors, ne lèvent pas la tête."},
      {h: "Heima"},
      {who: "Sigur Rós", role: "Un tour gratuit de l'île", pic: "sigur", p: "Pour rentrer d'une tournée mondiale, ils jouent dans des salles des fêtes, des champs et une grotte, sans vendre de billets. Le film s'appelle Heima, à la maison. On y voit des grands-pères écouter, bras croisés, une musique où il ne se passe presque rien. Puis on les voit s'essuyer un œil. Dans une autre scène, on les voit manger du gâteau avec des dames d'un comité des fêtes. C'est peut-être la meilleure explication de leur musique."},
      {p: "La conserverie de Djúpavík existe toujours. On y expose de l'art."},
      {h: "Les timides"},
      {p: "múm joue avec des mélodicas et des jouets, et chante à voix si basse que l'on se penche. Leurs débuts tiennent de l'atelier de bricolage : un accordéon, un ordinateur, une boîte à musique.", pic: "mum"},
      {p: "Emilíana Torrini, de père italien, prend le métro de Londres et note des chansons. En 2009, Jungle Drum est numéro un en Allemagne. Elle a aussi écrit pour Kylie Minogue. Elle avait aussi chanté pour un film de fantaisie immense, celui d'un anneau et d'une créature qui parle toute seule.", pic: "emiliana"},
      {h: "Les pianos"},
      {p: "Ólafur Arnalds était batteur de hardcore. Un jour, un groupe de métal lui demande une introduction au piano. Il ne revient jamais à la batterie. En 2009, il compose une chanson par jour pendant une semaine et les donne sur Internet. Sur ses disques, on entend le tabouret craquer, le feutre toucher la corde, et quelqu'un respirer. Il laisse tout. On a l'impression d'être assis dans la pièce, et de déranger un peu.", pic: "olafur"},
      {p: "Jóhann Jóhannsson retrouve des bandes de son père, qui faisait chanter un ordinateur IBM dans les années 1960. Il compose un requiem pour la machine. Des ouvriers de la maintenance avaient placé une radio près des circuits, et la machine chantait. Quand on la débranche, en 1971, on lui fait de vraies funérailles.", pic: "johann"},
      {h: "Le krach et le volcan"},
      {p: "En octobre 2008, les trois grandes banques du pays s'effondrent en une semaine. Björk venait de donner un grand concert gratuit pour protéger les rivières. On tape sur des casseroles devant le Parlement, et le gouvernement tombe. En avril 2010, un volcan au nom imprononçable bloque les avions de toute l'Europe. Le monde entier apprend à dire Islande. Une foule entière découvre au même moment les mots dette et cendre. Des musiciens jouent pour les manifestants, et des comiques se présentent à la mairie. L'un d'eux, Jón Gnarr, est élu. Il venait du punk.", pic: "bjork2"},
      {note: "Le pêcheur qui chantait", p: "Steindór Andersen, marin, a sauvé les vieux rímur en les chantant sur scène avec Sigur Rós. Les poèmes de la veillée ont fini sur les scènes du monde entier. Il est mort en 2025. Les enfants des écoles en connaissent encore quelques strophes."}
    ],
    keep: ["La musique islandaise prend son temps et fait du silence un instrument.", "Après la crise, une fanfare de copains remporte un concours et part pour l'Amérique."],
    next: "Une île au bord de la ruine reçoit soudain des millions de visiteurs, venus voir le volcan, les moutons et les gens qui chantent dans les usines. Le cinéma suit, avec ses camions. Il lui faut des glaciers, des plages noires, et bientôt des musiciens qui sachent faire peur doucement."
  },
  aujourdhui: {
    when: "Depuis 2011", place: "Reykjavík, Hollywood, Tel-Aviv", title: "Des cordes pour le Joker",
    here: "Nous y sommes. Berlin, un appartement, 2018. Une violoncelliste lit un scénario et improvise dans la foulée, seule. Elle envoie l'enregistrement. Sur un tournage à New York, on le passe à un acteur dans des toilettes publiques. Il se met à danser, très lentement. La scène n'était pas prévue.", open: "orkestral",
    story: [
      {p: "L'acteur s'appelle Joaquin Phoenix. L'équipe avait prévu qu'il cache une arme et parle à son miroir. On n'a gardé que la danse. Une musique peut donc écrire une scène."},
      {h: "Dans les stades"},
      {p: "Of Monsters and Men gagne en 2010 un petit concours local. Un an plus tard, Little Talks et ses hé criés en chœur font le tour des radios américaines. Leur clip montre des oiseaux, des monstres et une petite lumière. En quelques semaines, on les invite partout, avec leurs trompettes et leurs bonnets.", pic: "monsters"},
      {p: "Ásgeir vend son premier album à environ un Islandais sur dix. Les paroles sont de son père, poète de plus de 70 ans. Un Américain connu, John Grant, traduit ses textes en anglais. Il habite Reykjavík et a appris la langue, ce qui mérite une médaille.", pic: "asgeir"},
      {h: "Hollywood"},
      {who: "Hildur Guðnadóttir", role: "Le violoncelle qui respire", pic: "hildur", p: "C'est elle, la violoncelliste. Elle a joué dans des groupes de Reykjavík et chanté dans une vraie centrale nucléaire pour la série Chernobyl. En février 2020, Joker lui vaut l'Oscar, le premier donné à une compositrice depuis plus de vingt ans. À la tribune, elle dit aux filles qui entendent de la musique en elles de parler plus fort. Elle parle d'une centrale en écoutant ses portes et ses tuyaux, comme on ausculte quelqu'un."},
      {p: "Son ami Jóhann Jóhannsson, qui l'avait emmenée vers le cinéma, était mort deux ans plus tôt, à 48 ans. Il lui avait appris à attendre avant d'écrire."},
      {h: "Cuir et pull vert"},
      {p: "En 2019, Hatari, du latex et des pointes, chante à l'Eurovision, à Tel-Aviv, que la haine vaincra. Au moment des votes, le groupe déroule des écharpes palestiniennes. La télévision islandaise paie l'amende. Au pays, on est à la fois gêné et ravi.", pic: "hatari"},
      {p: "Daði Freyr, un géant en pull vert pixelisé, allait gagner en 2020. L'Eurovision est annulée. Toute l'Europe danse sa chorégraphie dans son salon. Il l'avait écrite pour sa petite fille.", pic: "dadi"},
      {h: "L'île aujourd'hui"},
      {p: "Laufey, violoncelliste de mère chinoise, remet le jazz de 1950 dans les téléphones des adolescents. Deux Grammy. Elle salue au milieu de ses disques les chanteuses que ses grands-parents écoutaient, et des lycéennes viennent au concert en robe longue.", pic: "laufey"},
      {p: "Víkingur Ólafsson joue Bach comme si l'encre n'était pas sèche. On oublie le piano, et l'on entend quelqu'un penser.", pic: "vikingur"},
      {p: "Sólstafir chante du métal en islandais, avec des allures de western sous la neige. Leurs concerts durent longtemps, comme une bonne marche.", pic: "solstafir"},
      {p: "Et Björk, en 2022, reprend ses chansons avec seulement un orchestre et un costume de coquillage. Elle vit de nouveau à Reykjavík. On la croise à la piscine. Tout le monde fait semblant de ne pas la reconnaître. C'est la politesse locale."},
      {note: "Un livre à Noël", p: "En Islande, on s'offre des livres le soir du 24 et l'on se couche tôt pour les lire. La longue veillée n'a jamais vraiment fini. Il ne manque que l'homme de passage, qui s'éclaircit la voix."}
    ],
    keep: ["Une île sans violon a appris au cinéma comment sonnent la peur et la beauté.", "Il fait nuit, il y a du vent, quelqu'un raconte. Le reste est de l'électricité."]
  }
};
