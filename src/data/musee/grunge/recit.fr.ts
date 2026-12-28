/* Grunge, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Grunge, Green River, Deep Six, Sub Pop, Jack Endino, Mudhoney, Soundgarden, Melvins, Bleach, Kurt Cobain, Krist Novoselic, Dave Grohl, Nevermind, Smells Like Teen Spirit, Mother Love Bone, Temple of the Dog, Pearl Jam, Alice in Chains, L7, Bikini Kill, Great Grunge Hoax, In Utero, MTV Unplugged in New York, Screaming Trees, Chris Cornell, Foo Fighters. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  pluie: {
    when: "1977-1985", place: "Seattle, Aberdeen, Washington", title: "Le coin où il pleut",
    here: "Aberdeen, 1983. Une ville de bûcherons au bord d'une rivière grise. Derrière un supermarché, sur un parking, un groupe branche ses amplis. Un gamin blond, 16 ans, reste planté devant, la bouche ouverte.",
    story: [
      {h: "Loin de tout"},
      {p: "Seattle est coincée dans un angle des États-Unis, à trois jours de route de New York. Les tournées l'évitent. Il pleut une bonne partie de l'année, alors on répète. Le groupe d'ici joue pour le groupe d'à côté.", pic: "pluie"},
      {p: "La ville vit de Boeing et du bois. Quand l'un licencie ou que l'autre ferme, tout le monde le sent. On s'habille dans les surplus et les friperies : chemises de bûcheron, grosses chaussures, un caleçon long sous le short, parce qu'il fait froid.", pic: "boeing"},
      {p: "Il y a pourtant une tradition. Dans les années 1960, les Sonics, de Tacoma, jouaient déjà plus fort et plus mal que tout le monde, exprès.", pic: "sonics"},
      {h: "Trop lent"},
      {who: "Les Melvins", role: "Le groupe du parking", pic: "buzz", p: "Buzz Osborne et ses amis viennent de Montesano, tout près d'Aberdeen. Les punks jouent vite ? Eux jouent lentement, si lentement que cela devient menaçant. Le gamin blond s'appelle Kurt Cobain. Il portera leurs amplis et notera ce concert dans son journal comme une révélation."},
      {p: "Son ami Krist Novoselic, immense, fils d'émigrés croates, écoute les mêmes cassettes. Ils habitent une ville où il n'y a rien à faire, sauf cela.", pic: "riviere"},
      {h: "Le mot"},
      {p: "À Seattle, Green River se forme en 1984. Son chanteur, Mark Arm, avait écrit à un fanzine pour insulter son propre groupe d'avant : du pur grunge, de la pure saleté. Le mot désigne la crasse entre les orteils."},
      {note: "Punk ou métal ?", p: "À New York ou à Los Angeles, il fallait choisir son camp. À Seattle, il y avait trop peu de monde. Les fans de Black Sabbath et les fans de punk se retrouvaient dans la même cave. Le grunge est ce qui arrive quand on les laisse ensemble."}
    ],
    keep: ["Isolés dans le nord-ouest, des groupes mélangent le punk et le métal.", "Les Melvins, très lents, décident de la vie du jeune Kurt Cobain."]
  },
  subpop: {
    when: "1986-1989", place: "Seattle", title: "Le label qui se moquait de lui-même",
    here: "Seattle, 1988. Dans un bureau minuscule, deux associés n'ont plus de quoi payer le téléphone. Ils impriment quand même un tee-shirt avec un seul mot, en grosses lettres : LOSER. Perdant.",
    story: [
      {h: "Sub Pop"},
      {who: "Bruce Pavitt et Jonathan Poneman", role: "Fondateurs de Sub Pop", pic: "pavitt", p: "Le premier écrivait un fanzine, le second passait des disques à la radio. Ils ont peu d'argent et un talent fou pour la publicité. Ils promettent la domination du monde, vendent des disques en nombre limité, et font croire que Seattle est peuplée de bûcherons furieux."},
      {p: "En 1986, une compilation, Deep Six, réunit six groupes de la ville. Les ventes sont minuscules. Mais tout est là.", pic: "deepsix"},
      {p: "Presque tous passent chez Jack Endino, dans un studio grand comme un garage. Il enregistre vite, sans rien nettoyer, et demande à peine de quoi manger.", pic: "endino"},
      {h: "Premières secousses"},
      {p: "Mudhoney sort Touch Me I'm Sick en 1988. Une guitare branchée sur une pédale bon marché, un cri, deux minutes trente. Le son du grunge est déjà là, en entier.", pic: "mudhoney"},
      {p: "Soundgarden a un autre atout : Chris Cornell, une voix de quatre octaves, et des rythmes bancals.", pic: "soundgarden"},
      {p: "En juin 1989, Nirvana publie Bleach. La facture du studio est imprimée au dos : 606 dollars et 17 cents. C'est un ami guitariste qui a payé.", pic: "bleach"},
      {p: "Sub Pop invente aussi un club : chaque mois, un disque par la poste, sans dire lequel.", pic: "single"},
      {note: "Un journaliste dans la valise", p: "En 1989, le label est presque ruiné, mais il paie l'avion à un journaliste anglais. Everett True rentre à Londres et raconte une ville extraordinaire. L'Angleterre y croit aussitôt. L'Amérique mettra deux ans de plus."}
    ],
    keep: ["Sub Pop, fondé par deux fans sans argent, invente l'image de Seattle.", "Mudhoney, Soundgarden et Nirvana enregistrent vite, sale et pour presque rien."]
  },
  veille: {
    when: "1990", place: "Seattle", title: "Le premier mort",
    here: "Seattle, mars 1990. Un chanteur aux longs cheveux blonds, qui rêvait de stades, s'éteint à l'hôpital. L'album de son groupe devait sortir dans quelques jours. Ses amis jouent dans le salon de l'un d'eux jusqu'au matin.",
    story: [
      {h: "Andrew Wood"},
      {p: "Il se maquillait, portait des chapeaux extravagants et parlait au public d'un petit club comme à une foule de cent mille personnes. Avec Mother Love Bone, il allait devenir la vedette de la ville. L'héroïne le tue à 24 ans."},
      {p: "Chris Cornell était son colocataire. Il écrit deux chansons pour lui et réunit les musiciens orphelins. Ils s'appellent Temple of the Dog. Un inconnu arrivé de Californie se met à chanter dans un coin du local : il se nomme Eddie Vedder.", pic: "cornell"},
      {h: "Une cassette et une planche de surf"},
      {who: "Eddie Vedder", role: "Pompiste de nuit à San Diego", pic: "vedder", p: "On lui a envoyé une cassette de Seattle, sans voix. Il l'écoute, part surfer dans le brouillard, et revient avec des paroles. Une semaine après son arrivée, le groupe donne son premier concert. Il s'appellera Pearl Jam."},
      {h: "Les autres"},
      {p: "Alice in Chains vient du métal. Layne Staley et Jerry Cantrell chantent à deux des harmonies malades, magnifiques. Leur premier album sort en août 1990.", pic: "aic"},
      {p: "Staley a une voix qui semble venir d'une autre pièce. Ses textes parlent déjà de ce qui le détruit.", pic: "staley"},
      {p: "À New York, Sonic Youth vient de signer chez une grande maison de disques. Le groupe recommande à tout le monde un trio de Seattle que personne n'écoute.", pic: "sonicyouth"},
      {p: "À Los Angeles, quatre femmes, L7, jouent plus lourd que la plupart des garçons.", pic: "l7"},
      {p: "Et à l'automne, Nirvana trouve enfin son batteur. Dave Grohl, 21 ans, frappe si fort qu'il casse les peaux.", pic: "grohl"},
      {note: "Un poison de ville", p: "L'héroïne est partout à Seattle, bon marché, et l'on s'en vante presque. Ce n'est pas un détail romantique. Elle emportera Wood, Staley et bien d'autres. Ceux qui restent n'en parlent jamais avec nostalgie."}
    ],
    keep: ["La mort d'Andrew Wood, en 1990, réunit les musiciens de Seattle.", "De ce deuil naissent Temple of the Dog et Pearl Jam."]
  },
  nevermind: {
    when: "1991-1992", place: "Seattle, Los Angeles", title: "Un bébé dans une piscine",
    here: "11 janvier 1992. Aux États-Unis, on publie la liste des albums les plus vendus. Michael Jackson n'est plus premier. À sa place, il y a trois garçons mal coiffés d'une ville pluvieuse.",
    story: [
      {h: "Le déodorant"},
      {p: "Un soir de fête, Kathleen Hanna, du groupe Bikini Kill, écrit sur le mur de Kurt Cobain qu'il sent le Teen Spirit. Il y voit un slogan révolutionnaire. C'est la marque d'un déodorant pour adolescentes. Il l'apprendra des mois après la sortie de la chanson.", pic: "hanna"},
      {who: "Kurt Cobain", role: "Guitare et voix", pic: "nirvana", p: "Des couplets chuchotés, des refrains hurlés : il a pris l'idée aux Pixies et ne s'en cache pas. Il adore les Beatles autant que le punk. Il porte des robes pour embêter les brutes, et demande aux racistes et aux sexistes de ne pas acheter ses disques."},
      {p: "Le producteur Butch Vig ruse pour lui faire doubler sa voix : John Lennon le faisait aussi, lui dit-il.", pic: "vig"},
      {p: "Le label espérait vendre 250 000 exemplaires de Nevermind. Au bout de quelques mois, on en vend plus que cela chaque semaine."},
      {h: "La ruée"},
      {p: "Ten, de Pearl Jam, sorti un mois plus tôt, décolle à son tour. Les maisons de disques envoient des avocats dans tous les bars de Seattle. On signe des groupes qui n'ont pas dix chansons.", pic: "pearljam"},
      {p: "La chemise de friperie arrive dans les magazines. En novembre 1992, le créateur Marc Jacobs fait défiler du grunge en soie à New York. Il est renvoyé peu après.", pic: "carreaux"},
      {p: "À Olympia, tout près, Bikini Kill demande aux filles de venir devant et aux garçons de reculer. Leur mouvement, les riot grrrls, refuse de parler à la presse.", pic: "olympia"},
      {note: "Le faux dictionnaire", p: "Le New York Times veut connaître le vocabulaire du grunge. Au téléphone, une employée de disques, Megan Jasper, invente tout : un perdant serait un cob nobbler, traîner se dirait swingin' on the flippity-flop. Le journal imprime la liste, très sérieusement."}
    ],
    keep: ["En janvier 1992, Nevermind prend la première place à Michael Jackson.", "La mode et la presse se jettent sur Seattle, parfois sans rien comprendre."]
  },
  poids: {
    when: "1993-1994", place: "New York, Seattle", title: "Des lys et des bougies",
    here: "New York, 18 novembre 1993. Sur le plateau de MTV, Kurt Cobain a demandé des lys et des bougies noires. Comme pour un enterrement ? demande le producteur. Oui, répond-il. Exactement comme cela.",
    story: [
      {h: "Trop grand"},
      {p: "Tout le monde veut un morceau de Seattle. Des groupes d'autres villes imitent la voix grave et la chemise. Cobain, lui, supporte mal de voir dans la foule les brutes qu'il fuyait au lycée.", pic: "seattle94"},
      {p: "Pour l'album In Utero, Nirvana choisit Steve Albini, qui déteste les grandes maisons de disques. Le résultat gratte et saigne. Il est numéro 1 quand même.", pic: "mustang"},
      {p: "Au MTV Unplugged, le groupe ne joue presque aucun tube. Il préfère des chansons des autres, dont un très vieux blues de Leadbelly. La dernière note est un souffle."},
      {h: "Avril"},
      {p: "Cobain souffre d'un mal de ventre que personne n'explique, de dépression et de l'héroïne. Il meurt chez lui, à Seattle, le 5 avril 1994. Il avait 27 ans et une petite fille. Des milliers de jeunes se rassemblent près de la tour de la ville avec des bougies."},
      {p: "Une semaine plus tard sort Live Through This, l'album de Hole. Courtney Love, sa femme, y crie sa colère. Le disque était prêt depuis longtemps.", pic: "courtney"},
      {h: "Ceux qui résistent"},
      {who: "Pearl Jam", role: "Contre la billetterie", pic: "jam", p: "Le groupe ne tourne plus de clips et donne peu d'interviews. En 1994, il attaque Ticketmaster, le vendeur de billets, qui prend trop de frais selon lui. Il va témoigner au Congrès. Il perd, et joue pendant des années dans des lieux impossibles pour s'en passer."},
      {p: "Les Stone Temple Pilots, de Californie, accusés d'être des copieurs, vendent des millions de disques.", pic: "weiland"},
      {note: "Si tu vas mal", p: "Cobain n'est pas mort parce qu'il était un génie. Il était malade et n'a pas été soigné à temps. Si tu as des idées noires, parles-en à quelqu'un. En France, le 3114 répond jour et nuit, gratuitement.", pic: "pont"}
    ],
    keep: ["Kurt Cobain meurt le 5 avril 1994, à 27 ans.", "Pearl Jam refuse les clips et attaque Ticketmaster."]
  },
  apres: {
    when: "1995-2009", place: "Seattle, le monde", title: "Le batteur prend le micro",
    here: "Seattle, octobre 1994. Seul dans un studio, un batteur en deuil enregistre toutes les parties de quinze chansons en six jours. Il ne veut pas de nom sur la cassette. Il a honte de sa voix.",
    story: [
      {h: "Foo Fighters"},
      {p: "Dave Grohl croyait avoir fini la musique. Pendant des mois, il ne pouvait même plus allumer la radio. Sa cassette, signée Foo Fighters pour que l'on croie à un groupe, sort en 1995. Vingt ans plus tard, il remplit des stades.", pic: "foo"},
      {h: "Les uns s'arrêtent"},
      {p: "Alice in Chains donne un dernier grand concert avec Layne Staley en 1996. Puis il disparaît chez lui. On le trouve mort le 19 avril 2002, deux semaines après son décès. Il était mort un 5 avril, comme Cobain.", pic: "cantrell"},
      {p: "Soundgarden se sépare en 1997, les Screaming Trees en 2000.", pic: "trees"},
      {who: "Mark Lanegan", role: "La voix de gravier", pic: "lanegan", p: "Chanteur des Screaming Trees, ami proche de Cobain et de Staley, il survit de justesse. Il devient l'une des grandes voix du blues moderne, chante avec Isobel Campbell et les Queens of the Stone Age. Il meurt en 2022, en Irlande, où il avait trouvé la paix."},
      {h: "Les autres copient"},
      {p: "En Australie, trois lycéens, Silverchair, gagnent un concours et deviennent célèbres à 15 ans.", pic: "silver"},
      {p: "Aux États-Unis, une deuxième vague, plus propre, occupe les radios : Creed, Bush, Nickelback. On l'appelle post-grunge. Les voix sont graves, les refrains énormes, la crasse a disparu.", pic: "creed"},
      {p: "Chris Cornell, avec trois musiciens de Rage Against the Machine, fonde Audioslave.", pic: "audioslave"},
      {note: "Ceux qui n'ont pas changé", p: "Mudhoney, le groupe qui avait lancé le son, n'a jamais eu de tube. Mark Arm a travaillé longtemps à l'entrepôt de Sub Pop. Il emballait des disques, parfois les siens, et partait en tournée pendant ses congés."}
    ],
    keep: ["Dave Grohl fonde Foo Fighters avec une cassette faite tout seul.", "Layne Staley meurt en 2002, et une deuxième vague plus lisse envahit les radios."]
  },
  aujourdhui: {
    when: "Depuis 2010", place: "Seattle, Aberdeen", title: "Ce qui reste quand il a plu",
    here: "Aberdeen, un matin de semaine. Au bout d'une rue tranquille, un petit pont. Dessous, dans la boue, des centaines de messages au feutre, dans toutes les langues. Une fille de 15 ans en ajoute un.",
    story: [
      {h: "Lieux de mémoire"},
      {p: "Kurt Cobain racontait avoir dormi sous ce pont. Ses proches en doutent. Les visiteurs s'en moquent. À l'entrée de la ville, un panneau dit Come As You Are : viens comme tu es.", pic: "pontdessous"},
      {p: "À Seattle, un musée en tôle ondulée de toutes les couleurs garde les guitares cassées, les affiches et les pulls troués.", pic: "mopop"},
      {h: "Une nuit à Detroit"},
      {who: "Chris Cornell", role: "1964-2017", pic: "cornell2", p: "Soundgarden s'était reformé en 2010. Le 18 mai 2017, après un concert à Detroit, Cornell met fin à ses jours. Il avait 52 ans. Ses amis se sont longtemps battus pour que l'on parle de la dépression, y compris chez les gens qui ont l'air d'aller bien."},
      {h: "Toujours là"},
      {p: "Pearl Jam n'a jamais arrêté. Le groupe change la liste des chansons chaque soir et laisse ses fans enregistrer.", pic: "pj"},
      {p: "Les Melvins jouent encore, et Buzz Osborne a les mêmes cheveux, en gris.", pic: "melvins"},
      {p: "Mudhoney aussi. L'employée qui avait inventé le faux dictionnaire, Megan Jasper, dirige maintenant Sub Pop.", pic: "mark"},
      {p: "Seattle est devenue la ville d'Amazon et de Microsoft. Un musicien sans argent ne peut plus y louer une cave. Les prochains gamins trempés sont sans doute ailleurs, dans une ville dont personne ne parle."},
      {note: "Un tee-shirt", p: "On vend le visage souriant de Nirvana dans tous les supermarchés du monde. Certains le portent sans connaître une chanson. Avant de te moquer, fais-leur écouter About a Girl. C'est ainsi que cela a commencé pour tout le monde.", pic: "carlile"}
    ],
    keep: ["Chris Cornell meurt en 2017, et Pearl Jam continue.", "Seattle garde ses guitares au musée, mais ses musiciens n'ont plus de caves."]
  }
};
