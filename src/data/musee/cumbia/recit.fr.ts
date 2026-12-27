/* Cumbia, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Cumbia, Río Magdalena, Los Gaiteros de San Jacinto, Lucho Bermúdez, Discos Fuentes, La Sonora Dinamita, Andrés Landero, Totó la Momposina, Chicha (musique), Juaneco y su Combo, Rigo Tovar, Celso Piña, Cumbia rebajada, Selena, Cumbia villera, Bomba Estéreo. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  cote: {
    when: "Avant 1940", place: "Côte caraïbe, Colombie", title: "Autour des bougies",
    here: "Un village près du fleuve Magdalena, une nuit chaude des années 1890. Pas de scène. Les musiciens sont au centre, et l'on tourne autour d'eux. Les femmes tiennent un paquet de bougies allumées, haut, comme une torche. Un pied avance. L'autre traîne.",
    story: [
      {h: "Trois peuples, une ronde"},
      {p: "Le grand fleuve descend des Andes jusqu'à la mer des Caraïbes. Sur ses rives se croisent des Indiens, les descendants d'Africains arrachés à leur pays et vendus à Carthagène, et des Espagnols. Les tambours viennent d'Afrique. Les flûtes sont indiennes. Les robes et la langue sont d'Espagne. La cumbia est ce qui arrive quand personne ne reste chez soi.", pic: "fleuve"},
      {p: "On raconte que le pas traînant vient des fers aux pieds des esclaves. C'est peut-être une légende. Beaucoup de Colombiens y tiennent, car elle dit quelque chose de vrai."},
      {who: "La gaita", role: "Une flûte, de la cire et une plume", pic: "gaita", p: "Une longue tige de cactus, vidée. En haut, une boule de cire d'abeille et de charbon, plantée d'une plume d'oie dans laquelle on souffle. La gaita femelle joue la mélodie. La gaita mâle répond avec deux notes, pendant que l'autre main secoue une maraca. Autour, trois tambours. C'est tout, et c'est immense."},
      {p: "Des familles de San Jacinto se la transmettent depuis des générations.", pic: "gaiteros"},
      {p: "Le chapeau tressé vient lui aussi des Indiens Zenú. Plus il est fin, plus on peut le plier.", pic: "chapeau"},
      {h: "Interdit de tourner"},
      {p: "Les curés et les maires n'aiment pas ces rondes de nuit. On les tolère les jours de fête, hors de la ville. Les bonnes familles de la côte préfèrent la valse. Elles ouvrent pourtant leur fenêtre pour écouter. Deux générations plus tard, leurs petits-enfants danseront la même chose, en tenue de soirée, dans les clubs privés."},
      {note: "Le tambour qui appelle", p: "L'alegre, le tambour joyeux, improvise. Le llamador, plus petit, frappe toujours sur le contretemps. C'est lui qui te fait bouger, même assis."}
    ],
    keep: ["La cumbia naît au bord du Magdalena, d'un mélange de tambours africains et de flûtes indiennes.", "Elle est pauvre, noire, indienne et campagnarde. Un clarinettiste va lui mettre un nœud papillon."]
  },
  bigband: {
    when: "1940-1959", place: "Carthagène, Bogotá, Barranquilla", title: "Le nœud papillon",
    here: "Bogotá, 1946. L'hôtel Granada, le plus chic de la capitale, à 2 600 mètres d'altitude. Il fait froid, les gens portent du gris. Un orchestre venu de la côte attaque. Quelques couples restent figés. Une dame enlève ses gants.",
    story: [
      {h: "La côte monte à la capitale"},
      {who: "Lucho Bermúdez", role: "La clarinette en smoking", pic: "carthagene", p: "Fils d'un village de la côte, il joue de tout à 10 ans. Il a l'idée d'écrire les rythmes des tambours pour un orchestre comme ceux de Benny Goodman. Trompettes, saxophones, chanteuse en robe longue : Matilde Díaz, qui deviendra sa femme. Les beaux quartiers, qui refusaient cette musique de Noirs, la trouvent soudain très élégante."},
      {p: "L'orchestre remplit les clubs où ses propres musiciens n'auraient pas eu le droit d'entrer comme clients."},
      {p: "À l'embouchure du fleuve, Barranquilla a son carnaval, le port, et les premières radios du pays.", pic: "barranquilla"},
      {h: "Un disque, un nom"},
      {p: "À Carthagène, Antonio Fuentes ouvre une radio puis, en 1934, une maison de disques. Il enregistre ce que les autres ne regardent pas : des accordéonistes de village, des chanteurs de rue. Il joue lui-même de la scie musicale et de la guitare hawaïenne."},
      {h: "L'accordéon"},
      {p: "L'accordéon arrive par contrebande avec des marins allemands. Des vachers l'adoptent pour raconter les nouvelles d'un village à l'autre. Aníbal Velásquez, à Barranquilla, le joue plus vite que tout le monde.", pic: "velasquez"},
      {p: "Un jeune journaliste sans un sou, Gabriel García Márquez, traîne avec ces accordéonistes. Il dira que son roman Cent ans de solitude n'est qu'une chanson de ce genre, longue de plusieurs centaines de pages.", pic: "gabo"},
      {p: "La fin de cette période est terrible : une guerre civile que l'on appelle simplement La Violencia fait des centaines de milliers de morts dans les campagnes. Danser devient aussi une façon de tenir."},
      {note: "Porro, gaita, cumbia", p: "La côte a des dizaines de rythmes cousins. Pour vendre des disques à l'étranger, on les a tous rangés sous un seul nom, plus facile à retenir."}
    ],
    keep: ["Habillée en orchestre, la cumbia entre dans les salons colombiens et passe à la radio.", "Fuentes déménage son usine à Medellín. Le continent n'a qu'à bien se tenir."]
  },
  medellin: {
    when: "1960-1974", place: "Medellín", title: "L'usine à danser",
    here: "Medellín, 1961. Dans un studio, on installe une basse électrique, un petit clavier et un joueur de maracas qui ne s'arrête jamais. L'ingénieur lève le pouce. Ce soir, ce disque sera dans un camion. Dans un mois, au Mexique.",
    story: [
      {h: "Fuentes"},
      {p: "Medellín est une ville froide et travailleuse, pleine d'usines de tissu. On y presse maintenant des disques. Les musiciens de la côte viennent y enregistrer à la chaîne : la basse simplifie, le tempo se cale, le refrain tombe tout de suite. Les puristes parlent de chucu-chucu, le bruit du guiro. Les gens dansent.", pic: "coltejer"},
      {who: "La Sonora Dinamita", role: "Explosif, en effet", pic: "dinamita", p: "Antonio Fuentes assemble ce groupe en 1960 autour du chanteur Lucho Argaín. Des cuivres, des voix qui se répondent, des doubles sens à chaque ligne. Séparé puis refait, le groupe devient si populaire au Mexique qu'il finit par y vivre. Aujourd'hui, plusieurs Sonoras portent le même nom, et chacune dit être la bonne."},
      {h: "Le roi et le crapaud"},
      {p: "Andrés Landero, de San Jacinto, joue sur son accordéon les mélodies de la gaita. On l'appelle le roi de la cumbia. Joe Strummer, le chanteur des Clash, passera ses disques à ses amis jusqu'à la fin de sa vie."},
      {p: "Lisandro Meza, lui, a toujours un chapeau et une histoire drôle.", pic: "meza"},
      {h: "La chanson du pétrole"},
      {p: "En 1960, dans la ville pétrolière de Barrancabermeja, un musicien écrit un air pour clarinette. On y ajoute des paroles sur une danseuse noire à la jupe rouge. La pollera colorá devient presque un deuxième hymne national."},
      {p: "En 1968, on fonde un festival pour le vallenato, le cousin à accordéon. On y élit un roi chaque année, avec un sérieux absolu.", pic: "festival"},
      {p: "Les disques voyagent par bateau, dans les valises, sur les ondes de nuit. À chaque frontière, quelqu'un enlève un tambour et ajoute ce qu'il a sous la main."},
      {note: "La guacharaca", p: "Un bout de palmier creusé d'encoches, que l'on frotte avec une fourchette de fer. C'est le tchiki-tchi. Enlève-le, et il ne reste plus de cumbia."}
    ],
    keep: ["Medellín transforme la cumbia en produit simple, dansant et exportable partout.", "Au Pérou, dans une ville sans route, des ouvriers du pétrole branchent une guitare."]
  },
  voyage: {
    when: "1975-1989", place: "Iquitos, Lima, Monterrey, Mexico", title: "À chacun sa cumbia",
    here: "Iquitos, au Pérou, 1975. La plus grande ville du monde sans route pour y aller : il faut un avion ou un bateau. Sur scène, six garçons en plumes de perroquet. La guitare imite un oiseau, l'orgue une grenouille.",
    story: [
      {h: "La jungle électrique"},
      {p: "Le pétrole vient d'arriver en Amazonie, avec des salaires et des magasins de guitares. Juaneco y su Combo s'habille comme les Indiens Shipibo. En 1977, cinq de ses membres meurent dans un accident d'avion. Le groupe continuera, avec leurs photos.", pic: "iquitos"},
      {who: "Los Mirlos", role: "Les merles", pic: "mirlos", p: "La famille Rodríguez vient de Moyobamba, dans la forêt. Jorge, le chef, porte une casquette et parle à la guitare comme à une personne. Danny Johnston lui répond avec des notes en écho, héritées du surf californien. Quarante ans plus tard, ils joueront à Coachella."},
      {p: "À Lima, Enrique Delgado et Los Destellos avaient ouvert la voie dès 1968 en mêlant cumbia, rock et musique des Andes. On parle de chicha, du nom de la bière de maïs. Des paysans arrivés en ville en font leur drapeau.", pic: "destellos"},
      {h: "Le Mexique"},
      {p: "À Matamoros, Rigo Tovar, cheveux longs et lunettes noires, ajoute synthétiseur et guitare rock. Il perd la vue peu à peu. En 1979, à Monterrey, on dit qu'il attire plus de monde que le pape, venu la même année.", pic: "rigo"},
      {p: "À Mexico, dans le quartier de Tepito, des hommes empilent des haut-parleurs dans la rue et passent des disques colombiens. Ce sont les sonideros. Entre deux morceaux, ils lisent au micro des messages pour les cousins partis aux États-Unis.", pic: "tepito"},
      {h: "Le disque qui ralentit"},
      {p: "À Monterrey, un soir, la platine d'un sonidero, Gabriel Dueñez, surchauffe. Le disque se met à traîner. Les danseurs en redemandent. La cumbia rebajada, la cumbia au ralenti, est née d'une panne."},
      {p: "En Colombie, Joe Arroyo raconte dans Rebelión, en 1986, un esclave de Carthagène qui défend sa femme. On danse, et l'on n'oublie pas.", pic: "arroyo"},
      {note: "Une passeuse", p: "Totó la Momposina a appris les danses dans les villages, puis étudié à Paris. En 1982, elle accompagne García Márquez à Stockholm pour son prix Nobel, avec ses tambours."}
    ],
    keep: ["La cumbia prend une guitare au Pérou, un synthétiseur au Mexique, et ralentit à Monterrey.", "Au Texas, une jeune fille chante en espagnol sans vraiment le parler."]
  },
  villera: {
    when: "1990-2005", place: "Texas, Monterrey, Buenos Aires", title: "La musique des quartiers",
    here: "Banlieue de Buenos Aires, 1999. Un garçon qui livrait des pizzas a eu un accident de moto. Avec l'argent de l'assurance, il s'est acheté un clavier qui se porte comme une guitare. Il a perdu son groupe, viré pour des paroles trop crues. Il en monte un autre.",
    story: [
      {h: "Selena"},
      {who: "Selena", role: "La reine du Texas", pic: "selena", p: "Elle chante depuis l'enfance avec son frère et sa sœur, dans un bus qui tombe en panne. Son père lui a appris les paroles espagnoles à l'oreille. Elle dessine ses costumes. En 1994, Bidi Bidi Bom Bom, une cumbia inventée en jouant avec les sons, fait danser tout le continent. Le 31 mars 1995, la présidente de son fan-club la tue. Elle avait 23 ans. Des milliers de petites filles portent son prénom."},
      {p: "Sur cette photo, elle a 15 ans et vient déjà de gagner des prix.", pic: "tejano"},
      {h: "Retour aux sources"},
      {p: "En 1993, Carlos Vives, acteur de feuilleton, reprend de vieux airs de village avec un groupe de rock et un accordéoniste hors pair, Egidio Cuadrado.", pic: "vives"},
      {p: "La Colombie, en pleine guerre des cartels, redevient fière d'une chose au moins.", pic: "egidio"},
      {h: "Le rebelle de l'accordéon"},
      {p: "Celso Piña a appris l'accordéon seul, sur une colline pauvre de Monterrey, en réparant des hôpitaux le jour. En 2001, Cumbia sobre el río réunit cumbia, reggae et rap. Un soir, García Márquez en personne danse devant lui.", pic: "pina"},
      {h: "La cumbia de la villa"},
      {p: "Le livreur de pizzas s'appelle Pablo Lescano, et le groupe Damas Gratis, gratuit pour les dames. La cumbia villera parle de la villa, le bidonville : police, drogue, vols, et beaucoup d'humour. Elle est parfois brutale et souvent dure avec les femmes. En 2001, l'Argentine fait faillite. L'État veut la bannir de la télévision. Trop tard, les quartiers riches la dansent dans leurs mariages.", pic: "damas"},
      {note: "Deux temps, trois pays", p: "En Colombie, on glisse. Au Mexique, on tourne beaucoup. En Argentine, on saute en levant les bras. Le tambour, au fond, n'a pas changé."}
    ],
    keep: ["Selena, Celso Piña et Pablo Lescano donnent à la cumbia la voix des quartiers.", "Des étudiants de Bogotá font sécher un vieux disque et le branchent à un ordinateur."]
  },
  aujourdhui: {
    when: "Depuis 2006", place: "Bogotá, Mexico, Rennes, le stade", title: "Le continent dans un pas",
    here: "Nous y sommes. Une place de Mexico, le soir. Des lumières de fête foraine, un mur de haut-parleurs. Une dame de 70 ans danse avec un garçon tatoué. Personne ne les regarde : tout le monde fait pareil.",
    story: [
      {h: "L'ordinateur et la gaita"},
      {who: "Bomba Estéreo", role: "L'électricité de Santa Marta", pic: "bomba", p: "Simón Mejía programme, Li Saumet rappe et chante. En 2008, Fuego met la flûte et le tambour dans un club. En 2015, Soy Yo dit à une petite fille d'aimer ses lunettes et son vélo. Des millions d'enfants latino-américains s'y reconnaissent."},
      {p: "Systema Solar joue comme un camion de carnaval et projette des images sur les murs.", pic: "systema"},
      {p: "En Argentine, La Yegros ajoute les musiques des forêts du Nord.", pic: "yegros"},
      {h: "Cumbia et punk"},
      {p: "Trois frères de Naucalpan jouaient du marimba dans les mariages avec leur père. Le week-end, ils allaient voir des groupes punks. Leur groupe, Son Rompe Pera, fait maintenant les deux à la fois. Ici, à Rennes, en décembre.", pic: "rompe"},
      {p: "Lido Pimienta, Colombienne installée au Canada, chante la mémoire noire et indienne de la côte avec un orchestre.", pic: "lido"},
      {h: "Les stades"},
      {p: "En 2023, Karol G et Shakira remplissent les stades. À la mi-temps d'une finale américaine, en 2020, Shakira avait dansé la champeta et le mapalé de Barranquilla devant cent millions de personnes. Certaines ont ri de son cri de langue. À la maison, tout le monde l'a reconnu.", pic: "shakira"},
      {p: "Los Mirlos, à 70 ans passés, tournent encore.", pic: "merles"},
      {h: "Toujours la ronde"},
      {p: "Une cour d'immeuble, une radio. Il n'en faut pas plus.", pic: "cour"},
      {p: "On retrouve la cumbia au Japon, en Belgique, au Liban. Chacun y ajoute son grain. Au milieu, il y a toujours le llamador, sur le contretemps, et un pied qui traîne."},
      {note: "Essaie", p: "Pied droit en arrière, il ne se lève pas tout à fait. Reviens. Même chose de l'autre côté. Imagine que tu tiens des bougies et que tu ne dois pas les éteindre."}
    ],
    keep: ["Chaque pays a refait la cumbia à son image, et toutes se reconnaissent en une seconde.", "Une ronde, des bougies, un pied qui traîne : elle avance encore."]
  }
};
