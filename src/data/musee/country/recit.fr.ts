/* Country, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Banjo, Fiddlin' John Carson, Bristol sessions, Carter Family, Jimmie Rodgers, DeFord Bailey, Grand Ole Opry, Gene Autry, Patsy Montana, Bob Wills, Hank Williams, Rufus Payne, Kitty Wells, Bill Monroe, Patsy Cline, Chet Atkins, Loretta Lynn, Charley Pride, Merle Haggard, Johnny Cash, Dolly Parton, Willie Nelson, Waylon Jennings, Wanted! The Outlaws, Kris Kristofferson, Garth Brooks, Shania Twain, The Chicks, Taylor Swift, Old Town Road, Cowboy Carter, Linda Martell, Shaboozey, Rhiannon Giddens. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  bristol: {
    when: "1922-1932", place: "Bristol, Tennessee", title: "Dix jours dans une chapellerie",
    here: "Bristol, juillet 1927. Des fermiers descendent des montagnes avec leurs violons. Au-dessus d'un ancien magasin de chapeaux, un homme de New York a installé des micros.",
    story: [
      {h: "Un violon d'Europe, un banjo d'Afrique"},
      {p: "Les Irlandais et les Écossais ont apporté leurs violons et leurs ballades. Les esclaves ont apporté le banjo, un instrument à peau venu d'Afrique de l'Ouest. Dans les montagnes des Appalaches, tout s'est mélangé pendant deux siècles, loin des villes.", pic: "banjo"},
      {p: "En 1923, à Atlanta, un marchand de meubles fait enregistrer un violoneux de 50 ans passés, Fiddlin' John Carson. Le producteur Ralph Peer trouve cela affreux. Les disques partent en quelques jours.", pic: "carson"},
      {p: "Les compagnies comprennent : les gens de la campagne veulent s'entendre eux-mêmes.", pic: "pub"},
      {h: "Les sessions de Bristol"},
      {p: "En 1927, Peer pose ses micros à Bristol, sur la frontière entre deux États. En une dizaine de jours, il enregistre dix-neuf groupes. Parmi eux, deux noms que personne ne connaît."},
      {p: "La famille Carter arrive de sa vallée dans une voiture prêtée. A.P. a ramassé de vieilles chansons de maison en maison. Maybelle, sa belle-sœur, a 18 ans et attend un enfant. Elle joue la mélodie sur les cordes graves tout en battant le rythme. Des générations de guitaristes feront comme elle.", pic: "epicerie"},
      {who: "Jimmie Rodgers", role: "Le cheminot qui chante", pic: "rodgers", p: "Il a travaillé sur les trains, et la tuberculose l'en a chassé. Il chante des blues avec des cris de montagne, le yodel. En quelques mois, c'est la première vedette du genre. En mai 1933, il enregistre ses derniers disques avec un lit de camp dans le studio. Il meurt deux jours plus tard, à 35 ans."},
      {note: "Ce que l'on oubliait de dire", p: "A.P. Carter voyageait avec Lesley Riddle, un guitariste noir qui retenait les airs pendant que lui notait les paroles. Son nom ne figurait sur aucun disque.", pic: "tennessee"}
    ],
    keep: ["La country naît du mélange de violons d'Europe et de banjos venus d'Afrique.", "En 1927, à Bristol, on enregistre la famille Carter et Jimmie Rodgers."]
  },
  cowboys: {
    when: "1933-1946", place: "Nashville, Hollywood, Texas", title: "Le samedi soir, près du poste",
    here: "Un samedi soir de 1935, dans une ferme du Tennessee. La batterie de la voiture est branchée sur la radio. Toute la famille s'est lavée pour l'occasion.",
    story: [
      {h: "La grande émission de Nashville"},
      {p: "Depuis 1925, une radio de Nashville diffuse chaque samedi un bal de campagne. Un soir, l'émission passe juste après de l'opéra. Le présentateur plaisante : voici maintenant le Grand Ole Opry. Le nom est resté, l'émission aussi. Elle dure depuis cent ans.", pic: "opry"},
      {note: "Le magicien de l'harmonica", p: "L'une des premières vedettes de l'Opry est noire. DeFord Bailey imite les trains à l'harmonica comme personne. En tournée, bien des hôtels le refusent. En 1941, la radio le renvoie. Il ouvre un salon de cireur de chaussures. Il entrera au panthéon de la country en 2005, vingt-trois ans après sa mort."},
      {h: "Des poussières et des étoiles"},
      {p: "Dans les années 1930, des tempêtes de poussière ruinent les fermiers des plaines. Des centaines de milliers de gens partent vers la Californie avec leurs chansons.", pic: "poussiere"},
      {p: "Woody Guthrie, d'Oklahoma, chante leur misère. Sur sa guitare, il a écrit : cette machine tue les fascistes.", pic: "guthrie"},
      {who: "Gene Autry", role: "Le cow-boy chantant", pic: "autry", p: "Hollywood préfère les cow-boys propres. Gene Autry galope, chante et ne perd jamais son chapeau. Les enfants l'adorent. Grâce à lui, les musiciens du Sud, qu'on traitait de péquenauds, se mettent aux bottes et aux chemises brodées."},
      {p: "En 1935, Patsy Montana chante qu'elle veut être la bien-aimée d'un cow-boy, et surtout monter à cheval avec lui. On dit que c'est le premier disque de country d'une femme à dépasser le million.", pic: "montana"},
      {p: "Au Texas, Bob Wills fait danser des milliers de gens. Il ajoute à ses violons des cuivres et une batterie, prises au jazz. On appelle cela le western swing.", pic: "wills"}
    ],
    keep: ["La radio du samedi soir, le Grand Ole Opry, réunit tout le Sud.", "Le cinéma donne à cette musique ses chapeaux et ses bottes."]
  },
  honkytonk: {
    when: "1947-1957", place: "Nashville, Alabama", title: "L'homme à la voix cassée",
    here: "Nashville, 11 juin 1949. Un grand maigre de 25 ans chante pour la première fois à l'Opry. La salle hurle. On lui fait reprendre sa chanson six fois.",
    story: [
      {h: "Hank"},
      {who: "Hank Williams", role: "Né dans une cabane d'Alabama", pic: "hank", p: "Enfant malade du dos, il apprend la guitare avec Rufus Payne, un musicien de rue noir surnommé Tee-Tot. Il le paye avec des repas. Ses chansons tiennent en trois accords et disent tout : la solitude, le désir, la honte. Il boit pour ne plus avoir mal."},
      {p: "Son mariage avec Audrey est une guerre, et il en tire ses plus belles chansons. L'Opry le renvoie en 1952. La nuit du nouvel an 1953, il meurt à l'arrière de sa Cadillac, en route pour un concert. Il a 29 ans.", pic: "audrey"},
      {h: "Des bars, des néons, une réponse"},
      {p: "On appelle honky-tonk les bars bruyants du Texas. Pour couvrir les cris, Ernest Tubb a ajouté une guitare électrique. En 1947, il amène ses musiciens jusqu'à Carnegie Hall, à New York.", pic: "tubb"},
      {p: "Une autre voix arrive : la pedal steel. On l'aplatit devant soi, on glisse une barre sur les cordes, on appuie sur des pédales. Elle pleure à la place du chanteur.", pic: "steel"},
      {p: "En 1952, une chanson accuse les femmes des bars de briser les ménages. Kitty Wells répond : et les hommes mariés qui se font passer pour célibataires ? Des radios l'interdisent. Elle devient la première femme numéro un du classement country.", pic: "wells"},
      {note: "Plus vite, plus haut", p: "Bill Monroe joue de la mandoline à toute allure, avec un banjo et un violon qui se répondent. Son groupe s'appelle les Blue Grass Boys. Leur nom devient celui d'un genre, le bluegrass.", pic: "monroe"}
    ],
    keep: ["Hank Williams met sa vie en chansons, et meurt à 29 ans.", "Kitty Wells ouvre la porte aux femmes en répondant à une chanson injuste."]
  },
  nashville: {
    when: "1958-1968", place: "Nashville, Bakersfield", title: "Des violons et des barreaux",
    here: "Nashville, 1961. Dans un petit studio, une chanteuse avec des béquilles essaie une chanson difficile. Elle vient d'avoir un grave accident. La chanson s'appelle Crazy.",
    story: [
      {h: "Le son qui fait tinter les pièces"},
      {p: "Le rock a pris les jeunes. À Nashville, le guitariste et producteur Chet Atkins remplace les violons grinçants par des cordes douces et des chœurs. On lui demande ce qu'est le son de Nashville. Il met la main dans sa poche et fait tinter ses pièces.", pic: "atkins"},
      {who: "Patsy Cline", role: "La voix que tout le monde envie", pic: "patsy", p: "Elle voulait rester cow-girl et n'aimait pas Crazy, écrite par un inconnu nommé Willie Nelson. Elle en fait un monument. En mars 1963, elle meurt dans un accident d'avion, à 30 ans."},
      {h: "Ceux qui disent la vérité"},
      {p: "Loretta Lynn, fille d'un mineur du Kentucky, est mariée à 15 ans et a quatre enfants à 20. Elle chante les maris ivres, puis la pilule. Des radios refusent ses disques. Les femmes les achètent.", pic: "loretta"},
      {p: "Charley Pride a voulu être joueur de baseball. Ses premiers disques sortent sans sa photo, car il est noir et la maison de disques a peur. Au premier concert, un grand silence se fait. Il chante, et l'on applaudit. Il aura une trentaine de numéros un.", pic: "pride"},
      {p: "À Bakersfield, en Californie, les enfants des fermiers ruinés préfèrent les guitares qui claquent. Merle Haggard y a grandi dans un wagon transformé en maison. Il a passé près de trois ans en prison à San Quentin.", pic: "haggard"},
      {note: "L'homme en noir", p: "En janvier 1968, Johnny Cash enregistre un disque dans la prison de Folsom, devant les détenus. Il n'a jamais été condamné à une vraie peine, mais il leur parle comme à des amis. Le disque relance sa carrière. L'année suivante, il recommence à San Quentin.", pic: "cash"}
    ],
    keep: ["Nashville adoucit la country pour séduire tout le pays.", "Loretta Lynn, Charley Pride et Johnny Cash y font entrer des vies que l'on cachait."]
  },
  outlaws: {
    when: "1969-1985", place: "Austin, Nashville", title: "Hors-la-loi et robes à paillettes",
    here: "Austin, 1972. Dans un ancien dépôt militaire, des hippies à cheveux longs et des cow-boys boivent la même bière. Sur scène, un homme à nattes rousses joue d'une guitare trouée.",
    story: [
      {h: "Willie quitte la ville"},
      {p: "Willie Nelson a écrit des tubes pour les autres. À Nashville, on trouve sa voix bizarre. Il rentre au Texas, laisse pousser ses cheveux et joue à l'Armadillo, une salle d'Austin.", pic: "armadillo"},
      {p: "Son ami Waylon Jennings exige de choisir ses musiciens et ses chansons, comme les groupes de rock. En 1959, il avait laissé sa place dans l'avion où est mort Buddy Holly. Il ne s'en est jamais remis.", pic: "waylon"},
      {p: "En 1976, leur disque commun, Wanted! The Outlaws, est le premier album de country certifié à un million d'exemplaires. On les appelle les hors-la-loi.", pic: "deux"},
      {p: "Kris Kristofferson, diplômé d'Oxford et pilote d'hélicoptère, avait accepté de balayer un studio de Nashville pour approcher les chanteurs. Il écrit Me and Bobby McGee.", pic: "kris"},
      {h: "Dolly"},
      {who: "Dolly Parton", role: "Quatrième d'une famille de douze enfants", pic: "manteau", p: "Elle est née dans une cabane d'une pièce, dans le Tennessee. Sa mère lui a cousu un manteau avec des chutes de tissu, et l'école s'est moquée d'elle. Elle en a fait une chanson. Elle en a écrit environ trois mille."},
      {p: "En 1974, Elvis veut chanter I Will Always Love You. Son agent réclame la moitié des droits. Dolly pleure toute la nuit et refuse. Dix-huit ans plus tard, Whitney Houston en fait l'un des disques les plus vendus du monde.", pic: "love"},
      {note: "Un livre par mois", p: "Le père de Dolly ne savait pas lire. En 1995, elle crée une association qui envoie des livres gratuits aux petits enfants, un par mois. Des centaines de millions sont déjà partis."},
      {p: "Emmylou Harris vient du folk et amène à la country un public qui la méprisait.", pic: "emmylou"}
    ],
    keep: ["Willie Nelson et Waylon Jennings reprennent leur liberté, loin des règles de Nashville.", "Dolly Parton écrit ses chansons et garde ses droits, même face à Elvis."]
  },
  stades: {
    when: "1986-2005", place: "Oklahoma, Ontario, Texas", title: "Le chapeau remplit les stades",
    here: "New York, août 1997. À Central Park, au pays du jazz et du rap, des centaines de milliers de gens attendent un chanteur en chapeau de cow-boy.",
    story: [
      {h: "Garth et ses câbles"},
      {who: "Garth Brooks", role: "D'Oklahoma, fan de country et de rock", pic: "garth", p: "Il casse des guitares, court partout et s'envole au-dessus du public avec des câbles. En septembre 1991, son troisième album entre directement en tête de toutes les ventes américaines. Jamais un disque de country ne l'avait fait. Il a vendu plus d'albums aux États-Unis que presque tout le monde."},
      {p: "D'autres restent fidèles à la tradition. Le Texan George Strait, vrai propriétaire de ranch, a placé soixante chansons en tête des classements.", pic: "strait"},
      {h: "Des femmes aux commandes"},
      {p: "Shania Twain a grandi très pauvre dans le nord du Canada, et chantait dans des bars à 8 ans. En 1997, Come On Over mélange violons et grosses guitares. C'est l'album de chanteuse le plus vendu de l'histoire, avec plus de 40 millions d'exemplaires.", pic: "shania"},
      {p: "Reba McEntire a commencé en chantant l'hymne national dans un rodéo. Elle est aussi devenue actrice.", pic: "reba"},
      {p: "Alison Krauss, violoniste prodige, ramène le bluegrass sur les grandes scènes."},
      {h: "Une phrase à Londres"},
      {p: "En mars 2003, à Londres, dix jours avant la guerre en Irak, la chanteuse des Dixie Chicks dit qu'elle a honte que le président Bush soit du Texas. Aux États-Unis, des radios les bannissent, des gens écrasent leurs disques au tracteur. Elles ne s'excusent pas. En 2007, elles gagnent cinq Grammy Awards.", pic: "chicks"},
      {note: "Le dernier salut de l'homme en noir", p: "En 2002, Johnny Cash, malade, reprend Hurt, une chanson de rock industriel. Dans le clip, ses mains tremblent sur le piano. Il meurt l'année suivante, quatre mois après sa femme June.", pic: "cashsalle"}
    ],
    keep: ["Garth Brooks et Shania Twain font de la country une musique de stade.", "En 2003, les Dixie Chicks payent cher une phrase contre la guerre."]
  },
  aujourdhui: {
    when: "Depuis 2006", place: "Nashville, le monde", title: "À qui est ce chapeau ?",
    here: "Avril 2019. Un inconnu de 20 ans, noir, fan d'Internet, est en tête des ventes avec un cheval et un rythme de rap. Le classement country, lui, l'a retiré de sa liste.",
    story: [
      {h: "La route du vieux village"},
      {p: "En 2006, une adolescente de 16 ans installée près de Nashville sort un premier disque où elle écrit tout ou presque. Taylor Swift quittera la country en 2014, mais elle y a appris à raconter.", pic: "taylor"},
      {p: "En 2019, Lil Nas X publie Old Town Road, fabriquée avec un son acheté 30 dollars. Billboard la retire du classement country. Un chanteur de country, Billy Ray Cyrus, vient alors chanter avec lui. Elle reste dix-neuf semaines numéro un, un record à l'époque.", pic: "lilnasx"},
      {h: "Retour aux sources noires"},
      {who: "Rhiannon Giddens", role: "Banjo, violon et mémoire", pic: "giddens", p: "Elle joue sur des banjos anciens et raconte leur histoire africaine. En 2023, elle a reçu un prix Pulitzer pour un opéra. L'année suivante, on entend son banjo au début de Texas Hold 'Em, de Beyoncé."},
      {p: "L'album Cowboy Carter, en 2024, invite Dolly Parton, Willie Nelson et Linda Martell, première chanteuse noire à être passée à l'Opry, en 1969. Beyoncé reçoit le Grammy du meilleur album country. Aucun artiste noir ne l'avait eu."},
      {p: "Shaboozey, fils de Nigérians né en Virginie, reste dix-neuf semaines numéro un la même année.", pic: "shaboozey"},
      {h: "La campagne à la mode"},
      {p: "Chris Stapleton, barbu et discret, chante comme un soulman.", pic: "stapleton"},
      {p: "Lainey Wilson a vécu dans une caravane sur le parking d'un studio, en attendant sa chance.", pic: "lainey"},
      {p: "En 2023, Luke Combs reprend Fast Car, de Tracy Chapman, et la chanson de 1988 redevient un tube. Tracy Chapman est la première personne noire à recevoir le prix de la chanson de l'année des mains de l'industrie country.", pic: "combs"},
      {note: "La dernière frontière", p: "Les radios country passent encore peu de femmes, et très peu d'artistes noirs. La musique, elle, a cent ans d'avance : dès Bristol, elle était mélangée.", pic: "guyton"}
    ],
    keep: ["De Lil Nas X à Beyoncé, des artistes noirs rappellent que la country est aussi leur histoire.", "Le genre n'a jamais été aussi écouté, ni autant discuté."]
  }
};
