/* Punk, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : The Stooges, MC5, New York Dolls, CBGB, Ramones, Patti Smith, Richard Hell, Malcolm McLaren, Sex Pistols, The Damned, Buzzcocks, X-Ray Spex, Rock Against Racism, The Clash, The Undertones, Crass, Bad Brains, Minor Threat, Bérurier Noir, Die Toten Hosen, 924 Gilman Street, Green Day, Riot grrrl, Pussy Riot, The Linda Lindas. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  avant: {
    when: "1966-1973", place: "Detroit, New York", title: "Trop tôt",
    here: "Detroit, 1969. Un jeune homme torse nu se jette dans le public. Presque personne n'avait osé avant lui. Il se roule par terre et hurle qu'il veut être un chien.", open: "mc5",
    story: [
      {note: "Du bruit dans un garage", p: "Le punk a aussi des ancêtres très jeunes. Vers 1965, dans toute l'Amérique, des lycéens jouent dans le garage de leurs parents, avec un orgue bon marché et trois accords. Ils font un disque, puis rentrent finir leurs études. Des collectionneurs les ressortiront plus tard, émerveillés par tant de maladresse et d'énergie."},
      {h: "Les Stooges"},
      {who: "Iggy Pop", role: "Chanteur des Stooges", pic: "iggy", p: "James Osterberg a grandi dans une caravane, près des usines d'automobiles. Il voulait une musique aussi régulière et brutale que les machines. Ses amis savent à peine jouer. Leur premier album, en 1969, est produit par John Cale, du Velvet Underground. Presque personne ne l'achète. Presque tous ceux qui l'achètent monteront un groupe. Sur scène, il marche sur les mains du public, s'enduit de beurre de cacahuète et se coupe parfois avec du verre. On ne sait jamais comment la soirée va finir."},
      {p: "Leurs voisins du MC5 jouent en août 1968 à Chicago, en pleine manifestation contre la guerre du Vietnam, juste avant que la police charge. Leur cri, Kick Out the Jams, ouvre un album enregistré en public. Le mot qui le suit est si grossier que des magasins refusent de vendre le disque."},
      {h: "New York la sale"},
      {p: "Le Velvet Underground chantait déjà la drogue, la nuit et l'ennui, avec un violon grinçant. En pleine époque des fleurs, c'était inaudible. Dans I'm Waiting for the Man, un garçon attend son dealer au coin d'une rue, avec 26 dollars dans la main. Le piano tape toujours la même note, comme un pied qui s'impatiente.", pic: "velvet"},
      {p: "Les New York Dolls arrivent en 1971 : cinq garçons en talons et rouge à lèvres, qui jouent un rock and roll de gouttière. On les déteste ou on les imite. Ils se séparent vite, ruinés par la drogue et l'alcool. À New York, ils jouent chaque semaine dans une salle à l'arrière d'un centre artistique, devant des gens encore plus maquillés qu'eux. Tous les futurs punks de la ville les ont vus.", pic: "dolls"},
      {h: "Pendant ce temps, dans les stades"},
      {p: "Le rock est devenu riche. Les solos durent vingt minutes. Les musiciens ont des avions privés et des châteaux. Un gamin de 16 ans qui regarde cela n'a aucune chance de les rejoindre."},
      {p: "Dans les pubs anglais, des groupes comme Dr. Feelgood jouent encore vite et court, en costume froissé. Beaucoup de futurs punks sont au premier rang. Personne, là, ne parle de magiciens ni d'étoiles. On chante la bière, la pluie et la pointe de terre, à l'est de Londres, d'où vient le groupe.", pic: "feelgood"},
      {note: "Un mot sale", p: "Punk désignait un voyou, un bon à rien. Shakespeare l'employait pour une prostituée. Des critiques américains s'en servent vers 1970 pour parler des petits groupes de garage. C'était un compliment, dans leur bouche. Il fallait le comprendre."}
    ],
    keep: ["Les Stooges, le MC5 et le Velvet Underground préparent le punk sans aucun succès.", "Le rock des stades, riche et compliqué, donne envie de tout casser."],
    next: "Les Stooges sont finis, les Dolls s'effondrent, et tout le monde croit l'aventure terminée. Dans le quartier le plus pauvre de New York, un homme ouvre un bar pour y passer de la country. Le toit fuit, et personne ne vient."
  },
  newyork: {
    when: "1974-1975", place: "Le Bowery, New York", title: "Un, deux, trois, quatre",
    here: "New York, 16 août 1974. Quatre garçons en blouson de cuir montent sur la scène d'un bar du Bowery. Ils se disputent, commencent chacun une chanson différente, s'arrêtent, recommencent. Puis cela part, et c'est fini en un quart d'heure.", open: "hell",
    story: [
      {h: "Le CBGB"},
      {p: "Hilly Kristal voulait un club de country, de bluegrass et de blues. Les initiales donnent CBGB. Le quartier est l'un des plus pauvres de la ville, avec des sans-abri sur le trottoir. Un groupe, Television, demande à jouer. Kristal n'aime pas, mais accepte, à une condition : des chansons à soi, pas de reprises. Le bar est long et étroit comme un couloir. Un chien s'y promène en liberté et fait ses besoins où il veut. Personne n'y vient par hasard.", pic: "cbgb"},
      {p: "Television étire ses guitares comme du jazz. Rien ne ressemble à rien, dans ce club. C'est le principe. Tom Verlaine et Richard Lloyd y jouent de longs dialogues de guitares, sans distorsion. Autour d'eux, Blondie, les Talking Heads et Suicide n'ont en commun que l'envie de ne ressembler à personne.", pic: "television"},
      {who: "Les Ramones", role: "Joey, Johnny, Dee Dee et Tommy", pic: "ramones", p: "Ils ne sont pas frères. Ils ont pris le même nom, comme une bande. Des chansons de deux minutes, toutes au galop, sur la colle, l'ennui et les filles. Leur premier album, enregistré début 1976, coûte 6 400 dollars. Il change la vie de milliers de gens et se vend très mal. Blitzkrieg Bop s'ouvre par un cri de supporters, Hey ho, let's go. On le hurle encore dans les stades de baseball et de hockey, bien après leur mort."},
      {h: "Une poète"},
      {p: "Patti Smith lisait des poèmes dans une église, avec un guitariste. En novembre 1975, elle publie Horses. Sur la pochette, chemise blanche et veste d'homme sur l'épaule, elle regarde droit devant. Des filles du monde entier se redressent. Un an plus tôt, elle avait payé son premier disque, Piss Factory, avec l'argent d'un ami. Elle y raconte l'usine où elle travaillait à 16 ans, et sa promesse de partir pour New York.", pic: "patti"},
      {h: "La chemise déchirée"},
      {p: "Richard Hell se coupe les cheveux n'importe comment et porte des vêtements troués. Sa chanson Blank Generation parle d'une génération à laquelle il laisse une case vide. À chacun de la remplir."},
      {p: "Un Anglais le regarde avec attention. Malcolm McLaren s'est occupé des New York Dolls pendant quelques mois. Il rentre à Londres en 1975 avec une idée.", pic: "mclaren"},
      {p: "Là-bas, sa compagne Vivienne Westwood et lui tiennent une boutique provocante sur King's Road. Elle est institutrice et coud la nuit. Chaque fois que l'on s'habitue à leurs vêtements, ils changent le nom du magasin et recommencent à choquer.", pic: "westwood"},
      {note: "Un journal pour cela", p: "Fin 1975, trois amis lancent un magazine dessiné à la main et l'appellent Punk. Dans le premier numéro, il y a Lou Reed en bande dessinée. Le nom colle aussitôt à tous les groupes du club, même à ceux qui n'en veulent pas."}
    ],
    keep: ["Au CBGB, à partir de 1974, les Ramones, Television et Patti Smith jouent leurs propres chansons.", "Malcolm McLaren rapporte à Londres l'allure de Richard Hell."],
    next: "Une chemise déchirée voyage donc de New York à Londres, dans la tête d'un vendeur de vêtements. Là-bas, l'été sera brûlant, le chômage monte, et des adolescents traînent dans sa boutique sans rien acheter."
  },
  londres: {
    when: "1976-1977", place: "Londres, Manchester", title: "L'année des épingles",
    here: "Londres, 1er décembre 1976, en début de soirée. En direct à la télévision, un présentateur provoque quatre jeunes : dites donc quelque chose de scandaleux. Ils le font. Le lendemain, ils sont en première page.", open: "paradiso",
    story: [
      {h: "Les Sex Pistols"},
      {who: "Johnny Rotten", role: "Chanteur des Sex Pistols", pic: "rotten", p: "McLaren le repère dans sa boutique : cheveux verts, dents abîmées, un tee-shirt de Pink Floyd où il a écrit je déteste. Il ne sait pas chanter. Il a un regard, un rire et une colère d'enfant d'immigrés irlandais. Le groupe n'aura qu'un seul album et moins de trois ans de vie. Anarchy in the U.K. commence par un rire. Il roule les r, crache les mots, et l'on comprend tout. Ce n'est plus un chanteur qui veut plaire."},
      {p: "Presque toutes les villes annulent leurs concerts. Deux maisons de disques les renvoient, en payant. Aux Pays-Bas, on les laisse jouer : c'est la grande photo. Chez eux, des conseillers municipaux disent en public qu'il faudrait les faire disparaître."},
      {p: "En juin 1977, le pays fête les 25 ans de règne de la reine, à coups de mugs et de théières. Les Pistols sortent God Save the Queen et la jouent sur un bateau, devant le Parlement. La police attend au quai. La BBC interdit la chanson. Elle est numéro 2 quand même. Sur la pochette, le visage de la reine a les yeux et la bouche barrés de lettres découpées, comme dans une demande de rançon. L'auteur s'appelle Jamie Reid.", pic: "theiere"},
      {h: "Les autres"},
      {p: "Les Damned ont publié le premier disque punk anglais, New Rose, en octobre 1976. Il file en moins de trois minutes. Quelques mois plus tard, en mars 1977, White Riot, des Clash, dure encore moins, et parle de la rue.", pic: "damned"},
      {p: "À Manchester, les Buzzcocks empruntent 500 livres et sortent leur disque eux-mêmes. L'idée est plus importante que tout le reste : on n'a pas besoin de permission. Le producteur Martin Hannett l'enregistre en une journée. Mille exemplaires, puis seize mille. Des dizaines de labels naissent dans des chambres, sur ce modèle.", pic: "buzzcocks"},
      {p: "Siouxsie Sioux monte sur la scène du 100 Club presque sans avoir répété. Elle récite une prière, crie par-dessus, et tient vingt minutes. Dans la salle, on déteste ou on applaudit. Elle deviendra l'une des grandes voix des années 1980.", pic: "siouxsie"},
      {p: "Poly Styrene, 19 ans, un appareil dentaire et un père somalien, hurle avec X-Ray Spex que les petites filles ne sont pas là pour être vues et se taire. Elle porte des robes en plastique et chante la publicité, les produits chimiques et l'ennui des supermarchés, avec une joie contagieuse."},
      {note: "L'épingle", p: "On n'a pas d'argent, alors on répare avec ce que l'on a. L'épingle à nourrice tient la veste, puis la décore, puis traverse l'oreille. Un an plus tard, des boutiques chères en vendent en or. C'est toujours le même problème.", pic: "epingle"}
    ],
    keep: ["Fin 1976, les Sex Pistols font scandale à la télévision et le punk envahit l'Angleterre.", "Les Buzzcocks prouvent que l'on peut sortir un disque tout seul."],
    next: "En un an, le scandale est devenu une mode, avec ses cartes postales de punks devant Big Ben. Les Sex Pistols partent user leur colère aux États-Unis. Ceux qui restent se demandent quoi faire de cette énergie."
  },
  eclats: {
    when: "1978-1980", place: "Londres, Belfast, San Francisco", title: "Que faire après la colère ?",
    here: "San Francisco, 14 janvier 1978. Les Sex Pistols finissent leur concert par une reprise des Stooges. Johnny Rotten s'accroupit au bord de la scène et demande au public s'il n'a jamais eu l'impression de se faire avoir. Il quitte le groupe.", open: "strummer",
    story: [
      {h: "Contre le racisme"},
      {p: "En Angleterre, l'extrême droite défile et recrute à la sortie des concerts. Des musiciens fondent Rock Against Racism. Le 30 avril 1978, des dizaines de milliers de personnes traversent Londres à pied, de Trafalgar Square à un parc de l'est, pour voir jouer punks et reggae ensemble. Le chanteur Tom Robinson y chante sa fierté d'être gay, Steel Pulse apporte le reggae, X-Ray Spex et les Clash ferment la marche.", pic: "racisme"},
      {who: "The Clash", role: "Le seul groupe qui compte", p: "Joe Strummer, Mick Jones, Paul Simonon et Topper Headon aiment le reggae, le rockabilly et la politique. En décembre 1979, London Calling mélange tout cela sur deux disques. Ils insistent pour le vendre au prix d'un seul."},
      {p: "Mick Jones écrit les mélodies, Strummer les slogans. Quand ils cesseront de se parler, le groupe mourra."},
      {p: "Les Slits, quatre filles, dont la chanteuse a 14 ans au départ, inventent un punk qui danse comme du dub. Leur chanson Typical Girls énumère tout ce que l'on attend des filles, puis se moque de la liste. Rien n'y tombe droit, et c'est exprès.", pic: "slits"},
      {h: "Irlande du Nord"},
      {p: "À Belfast, il y a des soldats dans la rue et des bombes. Stiff Little Fingers en parle. Les punks catholiques et protestants vont dans les mêmes clubs, ce qui n'arrive presque nulle part ailleurs."},
      {p: "À Derry, les Undertones préfèrent chanter l'amour. En 1978, le DJ John Peel aime tant Teenage Kicks qu'il la passe deux fois de suite à la radio. Il en fera graver un vers sur sa tombe.", pic: "undertones"},
      {p: "Il expliquait qu'il la mettait sur sa platine chaque fois qu'il avait besoin de se rappeler comment une chanson doit être. Pour lui, rien ne pouvait y être amélioré."},
      {h: "Jusqu'au bout"},
      {p: "Crass vit en communauté dans une ferme près de Londres, refuse la publicité et imprime le prix sur ses pochettes pour que l'on ne paie pas plus."},
      {p: "En Californie, Jello Biafra, des Dead Kennedys, se présente à la mairie de San Francisco en 1979. Il propose que les hommes d'affaires s'habillent en clowns. Des milliers de gens votent pour lui. California Über Alles, leur premier disque, imagine le gouverneur de l'État en dictateur souriant qui oblige tout le monde à méditer. On rit, puis on rit moins. Le punk peut aussi faire rire jaune.", pic: "kennedys"},
      {note: "Sid Vicious", p: "Il ne savait pas jouer de la basse. Accusé d'avoir tué sa compagne, Nancy Spungen, il meurt d'une overdose en février 1979, à 21 ans, avant le procès. On vend son visage sur des tee-shirts. Ses amis se souviennent surtout d'un gamin perdu."}
    ],
    keep: ["Après la fin des Sex Pistols, The Clash ouvre le punk au reggae et à la politique.", "Rock Against Racism réunit des dizaines de milliers de personnes en 1978."],
    next: "En Angleterre, les journaux ont déjà tourné la page. Tant mieux, disent les plus jeunes. À Washington, à deux pas de la Maison-Blanche, des lycéens trouvent les anciens punks trop vieux, trop lents, et beaucoup trop ivres."
  },
  hardcore: {
    when: "1981-1990", place: "Washington, Paris, Berlin", title: "Faites-le vous-mêmes",
    here: "Washington, 4 avril 1981. Dans une salle associative, des lycéens au crâne rasé jouent des chansons de quarante-cinq secondes. Il n'y a pas de bar, pas de vedette, pas de coulisses. Le chanteur a 18 ans, et le micro passe dans le public.", open: "hosen",
    story: [
      {note: "Une colère de banlieue", p: "Le hardcore naît aussi en Californie, dans des villes tranquilles avec piscines et pelouses. Black Flag y répète tous les jours, puis traverse le pays dans une camionnette, en dormant par terre chez les fans. Rise Above, en 1981, se chante à plein poumon : on se relèvera. La police de Los Angeles annule beaucoup de leurs concerts."},
      {h: "Plus vite"},
      {p: "Les Bad Brains, quatre musiciens noirs de Washington, viennent du jazz. Ils jouent si vite et si juste que tout le monde est ridicule après eux. Entre deux tempêtes, ils glissent un reggae parfait. Leur chanteur, H.R., fait des saltos arrière en tombant pile sur la dernière note. Leur morceau Banned in D.C. raconte que plus aucune salle de la ville ne veut d'eux.", pic: "badbrains"},
      {who: "Ian MacKaye", role: "Minor Threat, puis Fugazi", pic: "minor", p: "Il en a assez de voir ses amis s'abîmer. Dans Straight Edge, il chante que lui ne boit pas, ne fume pas et ne s'en porte pas plus mal. Des milliers de jeunes en font une règle de vie, parfois trop sévère à son goût. Avec un ami, il fonde un label, Dischord, qui existe toujours. Les premiers disques du label sont pliés, découpés et collés à la main, par les amis, autour d'une table."},
      {p: "Son groupe suivant, Fugazi, fait payer l'entrée cinq dollars, joue pour tous les âges et refuse de vendre des tee-shirts. Si quelqu'un frappe les autres dans la foule, on arrête la chanson, on lui rend ses cinq dollars et on le prie de sortir.", pic: "fugazi"},
      {p: "À Minneapolis, Hüsker Dü ajoute des mélodies au vacarme. Nirvana et les Pixies prennent des notes.", pic: "husker"},
      {h: "En Europe"},
      {p: "À Paris, on squatte des usines vides. Bérurier Noir joue avec une boîte à rythmes, des masques et des clowns, et fait chanter à toute une génération son dégoût du racisme. En novembre 1989, le groupe dit adieu en trois soirs à l'Olympia. Beaucoup de ces lycéens déguisés sont devenus enseignants, éducateurs ou musiciens. Ils n'ont pas oublié.", pic: "paris"},
      {p: "À Berlin-Est, avoir une crête peut mener en prison. La police politique surveille les punks et en recrute certains pour espionner les autres. Les seuls à les accueillir sont des églises. En 1983, les Toten Hosen, de Düsseldorf, y donnent un concert clandestin."},
      {p: "En Suède, en Finlande, en Yougoslavie, en Espagne, chaque ville a bientôt son local."},
      {note: "Le fanzine", p: "Pas d'internet, pas d'argent, pas de journaliste. On écrit, on découpe, on colle, on photocopie en cachette au bureau des parents, et on envoie par la poste. Tout le réseau punk tient grâce à ces feuilles agrafées.", pic: "fanzines"}
    ],
    keep: ["À Washington, Bad Brains et Minor Threat inventent le hardcore, rapide et sans vedettes.", "Labels, salles et fanzines : le punk des années 1980 fait tout lui-même."],
    next: "Pendant dix ans, le punk a vécu sans télévision, avec des photocopieuses et des camionnettes. Puis Nirvana arrive en tête des ventes, et des messieurs en costume cherchent partout le prochain groupe. À Berkeley, ils en trouvent un."
  },
  radio: {
    when: "1991-2004", place: "Berkeley, Olympia, Los Angeles", title: "Vendu, disent-ils",
    here: "Berkeley, automne 1993. Trois garçons qui jouaient souvent ici viennent de signer avec une grande maison de disques. Sur le mur du club, la règle est écrite depuis toujours. Ils n'ont plus le droit d'y monter sur scène.", open: "billie",
    story: [
      {h: "Gilman Street"},
      {p: "Le 924 Gilman Street est un club géré par des bénévoles : pas d'alcool, pas de violence, pas de racisme, pas de grandes marques. C'est l'école de toute la région. Le groupe Operation Ivy y mélange le punk et le ska, et disparaît au moment où il devient célèbre. Deux de ses membres fondent ensuite Rancid.", pic: "gilman"},
      {who: "Green Day", role: "Billie Joe Armstrong, Mike Dirnt et Tré Cool", p: "Dookie sort en février 1994. Des chansons drôles sur l'ennui et l'angoisse, avec des mélodies impossibles à oublier. Il s'en vendra une vingtaine de millions. Pour des enfants du monde entier, le punk commence ici. Pour leurs anciens amis, il finit ici. Le groupe en souffre pendant des années. À Woodstock 1994, sous la pluie, le public leur lance de la boue. Ils la relancent. La bagarre dure tout le concert, passe à la télévision, et le pays entier retient leur nom."},
      {p: "La même année, Offspring vend plus de onze millions de Smash sans quitter son petit label, Epitaph. C'est le record des indépendants.", pic: "offspring"},
      {p: "Epitaph appartient au guitariste de Bad Religion, dont le chanteur est aussi docteur en biologie. Les disques paient ses expériences, et les expériences nourrissent ses paroles : il y parle d'évolution, de religion et de doute.", pic: "badreligion"},
      {h: "Les filles devant"},
      {p: "À Olympia, puis à Washington, des étudiantes en ont assez de prendre des coups au premier rang. Elles se réunissent, écrivent des fanzines et montent des groupes : Bikini Kill, Bratmobile, Heavens to Betsy. On les appelle riot grrrls. Dans leurs concerts, on demande aux garçons de laisser la place devant. Certains protestent. C'est justement la preuve que la question se posait.", pic: "convention"},
      {p: "Sleater-Kinney, deux guitares et pas de basse, porte leur énergie jusqu'aux années 2000. Des journaux américains les classent parmi les meilleurs groupes du pays, sans ajouter de filles.", pic: "sleater"},
      {h: "Centre commercial"},
      {p: "Blink-182 court tout nu dans un clip, et le punk entre dans les chambres d'adolescents avec les planches à roulettes. All the Small Things, en 1999, se moque des groupes de garçons bien coiffés. Le clip marche si bien qu'ils finissent par avoir le même public qu'eux.", pic: "blink"},
      {p: "NOFX refuse longtemps la télévision et vend quand même."},
      {p: "En France, Les Wampas chantent des histoires de cœur et de football. Leur chanteur garde longtemps son emploi dans le métro parisien. Il s'est aussi fait connaître pour jouer debout sur une chaise, au milieu du public, porté à bout de bras.", pic: "wampas"},
      {note: "Au revoir, Joey", p: "Joey Ramone meurt en 2001, Dee Dee l'année suivante, Johnny en 2004. Aucun n'a jamais eu de grand tube. Au même moment, on entend leur influence dans toutes les radios du monde."}
    ],
    keep: ["En 1994, Green Day et Offspring font du punk une musique de masse.", "Les riot grrrls demandent leur place et la prennent."],
    next: "Tout le monde connaît maintenant l'uniforme et les refrains, et les parents achètent le blouson. On pourrait croire le punk rangé avec les souvenirs de vacances. Mais à Moscou, cinq femmes enfilent des cagoules de laine."
  },
  aujourdhui: {
    when: "Depuis 2005", place: "Moscou, Melbourne, Los Angeles", title: "Quarante secondes dans une cathédrale",
    here: "Moscou, 21 février 2012. Cinq femmes en robes et cagoules de couleur entrent dans la plus grande cathédrale de Russie. Elles sautent, chantent une prière contre Vladimir Poutine, et sont expulsées en moins d'une minute.", open: "linda",
    story: [
      {h: "Pussy Riot"},
      {who: "Nadia, Macha et Katia", role: "Pussy Riot", pic: "moscou", p: "Trois d'entre elles sont arrêtées et jugées. Deux passent près de deux ans en camp. Le monde entier découvre leurs cagoules. À ceux qui disaient que le punk n'était plus qu'une mode, elles rappellent qu'une chanson peut encore coûter très cher. Au tribunal, enfermées dans une cage de verre, elles plaisantent et citent des philosophes. L'une d'elles dira plus tard que la prison lui a surtout appris à s'occuper des autres prisonnières."},
      {h: "La boutique"},
      {p: "À New York, le CBGB a fermé en octobre 2006, faute de pouvoir payer son loyer. Patti Smith a chanté la dernière, en citant les noms des morts. À la place, un magasin de vêtements de luxe s'est installé, et il a gardé les affiches sur les murs. Ce dernier soir, elle a fini par Gloria, comme sur son premier album. Dehors, des gens qui n'avaient pas de billet chantaient aussi.", pic: "bowery"},
      {p: "Une petite rue porte le nom de Joey Ramone. On a dû accrocher le panneau très haut, tant on le volait.", pic: "joey"},
      {h: "Et pourtant"},
      {p: "À Melbourne, Amy Taylor travaille dans un supermarché. Avec Amyl and the Sniffers, elle écrit et enregistre un premier disque en une soirée. Sur scène, elle fait des pompes, tire la langue et court dans la foule en short de sport. Ses chansons parlent aussi de rentrer seule la nuit, et de ce que l'on serre dans sa poche.", pic: "amyl"},
      {p: "À Los Angeles, en 2021, quatre filles de 10 à 16 ans jouent dans une bibliothèque publique une chanson sur un camarade raciste et sexiste. Les Linda Lindas sont vues par des millions de gens et signent chez Epitaph. La batteuse, Mila, avait 10 ans. Elle raconte avant de jouer ce que ce garçon lui avait dit, juste avant le confinement. Puis elle compte jusqu'à quatre."},
      {p: "En Suède, Viagra Boys se moque des hommes trop sûrs d'eux."},
      {note: "Danny Nedelko", p: "En 2018, à Bristol, Idles écrit une chanson pour un ami né en Ukraine, Danny Nedelko, chanteur lui aussi. Elle dit que les immigrés sont des voisins, des infirmiers, des amis. Le refrain tient en un mot : communauté. Des salles entières de gaillards tatoués le chantent en se serrant dans les bras."},
      {p: "En Angleterre, Lambrini Girls descend dans la foule parler de harcèlement et de peur. Elles séparent le public en deux, puis demandent qui, dans la salle, se sent en sécurité ici. La réponse décide de la suite.", pic: "lambrini"},
      {p: "En Pologne, un immense festival gratuit est resté pendant des années le rendez-vous des crêtes."},
      {note: "Le conseil du musée", p: "Un fanzine anglais a publié un jour un dessin de trois accords de guitare avec ces mots : maintenant, forme un groupe. C'est tout. Tu n'as pas besoin de ce musée."}
    ],
    keep: ["Pussy Riot paie de deux ans de camp une chanson de quarante secondes.", "Des Linda Lindas à Amyl and the Sniffers, chaque génération recommence."]
  }
};
