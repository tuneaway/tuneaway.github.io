/* Pop nordique, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Gröna Lund, Evert Taube, Alice Babs, The Spotnicks, Hep Stars, Dagen H, Stig Anderson, ABBA, Waterloo, Polar Studios, Roxette, Denniz Pop, Ace of Base, Cheiron Studios, Max Martin, Robyn, The Knife, The Pirate Bay, Spotify, Avicii, Swedish House Mafia, ABBA Voyage. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  folkpark: {
    when: "1893-1957", place: "Stockholm, les parcs du peuple", title: "Danser quand il fait clair",
    here: "Stockholm, juin 1935. Il est 23 heures et le ciel est encore blanc. Dans le parc, un plancher de bois, des lampions inutiles, un accordéon. Tout le monde sait que ça ne durera pas. L'été, ici, est un rendez-vous que l'on ne manque pas.",
    story: [
      {h: "Les parcs du peuple"},
      {p: "Vers 1893, les ouvriers suédois, chassés des places par les patrons, achètent leurs propres terrains. Ce sont les folkparks, les parcs du peuple. On y tient des réunions, puis on y danse. Il y en aura des centaines. Pendant un siècle, tous les musiciens du pays y feront leurs classes, y compris quatre personnes que tu connais.", pic: "grona"},
      {p: "À Stockholm, Gröna Lund, le parc aux manèges, colle ses affiches depuis 1883.", pic: "tivoli"},
      {h: "Le marin au luth"},
      {who: "Evert Taube", role: "Le poète national en veste blanche", pic: "taube", p: "Fils de gardien de phare, il s'embarque à 17 ans, vit en Argentine, revient avec des tangos et des histoires dont la moitié sont vraies. Ses chansons parlent de bals sur les quais, de filles de l'archipel et de capitaines. Chaque Suédois en connaît une dizaine. Son visage a orné les billets de cinquante couronnes."},
      {p: "Dans les campagnes, on joue la nyckelharpa, un violon à touches vieux de plusieurs siècles. Elle a des cordes que l'on ne touche pas, et qui vibrent toutes seules. La mélancolie suédoise a une date de fabrication.", pic: "harpe"},
      {h: "Le swing interdit"},
      {p: "En 1940, Alice Babs a 16 ans et chante du jazz dans un film où un professeur se laisse gagner par le swing. Des pasteurs parlent de maladie contagieuse. Vingt-trois ans plus tard, Duke Ellington lui écrira de la musique sacrée. Il disait que lorsqu'elle ne pouvait pas chanter une partie, il fallait la jeter : personne d'autre n'y arriverait.", pic: "babs"},
      {note: "L'école de musique", p: "À partir des années 1940, les communes suédoises ouvrent des écoles de musique presque gratuites. Un instrument prêté, un professeur, une chorale. Retiens ce détail : il explique tout le reste."}
    ],
    keep: ["Les ouvriers bâtissent des parcs pour danser, et les villes des écoles pour jouer.", "Une génération prend les guitares. Certains mettent un casque de cosmonaute."]
  },
  twist: {
    when: "1958-1973", place: "Göteborg, Stockholm", title: "À droite, toute",
    here: "Suède, 3 septembre 1967, 4 h 50 du matin. Toutes les voitures s'arrêtent. Un compte à rebours à la radio. À 5 heures, le pays entier passe de la gauche à la droite de la route. On a même fait un concours de chansons pour ne pas l'oublier.",
    story: [
      {h: "Des guitares dans l'espace"},
      {who: "The Spotnicks", role: "En scaphandre, avant les cosmonautes", pic: "spotnicks", p: "À Göteborg, Bo Winberg fabrique lui-même ses amplis et ses guitares sans fil. En 1961, l'année de Gagarine, le groupe joue en combinaison spatiale. On crève de chaud là-dessous. Hava Nagila devient un tube en Angleterre, et ils tournent au Japon. Quarante ans plus tard, ils jouaient encore."},
      {p: "Sur les grandes scènes du Nord, des soirées twist réunissent toute la jeunesse.", pic: "twist"},
      {p: "Les Hep Stars sont les Beatles suédois : cheveux longs, filles qui hurlent, dettes énormes après un film jamais terminé. Au clavier, un garçon de Stockholm élevé à l'accordéon, Benny Andersson.", pic: "hep"},
      {p: "Au même moment, dans les parcs du peuple, un groupe de folk bien peigné fait la même tournée. Le guitariste s'appelle Björn Ulvaeus. Les deux se croisent en juin 1966 à un carrefour, se retrouvent dans une fête, et écrivent une chanson dans la nuit.", pic: "hoot"},
      {h: "L'instituteur"},
      {p: "Stig Anderson, dit Stikkan, ancien instituteur, traduit des succès américains au rythme d'un par jour. Il édite, il vend, il jure. Il sent que ces deux-là valent de l'or.", pic: "stikkan"},
      {p: "Le 3 septembre 1967, le jour où la Suède change de côté, une chanteuse d'Eskilstuna passe pour la première fois à la télévision. Elle s'appelle Anni-Frid Lyngstad.", pic: "route"},
      {p: "Une autre, Agnetha Fältskog, standardiste, a déjà été numéro un avec une chanson à elle, à 17 ans.", pic: "agnetha"},
      {p: "En 1973, Blue Swede reprend une vieille chanson américaine en ajoutant ouga-chaka au début. Numéro un aux États-Unis. Un premier avertissement."},
      {note: "Et les voisins ?", p: "Le Danemark, la Norvège et la Finlande dansent aussi. Mais la Suède a gardé ses usines intactes pendant la guerre, et de l'argent pour acheter des guitares."}
    ],
    keep: ["Dans les parcs et les hit-parades, quatre jeunes Suédois se croisent sans le savoir.", "Ils mettent leurs initiales bout à bout et des bottes à plateforme."]
  },
  abba: {
    when: "1974-1982", place: "Brighton, Stockholm", title: "Le refrain parfait",
    here: "Brighton, 6 avril 1974. Le chef d'orchestre de l'Eurovision entre déguisé en Napoléon. Derrière lui, du satin bleu, des étoiles, des bottes argentées. L'Angleterre leur donne zéro point. Ils gagnent quand même.",
    story: [
      {h: "Waterloo"},
      {who: "ABBA", role: "Deux couples, deux voix, un mur de son", pic: "abba", p: "Agnetha, Björn, Benny, Anni-Frid. ABBA est aussi une marque de harengs en boîte : il a fallu demander la permission. Leurs costumes sont si voyants pour une raison précise : en Suède, on ne peut déduire de ses impôts que les vêtements que l'on ne porterait jamais dans la rue."},
      {p: "Dès mars, une publicité prépare l'Amérique.", pic: "pub"},
      {p: "Björn et Benny partent travailler sur une petite île, dans une cabane avec un piano. Ils n'écrivent rien : si on oublie la mélodie le lendemain, c'est qu'elle ne valait rien."},
      {h: "Le cinéma"},
      {p: "En 1978, ils ouvrent leur studio, Polar, dans un ancien cinéma de Stockholm. Ils empilent les voix d'Agnetha et de Frida jusqu'à faire une seule chanteuse immense, un peu métallique, légèrement triste.", pic: "benny"},
      {p: "Benny y installe un énorme synthétiseur japonais, dont il existe à peine quelques exemplaires. Led Zeppelin vient y enregistrer.", pic: "machine"},
      {p: "Knowing Me, Knowing You, en 1977, raconte une séparation. Dancing Queen, l'année d'avant, est si belle que Frida a pleuré en entendant la bande.", pic: "frida"},
      {h: "Le divorce"},
      {p: "Les deux couples se séparent. En 1980, Björn écrit The Winner Takes It All et la donne à chanter à Agnetha, son ex-femme. Elle l'enregistre dans le noir ou presque. Le mois où elle sort, elle est numéro un."},
      {p: "Fin 1982, ils font une pause. Elle durera quarante ans. On les entend encore à chaque mariage, ou presque, entre le dessert et la dernière valse.", pic: "scene"},
      {note: "Mélodie triste, rythme joyeux", p: "C'est la recette suédoise. On danse, et l'on s'aperçoit au milieu du refrain que c'est affreux. Presque toute la pop d'aujourd'hui en descend."}
    ],
    keep: ["ABBA invente une pop si précise qu'elle paraît simple.", "Un DJ de Stockholm qui n'aime pas les chansons lentes coupe des bandes au rasoir."]
  },
  cheiron: {
    when: "1983-1999", place: "Halmstad, Göteborg, Stockholm", title: "L'usine à tubes",
    here: "Stockholm, 1992. Un DJ rentre chez lui en voiture. L'autoradio est cassé et refuse de rendre une cassette de démo qu'il n'aime pas. Il l'écoute, forcé, pendant des jours. Un matin, il se surprend à siffler.",
    story: [
      {h: "L'étudiant du Minnesota"},
      {who: "Roxette", role: "Une cassette dans une valise", pic: "roxette", p: "Per Gessle et Marie Fredriksson, de Halmstad, sont célèbres en Suède et nulle part ailleurs. En 1988, un étudiant américain rentre d'un échange avec leur album et l'apporte à une radio de Minneapolis. L'animateur passe The Look. Les gens appellent. Le disque n'est même pas sorti aux États-Unis. Il y sera numéro un."},
      {p: "Listen to Your Heart suivra le même chemin.", pic: "coeur"},
      {h: "Cheiron"},
      {p: "La cassette coincée est celle d'Ace of Base, un groupe de Göteborg. Le DJ s'appelle Denniz Pop. Il en tire All That She Wants, du reggae glacé. The Sign est la chanson la plus vendue aux États-Unis en 1994.", pic: "ace"},
      {p: "Avec quelques amis, il ouvre un studio dans un sous-sol, Cheiron. Il ne sait pas lire une note et n'aime que ce qui fait lever les bras. Il engage un chanteur de hard rock chevelu, bon élève de l'école de musique municipale, et lui invente un nom pendant qu'il est absent : Max Martin."},
      {p: "En 1996, des Backstreet Boys inconnus débarquent dans la neige. I Want It That Way, en 1999, n'a aucun sens : l'anglais est faux, et l'on a gardé cette version parce qu'elle sonne mieux. Un titre refusé par le groupe américain TLC est proposé à une fille de 16 ans, venue de Louisiane : Baby One More Time.", pic: "boys"},
      {p: "Denniz Pop meurt d'un cancer en août 1998, à 35 ans. Max Martin continue. Il a aujourd'hui une trentaine de numéros un américains. Seul Paul McCartney en a écrit davantage.", pic: "max"},
      {p: "Neneh Cherry, née à Stockholm, mêlait déjà rap et pop, enceinte de sept mois, à la télévision anglaise.", pic: "neneh"},
      {note: "Les mathématiques", p: "Max Martin parle de calcul mélodique. Une syllabe par note, une surprise au bon endroit, et le refrain doit arriver avant que tu regardes ta montre."}
    ],
    keep: ["De Stockholm, quelques artisans écrivent le hit-parade américain sans que personne le sache.", "Une chanteuse de 16 ans lui dit non merci et s'en va fonder sa propre maison."]
  },
  indie: {
    when: "2000-2009", place: "Göteborg, Fagersta, Stockholm", title: "Des masques et des pirates",
    here: "Göteborg, 2003. Un frère et une sœur branchent des claviers dans un appartement. Ils ont décidé de ne montrer leur visage à personne. Quand on leur remet un prix, ils envoient des gens déguisés en gorilles.",
    story: [
      {h: "Les masques"},
      {who: "The Knife", role: "Des voix comme des spectres", pic: "knife", p: "Karin et Olof Dreijer transforment les voix, portent des masques de carnaval et fondent leur propre label. Heartbeats, en 2003, est froide et brûlante à la fois."},
      {p: "José González, fils de réfugiés argentins, la reprend à la guitare. Une publicité où deux cent cinquante mille balles rebondissent dans San Francisco en fait un succès mondial. Avec cet argent, The Knife finance son disque suivant, le plus sombre.", pic: "jose"},
      {p: "Karin continue seule sous le nom de Fever Ray, dans des nuages de laser vert.", pic: "fever"},
      {h: "Les élégants"},
      {p: "The Hives, d'une petite ville d'acier, jouent un rock de garage en costume noir et blanc et annoncent chaque soir qu'ils sont le meilleur groupe du monde.", pic: "hives"},
      {p: "Peter Bjorn and John n'avaient pas trouvé de solo pour leur chanson. Ils ont sifflé en attendant. Le sifflement est resté.", pic: "pbj"},
      {p: "Jens Lekman raconte des chagrins minuscules avec des violons échantillonnés.", pic: "lekman"},
      {h: "Robyn"},
      {p: "Vedette à 16 ans grâce à Max Martin, Robyn découvre The Knife en 2003. Sa maison de disques n'aime pas ce qu'elle veut en faire. Elle rachète son contrat et fonde la sienne. With Every Heartbeat est numéro un en Angleterre en 2007. Danser en pleurant devient un genre à part entière.", pic: "robyn"},
      {h: "Les pirates"},
      {p: "En 2003, des Suédois lancent The Pirate Bay, le plus grand site d'échange de fichiers au monde. L'industrie du disque s'effondre."},
      {p: "À quelques stations de métro, un jeune homme se dit que l'on n'arrête pas les pirates en leur criant dessus, mais en faisant plus pratique. Spotify ouvre en octobre 2008. On en discute encore, surtout le montant versé aux musiciens.", pic: "ek"},
      {note: "Merci, l'État", p: "Beaucoup de ces groupes ont reçu de petites aides publiques : une salle de répétition, un cours, un bus. Leur mauvais goût, disent-ils, est entièrement personnel."}
    ],
    keep: ["La Suède indépendante cache son visage et montre son cœur.", "Un garçon timide fabrique une mélodie dans sa chambre et remplit un stade."]
  },
  aujourdhui: {
    when: "Depuis 2010", place: "Stockholm, Malmö, Londres", title: "Chanter avec les absents",
    here: "Nous y sommes. Londres, un hangar en forme de soucoupe. Trois mille personnes en paillettes. Quatre silhouettes montent du sol, jeunes comme en 1979. Elles n'existent pas. Tout le monde pleure pour de vrai.",
    story: [
      {h: "Le garçon à la casquette"},
      {who: "Avicii", role: "Levels, dans une chambre", pic: "avicii", p: "Tim Bergling a 20 ans quand une mélodie composée chez lui fait le tour des clubs. En 2013, il mêle guitare country et techno : on le siffle d'abord, puis Wake Me Up est numéro un dans une vingtaine de pays. Il fait plus de huit cents concerts, boit, s'épuise, arrête. Il meurt en avril 2018, à 28 ans. Sa famille a fondé une association pour la santé mentale des jeunes."},
      {p: "La grande sphère blanche de Stockholm porte son nom depuis 2021. Il y avait joué, tout en haut du monde.", pic: "globe"},
      {p: "Swedish House Mafia dit adieu au sommet en 2013, puis revient.", pic: "mafia"},
      {h: "Partout"},
      {p: "Icona Pop crie I don't care. Seinabo Sey chante l'âge adulte avec une voix immense.", pic: "icona"},
      {p: "Son père, Maudo Sey, était musicien en Gambie.", pic: "seinabo"},
      {p: "Les Viagra Boys, tatoués et désespérés, se moquent des durs avec un saxophone.", pic: "boys2"},
      {p: "Yung Lean, adolescent triste de Stockholm, invente avec ses amis un rap brumeux que toute une génération copiera.", pic: "lean"},
      {p: "Ludwig Göransson, de Linköping, a écrit les musiques de Black Panther et d'Oppenheimer. Oscar, et encore Oscar.", pic: "ludwig"},
      {p: "Marie Fredriksson est morte en 2019. Presque tout le monde, en Suède, connaît ses chansons sans avoir besoin des paroles."},
      {h: "Le retour"},
      {p: "En 2021, ABBA publie un disque, quarante ans après. Depuis mai 2022, leurs doubles numériques chantent à Londres presque chaque soir avec un vrai orchestre. Eux, ils ont plus de 70 ans et sont rentrés dîner.", pic: "voyage"},
      {note: "Un hiver utile", p: "On demande souvent aux Suédois leur secret. Ils répondent : l'école de musique, l'anglais appris à la télévision, et rien d'autre à faire en février."}
    ],
    keep: ["Des parcs ouvriers aux avatars, la Suède a fait du refrain un métier.", "Il est triste, il est parfait, et tu l'as déjà en tête."]
  }
};
