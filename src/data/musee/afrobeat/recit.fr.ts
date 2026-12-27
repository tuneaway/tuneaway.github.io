/* Afrobeat, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Fela Kuti, Kalakuta Republic, Funmilayo Ransome-Kuti, Tony Allen, E. T. Mensah, Highlife, FESTAC 77, Femi Kuti, Seun Kuti, Antibalas, Fela! (comédie musicale), Burna Boy, Wizkid, Tems, Rema, Angélique Kidjo, Manu Dibango. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  highlife: {
    when: "1920-1959", place: "Accra et Lagos", title: "La grande vie, vue du trottoir",
    here: "Accra, dans les années 1920. Devant un club chic, des messieurs en haut-de-forme entrent danser. Sur le trottoir, ceux qui n'ont pas les moyens écoutent par la fenêtre. Ils appellent ça la high life, la grande vie.",
    story: [
      {h: "Des valses et des palmiers"},
      {p: "Dans les ports du Ghana et du Nigeria, tout se mélange. Les fanfares militaires laissent leurs trompettes. Les marins apportent des guitares et une façon de les pincer à deux doigts. Au bar, on joue en buvant du vin de palme. Dans les beaux clubs, les orchestres jouent des valses pour les colons, puis glissent des airs du pays. Le public se réveille."},
      {who: "E. T. Mensah", role: "Pharmacien le jour, roi du highlife la nuit", pic: "nkrumah", p: "Avec son groupe, les Tempos, il réduit l'orchestre, ajoute des rythmes de Cuba et du swing, et parcourt toute l'Afrique de l'Ouest. En 1956, Louis Armstrong vient à Accra et joue avec lui. Des dizaines de milliers de personnes l'attendent."},
      {p: "Un tambour se glisse partout : le tambour parlant. On le serre sous le bras, et sa voix monte et descend comme celle d'une phrase. Dans une langue comme le yoruba, où la hauteur du son change le sens des mots, il peut vraiment dire quelque chose.", pic: "talking"},
      {h: "Le premier pays libre"},
      {p: "Le 6 mars 1957, le Ghana devient indépendant, avec Kwame Nkrumah à sa tête. Le highlife est la musique de la fête. Trois ans plus tard, ce sera le tour du Nigeria."},
      {note: "Highlife, au juste", p: "Des guitares claires qui s'entrelacent, des cuivres, un balancement souple. C'est une musique de bal, faite pour les couples. Presque toute la musique moderne d'Afrique de l'Ouest en descend."},
      {p: "À Abeokuta, une famille nigériane pose pour une photo. Le père est pasteur et directeur d'école. La mère organise les femmes contre les impôts injustes. Leur fils Fela a 2 ans.", pic: "famille"}
    ],
    keep: ["Le highlife mêle fanfares, guitares de marins et rythmes locaux, et accompagne les indépendances.", "Dans une famille de rebelles, un petit garçon apprend le piano."]
  },
  lagos: {
    when: "1960-1968", place: "Londres et Lagos", title: "L'étudiant qui devait être médecin",
    here: "Londres, 1958. Un jeune Nigérian débarque pour étudier la médecine. Sa famille y tient beaucoup. Il s'inscrit dans une école de musique.",
    story: [
      {h: "Trompette et jazz"},
      {p: "Fela Ransome-Kuti étudie Bach la journée et joue du jazz la nuit. Rentré à Lagos en 1963, il travaille à la radio et monte un groupe de highlife mélangé au jazz. Il appelle ça highlife-jazz. Le public s'ennuie un peu."},
      {who: "Tony Allen", role: "Un électricien qui joue comme quatre", pic: "tonyallen", p: "Il a appris la batterie tout seul, en travaillant dans une radio et en étudiant des articles d'un batteur américain. En 1964, Fela lui fait passer un essai. Il lui demande où il a appris à jouer comme ça. Ses deux mains et ses deux pieds semblent mener quatre conversations. Ils resteront ensemble une quinzaine d'années."},
      {h: "La mère"},
      {p: "Funmilayo Ransome-Kuti a fait plier un roi local en rassemblant des milliers de vendeuses de marché devant son palais. Elle a voyagé en Chine et rencontré Mao. On dit qu'elle a été la première Nigériane à conduire une voiture. Fela dira toute sa vie que personne ne l'a marqué davantage.", pic: "funmilayo"},
      {h: "Un continent qui se parle"},
      {p: "La Sud-Africaine Miriam Makeba, bannie de son pays, chante partout l'Afrique libre. Au même moment, le son de James Brown arrive en Afrique de l'Ouest et balaie tout. À Lagos, le public veut du soul. Fela sent qu'il est en train de perdre. Il lui faut un voyage, une rencontre, et un autre nom pour sa musique.", pic: "makeba"},
      {note: "La guerre du Biafra", p: "De 1967 à 1970, le Nigeria se déchire. L'est du pays veut son indépendance. La guerre et la famine tuent plus d'un million de personnes. Beaucoup de musiciens de highlife, originaires de l'est, quittent Lagos. Une place se libère."}
    ],
    keep: ["Fela a le jazz, Tony Allen a le rythme, mais il leur manque une raison de jouer.", "Elle les attend en Californie, dans la bibliothèque d'une jeune femme."]
  },
  kalakuta: {
    when: "1969-1976", place: "Los Angeles et Lagos", title: "La république dans la cour",
    here: "Los Angeles, 1969. Fela et ses musiciens n'ont plus d'argent ni de papiers en règle. Il habite chez une jeune femme, Sandra Smith. Un soir, elle lui demande de quoi parlent ses chansons. D'une soupe, répond-il.",
    story: [
      {h: "Une leçon d'histoire"},
      {p: "Sandra a milité avec les Black Panthers. Elle lui fait lire Malcolm X. Fela découvre en Amérique qu'il ne connaît rien de l'histoire de l'Afrique. Il a honte, puis il se met au travail. Il écrit un morceau qui ne ressemble plus à du highlife, ni à du soul."},
      {p: "Les Panthers demandaient le respect et la fin des violences de la police. Le vocabulaire va traverser l'océan.", pic: "panthers"},
      {h: "Le mode d'emploi"},
      {p: "De retour à Lagos, le groupe s'appelle Africa 70. La recette ne bougera plus. Une guitare répète trois notes. La basse répond. Tony Allen tisse le rythme. Les cuivres entrent d'un coup. Et la voix n'arrive qu'à la moitié du morceau, en pidgin, l'anglais de la rue, pour que toute l'Afrique de l'Ouest comprenne."},
      {p: "Le batteur anglais Ginger Baker traverse le Sahara en Land Rover pour venir jouer avec eux.", pic: "baker"},
      {who: "Fela Kuti", role: "Il change de nom et de règles", pic: "fela", p: "Il remplace Ransome, un nom qu'il dit d'esclave, par Anikulapo : celui qui porte la mort dans sa poche. Il appelle sa maison la république de Kalakuta et la déclare indépendante. Cent personnes y vivent. En face, son club, le Shrine. Il y a la musique, l'herbe, des femmes nombreuses qui chantent et dansent, et des règles qui l'arrangent surtout lui."},
      {p: "À Paris, le Camerounais Manu Dibango enregistre en 1972 une face B, Soul Makossa, qui fait danser New York. Son refrain sera repris par Michael Jackson.", pic: "dibango"},
      {note: "Expensive Shit", p: "La police glisse un joint chez Fela pour l'arrêter. Il l'avale. On l'enferme en attendant la preuve, si l'on peut dire. Il s'en sort, et en fait un disque de treize minutes."}
    ],
    keep: ["L'afrobeat, c'est le highlife, le jazz, le funk et la politique, joués très longtemps.", "Chaque disque se moque un peu plus de l'armée. Elle écoute aussi."]
  },
  combat: {
    when: "1977-1997", place: "Lagos", title: "Le jour où l'on a brûlé la maison",
    here: "Lagos, 18 février 1977. Un millier de soldats encerclent une maison jaune. La musique s'arrête.",
    story: [
      {h: "Zombie"},
      {p: "Quelques mois plus tôt, Fela a sorti Zombie. Il y compare les soldats à des morts-vivants qui ne marchent, ne tournent et ne tuent que si on leur dit. Dans la rue, les enfants se mettent à marcher comme eux en riant."},
      {p: "L'armée brûle la maison, les bandes et les instruments. On bat les gens, on viole des femmes. La mère de Fela, 76 ans, est jetée par une fenêtre. Elle meurt l'année suivante. L'enquête officielle conclut à la faute d'un soldat inconnu. Il en fait une chanson, Unknown Soldier."},
      {who: "Un cercueil pour le général", role: "La réponse de Fela", pic: "obasanjo", p: "Il porte un cercueil jusqu'à la caserne du général Obasanjo, le chef de l'État, et le dépose à la porte. Il le chante aussi, dans Coffin for Head of State. En 1978, il épouse vingt-sept de ses chanteuses et danseuses en une seule cérémonie."},
      {h: "La prison"},
      {p: "En 1984, le régime du général Buhari l'enferme vingt mois pour une histoire de devises. Il sort amaigri et aussi têtu. Au total, il a été arrêté environ deux cents fois.", pic: "buhari"},
      {p: "Pendant ce temps, King Sunny Adé fait tourner le monde avec la juju, une musique douce de guitares et de tambours parlants. Un label anglais espère en faire le nouveau Bob Marley.", pic: "ade"},
      {h: "Le stade"},
      {p: "Fela meurt le 2 août 1997, des suites du sida. Son frère, ancien ministre de la Santé, le dit publiquement, ce qui est rare et courageux. Plus d'un million de personnes accompagnent le corps à travers Lagos."},
      {note: "Pourquoi il ne rejouait pas ses tubes", p: "Une fois un morceau enregistré, Fela refusait de le jouer sur scène. Le public devait venir écouter les nouveaux. Ses maisons de disques en pleuraient."}
    ],
    keep: ["Fela a payé ses chansons de sa maison, de sa mère et de ses os, sans jamais se taire.", "Il laisse des dizaines de disques, et des enfants qui ont un saxophone."]
  },
  monde: {
    when: "1998-2010", place: "Lagos, Brooklyn, Londres", title: "Les fils, les cousins et Broadway",
    here: "Brooklyn, 1998. Une dizaine de musiciens, Latinos, Noirs, Blancs, jouent serrés dans une petite salle. Ils n'ont jamais mis les pieds au Nigeria. Ils jouent des morceaux de vingt minutes, à fond.",
    story: [
      {h: "Les héritiers"},
      {who: "Femi Kuti", role: "L'aîné, discipliné", pic: "femi", p: "Il jouait déjà dans l'orchestre de son père. Il raccourcit les morceaux et refuse l'herbe et l'alcool sur scène. Avec sa sœur Yeni, il rebâtit le Shrine à Lagos, plus grand. On y entre presque pour rien, et on y danse tous les dimanches."},
      {p: "Le cadet, Seun, jouait à 9 ans en première partie de Fela. À la mort de celui-ci, il a 14 ans. Il prend la tête de son dernier orchestre, Egypt 80, avec des musiciens qui ont l'âge d'être ses grands-pères.", pic: "seun"},
      {h: "Sans passeport"},
      {p: "Le groupe de Brooklyn s'appelle Antibalas, pare-balles en espagnol. Après lui, on monte des orchestres d'afrobeat au Japon, en France, au Brésil, en Australie."},
      {p: "Tony Allen, installé près de Paris, joue avec tout le monde. Damon Albarn, le chanteur de Blur, l'invite dans plusieurs groupes. Brian Eno dit de lui que c'est peut-être le plus grand batteur ayant jamais vécu.", pic: "rocket"},
      {p: "Dans les années 1970, l'Américain Roy Ayers était venu jouer avec Fela. Ses disques sont maintenant pillés par les rappeurs, et l'afrobeat avec.", pic: "ayers"},
      {p: "La Béninoise Angélique Kidjo chante en fon, en yoruba, en français et en anglais, et rafle des Grammy Awards.", pic: "kidjo"},
      {h: "Sur les planches"},
      {p: "En novembre 2009, une comédie musicale appelée simplement Fela! ouvre à Broadway. Des touristes en chemise blanche apprennent à bouger les hanches. Le spectacle gagne trois Tony Awards, puis part jouer à Lagos. La musique de Lagos est rentrée chez elle."},
      {note: "Quatre pour un", p: "Quand Tony Allen a quitté Fela, vers 1979, on raconte qu'il a fallu quatre batteurs pour faire le même travail."}
    ],
    keep: ["L'afrobeat devient un langage que des musiciens du monde entier apprennent à parler.", "À Lagos, une nouvelle génération a grandi avec ces disques et avec le rap. Elle prépare autre chose."]
  },
  aujourdhui: {
    when: "Depuis 2011", place: "Lagos et Londres", title: "Un petit s qui change tout",
    here: "Nous y sommes. Lagos, plus de quinze millions d'habitants, des embouteillages qui durent des heures. Dans chaque minibus jaune, un haut-parleur. On n'y joue plus des morceaux de vingt minutes.",
    story: [
      {h: "Afrobeats, avec un s"},
      {p: "Ne confonds pas. L'afrobeat, c'est l'orchestre de Fela. Les afrobeats, au pluriel, c'est la pop du Nigeria et du Ghana d'aujourd'hui, faite sur ordinateur : légère, dansante, sucrée. Le nom a été popularisé par un DJ de Londres vers 2011. Beaucoup de Nigérians ne l'aiment pas."},
      {who: "Burna Boy", role: "Son grand-père travaillait pour Fela", pic: "burna", p: "Benson Idonije a été le premier manager de Fela. Son petit-fils mêle reggae, rap et afrobeat, et se dit géant d'Afrique. En 2021, il gagne un Grammy. En 2023, il est le premier artiste africain à remplir seul un stade à Londres."},
      {p: "Wizkid chante avec Drake sur One Dance, numéro un dans une quinzaine de pays en 2016. Davido remplit des arènes.", pic: "davido"},
      {p: "La voix grave de Tems, sur Essence, fait entrer pour la première fois une chanson nigériane dans le grand classement américain. En 2023, elle gagne un Grammy.", pic: "tems"},
      {p: "Rema, avec Calm Down, dépasse le milliard d'écoutes.", pic: "rema"},
      {p: "Et Ayra Starr a commencé en chantant des reprises sur Instagram, avec l'accord inquiet de sa mère.", pic: "ayra"},
      {h: "Et les orchestres ?"},
      {p: "À Londres, des enfants d'immigrés font revenir les cuivres. Kokoroko joue un highlife de brume, et une ballade postée sur Internet fait des dizaines de millions d'écoutes.", pic: "kokoroko"},
      {p: "Chaque octobre, à Lagos, une semaine de concerts, la Felabration, fête l'anniversaire de Fela. Le vieux Shrine ne dort pas.", pic: "felabration"},
      {p: "Tony Allen est mort à Paris le 30 avril 2020. En février de la même année sortait encore un disque avec sa batterie."},
      {note: "Fela aurait-il aimé ?", p: "On se dispute à Lagos sur le sujet. La pop d'aujourd'hui parle d'amour et d'argent plus que des généraux. Mais en 2020, quand les jeunes ont manifesté contre les violences policières, c'est aussi du Fela que l'on chantait."}
    ],
    keep: ["L'afrobeat a donné ses rythmes et sa fierté à une pop qui fait danser la planète.", "L'orchestre de Fela joue toujours. Prévois du temps, les morceaux sont longs."]
  }
};
