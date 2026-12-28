/* Électro / Synthpop, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Luigi Russolo, Telharmonium, Leon Theremin, Clara Rockmore, Pierre Schaeffer, Halim El-Dabh, Delia Derbyshire, Moog synthesizer, Switched-On Bach, Autobahn, I Feel Love, Oxygène, Frankie Knuckles, Roland TB-303, Roland TR-909, The Belleville Three, Blue Monday, The Haçienda, Love Parade, Berghain, Avicii. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  pionniers: {
    when: "1913-1959", place: "Milan, Moscou, Paris, Le Caire", title: "Des bruits, des fantômes et des trains",
    here: "Milan, 1913. Un peintre italien, Luigi Russolo, écrit que les orchestres sont fatigués. Il propose de faire de la musique avec des moteurs, des sirènes et des explosions.", open: "russolo",
    story: [
      {h: "L'art des bruits"},
      {p: "Russolo construit des caisses en bois avec un pavillon et une manivelle. Elles ronflent, sifflent et craquent. Lors d'un concert à Milan, le public hurle et se bat. Presque toutes ces machines ont été détruites pendant la guerre. Il leur donne des noms de personnages : le ronfleur, le siffleur, le gargouilleur. Il écrit même des partitions pour elles."},
      {p: "Quelques années plus tôt, un Américain avait bâti le Telharmonium, un orgue électrique de plusieurs dizaines de tonnes. On l'écoutait par le téléphone. Il brouillait les conversations, et l'affaire a fait faillite. Son inventeur, Thaddeus Cahill, voulait envoyer de la musique aux hôtels et aux restaurants, contre un abonnement. C'est l'idée de nos plateformes, avec un siècle d'avance.", pic: "telharmonium"},
      {h: "Jouer dans le vide"},
      {who: "Clara Rockmore", role: "Elle joue de l'air", pic: "clara", p: "Vers 1920, un physicien russe, Léon Theremin, remarque que sa main change le son d'un appareil sans le toucher. Il en fait un instrument à deux antennes. Clara Rockmore, violoniste prodige qui a dû arrêter le violon à cause de douleurs au bras, en devient la plus grande interprète. Ses mains flottent, et l'air chante. Theremin a présenté son invention à Lénine, qui a essayé d'en jouer à son tour."},
      {p: "En France, Maurice Martenot présente en 1928 ses ondes, un clavier au son de voix humaine. Le musicien glisse un doigt dans un anneau relié à un fil, et la note se courbe comme une phrase. Le compositeur Olivier Messiaen en fera l'une de ses couleurs préférées.", pic: "ondes"},
      {h: "Couper du son avec des ciseaux"},
      {p: "Au Caire, en 1944, Halim El-Dabh enregistre une cérémonie de guérison sur un fil métallique, puis transforme les voix en studio. C'est l'une des toutes premières musiques électroniques sur enregistrement. De la cérémonie, il ne reste que des échos qui montent et qui se perdent. On dirait des fantômes dans un escalier."},
      {p: "À Paris, en 1948, Pierre Schaeffer enregistre des locomotives. Il répète un bruit, le ralentit, le passe à l'envers. Il appelle ça la musique concrète. Le sampling des rappeurs fait la même chose, quarante ans après. Sa première pièce s'appelle Étude aux chemins de fer. Avec le jeune Pierre Henry, il compose ensuite Symphonie pour un homme seul, faite de pas, de souffles et de cris.", pic: "schaeffer"},
      {note: "Une pièce entière", p: "En 1957, à New York, le synthétiseur RCA Mark II occupe tout un mur. Il faut percer des trous dans du papier pour lui faire jouer quelques secondes de musique. À Cologne, au même moment, Karlheinz Stockhausen fabrique ses sons à partir de vibrations pures, sans aucun instrument. En 1956, le film Planète interdite a la première musique de cinéma entièrement électronique. Bebe et Louis Barron l'ont tirée de circuits qu'ils faisaient chauffer jusqu'à ce qu'ils rendent l'âme.", pic: "rca"}
    ],
    keep: ["Pendant quarante ans, des inventeurs cherchent de nouveaux sons. On les prend pour des fous ou des savants.", "Leurs machines sont énormes et capricieuses. Il en faudrait une qui tienne dans un salon."],
    next: "Des câbles, des murs entiers d'appareils, des heures de travail pour une minute de son. Il faut maintenant quelqu'un d'assez patient pour faire entrer tout cela dans une chanson. Cette personne travaille à la BBC, avec des ciseaux."
  },
  synthes: {
    when: "1960-1979", place: "New York, Londres, Düsseldorf, Munich", title: "Le synthétiseur sort du laboratoire",
    here: "Londres, 1963. La BBC prépare une série de science-fiction, Doctor Who. Pour le générique, une jeune femme de 26 ans découpe des morceaux de bande à la lame de rasoir.", open: "kraftwerk",
    story: [
      {h: "Delia"},
      {p: "Elle s'appelle Delia Derbyshire. Elle n'a pas de synthétiseur : chaque note est une corde pincée ou un son d'appareil de mesure, enregistré, accéléré, puis collé. Le résultat semble venir d'une autre planète. La BBC refuse d'écrire son nom au générique. Elle se sert aussi d'un vieil abat-jour en métal vert, dont elle aime la résonance. Quand le compositeur entend le résultat, il demande s'il a vraiment écrit cela.", pic: "delia"},
      {h: "Le professeur Moog"},
      {who: "Robert Moog", role: "L'ingénieur qui écoutait les musiciens", pic: "moog", p: "Étudiant, il vendait des thérémines en kit. En 1964, avec le compositeur Herbert Deutsch, il met au point un synthétiseur en modules, relié par des câbles, avec un clavier de piano. C'est ce clavier qui change tout : les musiciens savent déjà s'en servir. Il ne se prend pas pour un artiste. Il demande aux musiciens ce qui leur manque, rentre à l'atelier, et l'ajoute. Il ne s'est jamais senti propriétaire d'un son."},
      {p: "En 1968, Wendy Carlos joue du Bach sur cette machine, une note à la fois, pendant des mois. Switched-On Bach se vend à un million d'exemplaires. L'électronique entre dans les salons. Le disque gagne trois Grammy Awards.", pic: "carlos"},
      {p: "Bientôt, le Minimoog tient sous un bras. On peut l'emmener sur scène. Le rock s'en empare, puis le funk, où il remplace souvent la basse. Il a un son gras et chaud, comme une énorme abeille.", pic: "minimoog"},
      {h: "Les hommes-machines"},
      {p: "À Düsseldorf, Kraftwerk construit ses propres batteries électroniques. En 1974, Autobahn raconte un trajet en voiture en vingt-deux minutes. Le groupe s'habille comme des employés de bureau et rêve d'envoyer des robots à sa place. En 1977, Trans-Europe Express imite un train sur ses rails. À New York, des DJ du Bronx passent ce disque allemand dans les fêtes de quartier, et tout le monde danse."},
      {p: "À Paris, Jean-Michel Jarre enregistre Oxygène dans sa cuisine. Plusieurs maisons de disques refusent. Le disque se vendra par millions. Le 14 juillet 1979, Jarre joue place de la Concorde, à Paris. Un million de personnes viennent l'écouter, et des images courent sur les façades.", pic: "jarre"},
      {p: "En 1977, à Munich, Giorgio Moroder et Donna Summer font I Feel Love, presque sans instrument acoustique. En l'entendant, Brian Eno court chez David Bowie et lui annonce qu'il a trouvé le son du futur. Seule la grosse caisse est frappée par un vrai batteur, car la machine n'en faisait pas d'assez lourde. Donna Summer, elle, chante comme si elle flottait au-dessus.", pic: "moroder"},
      {note: "Un son, trois réglages", p: "Un synthétiseur part d'une vibration toute simple. On choisit sa hauteur, on filtre ce qui brille trop, on règle la façon dont elle commence et finit. C'est de la sculpture."}
    ],
    keep: ["Le synthétiseur quitte les laboratoires et devient un instrument comme un autre.", "I Feel Love prouve qu'une machine peut faire danser. Dans une discothèque de Chicago, on prend des notes."],
    next: "Une chanson sans orchestre a vidé les chaises et rempli les pistes. Pendant ce temps, des usines japonaises fabriquent de petites boîtes à rythmes que personne n'achète. Elles vont tomber dans les bonnes mains."
  },
  house: {
    when: "1980-1987", place: "Chicago, Detroit, Sheffield", title: "Une boîte à rythmes et une église",
    here: "Chicago, 1982. Dans un ancien entrepôt, des centaines de jeunes, noirs, latinos, souvent gays, dansent jusqu'à midi. Le lieu s'appelle le Warehouse.", open: "tr909",
    story: [
      {h: "La maison"},
      {who: "Frankie Knuckles", role: "Le parrain de la house", pic: "frankie", p: "La disco est passée de mode, et les nouveaux disques manquent. Alors ce DJ new-yorkais rallonge les anciens, ajoute une batterie électronique, coupe, recommence. Dans les magasins, on réclame la musique du Warehouse. On finit par dire house. Il est mort en 2014. Chicago a donné son nom à une rue. Certaines nuits, il éteint tout, et l'on entend un train traverser la salle d'une enceinte à l'autre."},
      {p: "L'outil principal s'appelle la TR-909. Roland en fabrique environ 10 000, puis arrête, faute de clients. Elles finissent chez les brocanteurs, à des prix d'étudiant."},
      {p: "La TB-303 devait remplacer un bassiste. Personne ne la trouve réaliste, et elle est abandonnée en 1984. À Chicago, le trio Phuture tourne tous les boutons en même temps. La machine gargouille et crie. Voilà l'acid house. Le morceau, Acid Tracks, dure plus de dix minutes et n'a presque pas de mélodie. Il rend les danseurs fous.", pic: "tb303"},
      {p: "Marshall Jefferson, employé de la poste, ajoute un piano de gospel. Move Your Body devient l'hymne de la house.", pic: "jefferson"},
      {h: "Trois lycéens de Belleville"},
      {p: "Près de Detroit, trois amis écoutent Kraftwerk, Prince et du funk à la radio, la nuit. Juan Atkins, Derrick May et Kevin Saunderson imaginent la musique d'une ville où les robots ont remplacé les ouvriers. Ils l'appellent techno. Atkins ouvre la voie, May et Saunderson suivent. Leurs disques se vendent mieux à Londres que dans leur propre ville.", pic: "atkins"},
      {p: "À New York, en 1982, Afrika Bambaataa et le producteur Arthur Baker posent une mélodie de Kraftwerk sur une boîte à rythmes, la TR-808. Planet Rock fait tourner des danseurs sur le dos, dans la rue. C'est ce mélange de rap et de robots que l'on appelle d'abord électro."},
      {h: "Pendant ce temps, à la radio"},
      {p: "En Angleterre, la synthpop remplace les guitares. Depeche Mode débute avec trois petits claviers posés sur scène. Just Can't Get Enough, en 1981, pourrait se jouer avec deux doigts. C'est justement ce qui énerve les guitaristes.", pic: "depeche"},
      {p: "En 1983, New Order sort Blue Monday, sept minutes de batterie électronique et de tristesse. C'est le maxi le plus vendu de l'histoire. La légende dit que sa pochette découpée coûtait si cher que le label perdait de l'argent sur chaque disque. Cette pochette imite une grande disquette d'ordinateur. Le groupe voulait un morceau que les machines puissent jouer seules, pendant qu'il quittait la scène. Le morceau n'a donc ni vrai début ni vraie fin, et c'est parfait pour un DJ.", pic: "neworder"},
      {note: "DJ ou musicien ?", p: "Le DJ choisit, enchaîne, et raconte une histoire avec la musique des autres. À Chicago, il devient aussi celui qui fabrique le disque du lendemain."}
    ],
    keep: ["Avec des machines bradées, des jeunes de Chicago et de Detroit inventent la house et la techno.", "Aux États-Unis, presque personne n'écoute. En Europe, on va perdre la tête."],
    next: "Les disques de Chicago voyagent dans des valises, d'un DJ à l'autre. Ils arrivent dans le nord de l'Angleterre, une région d'usines fermées et de pluie. Là, un club dépense son argent beaucoup trop vite."
  },
  rave: {
    when: "1988-1994", place: "Manchester, Berlin, Paris", title: "L'Europe ne dort plus",
    here: "Manchester, été 1988. Dans un ancien magasin de bateaux, des milliers de jeunes en t-shirt trop large lèvent les bras en même temps. L'usine de leurs parents a fermé.", open: "parade",
    story: [
      {h: "La Haçienda"},
      {p: "Le club a été payé en partie avec l'argent de New Order. Les disques de Chicago y tournent toute la nuit, une nouvelle drogue, l'ecstasy, aussi. On parle d'un second été de l'amour. Les journaux, eux, parlent de danger. Le club fermera en 1997, ruiné. Ses piliers portent des bandes jaunes et noires, comme sur un chantier.", pic: "hacienda"},
      {p: "Un jeune Français qui travaillait à Manchester y passe ses premiers disques : Laurent Garnier. Il rapportera cette musique à Paris. Ses nuits au Rex Club formeront toute une génération de danseurs parisiens.", pic: "garnier"},
      {h: "Les fêtes interdites"},
      {p: "On danse dans des hangars et des champs, avec une adresse donnée au dernier moment par téléphone. En mai 1992, à Castlemorton, des dizaines de milliers de personnes occupent une colline pendant une semaine. En 1994, une loi britannique donne à la police le droit d'arrêter une fête en visant une musique faite de rythmes répétitifs. Le législateur vient d'écrire la définition de la techno. On vient avec un sifflet autour du cou et une bouteille d'eau. Le groupe Orbital prend même le nom de l'autoroute qui entoure Londres, celle où l'on tournait en rond en attendant l'adresse."},
      {h: "Berlin, la ville sans propriétaire"},
      {p: "Le 9 novembre 1989, le Mur tombe. Dans l'est de la ville, des centaines d'immeubles vides n'appartiennent à personne. On y descend des enceintes. L'ancienne chambre forte d'un grand magasin devient un club, le Tresor. Des rangées de petits coffres rouillés brillent encore dans la fumée. Au-dessus, la ville ne sait même plus qui doit payer l'électricité."},
      {who: "Jeff Mills", role: "Le DJ le plus rapide de Detroit", pic: "mills", p: "Il jongle avec trois platines et change de disque toutes les minutes. Avec le collectif Underground Resistance, il refuse les grandes maisons de disques et les photos. À Berlin, on l'accueille comme un héros."},
      {p: "À Detroit, les usines d'automobiles tombent en ruine. La techno leur ressemble, froide, métallique et pourtant pleine d'espoir. Ses musiciens jouent bientôt plus souvent à Berlin que chez eux.", pic: "packard"},
      {p: "En juillet 1989, à Berlin, la première Love Parade réunit environ 150 personnes derrière une camionnette. Dix ans plus tard, elles seront plus d'un million. Son inventeur, Dr. Motte, l'avait déclarée comme une manifestation politique, avec un slogan qui réclamait la paix, la joie et des crêpes. Les Berlinois de l'Est et de l'Ouest se retrouvent sur la même avenue, torse nu, trempés de sueur et de bière, à danser derrière des camions couverts de fleurs."},
      {note: "Pourquoi quatre coups ?", p: "Boum, boum, boum, boum. Un coup régulier sur chaque temps permet au DJ d'enchaîner deux disques sans que les danseurs s'arrêtent. C'est une idée de menuisier : des pièces qui s'emboîtent."}
    ],
    keep: ["Née aux États-Unis, l'électro trouve son public dans une Europe qui change de visage.", "La fête était interdite. Bientôt, on vendra des billets."],
    next: "Des hangars, on passe aux festivals, et des festivals aux stades. La musique, elle, part dans tous les sens à la fois. Certains veulent encore plus de bruit, d'autres ne veulent plus que du silence et des nuages."
  },
  stades: {
    when: "1995-2009", place: "Bristol, Londres, Ibiza, Berlin", title: "Mille façons de brancher une prise",
    here: "Nous sommes en 1997. Un ordinateur de salon suffit presque à faire un disque. Le mot électro recouvre désormais des musiques qui n'ont plus rien à voir entre elles.", open: "berghain",
    story: [
      {h: "Le grand bruit"},
      {p: "The Prodigy vient des raves et joue comme un groupe punk. En 1997, leur troisième album est numéro un dans une vingtaine de pays. Keith Flint, avec ses deux cornes de cheveux et ses yeux noircis, a commencé comme simple danseur du groupe. Il est mort en 2019, et des raves entières se sont tues pour lui.", pic: "prodigy"},
      {p: "Les Chemical Brothers font trembler les festivals avec des batteries énormes et des clowns géants sur écran. Ces deux amis se sont connus à l'université, à Manchester. Ils ont commencé en passant des disques dans un pub de Londres, le dimanche.", pic: "chemical"},
      {p: "Underworld marmonne des bouts de phrases sur Born Slippy, et la chanson devient l'image d'une génération grâce au film Trainspotting. Son chanteur, Karl Hyde, note dans un carnet ce qu'il entend dans les trains et dans la rue, puis le récite en vrac.", pic: "underworld"},
      {h: "Le grand calme"},
      {who: "Aphex Twin", role: "L'enfant qui démontait les pianos", pic: "aphex", p: "Richard D. James a grandi en Cornouailles et fabriquait ses propres machines. Il peut être doux comme une berceuse ou effrayant comme un cauchemar, parfois dans le même disque. Il brouille les pistes, donne peu d'interviews, et colle son visage grimaçant sur ses pochettes. Sur Avril 14th, un piano joue sans pianiste, commandé par un ordinateur. C'est l'un de ses morceaux les plus tendres."},
      {p: "À Bristol, Massive Attack ralentit le hip-hop jusqu'à la nuit. On appelle ça le trip-hop. Teardrop, en 1998, s'ouvre comme un battement de cœur, puis entre la voix de l'Écossaise Elizabeth Fraser.", pic: "massive"},
      {p: "À Versailles, Air joue avec de vieux synthétiseurs français, et en fait une musique pour regarder la Lune. Leur premier album s'appelle Moon Safari. Le premier morceau dure sept minutes, et l'on ne voudrait pas qu'il finisse.", pic: "air"},
      {h: "Les temples"},
      {p: "À Ibiza, des clubs accueillent des milliers de vacanciers. Des DJ comme Carl Cox y règnent chaque semaine, été après été. À l'origine, plusieurs de ces clubs n'avaient pas de toit. On dansait sous les étoiles, jusqu'à ce que le soleil prenne la place des projecteurs.", pic: "carlcox"},
      {p: "À Berlin, en 2004, le Berghain ouvre dans une ancienne centrale électrique. On y entre rarement et on n'y prend pas de photos : un autocollant est posé sur chaque téléphone. On y danse du samedi soir au lundi matin, devant un mur de son énorme. En 2016, un tribunal allemand reconnaît que le club relève de la culture, comme une salle de concert, et lui accorde une taxe plus basse."},
      {note: "Et la France ?", p: "Pendant ces années, des musiciens français font danser le monde avec des boucles de disco. C'est une histoire à part entière, la French Touch, et le musée lui consacre un parcours."}
    ],
    keep: ["L'électro se divise en familles : pour courir, pour rêver, pour danser jusqu'à lundi.", "Les DJ remplissent des clubs immenses. L'Amérique, enfin, va s'en apercevoir."],
    next: "L'Europe danse depuis vingt ans. De l'autre côté de l'océan, là où tout a été inventé, le grand public vient à peine de remarquer le bruit. Quand il s'y met, il voit tout en immense : les scènes, les feux d'artifice et les cachets."
  },
  aujourdhui: {
    when: "Depuis 2010", place: "Partout, de Johannesburg à Séoul", title: "La chambre et le stade",
    here: "Nous y sommes. Trente ans après le Warehouse, l'Amérique découvre l'électro et lui donne un nom neuf : EDM.", open: "avicii",
    story: [
      {h: "La folie des grandeurs"},
      {p: "En 2012, Skrillex, 24 ans, repart avec trois Grammy Awards. Ses basses grondent comme des machines de chantier. Avant, il chantait dans un groupe de rock, jusqu'à s'abîmer la gorge. Maintenant, ce sont ses machines qui crient à sa place.", pic: "skrillex"},
      {p: "David Guetta, ancien DJ de clubs parisiens, fait chanter des vedettes américaines sur ses productions et remplit des stades. En 2009, I Gotta Feeling, qu'il produit pour les Black Eyed Peas, reste quatorze semaines en tête des ventes américaines. La porte est ouverte.", pic: "guetta"},
      {who: "Avicii", role: "Trop vite, trop haut", p: "Tim Bergling, un Suédois discret, a 22 ans quand Levels fait le tour du monde. Il joue parfois plus de deux cents fois par an. Il est épuisé, et il le dit. Il arrête les concerts en 2016. Il se donne la mort en avril 2018, à 28 ans. Depuis, on parle un peu plus de la santé des artistes en tournée. Sa famille a créé une fondation qui porte son nom, pour que d'autres jeunes osent demander de l'aide."},
      {h: "Le retour des petites salles"},
      {p: "D'autres reviennent à la nuit et au vinyle. Nina Kraviz, née en Sibérie, a étudié pour devenir dentiste. Son morceau Ghetto Kraviz tient avec une voix, un rythme et presque rien d'autre.", pic: "kraviz"},
      {p: "Peggy Gou, née en Corée du Sud, chante en coréen sur de la house et dirige son propre label. En 2023, Nanana fait danser l'été entier, avec un goût de cassette des années 1990.", pic: "peggy"},
      {p: "En Afrique du Sud, Black Coffee mixe avec une seule main valide depuis un accident, à 13 ans. En 2022, il gagne un Grammy. Il a fait connaître au monde la house de Durban, lente, chaude et profonde.", pic: "coffee"},
      {p: "Jamie xx fabrique des morceaux qui ressemblent à des souvenirs de fêtes. Son album In Colour, en 2015, porte bien son nom : même la pochette est un arc-en-ciel.", pic: "jamie"},
      {p: "On redécouvre aussi les pionnières. Daphne Oram a aidé à créer l'atelier sonore de la BBC, celui où travaillera Delia. Puis elle a construit chez elle une machine qui transformait des dessins en sons. Elle peignait sa musique sur du film. Il a fallu cinquante ans pour que l'on mesure ce qu'elle avait fait."},
      {p: "Fred again.. enregistre des messages vocaux de ses amis et des vidéos de téléphone, et les transforme en musique. Pierre Schaeffer aurait compris tout de suite. Soixante-dix ans séparent les deux hommes. Le geste est le même : prendre un bout de vie, le répéter, et écouter ce qu'il devient.", pic: "fred"},
      {note: "Ton téléphone", p: "Il contient plus de sons qu'un studio de 1980. La question n'a pas changé depuis Russolo : qu'est-ce que tu as envie d'entendre que personne n'a encore entendu ?"}
    ],
    keep: ["L'électro remplit les stades et les chambres d'adolescents en même temps.", "Des mains dans le vide de 1920 à un message vocal, l'idée est la même : tout son peut devenir musique."]
  }
};
