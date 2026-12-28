/* Chanson française, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Aristide Bruant, Yvette Guilbert, Félix Mayol, Joséphine Baker, Charles Trenet, Édith Piaf, Juliette Gréco, Boris Vian, Georges Brassens, Barbara, Jacques Brel, Charles Aznavour, Françoise Hardy, Johnny Hallyday, Serge Gainsbourg, Anne Sylvestre, Alain Bashung, MC Solaar, Stromae, Aya Nakamura, Zaho de Sagazan. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  cafconc: {
    when: "1881-1914", place: "Paris, Montmartre", title: "Entrez, tas de mufles !",
    here: "Montmartre, 1885. Une petite rue mal éclairée. Tu pousses la porte d'un cabaret, et le patron, chapeau noir et écharpe rouge, t'accueille en t'insultant.", open: "lapin",
    story: [
      {h: "Le cabaret des gros mots"},
      {who: "Aristide Bruant", role: "Il chante ceux qu'on ne regarde pas", pic: "bruant", p: "Le soir de l'ouverture du Mirliton, il n'y a que trois clients. Vexé, Bruant les traite de tous les noms. Ils adorent, et reviennent avec des amis. Entre deux insultes, il chante en argot les voleurs, les filles des rues, les ouvriers. Personne ne l'avait fait avec autant de vérité. Il s'est installé dans les murs du Chat Noir, le premier cabaret de la butte, parti plus loin et plus grand."},
      {p: "Un peu plus haut, au Lapin Agile, des peintres sans argent paient leur repas avec un tableau. Picasso y vient. En 1910, des farceurs y attachent un pinceau à la queue d'un âne. Le tableau est exposé très sérieusement, et des critiques en parlent."},
      {h: "Le café-concert"},
      {p: "Dans les cafés-concerts, on boit, on fume, on parle pendant que des artistes chantent. Il faut attraper le public en quelques secondes. Alors chacun se fabrique une silhouette. Si la salle s'ennuie, elle siffle, et le numéro s'arrête là. Sur l'affiche, son nom compte moins que son chapeau.", pic: "moulin"},
      {p: "Yvette Guilbert porte de longs gants noirs et dit des horreurs avec un air sage. Le peintre Toulouse-Lautrec la dessine si souvent qu'elle finit par lui reprocher de l'enlaidir. Elle parle presque plus qu'elle ne chante, et chaque mot arrive jusqu'au dernier rang. Bien des chanteurs d'aujourd'hui font encore comme elle, sans le savoir.", pic: "guilbert"},
      {p: "Félix Mayol a une houppe et un brin de muguet à la veste. Le muguet est faux : il ne supporte pas l'odeur. Avec l'argent de ses chansons, il aide sa ville, Toulon, à construire un stade de rugby. Le stade Mayol porte toujours son nom. En 1902, Viens, poupoule ! est sur toutes les lèvres.", pic: "mayol"},
      {p: "Eugénie Buffet chante en robe de pauvresse, et fait la quête dans la rue pour de vrais malheureux. Sa Sérénade du pavé, écrite en 1895, sera encore chantée par Édith Piaf. Dans ces salles, on passe du rire aux larmes toutes les cinq minutes, et le garçon sert pendant les chansons.", pic: "buffet"},
      {p: "Certaines chansons servent aussi à ne pas oublier. Le Temps des cerises, écrite par Jean-Baptiste Clément, parle d'amour et d'été. Après la Commune de Paris, écrasée dans le sang en 1871, on la chante en pensant aux morts. Personne n'a changé un seul mot."},
      {note: "Vendre une chanson", p: "Il n'y a pas de radio, et peu de phonographes. Une chanson s'achète sur une feuille, à un coin de rue. Un chanteur l'apprend aux passants, qui reprennent le refrain en chœur. Pour savoir si elle plaît, inutile de compter les ventes : il suffit d'écouter les maçons sur les toits. S'ils la sifflent le lendemain matin, elle est lancée."}
    ],
    keep: ["Dans les cabarets de Montmartre, la chanson raconte la rue avec les mots de la rue.", "Chaque chanteur se crée un personnage. Bientôt, on ne le verra plus : on l'entendra."],
    next: "Pour entendre une chanson, il faut donc sortir de chez soi et pousser une porte. Un meuble en bois, avec un bouton et une petite lumière, va bientôt changer cela. Les chanteurs entreront dans la cuisine sans même essuyer leurs pieds."
  },
  radio: {
    when: "1915-1945", place: "Paris", title: "Une voix dans la cuisine",
    here: "Nous sommes en 1937. Dans la cuisine, un meuble en bois s'allume doucement. Une voix jeune en sort et chante qu'il y a de la joie partout. On n'avait jamais entendu ça.", open: "rossi",
    story: [
      {h: "Les plumes et les larmes"},
      {p: "En 1925, une Américaine de 19 ans, Joséphine Baker, arrive à Paris. Elle danse, fait des grimaces et chante qu'elle a deux amours, son pays et Paris. Noire, elle ne peut pas entrer partout dans son pays natal. Pendant la guerre, elle passera des messages de la Résistance dans ses partitions. En 2021, elle entre au Panthéon, avec les grands noms du pays.", pic: "baker"},
      {p: "À l'opposé des plumes, il y a la chanson réaliste. Fréhel et Damia chantent les ports, l'abandon et l'alcool, sans décor, sous un seul projecteur. Dans un film de 1937, Fréhel écoute un vieux disque d'elle, devant une photo de sa jeunesse, et pleure pour de vrai."},
      {h: "Le fou chantant"},
      {who: "Charles Trenet", role: "Le chapeau en arrière, 1937", pic: "trenet", p: "Il écrit vite, partout, et mélange le swing américain avec la poésie. Y a d'la joie, Boum, La Mer : ses chansons ont l'air de ne rien peser. Il ouvre la porte à tous ceux qui voudront écrire et chanter leurs propres mots. On raconte qu'il a trouvé La Mer dans un train, en regardant passer les étangs du Midi."},
      {p: "Le micro change la façon de chanter. Plus besoin de crier. Tino Rossi murmure, et des femmes s'évanouissent. En 1946, son Petit Papa Noël devient l'un des disques les plus vendus de France. Pour la première fois, on peut avoir l'impression qu'un chanteur s'adresse à une seule personne, et que cette personne, c'est soi. La chanson devient une confidence, dite à voix basse."},
      {p: "Dans une roulotte brûlée, Django Reinhardt a perdu l'usage de deux doigts. Il réinvente la guitare et accompagne des chanteurs. Avec le violoniste Stéphane Grappelli, il fonde un quintette sans batterie, et l'Europe a enfin son propre jazz.", pic: "django"},
      {h: "La môme"},
      {p: "À l'automne 1935, le patron d'un cabaret, Louis Leplée, entend une jeune femme chanter dans la rue. Elle mesure 1 mètre 47. Il l'appelle la môme Piaf, le petit moineau. Quand elle ouvre la bouche, la salle se tait. Quelques mois plus tard, Leplée est assassiné, et l'on soupçonne la jeune femme, à tort. Elle recommence à zéro. Pendant la guerre, elle devient la plus grande. En 1945, elle écrit La Vie en rose, et son entourage trouve d'abord que ce n'est pas très bon.", pic: "piaf"},
      {note: "Chanter pendant l'Occupation", p: "Beaucoup continuent de se produire dans Paris occupé, pour vivre, et on le leur reprochera. Des paroles sont censurées. À la radio de Londres, on détourne des airs connus pour se moquer de l'occupant. Après la Libération, chacun doit s'expliquer. Pour certains, il suffit d'une amende. Pour d'autres, la radio reste fermée longtemps."}
    ],
    keep: ["La radio et le micro font entrer les chanteurs dans chaque maison.", "Trenet écrit ses chansons lui-même, Piaf les vit. Après la guerre, les deux idées vont se rejoindre."],
    next: "La guerre est finie. On a faim, on a froid, mais on a surtout envie de parler jusqu'au matin. À Paris, dans un quartier d'étudiants et de libraires, la jeunesse descend sous terre, là où l'on peut faire du bruit."
  },
  rivegauche: {
    when: "1946-1958", place: "Paris, Saint-Germain-des-Prés", title: "Des caves, des livres et du jazz",
    here: "Paris, 1947. Le pain est encore rationné. À Saint-Germain-des-Prés, on descend un escalier étroit, vers une cave pleine de fumée et de trompettes.", open: "brassens",
    story: [
      {h: "Le quartier où l'on pense"},
      {p: "Juliette Gréco a 20 ans, les cheveux longs, un pull noir. Adolescente, elle a été arrêtée par la police allemande, et sa mère déportée. Des écrivains comme Sartre lui offrent des poèmes à chanter. Un soir de 1949, elle tombe amoureuse d'un jeune trompettiste, Miles Davis. Il lui explique qu'en Amérique, un couple noir et blanc serait en danger. Elle n'a presque rien enregistré, et tout le quartier parle déjà d'elle.", pic: "greco"},
      {p: "Jacques Prévert écrit Les Feuilles mortes. Yves Montand, un ancien docker, la chante. Les Américains en feront un classique du jazz, Autumn Leaves. Personne, au début, n'en veut : elle a été écrite pour un film qui ne marche pas.", pic: "prevert"},
      {p: "Né en Italie, élevé à Marseille, Montand a été encouragé par Piaf. En chemise brune, seul au milieu de la scène, il chante aussi avec les mains.", pic: "montand"},
      {who: "Boris Vian", role: "Ingénieur, trompettiste, écrivain, tout à la fois", pic: "vian", p: "En 1954, il écrit Le Déserteur, une lettre au président où un homme refuse d'aller à la guerre. La radio interdit la chanson. Des anciens combattants viennent perturber ses concerts. Il meurt en 1959, à 39 ans, au cinéma, devant une adaptation de son livre qu'il n'aimait pas."},
      {p: "C'est Mouloudji qui la chante d'abord, en mai 1954, le soir où l'on apprend que l'armée française est battue en Indochine. On ne pouvait pas choisir pire moment, ni meilleur."},
      {h: "L'ours et sa guitare"},
      {p: "En 1952, un homme timide et moustachu transpire devant une salle, au cabaret de Patachou. Il voulait seulement donner ses chansons à d'autres. Elle le pousse sur scène. Georges Brassens chante un gorille, un juge et des mots interdits, sur des airs qui ont l'air très simples. Ils ne le sont pas du tout. Il vit alors dans une impasse sans eau courante, avec des chats, chez Jeanne, une amie qui l'a caché pendant la guerre. Même célèbre, il y restera des années."},
      {p: "Léo Ferré met les poètes Verlaine et Rimbaud en musique, avec une colère d'anarchiste. Il chantera Avec le temps bien plus tard, en 1970. Dans les années 1960, il consacrera tout un disque à Aragon. Grâce à lui, des gens qui n'ouvrent jamais un livre connaissent des poèmes par cœur. Il ne demande la permission à personne, ni aux professeurs, ni aux patrons de cabaret, ni au bon goût.", pic: "ferre"},
      {note: "Trois tabourets et un piano", p: "Les cabarets de la rive gauche sont minuscules. Pas de décor, pas d'orchestre. Il ne reste que le visage et les mots. Beaucoup de grands de la chanson ont appris leur métier devant quarante personnes. Aux Trois Baudets, un petit théâtre de Pigalle, Jacques Canetti fait débuter Brassens, Brel et Vian."}
    ],
    keep: ["Après la guerre, la poésie et la chanson se marient dans de petites caves.", "Un auteur peut chanter lui-même, même sans belle voix. Une génération entière va s'y engouffrer."],
    next: "Les parents écoutent les poètes en silence. Les enfants, eux, ont reçu un petit transistor à Noël, et ils l'emportent dans leur chambre. Ce qu'ils y entendent, après l'école, n'a pas beaucoup de vers, mais énormément de guitares."
  },
  yeye: {
    when: "1959-1968", place: "Paris", title: "Les poètes et les copains",
    here: "Le 22 juin 1963, place de la Nation, à Paris. Une radio a invité ses auditeurs à un concert gratuit. On attendait du monde. Il en vient plus de 150 000. Des adolescents montent aux arbres.", open: "gall",
    story: [
      {h: "Salut les copains"},
      {p: "Depuis 1959, une émission passe du rock à l'heure du retour de l'école. Un garçon de 17 ans se roule par terre avec sa guitare : Johnny Hallyday. Les parents sont horrifiés. Il chantera pendant près de soixante ans, et des centaines de milliers de personnes suivront son cercueil en 2017.", pic: "johnny"},
      {p: "Jacques Dutronc, costume chic et sourire en coin, se moque de tout ce petit monde. En 1966, il oppose des millions de Chinois à son petit nombril.", pic: "dutronc"},
      {p: "Françoise Hardy est l'inverse exact. En 1962, elle chante d'une voix douce une fille seule qui regarde les autres se tenir par la main. Elle a 18 ans et elle a écrit la chanson elle-même. En 1966, à Paris, Bob Dylan demande à la voir avant de reprendre son concert. Elle, si timide, n'en revient pas.", pic: "hardy"},
      {p: "En 1965, France Gall gagne l'Eurovision pour le Luxembourg avec un titre de Serge Gainsbourg, Poupée de cire, poupée de son. Une chanson de poupée qui se demande si elle comprend ce qu'elle chante."},
      {h: "Les géants en noir et blanc"},
      {who: "Jacques Brel", role: "Il finit chaque concert trempé", pic: "brel", p: "Fils d'un industriel belge, il aurait dû vendre du carton. Il vend l'amour, la mort et la lâcheté, avec les mains, les dents, la sueur. Pour Ne me quitte pas, certains pleurent dans la salle. En 1966, au sommet, il annonce qu'il arrête la scène. Il tient parole."},
      {p: "Charles Aznavour, fils de réfugiés arméniens, a entendu qu'il était trop petit et trop enroué. Il a répondu avec plus de mille chansons. La Bohème, en 1965, raconte un peintre sans le sou à Montmartre. Il la chante en laissant tomber un mouchoir blanc.", pic: "aznavour"},
      {p: "Claude Nougaro, de Toulouse, emprunte des airs au jazz et au Brésil. Il y pose des mots qui rebondissent comme des balles, et prouve que le français peut très bien swinguer."},
      {h: "Göttingen"},
      {p: "En juillet 1964, Barbara, une chanteuse juive cachée pendant la guerre, accepte à contrecœur de chanter en Allemagne. Les étudiants de Göttingen traversent la ville pour lui trouver un piano. Émue, elle prolonge son séjour et écrit une chanson sur les enfants de là-bas, blonds ou bruns, qui sont les mêmes qu'ici. On l'étudie encore dans les écoles allemandes. Un chancelier allemand dira que ces quelques vers ont fait plus pour les deux pays que bien des discours."},
      {note: "Yéyé, d'où ça vient ?", p: "De yeah, yeah, ce que crient les chanteurs de rock. Les journaux l'écrivent comme ça se prononce. Les parents, eux, soupirent, baissent le poste, et finissent par connaître les paroles aussi bien que leurs enfants, sinon mieux."}
    ],
    keep: ["Les adolescents ont enfin leurs idoles, et les auteurs leurs plus grandes chansons, en même temps.", "En mai 1968, les pavés volent. La chanson va dire tout haut ce qu'elle disait tout bas."],
    next: "Les copains ont vingt ans, et les parents ne décident plus grand-chose. Au printemps 1968, on écrit sur les murs. Quelques mois après, un homme mal rasé et une jeune Anglaise entrent en studio et ferment la porte."
  },
  annees70: {
    when: "1969-1980", place: "Paris, la Bretagne, les Marquises", title: "Les cheveux longs et les paillettes",
    here: "Nous sommes en février 1969. Un disque sort avec un avertissement : interdit aux moins de 21 ans. On y entend un homme, une femme, un orgue, et beaucoup de soupirs.", open: "gainsbourg",
    story: [
      {h: "Le scandale"},
      {who: "Serge Gainsbourg et Jane Birkin", role: "Je t'aime... moi non plus", p: "La BBC interdit la chanson, le Vatican proteste, et elle est numéro un en Angleterre. En 1971, le même Gainsbourg sort Histoire de Melody Nelson, vingt-huit minutes de basse et de cordes. À l'époque, presque personne ne l'achète. Aujourd'hui, des musiciens du monde entier le copient. Le disque suivant raconte une histoire, du début à la fin."},
      {h: "Le samedi soir"},
      {p: "Le samedi, toute la France regarde la même émission de variétés. Claude François danse avec ses Claudettes, réglé comme une horloge. Il a coécrit Comme d'habitude, l'histoire d'un couple usé. En anglais, avec d'autres paroles, elle est devenue My Way. Il meurt en 1978, et des milliers de gens pleurent devant son immeuble.", pic: "cloclo"},
      {p: "Joe Dassin, né à New York, chante Les Champs-Élysées. L'original anglais parlait d'une route de Londres. Il ne reste de la route que le refrain, et la plus belle avenue du monde y gagne un hymne.", pic: "dassin"},
      {p: "Dalida, née au Caire, passe de la chanson triste au disco, dans une dizaine de langues. Gigi l'amoroso dure plus de sept minutes, et personne ne trouve cela trop long.", pic: "dalida"},
      {h: "Ceux qui écrivent"},
      {p: "Anne Sylvestre dit les vies des femmes que personne ne chante, dans Une sorcière comme les autres. On ne la connaît souvent que pour ses chansons d'enfants. Elle en était un peu fâchée. Elle finit par remplir des salles avec les deux.", pic: "sylvestre"},
      {p: "En 1970, Barbara chante L'Aigle noir. Un oiseau immense descend du ciel, près d'un lac. Elle dit que c'est un rêve, et n'en explique pas davantage. Des enfants l'apprennent à l'école, et des adultes y entendent un secret."},
      {p: "Véronique Sanson pose sa voix tremblante sur un piano américain et change le son de la chanson. Michel Berger, qui l'aimait, lui répond en chansons pendant des années. Ils ne se sont jamais tout à fait arrêtés.", pic: "sanson"},
      {p: "Georges Moustaki, Maxime Le Forestier et Renaud chantent les cheveux longs, le Larzac et la banlieue. Le soir, autour d'un feu, une guitare et trois accords suffisent à faire une fête. Renaud, 22 ans, sort en 1975 un premier disque où il insulte à peu près toute la France, mois par mois. Il est interdit d'antenne, donc on se le prête.", pic: "moustaki"},
      {note: "Le dernier disque de Brel", p: "En 1977, malade, il quitte les îles Marquises pour enregistrer un dernier album à Paris. On en commande un million d'exemplaires avant la sortie. Il meurt l'année suivante. Sur la pochette, il n'y a qu'un ciel bleu et quatre lettres. Les disques voyagent dans des caisses fermées à clé, pour que tout le monde les découvre le même jour."}
    ],
    keep: ["Chanson à textes, variétés et provocation vivent côte à côte, et parfois dans le même disque.", "Les synthétiseurs arrivent, et une nouvelle banlieue prend le micro."],
    next: "On a tout vu : les plumes, les larmes, les barricades. La politique change, la radio va changer aussi. Dans des greniers, des garages et des chambres d'étudiants, des passionnés installent des antennes et attendent que l'on dise oui."
  },
  variete: {
    when: "1981-1999", place: "Paris, Rennes, Marseille", title: "La bande FM et la banlieue",
    here: "Le 10 mai 1981, un nouveau président est élu. Quelques mois plus tard, les radios libres deviennent légales. D'un coup, la bande FM explose de musiques.", open: "bashung",
    story: [
      {h: "Les stades et les secrets"},
      {p: "Jean-Jacques Goldman écrit pour lui, puis pour Céline Dion, Patricia Kaas et bien d'autres. Des critiques le détestent. En 1985, il achète une page de journal pour les afficher, et remercie son public d'être venu quand même. Comme toi, en 1982, raconte une petite fille de Varsovie pendant la guerre, sans jamais dire ce qui lui arrive.", pic: "goldman"},
      {p: "En 1985, Renaud chante Mistral gagnant, des bonbons, un banc et le temps qui passe. Il la jugeait trop intime pour la publier. Trente ans plus tard, un sondage en fait la chanson préférée des Français."},
      {p: "À Rennes, puis à Paris, Étienne Daho marie la chanson et la pop anglaise, avec un air de chuchoter.", pic: "daho"},
      {p: "Les Rita Mitsouko sortent Marcia Baïla en 1984. C'est joyeux, bariolé, impossible à ne pas danser. La chanson parle pourtant d'une amie danseuse emportée par un cancer."},
      {p: "Alain Souchon écrit Foule sentimentale en 1993, sur les choses qu'on achète pour remplir le vide. Tout le pays la fredonne, au supermarché. Il ne donne de leçon à personne. Il s'inclut dans la foule, et c'est pour cela qu'on l'écoute.", pic: "souchon"},
      {who: "Alain Bashung", role: "Il chante des énigmes", p: "Il a raté pendant dix ans avant Gaby oh Gaby. Il découpe les phrases, garde les plus étranges, et ça marche. Avec Osez Joséphine puis Fantaisie militaire, il devient le modèle des autres chanteurs. En 2009, malade, il reçoit trois Victoires de la musique, debout, en costume. Il meurt deux semaines plus tard. Dans La nuit je mens, on ne comprend pas tout. On a pourtant l'impression que quelqu'un vient de nous avouer quelque chose."},
      {h: "Le rap français parle bien"},
      {p: "En 1991, un jeune homme de Villeneuve-Saint-Georges sort Bouge de là. MC Solaar aime les jeux de mots, les poètes et le jazz. Les professeurs le citent en classe. IAM, à Marseille, et NTM, en Seine-Saint-Denis, racontent la suite avec moins de politesse. En 1997, L'École du micro d'argent, d'IAM, entre dans presque toutes les chambres d'adolescents.", pic: "solaar"},
      {p: "Au même moment, Patricia Kaas, fille d'un mineur de Lorraine, remplit des salles à Moscou et à Hanoï. Et Mylène Farmer, rousse et secrète, tourne des clips longs comme des films, avec des costumes d'époque et des scandales. La chanson se regarde désormais autant qu'elle s'écoute. On ne sait rien de sa vie, et c'est aussi pour cela qu'on la suit.", pic: "kaas"},
      {note: "Quarante pour cent", p: "Depuis 1996, les radios françaises doivent passer au moins quarante pour cent de chansons en français. Les stations de rock ont râlé. Les rappeurs, eux, ont eu leur chance. Du jour au lendemain, les stations cherchent de la musique en français, et beaucoup en trouvent en banlieue."}
    ],
    keep: ["Les radios libres et les quotas donnent de la place à toutes les voix, rap compris.", "La question n'est plus de savoir si c'est de la chanson, mais si les mots touchent juste."],
    next: "Le siècle s'achève, et Internet arrive. On télécharge, on copie, et l'on ne sait plus très bien ce qu'est un tube. Des chanteurs reviennent alors à l'essentiel, comme Bruant : une silhouette, un accent, et une chose précise à dire."
  },
  aujourdhui: {
    when: "Depuis 2000", place: "Paris, Bruxelles, Saint-Nazaire", title: "Danser sur des chansons tristes",
    here: "Nous y sommes. Bruxelles, mai 2013. Un homme titube dans le froid, à un arrêt de tram. Des passants le filment. C'est Stromae, qui tourne le clip de Formidable en caméra cachée.", open: "christine",
    story: [
      {h: "Pleurer en dansant"},
      {who: "Stromae", role: "Il met des chagrins sur des rythmes de club", pic: "stromae", p: "Son vrai nom est Paul Van Haver. Son père, rwandais, a été tué pendant le génocide de 1994. Papaoutai demande où il est, sur un rythme qui remplit les pistes de danse. L'album Racine carrée se vend à des millions d'exemplaires, jusque chez des gens qui ne parlent pas français. Sa voix tremble comme celle de Brel, belge comme lui."},
      {p: "Christine and the Queens danse comme Michael Jackson et chante les corps qui n'entrent pas dans les cases. Londres et New York applaudissent. En 2014, Christine chante moitié en français, moitié en anglais, et personne ne lui demande de choisir. Elle danse, et tout devient clair."},
      {p: "Au début du siècle, Bénabar, Vincent Delerm et Camille avaient raconté des dîners, des cinémas et des bruits de bouche. On avait parlé de nouvelle scène, comme on le fait tous les vingt ans."},
      {h: "La langue bouge"},
      {p: "Aya Nakamura, née à Bamako et élevée à Aulnay-sous-Bois, invente ses propres mots. Djadja, en 2018, fait d'elle l'artiste francophone la plus écoutée au monde. On lui reproche de mal parler français, comme on le reprochait à Bruant. Le 26 juillet 2024, elle chante Aznavour avec la Garde républicaine, à l'ouverture des Jeux de Paris. Le même soir, sous la pluie, Céline Dion chante L'Hymne à l'amour, de Piaf, sur la tour Eiffel.", pic: "aya"},
      {p: "Benjamin Biolay continue la grande chanson avec des violons et des insomnies.", pic: "biolay"},
      {p: "Clara Luciani fait danser avec La Grenade, qui prévient qu'une femme peut exploser.", pic: "luciani"},
      {p: "Angèle, de Bruxelles, répond aux hommes trop insistants avec Balance ton quoi, une chanson toute douce qui ne plaisante pas. Orelsan, de Caen, remplit des stades avec l'ennui d'une ville de province et les repas de famille."},
      {h: "La relève"},
      {p: "En 2021, Barbara Pravi chante Voilà à l'Eurovision, seule en noir, et finit deuxième. On pense à Piaf. Elle, elle pense à elle-même. Des écoliers de plusieurs pays l'apprennent pour travailler leur accent.", pic: "pravi"},
      {p: "Zaho de Sagazan vient de Saint-Nazaire. Elle chante la hypersensibilité sur de la musique électronique froide. En février 2024, elle gagne quatre Victoires de la musique le même soir. Elle a 24 ans, et disait avoir longtemps pleuré pour un rien. Toute une génération s'y reconnaît. Elle travaillait auparavant dans une maison de retraite. Quelques mois plus tard, elle chante à l'ouverture du Festival de Cannes, pieds nus.", pic: "zaho"},
      {note: "Et si c'était du rap ?", p: "Une grande partie des chansons que les Français connaissent par cœur aujourd'hui sont rappées. Les mots, le quartier, l'argot, l'insolence : Bruant n'aurait pas été perdu. Il aurait sans doute commencé par insulter le premier rang."}
    ],
    keep: ["La chanson française danse, rappe et change de mots, et c'est ce qu'elle a toujours fait.", "Du Mirliton aux Jeux olympiques, on lui reproche la même chose : parler comme les gens."]
  }
};
