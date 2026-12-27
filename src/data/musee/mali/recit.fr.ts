/* Mali & Mandingue, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Epic of Sundiata, Mansa Musa, Griot, Kora, Rail Band, Salif Keita, Mory Kanté, Ali Farka Touré, Toumani Diabaté, Oumou Sangaré, Amadou & Mariam, Tinariwen, Festival au Désert, Malick Sidibé, Songhoy Blues, Fatoumata Diawara, Bombino, Mdou Moctar. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  griots: {
    when: "1235-1959", place: "L'empire du Mali", title: "Les gardiens des noms",
    here: "Une cour de terre battue, un soir, il y a huit cents ans. Un homme s'assoit, accorde un petit luth, et commence à dire des noms. Ton père, le père de ton père, et ainsi de suite, jusqu'au roi.",
    story: [
      {h: "L'enfant qui ne marchait pas"},
      {who: "Soundiata Keïta", role: "Le lion du Mali", pic: "soundiata", p: "Le récit dit que ce prince, moqué parce qu'il ne marchait pas, s'est levé un jour en tordant une barre de fer. Il a grandi en exil, puis battu un roi sorcier vers 1235, et fondé l'empire du Mali. On connaît cette histoire parce que des griots l'ont chantée, de père en fils. Personne ne l'avait écrite."},
      {p: "Cent ans plus tard, l'empereur Moussa part à La Mecque. Il distribue tellement d'or au Caire que le prix du métal s'effondre. Des Européens le dessinent sur leurs cartes.", pic: "musa"},
      {h: "Un métier de famille"},
      {p: "Le griot, djeli en langue mandingue, est à la fois historien, chanteur, messager et faiseur de paix. On naît griot dans une famille Diabaté, Kouyaté ou Sissoko. Il a le droit de dire à un roi ce que personne n'ose lui dire. En échange, on le nourrit et on le craint un peu.", pic: "griot"},
      {p: "Son plus bel instrument est la kora : vingt et une cordes tendues sur une demi-calebasse géante. Les deux pouces font la basse, les deux index la mélodie. On croit entendre trois personnes.", pic: "kora"},
      {p: "Le ngoni, un petit luth de bois et de peau, est bien plus ancien. Des hommes et des femmes emmenés en esclavage en ont gardé l'idée. Beaucoup y voient un ancêtre du banjo.", pic: "ngoni"},
      {h: "Le train"},
      {p: "Les Français colonisent le pays et construisent un chemin de fer, de la côte jusqu'à Bamako, sur le fleuve Niger. Avec lui arrivent les fanfares, les guitares et les disques cubains.", pic: "gare"},
      {note: "Une bibliothèque qui respire", p: "L'écrivain malien Amadou Hampâté Bâ disait qu'en Afrique, la mort d'un vieillard est une bibliothèque qui brûle."}
    ],
    keep: ["Depuis des siècles, les griots gardent l'histoire du pays dans leurs chansons.", "Un train arrive à Bamako. Il apporte des trompettes, et bientôt un orchestre dormira dans la gare."]
  },
  independance: {
    when: "1960-1969", place: "Bamako", title: "Danser la liberté",
    here: "Bamako, un samedi soir de 1962. Des garçons en pantalon serré et des filles en robe à pois entrent dans une cour. Un électrophone, trois ampoules, un disque de Cuba. Un photographe arrive à vélo.",
    story: [
      {h: "Un pays neuf"},
      {p: "Le 22 septembre 1960, le Mali est indépendant. Le président Modibo Keïta reprend le nom du vieil empire et veut une culture nouvelle avec des racines anciennes. Chaque région doit avoir son orchestre, payé par l'État. Les musiciens reçoivent des trompettes, des amplis et une consigne : cherchez dans les chants de vos parents.", pic: "modibo"},
      {p: "On crée aussi un grand ensemble de koras, de balafons et de voix. Des griots qui jouaient pour des familles jouent maintenant pour une nation.", pic: "ensemble"},
      {h: "L'œil de Bamako"},
      {who: "Malick Sidibé", role: "Il photographie les nuits", pic: "malick", p: "Il fait jusqu'à quatre soirées dans la même nuit, puis développe les images avant l'aube, et les affiche devant son studio. Les danseurs viennent se chercher sur le mur. On y voit des jumeaux, des lunettes noires, un garçon qui a apporté son disque de James Brown comme un trophée. En 2007, il sera le premier photographe à recevoir un Lion d'or à Venise pour toute son œuvre."},
      {h: "Pourquoi Cuba ?"},
      {p: "Les disques cubains arrivent par bateau, et ici on reconnaît tout de suite quelque chose. Ces rythmes étaient partis d'Afrique dans les cales des navires, trois siècles plus tôt. Ils reviennent en costume blanc. Dix jeunes Maliens sont même envoyés étudier à La Havane et y fondent un groupe, Las Maravillas de Mali."},
      {p: "Le 19 novembre 1968, un lieutenant, Moussa Traoré, renverse le président. Les miliciens rasaient déjà la tête des jeunes trop bien habillés. Mais l'idée des orchestres, elle, reste.", pic: "traore"},
      {note: "Balafon", p: "Un clavier en bois dont chaque lame a sa calebasse, avec un petit trou couvert d'une membrane. C'est elle qui donne ce léger bourdonnement d'abeille."}
    ],
    keep: ["L'indépendance paie des orchestres pour inventer une musique moderne avec des chants anciens.", "Le plus célèbre va naître à côté des locomotives."]
  },
  orchestres: {
    when: "1970-1984", place: "Bamako, Abidjan", title: "Le buffet de la gare",
    here: "Bamako, 1970. Le train de Dakar entre en gare, avec plusieurs heures de retard, comme d'habitude. Les voyageurs s'assoient au buffet. Sur la petite scène, un orchestre commence à jouer. Il jouera jusqu'au matin.",
    story: [
      {h: "Employés des chemins de fer"},
      {p: "Le Rail Band appartient aux chemins de fer du Mali. Les musiciens reçoivent un salaire, comme les contrôleurs. Ils jouent des airs cubains, du funk, et surtout les vieilles histoires des griots, étirées sur vingt minutes de guitare électrique.", pic: "train"},
      {who: "Salif Keïta", role: "Le prince qui n'avait pas le droit de chanter", pic: "salif", p: "Il descend de l'empereur Soundiata. Dans son monde, un noble ne chante pas : c'est aux griots de chanter pour lui. En plus, il est albinos, et on dit que cela porte malheur. Son père le chasse. Il dort au marché, chante dans les bars, et sa voix de feu lui ouvre la porte de la gare."},
      {h: "La concurrence"},
      {p: "En 1973, Salif passe chez les rivaux, les Ambassadeurs, qui jouent dans un motel de l'autre côté de la ville. Au Rail Band, un jeune joueur de balafon prend le micro : Mory Kanté. Bamako se divise comme pour un match.", pic: "ambassadeurs"},
      {p: "Un guitariste guinéen, Kanté Manfila, fait sonner sa guitare comme une kora. Tous les guitaristes de la région l'imitent encore."},
      {h: "Partir"},
      {p: "En 1978, la situation politique se durcit. Les Ambassadeurs partent pour Abidjan, en Côte d'Ivoire, où il y a des studios et de l'argent. Ils y enregistrent Mandjou, treize minutes magnifiques. Puis c'est Paris."},
      {p: "Mory Kanté y arrive aussi, avec sa kora. Il a une idée un peu folle : la brancher sur une boîte à rythmes. Cela donnera, plus tard, Yéké Yéké.", pic: "mory"},
      {note: "Pourquoi c'est si long ?", p: "Le griot s'adapte à la salle. S'il voit entrer quelqu'un d'important, il chante sa famille, et cette personne vient lui glisser un billet. Ça prend du temps."}
    ],
    keep: ["Dans une gare et un motel, deux orchestres rivaux inventent le grand son électrique du Mali.", "Paris va découvrir ces voix, et le reste du monde avec."]
  },
  monde: {
    when: "1985-1999", place: "Paris, Niafunké, Bamako", title: "Le fleuve coule jusqu'au Mississippi",
    here: "Niafunké, un village au bord du fleuve Niger. Un paysan pose sa houe, prend une guitare et joue trois notes qui tournent. Un Américain qui passe jurerait entendre du blues du Mississippi.",
    story: [
      {h: "Les numéros un"},
      {p: "En 1987, Yéké Yéké de Mory Kanté, un chant de mariage passé à la machine, devient le premier disque africain vendu à plus d'un million d'exemplaires en single. On le danse à Berlin et à Tel-Aviv sans comprendre un mot. La même année, Salif Keïta sort Soro, avec des synthétiseurs et une voix qui déchire tout.", pic: "mory2"},
      {h: "Le paysan bluesman"},
      {who: "Ali Farka Touré", role: "Têtu comme un âne, dit son surnom", pic: "fleuve", p: "Ses neuf frères sont morts enfants, et on l'a surnommé Farka, l'âne, pour sa résistance. Quand on lui parle du blues de John Lee Hooker, il répond que l'Américain joue une musique dont il a perdu les racines. En 1994, Talking Timbuktu, avec Ry Cooder, gagne un Grammy. Il rentre chez lui, s'occupe de ses champs de riz et devient maire."},
      {p: "Ry Cooder raconte qu'il a surtout écouté.", pic: "cooder"},
      {p: "Le bluesman américain Taj Mahal viendra jouer avec Toumani Diabaté, et dira qu'il a retrouvé sa famille.", pic: "taj"},
      {h: "La femme en colère"},
      {p: "En 1990, une jeune femme de 21 ans, Oumou Sangaré, sort une cassette, Moussolou, les femmes. Elle y chante le désir et les mariages forcés, sur un rythme de chasseurs. Son père avait quitté la maison pour une autre épouse. La cassette se vend à deux cent cinquante mille exemplaires, sans compter les copies.", pic: "oumou"},
      {p: "Toumani Diabaté, dont la famille joue depuis soixante-dix générations, publie à 22 ans un disque entier de kora seule, enregistré en un après-midi.", pic: "toumani"},
      {note: "Une erreur utile", p: "En 1996, un producteur invite des Maliens à Cuba pour jouer avec des musiciens de là-bas. Ils n'arrivent pas, à cause des visas. On enregistre quand même, avec des anciens de La Havane. Ce sera le Buena Vista Social Club."}
    ],
    keep: ["Le Mali devient une star mondiale, et le blues découvre un cousin au bord du Niger.", "Plus au nord, dans le désert, des hommes en exil ont appris la guitare entre deux guerres."]
  },
  desert: {
    when: "2000-2011", place: "Le Sahara, Tombouctou", title: "Des guitares dans le sable",
    here: "Janvier, dans le désert, au nord de Tombouctou. Il fait froid la nuit. Une scène est posée sur les dunes. Des centaines de chameaux arrivent, puis des 4x4, puis une vedette de rock anglaise.",
    story: [
      {h: "Les fils du désert"},
      {who: "Tinariwen", role: "Des soldats qui ont préféré la guitare", pic: "tinariwen", p: "Enfant, Ibrahim Ag Alhabib a vu son père touareg exécuté. Il se fabrique une guitare avec un bidon, un bâton et du fil de frein. En exil en Algérie puis en Libye, dans des camps militaires, il rencontre d'autres jeunes. Ils chantent la soif, l'exil et la révolte. Leurs cassettes passent de voiture en voiture à travers le Sahara. En 2012, ils gagnent un Grammy."},
      {p: "Le Festival au Désert, créé en 2001, ressemble aux anciennes réunions de familles nomades, avec des haut-parleurs. Robert Plant, le chanteur de Led Zeppelin, y joue en 2003.", pic: "khaira"},
      {h: "Le couple de l'Institut"},
      {p: "Amadou et Mariam se sont rencontrés à l'Institut des jeunes aveugles de Bamako. Il joue une guitare de blues, elle chante droit. En 2005, Manu Chao produit Dimanche à Bamako, où l'on entend des mariages et des klaxons. C'est l'un des disques de l'été en France.", pic: "amadou"},
      {p: "Rokia Traoré, fille de diplomate, n'est pas griotte. Elle invente ses règles, avec une vieille guitare électrique.", pic: "rokia"},
      {p: "Ballaké Sissoko et le violoncelliste français Vincent Segal enregistrent la nuit, sur un toit de Bamako. On entend les moutons.", pic: "sissoko"},
      {h: "Adieu au fleuve"},
      {p: "En mars 2006, Ali Farka Touré meurt. Son dernier disque sort quelques mois après. Le pays lui fait des funérailles nationales. Il était aussi le maire de sa ville, Niafunké, et avait payé lui-même des routes et des canaux."},
      {note: "Le blues du désert", p: "L'expression vient des magasins de disques. Les Touaregs disent plutôt assouf : la solitude, le manque, ce qu'il y a dehors, dans le noir, quand on s'éloigne du feu."}
    ],
    keep: ["Le désert prend la guitare électrique, et le monde vient l'écouter sous les étoiles.", "En janvier 2012, le festival a lieu une dernière fois. Quelques semaines plus tard, la guerre commence."]
  },
  aujourdhui: {
    when: "Depuis 2012", place: "Gao, Bamako, partout", title: "Le jour sans musique",
    here: "Nous y sommes. Gao, été 2012. Des hommes armés tiennent la ville. La musique est interdite, même les sonneries de téléphone. Ils brûlent des guitares dans la rue.",
    story: [
      {h: "Interdire le silence"},
      {p: "Des groupes djihadistes occupent le nord du pays pendant près de dix mois. Pour un pays où l'histoire se chante, interdire la musique, c'est effacer la mémoire. Des artistes fuient. La chanteuse Khaira Arby doit quitter Tombouctou.", pic: "gao"},
      {who: "Songhoy Blues", role: "Des réfugiés avec des amplis", pic: "songhoy", p: "Garba, Aliou et Oumar ont fui le nord pour Bamako. Ils portent le même nom de famille, Touré, sans être frères. Pour faire danser les déplacés de toutes les ethnies, ils montent un groupe de rock très rapide. Leur premier album s'appelle Music in Exile."},
      {h: "Des voix hautes"},
      {p: "Fatoumata Diawara a fui un mariage arrangé pour devenir actrice, puis musicienne. En 2013, elle réunit plus de quarante vedettes du pays pour une chanson de paix.", pic: "fatou"},
      {p: "Le fils d'Ali, Vieux Farka Touré, avait appris la guitare en cachette, car son père voulait lui éviter ce métier. On l'appelle aujourd'hui le Hendrix du Sahara.", pic: "vieux"},
      {p: "Au Niger voisin, Mdou Moctar a fabriqué sa première guitare avec du bois et des câbles de vélo. Ses chansons se sont répandues de téléphone en téléphone. Il a tourné en touareg son propre film inspiré de Purple Rain.", pic: "mdou"},
      {p: "Bombino, touareg lui aussi, a vu deux de ses musiciens exécutés. Il chante la paix, très vite.", pic: "bombino"},
      {h: "La suite"},
      {p: "Sidiki Diabaté, le fils de Toumani, mélange kora et pop. Toumani, lui, est mort en juillet 2024, et Amadou en avril 2025.", pic: "sidiki"},
      {note: "Une chanteuse que tu connais", p: "Aya Nakamura est née à Bamako, dans une famille de griots. Quand elle invente des mots et les fait répéter à toute la France, elle fait un très vieux métier."}
    ],
    keep: ["On a voulu faire taire le Mali. Il a joué plus fort, et plus loin.", "De Soundiata à Djadja, huit siècles de voix se passent toujours les noms."]
  }
};
