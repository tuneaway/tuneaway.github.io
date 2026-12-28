/* Punk, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : The Stooges, MC5, New York Dolls, CBGB, Ramones, Patti Smith, Richard Hell, Malcolm McLaren, Sex Pistols, The Damned, Buzzcocks, X-Ray Spex, Rock Against Racism, The Clash, The Undertones, Crass, Bad Brains, Minor Threat, Bérurier Noir, Die Toten Hosen, 924 Gilman Street, Green Day, Riot grrrl, Pussy Riot, The Linda Lindas. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  avant: {
    when: "1966-1973", place: "Detroit, New York", title: "Trop tôt",
    here: "Detroit, 1969. Un jeune homme torse nu se jette dans le public. Presque personne n'avait osé avant lui. Il se roule par terre et hurle qu'il veut être un chien.",
    story: [
      {h: "Les Stooges"},
      {who: "Iggy Pop", role: "Chanteur des Stooges", pic: "iggy", p: "James Osterberg a grandi dans une caravane, près des usines d'automobiles. Il voulait une musique aussi régulière et brutale que les machines. Ses amis savent à peine jouer. Leur premier album, en 1969, est produit par John Cale, du Velvet Underground. Presque personne ne l'achète. Presque tous ceux qui l'achètent monteront un groupe."},
      {p: "Leurs voisins du MC5 jouent en août 1968 à Chicago, en pleine manifestation contre la guerre du Vietnam, juste avant que la police charge.", pic: "mc5"},
      {h: "New York la sale"},
      {p: "Le Velvet Underground chantait déjà la drogue, la nuit et l'ennui, avec un violon grinçant. En pleine époque des fleurs, c'était inaudible.", pic: "velvet"},
      {p: "Les New York Dolls arrivent en 1971 : cinq garçons en talons et rouge à lèvres, qui jouent un rock and roll de gouttière. On les déteste ou on les imite. Ils se séparent vite, ruinés par la drogue et l'alcool.", pic: "dolls"},
      {h: "Pendant ce temps, dans les stades"},
      {p: "Le rock est devenu riche. Les solos durent vingt minutes. Les musiciens ont des avions privés et des châteaux. Un gamin de 16 ans qui regarde cela n'a aucune chance de les rejoindre."},
      {p: "Dans les pubs anglais, des groupes comme Dr. Feelgood jouent encore vite et court, en costume froissé. Beaucoup de futurs punks sont au premier rang.", pic: "feelgood"},
      {note: "Un mot sale", p: "Punk désignait un voyou, un bon à rien. Shakespeare l'employait pour une prostituée. Des critiques américains s'en servent vers 1970 pour parler des petits groupes de garage. C'était un compliment, dans leur bouche. Il fallait le comprendre."}
    ],
    keep: ["Les Stooges, le MC5 et le Velvet Underground préparent le punk sans aucun succès.", "Le rock des stades, riche et compliqué, donne envie de tout casser."]
  },
  newyork: {
    when: "1974-1975", place: "Le Bowery, New York", title: "Un, deux, trois, quatre",
    here: "New York, 16 août 1974. Quatre garçons en blouson de cuir montent sur la scène d'un bar du Bowery. Ils se disputent, commencent chacun une chanson différente, s'arrêtent, recommencent. Puis cela part, et c'est fini en un quart d'heure.",
    story: [
      {h: "Le CBGB"},
      {p: "Hilly Kristal voulait un club de country, de bluegrass et de blues. Les initiales donnent CBGB. Le quartier est l'un des plus pauvres de la ville, avec des sans-abri sur le trottoir. Un groupe, Television, demande à jouer. Kristal n'aime pas, mais accepte, à une condition : des chansons à soi, pas de reprises.", pic: "cbgb"},
      {p: "Television étire ses guitares comme du jazz. Rien ne ressemble à rien, dans ce club. C'est le principe.", pic: "television"},
      {who: "Les Ramones", role: "Joey, Johnny, Dee Dee et Tommy", pic: "ramones", p: "Ils ne sont pas frères. Ils ont pris le même nom, comme une bande. Des chansons de deux minutes, toutes au galop, sur la colle, l'ennui et les filles. Leur premier album, enregistré début 1976, coûte 6 400 dollars. Il change la vie de milliers de gens et se vend très mal."},
      {h: "Une poète"},
      {p: "Patti Smith lisait des poèmes dans une église, avec un guitariste. En novembre 1975, elle publie Horses. Sur la pochette, chemise blanche et veste d'homme sur l'épaule, elle regarde droit devant. Des filles du monde entier se redressent.", pic: "patti"},
      {h: "La chemise déchirée"},
      {p: "Richard Hell se coupe les cheveux n'importe comment et porte des vêtements troués.", pic: "hell"},
      {p: "Un Anglais le regarde avec attention. Malcolm McLaren s'est occupé des New York Dolls pendant quelques mois. Il rentre à Londres en 1975 avec une idée.", pic: "mclaren"},
      {p: "Là-bas, sa compagne Vivienne Westwood et lui tiennent une boutique provocante sur King's Road.", pic: "westwood"},
      {note: "Un journal pour cela", p: "Fin 1975, trois amis lancent un magazine dessiné à la main et l'appellent Punk. Dans le premier numéro, il y a Lou Reed en bande dessinée. Le nom colle aussitôt à tous les groupes du club, même à ceux qui n'en veulent pas."}
    ],
    keep: ["Au CBGB, à partir de 1974, les Ramones, Television et Patti Smith jouent leurs propres chansons.", "Malcolm McLaren rapporte à Londres l'allure de Richard Hell."]
  },
  londres: {
    when: "1976-1977", place: "Londres, Manchester", title: "L'année des épingles",
    here: "Londres, 1er décembre 1976, en début de soirée. En direct à la télévision, un présentateur provoque quatre jeunes : dites donc quelque chose de scandaleux. Ils le font. Le lendemain, ils sont en première page.",
    story: [
      {h: "Les Sex Pistols"},
      {who: "Johnny Rotten", role: "Chanteur des Sex Pistols", pic: "rotten", p: "McLaren le repère dans sa boutique : cheveux verts, dents abîmées, un tee-shirt de Pink Floyd où il a écrit je déteste. Il ne sait pas chanter. Il a un regard, un rire et une colère d'enfant d'immigrés irlandais. Le groupe n'aura qu'un seul album et moins de trois ans de vie."},
      {p: "Presque toutes les villes annulent leurs concerts. Deux maisons de disques les renvoient, en payant.", pic: "paradiso"},
      {p: "En juin 1977, le pays fête les 25 ans de règne de la reine, à coups de mugs et de théières. Les Pistols sortent God Save the Queen et la jouent sur un bateau, devant le Parlement. La police attend au quai. La BBC interdit la chanson. Elle est numéro 2 quand même.", pic: "theiere"},
      {h: "Les autres"},
      {p: "Les Damned ont publié le premier disque punk anglais, New Rose, en octobre 1976.", pic: "damned"},
      {p: "À Manchester, les Buzzcocks empruntent 500 livres et sortent leur disque eux-mêmes. L'idée est plus importante que tout le reste : on n'a pas besoin de permission.", pic: "buzzcocks"},
      {p: "Siouxsie Sioux monte sur la scène du 100 Club presque sans avoir répété.", pic: "siouxsie"},
      {p: "Poly Styrene, 19 ans, un appareil dentaire et un père somalien, hurle avec X-Ray Spex que les petites filles ne sont pas là pour être vues et se taire."},
      {note: "L'épingle", p: "On n'a pas d'argent, alors on répare avec ce que l'on a. L'épingle à nourrice tient la veste, puis la décore, puis traverse l'oreille. Un an plus tard, des boutiques chères en vendent en or. C'est toujours le même problème.", pic: "epingle"}
    ],
    keep: ["Fin 1976, les Sex Pistols font scandale à la télévision et le punk envahit l'Angleterre.", "Les Buzzcocks prouvent que l'on peut sortir un disque tout seul."]
  },
  eclats: {
    when: "1978-1980", place: "Londres, Belfast, San Francisco", title: "Que faire après la colère ?",
    here: "San Francisco, 14 janvier 1978. Les Sex Pistols finissent leur concert par une reprise des Stooges. Johnny Rotten s'accroupit au bord de la scène et demande au public s'il n'a jamais eu l'impression de se faire avoir. Il quitte le groupe.",
    story: [
      {h: "Contre le racisme"},
      {p: "En Angleterre, l'extrême droite défile et recrute à la sortie des concerts. Des musiciens fondent Rock Against Racism. Le 30 avril 1978, des dizaines de milliers de personnes traversent Londres à pied, de Trafalgar Square à un parc de l'est, pour voir jouer punks et reggae ensemble.", pic: "racisme"},
      {who: "The Clash", role: "Le seul groupe qui compte", pic: "strummer", p: "Joe Strummer, Mick Jones, Paul Simonon et Topper Headon aiment le reggae, le rockabilly et la politique. En décembre 1979, London Calling mélange tout cela sur deux disques. Ils insistent pour le vendre au prix d'un seul."},
      {p: "Mick Jones écrit les mélodies, Strummer les slogans. Quand ils cesseront de se parler, le groupe mourra."},
      {p: "Les Slits, quatre filles, dont la chanteuse a 14 ans au départ, inventent un punk qui danse comme du dub.", pic: "slits"},
      {h: "Irlande du Nord"},
      {p: "À Belfast, il y a des soldats dans la rue et des bombes. Stiff Little Fingers en parle. Les punks catholiques et protestants vont dans les mêmes clubs, ce qui n'arrive presque nulle part ailleurs."},
      {p: "À Derry, les Undertones préfèrent chanter l'amour. En 1978, le DJ John Peel aime tant Teenage Kicks qu'il la passe deux fois de suite à la radio. Il en fera graver un vers sur sa tombe.", pic: "undertones"},
      {h: "Jusqu'au bout"},
      {p: "Crass vit en communauté dans une ferme près de Londres, refuse la publicité et imprime le prix sur ses pochettes pour que l'on ne paie pas plus."},
      {p: "En Californie, Jello Biafra, des Dead Kennedys, se présente à la mairie de San Francisco en 1979. Il propose que les hommes d'affaires s'habillent en clowns. Des milliers de gens votent pour lui.", pic: "kennedys"},
      {note: "Sid Vicious", p: "Il ne savait pas jouer de la basse. Accusé d'avoir tué sa compagne, Nancy Spungen, il meurt d'une overdose en février 1979, à 21 ans, avant le procès. On vend son visage sur des tee-shirts. Ses amis se souviennent surtout d'un gamin perdu."}
    ],
    keep: ["Après la fin des Sex Pistols, The Clash ouvre le punk au reggae et à la politique.", "Rock Against Racism réunit des dizaines de milliers de personnes en 1978."]
  },
  hardcore: {
    when: "1981-1990", place: "Washington, Paris, Berlin", title: "Faites-le vous-mêmes",
    here: "Washington, 4 avril 1981. Dans une salle associative, des lycéens au crâne rasé jouent des chansons de quarante-cinq secondes. Il n'y a pas de bar, pas de vedette, pas de coulisses. Le chanteur a 18 ans, et le micro passe dans le public.",
    story: [
      {h: "Plus vite"},
      {p: "Les Bad Brains, quatre musiciens noirs de Washington, viennent du jazz. Ils jouent si vite et si juste que tout le monde est ridicule après eux. Entre deux tempêtes, ils glissent un reggae parfait.", pic: "badbrains"},
      {who: "Ian MacKaye", role: "Minor Threat, puis Fugazi", pic: "minor", p: "Il en a assez de voir ses amis s'abîmer. Dans Straight Edge, il chante que lui ne boit pas, ne fume pas et ne s'en porte pas plus mal. Des milliers de jeunes en font une règle de vie, parfois trop sévère à son goût. Avec un ami, il fonde un label, Dischord, qui existe toujours."},
      {p: "Son groupe suivant, Fugazi, fait payer l'entrée cinq dollars, joue pour tous les âges et refuse de vendre des tee-shirts.", pic: "fugazi"},
      {p: "À Minneapolis, Hüsker Dü ajoute des mélodies au vacarme. Nirvana et les Pixies prennent des notes.", pic: "husker"},
      {h: "En Europe"},
      {p: "À Paris, on squatte des usines vides. Bérurier Noir joue avec une boîte à rythmes, des masques et des clowns, et fait chanter à toute une génération son dégoût du racisme. En novembre 1989, le groupe dit adieu en trois soirs à l'Olympia.", pic: "paris"},
      {p: "À Berlin-Est, avoir une crête peut mener en prison. La police politique surveille les punks et en recrute certains pour espionner les autres. Les seuls à les accueillir sont des églises. En 1983, les Toten Hosen, de Düsseldorf, y donnent un concert clandestin.", pic: "hosen"},
      {p: "En Suède, en Finlande, en Yougoslavie, en Espagne, chaque ville a bientôt son local."},
      {note: "Le fanzine", p: "Pas d'internet, pas d'argent, pas de journaliste. On écrit, on découpe, on colle, on photocopie en cachette au bureau des parents, et on envoie par la poste. Tout le réseau punk tient grâce à ces feuilles agrafées.", pic: "fanzines"}
    ],
    keep: ["À Washington, Bad Brains et Minor Threat inventent le hardcore, rapide et sans vedettes.", "Labels, salles et fanzines : le punk des années 1980 fait tout lui-même."]
  },
  radio: {
    when: "1991-2004", place: "Berkeley, Olympia, Los Angeles", title: "Vendu, disent-ils",
    here: "Berkeley, automne 1993. Trois garçons qui jouaient souvent ici viennent de signer avec une grande maison de disques. Sur le mur du club, la règle est écrite depuis toujours. Ils n'ont plus le droit d'y monter sur scène.",
    story: [
      {h: "Gilman Street"},
      {p: "Le 924 Gilman Street est un club géré par des bénévoles : pas d'alcool, pas de violence, pas de racisme, pas de grandes marques. C'est l'école de toute la région.", pic: "gilman"},
      {who: "Green Day", role: "Billie Joe Armstrong, Mike Dirnt et Tré Cool", pic: "billie", p: "Dookie sort en février 1994. Des chansons drôles sur l'ennui et l'angoisse, avec des mélodies impossibles à oublier. Il s'en vendra une vingtaine de millions. Pour des enfants du monde entier, le punk commence ici. Pour leurs anciens amis, il finit ici. Le groupe en souffre pendant des années."},
      {p: "La même année, Offspring vend plus de onze millions de Smash sans quitter son petit label, Epitaph. C'est le record des indépendants.", pic: "offspring"},
      {p: "Epitaph appartient au guitariste de Bad Religion, dont le chanteur est aussi docteur en biologie.", pic: "badreligion"},
      {h: "Les filles devant"},
      {p: "À Olympia, puis à Washington, des étudiantes en ont assez de prendre des coups au premier rang. Elles se réunissent, écrivent des fanzines et montent des groupes : Bikini Kill, Bratmobile, Heavens to Betsy. On les appelle riot grrrls.", pic: "convention"},
      {p: "Sleater-Kinney, deux guitares et pas de basse, porte leur énergie jusqu'aux années 2000.", pic: "sleater"},
      {h: "Centre commercial"},
      {p: "Blink-182 court tout nu dans un clip, et le punk entre dans les chambres d'adolescents avec les planches à roulettes.", pic: "blink"},
      {p: "NOFX refuse longtemps la télévision et vend quand même."},
      {p: "En France, Les Wampas chantent des histoires de cœur et de football. Leur chanteur garde longtemps son emploi dans le métro parisien.", pic: "wampas"},
      {note: "Au revoir, Joey", p: "Joey Ramone meurt en 2001, Dee Dee l'année suivante, Johnny en 2004. Aucun n'a jamais eu de grand tube. Au même moment, on entend leur influence dans toutes les radios du monde."}
    ],
    keep: ["En 1994, Green Day et Offspring font du punk une musique de masse.", "Les riot grrrls demandent leur place et la prennent."]
  },
  aujourdhui: {
    when: "Depuis 2005", place: "Moscou, Melbourne, Los Angeles", title: "Quarante secondes dans une cathédrale",
    here: "Moscou, 21 février 2012. Cinq femmes en robes et cagoules de couleur entrent dans la plus grande cathédrale de Russie. Elles sautent, chantent une prière contre Vladimir Poutine, et sont expulsées en moins d'une minute.",
    story: [
      {h: "Pussy Riot"},
      {who: "Nadia, Macha et Katia", role: "Pussy Riot", pic: "moscou", p: "Trois d'entre elles sont arrêtées et jugées. Deux passent près de deux ans en camp. Le monde entier découvre leurs cagoules. À ceux qui disaient que le punk n'était plus qu'une mode, elles rappellent qu'une chanson peut encore coûter très cher."},
      {h: "La boutique"},
      {p: "À New York, le CBGB a fermé en octobre 2006, faute de pouvoir payer son loyer. Patti Smith a chanté la dernière, en citant les noms des morts. À la place, un magasin de vêtements de luxe s'est installé, et il a gardé les affiches sur les murs.", pic: "bowery"},
      {p: "Une petite rue porte le nom de Joey Ramone. On a dû accrocher le panneau très haut, tant on le volait.", pic: "joey"},
      {h: "Et pourtant"},
      {p: "À Melbourne, Amy Taylor travaille dans un supermarché. Avec Amyl and the Sniffers, elle écrit et enregistre un premier disque en une soirée.", pic: "amyl"},
      {p: "À Los Angeles, en 2021, quatre filles de 10 à 16 ans jouent dans une bibliothèque publique une chanson sur un camarade raciste et sexiste. Les Linda Lindas sont vues par des millions de gens et signent chez Epitaph.", pic: "linda"},
      {p: "En Suède, Viagra Boys se moque des hommes trop sûrs d'eux."},
      {p: "En Angleterre, Lambrini Girls descend dans la foule parler de harcèlement et de peur.", pic: "lambrini"},
      {p: "En Pologne, un immense festival gratuit est resté pendant des années le rendez-vous des crêtes."},
      {note: "Le conseil du musée", p: "Un fanzine anglais a publié un jour un dessin de trois accords de guitare avec ces mots : maintenant, forme un groupe. C'est tout. Tu n'as pas besoin de ce musée."}
    ],
    keep: ["Pussy Riot paie de deux ans de camp une chanson de quarante secondes.", "Des Linda Lindas à Amyl and the Sniffers, chaque génération recommence."]
  }
};
