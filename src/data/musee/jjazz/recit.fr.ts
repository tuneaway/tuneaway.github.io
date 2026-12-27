/* Japanese Jazz, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Toshiko Akiyoshi, Fumio Nanri, Shizuko Kasagi, Jazz kissa, Art Blakey, John Coltrane, Three Blind Mice, Ryo Fukui, Yosuke Yamashita, Sadao Watanabe, Hiromi Uehara, Haruki Murakami, Casiopea, Hampton Hawes, Soil & Pimp Sessions. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  moga: {
    when: "1920-1944", place: "Osaka, Tokyo, Shanghai", title: "Des tickets pour danser",
    here: "Tokyo, 1930. Tu achètes un carnet de tickets à l'entrée. Le long du mur, des jeunes femmes attendent, assises. Un ticket, une danse. L'orchestre attaque un fox-trot.",
    story: [
      {h: "Venu par bateau"},
      {p: "Le jazz arrive avec les orchestres des paquebots. En 1923, un énorme tremblement de terre détruit Tokyo. Les musiciens partent à Osaka, où les cabarets poussent comme des champignons. La mairie finit par s'inquiéter et ferme les salles. L'orchestre reprend le train.", pic: "yotsuya"},
      {p: "Dans la rue, on croise des moga, les modern girls : cheveux courts, jupe courte, et un avis sur tout. Les journaux ne parlent que d'elles, surtout pour s'en plaindre.", pic: "moga"},
      {p: "Au café Tigre, à Ginza, des écrivains regardent passer cette nouvelle ville.", pic: "tigre"},
      {who: "Noriko Awaya", role: "La reine du blues", pic: "awaya", p: "Formée au chant classique, elle préfère les chansons tristes à l'occidentale. Pendant la guerre, on lui ordonne de se couvrir et de chanter pour la patrie. Elle garde ses robes, son rouge à lèvres et ses chansons d'amour, et elle signe des lettres d'excuses par paquets."},
      {h: "Shanghai"},
      {p: "Les meilleurs traversent la mer. À Shanghai, on peut jouer avec des Noirs américains toute la nuit. Le trompettiste Fumio Nanri y apprend le métier. Louis Armstrong l'appellera le Satchmo du Japon."},
      {h: "La musique de l'ennemi"},
      {p: "Après 1941, le jazz devient un bruit ennemi. Une liste d'un millier de morceaux est interdite. On demande aux gens de donner leurs disques, on range les banjos et les guitares électriques. À la radio, des musiciens glissent un peu de swing dans les marches militaires. Les censeurs ne savent pas toujours l'entendre. Beaucoup de musiciens attendent, l'instrument dans son étui, que le monde change."},
      {note: "Une guerre contre les mots", p: "Même le vocabulaire est nettoyé. Saxophone, mot étranger, devient quelque chose comme : trompe de métal tordue à trous."}
    ],
    keep: ["Le jazz entre au Japon par les salles de danse, et plaît d'abord à ceux qui aiment la nouveauté.", "L'armée croit l'avoir fait taire. Il est caché sous des planchers, dans des caisses de disques."]
  },
  occupation: {
    when: "1945-1959", place: "Tokyo, Yokohama", title: "Boogie-woogie sur les ruines",
    here: "Tokyo, 1947. Il n'y a presque rien à manger. Dans un marché en plein vent, une radio crache une chanson à toute vitesse. Une femme y crie de joie. Des gens en haillons se mettent à taper du pied.",
    story: [
      {h: "Tokyo Boogie-Woogie"},
      {who: "Shizuko Kasagi", role: "Elle saute partout", pic: "kasagi", p: "Avant, une chanteuse japonaise restait droite, les mains jointes. Elle, elle court, elle rit, elle hurle. Le compositeur Ryoichi Hattori lui a écrit Tokyo Boogie-Woogie, avec en tête le balancement d'un train. Elle venait de perdre l'homme qu'elle aimait et de mettre au monde leur fille. Les femmes qui travaillent dans la rue l'adorent."},
      {p: "Le cinéaste Kurosawa la filme en 1948 dans L'Ange ivre, en tigresse de cabaret.", pic: "ivre"},
      {h: "Des clubs pour soldats"},
      {p: "Des centaines de milliers d'Américains occupent le pays. Leurs clubs ont besoin d'orchestres tous les soirs. On fait la queue à la gare de Tokyo : un camion passe et embarque ceux qui ont un instrument.", pic: "ghq"},
      {p: "Il faut passer une audition. Les musiciens sont classés, de spécial A à D, et payés selon la lettre.", pic: "certif"},
      {p: "Un soldat noir, le pianiste Hampton Hawes, joue avec les Japonais après le service. Ils l'appellent Uma-san, monsieur Cheval.", pic: "hawes"},
      {h: "La jeune fille de Ginza"},
      {p: "Toshiko Akiyoshi est née en Mandchourie et a tout perdu en rentrant. Elle a trouvé un emploi de pianiste dans une salle de danse, sans rien connaître au jazz. Un admirateur lui a fait écouter un disque. En 1953, Oscar Peterson, en tournée, l'entend dans un club et prévient son producteur. Trois ans plus tard, elle est la première Japonaise à étudier à l'école Berklee, à Boston. En Amérique, on la photographie en kimono au piano. Elle s'en amuse à moitié : elle veut qu'on écoute ses mains. Elle dirigera plus tard son propre orchestre.", pic: "akiyoshi53"},
      {note: "Manzai et marché noir", p: "Un bon musicien gagnait plus qu'un ministre, souvent en cigarettes et en chocolat, qu'il revendait."}
    ],
    keep: ["Dans un pays détruit, le jazz donne du travail, de la joie et une nouvelle façon de bouger.", "Les Américains rentrent chez eux. Bientôt, les plus grands d'entre eux vont revenir jouer."]
  },
  funky: {
    when: "1960-1968", place: "Tokyo, Nagasaki", title: "Funky boom",
    here: "Tokyo, 2 janvier 1961. Art Blakey descend de l'avion avec ses Jazz Messengers. À la conférence de presse, on leur parle comme à des artistes. Ils n'ont pas l'habitude.",
    story: [
      {h: "Même le livreur de nouilles"},
      {p: "La tournée est un choc. On raconte que dans les semaines qui suivent, les livreurs de soba sifflent Moanin' sur leur vélo. Le mot funky entre dans la langue. Des jeunes portent des lunettes noires la nuit. Blakey pleure en partant. Il dira que nulle part ailleurs on ne l'avait traité ainsi, comme un être humain.", pic: "blakey"},
      {p: "La presse en parle comme de l'arrivée d'un chef d'État.", pic: "journal"},
      {h: "Le café où l'on se tait"},
      {who: "Le jazz kissa", role: "Un café, un disque, silence", pic: "kissa", p: "Un disque importé coûte une fortune. Alors on va au jazz kissa. Tu paies un café et tu as droit à l'après-midi devant des haut-parleurs gigantesques. Le patron, souvent sévère, choisit les disques. Dans certains, parler est interdit. Il y en aura des centaines dans tout le pays. Le plus ancien, Chigusa, ouvert à Yokohama en 1933, a perdu toute sa collection sous les bombes. Ses clients l'ont aidé à la refaire."},
      {p: "Thelonious Monk viendra, et composera un morceau sur un air japonais.", pic: "monk"},
      {h: "Coltrane à Nagasaki"},
      {p: "En juillet 1966, John Coltrane donne une quinzaine de concerts en deux semaines. À Nagasaki, il demande à aller d'abord prier là où la bombe est tombée. Certains soirs, un morceau dure presque une heure. Des spectateurs s'enfuient, d'autres n'en reviendront jamais tout à fait. Il meurt un an plus tard."},
      {p: "Horace Silver écrit The Tokyo Blues après son voyage. Sur la pochette, il sourit entre deux femmes en kimono.", pic: "silver"},
      {note: "Apprendre par le disque", p: "Sans professeurs, on usait le vinyle : on reposait l'aiguille cent fois au même endroit, jusqu'à trouver chaque note."}
    ],
    keep: ["Le Japon reçoit les jazzmen comme des maîtres, et apprend à écouter dans des cafés silencieux.", "Une question gêne les musiciens du pays : et nous, qu'avons-nous à dire ?"]
  },
  elan: {
    when: "1969-1979", place: "Tokyo, Sapporo, New York", title: "Le piano en flammes",
    here: "1973, un terrain vague. Un homme en casque de pompier s'assoit devant un piano. On y met le feu. Il joue. La fumée monte, les cordes claquent une à une.",
    story: [
      {h: "Jouer plus fort que tout"},
      {who: "Yosuke Yamashita", role: "Des poings et des coudes", pic: "yamashita", p: "Le film du piano brûlé a été tourné pour un artiste. Mais ses concerts ordinaires ne sont pas plus calmes. Avec son trio, sans contrebasse, il frappe le clavier de l'avant-bras à une vitesse folle. En 1969, il joue dans une université occupée par des étudiants en colère, avec le risque d'une bagarre générale. Tout le monde se tait pour écouter."},
      {p: "Ce jazz libre ne demande plus la permission à l'Amérique."},
      {h: "Trois souris aveugles"},
      {p: "En 1970, un petit label se crée à Tokyo : Three Blind Mice. Il enregistre des Japonais, avec un son si précis qu'on entend la main bouger sur la contrebasse. Isao Suzuki y publie Blow Up. Les amateurs de hi-fi s'en servent encore pour régler leur salon.", pic: "suzuki"},
      {p: "Car le pays fabrique maintenant les meilleures platines du monde, et sait s'en servir.", pic: "bras"},
      {h: "Le pianiste de Sapporo"},
      {p: "Ryo Fukui a commencé le piano à 22 ans, tout seul. Six ans plus tard, en 1976, il enregistre Scenery, à Sapporo, loin de tout. Le disque passe presque inaperçu. Il ouvre un petit club avec sa femme et y joue pendant vingt ans. Retiens son nom.", pic: "fukui"},
      {h: "Kogun"},
      {p: "En Amérique, Toshiko Akiyoshi monte un grand orchestre avec son mari, le saxophoniste Lew Tabackin. En 1974, elle lit l'histoire d'un soldat japonais resté caché trente ans dans la jungle, car personne ne lui avait dit que la guerre était finie. Elle en fait Kogun, avec des tambours et des voix du théâtre nô. Elle a trouvé sa réponse.", pic: "akiyoshi"},
      {note: "Peter Cat", p: "Entre 1974 et 1981, un jeune patron tient un bar à jazz à Tokyo, avec son chat. Il essuie les verres et écoute. Un jour, il se met à écrire. C'est Haruki Murakami."}
    ],
    keep: ["Les Japonais cessent d'imiter : ils brûlent, enregistrent mieux que personne et citent leur propre théâtre.", "Le pays s'enrichit. Le jazz met un blazer et branche la guitare."]
  },
  fusion: {
    when: "1980-1999", place: "Tokyo, partout", title: "Le jazz en costume clair",
    here: "Un parking de Tokyo, 1984. Une voiture neuve, vitres baissées. L'autoradio joue un saxophone, une basse qui claque, un clavier brillant. C'est du jazz, et ça passe dans une publicité.",
    story: [
      {h: "Des millions de disques"},
      {who: "Sadao Watanabe", role: "Le saxophoniste que tout le monde connaît", pic: "watanabe", p: "Fils d'un joueur de biwa, il est parti étudier à Berklee en 1962 et en est revenu avec la bossa nova. En 1978, California Shower fait de lui une vedette. Il remplit le Budokan, tourne des publicités pour une marque de cosmétiques, et photographie l'Afrique pendant ses vacances. À plus de 90 ans, il joue encore."},
      {p: "Casiopea et T-Square jouent une fusion rapide et joyeuse. L'un des titres du second accompagne toutes les courses de Formule 1 à la télévision.", pic: "casiopea"},
      {p: "Le guitariste Kazumi Watanabe passe du jazz à l'électronique, et part en tournée mondiale avec Yellow Magic Orchestra.", pic: "kazumi"},
      {h: "Le jazz qui grince"},
      {p: "Pendant ce temps, dans les sous-sols, Toshinori Kondo branche sa trompette sur des pédales de guitare. Plus tard, il ira jouer dans le désert et la montagne pour, disait-il, souffler la Terre.", pic: "kondo"},
      {p: "Otomo Yoshihide joue des platines sans disque. Il fait du bruit, et c'est très beau.", pic: "otomo"},
      {h: "Les héritiers sérieux"},
      {p: "Makoto Ozone, repéré aux États-Unis, signe à 23 ans avec une grande maison américaine.", pic: "ozone"},
      {p: "En 1986, Blue Note, le plus célèbre label de jazz, organise un festival géant au pied du mont Fuji. Beaucoup d'anciens, oubliés chez eux, y retrouvent un public qui connaît la date exacte de chacune de leurs séances. Le Japon ne se contente plus d'aimer le jazz. Il réédite des disques introuvables en Amérique, les range, les soigne, et le garde en vie."},
      {note: "Des rééditions parfaites", p: "Quand l'Amérique laisse ses propres disques disparaître, ce sont souvent des éditeurs japonais qui les republient, avec la pochette d'origine, au millimètre près."}
    ],
    keep: ["Le jazz japonais devient populaire et riche, pendant qu'une autre scène préfère les larsens.", "À la fin du siècle, les jazz kissa ferment un à un. On croit l'histoire finie."]
  },
  aujourdhui: {
    when: "Depuis 2000", place: "Hamamatsu, Tokyo, ton écran", title: "La fille aux cheveux en l'air",
    here: "Nous y sommes. Une pianiste arrive en courant, salue, se lève de son tabouret, joue debout, rit, chante, frappe. Ses cheveux partent dans tous les sens. À la fin, le piano a l'air fatigué. Pas elle.",
    story: [
      {h: "Un ouragan"},
      {who: "Hiromi", role: "Elle ne choisit pas", pic: "hiromi", p: "Née à Hamamatsu, la ville où l'on fabrique des pianos, elle joue avec Chick Corea à 17 ans, presque par hasard, la veille de son concert à lui. Jazz, rock, classique, jeux vidéo : elle demande qu'on ne mette pas d'étiquette. En juillet 2021, elle joue seule au milieu du stade, à l'ouverture des Jeux de Tokyo."},
      {p: "Soil & Pimp Sessions appelle sa musique death jazz. Un homme en chapeau y est crédité à l'agitation : il ne joue de rien, il met le feu.", pic: "soil"},
      {h: "L'homme de l'ombre"},
      {p: "À Tokyo, un disquaire nommé Jun Seba, dit Nujabes, mélange piano jazz et rythmes de rap. Sa musique pour un dessin animé de samouraïs, en 2004, a formé l'oreille de toute une génération. Il est mort en 2010 dans un accident de voiture, à 36 ans. Le lo-fi que tu écoutes en révisant lui doit beaucoup."},
      {h: "La revanche de Sapporo"},
      {p: "Ryo Fukui est mort en mars 2016. Un an ou deux plus tard, YouTube se met à proposer Scenery à des millions de gens. Des étudiants du Brésil et de Pologne commentent : qui est cet homme ?", pic: "fukui2"},
      {p: "Satoko Fujii, elle, a fêté ses 60 ans en publiant un album par mois.", pic: "fujii"},
      {h: "Le café, encore"},
      {p: "Dans les ruelles de Tokyo, des bars de dix places gardent leurs disques. On ouvre maintenant des cafés d'écoute sur ce modèle à Londres, New York et Paris.", pic: "goldengai"},
      {p: "Haruki Murakami, devenu écrivain célèbre, a donné ses vinyles à une université.", pic: "murakami"},
      {p: "En 2023, le dessin animé Blue Giant raconte un garçon qui apprend le saxophone sur une rivière gelée. La musique est d'Hiromi. Les salles applaudissent les solos."},
      {note: "Pourquoi si bien garder ?", p: "Un patron de kissa a un jour expliqué qu'il ne passait pas de disques. Il s'occupait d'eux."}
    ],
    keep: ["Le jazz japonais est écouté aujourd'hui dans le monde entier, parfois quarante ans après.", "Il a appris au monde une chose simple : s'asseoir, se taire, et écouter la face entière."]
  }
};
