/* La French Touch, racontée (français). Faits relus le 28/12/2026 sur Wikipédia (en, fr) : French house, French touch, Cerrone, Disco Demolition Night, Frankie Knuckles, Belleville Three, Roland TB-303,
   Laurent Garnier, Rex Club, Le Palace, Free party, Techno Parade, Motorbass, Cassius, Daft Punk, Air, Music Sounds Better with You, Alive 2007, Ed Banger Records, Justice, DJ Mehdi, Kavinsky, Random Access Memories ;
   DJ Mag et Mixmag (chambre de Thomas Bangalter), Euronews et ministère de la Culture (patrimoine, décembre 2025). Aucune citation inventée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  disco: {
    when: "1976-1982", place: "Paris et New York", title: "Une fête, puis un silence",
    here: "La fin des années soixante-dix. Le disco règne sur le monde entier, et une partie de cette musique est fabriquée en France, par des gens dont on a un peu oublié le nom.", open: "palace",
    story: [
      {h: "La France sait faire danser"},
      {p: "On imagine souvent que la musique électronique française est tombée du ciel vers 1997. En réalité, tout commence vingt ans plus tôt, avec une boule à facettes. Le disco est né dans les clubs noirs, latinos et gays de New York. Sa recette est simple : une grosse caisse qui frappe chaque temps, sans jamais s'arrêter, et par-dessus des violons, une basse, de la joie.", pic: "boule"},
      {who: "Cerrone", role: "Batteur et producteur, né en 1952 près de Paris", pic: "cerrone", p: "En 1976, il enregistre à Londres Love in C Minor, un morceau de seize minutes où la batterie passe devant tout le monde. L'année suivante, avec Supernature, il ajoute des synthétiseurs glacés. Il en vendra huit millions. Un Français vient de prouver qu'on peut faire danser l'Amérique sans venir d'Amérique. Des cartons envoyés par erreur à New York, raconte-t-il, y ont fait découvrir le disque."},
      {p: "Le groupe Space joue la même année Magic Fly avec des casques d'astronautes. Personne ne voit les visages. Vingt ans avant Daft Punk, des Français dansent déjà dans l'espace."},
      {p: "Au même moment, l'Italien Giorgio Moroder, installé à Munich, remplace l'orchestre par des machines pour la voix de Donna Summer. Et à Paris, Jean-Michel Jarre fait entrer le synthétiseur dans tous les salons. Les enfants qui grandissent dans ces maisons ne l'oublieront pas.", pic: "moroder"},
      {p: "En Allemagne, quatre hommes en costume, Kraftwerk, jouent debout derrière leurs machines. À Detroit, à Paris et à New York, des adolescents écoutent leurs disques en boucle.", pic: "kraftwerk"},
      {p: "I Feel Love, en 1977, tient presque sans instruments : une voix de femme qui flotte, et des synthétiseurs derrière.", pic: "donna"},
      {h: "Le Palace"},
      {p: "En mars 1978, un vieux théâtre parisien rouvre en boîte de nuit géante, sur le modèle du Studio 54 de New York. Au Palace, on croise des stars, des étudiants et des inconnus déguisés, sur la même piste. Paris découvre que danser peut être un art de vivre. Le soir de l'ouverture, Grace Jones chante sur la scène."},
      {note: "La nuit où l'on a brûlé le disco", p: "Le 12 juillet 1979, un animateur de radio invite les gens à apporter leurs disques de disco dans un stade de baseball de Chicago, pour les faire exploser entre deux matchs. Cinquante mille personnes viennent, et la soirée finit en émeute. Beaucoup y voient aussi une haine des Noirs et des gays, dont c'était la musique.", pic: "stade"},
      {p: "En quelques mois, les maisons de disques tournent la page. Le mot disco devient presque une insulte. Mais les disques, eux, sont toujours là, dans les cartons des vide-greniers. Ils attendent. Un jour, un enfant né trop tard pour le Palace en achètera un pour quelques francs, à cause de la pochette."}
    ],
    keep: ["Dans les années soixante-dix, la France participe déjà à la grande fête du disco.", "Le disco passe de mode d'un coup : ses vieux vinyles deviendront le trésor caché de la French Touch."],
    next: "En France, on range les boules à facettes. Aux États-Unis, dans deux villes que les touristes évitent, des garçons noirs refusent de baisser le son. Ils n'ont pas d'orchestre, mais ils ont des machines dont plus personne ne veut."
  },
  usa: {
    when: "Années 1980", place: "Chicago et Detroit", title: "Deux villes, deux machines",
    here: "Les États-Unis, dans les années quatre-vingt. Le disco est officiellement mort. Mais à Chicago et à Detroit, des jeunes musiciens noirs sont en train de le ressusciter avec des machines d'occasion.", open: "platines",
    story: [
      {h: "Chicago : la maison"},
      {p: "Un ancien entrepôt, dans une zone industrielle. Le club s'appelle le Warehouse, l'entrepôt. On y danse jusqu'au matin, surtout entre garçons noirs et gays. Le DJ vient de New York. Il aime trop le disco pour l'abandonner. On n'y sert pas d'alcool, et la dernière chanson passe souvent quand les autres vont à la messe. Les murs transpirent, les gens aussi, et la musique ne s'arrête jamais entre deux morceaux."},
      {who: "Frankie Knuckles", role: "DJ, le parrain de la house, 1955-2014", pic: "knuckles", p: "Comme il ne sort presque plus de nouveaux disques de disco, il transforme les anciens. Il allonge les passages où tout le monde lève les bras, et il renforce le rythme avec une boîte à rythmes. Les clients demandent aux disquaires la musique du Warehouse. On raccourcit : la musique « house ». Il se considère comme un gardien, pas comme un inventeur, encore moins comme une vedette."},
      {p: "La house garde le cœur battant du disco, mais elle enlève l'orchestre. Une machine, une boucle, une voix d'église. N'importe qui peut la fabriquer dans sa chambre. Retiens bien cette idée : c'est elle qui va traverser l'Atlantique. En 1984, un DJ de la ville, Jesse Saunders, presse On and On, que l'on cite souvent comme le premier disque de house. Il l'a fait avec un ami, sans orchestre et presque sans argent."},
      {h: "Detroit : le futur"},
      {p: "Au début du vingtième siècle, Detroit avait inventé l'automobile en série. Des familles venues du Sud y avaient trouvé un salaire et une maison.", pic: "usine"},
      {p: "À quelques heures de route, Detroit était la capitale de l'automobile. Les usines ferment, la ville se vide. Trois lycéens noirs de la banlieue, Juan Atkins, Derrick May et Kevin Saunderson, écoutent aussi bien le funk américain que les robots allemands de Kraftwerk. Ils en tirent une musique plus froide, plus mentale, tournée vers demain : la techno.", pic: "detroit"},
      {who: "Juan Atkins", role: "Musicien, pionnier de la techno, 1962-2026", pic: "atkins", p: "Avec Derrick May et Kevin Saunderson, ses amis du lycée de Belleville, il transforme le bruit d'une ville en panne en musique du futur. L'Amérique n'y prête guère attention. L'Europe, elle, va en tomber amoureuse."},
      {p: "Derrick May, lui, sort Strings of Life en 1987. Des violons affolés, aucune basse. En Angleterre, des salles entières lèvent les bras.", pic: "derrick"},
      {note: "L'échec le plus utile du siècle", p: "En 1981, la marque japonaise Roland vend une petite boîte argentée censée remplacer le bassiste. Le son est si peu réaliste que personne n'en veut, et elle disparaît des magasins en 1984. Les jeunes producteurs la rachètent pour trois fois rien, tournent les boutons dans tous les sens, et découvrent un son qui n'existait pas. On l'appelle acid. Dix ans plus tard, Daft Punk ressortira cette petite boîte pour Da Funk.", pic: "tb303"}
    ],
    keep: ["La house de Chicago et la techno de Detroit réinventent la danse avec des machines bon marché.", "Leur pays les ignore. C'est en Europe, et d'abord en Angleterre, que tout va exploser."],
    next: "Ces disques voyagent dans des valises de DJ. Ils passent l'océan et tombent d'abord sur les Anglais, qui n'en dorment plus. Parmi les danseurs de Manchester, il y a un serveur français, en cuisine le jour et les yeux grands ouverts la nuit."
  },
  rave: {
    when: "1987-1995", place: "Manchester, puis Paris", title: "Paris apprend la nuit",
    here: "La fin des années quatre-vingt. En Angleterre, la house est déjà une folie nationale. En France, on la prend encore pour un bruit de machine à laver.", open: "rex",
    story: [
      {h: "Un serveur à Manchester"},
      {who: "Laurent Garnier", role: "DJ, né en 1966 près de Paris", pic: "garnier", p: "Il travaille comme serveur à l'ambassade de France à Londres, puis part vivre à Manchester. En 1987, il découvre la house dans un club devenu légendaire, l'Haçienda, et se met à y jouer. Quand il rentre en France pour son service militaire, il a une seule idée en tête : faire vivre la même chose aux Parisiens. Là-bas, on le connaît sous le nom de DJ Pedro."},
      {p: "Le club de Manchester ressemble à une usine peinte aux couleurs d'un panneau de travaux. Il appartient en partie à un groupe de rock, New Order. On n'y vient pas pour se montrer, comme dans les boîtes chics. On y vient pour danser, ensemble, face au DJ.", pic: "hacienda"},
      {h: "Sous le Grand Rex"},
      {p: "À Paris, un petit club sous un cinéma des Grands Boulevards ouvre sa porte : le Rex Club. De 1992 à 1994, Laurent Garnier y organise ses soirées Wake Up. Pas de dress code, pas de carré VIP : on descend l'escalier pour écouter des disques que personne d'autre ne passe à Paris. Des DJ de Chicago et de Detroit y viennent aussi, étonnés que des Français connaissent leurs disques par cœur."},
      {p: "Autour, un petit monde s'organise. Quelques disquaires reçoivent les nouveautés de Chicago. Radio Nova et Radio FG les passent à l'antenne. Tout le monde se connaît, tout le monde se prête des disques. On écoute au casque, debout, et l'on discute une heure avant d'acheter. Le disque part ensuite dans un sac, et le sac dans un train de nuit.", pic: "disquaire"},
      {note: "Une phrase au dos d'un blouson", p: "En 1987, un photographe de nuit donne déjà le nom « French Touch » à des soirées house au Palace. En 1991, Éric Morand, l'associé de Garnier, fait imprimer sur un blouson une phrase en anglais : nous donnons une touche française à la house. L'expression va rester."},
      {p: "En 1994, Garnier et Morand fondent leur propre label, F Communications, pour publier des musiciens français à côté des étrangers. Crispy Bacon, de Garnier, fera le tour des clubs trois ans plus tard."},
      {h: "La fête sous surveillance"},
      {p: "On apprend où danser grâce à de petits papiers. Celui-ci annonce, en juin 1995, deux maîtres de Detroit, Derrick May et Juan Atkins, près de Berlin.", pic: "tract"},
      {p: "D'autres préfèrent les hangars et les champs. Les raves inquiètent : en 1995, le ministère de l'Intérieur les classe parmi les situations à hauts risques, et les préfets en interdisent beaucoup. Mais la jeunesse s'obstine. En 1998, la techno défile en plein Paris avec la première Techno Parade. Entre les deux, en 1996, l'interdiction d'une soirée à Lyon a poussé des passionnés à créer une association, Technopol, pour défendre leur musique.", pic: "parade"}
    ],
    keep: ["Des passionnés rapportent la house d'Angleterre et la font grandir dans quelques clubs, radios et disquaires parisiens.", "Toute une génération d'adolescents a ouvert les oreilles. Elle rentre chez elle, et elle allume ses machines."],
    next: "Danser ne suffit plus. Quand on a passé la nuit dehors, on a envie de fabriquer soi-même ce que l'on vient d'entendre. Dans les chambres d'étudiants, on pousse les livres pour faire de la place à une machine grise."
  },
  filtre: {
    when: "1993-1997", place: "Paris", title: "La recette du son filtré",
    here: "Paris, au milieu des années quatre-vingt-dix. Pas de grand studio : une chambre, un ordinateur, un échantillonneur, et une pile de vieux disques achetés quelques francs.", open: "decrecy",
    story: [
      {h: "Voler deux secondes de soleil"},
      {p: "L'outil magique s'appelle l'échantillonneur, ou sampler. On lui fait écouter un vieux vinyle, on garde deux secondes, une guitare, un bout de violon, et il les répète à l'infini. Les rappeurs américains l'utilisent déjà. À Paris, on va s'en servir pour faire danser. Ces machines ont peu de mémoire : quelques secondes seulement. Il faut donc choisir, et bien choisir. C'est une chance déguisée en défaut. On apprend à faire beaucoup avec peu.", pic: "sampler"},
      {p: "Elle ressemble à un magnétoscope et n'a même pas de clavier. Posée sur un bureau, elle remplace un studio entier.", pic: "esi"},
      {p: "Et où trouver les meilleures secondes ? Dans le disco que plus personne n'écoute. Les disques de la fête oubliée reviennent par la petite porte. Il faut fouiller. On passe ses dimanches aux puces, les doigts noirs de poussière, à retourner des pochettes ridicules. Le trésor est souvent au dos du disque, là où personne n'écoute."},
      {h: "La tête sous l'eau"},
      {p: "Voici le geste qui change tout : le filtre. Imagine une fête dans l'appartement d'à côté. À travers le mur, tu n'entends que les basses, tout est étouffé. Puis quelqu'un ouvre la porte, et la musique t'éclate au visage. Le filtre fait exactement cela, avec un simple bouton. On ferme, on attend, on ouvre. Et toute la piste lève les bras.", pic: "table"},
      {who: "Philippe Zdar et Étienne de Crécy", role: "Motorbass, 1996", p: "Zdar est ingénieur du son : il a travaillé sur les disques du rappeur MC Solaar. Avec son ami Étienne de Crécy, il fonde Motorbass et sort Pansoul en 1996. Des boucles, des craquements, de la chaleur. C'est l'un des premiers grands albums de house française. La même année, de Crécy signe Super Discount. On se prête les machines et l'on s'invite sur les disques des autres."},
      {p: "Le rap français compte beaucoup dans cette histoire. C'est là que Zdar et son complice Boombass, le futur duo Cassius, ont appris à découper des sons. La French Touch, c'est aussi cela : des oreilles de hip-hop au service de la danse.", pic: "solaar"},
      {p: "Zdar et Boombass joueront côte à côte pendant plus de vingt ans. Philippe Zdar meurt en juin 2019, deux jours avant la sortie de leur dernier album.", pic: "cassius"},
      {note: "Pourquoi la boucle ne lasse pas", p: "Au premier passage, tu remarques la mélodie. Au dixième, tu entends la basse, puis un craquement, puis le souffle d'une chanteuse resté là par hasard. La boucle ne change pas. C'est ton attention qui se promène."},
      {note: "Une étiquette venue d'ailleurs", p: "Ces musiciens ne se voient pas comme un mouvement. Ce sont surtout les journalistes anglais, vers 1996, qui rangent tous ces disques parisiens sous le même nom : French Touch. Il faut souvent un voisin pour te dire à quoi tu ressembles."}
    ],
    keep: ["Une boucle de vieux disco, un filtre qui se ferme puis s'ouvre : voilà le son de la French Touch.", "Ces disques se fabriquent dans des chambres. L'un d'eux va bientôt faire le tour du monde."],
    next: "Le son est trouvé, la recette circule. Il manque un disque capable de sortir de Paris et de n'en plus revenir. Il se prépare dans une chambre d'adolescent, avec une étagère de vinyles et un père qui connaît bien les studios."
  },
  monde: {
    when: "1997-2001", place: "Paris et Versailles", title: "Le monde entier danse français",
    here: "Janvier 1997. Un premier album sort, signé par deux garçons de vingt-deux ans qui refusent de montrer leur visage.", open: "air",
    story: [
      {h: "Deux élèves du lycée Carnot"},
      {p: "Thomas Bangalter et Guy-Manuel de Homem-Christo se rencontrent au lycée, à Paris, en 1987. Ils montent un groupe de rock, Darlin'. Un journaliste anglais le démolit : pour lui, ce n'est qu'un « daft, punky thrash », un vacarme punk et idiot. Le groupe se sépare. Les deux amis gardent l'insulte et en font leur nom : Daft Punk. Le troisième membre, Laurent Brancowitz, ira jouer de la guitare dans un autre groupe versaillais, Phoenix.", pic: "lycee"},
      {who: "Daft Punk", role: "Thomas Bangalter et Guy-Manuel de Homem-Christo, 1993-2021", pic: "daft", p: "Leur premier album s'appelle Homework, les devoirs à la maison, et ce n'est pas une blague : il est enregistré dans la chambre de Thomas. Da Funk et Around the World passent partout. En 1999, ils deviennent des robots, avec casques et gants. Plus de visages, seulement la musique. Le clip d'Around the World, de Michel Gondry, montre des robots, des momies et des nageuses. Chaque troupe danse sur un seul instrument. On voit la musique."},
      {h: "La porte est ouverte"},
      {p: "Derrière eux, tout le monde passe. En janvier 1998, deux Versaillais, le duo Air, sortent Moon Safari, une musique douce et planante, qui ne fait pas danser mais flotter. En 1999, Cassius est à son tour dans les classements. Leur Sexy Boy et son singe géant passent sur toutes les télévisions."},
      {note: "Un tube né en club", p: "Pour un concert au Rex Club, Thomas Bangalter, Alan Braxe et Benjamin Diamond jouent autour de quelques notes de guitare prises à une chanson de Chaka Khan. En juillet 1998, sous le nom de Stardust, ils sortent Music Sounds Better with You. Le trio ne fera jamais d'autre chanson. Celle-ci dépasse les deux millions d'exemplaires. Ils ont su s'arrêter là, ce qui est encore plus rare qu'un tube.", pic: "braxe"},
      {h: "Le revers de la médaille"},
      {p: "Les maisons de disques veulent toutes leur French Touch. On colle l'étiquette sur n'importe quoi, les filtres s'ouvrent et se ferment à la chaîne, et le public se lasse. En 2001, Daft Punk a déjà changé de route avec Discovery, un album plein de couleurs, de voix robotiques et de souvenirs d'enfance. Un dessin animé japonais, imaginé avec le créateur d'Albator, met tout l'album en images. One More Time fait chanter une voix trafiquée, et des milliers de mariages avec elle.", pic: "sinclar"},
      {p: "En 2000, un autre duo parisien, Modjo, est numéro un en Angleterre avec Lady. La guitare vient d'une chanson oubliée de Chic. Encore une fois, deux secondes ont suffi."},
      {p: "La première vague retombe. Mais elle a laissé une chose énorme : pour la première fois, des musiciens français sont écoutés partout, sans chanter en français, et sans même se montrer. Les journalistes étrangers cherchent des vedettes à photographier. On leur propose des casques."}
    ],
    keep: ["De Homework à Moon Safari, Paris devient en quelques mois une capitale mondiale de la musique.", "Trop copié, le son s'use. Il faudra une nouvelle bande pour tout casser et recommencer."],
    next: "Après une si belle fête, le matin est un peu triste. Les filtres font de la musique de supermarché, et les plus jeunes bâillent. Ils ont grandi avec le rap et le hard rock, et ils ont une très forte envie de casser quelque chose."
  },
  edbanger: {
    when: "2003-2011", place: "Paris", title: "Plus fort, plus sale, plus jeune",
    here: "Paris, au début des années deux mille. La house filtrée passe dans les supermarchés. Une bande d'amis préfère le rock, le rap et la saturation.", open: "pyramide",
    story: [
      {h: "Le manager qui voulait son label"},
      {who: "Pedro Winter", role: "Fondateur d'Ed Banger, alias Busy P", pic: "winter", p: "Il est très jeune quand il devient le manager de Daft Punk. En 2003, il crée sa propre maison de disques, Ed Banger. L'esprit est celui d'une bande de copains : des soirées, des pochettes dessinées à la main par le graphiste So Me, et des artistes que personne n'attendait."},
      {p: "Le vinyle disco et la chaleur des années quatre-vingt-dix laissent la place à un son qui griffe : des basses saturées, des coupes brutales, une énergie de concert de rock. On danse toujours, mais en sueur, et serrés les uns contre les autres. Quelques années plus tôt, Mr. Oizo avait déjà fait hocher la tête à une marionnette jaune, Flat Eric, dans une publicité de jean.", pic: "oizo"},
      {p: "Uffie, une jeune Américaine installée à Paris, parle plus qu'elle ne chante, avec une insolence de cour de récréation.", pic: "uffie"},
      {h: "Perdre un concours, gagner le monde"},
      {p: "Gaspard Augé et Xavier de Rosnay sont graphistes. Pour un concours de remix, ils refont une chanson du groupe anglais Simian. Ils perdent. Mais Pedro Winter entend le morceau au cours d'un dîner, et les signe. Rebaptisé We Are Your Friends, il devient un hymne. Le duo s'appelle Justice. En 2006, leur clip est élu meilleure vidéo de l'année en Europe. Le rappeur Kanye West monte sur scène pour protester. Rien ne pouvait mieux les faire connaître.", pic: "justice"},
      {p: "En juin 2007, leur premier album porte une simple croix. Sur scène, elle brille entre deux murs d'amplis, comme un autel. Beaucoup d'adolescents qui n'aimaient que le rock découvrent là la musique électronique. D.A.N.C.E., avec son chœur d'enfants, salue Michael Jackson et passe même dans les écoles.", pic: "croix"},
      {who: "DJ Mehdi", role: "Producteur, 1977-2011", pic: "mehdi", p: "Il a grandi avec le rap et produit certains de ses grands disques en France. Puis il passe la porte des clubs et sort Lucky Boy chez Ed Banger, en 2006. Il est le pont vivant entre deux mondes qui se parlaient peu. Il meurt en septembre 2011, à trente-quatre ans, dans un accident chez lui. Toute la scène perd un ami. Tonton du bled, du groupe 113, que toute la France a dansé dans les fêtes de famille, c'est lui."},
      {note: "La pyramide", p: "En avril 2006, en plein désert californien, Daft Punk joue au festival Coachella au sommet d'une pyramide de lumière. La tournée qui suit passe par Bercy en juin 2007, et donne envie à toute une génération, surtout en Amérique, de faire de la musique électronique un vrai spectacle. Personne ne sait ce que cache la grande bâche noire avant la première note. Ceux qui y étaient le racontent encore comme une rencontre avec des extraterrestres."}
    ],
    keep: ["Avec Ed Banger et Justice, la French Touch devient une musique de concert, aussi forte que du rock.", "Avec la pyramide de Daft Punk, l'Amérique redécouvre la musique de danse que Chicago et Detroit avaient inventée."],
    next: "La bande a grandi, les oreilles sifflent un peu. On range les amplis, et l'on repense à ce que l'on écoutait enfant, dans la voiture des parents. Deux robots, justement, viennent de réserver un vrai studio, avec un orchestre."
  },
  aujourdhui: {
    when: "2011 à aujourd'hui", place: "Paris et partout", title: "L'héritage, de la chambre au stade",
    here: "Les années deux mille dix. Les enfants d'Homework ont grandi. La musique électronique française n'est plus une curiosité : elle est partout, même au cinéma et aux Jeux olympiques.", open: "jo",
    story: [
      {h: "Le retour à la source"},
      {who: "Kavinsky", role: "Producteur, 1975-2026", pic: "kavinsky", p: "Il s'invente un personnage : un conducteur revenu d'entre les morts au volant de sa voiture rouge. En 2010 sort Nightcall, une voix trafiquée sur des synthétiseurs des années quatre-vingt. Un an plus tard, la chanson ouvre le film Drive. Le monde entier découvre une French Touch lente et nocturne. Vincent Belorgey, son vrai nom, meurt en juillet 2026."},
      {p: "En 2013, Daft Punk prend tout le monde à contre-pied. Au lieu de découper de vieux disques, le duo invite ceux qui les ont faits. Nile Rodgers, le guitariste de Chic, joue sur Get Lucky. Giorgio Moroder raconte sa vie sur un morceau. La boucle est bouclée : le disco est de retour, joué par de vrais musiciens.", pic: "rodgers"},
      {p: "Random Access Memories remporte cinq Grammy Awards en 2014, dont celui de l'album de l'année. Le 22 février 2021, les deux robots annoncent leur séparation dans une vidéo de huit minutes, sans donner d'explication. Thomas Bangalter compose désormais pour l'orchestre et la danse, à visage découvert."},
      {h: "Une nouvelle vague, pas un seul son"},
      {p: "L'Impératrice, à Paris, rejoue le disco avec une vraie basse, de vrais claviers et une chanteuse, jusque dans le désert de Coachella. On ne découpe plus les vieux disques : on apprend à les jouer."},
      {p: "Aujourd'hui, il n'y a plus une recette, mais des familles. David Guetta remplit les stades. Gesaffelstein joue une techno noire et métallique. Polo & Pan ramènent le soleil. Irène Drésel couvre sa techno de fleurs, et devient en 2023 la première femme à recevoir le César de la meilleure musique de film.", pic: "dresel"},
      {p: "Gesaffelstein, un Lyonnais en costume sombre, joue jusqu'à Chicago, la ville où la house est née. L'élève rend visite au professeur.", pic: "gesaffelstein"},
      {who: "Justice, toujours", role: "Gaspard Augé et Xavier de Rosnay", pic: "justicelive", p: "En 2024, après sept ans sans album, le duo sort Hyperdrama. Neverender, avec Tame Impala, reçoit un Grammy. Vingt ans après avoir perdu leur concours, les voilà devenus des classiques."},
      {h: "Le stade, puis le musée"},
      {p: "Le 11 août 2024, Paris ferme ses Jeux olympiques. Sur la scène du Stade de France, devant le monde entier, on retrouve Phoenix, Air et Kavinsky. Une musique née dans des chambres et des hangars représente maintenant le pays. Des athlètes de tous les pays montent sur la scène et dansent, jusqu'à ce qu'on leur demande de redescendre."},
      {p: "En décembre 2025, les musiques électroniques françaises entrent à l'inventaire national du patrimoine culturel immatériel. Trente ans plus tôt, un ministère les classait parmi les hauts risques. Les préfets d'hier doivent sourire, ou s'étouffer. Dans les villages, les fêtes sauvages sont pourtant toujours poursuivies, et la discussion recommence à chaque printemps.", pic: "phoenix"}
    ],
    keep: ["Le disco oublié est redevenu un trésor, et la French Touch fait partie du patrimoine français.", "Son vrai message n'a pas vieilli : avec une machine, une idée et une chambre, on peut faire danser le monde."]
  }
};
