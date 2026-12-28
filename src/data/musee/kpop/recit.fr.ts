/* K-Pop, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : K-pop, Yun Sim-deok, The Kim Sisters, Shin Jung-hyeon, Kim Min-ki, Seo Taiji and Boys, SM Entertainment, H.O.T., BoA, TVXQ, Girls' Generation, Psy, Gangnam Style, BTS, Blackpink, NewJeans, Winter Sonata. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  trot: {
    when: "1926-1959", place: "Séoul, Mokpo, Las Vegas", title: "Trois sœurs et du chocolat",
    here: "Une base américaine près de Séoul, 1953. La guerre vient de finir. Trois fillettes chantent une chanson de country dont elles ne comprennent pas un mot. On les paie en chocolat et en whisky. Le whisky, leur mère l'échange contre du riz.", open: "seoul30",
    story: [
      {h: "La première tragédie"},
      {p: "La première chanson à succès du pays est un drame. En 1926, la soprano Yun Sim-deok enregistre L'Éloge de la mort, sur une valse roumaine. Quelques jours plus tard, elle disparaît en mer avec l'homme marié qu'elle aimait. Tout le pays achète le disque. Elle avait étudié le chant à Tokyo, et c'était rare pour une jeune femme de Pyongyang. On n'a jamais retrouvé les corps, et des gens jurent encore les avoir vus en Italie.", pic: "yun"},
      {p: "La Corée est alors une colonie du Japon. On n'a pas le droit de tout chanter. Un genre naît, le trot, deux temps et une voix qui tremble. En 1935, Lee Nan-young chante Les Larmes de Mokpo. On dit que c'est une chanson d'amour. Les Coréens entendent autre chose : un pays perdu. Le poste de radio est cher, alors on écoute à plusieurs, devant la boutique. Mokpo est un port du sud, d'où partent le riz et le coton vers le Japon. Il suffit de nommer la ville pour que tout le monde comprenne."},
      {p: "À partir de 1940, le pouvoir japonais oblige les Coréens à prendre un nom japonais. À l'école, on punit les enfants qui parlent leur langue. Chanter en coréen devient une manière de garder quelque chose à soi, dans sa poche.", pic: "poste"},
      {h: "La guerre"},
      {p: "De 1950 à 1953, la guerre coupe la péninsule en deux et fait des millions de morts. Séoul change quatre fois de mains. Le mari de Lee Nan-young, musicien, est emmené au Nord et n'en revient pas. Elle reste seule avec sept enfants.", pic: "guerre"},
      {who: "The Kim Sisters", role: "Elles apprennent tout", pic: "kim", p: "Lee Nan-young a une règle : pas de garçons avant 23 ans, et un nouvel instrument chaque année. Sue, Aija et leur cousine Mia apprennent des chansons américaines à l'oreille et finissent par jouer d'une vingtaine d'instruments. En 1959, elles partent pour Las Vegas. Elles passeront plus de vingt fois au Ed Sullivan Show, l'émission qui a lancé les Beatles en Amérique. Elles arrivent en Amérique avec un contrat de quatre semaines. Elles resteront."},
      {p: "Elles posent avec Dean Martin et mangent mal : le kimchi leur manque. On peut apprendre la batterie, le banjo et la cornemuse, et pleurer pour un plat de chou.", pic: "martin"},
      {h: "L'école des bases"},
      {p: "Les clubs de l'armée américaine paient bien, mais il faut passer une audition devant un jury et des notes. Rester bon ou perdre sa place. Presque tous les musiciens coréens des vingt années suivantes sortiront de là. Garde l'image : le jury, la note, le classement. On y joue du jazz, de la country et du rock pour des soldats qui ont le mal du pays. On est payé en dollars, et l'on mange chaud."},
      {note: "Trot, comme fox-trot", p: "Le mot vient de la danse. Le trot est aujourd'hui la musique des grands-parents, des camions et des marchés. Il fait aussi des triomphes à la télévision. Des enfants de dix ans y battent maintenant des professionnels, sous les larmes du jury."}
    ],
    keep: ["La pop coréenne naît entre deux occupations, dans les larmes et les clubs militaires.", "Des jeunes gens entendent là-bas une guitare électrique. Le pouvoir n'aime pas ça."],
    next: "En 1961, des chars roulent sur le pont du fleuve Han, avant l'aube. Un général promet de l'ordre et du travail. Pendant ce temps, dans les clubs des soldats, un orphelin pas très grand branche une guitare électrique. L'ordre et la guitare vont se rencontrer."
  },
  folk: {
    when: "1960-1991", place: "Séoul", title: "Les ciseaux de la police",
    here: "Séoul, 1973. Un policier arrête un étudiant dans la rue, sort des ciseaux et lui coupe les cheveux sur place. Un peu plus loin, un autre mesure avec une règle la distance entre un genou et une jupe.", open: "vendeur",
    story: [
      {p: "Les deux jeunes gens rentrent chez eux, l'un avec un trou dans les cheveux, l'autre avec une amende. Le soir, dans un café, on leur prête une guitare. On rit un peu, à voix basse."},
      {h: "Obéir en musique"},
      {p: "Le général Park Chung-hee a pris le pouvoir en 1961. Le pays se construit à toute vitesse, et se tait. Chaque disque doit être approuvé par la censure. Sur chaque album, il faut même une chanson saine, pleine d'usines et de bons sentiments. On a faim, on travaille douze heures par jour, et l'on chante en chœur des airs qui disent que tout va bien.", pic: "park"},
      {h: "Le parrain du rock"},
      {p: "Shin Jung-hyeon a appris la guitare tout seul et joué pour les soldats américains sous le nom de Jackie Shin. Il invente un rock coréen étrange et superbe. Un jour, on lui demande une chanson à la gloire du président. Il refuse, et compose à la place dix minutes sur la beauté des montagnes et des rivières. En 1975, on l'arrête. Il est battu, enfermé, et interdit de musique pendant des années. On l'appelle aujourd'hui le parrain du rock coréen, et une grande marque américaine lui a fabriqué une guitare à son nom."},
      {h: "Rosée du matin"},
      {who: "Kim Min-ki", role: "Une chanson douce que l'on a eue peur d'entendre", pic: "journal", p: "En 1971, un étudiant des Beaux-Arts écrit Rosée du matin. Elle ne parle que d'aube, de colline et de courage. Elle est d'abord primée, puis interdite. Les étudiants la chantent face aux matraques pendant quinze ans. Lui disparaît des radios, travaille à la mine et à l'usine, et ouvrira plus tard un petit théâtre où débuteront des vedettes de cinéma. Il disait qu'il n'avait pas voulu écrire un hymne. Cela ne dépendait déjà plus de lui."},
      {p: "Au bout de la rue, dans un quartier de rizières appelé Gangnam, on construit des tours. Les terrains n'y valent alors presque rien. Retiens ce nom, il reviendra à cheval."},
      {p: "Les années 1980 ont aussi leur roi, Cho Yong-pil. Il chante le trot, le rock, la ballade et la chanson pour enfants, et toutes les générations le connaissent. Des jeunes filles crient au premier rang et l'appellent grand frère. On n'a pas encore de mot pour elles."},
      {h: "Vers les Jeux"},
      {p: "En juin 1987, des millions de personnes descendent dans la rue. La dictature recule. L'année suivante, Séoul accueille les Jeux olympiques. Le régime qui coupait les cheveux doit maintenant sourire aux touristes."},
      {p: "Kim Wan-sun, 17 ans, danse comme à la télévision américaine. Sa tante, qui la dirige, lui a fait répéter pendant trois ans avant de la montrer. Personne n'appelle encore cela une trainee. On la trouve trop sexy, on limite ses passages à l'écran, et toutes les écolières l'imitent.", pic: "wansun"},
      {note: "1996, la fin des tampons", p: "La censure préalable des disques n'a été abolie qu'en 1996. Un groupe de rap et ses fans y sont pour beaucoup, et tu vas les rencontrer."}
    ],
    keep: ["Pendant trente ans, chanter coréen et libre a été un risque.", "Le pays respire enfin. Un samedi soir, trois garçons entrent dans un studio de télévision."],
    next: "Le pays peut voter, voyager et regarder la télévision par satellite. Les adolescents, eux, étudient jusqu'à minuit et n'ont rien qui leur ressemble. Trois garçons répètent des pas de danse dans une salle de sport. L'un d'eux a une idée et une très mauvaise note en route."
  },
  taiji: {
    when: "1992-1998", place: "Séoul", title: "La plus mauvaise note",
    here: "Séoul, 11 avril 1992, un concours de télévision. Trois garçons en vêtements trop larges mélangent rap, guitare métal et danse. Le jury soupire. Ils ont la plus mauvaise note de la soirée. Le lundi, dans les écoles, on ne parle que d'eux.", open: "soo",
    story: [
      {h: "Nan Arayo"},
      {who: "Seo Taiji and Boys", role: "Le président de la culture", pic: "taiji", p: "Seo Taiji a quitté le lycée à 17 ans et joué de la basse dans un groupe de métal. Leur premier titre reste numéro un pendant des mois. Ils rappent en coréen, attaquent l'école qui broie les enfants, demandent la réunification. Quand la censure refuse une chanson, ils la publient sans paroles. Les fans s'en mêlent, et la loi change. En 1996, au sommet, ils s'arrêtent. Leur dernier message est une conférence de presse en larmes. Des lycéennes campent devant la maison de Seo Taiji pendant des jours. On n'avait jamais vu cela pour un chanteur."},
      {h: "Trois maisons"},
      {p: "Un ancien chanteur, Lee Soo-man, a étudié en Californie au moment où naissait MTV. En 1995, il fonde SM. Sa question est celle d'un ingénieur : peut-on fabriquer une vedette ? Il interroge des lycéens, choisit cinq garçons, un par goût. H.O.T. sort en 1996. Il compare lui-même son travail à une technologie, avec des étapes et des plans. On trouve cela froid. Les cinq garçons, eux, font pleurer des stades."},
      {p: "L'un des danseurs de Seo Taiji, Yang Hyun-suk, crée YG, plus hip-hop. Son premier groupe échoue, le suivant décolle. Il gardera longtemps une casquette et un air de ne pas y toucher.", pic: "yg"},
      {p: "Park Jin-young, chanteur aux pantalons transparents, lance JYP. On les appellera les trois grandes. Il apprend à ses élèves à danser, à saluer et à dire merci, dans cet ordre.", pic: "jyp"},
      {p: "Face à H.O.T., il faut des rivaux : Sechs Kies. Leurs fans, en ballons blancs ou jaunes, se battent pour de vrai. On se reconnaît dans le métro à la couleur d'un sac. Un numéro de fan se garde comme un numéro de téléphone.", pic: "sechs"},
      {h: "L'or des grand-mères"},
      {p: "Fin 1997, l'économie s'effondre. Le pays doit emprunter dans l'urgence. Des millions de gens font la queue pour donner leurs bagues de mariage et leurs médailles, fondues en lingots. L'État cherche ce qu'on peut vendre au monde sans mine ni pétrole. Il regarde du côté du cinéma, des feuilletons et des chansons. Le nouveau président promet de soutenir la culture sans s'en mêler. On ouvre des écoles, on aide des festivals, et l'on finit par compter les chansons parmi les exportations, entre les bateaux et les puces."},
      {p: "Dans les caves de Hongdae, au même moment, les punks de Crying Nut braillent sur des amplis cassés. Il n'y a pas que les idoles. Leur chanson Mal Dallija, courons comme un cheval, est encore hurlée dans tous les karaokés du pays.", pic: "nut"},
      {note: "Trainee", p: "Un adolescent sélectionné pour apprendre à chanter, danser, parler anglais et sourire. Cela dure des mois, parfois sept ans. La plupart ne montent jamais sur scène. On évalue chacun tous les mois, avec une note. Cela te rappelle peut-être quelque chose."}
    ],
    keep: ["Seo Taiji libère la pop coréenne ; des entreprises la transforment en méthode.", "Le marché coréen est petit. Il faut traverser la mer."],
    next: "Séoul a des vedettes, des usines à vedettes et des dettes à rembourser. Le pays est petit, et l'on en a vite fait le tour. À l'ouest, la Chine s'ouvre. À l'est, le Japon achète des disques comme nulle part ailleurs. Il faut apprendre les langues."
  },
  hallyu: {
    when: "1999-2008", place: "Séoul, Pékin, Tokyo", title: "La vague",
    here: "Tokyo, avril 2004. À l'aéroport, des milliers de dames élégantes attendent un acteur coréen à lunettes. Certaines pleurent. Ce n'était jamais arrivé entre ces deux pays.", open: "hanoi",
    story: [
      {h: "Un mot chinois"},
      {p: "Vers 1999, des journalistes de Pékin inventent un mot pour cette mode venue de Corée : hallyu, la vague. Il ressemble au mot qui veut dire courant d'air froid. Un groupe de garçons avait joué à Pékin devant une salle comble. On les avait regardés comme on regarde la météo : cela allait passer."},
      {p: "Un feuilleton, Sonate d'hiver, amène des avions entiers de Japonaises sur l'île où s'embrassaient les héros. Jusqu'en 1998, la Corée interdisait la pop japonaise. Voilà que le Japon tombe amoureux de la coréenne. On y vend des écharpes nouées comme celle du héros, et des promenades en barque.", pic: "sonate"},
      {p: "Treize ans plus tard, un karaoké porte encore ce nom sur son enseigne. Les couples y chantent faux le générique, avec beaucoup de sincérité.", pic: "karaoke"},
      {h: "Une fille de 13 ans"},
      {p: "BoA est repérée à 11 ans en accompagnant son frère à une audition. SM mise une fortune sur elle : cours de danse, de japonais, d'anglais. En 2002, à 15 ans, elle est la première Coréenne numéro un des albums au Japon. Elle vit loin de ses parents, chez une famille d'accueil, et enregistre dans une langue qu'elle vient d'apprendre. En Corée, beaucoup d'enfants veulent soudain devenir chanteurs. Beaucoup de parents s'inquiètent."},
      {who: "Les fans", role: "Une armée très organisée", pic: "cassiopeia", p: "Pour TVXQ, cinq garçons lancés fin 2003, le club s'appelle Cassiopée et compte des centaines de milliers de membres. Chaque groupe a sa couleur. On apprend par cœur les cris à placer entre les paroles. Un concert coréen se joue à deux : la scène et la salle. Leurs débuts ont lieu au lendemain de Noël, à la télévision, entre deux vedettes confirmées."},
      {p: "Au lieu de fleurs, les fans envoient du riz, par sacs entiers, pour les plus pauvres. On photographie les sacs, avec un ruban au nom de l'idole.", pic: "riz"},
      {p: "La couleur devient un objet : le bâton lumineux. Éteints tous ensemble, ils servent aussi à bouder.", pic: "baton"},
      {p: "À Hanoï, à Bangkok, à Taipei, des stades chantent en coréen sans parler coréen. Super Junior compte treize garçons, parfois plus. On les divise en équipes, comme une petite entreprise."},
      {h: "Le prix"},
      {p: "En 2009, trois membres de TVXQ vont devant le juge. Leur contrat durait treize ans. Une partie du pays découvre les régimes, la fatigue, les téléphones confisqués. L'État imposera des contrats plus courts. Tout n'est pas réglé. Trois d'entre eux partent, deux gardent le nom, et les fans doivent choisir. Certaines ne se sont jamais réconciliées."},
      {note: "Compter en générations", p: "Les fans classent les groupes comme des familles royales. H.O.T. est de la première, TVXQ de la deuxième, BTS de la troisième. On se dispute sur les frontières. La quatrième et la cinquième sont déjà là, et l'on n'a pas fini de compter."}
    ],
    keep: ["Feuilletons, idoles et fans : la vague coréenne couvre l'Asie en moins de dix ans.", "L'Occident regarde ailleurs. Il va recevoir un cheval imaginaire en pleine figure."],
    next: "À Séoul, on a compris l'Asie. Reste le reste du monde, qui ne lit pas l'alphabet coréen et ne fait pas d'effort. Heureusement, un site américain permet depuis peu de regarder gratuitement n'importe quelle vidéo. Neuf filles se mettent en ligne, au centimètre près."
  },
  gangnam: {
    when: "2009-2016", place: "Séoul, Paris, partout", title: "Le cheval invisible",
    here: "15 juillet 2012. Un chanteur de 34 ans, un peu rond, en smoking bleu, met en ligne un clip. Il fait semblant de monter à cheval dans un parking. Il pense faire rire son pays.", open: "copenhague",
    story: [
      {h: "Neuf filles"},
      {who: "Girls' Generation", role: "Au même angle", pic: "snsd", p: "En janvier 2009, Gee reste neuf semaines numéro un d'une émission de télévision. Neuf filles, des jeans de couleur, un refrain qui répète quatre lettres. Certaines ont répété pendant sept ans avant leurs débuts. On étudie leur synchronisation comme celle d'un ballet. Elles ont appris à sourire, à tomber, à se relever au même temps. Si l'une se trompe d'un demi-temps, toute la ligne se casse."},
      {p: "L'une des recettes : des chansons écrites en Suède, des danses réglées aux États-Unis ou au Japon, un clip tourné à Séoul. On fabrique une chanson comme une voiture, avec des pièces venues de partout, et l'on vérifie longtemps le bruit de la portière.", pic: "snsd2"},
      {p: "À chaque groupe son océan. Celui-ci est rose. Avant l'heure du concert, on répète même les vagues dans la file d'attente.", pic: "rose"},
      {p: "Les anciens tiennent aussi. Shinhwa, débuts en 1998, se bat devant les juges pour récupérer son propre nom, et danse encore ensemble à trente ans passés.", pic: "shinhwa"},
      {h: "Devant le Louvre"},
      {p: "En mai 2011, des centaines de fans dansent devant la pyramide du Louvre pour réclamer une date de plus. Les places du Zénith étaient parties en un quart d'heure. Les journaux français découvrent, un peu étonnés, qu'ils avaient raté quelque chose. On finit par ajouter une deuxième soirée."},
      {h: "Gangnam Style"},
      {p: "Psy n'a pas le physique des idoles, et s'en amuse. Il a été arrêté pour cannabis, a fait deux fois son service militaire, et connaît bien les nouveaux riches de Gangnam, les anciennes rizières. Sa chanson se moque d'eux. Il croyait sa carrière plutôt derrière lui.", pic: "psy"},
      {p: "Le monde ne comprend pas les paroles et s'en fiche. On galope dans les mariages, les stades et les prisons. Le secrétaire général des Nations unies, coréen lui aussi, s'y essaie devant les caméras. Il n'est pas mauvais.", pic: "pax"},
      {p: "En décembre 2012, c'est la première vidéo de l'histoire à dépasser un milliard de vues. YouTube devra refaire son compteur, qui n'avait pas prévu si grand. L'auteur, lui, raconte qu'il a eu très peur de la chanson suivante."},
      {h: "Sept garçons sans argent"},
      {p: "En juin 2013, une petite maison presque en faillite lance un groupe de rap : BTS. Ils dorment tous dans la même chambre. Les grandes chaînes les ignorent. Alors ils parlent directement aux gens, en ligne, tous les jours, de leurs doutes et de leurs devoirs. Leur première récompense les fait pleurer si fort que l'on n'entend pas le discours."},
      {p: "Pour les suivants, tout est filmé, même l'examen d'entrée. Les spectateurs votent, et des carrières se décident un vendredi soir. On apprendra plus tard que, dans une émission célèbre, les votes étaient truqués. Le producteur ira en prison.", pic: "redcarpet"},
      {note: "Le comeback", p: "En Corée, chaque nouvelle sortie s'appelle un retour, même si l'on est parti trois mois. Nouvelle couleur de cheveux, nouveau costume, nouvelle histoire."}
    ],
    keep: ["Un clip pour rire ouvre la porte ; des centaines d'artistes formés pendant des années s'y engouffrent.", "BTS a maintenant une armée. C'est d'ailleurs son nom."],
    next: "La Corée a maintenant une chanson que tout le monde connaît, et l'on pense que cela suffira. On se trompe d'histoire. Les sept garçons de la petite chambre ont économisé, écrit, répété. Leur public ne galope pas. Il lit leurs textes, stylo en main."
  },
  aujourdhui: {
    when: "Depuis 2017", place: "Los Angeles, Séoul, ton téléphone", title: "L'armée violette",
    here: "Nous y sommes. Las Vegas, mai 2017. Un prix attribué par les votes en ligne revenait chaque année à Justin Bieber. Cette fois, sept Coréens montent le chercher. Une partie de la salle se demande qui c'est. L'autre hurle.", open: "blackpink",
    story: [
      {h: "BTS"},
      {who: "BTS", role: "Sept, et des millions", pic: "bts", p: "En août 2020, en pleine pandémie, Dynamite est numéro un aux États-Unis, une première pour un groupe coréen. Ils parlent à la tribune des Nations unies. Leurs fans, l'ARMY, traduisent chaque mot en quarante langues, votent, donnent, corrigent les journalistes. À partir de fin 2022, tous partent au service militaire, l'un après l'autre. Le groupe s'est retrouvé en 2026. Leur chef de troupe, RM, avait appris l'anglais en regardant la série Friends. Il explique aux Nations unies qu'il faut commencer par dire son nom et raconter son histoire."},
      {p: "Les prix coréens, eux, les avaient repérés plus tôt. On avait mis des années à leur céder une bonne place.", pic: "bts2"},
      {p: "Même leurs doudous ont une biographie. On les dessine avec eux, et chacun a son caractère.", pic: "jouets"},
      {h: "Les filles d'abord"},
      {p: "Blackpink, quatre voix et des vêtements de défilé, est tête d'affiche de Coachella en 2023. Fin 2024, Rosé chante avec Bruno Mars le nom d'un jeu à boire coréen, APT., et le monde entier apprend à le prononcer. On joue les deux syllabes avec les mains, et l'on boit si l'on perd."},
      {p: "Red Velvet cache des accords de jazz sous le sucre. On peut écouter leurs disques en oubliant complètement la chorégraphie, et c'est un compliment.", pic: "rv"},
      {p: "NewJeans remet en 2022 des sons simples et des couettes. Puis le groupe se retrouve au milieu d'une guerre entre patrons, portée au tribunal. Tout le monde connaît les chansons. Peu de gens comprennent encore les papiers.", pic: "newjeans"},
      {h: "La face cachée"},
      {p: "La fin de l'année 2017 a été terrible. Jonghyun, du groupe SHINee, est mort à 27 ans, et d'autres après lui. Les fans ont demandé des comptes. On parle désormais de santé mentale, de repos et de haine en ligne. Si tu vas mal un jour, parles-en à quelqu'un, vraiment. Une loi, des lignes d'écoute, des pauses obligatoires : les choses avancent, trop lentement."},
      {p: "Les anciens métiers changent, eux aussi. On trouve maintenant des idoles qui écrivent, qui produisent et qui relisent leur contrat. Des membres de groupes célèbres montent leur propre maison. Le jury est toujours là, mais on commence à lui poser des questions."},
      {h: "Sans visage"},
      {p: "En 2025, un dessin animé, KPop Demon Hunters, met en tête des classements du monde entier un groupe qui n'existe pas. Les voix, elles, sont bien réelles. L'une des chanteuses avait été trainee pendant dix ans, sans jamais débuter. En 2026, leur chanson Golden reçoit un Oscar. Trois femmes derrière un micro, et des enfants du monde entier qui connaissent le refrain."},
      {p: "Et la Corée ne tient pas dans un seul mot : à Séoul, Hyukoh joue du rock avec des guitares rêveuses. Dans les caves de Hongdae, on casse toujours des amplis.", pic: "hyukoh"},
      {note: "Le K est-il encore coréen ?", p: "On monte maintenant des groupes au Japon ou à Los Angeles avec la même méthode, sans un seul membre coréen. Les fans en discutent chaque semaine. Trois fillettes payées en chocolat auraient sûrement un avis."}
    ],
    keep: ["La K-pop est devenue une langue mondiale, avec sa beauté, sa rigueur et ses blessures.", "Trois sœurs payées en chocolat avaient déjà tout compris : il faut savoir tout faire."]
  }
};
