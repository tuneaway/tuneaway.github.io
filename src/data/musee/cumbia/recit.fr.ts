/* Cumbia, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Cumbia, Río Magdalena, Los Gaiteros de San Jacinto, Lucho Bermúdez, Discos Fuentes, La Sonora Dinamita, Andrés Landero, Totó la Momposina, Chicha (musique), Juaneco y su Combo, Rigo Tovar, Celso Piña, Cumbia rebajada, Selena, Cumbia villera, Bomba Estéreo. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  cote: {
    when: "Avant 1940", place: "Côte caraïbe, Colombie", title: "Autour des bougies",
    here: "Un village près du fleuve Magdalena, une nuit chaude des années 1890. Pas de scène. Les musiciens sont au centre, et l'on tourne autour d'eux. Les femmes tiennent un paquet de bougies allumées, haut, comme une torche. Un pied avance. L'autre traîne.", open: "gaita",
    story: [
      {h: "Trois peuples, une ronde"},
      {p: "On ne sait pas exactement quand la cumbia est née. Au XIXe siècle, des voyageurs la décrivent déjà dans leurs carnets, souvent avec un peu de peur et beaucoup d'encre. Ils parlent de feux, de cercles et de tambours que l'on entend à des kilomètres."},
      {p: "Le grand fleuve descend des Andes jusqu'à la mer des Caraïbes. Sur ses rives se croisent des Indiens, les descendants d'Africains arrachés à leur pays et vendus à Carthagène, et des Espagnols. Les tambours viennent d'Afrique. Les flûtes sont indiennes. Les robes et la langue sont d'Espagne. La cumbia est ce qui arrive quand personne ne reste chez soi. Le village de San Basilio de Palenque, près de Carthagène, a même été fondé par des esclaves en fuite. On y parle encore une langue à soi, et l'on y enterre les morts en chantant.", pic: "fleuve"},
      {p: "On raconte que le pas traînant vient des fers aux pieds des esclaves. C'est peut-être une légende. Beaucoup de Colombiens y tiennent, car elle dit quelque chose de vrai. On danse avec ce que l'on a perdu, disent certains vieux."},
      {who: "La gaita", role: "Une flûte, de la cire et une plume", p: "Une longue tige de cactus, vidée. En haut, une boule de cire d'abeille et de charbon, plantée d'une plume d'oie dans laquelle on souffle. La gaita femelle joue la mélodie. La gaita mâle répond avec deux notes, pendant que l'autre main secoue une maraca. Autour, trois tambours. C'est tout, et c'est immense. Le même joueur tient les deux, sans regarder ses mains."},
      {p: "Des familles de San Jacinto se la transmettent depuis des générations.", pic: "gaiteros"},
      {p: "Assis en ligne, tout en blanc, l'un d'eux tient le tambour entre les genoux.", pic: "feu"},
      {p: "Le chapeau tressé vient lui aussi des Indiens Zenú. Plus il est fin, plus on peut le plier. Les paysans racontent leur famille dans les dessins noirs et blancs de la paille.", pic: "chapeau"},
      {h: "Interdit de tourner"},
      {p: "Les curés et les maires n'aiment pas ces rondes de nuit. On les tolère les jours de fête, hors de la ville. Les bonnes familles de la côte préfèrent la valse. Elles ouvrent pourtant leur fenêtre pour écouter. Deux générations plus tard, leurs petits-enfants danseront la même chose, en tenue de soirée, dans les clubs privés. Les patrons, eux, laissent faire : un ouvrier qui a dansé revient plus facilement lundi."},
      {note: "Le tambour qui appelle", p: "L'alegre, le tambour joyeux, improvise. Le llamador, plus petit, frappe toujours sur le contretemps. C'est lui qui te fait bouger, même assis. Un troisième, la tambora, donne les coups graves, avec deux baguettes."}
    ],
    keep: ["La cumbia naît au bord du Magdalena, d'un mélange de tambours africains et de flûtes indiennes.", "Elle est pauvre, noire, indienne et campagnarde. Un clarinettiste va lui mettre un nœud papillon."],
    next: "Au village, un air se transmet par l'oreille et ne quitte pas la rive. Mais une chose nouvelle arrive au port, dans une caisse en bois : un poste de radio. Un jeune clarinettiste l'écoute, et se demande comment faire entrer un village dans un orchestre."
  },
  bigband: {
    when: "1940-1959", place: "Carthagène, Bogotá, Barranquilla", title: "Le nœud papillon",
    here: "Bogotá, 1946. L'hôtel Granada, le plus chic de la capitale, à 2 600 mètres d'altitude. Il fait froid, les gens portent du gris. Un orchestre venu de la côte attaque. Quelques couples restent figés. Une dame enlève ses gants.", open: "carthagene",
    story: [
      {h: "La côte monte à la capitale"},
      {who: "Lucho Bermúdez", role: "La clarinette en smoking", p: "Fils d'un village de la côte, il joue de tout à 10 ans. Il a l'idée d'écrire les rythmes des tambours pour un orchestre comme ceux de Benny Goodman. Trompettes, saxophones, chanteuse en robe longue : Matilde Díaz, qui deviendra sa femme. Les beaux quartiers, qui refusaient cette musique de Noirs, la trouvent soudain très élégante. L'homme aux partitions s'appelle Luis Eduardo, mais personne ne l'appelle ainsi. Il écrit des centaines de morceaux, dont Carmen de Bolívar, un hymne à sa ville natale."},
      {p: "Un autre chef, Pacho Galán, travaille à Barranquilla. Vers 1955, il marie deux danses, le merengue et la cumbia, et baptise l'enfant merecumbé. Ay Cosita Linda traverse le continent en quelques mois. Le chanteur américain Nat King Cole la reprend, avec un accent qui fait sourire toute la côte."},
      {p: "L'orchestre remplit les clubs où ses propres musiciens n'auraient pas eu le droit d'entrer comme clients."},
      {p: "À l'embouchure du fleuve, Barranquilla a son carnaval, le port, et les premières radios du pays. On y élit une reine, on s'y déguise en taureau ou en mort, et l'on s'y moque des puissants pendant quatre jours.", pic: "barranquilla"},
      {h: "Un disque, un nom"},
      {p: "À Carthagène, Antonio Fuentes ouvre une radio puis, en 1934, une maison de disques. Il enregistre ce que les autres ne regardent pas : des accordéonistes de village, des chanteurs de rue. Il joue lui-même de la scie musicale et de la guitare hawaïenne. Son label, Discos Fuentes, existe toujours."},
      {h: "L'accordéon"},
      {p: "L'accordéon arrive par contrebande avec des marins allemands. Des vachers l'adoptent pour raconter les nouvelles d'un village à l'autre. Aníbal Velásquez, à Barranquilla, le joue plus vite que tout le monde. On l'appelle le Magicien, et il fait rire son public en jouant l'accordéon dans le dos.", pic: "velasquez"},
      {p: "Ces hommes ne lisent pas la musique. Ils connaissent des centaines de couplets, et en inventent un devant vous si vous leur offrez à boire. Leur genre à eux s'appellera le vallenato, du nom d'une petite ville, Valledupar."},
      {p: "Un jeune journaliste sans un sou, Gabriel García Márquez, traîne avec ces accordéonistes. Il dira que son roman Cent ans de solitude n'est qu'une chanson de ce genre, longue de plusieurs centaines de pages. Il en gardera l'habitude de raconter des miracles d'une voix calme.", pic: "gabo"},
      {p: "La fin de cette période est terrible : une guerre civile que l'on appelle simplement La Violencia fait des centaines de milliers de morts dans les campagnes. Danser devient aussi une façon de tenir."},
      {note: "Porro, gaita, cumbia", p: "La côte a des dizaines de rythmes cousins. Pour vendre des disques à l'étranger, on les a tous rangés sous un seul nom, plus facile à retenir. Les musiciens, eux, continuent de se corriger entre eux : non, cela, ce n'est pas une cumbia."}
    ],
    keep: ["Habillée en orchestre, la cumbia entre dans les salons colombiens et passe à la radio.", "Fuentes déménage son usine à Medellín. Le continent n'a qu'à bien se tenir."],
    next: "La musique est prête à voyager, mais les orchestres coûtent cher et prennent beaucoup de place. Loin de la mer, au milieu des montagnes, une ville sait fabriquer vite, bien et en grande quantité. Elle fait du tissu. Elle va faire des tubes."
  },
  medellin: {
    when: "1960-1974", place: "Medellín", title: "L'usine à danser",
    here: "Medellín, 1961. Dans un studio, on installe une basse électrique, un petit clavier et un joueur de maracas qui ne s'arrête jamais. L'ingénieur lève le pouce. Ce soir, ce disque sera dans un camion. Dans un mois, au Mexique.", open: "coltejer",
    story: [
      {h: "Fuentes"},
      {p: "Medellín est une ville froide et travailleuse, pleine d'usines de tissu. On y presse maintenant des disques. Les musiciens de la côte viennent y enregistrer à la chaîne : la basse simplifie, le tempo se cale, le refrain tombe tout de suite. Les puristes parlent de chucu-chucu, le bruit du guiro. Les gens dansent. Un groupe de jeunes du coin, Los Graduados, chante avec un accent de la montagne, des lunettes et beaucoup de blagues. À Noël, en Colombie, on ne peut toujours pas leur échapper."},
      {p: "Dans la même maison, Los Corraleros de Majagual réunissent les meilleurs accordéonistes de la côte et des cuivres de fanfare. On dirait un mariage qui aurait échappé aux parents. Presque tous les futurs patrons de cette musique passent par ce groupe, puis s'en vont fonder le leur."},
      {who: "La Sonora Dinamita", role: "Explosif, en effet", pic: "dinamita", p: "Antonio Fuentes assemble ce groupe en 1960 autour du chanteur Lucho Argaín. Des cuivres, des voix qui se répondent, des doubles sens à chaque ligne. Séparé puis refait, le groupe devient si populaire au Mexique qu'il finit par y vivre. Aujourd'hui, plusieurs Sonoras portent le même nom, et chacune dit être la bonne."},
      {p: "Le 31 décembre 2019, dans la rue. Une année ne commence pas sans elle.", pic: "dinamita2"},
      {h: "Le roi et le crapaud"},
      {p: "Andrés Landero, de San Jacinto, joue sur son accordéon les mélodies de la gaita. On l'appelle le roi de la cumbia. Joe Strummer, le chanteur des Clash, passera ses disques à ses amis jusqu'à la fin de sa vie. Il chante la terre sèche, le tabac et les amis partis."},
      {p: "Lisandro Meza, lui, a toujours un chapeau et une histoire drôle. Il a quitté Los Corraleros pour être chef chez lui.", pic: "meza"},
      {h: "La chanson du pétrole"},
      {p: "En 1960, dans la ville pétrolière de Barrancabermeja, un musicien écrit un air pour clarinette. On y ajoute des paroles sur une danseuse noire à la jupe rouge. La pollera colorá devient presque un deuxième hymne national. Le clarinettiste s'appelle Juan Madera, et le parolier Wilson Choperena. On y salue une femme que tout un quai regardait passer."},
      {p: "En 1968, on fonde un festival pour le vallenato, le cousin à accordéon. On y élit un roi chaque année, avec un sérieux absolu. L'écrivain García Márquez a poussé l'idée, avec des amis et beaucoup de whisky.", pic: "festival"},
      {p: "Les disques voyagent par bateau, dans les valises, sur les ondes de nuit. À chaque frontière, quelqu'un enlève un tambour et ajoute ce qu'il a sous la main. C'est ainsi qu'une musique fait des enfants sans divorcer."},
      {note: "La guacharaca", p: "Un bout de palmier creusé d'encoches, que l'on frotte avec une fourchette de fer. C'est le tchiki-tchi. Enlève-le, et il ne reste plus de cumbia."}
    ],
    keep: ["Medellín transforme la cumbia en produit simple, dansant et exportable partout.", "Au Pérou, dans une ville sans route, des ouvriers du pétrole branchent une guitare."],
    next: "Une valise s'ouvre au Pérou, une autre au Mexique, une troisième en Argentine. Dans chacune, il y a le même disque. Personne ne joue la leçon correctement. C'est la meilleure nouvelle de toute cette histoire, car il va en naître cinq ou six musiques nouvelles."
  },
  voyage: {
    when: "1975-1989", place: "Iquitos, Lima, Monterrey, Mexico", title: "À chacun sa cumbia",
    here: "Iquitos, au Pérou, 1975. La plus grande ville du monde sans route pour y aller : il faut un avion ou un bateau. Sur scène, six garçons en plumes de perroquet. La guitare imite un oiseau, l'orgue une grenouille.", open: "destellos",
    story: [
      {h: "La jungle électrique"},
      {p: "Le pétrole vient d'arriver en Amazonie, avec des salaires et des magasins de guitares. Juaneco y su Combo s'habille comme les Indiens Shipibo. En 1977, cinq de ses membres meurent dans un accident d'avion. Le groupe continuera, avec leurs photos. Leur chanson la plus connue, Ya se ha muerto mi abuelo, annonce la mort du grand-père et fait danser tout le monde.", pic: "iquitos"},
      {who: "Los Mirlos", role: "Les merles", pic: "mirlos", p: "La famille Rodríguez vient de Moyobamba, dans la forêt. Jorge, le chef, porte une casquette et parle à la guitare comme à une personne. Danny Johnston lui répond avec des notes en écho, héritées du surf californien. Quarante ans plus tard, ils joueront à Coachella. Leur chanson La danza de los mirlos sort de la forêt sans billet de retour."},
      {p: "À Lima, Enrique Delgado et Los Destellos avaient ouvert la voie dès 1968 en mêlant cumbia, rock et musique des Andes. On parle de chicha, du nom de la bière de maïs. Des paysans arrivés en ville en font leur drapeau. On les a longtemps regardés de haut. À Lima, dire chicha était presque une insulte."},
      {h: "Le Mexique"},
      {p: "À Matamoros, Rigo Tovar, cheveux longs et lunettes noires, ajoute synthétiseur et guitare rock. Il perd la vue peu à peu. En 1979, à Monterrey, on dit qu'il attire plus de monde que le pape, venu la même année. Ses fans l'appellent l'idole des foules.", pic: "rigo"},
      {p: "À Mexico, dans le quartier de Tepito, des hommes empilent des haut-parleurs dans la rue et passent des disques colombiens. Ce sont les sonideros. Entre deux morceaux, ils lisent au micro des messages pour les cousins partis aux États-Unis. On danse dehors, sous une bâche, et l'on peut tout raconter dans un message : un anniversaire, une demande en mariage, un pardon.", pic: "tepito"},
      {h: "Le disque qui ralentit"},
      {p: "À Monterrey, un soir, la platine d'un sonidero, Gabriel Dueñez, surchauffe. Le disque se met à traîner. Les danseurs en redemandent. La cumbia rebajada, la cumbia au ralenti, est née d'une panne. Ceux qui aiment ralentir le font toujours exprès, en retenant le disque avec le doigt."},
      {p: "En Colombie, Joe Arroyo raconte dans Rebelión, en 1986, un esclave de Carthagène qui défend sa femme. On danse, et l'on n'oublie pas. La chanson se termine sur une phrase que tout le monde crie : ne frappez pas la négresse.", pic: "arroyo"},
      {note: "Une passeuse", p: "Totó la Momposina a appris les danses dans les villages, puis étudié à Paris. En 1982, elle accompagne García Márquez à Stockholm pour son prix Nobel, avec ses tambours. Les habits blancs des Suédois et les jupes de la côte se croisent dans l'escalier."}
    ],
    keep: ["La cumbia prend une guitare au Pérou, un synthétiseur au Mexique, et ralentit à Monterrey.", "Au Texas, une jeune fille chante en espagnol sans vraiment le parler."],
    next: "Le Texas, le nord du Mexique et la banlieue de Buenos Aires ont maintenant leur propre façon de traîner le pied. Trois jeunes gens y grandissent : une fille dans un bus, un garçon sur une colline et un autre sur une moto."
  },
  villera: {
    when: "1990-2005", place: "Texas, Monterrey, Buenos Aires", title: "La musique des quartiers",
    here: "Banlieue de Buenos Aires, 1999. Un garçon qui livrait des pizzas a eu un accident de moto. Avec l'argent de l'assurance, il s'est acheté un clavier qui se porte comme une guitare. Il a perdu son groupe, viré pour des paroles trop crues. Il en monte un autre.", open: "tejano",
    story: [
      {h: "Selena"},
      {who: "Selena", role: "La reine du Texas", pic: "selena", p: "Elle chante depuis l'enfance avec son frère et sa sœur, dans un bus qui tombe en panne. Son père lui a appris les paroles espagnoles à l'oreille. Elle dessine ses costumes. En 1994, Bidi Bidi Bom Bom, une cumbia inventée en jouant avec les sons, fait danser tout le continent. Le 31 mars 1995, la présidente de son fan-club la tue. Elle avait 23 ans. Des milliers de petites filles portent son prénom. Au Texas, on lui reproche son espagnol, et au Mexique aussi. Elle rit, se trompe, recommence, et on l'adore pour cela."},
      {p: "Sur cette photo, elle a 15 ans et vient déjà de gagner des prix."},
      {h: "Retour aux sources"},
      {p: "En 1993, Carlos Vives, acteur de feuilleton, reprend de vieux airs de village avec un groupe de rock et un accordéoniste hors pair, Egidio Cuadrado. Le disque s'appelle Clásicos de la Provincia. Les gens de la ville découvrent la musique de leur propre pays, comme une chambre fermée depuis longtemps.", pic: "vives"},
      {p: "La Colombie, en pleine guerre des cartels, redevient fière d'une chose au moins. Cuadrado, roi du vallenato, joue en chapeau tressé dans les plus grandes salles du monde.", pic: "egidio"},
      {h: "Le rebelle de l'accordéon"},
      {p: "Celso Piña a appris l'accordéon seul, sur une colline pauvre de Monterrey, en réparant des hôpitaux le jour. En 2001, Cumbia sobre el río réunit cumbia, reggae et rap. Un soir, García Márquez en personne danse devant lui. On le surnomme le rebelle de l'accordéon. Il est mort en 2019, un lendemain de concert.", pic: "pina"},
      {p: "Au Mexique, une autre famille prépare sa revanche. Los Ángeles Azules, six frères et sœurs d'un quartier populaire de Mexico, jouent une cumbia romantique, avec de longues phrases tendres. On les trouve démodés. En 2013, ils réenregistrent leurs chansons avec un orchestre et de jeunes chanteurs. En 2018, ils jouent à Coachella."},
      {h: "La cumbia de la villa"},
      {p: "Le livreur de pizzas s'appelle Pablo Lescano, et le groupe Damas Gratis, gratuit pour les dames. La cumbia villera parle de la villa, le bidonville : police, drogue, vols, et beaucoup d'humour. Elle est parfois brutale et souvent dure avec les femmes. En 2001, l'Argentine fait faillite. L'État veut la bannir de la télévision. Trop tard, les quartiers riches la dansent dans leurs mariages. Lescano raconte qu'il voulait seulement parler comme ses voisins. On l'accuse d'encourager les voleurs. Il répond qu'il n'a pas inventé la pauvreté.", pic: "damas"},
      {note: "Deux temps, trois pays", p: "En Colombie, on glisse. Au Mexique, on tourne beaucoup. En Argentine, on saute en levant les bras. Le tambour, au fond, n'a pas changé. Au Pérou, on regarde la guitare."}
    ],
    keep: ["Selena, Celso Piña et Pablo Lescano donnent à la cumbia la voix des quartiers.", "Des étudiants de Bogotá font sécher un vieux disque et le branchent à un ordinateur."],
    next: "La cumbia est maintenant partout, et presque toujours du mauvais côté de la ville. Il reste à convaincre ceux qui ont un ordinateur, un diplôme et une collection de disques de rock. Certains vont fouiller dans les caisses de leur grand-père."
  },
  aujourdhui: {
    when: "Depuis 2006", place: "Bogotá, Mexico, Rennes, le stade", title: "Le continent dans un pas",
    here: "Nous y sommes. Une place de Mexico, le soir. Des lumières de fête foraine, un mur de haut-parleurs. Une dame de 70 ans danse avec un garçon tatoué. Personne ne les regarde : tout le monde fait pareil.", open: "rompe",
    story: [
      {h: "L'ordinateur et la gaita"},
      {who: "Bomba Estéreo", role: "L'électricité de Santa Marta", pic: "bomba", p: "Simón Mejía programme, Li Saumet rappe et chante. En 2008, Fuego met la flûte et le tambour dans un club. En 2015, Soy Yo dit à une petite fille d'aimer ses lunettes et son vélo. Des millions d'enfants latino-américains s'y reconnaissent. On reconnaît la robe de la côte sous les couleurs fluorescentes."},
      {p: "Systema Solar joue comme un camion de carnaval et projette des images sur les murs.", pic: "systema"},
      {p: "À Buenos Aires, en 2006, un club ouvre un soir par semaine sous le nom de Zizek. De jeunes producteurs y passent leurs ordinateurs dans la vieille cumbia. Leur label, ZZK, envoie ensuite cette musique jusqu'à Berlin. On appelle cela la cumbia digitale, et les anciens demandent où sont passés les tambours."},
      {p: "En Argentine, La Yegros ajoute les musiques des forêts du Nord. Sa voix rit au milieu des flûtes et des basses.", pic: "yegros"},
      {h: "Cumbia et punk"},
      {p: "Trois frères de Naucalpan jouaient du marimba dans les mariages avec leur père. Le week-end, ils allaient voir des groupes punks. Leur groupe, Son Rompe Pera, fait maintenant les deux à la fois. Ici, à Rennes, en décembre. Leur marimba, un grand clavier de bois, vient de leur père, qui l'avait lui-même reçu du sien."},
      {p: "Lido Pimienta, Colombienne installée au Canada, chante la mémoire noire et indienne de la côte avec un orchestre. Elle dit sur scène aux femmes de venir devant, et les hommes reculent sans discuter.", pic: "lido"},
      {h: "Les stades"},
      {p: "En 2023, Karol G et Shakira remplissent les stades. À la mi-temps d'une finale américaine, en 2020, Shakira avait dansé la champeta et le mapalé de Barranquilla devant cent millions de personnes. Certaines ont ri de son cri de langue. À la maison, tout le monde l'a reconnu. Karol G, elle, vient de Medellín, la ville où l'on fabriquait déjà les tubes en 1960.", pic: "shakira"},
      {p: "Los Mirlos, à 70 ans passés, tournent encore. Un film raconte leur retour, et leurs petits-enfants connaissent les solos.", pic: "merles"},
      {h: "Toujours la ronde"},
      {p: "Une cour d'immeuble, une radio. Il n'en faut pas plus.", pic: "cour"},
      {p: "On retrouve la cumbia au Japon, en Belgique, au Liban. Chacun y ajoute son grain. Au milieu, il y a toujours le llamador, sur le contretemps, et un pied qui traîne. En 2022, la Colombie a inscrit la cumbia traditionnelle à son patrimoine national. Le tambour n'a rien remarqué."},
      {note: "Essaie", p: "Pied droit en arrière, il ne se lève pas tout à fait. Reviens. Même chose de l'autre côté. Imagine que tu tiens des bougies et que tu ne dois pas les éteindre. Voilà, tu tournes autour des musiciens, comme les autres depuis deux siècles."}
    ],
    keep: ["Chaque pays a refait la cumbia à son image, et toutes se reconnaissent en une seconde.", "Une ronde, des bougies, un pied qui traîne : elle avance encore."]
  }
};
