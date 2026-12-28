/* Mali & Mandingue, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Epic of Sundiata, Mansa Musa, Griot, Kora, Rail Band, Salif Keita, Mory Kanté, Ali Farka Touré, Toumani Diabaté, Oumou Sangaré, Amadou & Mariam, Tinariwen, Festival au Désert, Malick Sidibé, Songhoy Blues, Fatoumata Diawara, Bombino, Mdou Moctar. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  griots: {
    when: "1235-1959", place: "L'empire du Mali", title: "Les gardiens des noms",
    here: "Une cour de terre battue, un soir, il y a huit cents ans. Un homme s'assoit, accorde un petit luth, et commence à dire des noms. Ton père, le père de ton père, et ainsi de suite, jusqu'au roi.", open: "kora",
    story: [
      {h: "L'enfant qui ne marchait pas"},
      {who: "Soundiata Keïta", role: "Le lion du Mali", pic: "soundiata", p: "Le récit dit que ce prince, moqué parce qu'il ne marchait pas, s'est levé un jour en tordant une barre de fer. Il a grandi en exil, puis battu un roi sorcier vers 1235, et fondé l'empire du Mali. On connaît cette histoire parce que des griots l'ont chantée, de père en fils. Personne ne l'avait écrite. Son nom complet demande une nuit entière. Celui qui la raconte n'en invente rien, dit-il, et ajoute pourtant un détail à chaque fois. L'empire va durer des siècles, avec ses villes de savants, ses marchands de sel et ses bateaux sur le fleuve."},
      {p: "Cent ans plus tard, l'empereur Moussa part à La Mecque. Il distribue tellement d'or au Caire que le prix du métal s'effondre. Des Européens le dessinent sur leurs cartes. À Tombouctou, il fait construire une grande mosquée de terre. On y copie des livres par milliers, et certains sont encore dans des coffres.", pic: "musa"},
      {h: "Un métier de famille"},
      {p: "Le griot, djeli en langue mandingue, est à la fois historien, chanteur, messager et faiseur de paix. On naît griot dans une famille Diabaté, Kouyaté ou Sissoko. Il a le droit de dire à un roi ce que personne n'ose lui dire. En échange, on le nourrit et on le craint un peu. Il marie les gens, apaise les voisins, réveille les guerriers. Si un roi se conduit mal, le griot peut le dire devant tout le monde, sur un air charmant.", pic: "griot"},
      {p: "Son plus bel instrument est la kora : vingt et une cordes tendues sur une demi-calebasse géante. Les deux pouces font la basse, les deux index la mélodie. On croit entendre trois personnes. On l'apprend enfant, avec son père, en refaisant le même motif jusqu'à ne plus y penser."},
      {p: "Le ngoni, un petit luth de bois et de peau, est bien plus ancien. Des hommes et des femmes emmenés en esclavage en ont gardé l'idée. Beaucoup y voient un ancêtre du banjo. À la main, on ne met que quatre ou cinq cordes, et un tour de poignet.", pic: "ngoni"},
      {p: "Les femmes griottes, les djelimousso, chantent plus haut et plus fort que tout le monde. On les couvre de bijoux et de billets. Leur voix peut faire pleurer un homme riche, et lui faire vider ses poches. Elles sont les grandes vedettes du pays, aujourd'hui encore."},
      {h: "Le train"},
      {p: "Les Français colonisent le pays et construisent un chemin de fer, de la côte jusqu'à Bamako, sur le fleuve Niger. Avec lui arrivent les fanfares, les guitares et les disques cubains. Des soldats africains, revenus des guerres de l'Europe, savent maintenant jouer du clairon et de l'accordéon. À Bamako, on danse le tango sous des ampoules.", pic: "gare"},
      {note: "Une bibliothèque qui respire", p: "L'écrivain malien Amadou Hampâté Bâ disait qu'en Afrique, la mort d'un vieillard est une bibliothèque qui brûle. Il faut donc aller écouter les vieux, tant qu'ils ont envie de parler."}
    ],
    keep: ["Depuis des siècles, les griots gardent l'histoire du pays dans leurs chansons.", "Un train arrive à Bamako. Il apporte des trompettes, et bientôt un orchestre dormira dans la gare."],
    next: "Pendant soixante-dix ans, le pays s'est appelé Soudan français. En 1960, on descend un drapeau et l'on en monte un autre. Il faut trouver un nom, un hymne et une musique. Pour le nom, on demande aux griots : ils en gardaient un, depuis sept siècles."
  },
  independance: {
    when: "1960-1969", place: "Bamako", title: "Danser la liberté",
    here: "Bamako, un samedi soir de 1962. Des garçons en pantalon serré et des filles en robe à pois entrent dans une cour. Un électrophone, trois ampoules, un disque de Cuba. Un photographe arrive à vélo.", open: "ensemble",
    story: [
      {h: "Un pays neuf"},
      {p: "Le 22 septembre 1960, le Mali est indépendant. Le président Modibo Keïta reprend le nom du vieil empire et veut une culture nouvelle avec des racines anciennes. Chaque région doit avoir son orchestre, payé par l'État. Les musiciens reçoivent des trompettes, des amplis et une consigne : cherchez dans les chants de vos parents. Chaque année, les régions s'affrontent dans de grands concours, avec des chanteurs, des danseurs et du théâtre. On répète pendant des mois, dans les écoles. Un village entier peut se fâcher pour une deuxième place.", pic: "modibo"},
      {p: "On crée aussi un grand ensemble de koras, de balafons et de voix. Des griots qui jouaient pour des familles jouent maintenant pour une nation. Bazoumana Sissoko, un vieux griot aveugle, joue à la radio dans les moments graves. Quand on entend son luth, on pose sa cuillère."},
      {h: "L'œil de Bamako"},
      {who: "Malick Sidibé", role: "Il photographie les nuits", pic: "malick", p: "Il fait jusqu'à quatre soirées dans la même nuit, puis développe les images avant l'aube, et les affiche devant son studio. Les danseurs viennent se chercher sur le mur. On y voit des jumeaux, des lunettes noires, un garçon qui a apporté son disque de James Brown comme un trophée. En 2007, il sera le premier photographe à recevoir un Lion d'or à Venise pour toute son œuvre. Il avait commencé en réparant des appareils. Il connaît chaque visage, chaque dispute et chaque mariage qui en sortira."},
      {p: "Les clubs de jeunes prennent des noms de leurs idoles : les Beatles, les Chats sauvages, les Spoutniks. On s'habille en cachette chez un cousin. Boubacar Traoré, une guitare en bandoulière, réveille le pays à la radio avec Mali Twist : enfants du Mali, rentrez au pays. Tout le monde le connaît, et personne ne le paie. Il repart vendre du tissu."},
      {h: "Pourquoi Cuba ?"},
      {p: "Les disques cubains arrivent par bateau, et ici on reconnaît tout de suite quelque chose. Ces rythmes étaient partis d'Afrique dans les cales des navires, trois siècles plus tôt. Ils reviennent en costume blanc. Dix jeunes Maliens sont même envoyés étudier à La Havane et y fondent un groupe, Las Maravillas de Mali. Ils y restent près de dix ans, apprennent le violon, l'espagnol et le froid des dortoirs. Un film a raconté leur retour."},
      {p: "Le 19 novembre 1968, un lieutenant, Moussa Traoré, renverse le président. Les miliciens rasaient déjà la tête des jeunes trop bien habillés. Mais l'idée des orchestres, elle, reste. Le nouveau chef préfère le football.", pic: "traore"},
      {note: "Balafon", p: "Un clavier en bois dont chaque lame a sa calebasse, avec un petit trou couvert d'une membrane. C'est elle qui donne ce léger bourdonnement d'abeille. On le trouve dans les mariages, les funérailles et les travaux des champs, où il donne du courage."}
    ],
    keep: ["L'indépendance paie des orchestres pour inventer une musique moderne avec des chants anciens.", "Le plus célèbre va naître à côté des locomotives."],
    next: "Les orchestres payés par l'État cherchent comment rester debout sous un nouveau régime. Un directeur du chemin de fer a une idée d'homme d'affaires. Il possède un hôtel, un buffet, et des voyageurs qui attendent toujours le train. Il lui manque un orchestre pour les retenir."
  },
  orchestres: {
    when: "1970-1984", place: "Bamako, Abidjan", title: "Le buffet de la gare",
    here: "Bamako, 1970. Le train de Dakar entre en gare, avec plusieurs heures de retard, comme d'habitude. Les voyageurs s'assoient au buffet. Sur la petite scène, un orchestre commence à jouer. Il jouera jusqu'au matin.", open: "ambassadeurs",
    story: [
      {h: "Employés des chemins de fer"},
      {p: "Le Rail Band appartient aux chemins de fer du Mali. Les musiciens reçoivent un salaire, comme les contrôleurs. Ils jouent des airs cubains, du funk, et surtout les vieilles histoires des griots, étirées sur vingt minutes de guitare électrique. Un joueur de trompette, Tidiani Koné, réunit l'équipe. On joue cinq soirs par semaine. On vend de la bière et des brochettes, et le chef de gare tape du pied.", pic: "train"},
      {who: "Salif Keïta", role: "Le prince qui n'avait pas le droit de chanter", pic: "salif", p: "Il descend de l'empereur Soundiata. Dans son monde, un noble ne chante pas : c'est aux griots de chanter pour lui. En plus, il est albinos, et on dit que cela porte malheur. Son père le chasse. Il dort au marché, chante dans les bars, et sa voix de feu lui ouvre la porte de la gare. Il avait voulu être instituteur, mais sa vue était trop mauvaise. Le buffet de la gare l'écoute, et se tait. Plus tard, il créera une fondation pour les enfants albinos."},
      {h: "La concurrence"},
      {p: "En 1973, Salif passe chez les rivaux, les Ambassadeurs, qui jouent dans un motel de l'autre côté de la ville. Au Rail Band, un jeune joueur de balafon prend le micro : Mory Kanté. Bamako se divise comme pour un match. Sur scène, les Ambassadeurs portent des vestes claires et jouent aussi du Johnny Hallyday, si on le demande poliment. Leur guitariste sait tout faire."},
      {p: "Un guitariste guinéen, Kanté Manfila, fait sonner sa guitare comme une kora. Tous les guitaristes de la région l'imitent encore. À la gare, Djelimady Tounkara lui répond. Il a appris sur une guitare prêtée, et ses solos courent comme l'eau dans les canaux. Les jeunes traversent la ville pour comparer."},
      {p: "Les disques sont pressés loin du pays, et l'on en vend peu. La radio, elle, enregistre tout. Dans son petit studio, on ne recommence presque jamais. Des bandes entières de cette époque dorment sur des étagères, dans la chaleur et la poussière. Des passionnés essaient encore de les sauver."},
      {h: "Partir"},
      {p: "En 1978, la situation politique se durcit. Les Ambassadeurs partent pour Abidjan, en Côte d'Ivoire, où il y a des studios et de l'argent. Ils y enregistrent Mandjou, treize minutes magnifiques. Puis c'est Paris. Mandjou est une louange au président de la Guinée, Sékou Touré, qui avait aidé Salif. On a discuté les paroles. Personne n'a discuté la voix."},
      {p: "Mory Kanté y arrive aussi, avec sa kora. Il a une idée un peu folle : la brancher sur une boîte à rythmes. Cela donnera, plus tard, Yéké Yéké. Les anciens de sa famille le regardent brancher un fil, et demandent où est passé le bois.", pic: "mory"},
      {note: "Pourquoi c'est si long ?", p: "Le griot s'adapte à la salle. S'il voit entrer quelqu'un d'important, il chante sa famille, et cette personne vient lui glisser un billet. Ça prend du temps. Et puis une bonne histoire ne se coupe pas au milieu."}
    ],
    keep: ["Dans une gare et un motel, deux orchestres rivaux inventent le grand son électrique du Mali.", "Paris va découvrir ces voix, et le reste du monde avec."],
    next: "À Paris, dans les foyers et les studios, on trouve maintenant des musiciens de toute l'Afrique de l'Ouest. Les Français parlent de musique du monde, comme si la leur venait d'ailleurs. Des producteurs apportent des machines. L'un des chanteurs apporte une chanson de mariage."
  },
  monde: {
    when: "1985-1999", place: "Paris, Niafunké, Bamako", title: "Le fleuve coule jusqu'au Mississippi",
    here: "Niafunké, un village au bord du fleuve Niger. Un paysan pose sa houe, prend une guitare et joue trois notes qui tournent. Un Américain qui passe jurerait entendre du blues du Mississippi.", open: "fleuve",
    story: [
      {h: "Les numéros un"},
      {p: "En 1987, Yéké Yéké de Mory Kanté, un chant de mariage passé à la machine, devient le premier disque africain vendu à plus d'un million d'exemplaires en single. On le danse à Berlin et à Tel-Aviv sans comprendre un mot. La même année, Salif Keïta sort Soro, avec des synthétiseurs et une voix qui déchire tout. Il en existe des dizaines de versions, et celle que l'on danse n'est pas la première. Lui sourit : un griot, dit-il, est fait pour voyager.", pic: "mory2"},
      {h: "Le paysan bluesman"},
      {who: "Ali Farka Touré", role: "Têtu comme un âne, dit son surnom", p: "Ses neuf frères sont morts enfants, et on l'a surnommé Farka, l'âne, pour sa résistance. Quand on lui parle du blues de John Lee Hooker, il répond que l'Américain joue une musique dont il a perdu les racines. En 1994, Talking Timbuktu, avec Ry Cooder, gagne un Grammy. Il rentre chez lui, s'occupe de ses champs de riz et devient maire. À la radio de Bamako, où il était technicien du son, on lui avait fait écouter ces disques américains. Il avait d'abord cru entendre quelqu'un de chez lui."},
      {p: "Ry Cooder raconte qu'il a surtout écouté. On n'a pas répété. On a bu du thé, on s'est assis, et l'on a appuyé sur le bouton.", pic: "cooder"},
      {p: "Dans les villages, au bord du fleuve, on lui demande surtout s'il a pensé à l'engrais. Il en est très fier. La musique, explique-t-il, nourrit l'esprit, mais elle ne pousse pas toute seule. Il refuse des tournées entières au moment des récoltes."},
      {p: "Le bluesman américain Taj Mahal viendra jouer avec Toumani Diabaté, et dira qu'il a retrouvé sa famille. Entre la houe et le coton, il n'y avait qu'un bateau.", pic: "taj"},
      {h: "La femme en colère"},
      {p: "En 1990, une jeune femme de 21 ans, Oumou Sangaré, sort une cassette, Moussolou, les femmes. Elle y chante le désir et les mariages forcés, sur un rythme de chasseurs. Son père avait quitté la maison pour une autre épouse. La cassette se vend à deux cent cinquante mille exemplaires, sans compter les copies. Elle avait commencé à chanter dans la rue, enfant, pour aider sa mère. Elle a ouvert depuis un hôtel, une ferme et une marque de voitures. Quand elle dit aux filles de tenir bon, elles l'écoutent.", pic: "oumou"},
      {p: "Toumani Diabaté, dont la famille joue depuis soixante-dix générations, publie à 22 ans un disque entier de kora seule, enregistré en un après-midi. Le disque s'appelle Kaira. Sur le mur, on entend presque respirer le studio.", pic: "toumani"},
      {note: "Une erreur utile", p: "En 1996, un producteur invite des Maliens à Cuba pour jouer avec des musiciens de là-bas. Ils n'arrivent pas, à cause des visas. On enregistre quand même, avec des anciens de La Havane. Ce sera le Buena Vista Social Club. Quatorze ans plus tard, les Maliens feront enfin le voyage, et l'on terminera le disque prévu."}
    ],
    keep: ["Le Mali devient une star mondiale, et le blues découvre un cousin au bord du Niger.", "Plus au nord, dans le désert, des hommes en exil ont appris la guitare entre deux guerres."],
    next: "Le Mali a des Grammy Awards, un maire guitariste et des chanteuses que l'on écoute à genoux. Mais tout cela se passe au sud et le long de l'eau. Au nord, il y a un autre pays dans le pays, sans fleuve, sans gare et sans studio."
  },
  desert: {
    when: "2000-2011", place: "Le Sahara, Tombouctou", title: "Des guitares dans le sable",
    here: "Janvier, dans le désert, au nord de Tombouctou. Il fait froid la nuit. Une scène est posée sur les dunes. Des centaines de chameaux arrivent, puis des 4x4, puis une vedette de rock anglaise.", open: "khaira",
    story: [
      {h: "Les fils du désert"},
      {who: "Tinariwen", role: "Des soldats qui ont préféré la guitare", pic: "tinariwen", p: "Enfant, Ibrahim Ag Alhabib a vu son père touareg exécuté. Il se fabrique une guitare avec un bidon, un bâton et du fil de frein. En exil en Algérie puis en Libye, dans des camps militaires, il rencontre d'autres jeunes. Ils chantent la soif, l'exil et la révolte. Leurs cassettes passent de voiture en voiture à travers le Sahara. En 2012, ils gagnent un Grammy. Au début, on ne trouvait pas de disque. Il fallait connaître quelqu'un, lui apporter une cassette vide, et revenir la semaine suivante. En 1996, un accord de paix est célébré par un grand feu où brûlent des milliers de fusils. Ils ont déjà choisi la guitare."},
      {p: "Le Festival au Désert, créé en 2001, ressemble aux anciennes réunions de familles nomades, avec des haut-parleurs. Robert Plant, le chanteur de Led Zeppelin, y joue en 2003. Les invités dorment sous des tentes, et mangent du mouton avec du sable. On vient d'Écosse, du Japon et des dunes d'à côté."},
      {h: "Le couple de l'Institut"},
      {p: "Amadou et Mariam se sont rencontrés à l'Institut des jeunes aveugles de Bamako. Il joue une guitare de blues, elle chante droit. En 2005, Manu Chao produit Dimanche à Bamako, où l'on entend des mariages et des klaxons. C'est l'un des disques de l'été en France. Ils ont mis des années à se faire entendre, avec des cassettes vendues à Abidjan. On les a connus tard, et partout à la fois. Barack Obama les invite à jouer pour son prix Nobel.", pic: "amadou"},
      {p: "Rokia Traoré, fille de diplomate, n'est pas griotte. Elle invente ses règles, avec une vieille guitare électrique. Elle a grandi entre plusieurs pays, et chante en bambara, doucement, des choses assez dures.", pic: "rokia"},
      {p: "Ballaké Sissoko et le violoncelliste français Vincent Segal enregistrent la nuit, sur un toit de Bamako. On entend les moutons. Le disque se nomme Chamber Music. Le violoncelle essaie de se faire petit, et la kora lui fait de la place.", pic: "sissoko"},
      {p: "Bassekou Kouyaté, lui, a mis une sangle à son ngoni, pour jouer debout. Le petit luth des ancêtres se retrouve branché sur un ampli. Les anciens froncent les sourcils, puis tapent du pied. Son groupe n'est fait que de ngonis, avec sa femme, Amy Sacko, au chant.", pic: "bassekou"},
      {h: "Adieu au fleuve"},
      {p: "En mars 2006, Ali Farka Touré meurt. Son dernier disque sort quelques mois après. Le pays lui fait des funérailles nationales. Il était aussi le maire de sa ville, Niafunké, et avait payé lui-même des routes et des canaux. Sous sa photo, on a mis ses guitares et une poignée de terre."},
      {note: "Le blues du désert", p: "L'expression vient des magasins de disques. Les Touaregs disent plutôt assouf : la solitude, le manque, ce qu'il y a dehors, dans le noir, quand on s'éloigne du feu. Avec une guitare, disent-ils, on supporte mieux."}
    ],
    keep: ["Le désert prend la guitare électrique, et le monde vient l'écouter sous les étoiles.", "En janvier 2012, le festival a lieu une dernière fois. Quelques semaines plus tard, la guerre commence."],
    next: "En janvier 2012, le Festival au Désert a lieu une dernière fois. Bono, le chanteur de U2, y monte sur scène avec Tinariwen. Quelques jours plus tard, la guerre commence. Des camions chargés d'armes arrivent de Libye, et l'on démonte la scène en hâte."
  },
  aujourdhui: {
    when: "Depuis 2012", place: "Gao, Bamako, partout", title: "Le jour sans musique",
    here: "Nous y sommes. Gao, été 2012. Des hommes armés tiennent la ville. La musique est interdite, même les sonneries de téléphone. Ils brûlent des guitares dans la rue.", open: "songhoy",
    story: [
      {p: "Dans cette région, on garde ses chansons sur la carte mémoire du téléphone, et on se les passe de main en main. Les combattants les confisquent, et imposent des versets du Coran comme sonnerie."},
      {h: "Interdire le silence"},
      {p: "Des groupes djihadistes occupent le nord du pays pendant près de dix mois. Pour un pays où l'histoire se chante, interdire la musique, c'est effacer la mémoire. Des artistes fuient. La chanteuse Khaira Arby doit quitter Tombouctou. À Tombouctou, on enterre des instruments dans des jardins. On cache aussi des manuscrits dans des cantines en fer, et on les sort de la ville la nuit, par le fleuve. La musique et les livres prennent le même bateau.", pic: "gao"},
      {p: "Ces hommes ne sont restés que quelques mois. Le silence, lui, a duré plus longtemps : on ne se remet pas à chanter le lendemain."},
      {who: "Songhoy Blues", role: "Des réfugiés avec des amplis", p: "Garba, Aliou et Oumar ont fui le nord pour Bamako. Ils portent le même nom de famille, Touré, sans être frères. Pour faire danser les déplacés de toutes les ethnies, ils montent un groupe de rock très rapide. Leur premier album s'appelle Music in Exile. Le chanteur dit que dans la salle, on ne demandait plus à personne d'où il venait."},
      {h: "Des voix hautes"},
      {p: "Fatoumata Diawara a fui un mariage arrangé pour devenir actrice, puis musicienne. En 2013, elle réunit plus de quarante vedettes du pays pour une chanson de paix. Sur scène, elle tourne si vite que sa coiffe de coquillages fait de la musique toute seule.", pic: "fatou"},
      {p: "Le fils d'Ali, Vieux Farka Touré, avait appris la guitare en cachette, car son père voulait lui éviter ce métier. On l'appelle aujourd'hui le Hendrix du Sahara. Il a fini par enregistrer avec lui, sur son dernier disque, et garde les bandes comme un héritage.", pic: "vieux"},
      {p: "Au Niger voisin, Mdou Moctar a fabriqué sa première guitare avec du bois et des câbles de vélo. Ses chansons se sont répandues de téléphone en téléphone. Il a tourné en touareg son propre film inspiré de Purple Rain. On l'appelle Pluie bleue avec un peu de rouge dedans, car le touareg n'a pas de mot pour violet.", pic: "mdou"},
      {p: "Bombino, touareg lui aussi, a vu deux de ses musiciens exécutés. Il chante la paix, très vite. À Agadez, on l'écoute dans des mariages qui durent trois jours.", pic: "bombino"},
      {h: "La suite"},
      {p: "Sidiki Diabaté, le fils de Toumani, mélange kora et pop. Toumani, lui, est mort en juillet 2024, et Amadou en avril 2025. Amadou et Mariam avaient joué, un an plus tôt, à la clôture des Jeux paralympiques de Paris. Mariam continue sans lui.", pic: "sidiki"},
      {note: "Une chanteuse que tu connais", p: "Aya Nakamura est née à Bamako, dans une famille de griots. Quand elle invente des mots et les fait répéter à toute la France, elle fait un très vieux métier. Demande à un griot : il te dira de qui elle est la fille, et depuis combien de siècles."}
    ],
    keep: ["On a voulu faire taire le Mali. Il a joué plus fort, et plus loin.", "De Soundiata à Djadja, huit siècles de voix se passent toujours les noms."]
  }
};
