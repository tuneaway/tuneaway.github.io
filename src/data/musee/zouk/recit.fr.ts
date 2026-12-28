/* Zouk, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Biguine, Alexandre Stellio, Bal nègre, Gwoka, Bèlè, Marcel Lollia, Exile One, Kompa, Kassav', Jacob Desvarieux, Jocelyne Béroard, Patrick Saint-Éloi, Zouk Machine, Malavoi, Édith Lefel, Kaoma, Cesária Évora, Kizomba, Aya Nakamura, Joé Dwèt Filé, Theodora. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  biguine: {
    when: "1902-1954", place: "Saint-Pierre, Paris", title: "La clarinette et le volcan",
    here: "Paris, un samedi de 1930, rue Blomet. Au fond d'un café du XVe arrondissement, des ouvriers, des employées et des marins antillais dansent serrés. Des peintres les regardent, fascinés.",
    story: [
      {h: "La ville disparue"},
      {p: "Saint-Pierre, en Martinique, avait un théâtre, un tramway et des bals toutes les nuits. On y jouait la biguine, un mélange de danses d'Europe et de rythmes africains. Le 8 mai 1902, la montagne Pelée explose. En quelques minutes, près de 28 000 personnes meurent.", pic: "stpierre"},
      {p: "Les musiciens étaient l'âme de la ville. La biguine continue à Fort-de-France, avec ceux qui restent.", pic: "pelee"},
      {h: "La rue Blomet"},
      {who: "Alexandre Stellio", role: "Clarinettiste, de Martinique", pic: "partition", p: "En 1929, il débarque à Paris avec son orchestre. Sa clarinette rit, zigzague et répond au trombone. Deux ans plus tard, l'Exposition coloniale le fait jouer devant des foules. On y montre des peuples entiers comme un spectacle. Lui impose sa musique."},
      {p: "Au Bal de la rue Blomet, les Antillais de Paris se retrouvent entre eux. Joséphine Baker, Hemingway ou le poète Robert Desnos y viennent aussi. Le lieu a longtemps porté le nom de Bal nègre, un mot de l'époque, blessant aujourd'hui.", pic: "blomet"},
      {p: "Dans les magasins, les partitions s'arrachent. Des compositeurs de music-hall écrivent leurs propres biguines, avec des paroles pleines de clichés sur les îles. L'Américain Cole Porter en tire un titre célèbre, Begin the Beguine.", pic: "album"},
      {note: "Une clarinette qui ressemble au jazz", p: "À La Nouvelle-Orléans, au même moment, on joue avec presque les mêmes instruments. Ce n'est pas un hasard. Les deux villes ont connu l'esclavage, les colons français, les bals et les fanfares. Écoute Stellio : on dirait un cousin."}
    ],
    keep: ["La biguine naît en Martinique, survit à un volcan et fait danser Paris vers 1930.", "Alexandre Stellio en est la grande vedette."]
  },
  tambours: {
    when: "1955-1978", place: "Guadeloupe, Martinique, Haïti", title: "Ce que les maîtres avaient interdit",
    here: "Pointe-à-Pitre, dans les années 1970. Rue piétonne, un samedi matin. Un homme maigre s'assied sur son tambour et frappe. Les passants font cercle.",
    story: [
      {h: "Le ka"},
      {p: "En Guadeloupe, les esclaves ont fabriqué des tambours avec des tonneaux de salaisons. Les maîtres s'en méfiaient, car un tambour peut appeler. Le gwoka a sept rythmes. Le danseur invente, et c'est le tambour qui le suit.", pic: "danseuse"},
      {who: "Vélo", role: "Marcel Lollia, maître tambouyé", pic: "statue", p: "Il joue dans la rue, enseigne aux jeunes et meurt pauvre, en 1984. Longtemps, la bonne société a méprisé le ka. Des milliers de gens suivent pourtant son enterrement, au son des tambours. En 2014, le gwoka entre au patrimoine de l'UNESCO."},
      {p: "En Martinique, le tambour s'appelle bèlè. Un musicien frappe l'arrière du fût avec deux baguettes. C'est le ti bwa, un petit battement sec qui ne lâche jamais.", pic: "tibwa"},
      {p: "Les danseurs se cherchent, se défient, se répondent.", pic: "bele"},
      {h: "Les voisins ont l'avantage"},
      {p: "Dans les bals, pourtant, on danse surtout la musique des autres. En 1955, l'Haïtien Nemours Jean-Baptiste a lancé le compas, un rythme doux et régulier. Les orchestres d'Haïti remplissent les salles des Antilles françaises.", pic: "tabou"},
      {p: "En 1973, Gordon Henderson, de la Dominique, crée la cadence-lypso avec son groupe Exile One. Des cuivres, des claviers, et l'on chante en créole.", pic: "dominique"},
      {p: "Même un combat a besoin d'un tambour : dans le danmyé, deux lutteurs s'affrontent au milieu du cercle, et le musicien commente chaque coup.", pic: "danmye"},
      {note: "Mona, pieds nus", p: "Dans ses concerts, le Martiniquais Eugène Mona joue pieds nus d'une flûte de bambou. Il chante comme on prêche. Beaucoup l'ont vu comme un sorcier. À Paris, on l'a peu entendu, et aux Antilles, on ne l'a jamais oublié."}
    ],
    keep: ["Le gwoka et le bèlè, tambours nés de l'esclavage, sont longtemps méprisés.", "Dans les bals, on danse le compas d'Haïti et la cadence de la Dominique."]
  },
  kassav: {
    when: "1979-1984", place: "Pointe-à-Pitre, Paris", title: "Une galette de manioc",
    here: "Paris, 1979. Dans un studio, un guitariste venu du rock écoute deux frères de Guadeloupe. Ils ont une idée folle : une musique antillaise qui sonnerait aussi bien que les disques américains.",
    story: [
      {h: "Un laboratoire"},
      {who: "Jacob Desvarieux", role: "La guitare et la voix grave", pic: "desvarieux", p: "Né à Paris, grandi entre les Antilles et le Sénégal, il a joué du rock à Marseille et enregistré des dizaines de musiciens africains. Pierre-Édouard Décimus, vedette des bals, et son frère Georges, bassiste, lui expliquent leur projet. Lui cherchera le son."},
      {p: "Ils partent du mendé, un rythme du carnaval de Guadeloupe. Ils y mettent le ti bwa, une basse énorme, des cuivres serrés comme dans le funk et des synthétiseurs. Pas une seule chanson en français : tout est en créole.", pic: "carnaval"},
      {p: "Le groupe s'appelle Kassav'. C'est une galette de manioc. Il faut presser la racine pour en retirer le poison avant de la manger. Décimus aime cette image : garder le bon, enlever ce qui fait du mal."},
      {h: "Le seul médicament"},
      {p: "Les premiers disques étonnent. Aux Antilles, certains trouvent cela trop moderne, d'autres trop populaire. Le groupe s'agrandit : Jean-Philippe Marthély, Patrick Saint-Éloi, Jean-Claude Naimro, puis Jocelyne Béroard.", pic: "gwada79"},
      {p: "En 1984, un titre signé Desvarieux et Georges Décimus met tout le monde d'accord. Zouk-la sé sèl médikaman nou ni : le zouk est le seul médicament que nous ayons. La fête devient le nom d'une musique.", pic: "golden"},
      {note: "Deux îles qui se taquinent", p: "Entre la Guadeloupe et la Martinique, on se moque volontiers du voisin. Kassav' réunit des musiciens des deux îles, et chacun garde son accent. C'est peut-être sa plus grande réussite, avant même les millions de disques."}
    ],
    keep: ["Kassav' naît en 1979 pour donner aux Antilles une musique moderne en créole.", "En 1984, une chanson fait du mot zouk le nom d'un genre."]
  },
  zenith: {
    when: "1985-1989", place: "Paris, Abidjan, Luanda", title: "La salle était trop petite",
    here: "Paris, 1985. Le Zénith est plein, et presque aucun journal n'en a parlé. Dans la file, des infirmières, des postiers, des étudiants venus des Antilles. Certains pleurent avant le premier morceau.",
    story: [
      {h: "Sans demander l'autorisation"},
      {p: "Des centaines de milliers d'Antillais vivent alors en métropole. Ils y sont venus travailler dans les hôpitaux et les administrations, souvent loin de tout ce qu'ils aiment. À ce concert, pour une fois, la majorité, c'est eux.", pic: "zenith"},
      {p: "Kassav' y revient, encore et encore. Les radios finissent par suivre.", pic: "billet"},
      {who: "Jocelyne Béroard", role: "La première", pic: "beroard", p: "Elle a fait des études de pharmacie, puis les Beaux-Arts. Son album Siwo, en 1986, est le premier disque d'or d'une chanteuse antillaise. Elle chante le désir et la colère, jamais la petite femme des îles que l'on voit sur les cartes postales."},
      {h: "L'Afrique ouvre grand"},
      {p: "En Côte d'Ivoire, au Sénégal, au Zaïre, des stades entiers chantent en créole. En Angola, en pleine guerre civile, on danse sur Kassav'. Des orchestres locaux changent leur manière de jouer.", pic: "beroard2"},
      {p: "Miles Davis écoute aussi. En 1989, son album Amandla porte des traces de zouk.", pic: "martinique"},
      {h: "Des violons dans la nuit"},
      {p: "Malavoi, groupe martiniquais, choisit un autre chemin. Trois ou quatre violons, un piano, et toute la mémoire de la biguine. On les écoute assis, puis on finit debout."},
      {note: "Du ménage au sommet", p: "En 1989, trois femmes de Guadeloupe, Zouk Machine, chantent Maldòn. On danse dessus dans toutes les discothèques de France. Peu de gens comprennent les paroles : une femme en a assez de nettoyer et de balayer pour un homme qui ne fait rien. Le disque dépasse le million."}
    ],
    keep: ["Dès 1985, Kassav' remplit le Zénith sans l'aide des médias.", "Avec Siwo et Maldòn, des femmes portent le zouk au sommet."]
  },
  voyage: {
    when: "1990-2012", place: "Paris, Praia, Luanda, Lisbonne", title: "Plus lent, plus loin",
    here: "Lisbonne, un dimanche soir des années 1990. Dans une discothèque africaine, des couples dansent front contre front. Le chanteur est du Cap-Vert. Le rythme vient de Pointe-à-Pitre.",
    story: [
      {h: "Zouk love"},
      {p: "Patrick Saint-Éloi, de Kassav', a ralenti le tempo. Il chante doucement, presque à l'oreille. C'est le zouk love. Édith Lefel, née en Guyane, lui donne l'une de ses plus belles voix, jusqu'à sa mort soudaine en 2003."},
      {p: "Toute une génération de chanteuses suit. Dans les fêtes de famille, on baisse la lumière à ce moment-là.", pic: "perle"},
      {p: "En 1989, la Lambada, tube mondial d'un groupe installé à Paris, avait mis tout le monde en couple. Au Brésil, des danseurs continuent leurs pas sur des disques des Antilles. Cette danse s'appelle le zouk brésilien.", pic: "kaoma"},
      {h: "Dans une autre langue"},
      {who: "Cesária Évora", role: "La diva aux pieds nus, du Cap-Vert", pic: "cesaria", p: "Elle chante la morna, plus ancienne et plus triste, et fait connaître son archipel dans le monde entier. Pendant ce temps, à Praia, Rotterdam ou Lisbonne, les jeunes Capverdiens mélangent leurs mélodies au zouk. Ils appellent cela le cabo-zouk."},
      {p: "En Angola, le zouk rencontre le semba. Il en sort la kizomba, un mot qui veut dire fête en kimbundu. La danse est lente, proche du sol. On l'apprend maintenant à Berlin comme à Séoul.", pic: "kizomba"},
      {h: "Le stade"},
      {p: "Aux Antilles, les plus jeunes préfèrent le dancehall jamaïcain. Admiral T chante en créole sur ces rythmes et invite ses aînés.", pic: "admiral"},
      {p: "En 2007, la Guyanaise Fanny J remet le zouk en haut des ventes avec Ancrée à ton port.", pic: "fannyj"},
      {note: "Trente ans, un stade", p: "En mai 2009, pour ses trente ans, Kassav' joue au Stade de France. C'est le premier groupe antillais à le faire. Des dizaines de milliers de gens chantent pendant des heures, avec les drapeaux de toute la Caraïbe et de la moitié de l'Afrique."}
    ],
    keep: ["Le zouk ralentit et devient le zouk love, celui des couples.", "Au Cap-Vert et en Angola, il donne naissance au cabo-zouk et nourrit la kizomba."]
  },
  aujourdhui: {
    when: "Depuis 2013", place: "Paris, Fort-de-France, Ouidah", title: "L'héritage passe à la radio",
    here: "Nanterre, 11 mai 2019. Pour ses quarante ans, Kassav' remplit la plus grande salle de France. Sur scène, Jacob Desvarieux sourit sous son chapeau. Beaucoup le voient pour la dernière fois.",
    story: [
      {h: "Adieu Jacob"},
      {p: "Le 30 juillet 2021, Jacob Desvarieux meurt du Covid, en Guadeloupe. Greffé d'un rein, il était fragile. Le président du Sénégal, des ministres, des rappeurs lui rendent hommage.", pic: "ouidah"},
      {p: "Le groupe a continué. En janvier 2025, il joue au Bénin, à Ouidah, l'un des ports d'où partaient les esclaves. Jocelyne Béroard y chante face à l'océan qui avait emporté leurs ancêtres.", pic: "kassav25"},
      {p: "À Pointe-à-Pitre, une ancienne usine à sucre est devenue le Mémorial ACTe, consacré à cette histoire.", pic: "memorial"},
      {h: "Dans la voix des autres"},
      {who: "Aya Nakamura", role: "Née à Bamako, grandie à Aulnay-sous-Bois", pic: "aya", p: "Elle a grandi avec le zouk comme avec le rap, et cela s'entend dans ses mélodies. Djadja, en 2018, fait le tour de l'Europe. Le 26 juillet 2024, elle chante à l'ouverture des Jeux olympiques de Paris. C'est la chanteuse francophone la plus écoutée du monde."},
      {p: "En 2024, Theodora fait un tube avec un bouyon, le rythme rapide de la Dominique. La même année, Joé Dwèt Filé, d'origine haïtienne, ramène le compas en tête des écoutes avec 4 Kampé.", pic: "theodora"},
      {p: "Ces artistes invitent souvent les anciens. Les enfants découvrent alors que la chanson préférée de leur grand-mère était d'une modernité folle.", pic: "beroard3"},
      {h: "Une fête, toujours"},
      {p: "Le compas d'Haïti est entré au patrimoine de l'UNESCO en décembre 2025. Le zouk, lui, n'attend pas de médaille. Il se danse à tous les mariages."},
      {note: "Le test de la basse", p: "Mets un vieux disque de Kassav' et oublie la mélodie. Écoute la basse, puis le petit battement sec au-dessus. C'est le ti bwa des anciens. Quarante ans de studios n'ont pas réussi à le faire taire.", pic: "defile"}
    ],
    keep: ["Jacob Desvarieux meurt en 2021, et Kassav' continue jusqu'au Bénin.", "Aya Nakamura, Theodora et Joé Dwèt Filé portent plus loin les rythmes des Caraïbes."]
  }
};
