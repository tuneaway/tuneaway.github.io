/* Japanese Jazz, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Toshiko Akiyoshi, Fumio Nanri, Shizuko Kasagi, Jazz kissa, Art Blakey, John Coltrane, Three Blind Mice, Ryo Fukui, Yosuke Yamashita, Sadao Watanabe, Hiromi Uehara, Haruki Murakami, Casiopea, Hampton Hawes, Soil & Pimp Sessions. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  moga: {
    when: "1920-1944", place: "Osaka, Tokyo, Shanghai", title: "Des tickets pour danser",
    here: "Tokyo, 1930. Tu achètes un carnet de tickets à l'entrée. Le long du mur, des jeunes femmes attendent, assises. Un ticket, une danse. L'orchestre attaque un fox-trot.", open: "tigre",
    story: [
      {p: "Quand la musique s'arrête, on raccompagne sa danseuse au mur et l'on tend le ticket suivant. Certains hommes dépensent leur semaine en vingt morceaux. D'autres restent assis, avec un café, et regardent seulement le saxophoniste."},
      {h: "Venu par bateau"},
      {p: "Le jazz arrive avec les orchestres des paquebots. En 1923, un énorme tremblement de terre détruit Tokyo. Les musiciens partent à Osaka, où les cabarets poussent comme des champignons. La mairie finit par s'inquiéter et ferme les salles. L'orchestre reprend le train. Osaka y gagne quelques années de folie, avec ses enseignes roses et ses cuivres sur le toit.", pic: "yotsuya"},
      {p: "À Tokyo aussi, les salles rouvrent. On danse à l'occidentale, bien droits. La police surveille la lumière, la distance entre les corps et l'heure de fermeture.", pic: "ningyocho"},
      {p: "Dans la rue, on croise des moga, les modern girls : cheveux courts, jupe courte, et un avis sur tout. Les journaux ne parlent que d'elles, surtout pour s'en plaindre. Elles travaillent, prennent le train seules et vont au cinéma sans demander à personne.", pic: "moga"},
      {p: "Au café Tigre, à Ginza, des écrivains regardent passer cette nouvelle ville."},
      {p: "La scène change aussi. Des compagnies de jeunes femmes, à Osaka et à Takarazuka, montent des revues avec plumes et claquettes. L'une de ces débutantes, une petite de quatorze ans, a les yeux qui rient. Elle s'appelle Shizuko Kasagi. Retiens-la.", pic: "revue"},
      {who: "Noriko Awaya", role: "La reine du blues", pic: "awaya", p: "Formée au chant classique, elle préfère les chansons tristes à l'occidentale. Pendant la guerre, on lui ordonne de se couvrir et de chanter pour la patrie. Elle garde ses robes, son rouge à lèvres et ses chansons d'amour, et elle signe des lettres d'excuses par paquets. Des soldats lui demandent, à voix basse, une chanson triste plutôt qu'une chanson brave."},
      {h: "Shanghai"},
      {p: "Les meilleurs traversent la mer. À Shanghai, on peut jouer avec des Noirs américains toute la nuit. Le trompettiste Fumio Nanri y apprend le métier. Louis Armstrong l'appellera le Satchmo du Japon. Il rentre avec un son plus rond et des histoires plein son étui."},
      {h: "La musique de l'ennemi"},
      {p: "Après 1941, le jazz devient un bruit ennemi. Une liste d'un millier de morceaux est interdite. On demande aux gens de donner leurs disques, on range les banjos et les guitares électriques. À la radio, des musiciens glissent un peu de swing dans les marches militaires. Les censeurs ne savent pas toujours l'entendre. Beaucoup de musiciens attendent, l'instrument dans son étui, que le monde change."},
      {note: "Une guerre contre les mots", p: "Même le vocabulaire est nettoyé. Saxophone, mot étranger, devient quelque chose comme : trompe de métal tordue à trous. On ne gagne pas une guerre en changeant les étiquettes, mais on y passe beaucoup de temps."}
    ],
    keep: ["Le jazz entre au Japon par les salles de danse, et plaît d'abord à ceux qui aiment la nouveauté.", "L'armée croit l'avoir fait taire. Il est caché sous des planchers, dans des caisses de disques."],
    next: "Le 15 août 1945, une voix que personne n'avait jamais entendue annonce la défaite à la radio. C'est celle de l'empereur. Les villes sont en cendres. Dans les ruines, un musicien ouvre son étui, souffle dans son saxophone et constate qu'il marche encore."
  },
  occupation: {
    when: "1945-1959", place: "Tokyo, Yokohama", title: "Boogie-woogie sur les ruines",
    here: "Tokyo, 1947. Il n'y a presque rien à manger. Dans un marché en plein vent, une radio crache une chanson à toute vitesse. Une femme y crie de joie. Des gens en haillons se mettent à taper du pied.", open: "ghq",
    story: [
      {h: "Tokyo Boogie-Woogie"},
      {who: "Shizuko Kasagi", role: "Elle saute partout", pic: "kasagi", p: "Avant, une chanteuse japonaise restait droite, les mains jointes. Elle, elle court, elle rit, elle hurle. Le compositeur Ryoichi Hattori lui a écrit Tokyo Boogie-Woogie, avec en tête le balancement d'un train. Elle venait de perdre l'homme qu'elle aimait et de mettre au monde leur fille. Les femmes qui travaillent dans la rue l'adorent. Hattori raconte qu'il écoutait le bruit des rails, debout dans un wagon bondé, et que la mélodie est montée toute seule. Il est descendu la noter dans un café."},
      {p: "Le cinéaste Kurosawa la filme en 1948 dans L'Ange ivre, en tigresse de cabaret. Le regard qu'elle y jette fait plus de bruit que l'orchestre.", pic: "ivre"},
      {h: "Des clubs pour soldats"},
      {p: "Des centaines de milliers d'Américains occupent le pays. Leurs clubs ont besoin d'orchestres tous les soirs. On fait la queue à la gare de Tokyo : un camion passe et embarque ceux qui ont un instrument. On joue In the Mood trois fois par soirée. On apprend l'anglais avec les titres, et le reste avec les yeux."},
      {p: "Il faut passer une audition. Les musiciens sont classés, de spécial A à D, et payés selon la lettre. Un « spécial A » peut nourrir sa famille et ses voisins. Certains répètent la nuit.", pic: "certif"},
      {p: "Un soldat noir, le pianiste Hampton Hawes, joue avec les Japonais après le service. Ils l'appellent Uma-san, monsieur Cheval. Il passera plus tard des années en prison pour de la drogue, et racontera tout dans un livre magnifique.", pic: "hawes"},
      {p: "De jeunes Japonais, qui apprennent trop vite, brûlent leur vie avec la même vitesse. Le pianiste Shotaro Moriyasu, qui savait recopier Bud Powell d'une seule écoute, laisse derrière lui un enregistrement de cabaret, une nuit de 1954 à Yokohama. Il meurt l'année suivante, à 31 ans."},
      {h: "La jeune fille de Ginza"},
      {p: "Toshiko Akiyoshi est née en Mandchourie et a tout perdu en rentrant. Elle a trouvé un emploi de pianiste dans une salle de danse, sans rien connaître au jazz. Un admirateur lui a fait écouter un disque. En 1953, Oscar Peterson, en tournée, l'entend dans un club et prévient son producteur. Trois ans plus tard, elle est la première Japonaise à étudier à l'école Berklee, à Boston. En Amérique, on la photographie en kimono au piano. Elle s'en amuse à moitié : elle veut qu'on écoute ses mains. Elle dirigera plus tard son propre orchestre.", pic: "akiyoshi53"},
      {note: "Manzai et marché noir", p: "Un bon musicien gagnait plus qu'un ministre, souvent en cigarettes et en chocolat, qu'il revendait. Les autres musiciens l'attendaient à la sortie, avec beaucoup d'amitié."}
    ],
    keep: ["Dans un pays détruit, le jazz donne du travail, de la joie et une nouvelle façon de bouger.", "Les Américains rentrent chez eux. Bientôt, les plus grands d'entre eux vont revenir jouer."],
    next: "Les soldats rentrent chez eux, les clubs ferment, et les orchestres se retrouvent au chômage. Le pays, lui, se remet au travail. Il a des étudiants, des vélos de livraison et de plus en plus d'électrophones. Il attend un avion. À bord, un batteur se demande si quelqu'un viendra l'écouter."
  },
  funky: {
    when: "1960-1968", place: "Tokyo, Nagasaki", title: "Funky boom",
    here: "Tokyo, 2 janvier 1961. Art Blakey descend de l'avion avec ses Jazz Messengers. À la conférence de presse, on leur parle comme à des artistes. Ils n'ont pas l'habitude.", open: "silver",
    story: [
      {h: "Même le livreur de nouilles"},
      {p: "La tournée est un choc. On raconte que dans les semaines qui suivent, les livreurs de soba sifflent Moanin' sur leur vélo. Le mot funky entre dans la langue. Des jeunes portent des lunettes noires la nuit. Blakey pleure en partant. Il dira que nulle part ailleurs on ne l'avait traité ainsi, comme un être humain. Il reviendra presque chaque année, comme on va voir de la famille.", pic: "blakey"},
      {p: "La presse en parle comme de l'arrivée d'un chef d'État. Des photographes montent sur les chaises, des jeunes filles offrent des fleurs, et le trompettiste Lee Morgan, qui a 22 ans, regarde derrière lui pour voir à qui l'on fait signe.", pic: "journal"},
      {p: "Les amateurs ont leur bible, le magazine Swing Journal. On y note les disques, on y discute des solos à la seconde près, et l'on se fâche par courrier. Toshiko Akiyoshi, de passage au pays, y a droit à une page entière. On est fier d'elle, et un peu gêné de l'avoir laissée partir.", pic: "swing"},
      {h: "Le café où l'on se tait"},
      {who: "Le jazz kissa", role: "Un café, un disque, silence", pic: "kissa", p: "Un disque importé coûte une fortune. Alors on va au jazz kissa. Tu paies un café et tu as droit à l'après-midi devant des haut-parleurs gigantesques. Le patron, souvent sévère, choisit les disques. Dans certains, parler est interdit. Il y en aura des centaines dans tout le pays. Le plus ancien, Chigusa, ouvert à Yokohama en 1933, a perdu toute sa collection sous les bombes. Ses clients l'ont aidé à la refaire."},
      {p: "Thelonious Monk viendra, et composera un morceau sur un air japonais. L'air s'appelle Kojo no Tsuki, la lune sur le château en ruine. Il en fait une promenade un peu bancale, et le public reconnaît sa chanson d'école.", pic: "monk"},
      {h: "Coltrane à Nagasaki"},
      {p: "En juillet 1966, John Coltrane donne une quinzaine de concerts en deux semaines. À Nagasaki, il demande à aller d'abord prier là où la bombe est tombée. Certains soirs, un morceau dure presque une heure. Des spectateurs s'enfuient, d'autres n'en reviendront jamais tout à fait. Il meurt un an plus tard. Sur les photos, il sourit peu et porte un kimono que l'on vient de lui offrir."},
      {p: "Horace Silver écrit The Tokyo Blues après son voyage. Sur la pochette, il sourit entre deux femmes en kimono. Il raconte qu'il a voulu garder l'air du pays et le mettre sur une bonne vieille mélodie de chez lui."},
      {note: "Apprendre par le disque", p: "Sans professeurs, on usait le vinyle : on reposait l'aiguille cent fois au même endroit, jusqu'à trouver chaque note. Les vieux disques de kissa ont d'ailleurs un creux à ces endroits-là."}
    ],
    keep: ["Le Japon reçoit les jazzmen comme des maîtres, et apprend à écouter dans des cafés silencieux.", "Une question gêne les musiciens du pays : et nous, qu'avons-nous à dire ?"],
    next: "On connaît maintenant les géants par cœur, à la note et au souffle près. C'est une belle victoire, et c'est aussi un piège. En 1968, les universités se couvrent de casques et de barricades. Quelques musiciens posent la question que personne n'osait : et si l'on arrêtait de recopier ?"
  },
  elan: {
    when: "1969-1979", place: "Tokyo, Sapporo, New York", title: "Le piano en flammes",
    here: "1973, un terrain vague. Un homme en casque de pompier s'assoit devant un piano. On y met le feu. Il joue. La fumée monte, les cordes claquent une à une.", open: "fukui",
    story: [
      {h: "Jouer plus fort que tout"},
      {who: "Yosuke Yamashita", role: "Des poings et des coudes", pic: "yamashita", p: "Le film du piano brûlé a été tourné pour un artiste. Mais ses concerts ordinaires ne sont pas plus calmes. Avec son trio, sans contrebasse, il frappe le clavier de l'avant-bras à une vitesse folle. En 1969, il joue dans une université occupée par des étudiants en colère, avec le risque d'une bagarre générale. Tout le monde se tait pour écouter. Une bande de ce concert, enregistrée dans la bousculade, circule encore."},
      {p: "Ce jazz libre ne demande plus la permission à l'Amérique. Le trompettiste Terumasa Hino, lui, part vivre à New York, avec des lunettes noires et un souffle immense. Les critiques cherchent d'où vient ce son. Il vient d'un gamin qui dansait des claquettes à quatre ans, dans la troupe de son père."},
      {h: "Trois souris aveugles"},
      {p: "En 1970, un petit label se crée à Tokyo : Three Blind Mice. Il enregistre des Japonais, avec un son si précis qu'on entend la main bouger sur la contrebasse. Isao Suzuki y publie Blow Up. Les amateurs de hi-fi s'en servent encore pour régler leur salon. Le nom est celui d'une comptine anglaise sur trois souris aveugles. Quand on n'y voit rien, on écoute mieux.", pic: "suzuki"},
      {p: "Car le pays fabrique maintenant les meilleures platines du monde, et sait s'en servir. Dans un petit appartement, le salon entier tient parfois autour d'une seule chaise. On l'a placée au centimètre, là où le son est le meilleur.", pic: "bras"},
      {h: "Le pianiste de Sapporo"},
      {p: "Ryo Fukui a commencé le piano à 22 ans, tout seul. Six ans plus tard, en 1976, il enregistre Scenery, à Sapporo, loin de tout. Le disque passe presque inaperçu. Il ouvre un petit club avec sa femme et y joue pendant vingt ans. Retiens son nom. À l'écoute, on croit voir de la neige derrière une vitre, et quelqu'un qui ne se presse pas de rentrer."},
      {h: "Kogun"},
      {p: "En Amérique, Toshiko Akiyoshi monte un grand orchestre avec son mari, le saxophoniste Lew Tabackin. En 1974, elle lit l'histoire d'un soldat japonais resté caché trente ans dans la jungle, car personne ne lui avait dit que la guerre était finie. Elle en fait Kogun, avec des tambours et des voix du théâtre nô. Elle a trouvé sa réponse. Un tambour y frappe comme un cœur seul dans la forêt.", pic: "akiyoshi"},
      {note: "Peter Cat", p: "Entre 1974 et 1981, un jeune patron tient un bar à jazz à Tokyo, avec son chat. Il essuie les verres et écoute. Un jour, il se met à écrire. C'est Haruki Murakami. Il dit y avoir appris à écrire : du rythme, et surtout savoir se taire."}
    ],
    keep: ["Les Japonais cessent d'imiter : ils brûlent, enregistrent mieux que personne et citent leur propre théâtre.", "Le pays s'enrichit. Le jazz met un blazer et branche la guitare."],
    next: "Le Japon devient riche et n'a plus envie de casque de pompier. Il veut des voitures qui brillent, des soirées, des bandes-son. Un saxophoniste au grand sourire rentre d'un voyage en Californie. Il a dans sa valise une mélodie tellement ensoleillée que les anciens du kissa baissent le store."
  },
  fusion: {
    when: "1980-1999", place: "Tokyo, partout", title: "Le jazz en costume clair",
    here: "Un parking de Tokyo, 1984. Une voiture neuve, vitres baissées. L'autoradio joue un saxophone, une basse qui claque, un clavier brillant. C'est du jazz, et ça passe dans une publicité.", open: "ozone",
    story: [
      {h: "Des millions de disques"},
      {who: "Sadao Watanabe", role: "Le saxophoniste que tout le monde connaît", pic: "watanabe", p: "Fils d'un joueur de biwa, il est parti étudier à Berklee en 1962 et en est revenu avec la bossa nova. En 1978, California Shower fait de lui une vedette. Il remplit le Budokan, tourne des publicités pour une marque de cosmétiques, et photographie l'Afrique pendant ses vacances. À plus de 90 ans, il joue encore. Il aime aussi parler à la radio, d'une voix douce, tard le samedi soir, et beaucoup de Japonais ont appris le jazz en l'écoutant s'excuser d'être un peu long."},
      {p: "Casiopea et T-Square jouent une fusion rapide et joyeuse. L'un des titres du second accompagne toutes les courses de Formule 1 à la télévision. Des lycéens apprennent ces morceaux dans les orchestres d'école, avec un sérieux de pilotes.", pic: "casiopea"},
      {p: "Le guitariste Kazumi Watanabe passe du jazz à l'électronique, et part en tournée mondiale avec Yellow Magic Orchestra. Il a dix-sept ans à son premier disque, et l'on vérifie sa carte d'identité.", pic: "kazumi"},
      {h: "Le jazz qui grince"},
      {p: "Pendant ce temps, dans les sous-sols, Toshinori Kondo branche sa trompette sur des pédales de guitare. Plus tard, il ira jouer dans le désert et la montagne pour, disait-il, souffler la Terre. Miles Davis lui avait donné envie de brancher ce qui n'avait pas de prise.", pic: "kondo"},
      {p: "Otomo Yoshihide joue des platines sans disque. Il fait du bruit, et c'est très beau. Il deviendra, bien plus tard, l'auteur d'une musique de feuilleton que tout le pays fredonne à huit heures du matin. Il s'en étonne encore.", pic: "otomo"},
      {h: "Les héritiers sérieux"},
      {p: "Makoto Ozone, repéré aux États-Unis, signe à 23 ans avec une grande maison américaine. Son père jouait de l'orgue dans les clubs de Kobe. L'enfant détestait le piano, jusqu'au jour où il a entendu Oscar Peterson, encore lui."},
      {p: "En 1986, Blue Note, le plus célèbre label de jazz, organise un festival géant au pied du mont Fuji. Beaucoup d'anciens, oubliés chez eux, y retrouvent un public qui connaît la date exacte de chacune de leurs séances. Le Japon ne se contente plus d'aimer le jazz. Il réédite des disques introuvables en Amérique, les range, les soigne, et le garde en vie. Des Américains y viennent acheter leur propre histoire, un peu honteux, avec une valise vide."},
      {p: "Entre-temps, l'argent facile s'est arrêté. Au début des années 1990, les entreprises n'invitent plus leurs clients dans les clubs. Beaucoup de kissa ferment, remplacés par des parkings. Ceux qui restent ont trois habitués, un patron et un loyer. On y baisse encore la voix en entrant."},
      {note: "Des rééditions parfaites", p: "Quand l'Amérique laisse ses propres disques disparaître, ce sont souvent des éditeurs japonais qui les republient, avec la pochette d'origine, au millimètre près. Un ingénieur y passe la semaine à chercher la bonne nuance de bleu."}
    ],
    keep: ["Le jazz japonais devient populaire et riche, pendant qu'une autre scène préfère les larsens.", "À la fin du siècle, les jazz kissa ferment un à un. On croit l'histoire finie."],
    next: "On croit le jazz japonais rangé, dépoussiéré et un peu endormi. À Hamamatsu, une fille de six ans prend des leçons de piano. Son professeur ne lui dit pas de jouer plus fort ou plus doux. Elle lui dit de jouer en rouge, ou de jouer en bleu."
  },
  aujourdhui: {
    when: "Depuis 2000", place: "Hamamatsu, Tokyo, ton écran", title: "La fille aux cheveux en l'air",
    here: "Nous y sommes. Une pianiste arrive en courant, salue, se lève de son tabouret, joue debout, rit, chante, frappe. Ses cheveux partent dans tous les sens. À la fin, le piano a l'air fatigué. Pas elle.", open: "goldengai",
    story: [
      {h: "Un ouragan"},
      {who: "Hiromi", role: "Elle ne choisit pas", pic: "hiromi", p: "Née à Hamamatsu, la ville où l'on fabrique des pianos, elle joue avec Chick Corea à 17 ans, presque par hasard, la veille de son concert à lui. Jazz, rock, classique, jeux vidéo : elle demande qu'on ne mette pas d'étiquette. En juillet 2021, elle joue seule au milieu du stade, à l'ouverture des Jeux de Tokyo."},
      {p: "La voici à Newport, le plus ancien grand festival de jazz américain. Elle y arrive en baskets. Les messieurs en chapeau de paille, venus pour le calme, se redressent sur leur chaise pliante.", pic: "newport"},
      {p: "Soil & Pimp Sessions appelle sa musique death jazz. Un homme en chapeau y est crédité à l'agitation : il ne joue de rien, il met le feu. On y danse, ce qui n'était plus arrivé depuis les tickets de 1930.", pic: "soil"},
      {h: "L'homme de l'ombre"},
      {p: "À Tokyo, un disquaire nommé Jun Seba, dit Nujabes, mélange piano jazz et rythmes de rap. Sa musique pour un dessin animé de samouraïs, en 2004, a formé l'oreille de toute une génération. Il est mort en 2010 dans un accident de voiture, à 36 ans. Le lo-fi que tu écoutes en révisant lui doit beaucoup. Il tenait son magasin comme une petite école. On venait pour un disque, on repartait avec cinq, et un conseil. Ses propres morceaux se terminent souvent sans prévenir, sur quelques notes de piano."},
      {h: "La revanche de Sapporo"},
      {p: "Ryo Fukui est mort en mars 2016. Un an ou deux plus tard, YouTube se met à proposer Scenery à des millions de gens. Des étudiants du Brésil et de Pologne commentent : qui est cet homme ? C'est un petit monsieur de Sapporo, qui réglait lui-même les lumières de son club. Il n'aura pas vu les millions de gens arriver.", pic: "fukui2"},
      {p: "Satoko Fujii, elle, a fêté ses 60 ans en publiant un album par mois. Il en fallait douze. Elle les a faits.", pic: "fujii"},
      {h: "Le café, encore"},
      {p: "Dans les ruelles de Tokyo, des bars de dix places gardent leurs disques. On ouvre maintenant des cafés d'écoute sur ce modèle à Londres, New York et Paris. On y parle un peu plus fort que dans les vieux, mais on apprend."},
      {p: "Haruki Murakami, devenu écrivain célèbre, a donné ses vinyles à une université. On peut y feuilleter la collection d'un patron de bar qui a mal tourné, ou très bien.", pic: "murakami"},
      {p: "En 2023, le dessin animé Blue Giant raconte un garçon qui apprend le saxophone sur une rivière gelée. La musique est d'Hiromi. Les salles applaudissent les solos."},
      {note: "Pourquoi si bien garder ?", p: "Un patron de kissa a un jour expliqué qu'il ne passait pas de disques. Il s'occupait d'eux. Nettoyer, ranger, sortir de la pochette, poser, écouter. Cela prend du temps, et c'est exactement pour cela."}
    ],
    keep: ["Le jazz japonais est écouté aujourd'hui dans le monde entier, parfois quarante ans après.", "Il a appris au monde une chose simple : s'asseoir, se taire, et écouter la face entière."]
  }
};
