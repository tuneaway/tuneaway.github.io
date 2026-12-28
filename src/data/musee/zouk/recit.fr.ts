/* Zouk, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Biguine, Alexandre Stellio, Bal nègre, Gwoka, Bèlè, Marcel Lollia, Exile One, Kompa, Kassav', Jacob Desvarieux, Jocelyne Béroard, Patrick Saint-Éloi, Zouk Machine, Malavoi, Édith Lefel, Kaoma, Cesária Évora, Kizomba, Aya Nakamura, Joé Dwèt Filé, Theodora. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  biguine: {
    when: "1902-1954", place: "Saint-Pierre, Paris", title: "La clarinette et le volcan",
    here: "Paris, un samedi de 1930, rue Blomet. Au fond d'un café du XVe arrondissement, des ouvriers, des employées et des marins antillais dansent serrés. Des peintres les regardent, fascinés.", open: "blomet",
    story: [
      {h: "La ville disparue"},
      {p: "Saint-Pierre, en Martinique, avait un théâtre, un tramway et des bals toutes les nuits. On y jouait la biguine, un mélange de danses d'Europe et de rythmes africains. Le 8 mai 1902, la montagne Pelée explose. En quelques minutes, près de 28 000 personnes meurent. On l'appelait le petit Paris des Antilles. Pendant le carnaval, on y chantait des couplets féroces sur les notables, qui écoutaient derrière leurs volets.", pic: "stpierre"},
      {p: "Les musiciens étaient l'âme de la ville. La biguine continue à Fort-de-France, avec ceux qui restent.", pic: "pelee"},
      {p: "Il faut se souvenir d'où viennent ces danses. L'esclavage n'est aboli dans ces îles qu'en 1848. Les musiciens des bals sont souvent des petits-fils d'esclaves, à qui l'on demandait autrefois de jouer du violon pour les maîtres. Ils ont appris le quadrille et la polka, puis ils les ont fait pencher d'un côté."},
      {h: "La rue Blomet"},
      {who: "Alexandre Stellio", role: "Clarinettiste, de Martinique", pic: "partition", p: "En 1929, il débarque à Paris avec son orchestre. Sa clarinette rit, zigzague et répond au trombone. Deux ans plus tard, l'Exposition coloniale le fait jouer devant des foules. On y montre des peuples entiers comme un spectacle. Lui impose sa musique. Il avait commencé sur des bateaux et dans des cinémas, à accompagner des films muets. Il meurt à Paris en 1939, après un malaise en plein concert."},
      {p: "Au Bal de la rue Blomet, les Antillais de Paris se retrouvent entre eux. Joséphine Baker, Hemingway ou le poète Robert Desnos y viennent aussi. Le lieu a longtemps porté le nom de Bal nègre, un mot de l'époque, blessant aujourd'hui. Le quartier vient alors regarder. Certains soirs, les curieux sont si nombreux que les habitués ne peuvent plus danser."},
      {p: "Dans la même ville, au même moment, des étudiants noirs lisent et discutent. Deux sœurs de Martinique, Paulette et Jane Nardal, les reçoivent le dimanche. Aimé Césaire, Léopold Sédar Senghor et Léon-Gontran Damas parleront bientôt de négritude : la fierté d'être noir, écrite en grand. La biguine, elle, le disait déjà avec les hanches."},
      {p: "Dans les magasins, les partitions s'arrachent. Des compositeurs de music-hall écrivent leurs propres biguines, avec des paroles pleines de clichés sur les îles. L'Américain Cole Porter en tire un titre célèbre, Begin the Beguine. On chante La Rue Cases-Nègres sans savoir qu'elle existe, et l'on ignore presque toujours le nom des musiciens.", pic: "album"},
      {note: "Une clarinette qui ressemble au jazz", p: "À La Nouvelle-Orléans, au même moment, on joue avec presque les mêmes instruments. Ce n'est pas un hasard. Les deux villes ont connu l'esclavage, les colons français, les bals et les fanfares. Écoute Stellio : on dirait un cousin. Une chanteuse, Léona Gabriel, passera sa vie à recueillir les vieux airs de Saint-Pierre, pour qu'ils ne brûlent pas une deuxième fois."}
    ],
    keep: ["La biguine naît en Martinique, survit à un volcan et fait danser Paris vers 1930.", "Alexandre Stellio en est la grande vedette."],
    next: "La guerre ferme les bals. En 1946, la Guadeloupe et la Martinique deviennent des départements français, et l'on apprend aux enfants à ne pas parler créole en classe. Dans les campagnes, un autre son attend son heure. Lui n'a jamais plu aux gens convenables."
  },
  tambours: {
    when: "1955-1978", place: "Guadeloupe, Martinique, Haïti", title: "Ce que les maîtres avaient interdit",
    here: "Pointe-à-Pitre, dans les années 1970. Rue piétonne, un samedi matin. Un homme maigre s'assied sur son tambour et frappe. Les passants font cercle.", open: "danseuse",
    story: [
      {h: "Le ka"},
      {p: "En Guadeloupe, les esclaves ont fabriqué des tambours avec des tonneaux de salaisons. Les maîtres s'en méfiaient, car un tambour peut appeler. Le gwoka a sept rythmes. Le danseur invente, et c'est le tambour qui le suit. L'un appelle au travail, l'autre à la fête, un autre à la révolte."},
      {who: "Vélo", role: "Marcel Lollia, maître tambouyé", pic: "statue", p: "Il joue dans la rue, enseigne aux jeunes et meurt pauvre, en 1984. Longtemps, la bonne société a méprisé le ka. Des milliers de gens suivent pourtant son enterrement, au son des tambours. En 2014, le gwoka entre au patrimoine de l'UNESCO. On le voyait chaque jour au même endroit. Il ne vendait rien, ne demandait rien, et tout le monde savait l'heure à son bruit."},
      {p: "Le tambour devient un drapeau. En 1967, à Pointe-à-Pitre, des ouvriers réclament une augmentation de quelques centimes, et les gendarmes tirent. Il y a des morts, dont on discute encore le nombre. Après cela, beaucoup de jeunes veulent parler créole et jouer du ka. Le musicien Gérard Lockel écrit même une méthode pour l'apprendre."},
      {p: "En Martinique, le tambour s'appelle bèlè. Un musicien frappe l'arrière du fût avec deux baguettes. C'est le ti bwa, un petit battement sec qui ne lâche jamais. Écoute-le bien, il reviendra.", pic: "tibwa"},
      {p: "Les danseurs se cherchent, se défient, se répondent. Personne n'a répété, et tout tombe juste.", pic: "bele"},
      {h: "Les voisins ont l'avantage"},
      {p: "Dans les bals, pourtant, on danse surtout la musique des autres. En 1955, l'Haïtien Nemours Jean-Baptiste a lancé le compas, un rythme doux et régulier. Les orchestres d'Haïti remplissent les salles des Antilles françaises. On parle de tentation, d'invasion, et l'on achète leurs disques.", pic: "tabou"},
      {p: "En 1973, Gordon Henderson, de la Dominique, crée la cadence-lypso avec son groupe Exile One. Des cuivres, des claviers, et l'on chante en créole. Le mot cadence vient d'Haïti, le mot lypso du calypso de Trinidad. En réunissant deux îles, il en fait danser dix.", pic: "dominique"},
      {p: "En Martinique, des groupes comme La Perfecta apprennent le métier dans cette bousculade. Il faut jouer six heures de suite, sous des paillotes, pour des familles entières. Celui qui ennuie ne sera pas rappelé."},
      {p: "Même un combat a besoin d'un tambour : dans le danmyé, deux lutteurs s'affrontent au milieu du cercle, et le musicien commente chaque coup. Les anciens racontent que l'on s'y entraînait à se battre en faisant semblant de danser.", pic: "danmye"},
      {note: "Mona, pieds nus", p: "Dans ses concerts, le Martiniquais Eugène Mona joue pieds nus d'une flûte de bambou. Il chante comme on prêche. Beaucoup l'ont vu comme un sorcier. À Paris, on l'a peu entendu, et aux Antilles, on ne l'a jamais oublié. Il meurt en 1991, au sortir d'un concert."}
    ],
    keep: ["Le gwoka et le bèlè, tambours nés de l'esclavage, sont longtemps méprisés.", "Dans les bals, on danse le compas d'Haïti et la cadence de la Dominique."],
    next: "Les tambours ont retrouvé leur honneur, mais les bals dansent encore sur la musique du voisin. Un bassiste et son frère en sont vexés. Ils ont grandi en Guadeloupe, ils connaissent les studios de Paris, et ils cherchent un guitariste qui n'ait peur de rien."
  },
  kassav: {
    when: "1979-1984", place: "Pointe-à-Pitre, Paris", title: "Une galette de manioc",
    here: "Paris, 1979. Dans un studio, un guitariste venu du rock écoute deux frères de Guadeloupe. Ils ont une idée folle : une musique antillaise qui sonnerait aussi bien que les disques américains.", open: "desvarieux",
    story: [
      {p: "Pierre-Édouard Décimus joue dans l'un des orchestres les plus demandés de Guadeloupe, les Vikings. Il en a assez. Les Antillais dansent sur le compas, la salsa et le funk, dit-il en substance, et jamais sur eux-mêmes. Il pense même quitter la musique. Il essaie une dernière chose."},
      {h: "Un laboratoire"},
      {who: "Jacob Desvarieux", role: "La guitare et la voix grave", p: "Né à Paris, grandi entre les Antilles et le Sénégal, il a joué du rock à Marseille et enregistré des dizaines de musiciens africains. Pierre-Édouard Décimus, vedette des bals, et son frère Georges, bassiste, lui expliquent leur projet. Lui cherchera le son. Il écoute Chuck Berry, B. B. King et les tambours avec le même sérieux."},
      {p: "Ils partent du mendé, un rythme du carnaval de Guadeloupe. Ils y mettent le ti bwa, une basse énorme, des cuivres serrés comme dans le funk et des synthétiseurs. Pas une seule chanson en français : tout est en créole. On ajoute des boîtes à rythmes, que l'on fait jouer avec de vrais tambours, pour que la machine transpire un peu.", pic: "carnaval"},
      {p: "Le premier disque s'appelle Love and Ka Dance. On y entend déjà tout, comme dans une recette que l'on goûte trop tôt. Il manque encore du sel. Les musiciens mettent cinq ans à le trouver, disque après disque, en gardant leurs autres emplois."},
      {p: "Le groupe s'appelle Kassav'. C'est une galette de manioc. Il faut presser la racine pour en retirer le poison avant de la manger. Décimus aime cette image : garder le bon, enlever ce qui fait du mal. En créole, on dit kasav."},
      {h: "Le seul médicament"},
      {p: "Les premiers disques étonnent. Aux Antilles, certains trouvent cela trop moderne, d'autres trop populaire. Le groupe s'agrandit : Jean-Philippe Marthély, Patrick Saint-Éloi, Jean-Claude Naimro, puis Jocelyne Béroard. Chacun publie aussi des albums à son nom, avec les mêmes amis. On s'y perd un peu, et cela fait beaucoup de musique.", pic: "gwada79"},
      {p: "En 1984, un titre signé Desvarieux et Georges Décimus met tout le monde d'accord. Zouk-la sé sèl médikaman nou ni : le zouk est le seul médicament que nous ayons. La fête devient le nom d'une musique. Le mot zouk désignait d'abord un bal, une soirée où l'on transpire.", pic: "golden"},
      {p: "La chanson traverse les îles en quelques semaines. On la chante dans les autobus, au marché, à la sortie de la messe. Les orchestres haïtiens, qui remplissaient les salles, doivent soudain apprendre à la jouer. C'est le monde à l'envers, et beaucoup d'Antillais en gardent un sourire."},
      {note: "Deux îles qui se taquinent", p: "Entre la Guadeloupe et la Martinique, on se moque volontiers du voisin. Kassav' réunit des musiciens des deux îles, et chacun garde son accent. C'est peut-être sa plus grande réussite, avant même les millions de disques. Il y a aussi des femmes et des hommes venus d'ailleurs, du Cameroun, d'Algérie ou de métropole. On leur demande une seule chose : que cela danse."}
    ],
    keep: ["Kassav' naît en 1979 pour donner aux Antilles une musique moderne en créole.", "En 1984, une chanson fait du mot zouk le nom d'un genre."],
    next: "Le médicament guérit les Antilles. À Paris, on ne connaît toujours pas la maladie. Les journaux n'en parlent pas, les radios renvoient les disques. Kassav' décide de louer une salle de 6 000 places, sans rien demander à personne."
  },
  zenith: {
    when: "1985-1989", place: "Paris, Abidjan, Luanda", title: "La salle était trop petite",
    here: "Paris, 1985. Le Zénith est plein, et presque aucun journal n'en a parlé. Dans la file, des infirmières, des postiers, des étudiants venus des Antilles. Certains pleurent avant le premier morceau.", open: "billet",
    story: [
      {h: "Sans demander l'autorisation"},
      {p: "Des centaines de milliers d'Antillais vivent alors en métropole. Ils y sont venus travailler dans les hôpitaux et les administrations, souvent loin de tout ce qu'ils aiment. À ce concert, pour une fois, la majorité, c'est eux. Beaucoup ont pris l'avion à 18 ans avec un aller simple, payé par un organisme de l'État. On leur avait promis une formation, et on leur a donné un seau. Leurs enfants, eux, sont nés ici, et ne connaissent l'île que par les disques.", pic: "zenith"},
      {p: "Kassav' y revient, encore et encore. Les radios finissent par suivre."},
      {who: "Jocelyne Béroard", role: "La première", pic: "beroard", p: "Elle a fait des études de pharmacie, puis les Beaux-Arts. Son album Siwo, en 1986, est le premier disque d'or d'une chanteuse antillaise. Elle chante le désir et la colère, jamais la petite femme des îles que l'on voit sur les cartes postales. Elle a d'abord été choriste, dans l'ombre des autres. Quand on lui propose des chansons où la femme attend sagement, elle en écrit d'autres."},
      {h: "L'Afrique ouvre grand"},
      {p: "En Côte d'Ivoire, au Sénégal, au Zaïre, des stades entiers chantent en créole. En Angola, en pleine guerre civile, on danse sur Kassav'. Des orchestres locaux changent leur manière de jouer. À Luanda, on arrive au stade en pleine guerre, et l'on oublie la guerre pendant trois heures. Le groupe s'étonne d'entendre des gens qui ne parlent ni créole ni français chanter chaque syllabe.", pic: "beroard2"},
      {p: "Le Congolais, l'Ivoirien ou l'Angolais y reconnaît quelque chose : des tambours partis d'ici il y a trois siècles, et revenus avec une guitare électrique. Personne n'a besoin de l'expliquer."},
      {p: "Miles Davis écoute aussi. En 1989, son album Amandla porte des traces de zouk. Il le dit aux journalistes américains, qui notent le nom sans savoir l'écrire.", pic: "martinique"},
      {h: "Des violons dans la nuit"},
      {p: "Malavoi, groupe martiniquais, choisit un autre chemin. Trois ou quatre violons, un piano, et toute la mémoire de la biguine. On les écoute assis, puis on finit debout. Le violoniste Mano Césaire en avait fait un groupe d'adolescents, dès les années 1970. Le pianiste Paulo Rosine leur écrit des arrangements qui ont l'air de valses et qui boitent juste ce qu'il faut. Leur chanteur, Ralph Thamar, a une voix de velours, et part ensuite sous son seul nom."},
      {note: "Du ménage au sommet", p: "En 1989, trois femmes de Guadeloupe, Zouk Machine, chantent Maldòn. On danse dessus dans toutes les discothèques de France. Peu de gens comprennent les paroles : une femme en a assez de nettoyer et de balayer pour un homme qui ne fait rien. Le disque dépasse le million. Les deux auteurs, Guy Houllier et Yves Honoré, avaient regardé vivre leurs voisines."}
    ],
    keep: ["Dès 1985, Kassav' remplit le Zénith sans l'aide des médias.", "Avec Siwo et Maldòn, des femmes portent le zouk au sommet."],
    next: "Le zouk a conquis les stades, à toute vitesse et à plein volume. Mais dans un bal, il y a toujours un moment où l'on baisse la lumière et où l'on cherche une épaule. Un chanteur de Kassav' a justement écrit quelques chansons plus lentes."
  },
  voyage: {
    when: "1990-2012", place: "Paris, Praia, Luanda, Lisbonne", title: "Plus lent, plus loin",
    here: "Lisbonne, un dimanche soir des années 1990. Dans une discothèque africaine, des couples dansent front contre front. Le chanteur est du Cap-Vert. Le rythme vient de Pointe-à-Pitre.", open: "cesaria",
    story: [
      {h: "Zouk love"},
      {p: "Patrick Saint-Éloi, de Kassav', a ralenti le tempo. Il chante doucement, presque à l'oreille. C'est le zouk love. Édith Lefel, née en Guyane, lui donne l'une de ses plus belles voix, jusqu'à sa mort soudaine en 2003. On y parle du manque, de l'attente et du pardon. Les hommes y pleurent, ce que l'on n'entendait pas si souvent."},
      {p: "Toute une génération de chanteuses suit. Dans les fêtes de famille, on baisse la lumière à ce moment-là. Tanya Saint-Val, elle, préfère le grand spectacle, et devient l'une des premières vedettes solo de Guadeloupe.", pic: "perle"},
      {p: "En 1989, la Lambada, tube mondial d'un groupe installé à Paris, avait mis tout le monde en couple. Au Brésil, des danseurs continuent leurs pas sur des disques des Antilles. Cette danse s'appelle le zouk brésilien. On y garde les bras autour du cou de l'autre, et l'on fait onduler la tête et le dos. Les Antillais regardent cela avec étonnement, puis avec tendresse.", pic: "kaoma"},
      {h: "Dans une autre langue"},
      {who: "Cesária Évora", role: "La diva aux pieds nus, du Cap-Vert", p: "Elle chante la morna, plus ancienne et plus triste, et fait connaître son archipel dans le monde entier. Pendant ce temps, à Praia, Rotterdam ou Lisbonne, les jeunes Capverdiens mélangent leurs mélodies au zouk. Ils appellent cela le cabo-zouk. Elle fume, elle boit son cognac sur scène, et refuse de mettre des chaussures. À 50 ans, elle devient une vedette mondiale avec Sodade, l'histoire de ceux que l'on envoyait travailler loin."},
      {p: "Peu de chanteuses ont leur visage sur la monnaie de leur pays. Elle, si.", pic: "billetcv"},
      {p: "En Angola, le zouk rencontre le semba. Il en sort la kizomba, un mot qui veut dire fête en kimbundu. La danse est lente, proche du sol. On l'apprend maintenant à Berlin comme à Séoul.", pic: "kizomba"},
      {note: "Qui a prêté à qui ?", p: "Des Angolais disent que la kizomba ne doit presque rien au zouk. Des Antillais affirment le contraire. Le Cap-Vert réclame sa part. On se dispute sur Internet, puis, le soir venu, on danse sur les mêmes chansons, avec les mêmes gens."},
      {h: "Le stade"},
      {p: "Aux Antilles, les plus jeunes préfèrent le dancehall jamaïcain. Admiral T chante en créole sur ces rythmes et invite ses aînés. Avec lui, le créole entre dans les écouteurs des lycéens, qui n'avaient plus envie de danser comme leurs parents.", pic: "admiral"},
      {p: "En 2007, la Guyanaise Fanny J remet le zouk en haut des ventes avec Ancrée à ton port. La chanson passe dans les mariages, du Lamentin à Cergy.", pic: "fannyj"},
      {note: "Trente ans, un stade", p: "En mai 2009, pour ses trente ans, Kassav' joue au Stade de France. C'est le premier groupe antillais à le faire. Des dizaines de milliers de gens chantent pendant des heures, avec les drapeaux de toute la Caraïbe et de la moitié de l'Afrique. Trente ans plus tôt, on leur disait que le créole ne dépasserait pas l'aéroport."}
    ],
    keep: ["Le zouk ralentit et devient le zouk love, celui des couples.", "Au Cap-Vert et en Angola, il donne naissance au cabo-zouk et nourrit la kizomba."],
    next: "Le zouk a trente ans, des petits cousins sur trois continents et un stade derrière lui. Certains le croient trop vieux. Il suffit pourtant d'écouter la radio avec attention. Dans les chansons les plus modernes de Paris, quelque chose se balance."
  },
  aujourdhui: {
    when: "Depuis 2013", place: "Paris, Fort-de-France, Ouidah", title: "L'héritage passe à la radio",
    here: "Nanterre, 11 mai 2019. Pour ses quarante ans, Kassav' remplit la plus grande salle de France. Sur scène, Jacob Desvarieux sourit sous son chapeau. Beaucoup le voient pour la dernière fois.", open: "kassav25",
    story: [
      {h: "Adieu Jacob"},
      {p: "Le 30 juillet 2021, Jacob Desvarieux meurt du Covid, en Guadeloupe. Greffé d'un rein, il était fragile. Le président du Sénégal, des ministres, des rappeurs lui rendent hommage. À Pointe-à-Pitre, on vient le saluer en blanc, avec des tambours. Patrick Saint-Éloi était parti en 2010, à 51 ans. Le groupe compte ses absents, et chante plus fort à leur place.", pic: "ouidah"},
      {p: "Le groupe a continué. En janvier 2025, il joue au Bénin, à Ouidah, l'un des ports d'où partaient les esclaves. Jocelyne Béroard y chante face à l'océan qui avait emporté leurs ancêtres."},
      {p: "À Pointe-à-Pitre, une ancienne usine à sucre est devenue le Mémorial ACTe, consacré à cette histoire. On y entre par des salles noires, et l'on en sort face à la mer.", pic: "memorial"},
      {h: "Dans la voix des autres"},
      {who: "Aya Nakamura", role: "Née à Bamako, grandie à Aulnay-sous-Bois", pic: "aya", p: "Elle a grandi avec le zouk comme avec le rap, et cela s'entend dans ses mélodies. Djadja, en 2018, fait le tour de l'Europe. Le 26 juillet 2024, elle chante à l'ouverture des Jeux olympiques de Paris. C'est la chanteuse francophone la plus écoutée du monde. Sur ses disques, on ralentit, on se plaint d'un homme, on hausse les épaules, et la basse continue comme si de rien n'était. C'est exactement ce que faisait le zouk love."},
      {p: "En 2024, Theodora fait un tube avec un bouyon, le rythme rapide de la Dominique. La même année, Joé Dwèt Filé, d'origine haïtienne, ramène le compas en tête des écoutes avec 4 Kampé. Le refrain nomme des villes, et toute la diaspora attend la sienne.", pic: "theodora"},
      {p: "Ces artistes invitent souvent les anciens. Les enfants découvrent alors que la chanson préférée de leur grand-mère était d'une modernité folle.", pic: "beroard3"},
      {p: "D'autres prennent la route à l'envers. Des producteurs de Martinique ralentissent les rythmes de la Jamaïque et des îles voisines, et appellent cela le shatta. On l'entend dans les voitures de Fort-de-France, puis dans les fêtes de Marseille et de Bruxelles. La basse est si nue qu'il n'y a presque plus de chanson autour."},
      {h: "Une fête, toujours"},
      {p: "Le compas d'Haïti est entré au patrimoine de l'UNESCO en décembre 2025. Le zouk, lui, n'attend pas de médaille. Il se danse à tous les mariages. On y verra toujours une tante montrer le pas à un neveu qui prétend le connaître."},
      {note: "Le test de la basse", p: "Mets un vieux disque de Kassav' et oublie la mélodie. Écoute la basse, puis le petit battement sec au-dessus. C'est le ti bwa des anciens. Quarante ans de studios n'ont pas réussi à le faire taire. Il était là avant les studios, avant l'électricité, avant même la liberté.", pic: "defile"}
    ],
    keep: ["Jacob Desvarieux meurt en 2021, et Kassav' continue jusqu'au Bénin.", "Aya Nakamura, Theodora et Joé Dwèt Filé portent plus loin les rythmes des Caraïbes."]
  }
};
