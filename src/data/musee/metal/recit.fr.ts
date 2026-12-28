/* Metal, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Black Sabbath, Tony Iommi, Ozzy Osbourne, Judas Priest, Rob Halford, Motörhead, Lemmy, New Wave of British Heavy Metal, Iron Maiden, Def Leppard, Metallica, Cliff Burton, Slayer, Sepultura, Death, Napalm Death, Early Norwegian black metal scene, Pantera, Korn, Slipknot, Rammstein, Nightwish, Wacken Open Air, Hellfest, Gojira. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  birmingham: {
    when: "1965-1974", place: "Birmingham, Angleterre", title: "Les deux doigts",
    here: "Birmingham, milieu des années 1960. Tony Iommi, 17 ans, fait sa dernière journée à l'usine. Demain, il part jouer en Allemagne avec son groupe. Une collègue est absente. On le met à sa place, devant une presse à tôle.", open: "birmingham",
    story: [
      {h: "L'accident"},
      {p: "La machine lui arrache le bout de deux doigts. Il est gaucher, et ce sont ceux qui appuient sur les cordes. Son contremaître lui apporte un disque de Django Reinhardt, le guitariste de jazz qui jouait avec deux doigts valides. Le contremaître lui dit simplement : écoute ça. Iommi écoute, et comprend qu'on peut recommencer autrement."},
      {p: "Iommi fait fondre une bouteille en plastique et se fabrique des capuchons. Comme les cordes lui font mal, il les détend. Le son descend. Il devient lourd, sombre, énorme. Il n'a pas cherché cela. Sur une guitare, moins la corde est tendue, plus la note est grave. Accompagnées d'une basse qui suit pas à pas, ces notes ressemblent à une machine qui avance dans le noir.", pic: "sg"},
      {h: "Le film d'en face"},
      {p: "La ville sort à peine des bombardements. Les usines tapent jour et nuit. À San Francisco, on chante les fleurs. Ici, personne n'y croit."},
      {who: "Black Sabbath", role: "Iommi, Osbourne, Butler et Ward", pic: "sabbath", p: "En face de leur local, un cinéma passe un film d'horreur. Les gens font la queue et paient pour avoir peur. Et si l'on faisait une musique qui fait peur ? Leur premier album est enregistré en une journée environ. Il sort le vendredi 13 février 1970, avec de la pluie, une cloche et trois notes que l'on disait autrefois diaboliques. Ces trois notes, on les entend dès le début du disque, lentes comme un glas. Le chanteur demande qui est cette silhouette noire qui le montre du doigt."},
      {p: "Ozzy Osbourne a travaillé dans un abattoir et fait un peu de prison. Il chante comme un homme qui appelle au secours. Leur chanson Paranoid est écrite en quelques minutes, parce qu'il manquait un titre sur l'album. Elle devient leur plus grand tube."},
      {h: "Les voisins"},
      {p: "Led Zeppelin vient en partie de la même région, et joue plus vite, plus blues, avec un batteur monstrueux. Whole Lotta Love, en 1969, s'ouvre sur une phrase de guitare courte et répétée. On appelle cela un riff. C'est la brique de base du metal : on la pose, on la répète, et tout le monde secoue la tête.", pic: "zeppelin"},
      {p: "Deep Purple, en Suisse, voit brûler la salle où il devait enregistrer. Il en tire Smoke on the Water. Pendant un concert de Frank Zappa, quelqu'un avait tiré une fusée dans le plafond. La fumée flottait sur le lac Léman.", pic: "montreux"},
      {p: "Aux États-Unis, Blue Cheer empilait déjà les amplis en 1968. Personne n'appelle encore cela du metal."},
      {note: "Lourd", p: "Le mot heavy metal traîne dans une chanson de Steppenwolf, à propos d'une moto. Des journalistes s'en servent ensuite pour se moquer. Les groupes le détestaient. Leurs fans l'ont adopté.", pic: "geezer"},
      {p: "Les critiques de l'époque sont féroces : c'est lourd, bête, trop fort. Les ouvriers et leurs enfants, eux, achètent les disques et remplissent les salles. Ils n'ont pas besoin qu'on leur explique un bruit qu'ils entendent toute la semaine."}
    ],
    keep: ["Un accident d'usine oblige Tony Iommi à détendre ses cordes : le son du metal est né.", "Le 13 février 1970, le premier album de Black Sabbath change le rock."],
    next: "L'usine a donné un son, mais pas encore une allure, ni un nom que l'on porte avec fierté. À Londres, un bassiste que son groupe vient d'abandonner à la frontière canadienne veut jouer si fort que ta pelouse en mourra."
  },
  cuir: {
    when: "1975-1979", place: "Londres, New York, Sydney", title: "Du cuir et des clous",
    here: "Londres, 1975. Lemmy Kilmister vient d'être renvoyé d'Hawkwind après une arrestation à la frontière canadienne. Il n'a plus de groupe ni d'argent. Il décide de former le plus sale et le plus rapide du monde.", open: "priest",
    story: [
      {h: "Motörhead"},
      {who: "Lemmy", role: "Basse et voix", pic: "lemmy", p: "Fils de pasteur, il a porté les amplis de Jimi Hendrix. Il joue de la basse comme d'une guitare, avec un son de moteur, et chante la tête levée vers un micro trop haut. Les punks l'adorent autant que les chevelus. Quand on lui demande ce qu'il joue, il répond : du rock and roll. Il avait prévenu : si Motörhead s'installe à côté de chez toi, ta pelouse mourra. Leur chanson Ace of Spades, en 1980, file comme une voiture sans freins."},
      {p: "Son instrument, une Rickenbacker, n'était pas du tout prévu pour ce traitement. Il la branche dans des amplis poussés à fond, et plaque des accords entiers, comme sur une guitare.", pic: "rickenbacker"},
      {h: "Deux guitares"},
      {p: "Judas Priest, de la région de Birmingham, enlève presque tout le blues qui restait. Deux guitares se répondent, nettes comme des lames."},
      {note: "La voix qui grimpe", p: "Dans le metal, il y a deux grandes familles de voix. La première grogne, la seconde monte. Rob Halford est le maître de la seconde : il passe d'un murmure à un cri si aigu que l'on dirait une sirène. Il arrive sur scène à moto, dans un nuage de fumée, et commence à chanter avant d'avoir coupé le moteur."},
      {p: "Vers 1978, le chanteur Rob Halford cherche une tenue à la hauteur. Il la trouve dans des boutiques pour motards et des magasins gays de Londres : cuir, clous, casquette. Tous les métalleux du monde vont copier cet uniforme sans savoir d'où il vient. Halford, homosexuel, se tait. Il le dira en 1998, à la télévision, et ses fans resteront. Le metal, que l'on dit si viril, doit donc une bonne part de son allure à la culture gay."},
      {h: "Le grand spectacle"},
      {p: "À New York, Kiss se maquille, crache du feu et vend des poupées à son image. Leurs concerts coûtent si cher en explosifs qu'ils manquent de se ruiner. Des enfants collectionnent leurs figurines.", pic: "kiss"},
      {p: "D'Australie arrive AC/DC, avec un guitariste en uniforme d'écolier. Le chanteur Bon Scott meurt en février 1980. Cinq mois plus tard sort Back in Black, l'un des disques les plus vendus de tous les temps. La cloche du premier morceau sonne pour lui. Son remplaçant, Brian Johnson, réparait des toits de voitures à Newcastle.", pic: "acdc"},
      {p: "En Californie, Eddie Van Halen joue avec les deux mains sur le manche. Les notes ruissellent. À la sortie de son premier disque, en 1978, des milliers de guitaristes posent leur instrument, découragés, puis le reprennent.", pic: "vanhalen"},
      {p: "En Allemagne, les Scorpions chantent en anglais et partent conquérir l'Amérique. Rainbow, monté par l'ancien guitariste de Deep Purple, invente avec Stargazer une épopée de huit minutes, avec un magicien et un orchestre."},
      {note: "Les cornes du diable", p: "Ronnie James Dio, chanteur de Rainbow puis de Black Sabbath, faisait un signe appris de sa grand-mère italienne : l'index et le petit doigt levés, contre le mauvais œil. C'était donc une protection. Des millions de mains l'ont repris."}
    ],
    keep: ["Judas Priest et Motörhead rendent le metal plus rapide et lui donnent son uniforme.", "Le signe des cornes, popularisé par Dio, protège du mauvais sort."],
    next: "Le punk a balayé Londres, et les journaux annoncent la mort des cheveux longs. Dans les pubs du reste du pays, personne n'a lu les journaux. On y prépare des guitares, de vraies ou de fausses, en carton."
  },
  nwobhm: {
    when: "1980-1982", place: "Londres, Sheffield, Newcastle", title: "La nouvelle vague anglaise",
    here: "Castle Donington, 16 août 1980. Un circuit de course, un ciel gris, de la boue. Des dizaines de milliers de jeunes en jean passent la journée devant une scène où il n'y a que du hard rock. C'est une première.", open: "maiden",
    story: [
      {h: "Un nom impossible"},
      {p: "Les journaux ne parlent que de punk et de new wave. Pourtant, en mai 1979, l'hebdomadaire Sounds annonce une nouvelle vague du heavy metal britannique. Le sigle, NWOBHM, est imprononçable. Il restera. Ces groupes ont appris une chose du punk : on peut presser soi-même son disque, le vendre après le concert et se passer de tout le monde.", pic: "donington"},
      {p: "Dans un pub de l'ouest de Londres, le DJ Neal Kay passe du hard rock et tient un classement voté par les danseurs. Certains viennent avec des guitares en carton. Un groupe lui laisse une cassette. La cassette plaît tellement que le groupe la fait graver lui-même. Les exemplaires partent en quelques semaines."},
      {who: "Iron Maiden", role: "Fondé par le bassiste Steve Harris", p: "La basse galope, les guitares chantent à deux, les paroles racontent des batailles, des romans et des films. Sur chaque pochette, un mort-vivant, Eddie, dessiné par Derek Riggs. En 1981, Bruce Dickinson prend le micro. L'année suivante, The Number of the Beast est numéro 1 en Angleterre. Des associations américaines brûlent leurs disques."},
      {p: "Dickinson est aussi escrimeur de haut niveau. Il sera plus tard pilote de ligne. Il a aussi écrit des romans, présenté des émissions de radio et brassé de la bière. Dormir ne semble pas l'intéresser.", pic: "dickinson"},
      {note: "Des livres dans les amplis", p: "Les paroles d'Iron Maiden parlent de guerres, de pharaons et de romans. Une de leurs chansons raconte en treize minutes un poème anglais de 1798, celui d'un marin maudit pour avoir tué un oiseau. Des professeurs s'en servent en classe. Le metal est souvent plus curieux qu'il n'en a l'air."},
      {h: "Toute l'Angleterre"},
      {p: "Saxon arrive du pays des mines, dans le Yorkshire. Leur chanteur, Biff Byford, a travaillé à la mine. Wheels of Steel, en 1980, sent l'essence et la route.", pic: "saxon"},
      {p: "Def Leppard, de Sheffield, rêve d'Amérique et la conquiert. Son batteur Rick Allen perd un bras dans un accident, fin 1984. Il rejoue avec une batterie adaptée, un bras et deux pieds. Il n'a pas lâché ses baguettes : il a appris à remplacer sa main par son pied. À son retour, à Donington, la foule l'applaudit si longtemps qu'il en pleure.", pic: "leppard"},
      {p: "Girlschool, quatre Londoniennes, tourne avec Motörhead et ne se laisse impressionner par personne. Leur guitariste, Kelly Johnson, répond à ceux qui s'étonnent en jouant plus vite qu'eux.", pic: "girlschool"},
      {p: "Diamond Head n'aura jamais de tube. Un adolescent danois a pourtant traversé la mer pour dormir chez eux. Il s'appelle Lars Ulrich. Il repart au Danemark, puis en Californie, avec une valise de disques anglais introuvables là-bas.", pic: "diamond"},
      {note: "Venom, ou le brouillon du futur", p: "À Newcastle, trois jeunes jouent trop vite, trop mal, et parlent du diable pour choquer. Leur deuxième album, en 1982, s'appelle Black Metal. Dix ans plus tard, de jeunes Norvégiens prendront le titre au sérieux.", pic: "venom"}
    ],
    keep: ["Entre 1979 et 1982, une vague de jeunes groupes anglais relance le metal.", "Iron Maiden en devient le plus grand, avec Eddie et Bruce Dickinson."],
    next: "À Los Angeles, on aime les coiffures géantes et le maquillage. Le jeune Danois et ses disques anglais n'intéressent personne. Il passe une annonce dans un journal gratuit, en espérant qu'il existe quelqu'un d'aussi bizarre que lui."
  },
  thrash: {
    when: "1983-1989", place: "San Francisco, Los Angeles, Belo Horizonte", title: "Plus vite que la peur",
    here: "Los Angeles, 1981. Lars Ulrich, le jeune Danois, passe une petite annonce : batteur cherche musiciens aimant tel et tel groupe anglais. James Hetfield, timide et en colère, répond. Leurs débuts sont lamentables.", open: "slayer",
    story: [
      {h: "Metallica"},
      {p: "Ils prennent la précision des Anglais et la vitesse du punk hardcore. Cela s'appellera le thrash. Aucune radio n'en veut. Des fans du monde entier recopient leurs cassettes et se les envoient par la poste. Pour convaincre leur bassiste, Cliff Burton, de les rejoindre, ils acceptent de déménager à San Francisco. Leur premier album s'appelle Kill 'Em All. Il est fait avec presque rien, et l'on y entend quatre garçons qui courent plus vite que leur peur.", pic: "metallica"},
      {p: "En 1983, le guitariste Dave Mustaine est renvoyé, à cause de l'alcool. On le met dans un car, pour quatre jours de route. Pendant le trajet, il imagine Megadeth. Sa colère durera vingt ans. Megadeth jouera un metal nerveux et compliqué. Peace Sells, en 1986, commence par une ligne de basse que la télévision utilisera pendant des années pour ses informations musicales.", pic: "mustaine"},
      {p: "Slayer pousse tout à l'extrême. Reign in Blood, en 1986, dure à peine une demi-heure. Avec Anthrax, de New York, ces groupes forment les quatre grands. Leur batteur, Dave Lombardo, est né à Cuba. Ses deux pieds frappent aussi vite que ses mains : c'est la double pédale, devenue la marque du genre."},
      {h: "Une route de Suède"},
      {who: "Cliff Burton", role: "Le bassiste de Metallica", pic: "burton", p: "Il écoutait Bach et portait des pantalons à pattes d'éléphant quand plus personne n'osait. Le 27 septembre 1986, en Suède, le car du groupe se renverse dans la nuit. Il est tué sur le coup, à 24 ans. La veille, ils avaient tiré aux cartes le choix des couchettes. Il avait gagné. Aujourd'hui, au bord de cette route, une pierre porte son nom, et des fans venus de loin y laissent des médiators."},
      {h: "Le procès du bruit"},
      {p: "En 1985, à Washington, des épouses d'hommes politiques veulent faire noter les disques comme les films. Le chanteur Dee Snider, maquillé comme un clown sur ses pochettes, vient au Sénat et répond calmement, avec des arguments. On collera quand même un autocollant sur les disques. Le sénateur s'attendait à un idiot. Il a devant lui un père de famille qui ne boit pas, ne fume pas, et qui connaît le sens de ses propres chansons."},
      {p: "À la radio, on préfère le metal en laque et en collants, celui de Mötley Crüe. On enregistre des ballades, on tourne des clips avec des voitures de sport. Les fans de thrash se moquent, et découpent les manches de leurs vestes en jean."},
      {p: "En Allemagne, Doro Pesch s'impose à la tête de Warlock, à une époque où l'on ne laisse guère les femmes chanter autre chose que des ballades. Elle travaillait comme graphiste dans la journée. Aujourd'hui, on l'appelle la reine du metal, et elle donne toujours des concerts.", pic: "doro"},
      {note: "Le Brésil répond", p: "À Belo Horizonte, deux frères, Max et Igor Cavalera, fondent Sepultura en 1984. Ils ont une quinzaine d'années et parlent à peine anglais. Leurs premières paroles sont traduites au dictionnaire. Dix ans après, le monde entier les écoute.", pic: "sepultura"}
    ],
    keep: ["Metallica, Slayer, Megadeth et Anthrax inventent le thrash, sans l'aide des radios.", "Cliff Burton meurt en 1986, l'année où Master of Puppets fait de Metallica un géant."],
    next: "À la fin des années 1980, les petits groupes aux cassettes copiées remplissent des stades. Il ne reste que deux directions : plus simple, pour toucher tout le monde, ou bien plus loin, là où presque personne n'osera suivre."
  },
  extreme: {
    when: "1990-1996", place: "Tampa, Birmingham, Oslo, Dallas", title: "Au bout du bruit",
    here: "Moscou, 28 septembre 1991. L'Union soviétique vit ses derniers mois. Sur un aérodrome, des centaines de milliers de jeunes sont venus voir Metallica et AC/DC, gratuitement. Sur les films de la journée, des soldats chargés de contenir la foule finissent par danser avec elle.", open: "ratm",
    story: [
      {h: "Le sommet"},
      {p: "En août 1991, Metallica publie un disque à pochette noire, plus lent, plus simple. Il s'en vendra plus de trente millions. Les vieux fans parlent de trahison. Les nouveaux remplissent les stades. Enter Sandman parle d'un enfant qui a peur de s'endormir. On la passera dans les stades de baseball comme dans les mariages."},
      {h: "Le sous-sol"},
      {who: "Chuck Schuldiner", role: "Le groupe Death, en Floride", pic: "death", p: "Guitares très basses, batterie en rafale, voix de caverne : le death metal naît surtout autour de Tampa. Schuldiner, doux et curieux, le rend de plus en plus complexe. Il meurt d'une tumeur au cerveau en 2001, à 34 ans. Ses parents ont toujours soutenu son groupe. Pour comprendre ces voix, il faut oublier les paroles et les écouter comme un instrument, une sorte de basse humaine."},
      {p: "À Birmingham encore, Napalm Death joue si vite que l'on parle de grindcore. Sa chanson You Suffer dure un peu plus d'une seconde. C'est un record du monde. Le groupe, très engagé, parle pourtant de pauvreté et de droits des animaux. Il faut lire la feuille des paroles pour s'en apercevoir. Sous le bruit, il y a souvent quelqu'un de très poli.", pic: "napalm"},
      {p: "Cannibal Corpse écrit des horreurs de film de série B. L'Allemagne a longtemps interdit ses pochettes."},
      {h: "Norvège"},
      {p: "Au début des années 1990, à Oslo et Bergen, quelques très jeunes musiciens inventent un son glacé, enregistré exprès avec du mauvais matériel. Certains passent aux actes. Des églises en bois sont incendiées, dont celle de Fantoft, en juin 1992. En 1993, un musicien, Varg Vikernes, en assassine un autre, Euronymous. Il est condamné à 21 ans de prison. Ses idées sont racistes. Beaucoup de groupes de black metal les rejettent. Le musée raconte ces crimes sans en faire une légende."},
      {h: "Texas, Los Angeles"},
      {p: "Pantera, avec le guitariste Dimebag Darrell, donne au metal un balancement de boxeur. Le guitariste sera tué sur scène par un déséquilibré en 2004. Walk, en 1992, avance par à-coups, comme quelqu'un qui te barre le passage. On balance la tête sans même l'avoir décidé, lentement, avec toute la salle.", pic: "pantera"},
      {p: "Rage Against the Machine mêle rap et guitares, et ne parle que de politique. Au dos de leur premier disque, ils précisent qu'aucune machine n'a servi : tous ces bruits de sirène viennent d'une guitare."},
      {note: "Racines", p: "En 1996, pour l'album Roots, Sepultura part enregistrer avec des Indiens Xavante, dans le Mato Grosso. Les tambours du Brésil entrent dans le metal. Des groupes du monde entier se demandent alors ce qu'ils ont, eux, à la maison.", pic: "cavalera"}
    ],
    keep: ["L'album noir de Metallica, en 1991, fait du metal une musique de stade.", "Dans l'ombre naissent le death metal, le grindcore et le black metal norvégien."],
    next: "Le metal est allé au bout de la vitesse, de la lenteur et de l'horreur. Reste un sujet que ces hommes n'abordaient presque jamais : ce qui leur est arrivé, à eux, quand ils étaient petits."
  },
  masques: {
    when: "1997-2010", place: "Californie, Iowa, Berlin, Wacken", title: "Des masques et de la boue",
    here: "Wacken, nord de l'Allemagne, un début d'août. Le village compte moins de deux mille habitants et beaucoup de vaches. Cette semaine, des dizaines de milliers de personnes en noir cherchent leur chemin.", open: "wacken",
    story: [
      {h: "Le neo metal"},
      {note: "Des guitares à sept cordes", p: "Une guitare a d'ordinaire six cordes. Celles de Korn en ont sept : une de plus, dans les graves. On ne joue presque plus de solos. On frappe, on arrête, on refrappe, et le silence entre deux coups fait plus de mal que le bruit. Un DJ vient parfois gratter ses disques au milieu."},
      {p: "Korn, de Californie, accorde ses guitares encore plus bas, ajoute des rythmes de hip-hop, et son chanteur raconte son enfance maltraitée. Des millions d'adolescents s'y reconnaissent. Il s'appelle Jonathan Davis, et il joue aussi de la cornemuse. Sur la fin de leur premier album, il pleure pour de vrai, et la bande tourne toujours.", pic: "korn"},
      {p: "Dans l'Iowa, neuf hommes en combinaison et masques d'horreur font un vacarme d'usine. Ils s'appellent Slipknot. Chacun porte un numéro, de zéro à huit. Wait and Bleed, en 1999, cache sous les cris un refrain que l'on retient tout de suite. Les masques changent à chaque album, et personne n'est obligé de sourire.", pic: "slipknot"},
      {p: "System of a Down, quatre Américains d'origine arménienne, crie, danse et rappelle un génocide dont les livres parlaient peu. Leur album Toxicity est numéro 1 aux États-Unis la semaine du 11 septembre 2001. Après les attentats, leur chanson Chop Suey! est retirée de nombreuses radios, à cause de ses paroles sur la mort. Elle n'en devient que plus célèbre.", pic: "soad"},
      {h: "L'Europe"},
      {who: "Rammstein", role: "Six hommes de l'ancienne Allemagne de l'Est", pic: "rammstein", p: "Ils chantent en allemand, et le monde entier chante avec eux. Leur vraie spécialité est le feu : le chanteur, Till Lindemann, a passé le diplôme d'artificier. Leurs provocations divisent, et ils y tiennent. Sur scène, il porte des ailes qui crachent des flammes de plusieurs mètres."},
      {p: "En Finlande, le claviériste Tuomas Holopainen a l'idée d'une voix d'opéra sur des guitares. Nightwish fait de Tarja Turunen une star. En 2005, le groupe la renvoie par une lettre ouverte, juste après un concert. Elle dit l'avoir apprise en lisant, comme tout le monde. Le groupe continue avec d'autres chanteuses, et elle, de son côté, avec les siens.", pic: "tarja"},
      {p: "En Suède, Opeth passe du grognement au murmure dans la même chanson. Son chanteur, Mikael Åkerfeldt, collectionne les disques de rock des années 1970, et cela s'entend."},
      {h: "Les villages du metal"},
      {p: "Le festival de Wacken avait commencé en 1990 devant 800 personnes. En France, le Hellfest s'installe en 2006 à Clisson, au milieu des vignes. On y vient en famille. Quand il pleut, le champ devient une mare. Les gens glissent, rient, et se relèvent les uns les autres. C'est une règle non écrite de ces concerts : si quelqu'un tombe, on s'arrête et on le ramasse."},
      {note: "Vol 666", p: "En 2008, Iron Maiden fait le tour du monde dans son propre Boeing. Aux commandes : le chanteur, Bruce Dickinson, pilote professionnel. À l'atterrissage, il va se changer et monte sur scène.", pic: "pilote"}
    ],
    keep: ["Korn, Slipknot et System of a Down parlent à une nouvelle génération.", "L'Europe invente ses propres sons et ses grands festivals, Wacken et le Hellfest."],
    next: "Quarante ans ont passé depuis les cassettes recopiées. Les héros du début ont des cheveux blancs, ou n'en ont plus. À Birmingham, le plus fragile de tous veut chanter une dernière fois, à deux pas de l'usine où tout a commencé."
  },
  aujourdhui: {
    when: "Depuis 2011", place: "Birmingham, Paris, New Delhi", title: "Retour à la maison",
    here: "Birmingham, 5 juillet 2025. Le stade est à deux pas de sa maison d'enfance. Ozzy Osbourne ne peut plus marcher. Il apparaît assis sur un trône noir, tape dans ses mains, très ému. Quarante mille personnes chantent pour lui.", open: "hellfest",
    story: [
      {h: "L'adieu"},
      {who: "Ozzy Osbourne", role: "1948-2025", pic: "rue", p: "Metallica, Slayer, Pantera, Gojira : tous sont venus jouer ses chansons. Les bénéfices vont à des hôpitaux et à la recherche contre la maladie de Parkinson, dont il souffre. Il chante cinq titres seul, puis quatre avec Black Sabbath, réuni au complet pour la première fois depuis vingt ans. Il meurt dix-sept jours plus tard. Dans les gradins, des grands-parents en veste à écussons expliquent à leurs petits-enfants qui est qui."},
      {p: "La ville a fermé ses rues pour laisser passer le cortège. Des milliers de gens criaient son nom. Sur le pont de Birmingham qui porte le nom du groupe, les fleurs montent plus haut que le banc.", pic: "maison"},
      {p: "Lemmy était parti fin 2015, quatre jours après ses 70 ans. Il avait donné son dernier concert deux semaines plus tôt."},
      {h: "Paris, 26 juillet 2024"},
      {p: "Pour l'ouverture des Jeux olympiques, des musiciens apparaissent aux fenêtres de la Conciergerie, où Marie-Antoinette fut prisonnière. Ce sont les Français de Gojira, avec la chanteuse d'opéra Marina Viotti. Un milliard de téléspectateurs découvrent la double pédale. Un mois plus tôt, personne n'aurait parié là-dessus. Le lendemain, leurs morceaux sont écoutés partout, et leur interprétation gagne un Grammy en 2025."},
      {h: "Partout"},
      {p: "À New Delhi, Bloodywood mêle tambour dhol, flûte et guitares. Ils avaient commencé en transformant des tubes pop en plaisanteries. Leurs propres chansons parlent de harcèlement et de courage.", pic: "bloodywood"},
      {p: "Orphaned Land, d'Israël, chante la paix et compte des fans dans des pays arabes qui n'ont pas le droit de le recevoir.", pic: "orphaned"},
      {p: "Au Japon, Babymetal ajoute des danses de pop. Trois adolescentes et des musiciens masqués : tout le monde a cru à une blague, jusqu'au premier concert. En Suède, Ghost se déguise en clergé et écrit des refrains dignes d'ABBA. Aujourd'hui, les festivals les mettent en grandes lettres sur les affiches, à côté des anciens."},
      {p: "Au Canada, Courtney LaPlante, de Spiritbox, passe d'un souffle à un rugissement.", pic: "spiritbox"},
      {p: "Longtemps, on demandait aux chanteuses qui grognent si c'était bien leur voix. On ne demande plus.", pic: "archenemy"},
      {p: "Chaque mois de juin, Clisson devient l'une des plus grandes villes du département."},
      {p: "Au milieu des vignes, les commerçants ont appris à servir du muscadet à des Vikings tatoués. On vient de loin, parfois avec des bébés portant un casque sur les oreilles, et tout le monde campe ensemble."},
      {note: "Le conseil du musée", p: "En 2022, une série télévisée a remis Master of Puppets dans les classements. Certains anciens ont râlé contre les nouveaux venus. Metallica leur a répondu que tout le monde était le bienvenu. Entre donc, et si tu tombes, on te relèvera."}
    ],
    keep: ["Ozzy Osbourne fait ses adieux à Birmingham le 5 juillet 2025, dix-sept jours avant sa mort.", "De Gojira à Bloodywood, le metal se joue sur tous les continents."]
  }
};
