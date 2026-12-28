/* J-Pop, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Katyusha's Song, Sumako Matsui, Ryūkōka, Masao Koga, Noriko Awaya, Ryoichi Hattori, Japanese jazz, Shizuko Kasagi, Drunken Angel, Hibari Misora, Kōhaku Uta Gassen, Watanabe Productions, The Peanuts, Sukiyaki, Group Sounds, Japanese idol, Star Tanjō!, Momoe Yamaguchi, Pink Lady, Happy End, Yōsui Inoue, Yumi Matsutoya, Karaoke, Yellow Magic Orchestra, Roland TR-808, Walkman, Seiko Matsuda, Akina Nakamori, City pop, Plastic Love, Boøwy, The Blue Hearts, J-pop, J-Wave, X Japan, Zard, Dreams Come True, Mr. Children, Shibuya-kei, Tetsuya Komuro, Namie Amuro, Hikaru Utada, First Love, Ayumi Hamasaki, Morning Musume, Ringo Sheena, SMAP, AKB48, Perfume, Kyary Pamyu Pamyu, Hatsune Miku, Niconico, Babymetal, Your Name, Kenshi Yonezu, Lemon, Mayonaka no Door, Yoasobi, Ado, Creepy Nuts, Johnny Kitagawa, Smile-Up. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  racines: {
    when: "1914-1945", place: "Tokyo, Osaka", title: "La chanson qui sort du théâtre",
    here: "Tokyo, 1914. Une troupe joue Résurrection, d'après le roman de Tolstoï. Au milieu de la pièce, l'actrice principale s'arrête de parler et se met à chanter.", open: "asakusa",
    story: [
      {h: "Une actrice et cinq notes"},
      {p: "L'actrice s'appelle Sumako Matsui et l'air, la Chanson de Katioucha. Le disque dépasse 20 000 exemplaires, un chiffre énorme pour l'époque. Des musiciens de rue la reprennent dans tout le pays. D'un bout à l'autre du Japon, des gens qui ne se rencontreront jamais fredonnent le même refrain.", pic: "sumako"},
      {p: "Son compositeur, Shinpei Nakayama, a trouvé une recette simple. Il garde la gamme à cinq notes des vieux airs japonais, mais il l'écrit et l'accompagne à l'occidentale. Un pied ici, un pied ailleurs. Toute la suite de cette histoire tient dans ce mélange."},
      {p: "On donne un nom à ces airs : ryukoka, les chansons à la mode. Sumako Matsui n'en verra pas le triomphe. Elle meurt en janvier 1919, à 32 ans."},
      {h: "Le micro change la voix"},
      {p: "En 1923, un tremblement de terre détruit une grande partie de Tokyo. La ville se reconstruit plus moderne, avec des cinémas, des cafés et des grands magasins. La radio arrive en 1925. Puis les marques de disques américaines Victor et Columbia ouvrent des maisons au Japon, avec des micros électriques."},
      {p: "En 1929, Nakayama signe avec le poète Yaso Saijo la Marche de Tokyo, chantée par Chiyako Sato. Elle parle de Ginza, le quartier chic, et de jazz. Plus de 300 000 disques partent. Désormais, un film, une chanson et un disque se lancent ensemble.", pic: "nakayama"},
      {who: "Masao Koga", role: "Compositeur et guitariste", pic: "koga", p: "Enfant, il a vécu en Corée. En 1931, il écrit une ballade triste, Le saké est-il larmes ou soupirs ?, pour le jeune Ichiro Fujiyama. Le chanteur ne pousse pas sa voix : il murmure près du micro. Une guitare, une confidence, et le pays entier a l'impression qu'on lui parle à l'oreille."},
      {h: "Le jazz, puis le silence"},
      {p: "Dès 1924, la ville d'Osaka compte vingt salles de danse. On y joue du jazz, la musique des Noirs américains, arrivée avec des orchestres d'Amérique et des Philippines. Beaucoup de musiciens japonais y apprennent leur métier.", pic: "danse"},
      {p: "L'un d'eux, Ryoichi Hattori, rêve d'un blues à la japonaise. En 1937, il écrit Le blues des adieux pour Noriko Awaya, formée au chant classique. On la surnomme la reine du blues. Mais la même année, la guerre commence avec la Chine. Une de ses chansons finit interdite."},
      {p: "Quand le Japon attaque les États-Unis, en décembre 1941, le jazz devient la musique de l'ennemi. On ordonne de détruire les disques. Beaucoup de gens désobéissent et les cachent."},
      {pair: ["ginza33", "ginza45"], p: "Ginza en 1933, puis sous les bombes, le 27 janvier 1945. Le quartier que chantait la Marche de Tokyo brûle."},
      {note: "Pourquoi si triste ?", p: "Écoute un air japonais ancien : il semble souvent mélancolique, même quand il ne raconte rien de grave. Cela vient en partie de sa gamme. Avec cinq notes au lieu de sept, choisies de cette façon, l'oreille occidentale entend de la tristesse. Cette couleur reviendra souvent dans la suite."}
    ],
    keep: ["En 1914, la Chanson de Katioucha invente le tube japonais : mélodie d'ici, accompagnement d'ailleurs.", "Le micro et le jazz modernisent la chanson, puis la guerre la fait taire."],
    next: "En août 1945, le Japon capitule. Les disques cachés ressortent des placards, et Ryoichi Hattori rentre de Shanghai avec un rythme en tête."
  },
  kayo: {
    when: "1946-1969", place: "Tokyo, Yokohama", title: "Chanter dans les ruines",
    here: "Ginza, 1946. À la place des vitrines, un terrain vague et une file pour manger. Les soldats américains occupent la ville. Ils ont apporté leurs disques : du swing, du blues, du boogie.", open: "queue",
    story: [
      {h: "La musique de l'ennemi devient la fête"},
      {p: "Le jazz interdit hier fait vivre les musiciens aujourd'hui : il faut jouer chaque soir pour les soldats. Hattori en profite pour écrire un boogie, cette danse au piano qui roule comme un train. Il le confie à Shizuko Kasagi. Elle vient d'avoir une fille, dont le père est mort quelques semaines avant la naissance. Trois mois plus tard, elle enregistre Tokyo Boogie-Woogie.", pic: "film"},
      {p: "Beaucoup de chanteuses restaient droites, presque immobiles. Elle saute, elle crie, elle traverse la scène. Après des années de guerre, le public rit enfin.", pic: "kasagi"},
      {who: "Hibari Misora", role: "La fille du poissonnier de Yokohama", pic: "hibari", p: "Elle débute à 8 ans et chante comme une adulte, ce qui choque des critiques. En 1950, dans un film, elle joue une orpheline des rues. Tout un pays se reconnaît en elle. Ballades, jazz, boogie : elle chantera tout, pendant quarante ans."},
      {h: "Une chanson pour chaque foyer"},
      {p: "On appelle maintenant ces refrains kayokyoku, les chansons populaires : des mélodies japonaises habillées de cordes et de cuivres occidentaux. Peu à peu, deux familles se séparent. D'un côté l'enka, ballade de larmes et de ports sous la pluie, chantée avec des tremblements dans la voix. De l'autre, une pop de plus en plus américaine."},
      {p: "Un soir par an, tout le monde se retrouve. Kohaku, le concours rouge et blanc, oppose les chanteuses et les chanteurs. Il naît à la radio en 1951, puis s'installe le 31 décembre. En 1963, plus de huit foyers sur dix le regardent à la télévision.", pic: "kohaku"},
      {p: "La ville s'est relevée. Dans les rues, on s'arrête devant les vitrines pour regarder la télévision, et la télévision a besoin de vedettes. Fondée en 1955, l'agence Watanabe les découvre, les habille, leur fournit des chansons et les place dans les émissions. L'artiste ne se débrouille plus seul. Retiens cette méthode : elle va tout changer.", pic: "kabuki"},
      {p: "Watanabe trouve ainsi les Peanuts, deux jumelles, dans un cabaret de Nagoya. En 1961, elles chantent pour un papillon géant dans le film Mothra. En 1966, elles passent à la télévision américaine.", pic: "peanuts"},
      {h: "Un plat de bœuf numéro 1"},
      {p: "En 1961, Kyu Sakamoto, 19 ans, chante Ue o Muite Aruko : je marche la tête levée, pour que mes larmes ne tombent pas. L'auteur, Rokusuke Ei, a trouvé ces mots en rentrant d'une manifestation contre le traité militaire avec les États-Unis. Les manifestants avaient perdu."},
      {p: "Deux ans plus tard, ironie du sort, la chanson est numéro 1 aux États-Unis, en japonais. Comme personne ne sait prononcer le titre, on l'appelle Sukiyaki. C'est le nom d'un plat de bœuf."},
      {h: "Quatre garçons et des guitares"},
      {p: "En 1966, les Beatles jouent au Budokan, une salle bâtie pour les arts martiaux. Des dizaines de groupes à guitares naissent aussitôt : les Tigers, les Spiders, les Tempters. On appelle cela les group sounds. Leurs chansons sont souvent écrites par des professionnels. La mode retombe vite, mais une question reste : peut-on chanter du vrai rock en japonais ?"},
      {pair: ["shib59", "shib09"], p: "Shibuya en 1959, puis en 2009. Le même quartier de Tokyo, cinquante ans plus tard. Une bonne partie de la suite va s'y jouer."}
    ],
    keep: ["Après la guerre, Shizuko Kasagi et Hibari Misora redonnent une voix au Japon.", "En 1963, Sukiyaki est numéro 1 aux États-Unis, en japonais. La télévision, elle, fabrique ses vedettes."],
    next: "À la fin des années 1960, il y a deux chemins : écrire ses propres chansons, comme les Beatles, ou entrer dans la machine de la télévision. Le Japon va prendre les deux à la fois."
  },
  idoles: {
    when: "1970-1977", place: "Tokyo, Kobe", title: "Des vedettes sous nos yeux",
    here: "Tokyo, dimanche 3 octobre 1971. Une nouvelle émission commence à la télévision. Des adolescents inconnus viennent chanter devant un jury. Le public va choisir ses vedettes avant qu'elles existent.", open: "tokyo71",
    story: [
      {h: "Le rock apprend le japonais"},
      {p: "La question laissée par les group sounds trouve sa réponse dès 1970. Beaucoup de musiciens jurent que le rock doit se chanter en anglais. Quatre jeunes gens, réunis sous le nom de Happy End, font l'inverse. Haruomi Hosono, à la basse, et Takashi Matsumoto, à la batterie et aux paroles, racontent en japonais une ville qui disparaît sous les chantiers.", pic: "hosono"},
      {p: "Leurs disques se vendent mal et le groupe se sépare vite. Retiens pourtant ces deux noms : on les retrouvera derrière bien des tubes de la décennie suivante."},
      {p: "D'autres écrivent aussi leur vie eux-mêmes, avec de vrais arrangements. On appelle cela la new music, en anglais. Yosui Inoue publie Kori no Sekai fin 1973 : c'est le premier album à dépasser le million d'exemplaires au Japon. Yumi Arai, encore étudiante, enregistre le sien avec Hosono à la basse. Son premier disque s'était vendu à 300 exemplaires."},
      {h: "Cherchez l'idole"},
      {p: "Le mot vient de France. En novembre 1964, le film Cherchez l'idole sort au Japon. Le public tombe amoureux de Sylvie Vartan, et sa chanson dépasse le million de disques. Le mot reste : aidoru, l'idole."},
      {p: "L'émission de 1971 s'appelle Star Tanjo, la naissance d'une star. Chaque semaine, des candidats chantent devant des gens du métier, comme le parolier Yu Aku. Les téléspectateurs voient les débuts, les fausses notes, les larmes. Ils ont l'impression d'avoir élevé la gagnante."},
      {who: "Momoe Yamaguchi", role: "Candidate à 13 ans", p: "Fin 1972, elle s'inscrit par carte postale. On lui fait d'abord chanter les premières amours, écrites par des adultes. En 1976, tout bascule : Yokosuka Story, du couple Yoko Aki et Ryudo Uzaki, fait parler une femme qui sent venir la rupture. L'idole a grandi, et son public avec elle."},
      {p: "Une idole n'est donc pas forcément la meilleure chanteuse. On la suit pour ses progrès, sa sincérité, ses maladresses. En échange, elle ne s'appartient plus tout à fait.", pic: "bouquin"},
      {p: "La même émission lance Pink Lady, un duo. À partir de 1976, elles enchaînent neuf numéros 1. Leur recette : du disco et une chorégraphie, c'est-à-dire des gestes réglés d'avance, que tous les enfants du pays savent refaire. UFO se vend à près de deux millions d'exemplaires."},
      {p: "Les garçons ont leur propre usine. L'agence Johnny, fondée en 1962 par Johnny Kitagawa, forme des adolescents au chant et à la danse. Hiromi Go débute en 1972. On reparlera de cette agence, et pas en bien."},
      {h: "Chanter soi-même"},
      {p: "À Kobe, en 1971, Daisuke Inoue accompagne au clavier les clients des bars. Pour ne plus être partout à la fois, il fait construire une boîte avec un micro, un lecteur de bandes et une fente pour les pièces de 100 yens. La machine joue, le client chante. Un ingénieur de Tokyo, Shigeichi Negishi, avait eu une idée semblable en 1967. On parlera de karaoké : l'orchestre vide.", pic: "karaoke"},
      {note: "Une chanson faite pour toi", p: "Le karaoké change la façon d'écrire. Un tube doit maintenant pouvoir être chanté par n'importe qui, un vendredi soir, après une longue journée. D'où ces refrains très clairs, qui montent d'un coup, et que l'on retient dès la première fois."}
    ],
    keep: ["Happy End prouve que le rock peut se chanter en japonais, et la new music vend des millions.", "La télévision invente l'idole : on ne l'admire pas seulement, on la regarde grandir."],
    next: "Hosono, le bassiste de Happy End, s'ennuie des guitares. En 1978, il invite deux amis chez lui et leur parle d'ordinateurs."
  },
  machines: {
    when: "1978-1987", place: "Tokyo", title: "Le micro posé, la machine allumée",
    here: "Tokyo, 5 octobre 1980. Au Budokan, Momoe Yamaguchi, 21 ans, finit sa dernière chanson en robe blanche. Elle pose son micro au milieu de la scène et s'en va. Elle ne reviendra jamais.", open: "budokan",
    story: [
      {h: "Trois hommes et des ordinateurs"},
      {p: "Deux ans plus tôt, en 1978, Haruomi Hosono a fondé le Yellow Magic Orchestra avec Yukihiro Takahashi et Ryuichi Sakamoto. Leur idée : jouer avec des synthétiseurs, des claviers qui fabriquent des sons au lieu d'en reproduire, et s'amuser des clichés de l'Occident sur l'Asie.", pic: "ymo"},
      {p: "Leur deuxième album, Solid State Survivor, sort en 1979 et se vend à deux millions d'exemplaires dans le monde. En 1980, eux aussi jouent au Budokan. Ils y essaient une boîte à rythmes qui n'est pas encore en vente, la TR-808 de la marque Roland. Le hip-hop américain bâtira une partie de son histoire sur cette machine."},
      {p: "La technique change aussi l'écoute. Le 1er juillet 1979, Sony vend le premier Walkman, un lecteur de cassettes de poche avec un casque. La musique quitte le salon et descend dans le métro.", pic: "walkman"},
      {h: "Une idole s'en va, une autre arrive"},
      {p: "Quand Momoe pose son micro pour se marier, la relève est déjà là. Seiko Matsuda a sorti son premier disque six mois plus tôt, en avril 1980. Elle aligne ensuite vingt-quatre numéros 1 de suite. Les filles lui copient sa coupe de cheveux."},
      {p: "Et qui écrit pour elle ? Les rebelles d'hier. Takashi Matsumoto, le batteur de Happy End, signe les paroles d'Akai Sweet Pea en 1982. La musique est de Yumi Arai, sous un faux nom. Les deux chemins des années 1970, celui des auteurs et celui des idoles, viennent de se rejoindre. La future J-pop est là."},
      {p: "Face à Seiko, il y a Akina Nakamori, découverte elle aussi par Star Tanjo. Plus sombre, plus fière, elle gagne le grand prix du disque japonais en 1985, puis en 1986."},
      {h: "La ville, la nuit, en voiture"},
      {p: "Le pays devient riche. Le 1er octobre 1982, Sony vend le premier lecteur de disques compacts, très cher. Dans les voitures, on met des cassettes. Il faut une musique pour rouler le long de la mer : du funk léger, des cuivres, de belles guitares. On l'appellera la city pop, la pop de la ville. Tatsuro Yamashita en est le maître.", pic: "cd"},
      {who: "Mariya Takeuchi", role: "Autrice et chanteuse de city pop", pic: "mariya", p: "En 1984, sur l'album Variety, produit par Yamashita, son mari, elle glisse une chanson au titre anglais : Plastic Love. Une femme blessée y joue à ne plus aimer. Sorti en simple l'année suivante, le titre passe presque inaperçu. Garde-le en tête : il va attendre plus de trente ans."},
      {h: "Le dimanche, on branche les guitares"},
      {p: "À Harajuku, un quartier de Tokyo, une avenue est fermée aux voitures le dimanche. Des danseurs en blouson et en banane y passent l'après-midi, et des groupes y jouent. Le rock cesse d'être une affaire de spécialistes. Le groupe Boowy impose un son nerveux et une allure très travaillée. En 1987, les Blue Hearts crient Linda Linda, quelques accords que tous les lycéens veulent apprendre.", pic: "harajuku"},
      {note: "Que veut dire Showa ?", p: "Au Japon, les années portent aussi le nom d'un règne. L'ère Showa est celle de l'empereur Hirohito, de 1926 à 1989. Quand un Japonais parle d'une chanson Showa, il pense à tout ce que tu viens de lire : l'enka, les idoles, la city pop et les néons."}
    ],
    keep: ["Le Yellow Magic Orchestra, le Walkman et la TR-808 changent la musique bien au-delà du Japon.", "Les auteurs de Happy End écrivent pour les idoles : les deux familles de la chanson se rejoignent."],
    next: "Fin 1987, Boowy annonce sa séparation, au sommet. Des milliers d'adolescents achètent une guitare, et une nouvelle radio cherche un mot pour toute cette musique."
  },
  naissance: {
    when: "1988-1995", place: "Tokyo, Shibuya", title: "Un mot pour la radio",
    here: "Tokyo, octobre 1988. Une nouvelle radio, J-Wave, ne passe presque que des disques étrangers. Elle cherche des chansons japonaises assez élégantes pour se glisser au milieu. Il faut leur trouver un nom.", open: "tower",
    story: [
      {h: "J, comme Japon"},
      {p: "Ce sera J-pop. Au début, le mot est presque snob : il désigne seulement ce qui sonne comme l'étranger. Mais l'époque bascule. L'empereur Hirohito meurt en janvier 1989, et Hibari Misora en juin, à 52 ans. L'ère Showa est finie. En quelques années, J-pop finit par désigner presque tout, sauf l'enka."},
      {p: "Le support change aussi. Depuis 1988, on vend de petits CD de 8 centimètres, à deux titres. Ils sont légers et pas trop chers. En 1991, la bulle, cette période où l'argent coulait à flots, éclate. Étrangement, les disques ne se sont jamais aussi bien vendus."},
      {h: "La fièvre des groupes"},
      {p: "Les adolescents de Boowy ont grandi. Ils remplissent les live houses, ces petites salles où l'on joue debout, au milieu du public. La chanson la plus vendue de 1989, Diamonds, est d'un groupe de rock composé de cinq femmes, Princess Princess.", pic: "quattro"},
      {p: "X, que le monde appellera X Japan, vient de plus loin encore. Le batteur Yoshiki a créé sa propre maison de disques, sans attendre les grandes. Crinières immenses, maquillage, métal furieux et ballades au piano : ce style s'appellera le visual kei, le genre visuel. Leur album Blue Blood, en 1989, se vend à plus de 700 000 exemplaires.", pic: "xjapan"},
      {h: "Le tube du lundi soir"},
      {p: "Une autre recette se met en place : coller une chanson à une série ou à une publicité. En 1991, la série Tokyo Love Story passe le lundi soir, avec une chanson de Kazumasa Oda. Le disque dépasse les deux millions."},
      {who: "Zard", role: "La voix d'Izumi Sakai", pic: "zard", p: "Zard vient de Being, une agence qui vit de ces mariages avec la télévision. Le duo B'z, l'un des plus gros vendeurs du pays, en sort aussi. En 1993, Izumi Sakai chante Makenaide, ne te laisse pas abattre. Elle se montre très peu. Sa chanson, elle, accompagne encore les courses à pied et les examens."},
      {p: "En 1992, Dreams Come True est le premier groupe à vendre plus de trois millions d'un même album au Japon. Son bassiste, Masato Nakamura, a écrit l'année d'avant la musique du jeu Sonic. En 1994, Mr. Children gagne le grand prix du disque avec Innocent World, lancé par une publicité pour une boisson."},
      {h: "Pendant ce temps, à Shibuya"},
      {p: "Tout le monde n'aime pas ces refrains énormes. Dans les magasins de disques importés de Shibuya, de jeunes gens mélangent chanson française, bossa nova et pop anglaise. Flipper's Guitar et Pizzicato Five en sortent. On parle de Shibuya-kei, le style de Shibuya. Keigo Oyamada, de Flipper's Guitar, continue seul sous le nom de Cornelius.", pic: "cornelius"},
      {note: "Où acheter un disque ?", p: "Entrer chez Tower Records ou HMV, c'était un voyage. On passait l'après-midi avec un casque sur les oreilles, devant des bornes d'écoute et de petites fiches écrites à la main par les vendeurs. L'enseigne Tower a disparu de presque partout dans le monde. À Shibuya, elle est toujours là."}
    ],
    keep: ["Le mot J-pop est lancé par la radio J-Wave en 1988, puis il finit par tout désigner.", "Séries, publicités et petits CD font exploser les ventes, alors que l'économie s'effondre."],
    next: "Un claviériste a tout observé : les idoles, les synthétiseurs, la publicité. Il s'appelle Tetsuya Komuro, et il va réunir les trois."
  },
  million: {
    when: "1996-2004", place: "Tokyo, Okinawa, New York", title: "Le sommet",
    here: "Tokyo, avril 1996. On publie le classement des disques les plus vendus. Les noms des artistes changent, mais les cinq premières places ont un seul et même auteur.", open: "centneuf",
    story: [
      {h: "La famille TK"},
      {who: "Tetsuya Komuro", role: "Le producteur aux cinq numéros", pic: "komuro", p: "Claviériste du groupe TM Network, il a découvert les raves, ces grandes fêtes de danse électronique. Il en ramène la vitesse et les synthétiseurs, et les pose sous des mélodies de karaoké. Avec Globe, son groupe, Departures dépasse deux millions en 1996."},
      {p: "Komuro travaille avec une jeune maison de disques, Avex. Elle a commencé en important de l'eurobeat, une musique de danse italienne très rapide. Celui qui écrit, celui qui enregistre et celui qui vend travaillent désormais ensemble."},
      {p: "Sa grande vedette s'appelle Namie Amuro. Elle vient d'Okinawa, un archipel lointain, couvert de bases américaines, où une école forme de jeunes danseurs. Elle bouge mieux que tout le monde. En 1997, Can You Celebrate? devient le simple le plus vendu de l'histoire par une chanteuse japonaise.", pic: "amuro"},
      {p: "Autour du 109, l'immeuble rond de Shibuya, des adolescentes copient ses bottes, son bronzage et ses sourcils fins. Ce ne sont plus les marques qui décident de la mode, ce sont elles."},
      {h: "1998, le plus haut"},
      {p: "En 1998, le Japon achète plus de disques que jamais. Ce record n'a jamais été battu. En mai, le pays pleure aussi Hide, le guitariste de X Japan. Cinquante mille personnes viennent à ses funérailles."},
      {h: "Écrire son propre rôle"},
      {who: "Hikaru Utada", role: "Une voix née à New York en 1983", pic: "utada", p: "Sa mère, Keiko Fuji, avait relancé l'enka en 1969. Utada écrit à 15 ans du rhythm and blues, cette chanson souple née chez les Noirs américains, et y fait couler le japonais comme personne. L'album First Love sort le 10 mars 1999. Deux millions d'exemplaires en une semaine, plus de sept millions en tout : il reste l'album le plus vendu du pays. En 2021, Utada annonce être non binaire."},
      {p: "La même année 1999, Ayumi Hamasaki sort son premier album chez Avex. Elle écrit elle-même des textes sombres, sur la solitude. Elle recevra le grand prix du disque trois fois de suite, de 2001 à 2003.", pic: "ayu"},
      {p: "Ringo Sheena, arrivée de Fukuoka, mêle guitares sales, jazz et vieux kayokyoku. La grande époque des tubes tout faits se termine : on veut entendre quelqu'un.", pic: "sheena"},
      {h: "Les groupes de la télévision"},
      {p: "La télévision, elle, n'a pas oublié Star Tanjo. Dans l'émission Asayan, le musicien Tsunku garde cinq perdantes et leur lance un défi : vendre 50 000 disques en cinq jours. Elles réussissent. Morning Musume est née. Les membres changent, le groupe reste. En 1999, Love Machine redonne le sourire à un pays en crise.", pic: "morning"},
      {p: "Chez les garçons, l'agence Johnny domine. SMAP anime chaque semaine sa propre émission à partir de 1996, où l'on chante, cuisine et rit. Arashi débute en 1999. L'idole n'est plus seulement un chanteur : c'est un voisin de tous les soirs.", pic: "arashi"},
      {note: "La chanson dans le téléphone", p: "En décembre 2002, l'opérateur au propose les chaku-uta : de vrais morceaux de chansons, à acheter depuis son téléphone portable, en guise de sonnerie. Le Japon paie sa musique sur mobile des années avant les autres. Mais les ventes de CD, elles, commencent à baisser."}
    ],
    keep: ["Tetsuya Komuro et Namie Amuro font danser le pays, et 1998 reste l'année record du disque.", "First Love, d'Hikaru Utada, est l'album le plus vendu de l'histoire du Japon."],
    next: "Si l'on achète moins de disques, il faut vendre autre chose : une rencontre. Un parolier loue une petite salle au-dessus d'un magasin, dans le quartier de l'électronique."
  },
  akiba: {
    when: "2005-2015", place: "Tokyo, Akihabara, Sapporo", title: "À portée de main",
    here: "Akihabara, 8 décembre 2005. Au huitième étage d'un magasin, vingt filles inconnues donnent leur premier spectacle. Dans la salle, il y a sept spectateurs.", open: "akihabara",
    story: [
      {h: "Des idoles que l'on rencontre"},
      {who: "AKB48", role: "Un groupe et son théâtre", pic: "akb", p: "Le parolier Yasushi Akimoto part d'une idée simple : la télévision montre les idoles de loin, lui veut qu'on les voie tous les soirs, à quelques mètres. Des dizaines de filles se relaient en équipes. Il n'y a pas une vedette à aimer, il y en a quarante-huit, et chacun choisit la sienne."},
      {p: "Dans les disques, on trouve un ticket pour serrer la main de sa préférée. À partir de 2009, un bulletin permet aussi de voter pour celles qui chanteront le prochain titre. Certains fans achètent le même CD des dizaines de fois. Le système sauve les ventes, et il fait débat : les filles sont très jeunes, et on attend d'elles qu'elles n'aient pas d'amoureux.", pic: "billet"},
      {p: "Ce soutien a un nom, oshi : la personne que l'on pousse en avant. C'est une passion, un budget, et souvent une bande d'amis."},
      {h: "Trois filles et un ordinateur"},
      {p: "Perfume, un trio d'Hiroshima, végète depuis des années. Le producteur Yasutaka Nakata a alors l'idée de passer leurs voix dans l'Auto-Tune, un logiciel qui corrige et déforme le chant. L'effet robot devient leur signature. Polyrhythm les révèle en 2007. Les enfants du Yellow Magic Orchestra ont trouvé leurs idoles.", pic: "perfume"},
      {p: "En 2011, Nakata lance aussi Kyary Pamyu Pamyu, venue de la mode d'Harajuku. Son premier clip, plein d'yeux, de crânes et de bonbons, fait le tour d'internet.", pic: "kyary"},
      {h: "La chanteuse qui n'existe pas"},
      {p: "Le 31 août 2007, une société de Sapporo, Crypton, met en vente un logiciel qui chante. On tape des notes et des paroles, il les interprète. La voix vient d'une actrice, Saki Fujita, enregistrée son par son. Sur la boîte, une fille aux longues couettes turquoise : Hatsune Miku."},
      {p: "Depuis quelques mois, un site de vidéos, Niconico, fait défiler les commentaires sur l'image, comme si tout le monde regardait ensemble. Des amateurs y publient leurs chansons pour Miku. D'autres les dessinent, les dansent, les reprennent. Crypton, dirigé par Hiroyuki Ito, laisse faire. Bientôt, Miku donne des concerts, projetée sur scène devant de vrais musiciens.", pic: "ito"},
      {p: "Pour la première fois, on peut écrire un tube seul dans sa chambre, sans chanteur, sans agence et sans télévision. Parmi ces inconnus, un garçon signe Hachi. Retiens ce nom."},
      {h: "Du métal et des couettes"},
      {p: "En 2010, un producteur marie deux mondes qui s'ignorent : la chanson d'idoles et le métal. Babymetal, trois adolescentes, chante le chocolat sur des guitares d'enfer. L'idée paraît absurde.", pic: "baby"},
      {p: "En juillet 2014, au festival anglais Sonisphere, elles jouent devant une foule de métalleux. Les musiciens au visage peint qui les accompagnent sont redoutables. Le pari est gagné : le groupe tourne en Europe et en Amérique.", pic: "masques"},
      {note: "Pourquoi on ne savait rien", p: "Babymetal est une exception. Le marché japonais était si grand qu'il suffisait à tout le monde. Les maisons de disques vendaient des CD, bloquaient souvent leurs clips hors du pays et se méfiaient de la musique en ligne. Pendant ce temps, la pop coréenne, elle, offrait tout sur YouTube."}
    ],
    keep: ["AKB48 invente l'idole que l'on rencontre, avec ses tickets et ses votes.", "Hatsune Miku, voix de synthèse, permet à des milliers d'inconnus d'écrire des tubes chez eux."],
    next: "Les amateurs de Niconico ont grandi. Certains se mettent à chanter eux-mêmes, au moment où le Japon ouvre enfin ses chansons au reste du monde."
  },
  aujourdhui: {
    when: "Depuis 2016", place: "Tokyo, le monde", title: "Des romans qui chantent",
    here: "Tokyo, avril 2024. Le stade national est plein deux soirs de suite. Au centre, une chanteuse de 21 ans crie, rit et gronde. Presque personne ici ne connaît son visage.", open: "stade",
    story: [
      {h: "Le dessin animé ouvre la porte"},
      {p: "En août 2016, le film Your Name fait pleurer le Japon, avec les chansons du groupe Radwimps. Il sort ensuite dans le monde entier. Cet automne-là, Spotify arrive au Japon. Les deux verrous sautent ensemble : on peut découvrir une chanson japonaise par une image, et l'écouter tout de suite."},
      {p: "Hachi, l'inconnu de Niconico, a repris son vrai nom, Kenshi Yonezu. En 2018, il écrit Lemon pour une série sur la mort. Pendant ce travail, il perd son grand-père. La chanson est la première du pays deux années de suite."},
      {p: "La même année, le 16 septembre, Namie Amuro prend sa retraite à 40 ans. Comme Momoe Yamaguchi, elle part au sommet.", pic: "adieu"},
      {who: "Yoasobi", role: "Ayase, compositeur, et Ikura, chanteuse", pic: "yoasobi", p: "Leur principe : prendre une courte histoire publiée en ligne et en faire une chanson. La première, Yoru ni Kakeru, est numéro 1 de l'année 2020 sans avoir jamais existé en CD. En 2023, Idol raconte le mensonge d'une idole parfaite, pour la série Oshi no Ko. C'est la première chanson en japonais en tête du classement mondial hors États-Unis."},
      {p: "Ayase a commencé lui aussi avec les voix de synthèse. L'école, ce n'est plus la télévision, c'est la chambre.", pic: "ayase"},
      {p: "En 2024, Creepy Nuts, un rappeur et un platiniste, font danser la planète avec le générique du dessin animé Mashle.", pic: "creepy"},
      {h: "Les vieux disques se réveillent"},
      {p: "Tu te souviens de Plastic Love ? En 2017, un inconnu en publie une version longue sur YouTube. Le site la propose sans arrêt, à tout le monde. Des dizaines de millions de personnes découvrent Mariya Takeuchi. En 2020, Mayonaka no Door, un titre de Miki Matsubara de 1979, revient à son tour. La city pop a enfin trouvé son public, quarante ans plus tard."},
      {h: "Celle que l'on ne voit pas"},
      {p: "La chanteuse du stade s'appelle Ado. Elle a grandi avec Niconico, où l'on reprend des chansons sans montrer son visage. Elle enregistrait dans son placard, qu'elle avait insonorisé. À 17 ans, elle publie Usseewa, ferme-la, contre les adultes qui savent tout. Elle est la première chanteuse solo à donner ses propres concerts dans ce stade."},
      {p: "À l'opposé, les quatre filles d'Atarashii Gakko! grimacent, sautent et ne cachent rien. Elles inventent leurs danses elles-mêmes.", pic: "gakko"},
      {h: "La fin d'un silence"},
      {p: "En mars 2023, la BBC diffuse une enquête sur Johnny Kitagawa, mort en 2019. Un magazine japonais l'avait accusé plus de vingt ans plus tôt, et presque tous les médias s'étaient tus. En septembre, l'agence reconnaît qu'il a agressé des adolescents pendant des décennies. Des centaines de victimes se font connaître. L'agence change de nom et se consacre à les indemniser.", pic: "johnnys"},
      {p: "La même année, le Yellow Magic Orchestra perd Yukihiro Takahashi en janvier, puis Ryuichi Sakamoto en mars.", pic: "sakamoto"},
      {note: "Le conseil du musée", p: "Écoute la Marche de Tokyo, puis Idol. En 1914, une troupe prenait un roman et en tirait une chanson. Yoasobi fait la même chose aujourd'hui. Un air d'ici, un son d'ailleurs, une histoire empruntée : il a fallu plus de cent ans pour que le monde entier entende la recette."}
    ],
    keep: ["Dessins animés et écoute en ligne ouvrent le monde à la J-pop : Idol, en 2023, en est le symbole.", "Les nouveaux auteurs viennent d'internet, et le Japon regarde en face les crimes de Johnny Kitagawa."]
  }
};
