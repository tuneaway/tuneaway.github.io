/* La French Touch, racontée (français). Faits relus le 27/12/2026 sur Wikipédia (en, fr) : French house, French touch, Cerrone, Disco Demolition Night, Frankie Knuckles, Belleville Three, Roland TB-303,
   Laurent Garnier, Rex Club, Le Palace, Free party, Techno Parade, Motorbass, Cassius, Daft Punk, Air, Music Sounds Better with You, Alive 2007, Ed Banger Records, Justice, DJ Mehdi, Kavinsky, Random Access Memories ;
   DJ Mag et Mixmag (chambre de Thomas Bangalter), Euronews et ministère de la Culture (patrimoine, décembre 2025). Aucune citation inventée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  disco: {
    when: "1976-1982", place: "Paris et New York", title: "Une fête, puis un silence",
    here: "La fin des années soixante-dix. Le disco règne sur le monde entier, et une partie de cette musique est fabriquée en France, par des gens dont on a un peu oublié le nom.",
    story: [
      {h: "La France sait faire danser"},
      {p: "On imagine souvent que la musique électronique française est tombée du ciel vers 1997. En réalité, tout commence vingt ans plus tôt, avec une boule à facettes. Le disco est né dans les clubs noirs, latinos et gays de New York. Sa recette est simple : une grosse caisse qui frappe chaque temps, sans jamais s'arrêter, et par-dessus des violons, une basse, de la joie.", pic: "boule"},
      {who: "Cerrone", role: "Batteur et producteur, né en 1952 près de Paris", pic: "cerrone", p: "En 1976, il enregistre à Londres Love in C Minor, un morceau de seize minutes où la batterie passe devant tout le monde. L'année suivante, avec Supernature, il ajoute des synthétiseurs glacés. Il en vendra huit millions. Un Français vient de prouver qu'on peut faire danser l'Amérique sans venir d'Amérique."},
      {p: "Au même moment, l'Italien Giorgio Moroder, installé à Munich, remplace l'orchestre par des machines pour la voix de Donna Summer. Et à Paris, Jean-Michel Jarre fait entrer le synthétiseur dans tous les salons. Les enfants qui grandissent dans ces maisons ne l'oublieront pas.", pic: "moroder"},
      {h: "Le Palace"},
      {p: "En mars 1978, un vieux théâtre parisien rouvre en boîte de nuit géante, sur le modèle du Studio 54 de New York. Au Palace, on croise des stars, des étudiants et des inconnus déguisés, sur la même piste. Paris découvre que danser peut être un art de vivre.", pic: "palace"},
      {note: "La nuit où l'on a brûlé le disco", p: "Le 12 juillet 1979, un animateur de radio invite les gens à apporter leurs disques de disco dans un stade de baseball de Chicago, pour les faire exploser entre deux matchs. Cinquante mille personnes viennent, et la soirée finit en émeute. Beaucoup y voient aussi une haine des Noirs et des gays, dont c'était la musique.", pic: "stade"},
      {p: "En quelques mois, les maisons de disques tournent la page. Le mot disco devient presque une insulte. Mais les disques, eux, sont toujours là, dans les cartons des vide-greniers. Ils attendent."}
    ],
    keep: ["Dans les années soixante-dix, la France participe déjà à la grande fête du disco.", "Le disco passe de mode d'un coup : ses vieux vinyles deviendront le trésor caché de la French Touch."]
  },
  usa: {
    when: "Années 1980", place: "Chicago et Detroit", title: "Deux villes, deux machines",
    here: "Les États-Unis, dans les années quatre-vingt. Le disco est officiellement mort. Mais à Chicago et à Detroit, des jeunes musiciens noirs sont en train de le ressusciter avec des machines d'occasion.",
    story: [
      {h: "Chicago : la maison"},
      {p: "Un ancien entrepôt, dans une zone industrielle. Le club s'appelle le Warehouse, l'entrepôt. On y danse jusqu'au matin, surtout entre garçons noirs et gays. Le DJ vient de New York. Il aime trop le disco pour l'abandonner."},
      {who: "Frankie Knuckles", role: "DJ, le parrain de la house, 1955-2014", pic: "knuckles", p: "Comme il ne sort presque plus de nouveaux disques de disco, il transforme les anciens. Il allonge les passages où tout le monde lève les bras, et il renforce le rythme avec une boîte à rythmes. Les clients demandent aux disquaires la musique du Warehouse. On raccourcit : la musique « house »."},
      {p: "La house garde le cœur battant du disco, mais elle enlève l'orchestre. Une machine, une boucle, une voix d'église. N'importe qui peut la fabriquer dans sa chambre. Retiens bien cette idée : c'est elle qui va traverser l'Atlantique.", pic: "platines"},
      {h: "Detroit : le futur"},
      {p: "À quelques heures de route, Detroit était la capitale de l'automobile. Les usines ferment, la ville se vide. Trois lycéens noirs de la banlieue, Juan Atkins, Derrick May et Kevin Saunderson, écoutent aussi bien le funk américain que les robots allemands de Kraftwerk. Ils en tirent une musique plus froide, plus mentale, tournée vers demain : la techno.", pic: "detroit"},
      {who: "Juan Atkins", role: "Musicien, pionnier de la techno, 1962-2026", pic: "atkins", p: "Avec Derrick May et Kevin Saunderson, ses amis du lycée de Belleville, il transforme le bruit d'une ville en panne en musique du futur. L'Amérique n'y prête guère attention. L'Europe, elle, va en tomber amoureuse."},
      {note: "L'échec le plus utile du siècle", p: "En 1981, la marque japonaise Roland vend une petite boîte argentée censée remplacer le bassiste. Le son est si peu réaliste que personne n'en veut, et elle disparaît des magasins en 1984. Les jeunes producteurs la rachètent pour trois fois rien, tournent les boutons dans tous les sens, et découvrent un son qui n'existait pas.", pic: "tb303"}
    ],
    keep: ["La house de Chicago et la techno de Detroit réinventent la danse avec des machines bon marché.", "Leur pays les ignore. C'est en Europe, et d'abord en Angleterre, que tout va exploser."]
  },
  rave: {
    when: "1987-1995", place: "Manchester, puis Paris", title: "Paris apprend la nuit",
    here: "La fin des années quatre-vingt. En Angleterre, la house est déjà une folie nationale. En France, on la prend encore pour un bruit de machine à laver.",
    story: [
      {h: "Un serveur à Manchester"},
      {who: "Laurent Garnier", role: "DJ, né en 1966 près de Paris", pic: "garnier", p: "Il travaille comme serveur à l'ambassade de France à Londres, puis part vivre à Manchester. En 1987, il découvre la house dans un club devenu légendaire, l'Haçienda, et se met à y jouer. Quand il rentre en France pour son service militaire, il a une seule idée en tête : faire vivre la même chose aux Parisiens."},
      {p: "Le club de Manchester ressemble à une usine peinte aux couleurs d'un panneau de travaux. Il appartient en partie à un groupe de rock, New Order. On n'y vient pas pour se montrer, comme dans les boîtes chics. On y vient pour danser, ensemble, face au DJ.", pic: "hacienda"},
      {h: "Sous le Grand Rex"},
      {p: "À Paris, un petit club sous un cinéma des Grands Boulevards ouvre sa porte : le Rex Club. De 1992 à 1994, Laurent Garnier y organise ses soirées Wake Up. Pas de dress code, pas de carré VIP : on descend l'escalier pour écouter des disques que personne d'autre ne passe à Paris.", pic: "rex"},
      {p: "Autour, un petit monde s'organise. Quelques disquaires reçoivent les nouveautés de Chicago. Radio Nova et Radio FG les passent à l'antenne. Tout le monde se connaît, tout le monde se prête des disques.", pic: "disquaire"},
      {note: "Une phrase au dos d'un blouson", p: "En 1987, un photographe de nuit donne déjà le nom « French Touch » à des soirées house au Palace. En 1991, Éric Morand, l'associé de Garnier, fait imprimer sur un blouson une phrase en anglais : nous donnons une touche française à la house. L'expression va rester."},
      {h: "La fête sous surveillance"},
      {p: "D'autres préfèrent les hangars et les champs. Les raves inquiètent : en 1995, le ministère de l'Intérieur les classe parmi les situations à hauts risques, et les préfets en interdisent beaucoup. Mais la jeunesse s'obstine. En 1998, la techno défile en plein Paris avec la première Techno Parade.", pic: "parade"}
    ],
    keep: ["Des passionnés rapportent la house d'Angleterre et la font grandir dans quelques clubs, radios et disquaires parisiens.", "Toute une génération d'adolescents a ouvert les oreilles. Elle rentre chez elle, et elle allume ses machines."]
  },
  filtre: {
    when: "1993-1997", place: "Paris", title: "La recette du son filtré",
    here: "Paris, au milieu des années quatre-vingt-dix. Pas de grand studio : une chambre, un ordinateur, un échantillonneur, et une pile de vieux disques achetés quelques francs.",
    story: [
      {h: "Voler deux secondes de soleil"},
      {p: "L'outil magique s'appelle l'échantillonneur, ou sampler. On lui fait écouter un vieux vinyle, on garde deux secondes, une guitare, un bout de violon, et il les répète à l'infini. Les rappeurs américains l'utilisent déjà. À Paris, on va s'en servir pour faire danser.", pic: "sampler"},
      {p: "Et où trouver les meilleures secondes ? Dans le disco que plus personne n'écoute. Les disques de la fête oubliée reviennent par la petite porte."},
      {h: "La tête sous l'eau"},
      {p: "Voici le geste qui change tout : le filtre. Imagine une fête dans l'appartement d'à côté. À travers le mur, tu n'entends que les basses, tout est étouffé. Puis quelqu'un ouvre la porte, et la musique t'éclate au visage. Le filtre fait exactement cela, avec un simple bouton. On ferme, on attend, on ouvre. Et toute la piste lève les bras.", pic: "table"},
      {who: "Philippe Zdar et Étienne de Crécy", role: "Motorbass, 1996", pic: "decrecy", p: "Zdar est ingénieur du son : il a travaillé sur les disques du rappeur MC Solaar. Avec son ami Étienne de Crécy, il fonde Motorbass et sort Pansoul en 1996. Des boucles, des craquements, de la chaleur. C'est l'un des premiers grands albums de house française. La même année, de Crécy signe Super Discount."},
      {p: "Le rap français compte beaucoup dans cette histoire. C'est là que Zdar et son complice Boombass, le futur duo Cassius, ont appris à découper des sons. La French Touch, c'est aussi cela : des oreilles de hip-hop au service de la danse.", pic: "solaar"},
      {note: "Une étiquette venue d'ailleurs", p: "Ces musiciens ne se voient pas comme un mouvement. Ce sont surtout les journalistes anglais, vers 1996, qui rangent tous ces disques parisiens sous le même nom : French Touch. Il faut souvent un voisin pour te dire à quoi tu ressembles."}
    ],
    keep: ["Une boucle de vieux disco, un filtre qui se ferme puis s'ouvre : voilà le son de la French Touch.", "Ces disques se fabriquent dans des chambres. L'un d'eux va bientôt faire le tour du monde."]
  },
  monde: {
    when: "1997-2001", place: "Paris et Versailles", title: "Le monde entier danse français",
    here: "Janvier 1997. Un premier album sort, signé par deux garçons de vingt-deux ans qui refusent de montrer leur visage.",
    story: [
      {h: "Deux élèves du lycée Carnot"},
      {p: "Thomas Bangalter et Guy-Manuel de Homem-Christo se rencontrent au lycée, à Paris, en 1987. Ils montent un groupe de rock, Darlin'. Un journaliste anglais le démolit : pour lui, ce n'est qu'un « daft, punky thrash », un vacarme punk et idiot. Le groupe se sépare. Les deux amis gardent l'insulte et en font leur nom : Daft Punk.", pic: "lycee"},
      {who: "Daft Punk", role: "Thomas Bangalter et Guy-Manuel de Homem-Christo, 1993-2021", pic: "daft", p: "Leur premier album s'appelle Homework, les devoirs à la maison, et ce n'est pas une blague : il est enregistré dans la chambre de Thomas. Da Funk et Around the World passent partout. En 1999, ils deviennent des robots, avec casques et gants. Plus de visages, seulement la musique."},
      {h: "La porte est ouverte"},
      {p: "Derrière eux, tout le monde passe. En janvier 1998, deux Versaillais, le duo Air, sortent Moon Safari, une musique douce et planante, qui ne fait pas danser mais flotter. En 1999, Cassius est à son tour dans les classements.", pic: "air"},
      {note: "Un tube né en club", p: "Pour un concert au Rex Club, Thomas Bangalter, Alan Braxe et Benjamin Diamond jouent autour de quelques notes de guitare prises à une chanson de Chaka Khan. En juillet 1998, sous le nom de Stardust, ils sortent Music Sounds Better with You. Le trio ne fera jamais d'autre chanson. Celle-ci dépasse les deux millions d'exemplaires.", pic: "braxe"},
      {h: "Le revers de la médaille"},
      {p: "Les maisons de disques veulent toutes leur French Touch. On colle l'étiquette sur n'importe quoi, les filtres s'ouvrent et se ferment à la chaîne, et le public se lasse. En 2001, Daft Punk a déjà changé de route avec Discovery, un album plein de couleurs, de voix robotiques et de souvenirs d'enfance.", pic: "sinclar"},
      {p: "La première vague retombe. Mais elle a laissé une chose énorme : pour la première fois, des musiciens français sont écoutés partout, sans chanter en français, et sans même se montrer."}
    ],
    keep: ["De Homework à Moon Safari, Paris devient en quelques mois une capitale mondiale de la musique.", "Trop copié, le son s'use. Il faudra une nouvelle bande pour tout casser et recommencer."]
  },
  edbanger: {
    when: "2003-2011", place: "Paris", title: "Plus fort, plus sale, plus jeune",
    here: "Paris, au début des années deux mille. La house filtrée passe dans les supermarchés. Une bande d'amis préfère le rock, le rap et la saturation.",
    story: [
      {h: "Le manager qui voulait son label"},
      {who: "Pedro Winter", role: "Fondateur d'Ed Banger, alias Busy P", pic: "winter", p: "Il est très jeune quand il devient le manager de Daft Punk. En 2003, il crée sa propre maison de disques, Ed Banger. L'esprit est celui d'une bande de copains : des soirées, des pochettes dessinées à la main par le graphiste So Me, et des artistes que personne n'attendait."},
      {p: "Le vinyle disco et la chaleur des années quatre-vingt-dix laissent la place à un son qui griffe : des basses saturées, des coupes brutales, une énergie de concert de rock. On danse toujours, mais en sueur, et serrés les uns contre les autres.", pic: "oizo"},
      {h: "Perdre un concours, gagner le monde"},
      {p: "Gaspard Augé et Xavier de Rosnay sont graphistes. Pour un concours de remix, ils refont une chanson du groupe anglais Simian. Ils perdent. Mais Pedro Winter entend le morceau au cours d'un dîner, et les signe. Rebaptisé We Are Your Friends, il devient un hymne. Le duo s'appelle Justice.", pic: "justice"},
      {p: "En juin 2007, leur premier album porte une simple croix. Sur scène, elle brille entre deux murs d'amplis, comme un autel. Beaucoup d'adolescents qui n'aimaient que le rock découvrent là la musique électronique.", pic: "croix"},
      {who: "DJ Mehdi", role: "Producteur, 1977-2011", pic: "mehdi", p: "Il a grandi avec le rap et produit certains de ses grands disques en France. Puis il passe la porte des clubs et sort Lucky Boy chez Ed Banger, en 2006. Il est le pont vivant entre deux mondes qui se parlaient peu. Il meurt en septembre 2011, à trente-quatre ans, dans un accident chez lui. Toute la scène perd un ami."},
      {note: "La pyramide", p: "En avril 2006, en plein désert californien, Daft Punk joue au festival Coachella au sommet d'une pyramide de lumière. La tournée qui suit passe par Bercy en juin 2007, et donne envie à toute une génération, surtout en Amérique, de faire de la musique électronique un vrai spectacle.", pic: "pyramide"}
    ],
    keep: ["Avec Ed Banger et Justice, la French Touch devient une musique de concert, aussi forte que du rock.", "Avec la pyramide de Daft Punk, l'Amérique redécouvre la musique de danse que Chicago et Detroit avaient inventée."]
  },
  aujourdhui: {
    when: "2011 à aujourd'hui", place: "Paris et partout", title: "L'héritage, de la chambre au stade",
    here: "Les années deux mille dix. Les enfants d'Homework ont grandi. La musique électronique française n'est plus une curiosité : elle est partout, même au cinéma et aux Jeux olympiques.",
    story: [
      {h: "Le retour à la source"},
      {who: "Kavinsky", role: "Producteur, 1975-2026", pic: "kavinsky", p: "Il s'invente un personnage : un conducteur revenu d'entre les morts au volant de sa voiture rouge. En 2010 sort Nightcall, une voix trafiquée sur des synthétiseurs des années quatre-vingt. Un an plus tard, la chanson ouvre le film Drive. Le monde entier découvre une French Touch lente et nocturne. Vincent Belorgey, son vrai nom, meurt en juillet 2026."},
      {p: "En 2013, Daft Punk prend tout le monde à contre-pied. Au lieu de découper de vieux disques, le duo invite ceux qui les ont faits. Nile Rodgers, le guitariste de Chic, joue sur Get Lucky. Giorgio Moroder raconte sa vie sur un morceau. La boucle est bouclée : le disco est de retour, joué par de vrais musiciens.", pic: "rodgers"},
      {p: "Random Access Memories remporte cinq Grammy Awards en 2014, dont celui de l'album de l'année. Le 22 février 2021, les deux robots annoncent leur séparation dans une vidéo de huit minutes, sans donner d'explication."},
      {h: "Une nouvelle vague, pas un seul son"},
      {p: "Aujourd'hui, il n'y a plus une recette, mais des familles. David Guetta remplit les stades. Gesaffelstein joue une techno noire et métallique. Polo & Pan ramènent le soleil. Irène Drésel couvre sa techno de fleurs, et devient en 2023 la première femme à recevoir le César de la meilleure musique de film.", pic: "dresel"},
      {who: "Justice, toujours", role: "Gaspard Augé et Xavier de Rosnay", pic: "justicelive", p: "En 2024, après sept ans sans album, le duo sort Hyperdrama. Neverender, avec Tame Impala, reçoit un Grammy. Vingt ans après avoir perdu leur concours, les voilà devenus des classiques."},
      {h: "Le stade, puis le musée"},
      {p: "Le 11 août 2024, Paris ferme ses Jeux olympiques. Sur la scène du Stade de France, devant le monde entier, on retrouve Phoenix, Air et Kavinsky. Une musique née dans des chambres et des hangars représente maintenant le pays.", pic: "jo"},
      {p: "En décembre 2025, les musiques électroniques françaises entrent à l'inventaire national du patrimoine culturel immatériel. Trente ans plus tôt, un ministère les classait parmi les hauts risques.", pic: "phoenix"}
    ],
    keep: ["Le disco oublié est redevenu un trésor, et la French Touch fait partie du patrimoine français.", "Son vrai message n'a pas vieilli : avec une machine, une idée et une chambre, on peut faire danser le monde."]
  }
};
