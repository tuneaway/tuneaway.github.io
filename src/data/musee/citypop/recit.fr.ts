/* City Pop, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : City pop, Happy End, Haruomi Hosono, Tatsuro Yamashita, Mariya Takeuchi, Plastic Love, Yellow Magic Orchestra, Ryuichi Sakamoto, Walkman, Taeko Onuki, Bulle spéculative japonaise, Vaporwave, Future funk, Miki Matsubara, Masayoshi Takanaka, Casiopea. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  rock: {
    when: "1964-1972", place: "Tokyo", title: "Peut-on faire du rock en japonais ?",
    here: "Tokyo, octobre 1964. Les Jeux olympiques commencent. Un train ultra-rapide file vers Osaka depuis dix jours. Dix-neuf ans plus tôt, la ville était en cendres.",
    story: [
      {h: "Un pays pressé"},
      {p: "Le Japon veut montrer au monde qu'il est debout. On construit des autoroutes au-dessus des canaux. On achète une télévision, un réfrigérateur, bientôt une voiture.", pic: "jeux"},
      {p: "En 1965, un groupe américain, les Ventures, débarque avec des guitares électriques. Des centaines de milliers de garçons en veulent une. On appelle ça la fièvre de l'eleki. Des écoles l'interdisent, sûres que la guitare rend délinquant.", pic: "ventures"},
      {h: "La grande dispute"},
      {p: "Vers 1970, une question divise les musiciens. Pour certains, le rock se chante en anglais, un point c'est tout : le japonais, avec ses syllabes toutes égales, ne tombe pas sur le rythme. En face, quatre jeunes gens pensent le contraire."},
      {who: "Haruomi Hosono", role: "Le bassiste au centre de tout", pic: "hosono", p: "Petit-fils du seul passager japonais du Titanic, il fonde Happy End avec Eiichi Ohtaki, Shigeru Suzuki et Takashi Matsumoto. Ils étirent les mots, coupent les syllabes en deux, et ça roule. Leur album Kazemachi Roman, en 1971, dessine une ville qui a disparu avec les travaux des Jeux. Ce Tokyo rêvé, c'est déjà la moitié de la city pop."},
      {p: "La ville d'avant, serrée et bruyante, disparaît sous les grues.", pic: "kabukicho"},
      {h: "Los Angeles"},
      {p: "En 1972, Happy End part enregistrer en Californie, avec un héros américain, Van Dyke Parks. L'accueil est froid, la langue difficile. Le groupe se sépare. Mais ils ont entendu comment sonne un studio sous le soleil. Ils ne l'oublieront pas."},
      {note: "Des mots courts", p: "En japonais, presque chaque son est une consonne et une voyelle. Un mot anglais d'une syllabe en demande trois ou quatre. Écrire une chanson rock, c'est donc faire entrer une valise dans une poche."}
    ],
    keep: ["Happy End prouve que le rock parle très bien japonais.", "Ses anciens membres vont jouer partout, avec tout le monde, et rêver de Californie."]
  },
  groove: {
    when: "1973-1978", place: "Tokyo", title: "Le garçon qui dormait dans les disques",
    here: "Un appartement de Tokyo, 1974. Un jeune homme aux cheveux longs réécoute la même harmonie des Beach Boys pour la centième fois. Il chante toutes les voix, l'une après l'autre.",
    story: [
      {h: "Sugar Babe"},
      {who: "Tatsuro Yamashita", role: "Il fait tout, plusieurs fois", pic: "yamashita", p: "Il quitte l'université et monte Sugar Babe avec la chanteuse Taeko Onuki. Un seul album, Songs, en 1975. Personne ou presque ne l'achète. Il part à New York enregistrer avec les musiciens de studio qu'il admire. Il apprend comment on pose une guitare rythmique et où l'on met un silence. Il revient avec le son."},
      {p: "Dans les cafés de musique, on commande un seul café pour écouter des disques importés trop chers, pendant des heures.", pic: "kissa"},
      {h: "Des gens qu'on ne voit pas"},
      {p: "Autour de lui, un petit groupe de musiciens change la pop du pays sans que le public sache leur nom. Hosono et ses amis accompagnent Yumi Matsutoya, une étudiante des Beaux-Arts qui remplace les larmes par des images : un avion dans le ciel, un café face à l'hippodrome."},
      {p: "On appelle cela d'abord new music. Ça ne parle ni de politique ni du village d'où l'on vient. Ça parle de conduire, d'attendre un coup de fil, de regarder la ville la nuit."},
      {p: "Junko Yagami compose et chante elle-même, au piano, et fait un succès en 1978 avec une bossa au soleil.", pic: "junko"},
      {p: "Le guitariste Masayoshi Takanaka fait des disques entiers qui sentent la crème solaire.", pic: "takanaka"},
      {h: "Le bruit de la mer"},
      {p: "Beaucoup de ces chansons rêvent de plage. Leurs auteurs vivent dans des appartements de trente mètres carrés, sans balcon. C'est peut-être pour ça qu'elles sont si précises."},
      {note: "D'où vient le nom ?", p: "City music, puis city pop : ce sont les journaux et les maisons de disques qui l'ont écrit sur les affiches, pour vendre des disques aux gens des villes. À l'époque, personne ne disait : je joue de la city pop."}
    ],
    keep: ["Des musiciens de studio exigeants mélangent soul, funk et Californie avec des mots japonais.", "Il manque un endroit pour écouter cette musique. En 1979, il va tenir dans la main."]
  },
  walkman: {
    when: "1979-1981", place: "Tokyo", title: "La ville dans les oreilles",
    here: "Tokyo, 1er juillet 1979. Dans le parc Yoyogi, des jeunes gens font du patin et du vélo avec un casque sur la tête. Ils sont payés par Sony. Dans leur poche, il y a un petit appareil bleu et argent.",
    story: [
      {h: "Un appareil dont personne ne voulait"},
      {p: "Un des patrons de Sony voulait écouter de l'opéra dans l'avion. Ses vendeurs ne croient pas à un magnétophone qui n'enregistre pas. Le premier modèle a deux prises de casque et un bouton orange pour se parler, car on trouvait impoli d'écouter seul. Trente mille exemplaires partent en deux mois. Marcher en ville devient un film dont tu choisis la musique.", pic: "walkman"},
      {h: "Une plage au plafond"},
      {p: "En 1980, Tatsuro Yamashita tourne une publicité pour des cassettes. Il est dans la mer, en chemise, et pointe le doigt vers toi. La chanson s'appelle Ride on Time. C'est son premier vrai succès, à 27 ans."},
      {who: "Mariya Takeuchi", role: "L'étudiante en anglais", pic: "mariya", p: "Elle a passé une année de lycée dans l'Illinois. Elle devient vedette presque par hasard, fait toutes les émissions, s'épuise et arrête. Elle a rencontré Yamashita. Ils se marient en 1982. Il produira tous ses disques. Retiens son nom."},
      {p: "Miki Matsubara, 19 ans, sort Mayonaka no Door en novembre 1979 : une porte, minuit, quelqu'un qui part. Retiens cela aussi."},
      {h: "Les robots en rouge"},
      {p: "Hosono, lui, a changé d'avis. Avec Ryuichi Sakamoto et Yukihiro Takahashi, il fonde Yellow Magic Orchestra. Synthétiseurs, costumes rouges, humour froid. Ils moquent l'image des Japonais inventée par l'Occident. Leurs disques se vendent par millions, et des enfants se coupent les pattes en pointe comme eux.", pic: "ymo"},
      {p: "Leur arme secrète est une boîte grise, le Roland MC-8, où l'on tape les notes en chiffres, une par une.", pic: "mc8"},
      {note: "Une pochette, un climat", p: "Piscines, palmiers, ombres bien nettes : les illustrateurs Hiroshi Nagai et Eizin Suzuki ont peint un été sans fin. Le premier l'avait vu en Amérique, et ne l'a plus jamais quitté."}
    ],
    keep: ["Le Walkman donne une bande-son à la ville, et la city pop est faite pour cela.", "Le pays devient très riche, très vite. Trop."]
  },
  bulle: {
    when: "1982-1988", place: "Tokyo, Yokohama", title: "L'argent tombait du ciel",
    here: "Tokyo, 1987, 2 heures du matin. Des gens bien habillés agitent des billets pour attraper un taxi. Le restaurant est payé par l'entreprise. Dans la voiture, l'autoradio est neuf.",
    story: [
      {h: "La bulle"},
      {p: "Les prix des terrains montent sans arrêt, alors on emprunte pour en acheter d'autres, et ils montent encore. On dit que le jardin du palais impérial vaut plus que toute la Californie. C'est absurde, et tout le monde y croit. Un tableau de Van Gogh part pour une compagnie d'assurances de Tokyo.", pic: "bourse"},
      {h: "Des disques de luxe"},
      {p: "Les maisons de disques ne comptent plus. On fait venir des cuivres de New York, on loue le meilleur studio pendant des mois. For You, de Tatsuro Yamashita, en 1982, commence par une guitare si nette qu'on dirait du verre taillé.", pic: "studio"},
      {p: "La cassette dans la voiture remplace la radio. On roule la nuit sur les autoroutes suspendues ou vers le port de Yokohama, sans aller nulle part.", pic: "route"},
      {p: "Toshiki Kadomatsu, surfeur et perfectionniste, produit la chanteuse Anri, et Timely!! devient le disque de l'été 1983.", pic: "kadomatsu"},
      {who: "Plastic Love", role: "Une chanson qui passe inaperçue", pic: "soir", p: "En 1984, Mariya Takeuchi revient avec un album écrit seule, Variety. Au milieu, un titre en anglais et en japonais : une femme blessée joue avec l'amour comme avec du plastique. L'album est numéro un. Le single, sorti l'année suivante, se vend à environ dix mille exemplaires. On l'oublie."},
      {p: "Casiopea joue une fusion aussi lisse qu'un capot de voiture. Leurs mélodies nourriront la musique des jeux vidéo.", pic: "casiopea"},
      {h: "Le disque brillant"},
      {p: "En octobre 1982, le premier lecteur de disques compacts du monde est vendu au Japon. Les vinyles commencent à partir chez les brocanteurs.", pic: "cd"},
      {note: "Un air frais, partout", p: "On vendait des chansons pour des voitures, des boissons, des compagnies aériennes. Beaucoup de grands titres de city pop ont été écrits pour une publicité de quinze secondes."}
    ],
    keep: ["La city pop est le son du Japon le plus riche de l'histoire, avec une pointe de solitude.", "Le 29 décembre 1989, la Bourse de Tokyo atteint son sommet. Le lendemain ouvré, elle commence à tomber."]
  },
  oubli: {
    when: "1989-2009", place: "Tokyo, les rayons d'occasion", title: "Cent yens le disque",
    here: "Un magasin d'occasion en banlieue de Tokyo, 1998. Tout au fond, sous les escaliers, des cartons de vinyles avec des piscines sur la pochette. Cent yens pièce, moins d'un euro. Personne ne se baisse.",
    story: [
      {h: "L'éclatement"},
      {p: "La Bourse perd plus de la moitié de sa valeur en moins de deux ans. Des entreprises qu'on croyait éternelles licencient. Les Japonais parleront de décennies perdues. Les chansons sur les cocktails et les décapotables ont soudain l'air ridicules.", pic: "attente"},
      {p: "Le pays vend ses affaires. Des chaînes de magasins d'occasion poussent partout, pleines de disques du temps de la bulle.", pic: "brocante"},
      {h: "La relève"},
      {p: "La jeunesse écoute du rock, du hip-hop et de l'eurobeat. À Shibuya, les disquaires géants vendent le monde entier. On range la city pop avec les parents.", pic: "tower"},
      {who: "Ryuichi Sakamoto", role: "Le plus célèbre de la bande", pic: "sakamoto", p: "Il joue dans Furyo avec David Bowie et compose la musique, puis gagne un Oscar en 1988 pour Le Dernier Empereur. Il s'engagera contre le nucléaire, enregistrera la pluie sur un seau et un piano noyé par le tsunami. Il est mort en mars 2023."},
      {p: "Yukihiro Takahashi, le batteur élégant, était parti deux mois avant lui.", pic: "takahashi"},
      {h: "Ceux qui se baissent"},
      {p: "Quelques-uns fouillent quand même. À Tokyo, des DJ jouent ces vieux disques dans de petits bars, pour rire, puis pour de bon. Des Coréens, des Américains, des Français repartent avec des valises. Des rappeurs découpent des boucles sans dire d'où elles viennent."},
      {p: "Tatsuro Yamashita, lui, n'a jamais arrêté. Son Christmas Eve, sorti en 1983, est utilisé pour une publicité de trains, et revient dans les classements chaque hiver depuis plus de trente ans. Il refuse toujours de mettre ses disques en écoute en ligne."},
      {note: "Le bon état japonais", p: "Au Japon, un disque d'occasion est souvent comme neuf, avec sa bande de papier d'origine, l'obi. Les collectionneurs du monde entier en rêvent."}
    ],
    keep: ["La crise a fait de cette musique un souvenir gênant, presque sans valeur.", "Mais les disques attendaient, bien rangés, que quelqu'un d'ailleurs les trouve."]
  },
  aujourdhui: {
    when: "Depuis 2010", place: "Internet, puis partout", title: "Recommandé pour toi",
    here: "Nous y sommes. Juillet 2017, 3 heures du matin, n'importe où. Une vidéo se termine. La suivante démarre toute seule. Une photo en noir et blanc d'une jeune femme qui sourit. Tu ne sais pas pourquoi, mais tu connais déjà cette chanson.",
    story: [
      {h: "D'abord, une blague"},
      {p: "Vers 2010, des musiciens sur Internet ralentissent de vieilles musiques de supermarché et y collent des bustes grecs et des mots japonais. Ça s'appelle la vaporwave. On ne sait pas si c'est moqueur ou triste. D'autres font l'inverse : ils accélèrent de la city pop et ajoutent une grosse caisse. C'est le future funk. Le Coréen Night Tempo en fait danser jusqu'aux auteurs d'origine.", pic: "buste"},
      {h: "L'algorithme"},
      {who: "Mariya Takeuchi, encore", role: "Trente-trois ans plus tard", pic: "queen", p: "En 2017, un inconnu met en ligne Plastic Love. YouTube la propose à des gens qui n'ont rien demandé, encore et encore. Des dizaines de millions de vues, des commentaires en toutes les langues : je suis nostalgique d'un endroit où je n'ai jamais vécu. En 2019, on tourne enfin un vrai clip. La photo célèbre n'était même pas celle du disque."},
      {p: "Fin 2020, c'est au tour de Mayonaka no Door. Sur TikTok, des enfants filment leur mère japonaise qui reconnaît les premières notes et se met à chanter. Miki Matsubara, morte en 2004, à 44 ans, devient numéro un dans une dizaine de pays."},
      {h: "Jusqu'aux grandes salles"},
      {p: "Tyler, the Creator reprend un morceau de Yamashita. The Weeknd en emprunte un à Tomoko Aran.", pic: "tyler"},
      {p: "À plus de 70 ans, Masayoshi Takanaka remplit des théâtres en Amérique, devant un public de 20 ans.", pic: "takanaka2"},
      {p: "Les disques à cent yens en valent maintenant des dizaines de milliers. Des boutiques de Tokyo leur consacrent des rayons entiers, avec des étiquettes en anglais.", pic: "magasin"},
      {p: "Pourquoi maintenant ? Peut-être parce qu'on aime le futur quand il est passé. Ces chansons promettaient que demain serait brillant.", pic: "carrefour"},
      {note: "Nostalgie sans souvenir", p: "On peut regretter une époque qu'on n'a pas connue. Les Anglais ont même un mot récent pour cela, anemoia. La city pop en est l'exemple parfait."}
    ],
    keep: ["Un algorithme a offert à ces chansons le succès mondial que la bulle n'avait pas pu acheter.", "Le Tokyo des pochettes n'a jamais vraiment existé. C'est pour ça qu'il ne vieillit pas."]
  }
};
