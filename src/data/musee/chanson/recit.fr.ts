/* Chanson française, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Aristide Bruant, Yvette Guilbert, Félix Mayol, Joséphine Baker, Charles Trenet, Édith Piaf, Juliette Gréco, Boris Vian, Georges Brassens, Barbara, Jacques Brel, Charles Aznavour, Françoise Hardy, Johnny Hallyday, Serge Gainsbourg, Anne Sylvestre, Alain Bashung, MC Solaar, Stromae, Aya Nakamura, Zaho de Sagazan. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  cafconc: {
    when: "1881-1914", place: "Paris, Montmartre", title: "Entrez, tas de mufles !",
    here: "Montmartre, 1885. Une petite rue mal éclairée. Tu pousses la porte d'un cabaret, et le patron, chapeau noir et écharpe rouge, t'accueille en t'insultant.",
    story: [
      {h: "Le cabaret des gros mots"},
      {who: "Aristide Bruant", role: "Il chante ceux qu'on ne regarde pas", pic: "bruant", p: "Le soir de l'ouverture du Mirliton, il n'y a que trois clients. Vexé, Bruant les traite de tous les noms. Ils adorent, et reviennent avec des amis. Entre deux insultes, il chante en argot les voleurs, les filles des rues, les ouvriers. Personne ne l'avait fait avec autant de vérité."},
      {p: "Un peu plus haut, au Lapin Agile, des peintres sans argent paient leur repas avec un tableau. Picasso y vient.", pic: "lapin"},
      {h: "Le café-concert"},
      {p: "Dans les cafés-concerts, on boit, on fume, on parle pendant que des artistes chantent. Il faut attraper le public en quelques secondes. Alors chacun se fabrique une silhouette.", pic: "moulin"},
      {p: "Yvette Guilbert porte de longs gants noirs et dit des horreurs avec un air sage. Le peintre Toulouse-Lautrec la dessine si souvent qu'elle finit par lui reprocher de l'enlaidir.", pic: "guilbert"},
      {p: "Félix Mayol a une houppe et un brin de muguet à la veste. Le muguet est faux : il ne supporte pas l'odeur. Avec l'argent de ses chansons, il aide sa ville, Toulon, à construire un stade de rugby. Le stade Mayol porte toujours son nom.", pic: "mayol"},
      {p: "Eugénie Buffet chante en robe de pauvresse, et fait la quête dans la rue pour de vrais malheureux. Sa Sérénade du pavé, écrite en 1895, sera encore chantée par Édith Piaf. Dans ces salles, on passe du rire aux larmes toutes les cinq minutes, et le garçon sert pendant les chansons.", pic: "buffet"},
      {note: "Vendre une chanson", p: "Il n'y a pas de radio, et peu de phonographes. Une chanson s'achète sur une feuille, à un coin de rue. Un chanteur l'apprend aux passants, qui reprennent le refrain en chœur."}
    ],
    keep: ["Dans les cabarets de Montmartre, la chanson raconte la rue avec les mots de la rue.", "Chaque chanteur se crée un personnage. Bientôt, on ne le verra plus : on l'entendra."]
  },
  radio: {
    when: "1915-1945", place: "Paris", title: "Une voix dans la cuisine",
    here: "Nous sommes en 1937. Dans la cuisine, un meuble en bois s'allume doucement. Une voix jeune en sort et chante qu'il y a de la joie partout. On n'avait jamais entendu ça.",
    story: [
      {h: "Les plumes et les larmes"},
      {p: "En 1925, une Américaine de 19 ans, Joséphine Baker, arrive à Paris. Elle danse, fait des grimaces et chante qu'elle a deux amours, son pays et Paris. Noire, elle ne peut pas entrer partout dans son pays natal. Pendant la guerre, elle passera des messages de la Résistance dans ses partitions.", pic: "baker"},
      {p: "À l'opposé des plumes, il y a la chanson réaliste. Fréhel et Damia chantent les ports, l'abandon et l'alcool, sans décor, sous un seul projecteur."},
      {h: "Le fou chantant"},
      {who: "Charles Trenet", role: "Le chapeau en arrière, 1937", pic: "trenet", p: "Il écrit vite, partout, et mélange le swing américain avec la poésie. Y a d'la joie, Boum, La Mer : ses chansons ont l'air de ne rien peser. Il ouvre la porte à tous ceux qui voudront écrire et chanter leurs propres mots."},
      {p: "Le micro change la façon de chanter. Plus besoin de crier. Tino Rossi murmure, et des femmes s'évanouissent. En 1946, son Petit Papa Noël devient l'un des disques les plus vendus de France.", pic: "rossi"},
      {p: "Dans une roulotte brûlée, Django Reinhardt a perdu l'usage de deux doigts. Il réinvente la guitare et accompagne des chanteurs.", pic: "django"},
      {h: "La môme"},
      {p: "À l'automne 1935, le patron d'un cabaret, Louis Leplée, entend une jeune femme chanter dans la rue. Elle mesure 1 mètre 47. Il l'appelle la môme Piaf, le petit moineau. Quand elle ouvre la bouche, la salle se tait.", pic: "piaf"},
      {note: "Chanter pendant l'Occupation", p: "Beaucoup continuent de se produire dans Paris occupé, pour vivre, et on le leur reprochera. Des paroles sont censurées. À la radio de Londres, on détourne des airs connus pour se moquer de l'occupant."}
    ],
    keep: ["La radio et le micro font entrer les chanteurs dans chaque maison.", "Trenet écrit ses chansons lui-même, Piaf les vit. Après la guerre, les deux idées vont se rejoindre."]
  },
  rivegauche: {
    when: "1946-1958", place: "Paris, Saint-Germain-des-Prés", title: "Des caves, des livres et du jazz",
    here: "Paris, 1947. Le pain est encore rationné. À Saint-Germain-des-Prés, on descend un escalier étroit, vers une cave pleine de fumée et de trompettes.",
    story: [
      {h: "Le quartier où l'on pense"},
      {p: "Juliette Gréco a 20 ans, les cheveux longs, un pull noir. Adolescente, elle a été arrêtée par la police allemande, et sa mère déportée. Des écrivains comme Sartre lui offrent des poèmes à chanter. Un soir de 1949, elle tombe amoureuse d'un jeune trompettiste, Miles Davis. Il lui explique qu'en Amérique, un couple noir et blanc serait en danger.", pic: "greco"},
      {p: "Jacques Prévert écrit Les Feuilles mortes. Yves Montand, un ancien docker, la chante. Les Américains en feront un classique du jazz, Autumn Leaves.", pic: "prevert"},
      {who: "Boris Vian", role: "Ingénieur, trompettiste, écrivain, tout à la fois", pic: "vian", p: "En 1954, il écrit Le Déserteur, une lettre au président où un homme refuse d'aller à la guerre. La radio interdit la chanson. Des anciens combattants viennent perturber ses concerts. Il meurt en 1959, à 39 ans, au cinéma, devant une adaptation de son livre qu'il n'aimait pas."},
      {h: "L'ours et sa guitare"},
      {p: "En 1952, un homme timide et moustachu transpire devant une salle, au cabaret de Patachou. Il voulait seulement donner ses chansons à d'autres. Elle le pousse sur scène. Georges Brassens chante un gorille, un juge et des mots interdits, sur des airs qui ont l'air très simples. Ils ne le sont pas du tout.", pic: "brassens"},
      {p: "Léo Ferré met les poètes Verlaine et Rimbaud en musique, avec une colère d'anarchiste. Il chantera Avec le temps bien plus tard, en 1970.", pic: "ferre"},
      {note: "Trois tabourets et un piano", p: "Les cabarets de la rive gauche sont minuscules. Pas de décor, pas d'orchestre. Il ne reste que le visage et les mots. Beaucoup de grands de la chanson ont appris leur métier devant quarante personnes."}
    ],
    keep: ["Après la guerre, la poésie et la chanson se marient dans de petites caves.", "Un auteur peut chanter lui-même, même sans belle voix. Une génération entière va s'y engouffrer."]
  },
  yeye: {
    when: "1959-1968", place: "Paris", title: "Les poètes et les copains",
    here: "Le 22 juin 1963, place de la Nation, à Paris. Une radio a invité ses auditeurs à un concert gratuit. On attendait du monde. Il en vient plus de 150 000. Des adolescents montent aux arbres.",
    story: [
      {h: "Salut les copains"},
      {p: "Depuis 1959, une émission passe du rock à l'heure du retour de l'école. Un garçon de 17 ans se roule par terre avec sa guitare : Johnny Hallyday. Les parents sont horrifiés. Il chantera pendant près de soixante ans, et des centaines de milliers de personnes suivront son cercueil en 2017.", pic: "johnny"},
      {p: "Françoise Hardy est l'inverse exact. En 1962, elle chante d'une voix douce une fille seule qui regarde les autres se tenir par la main. Elle a 18 ans et elle a écrit la chanson elle-même.", pic: "hardy"},
      {p: "En 1965, France Gall gagne l'Eurovision pour le Luxembourg avec un titre de Serge Gainsbourg, Poupée de cire, poupée de son. Une chanson de poupée qui se demande si elle comprend ce qu'elle chante.", pic: "gall"},
      {h: "Les géants en noir et blanc"},
      {who: "Jacques Brel", role: "Il finit chaque concert trempé", pic: "brel", p: "Fils d'un industriel belge, il aurait dû vendre du carton. Il vend l'amour, la mort et la lâcheté, avec les mains, les dents, la sueur. Pour Ne me quitte pas, certains pleurent dans la salle. En 1966, au sommet, il annonce qu'il arrête la scène. Il tient parole."},
      {p: "Charles Aznavour, fils de réfugiés arméniens, a entendu qu'il était trop petit et trop enroué. Il a répondu avec plus de mille chansons.", pic: "aznavour"},
      {h: "Göttingen"},
      {p: "En juillet 1964, Barbara, une chanteuse juive cachée pendant la guerre, accepte à contrecœur de chanter en Allemagne. Les étudiants de Göttingen traversent la ville pour lui trouver un piano. Émue, elle prolonge son séjour et écrit une chanson sur les enfants de là-bas, blonds ou bruns, qui sont les mêmes qu'ici. On l'étudie encore dans les écoles allemandes."},
      {note: "Yéyé, d'où ça vient ?", p: "De yeah, yeah, ce que crient les chanteurs de rock. Les journaux l'écrivent comme ça se prononce."}
    ],
    keep: ["Les adolescents ont enfin leurs idoles, et les auteurs leurs plus grandes chansons, en même temps.", "En mai 1968, les pavés volent. La chanson va dire tout haut ce qu'elle disait tout bas."]
  },
  annees70: {
    when: "1969-1980", place: "Paris, la Bretagne, les Marquises", title: "Les cheveux longs et les paillettes",
    here: "Nous sommes en février 1969. Un disque sort avec un avertissement : interdit aux moins de 21 ans. On y entend un homme, une femme, un orgue, et beaucoup de soupirs.",
    story: [
      {h: "Le scandale"},
      {who: "Serge Gainsbourg et Jane Birkin", role: "Je t'aime... moi non plus", pic: "gainsbourg", p: "La BBC interdit la chanson, le Vatican proteste, et elle est numéro un en Angleterre. En 1971, le même Gainsbourg sort Histoire de Melody Nelson, vingt-huit minutes de basse et de cordes. À l'époque, presque personne ne l'achète. Aujourd'hui, des musiciens du monde entier le copient."},
      {h: "Le samedi soir"},
      {p: "Le samedi, toute la France regarde la même émission de variétés. Claude François danse avec ses Claudettes, réglé comme une horloge. Il a coécrit Comme d'habitude, l'histoire d'un couple usé. En anglais, avec d'autres paroles, elle est devenue My Way.", pic: "cloclo"},
      {p: "Joe Dassin, né à New York, chante Les Champs-Élysées. L'original anglais parlait d'une route de Londres.", pic: "dassin"},
      {p: "Dalida, née au Caire, passe de la chanson triste au disco, dans une dizaine de langues.", pic: "dalida"},
      {h: "Ceux qui écrivent"},
      {p: "Anne Sylvestre dit les vies des femmes que personne ne chante, dans Une sorcière comme les autres. On ne la connaît souvent que pour ses chansons d'enfants. Elle en était un peu fâchée.", pic: "sylvestre"},
      {p: "Véronique Sanson pose sa voix tremblante sur un piano américain et change le son de la chanson. Michel Berger, qui l'aimait, lui répond en chansons pendant des années. Ils ne se sont jamais tout à fait arrêtés.", pic: "sanson"},
      {p: "Georges Moustaki, Maxime Le Forestier et Renaud chantent les cheveux longs, le Larzac et la banlieue. Le soir, autour d'un feu, une guitare et trois accords suffisent à faire une fête.", pic: "moustaki"},
      {note: "Le dernier disque de Brel", p: "En 1977, malade, il quitte les îles Marquises pour enregistrer un dernier album à Paris. On en commande un million d'exemplaires avant la sortie. Il meurt l'année suivante."}
    ],
    keep: ["Chanson à textes, variétés et provocation vivent côte à côte, et parfois dans le même disque.", "Les synthétiseurs arrivent, et une nouvelle banlieue prend le micro."]
  },
  variete: {
    when: "1981-1999", place: "Paris, Rennes, Marseille", title: "La bande FM et la banlieue",
    here: "Le 10 mai 1981, un nouveau président est élu. Quelques mois plus tard, les radios libres deviennent légales. D'un coup, la bande FM explose de musiques.",
    story: [
      {h: "Les stades et les secrets"},
      {p: "Jean-Jacques Goldman écrit pour lui, puis pour Céline Dion, Patricia Kaas et bien d'autres. Des critiques le détestent. En 1985, il achète une page de journal pour les afficher, et remercie son public d'être venu quand même.", pic: "goldman"},
      {p: "À Rennes, puis à Paris, Étienne Daho marie la chanson et la pop anglaise, avec un air de chuchoter.", pic: "daho"},
      {p: "Alain Souchon écrit Foule sentimentale en 1993, sur les choses qu'on achète pour remplir le vide. Tout le pays la fredonne, au supermarché.", pic: "souchon"},
      {who: "Alain Bashung", role: "Il chante des énigmes", pic: "bashung", p: "Il a raté pendant dix ans avant Gaby oh Gaby. Il découpe les phrases, garde les plus étranges, et ça marche. Avec Osez Joséphine puis Fantaisie militaire, il devient le modèle des autres chanteurs. En 2009, malade, il reçoit trois Victoires de la musique, debout, en costume. Il meurt deux semaines plus tard."},
      {h: "Le rap français parle bien"},
      {p: "En 1991, un jeune homme de Villeneuve-Saint-Georges sort Bouge de là. MC Solaar aime les jeux de mots, les poètes et le jazz. Les professeurs le citent en classe. IAM, à Marseille, et NTM, en Seine-Saint-Denis, racontent la suite avec moins de politesse.", pic: "solaar"},
      {p: "Au même moment, Patricia Kaas, fille d'un mineur de Lorraine, remplit des salles à Moscou et à Hanoï. Et Mylène Farmer, rousse et secrète, tourne des clips longs comme des films, avec des costumes d'époque et des scandales. La chanson se regarde désormais autant qu'elle s'écoute.", pic: "kaas"},
      {note: "Quarante pour cent", p: "Depuis 1996, les radios françaises doivent passer au moins quarante pour cent de chansons en français. Les stations de rock ont râlé. Les rappeurs, eux, ont eu leur chance."}
    ],
    keep: ["Les radios libres et les quotas donnent de la place à toutes les voix, rap compris.", "La question n'est plus de savoir si c'est de la chanson, mais si les mots touchent juste."]
  },
  aujourdhui: {
    when: "Depuis 2000", place: "Paris, Bruxelles, Saint-Nazaire", title: "Danser sur des chansons tristes",
    here: "Nous y sommes. Bruxelles, mai 2013. Un homme titube dans le froid, à un arrêt de tram. Des passants le filment. C'est Stromae, qui tourne le clip de Formidable en caméra cachée.",
    story: [
      {h: "Pleurer en dansant"},
      {who: "Stromae", role: "Il met des chagrins sur des rythmes de club", pic: "stromae", p: "Son vrai nom est Paul Van Haver. Son père, rwandais, a été tué pendant le génocide de 1994. Papaoutai demande où il est, sur un rythme qui remplit les pistes de danse. L'album Racine carrée se vend à des millions d'exemplaires, jusque chez des gens qui ne parlent pas français."},
      {p: "Christine and the Queens danse comme Michael Jackson et chante les corps qui n'entrent pas dans les cases. Londres et New York applaudissent.", pic: "christine"},
      {h: "La langue bouge"},
      {p: "Aya Nakamura, née à Bamako et élevée à Aulnay-sous-Bois, invente ses propres mots. Djadja, en 2018, fait d'elle l'artiste francophone la plus écoutée au monde. On lui reproche de mal parler français, comme on le reprochait à Bruant. Le 26 juillet 2024, elle chante Aznavour avec la Garde républicaine, à l'ouverture des Jeux de Paris.", pic: "aya"},
      {p: "Benjamin Biolay continue la grande chanson avec des violons et des insomnies.", pic: "biolay"},
      {p: "Clara Luciani fait danser avec La Grenade, qui prévient qu'une femme peut exploser.", pic: "luciani"},
      {h: "La relève"},
      {p: "En 2021, Barbara Pravi chante Voilà à l'Eurovision, seule en noir, et finit deuxième. On pense à Piaf. Elle, elle pense à elle-même.", pic: "pravi"},
      {p: "Zaho de Sagazan vient de Saint-Nazaire. Elle chante la hypersensibilité sur de la musique électronique froide. En février 2024, elle gagne quatre Victoires de la musique le même soir. Elle a 24 ans, et disait avoir longtemps pleuré pour un rien. Toute une génération s'y reconnaît.", pic: "zaho"},
      {note: "Et si c'était du rap ?", p: "Une grande partie des chansons que les Français connaissent par cœur aujourd'hui sont rappées. Les mots, le quartier, l'argot, l'insolence : Bruant n'aurait pas été perdu."}
    ],
    keep: ["La chanson française danse, rappe et change de mots, et c'est ce qu'elle a toujours fait.", "Du Mirliton aux Jeux olympiques, on lui reproche la même chose : parler comme les gens."]
  }
};
