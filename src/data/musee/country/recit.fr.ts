/* Country, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Banjo, Fiddlin' John Carson, Bristol sessions, Carter Family, Jimmie Rodgers, DeFord Bailey, Grand Ole Opry, Gene Autry, Patsy Montana, Bob Wills, Hank Williams, Rufus Payne, Kitty Wells, Bill Monroe, Patsy Cline, Chet Atkins, Loretta Lynn, Charley Pride, Merle Haggard, Johnny Cash, Dolly Parton, Willie Nelson, Waylon Jennings, Wanted! The Outlaws, Kris Kristofferson, Garth Brooks, Shania Twain, The Chicks, Taylor Swift, Old Town Road, Cowboy Carter, Linda Martell, Shaboozey, Rhiannon Giddens. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  bristol: {
    when: "1922-1932", place: "Bristol, Tennessee", title: "Dix jours dans une chapellerie",
    here: "Bristol, juillet 1927. Des fermiers descendent des montagnes avec leurs violons. Au-dessus d'un ancien magasin de chapeaux, un homme de New York a installé des micros.", open: "epicerie",
    story: [
      {h: "Un violon d'Europe, un banjo d'Afrique"},
      {p: "Les Irlandais et les Écossais ont apporté leurs violons et leurs ballades. Les esclaves ont apporté le banjo, un instrument à peau venu d'Afrique de l'Ouest. Dans les montagnes des Appalaches, tout s'est mélangé pendant deux siècles, loin des villes. Le violon tient l'air, le banjo pousse le rythme. On joue pour les mariages, pour les récoltes, ou simplement le soir devant la porte.", pic: "banjo"},
      {p: "En 1923, à Atlanta, un marchand de meubles fait enregistrer un violoneux de 50 ans passés, Fiddlin' John Carson. Le producteur Ralph Peer trouve cela affreux. Les disques partent en quelques jours.", pic: "carson"},
      {p: "Les compagnies comprennent : les gens de la campagne veulent s'entendre eux-mêmes. On crée pour eux des catalogues à part, avec des dessins de cabanes et de barbes. Le mot country n'existe pas encore : on parle de musique des collines.", pic: "pub"},
      {h: "Les sessions de Bristol"},
      {p: "En 1927, Peer pose ses micros à Bristol, sur la frontière entre deux États. En une dizaine de jours, il enregistre dix-neuf groupes. Parmi eux, deux noms que personne ne connaît. Il paie les musiciens à la chanson, et promet une petite part sur chaque disque vendu. Pour des fermiers, c'est une somme."},
      {p: "La famille Carter arrive de sa vallée dans une voiture prêtée. A.P. a ramassé de vieilles chansons de maison en maison. Maybelle, sa belle-sœur, a 18 ans et attend un enfant. Elle joue la mélodie sur les cordes graves tout en battant le rythme. Des générations de guitaristes feront comme elle. Chez elle, la guitare ne se contente plus d'accompagner : elle raconte aussi. Sa façon de jouer porte son nom, le Carter scratch."},
      {who: "Jimmie Rodgers", role: "Le cheminot qui chante", pic: "rodgers", p: "Il a travaillé sur les trains, et la tuberculose l'en a chassé. Il chante des blues avec des cris de montagne, le yodel. En quelques mois, c'est la première vedette du genre. En mai 1933, il enregistre ses derniers disques avec un lit de camp dans le studio. Il meurt deux jours plus tard, à 35 ans. Dans le studio, on lui laisse le temps de s'allonger entre deux chansons."},
      {note: "Ce que l'on oubliait de dire", p: "A.P. Carter voyageait avec Lesley Riddle, un guitariste noir qui retenait les airs pendant que lui notait les paroles. Son nom ne figurait sur aucun disque. Le banjo venu d'Afrique, les airs retenus par Lesley Riddle, le blues de Jimmie Rodgers : dès le début, cette musique que l'on vend comme blanche doit beaucoup à des musiciens noirs.", pic: "tennessee"},
      {note: "Un cercle qui ne se brise pas", p: "Parmi les chansons des Carter, il y en a une que tous les chanteurs de country connaissent encore : Will the Circle Be Unbroken. Elle parle de l'enterrement d'une mère, et demande si la famille se retrouvera un jour. On la chante souvent tous ensemble, à la fin d'une soirée."}
    ],
    keep: ["La country naît du mélange de violons d'Europe et de banjos venus d'Afrique.", "En 1927, à Bristol, on enregistre la famille Carter et Jimmie Rodgers."],
    next: "Des disques, c'est bien, mais ils coûtent cher et la crise arrive. Une petite boîte en bois, elle, ne se paie qu'une fois. Posée sur la table de la cuisine, elle va réunir tout le Sud à la même heure."
  },
  cowboys: {
    when: "1933-1946", place: "Nashville, Hollywood, Texas", title: "Le samedi soir, près du poste",
    here: "Un samedi soir de 1935, dans une ferme du Tennessee. La batterie de la voiture est branchée sur la radio. Toute la famille s'est lavée pour l'occasion.", open: "opry",
    story: [
      {h: "La grande émission de Nashville"},
      {p: "Depuis 1925, une radio de Nashville diffuse chaque samedi un bal de campagne. Un soir, l'émission passe juste après de l'opéra. Le présentateur plaisante : voici maintenant le Grand Ole Opry. Le nom est resté, l'émission aussi. Elle dure depuis cent ans. On vient en famille, avec un pique-nique. Les musiciens jouent en chemise à carreaux, devant un public debout, et la voix du présentateur porte à des centaines de kilomètres."},
      {note: "Le magicien de l'harmonica", p: "L'une des premières vedettes de l'Opry est noire. DeFord Bailey imite les trains à l'harmonica comme personne. En tournée, bien des hôtels le refusent. En 1941, la radio le renvoie. Il ouvre un salon de cireur de chaussures. Il entrera au panthéon de la country en 2005, vingt-trois ans après sa mort."},
      {h: "Des poussières et des étoiles"},
      {p: "Dans les années 1930, des tempêtes de poussière ruinent les fermiers des plaines. Des centaines de milliers de gens partent vers la Californie avec leurs chansons. On ne voit plus ses mains à midi. Les vaches étouffent, les champs s'envolent, et l'on part avec un matelas sur le toit de la voiture.", pic: "poussiere"},
      {p: "Woody Guthrie, d'Oklahoma, chante leur misère. Sur sa guitare, il a écrit : cette machine tue les fascistes. Il marche, prend des trains de marchandises et écrit dans des carnets. En 1940, il écrit This Land Is Your Land, cette terre est ta terre, que tous les écoliers américains apprennent aujourd'hui.", pic: "guthrie"},
      {who: "Gene Autry", role: "Le cow-boy chantant", pic: "autry", p: "Hollywood préfère les cow-boys propres. Gene Autry galope, chante et ne perd jamais son chapeau. Les enfants l'adorent. Grâce à lui, les musiciens du Sud, qu'on traitait de péquenauds, se mettent aux bottes et aux chemises brodées. Le vrai travail de vacher est sale et mal payé. Personne ne le montre à l'écran, et personne ne s'en plaint."},
      {p: "En 1935, Patsy Montana chante qu'elle veut être la bien-aimée d'un cow-boy, et surtout monter à cheval avec lui. On dit que c'est le premier disque de country d'une femme à dépasser le million. Avant elle, les hommes chantaient et les femmes accompagnaient. Elle, elle tient les rênes.", pic: "montana"},
      {p: "Au Texas, Bob Wills fait danser des milliers de gens. Il ajoute à ses violons des cuivres et une batterie, prises au jazz. On appelle cela le western swing. Pendant des années, l'Opry se méfie : une batterie, ce n'est pas de la vraie country. Le public, lui, danse sans se poser la question.", pic: "wills"},
      {note: "Le violoneux qui pleure", p: "En 1938, Roy Acuff arrive à l'Opry avec son violon et une chanson de train, Wabash Cannonball. Il chante avec une telle émotion qu'il en pleure parfois. Il devient la première grande vedette chantante de l'émission, et y restera plus de cinquante ans."}
    ],
    keep: ["La radio du samedi soir, le Grand Ole Opry, réunit tout le Sud.", "Le cinéma donne à cette musique ses chapeaux et ses bottes."],
    next: "La guerre finit, et les soldats rentrent avec des souvenirs qu'on ne met pas dans les films de cow-boys. Dans des bars mal éclairés, on veut des chansons qui disent la vérité. Un grand maigre d'Alabama en a plein les poches."
  },
  honkytonk: {
    when: "1947-1957", place: "Nashville, Alabama", title: "L'homme à la voix cassée",
    here: "Nashville, 11 juin 1949. Un grand maigre de 25 ans chante pour la première fois à l'Opry. La salle hurle. On lui fait reprendre sa chanson six fois.", open: "tubb",
    story: [
      {note: "Une chanson, trois minutes, une vie", p: "Le succès du soir s'appelle Lovesick Blues. Hank y casse sa voix exprès, d'un petit coup de gorge, au milieu d'un mot. On dirait qu'il va se mettre à pleurer, et que quelque chose le retient. Beaucoup de chanteurs de country essaieront de retrouver ce hoquet."},
      {h: "Hank"},
      {who: "Hank Williams", role: "Né dans une cabane d'Alabama", pic: "hank", p: "Enfant malade du dos, il apprend la guitare avec Rufus Payne, un musicien de rue noir surnommé Tee-Tot. Il le paye avec des repas. Ses chansons tiennent en trois accords et disent tout : la solitude, le désir, la honte. Il boit pour ne plus avoir mal. Il ne sait presque pas lire la musique. Il griffonne ses couplets sur des bouts de papier, dans des voitures et des loges."},
      {p: "Son mariage avec Audrey est une guerre, et il en tire ses plus belles chansons. L'Opry le renvoie en 1952. La nuit du nouvel an 1953, il meurt à l'arrière de sa Cadillac, en route pour un concert. Il a 29 ans. Your Cheatin' Heart, enregistrée quelques mois plus tôt, sort après sa mort et monte à la première place. Des dizaines de milliers de personnes viennent à son enterrement.", pic: "audrey"},
      {h: "Des bars, des néons, une réponse"},
      {p: "On appelle honky-tonk les bars bruyants du Texas. Pour couvrir les cris, Ernest Tubb a ajouté une guitare électrique. En 1947, il amène ses musiciens jusqu'à Carnegie Hall, à New York. Le parquet colle, les verres volent, et les chansons parlent de ce que l'on fait quand on n'est pas rentré chez soi."},
      {p: "Une autre voix arrive : la pedal steel. On l'aplatit devant soi, on glisse une barre sur les cordes, on appuie sur des pédales. Elle pleure à la place du chanteur. Une note peut y monter doucement jusqu'à la suivante, comme une larme qui glisse.", pic: "steel"},
      {p: "En 1952, une chanson accuse les femmes des bars de briser les ménages. Kitty Wells répond : et les hommes mariés qui se font passer pour célibataires ? Des radios l'interdisent. Elle devient la première femme numéro un du classement country. À 32 ans, mère de famille, elle pensait arrêter la musique. Elle avait accepté pour toucher le prix de la séance.", pic: "wells"},
      {note: "Plus vite, plus haut", p: "Bill Monroe joue de la mandoline à toute allure, avec un banjo et un violon qui se répondent. Son groupe s'appelle les Blue Grass Boys. Leur nom devient celui d'un genre, le bluegrass. Le banjoïste Earl Scruggs y joue avec trois doigts, si vite que l'on croit entendre deux instruments.", pic: "monroe"},
      {h: "Un train dans la voix"},
      {p: "À Memphis, en 1956, un ancien vendeur en porte-à-porte chante I Walk the Line, d'une voix très grave. Il n'a pas de batteur : il glisse un papier sous les cordes de sa guitare pour imiter un bruit de caisse claire. On croirait un train. Il s'appelle Johnny Cash, et s'habille en noir."}
    ],
    keep: ["Hank Williams met sa vie en chansons, et meurt à 29 ans.", "Kitty Wells ouvre la porte aux femmes en répondant à une chanson injuste."],
    next: "Memphis, justement, a inventé le rock, et les jeunes s'y précipitent. Les disques de country ne se vendent plus. À Nashville, un guitariste discret se dit qu'il faut changer les violons, ou fermer la boutique."
  },
  nashville: {
    when: "1958-1968", place: "Nashville, Bakersfield", title: "Des violons et des barreaux",
    here: "Nashville, 1961. Dans un petit studio, une chanteuse avec des béquilles essaie une chanson difficile. Elle vient d'avoir un grave accident. La chanson s'appelle Crazy.", open: "cash",
    story: [
      {h: "Le son qui fait tinter les pièces"},
      {p: "Le rock a pris les jeunes. À Nashville, le guitariste et producteur Chet Atkins remplace les violons grinçants par des cordes douces et des chœurs. On lui demande ce qu'est le son de Nashville. Il met la main dans sa poche et fait tinter ses pièces. Les pièces reviennent, en effet. Certains regrettent la poussière et les fausses notes. D'autres découvrent qu'on peut aimer cette musique sans avoir jamais vu une vache.", pic: "atkins"},
      {who: "Patsy Cline", role: "La voix que tout le monde envie", pic: "patsy", p: "Elle voulait rester cow-girl et n'aimait pas Crazy, écrite par un inconnu nommé Willie Nelson. Elle en fait un monument. En mars 1963, elle meurt dans un accident d'avion, à 30 ans. Ses côtes lui font encore mal, et elle n'arrive pas à tenir les longues notes. Elle revient quelques semaines plus tard et réussit la voix en une prise."},
      {h: "Ceux qui disent la vérité"},
      {p: "Loretta Lynn, fille d'un mineur du Kentucky, est mariée à 15 ans et a quatre enfants à 20. Elle chante les maris ivres, puis la pilule. Des radios refusent ses disques. Les femmes les achètent. Son mari lui a offert une guitare à dix-sept dollars. Elle n'invente rien : elle raconte sa cuisine, ses grossesses, sa colère. En 1966, Don't Come Home A-Drinkin' prévient les maris que ce n'est pas la peine de rentrer ivres. Personne n'avait chanté cela du côté de la femme.", pic: "loretta"},
      {p: "Charley Pride a voulu être joueur de baseball. Ses premiers disques sortent sans sa photo, car il est noir et la maison de disques a peur. Au premier concert, un grand silence se fait. Il chante, et l'on applaudit. Il aura une trentaine de numéros un. Il en plaisante sur scène, pour détendre la salle : il sait bien qu'il a un bronzage permanent. Le public rit, et la gêne s'en va.", pic: "pride"},
      {p: "À Bakersfield, en Californie, les enfants des fermiers ruinés préfèrent les guitares qui claquent. Merle Haggard y a grandi dans un wagon transformé en maison. Il a passé près de trois ans en prison à San Quentin. Le jour où Johnny Cash y est venu chanter, il était dans la salle, parmi les détenus. Il a décidé d'en faire autant.", pic: "haggard"},
      {note: "L'homme en noir", p: "En janvier 1968, Johnny Cash enregistre un disque dans la prison de Folsom, devant les détenus. Il n'a jamais été condamné à une vraie peine, mais il leur parle comme à des amis. Le disque relance sa carrière. L'année suivante, il recommence à San Quentin. À San Quentin, il chante deux fois de suite une chanson écrite contre cette prison. Les détenus sont debout sur les tables, et les gardiens reculent."}
    ],
    keep: ["Nashville adoucit la country pour séduire tout le pays.", "Loretta Lynn, Charley Pride et Johnny Cash y font entrer des vies que l'on cachait."],
    next: "Une musique bien coiffée se vend bien, mais elle finit par étouffer ceux qui la jouent. À Austin, au Texas, on se moque des violons et du costume. Et un auteur que Nashville trouve bizarre vient d'arriver avec sa guitare trouée."
  },
  outlaws: {
    when: "1969-1985", place: "Austin, Nashville", title: "Hors-la-loi et robes à paillettes",
    here: "Austin, 1972. Dans un ancien dépôt militaire, des hippies à cheveux longs et des cow-boys boivent la même bière. Sur scène, un homme à nattes rousses joue d'une guitare trouée.", open: "deux",
    story: [
      {h: "Willie quitte la ville"},
      {p: "Willie Nelson a écrit des tubes pour les autres. À Nashville, on trouve sa voix bizarre. Il rentre au Texas, laisse pousser ses cheveux et joue à l'Armadillo, une salle d'Austin. Sa guitare s'appelle Trigger, du nom d'un cheval de cinéma. À force de la gratter, il a creusé un trou dans le bois. Il ne l'a jamais remplacée.", pic: "armadillo"},
      {p: "Son ami Waylon Jennings exige de choisir ses musiciens et ses chansons, comme les groupes de rock. En 1959, il avait laissé sa place dans l'avion où est mort Buddy Holly. Il ne s'en est jamais remis. Dans Are You Sure Hank Done It This Way, en 1975, il demande si le vieux Hank aurait vraiment fait comme ça, avec des costumes brillants et des bus neufs.", pic: "waylon"},
      {p: "En 1976, leur disque commun, Wanted! The Outlaws, est le premier album de country certifié à un million d'exemplaires. On les appelle les hors-la-loi."},
      {p: "Kris Kristofferson, diplômé d'Oxford et pilote d'hélicoptère, avait accepté de balayer un studio de Nashville pour approcher les chanteurs. Il écrit Me and Bobby McGee. Janis Joplin l'enregistre quelques jours avant sa mort, en 1970. Elle devient numéro un sans elle. Lui l'apprend en écoutant la bande, et doit sortir de la pièce.", pic: "kris"},
      {h: "Dolly"},
      {who: "Dolly Parton", role: "Quatrième d'une famille de douze enfants", pic: "manteau", p: "Elle est née dans une cabane d'une pièce, dans le Tennessee. Sa mère lui a cousu un manteau avec des chutes de tissu, et l'école s'est moquée d'elle. Elle en a fait une chanson. Elle en a écrit environ trois mille. Ce manteau, le voici derrière une vitre, sur l'image. Elle porte aussi des perruques énormes et des talons immenses, et fait la première blague sur elle-même, avant les autres."},
      {p: "En 1974, Elvis veut chanter I Will Always Love You. Son agent réclame la moitié des droits. Dolly pleure toute la nuit et refuse. Dix-huit ans plus tard, Whitney Houston en fait l'un des disques les plus vendus du monde. Elle dira qu'avec cet argent, elle a pu acheter un centre commercial dans un quartier noir de Nashville.", pic: "love"},
      {note: "Un livre par mois", p: "Le père de Dolly ne savait pas lire. En 1995, elle crée une association qui envoie des livres gratuits aux petits enfants, un par mois. Des centaines de millions sont déjà partis."},
      {p: "Emmylou Harris vient du folk et amène à la country un public qui la méprisait. Elle a appris le métier avec Gram Parsons, un garçon qui rêvait de réunir les hippies et les cow-boys, et qui est mort à 26 ans. Dans ses concerts, on voit maintenant des bottes et des fleurs dans les cheveux au même rang.", pic: "emmylou"}
    ],
    keep: ["Willie Nelson et Waylon Jennings reprennent leur liberté, loin des règles de Nashville.", "Dolly Parton écrit ses chansons et garde ses droits, même face à Elvis."],
    next: "Les hors-la-loi vieillissent, et la télévision découvre les chapeaux. Dans l'Oklahoma, un étudiant qui aime autant George Strait que le groupe de hard rock Kiss se demande pourquoi on ne pourrait pas avoir les deux."
  },
  stades: {
    when: "1986-2005", place: "Oklahoma, Ontario, Texas", title: "Le chapeau remplit les stades",
    here: "New York, août 1997. À Central Park, au pays du jazz et du rap, des centaines de milliers de gens attendent un chanteur en chapeau de cow-boy.", open: "reba",
    story: [
      {h: "Garth et ses câbles"},
      {who: "Garth Brooks", role: "D'Oklahoma, fan de country et de rock", pic: "garth", p: "Il casse des guitares, court partout et s'envole au-dessus du public avec des câbles. En septembre 1991, son troisième album entre directement en tête de toutes les ventes américaines. Jamais un disque de country ne l'avait fait. Il a vendu plus d'albums aux États-Unis que presque tout le monde. Friends in Low Places raconte un homme mal habillé qui débarque au mariage de son ancienne amie. Tout le stade chante à sa place."},
      {p: "D'autres restent fidèles à la tradition. Le Texan George Strait, vrai propriétaire de ranch, a placé soixante chansons en tête des classements. Un chapeau, une guitare, presque aucun geste : il chante, puis salue. À la même époque, Randy Travis rend lui aussi à la country sa voix grave et ses chansons simples.", pic: "strait"},
      {h: "Des femmes aux commandes"},
      {p: "Shania Twain a grandi très pauvre dans le nord du Canada, et chantait dans des bars à 8 ans. En 1997, Come On Over mélange violons et grosses guitares. C'est l'album de chanteuse le plus vendu de l'histoire, avec plus de 40 millions d'exemplaires. Man! I Feel Like a Woman! se chante encore dans tous les karaokés du monde.", pic: "shania"},
      {p: "Reba McEntire a commencé en chantant l'hymne national dans un rodéo. Elle est aussi devenue actrice. On la voit ici avec Kelly Clarkson, une jeune chanteuse de pop. Les frontières entre les deux mondes s'effacent peu à peu. À la campagne comme en ville, on achète les mêmes disques."},
      {p: "Alison Krauss, violoniste prodige, ramène le bluegrass sur les grandes scènes. Elle a eu son premier contrat à 14 ans. Elle a depuis reçu vingt-sept Grammy Awards, tous partagés avec la même douceur."},
      {h: "Une phrase à Londres"},
      {p: "En mars 2003, à Londres, dix jours avant la guerre en Irak, la chanteuse des Dixie Chicks dit qu'elle a honte que le président Bush soit du Texas. Aux États-Unis, des radios les bannissent, des gens écrasent leurs disques au tracteur. Elles ne s'excusent pas. En 2007, elles gagnent cinq Grammy Awards. Avant cela, Wide Open Spaces, une chanson sur une fille qui quitte la maison, en avait fait le groupe féminin le plus vendu du pays. Leur réponse, Not Ready to Make Nice, dit en substance : je ne suis pas prête à faire la paix.", pic: "chicks"},
      {note: "Le dernier salut de l'homme en noir", p: "En 2002, Johnny Cash, malade, reprend Hurt, une chanson de rock industriel. Dans le clip, ses mains tremblent sur le piano. Il meurt l'année suivante, quatre mois après sa femme June. Sur la photo de 1969, il chantait encore pour les détenus de San Quentin. Trente-trois ans séparent les deux images, et la voix dit toujours la même chose.", pic: "cashsalle"}
    ],
    keep: ["Garth Brooks et Shania Twain font de la country une musique de stade.", "En 2003, les Dixie Chicks payent cher une phrase contre la guerre."],
    next: "Les grandes vedettes ont des camions, des écrans et des feux d'artifice. Pourtant, la prochaine révolution se prépare dans une chambre d'adolescente, puis sur le téléphone d'un garçon d'Atlanta que personne n'attendait."
  },
  aujourdhui: {
    when: "Depuis 2006", place: "Nashville, le monde", title: "À qui est ce chapeau ?",
    here: "Avril 2019. Un inconnu de 20 ans, noir, fan d'Internet, est en tête des ventes avec un cheval et un rythme de rap. Le classement country, lui, l'a retiré de sa liste.", open: "guyton",
    story: [
      {h: "La route du vieux village"},
      {p: "En 2006, une adolescente de 16 ans installée près de Nashville sort un premier disque où elle écrit tout ou presque. Taylor Swift quittera la country en 2014, mais elle y a appris à raconter. Une chanson, chez elle, a un début, des personnages et une dernière phrase qui change tout. C'est exactement ce que Nashville enseigne. Ses parents avaient quitté la Pennsylvanie pour qu'elle puisse tenter sa chance ici.", pic: "taylor"},
      {p: "En 2019, Lil Nas X publie Old Town Road, fabriquée avec un son acheté 30 dollars. Billboard la retire du classement country. Un chanteur de country, Billy Ray Cyrus, vient alors chanter avec lui. Elle reste dix-neuf semaines numéro un, un record à l'époque.", pic: "lilnasx"},
      {h: "Retour aux sources noires"},
      {who: "Rhiannon Giddens", role: "Banjo, violon et mémoire", pic: "giddens", p: "Elle joue sur des banjos anciens et raconte leur histoire africaine. En 2023, elle a reçu un prix Pulitzer pour un opéra. L'année suivante, on entend son banjo au début de Texas Hold 'Em, de Beyoncé. On oublie souvent que bien des orchestres de violons et de banjos du Sud étaient noirs, avant que les disques ne rangent chacun dans sa case."},
      {p: "L'album Cowboy Carter, en 2024, invite Dolly Parton, Willie Nelson et Linda Martell, première chanteuse noire à être passée à l'Opry, en 1969. Beyoncé reçoit le Grammy du meilleur album country. Aucun artiste noir ne l'avait eu. Certains crient que ce n'est pas de la country. Elle avait répondu d'avance : ce n'est pas un album de country, c'est un album de Beyoncé."},
      {p: "Shaboozey, fils de Nigérians né en Virginie, reste dix-neuf semaines numéro un la même année.", pic: "shaboozey"},
      {h: "La campagne à la mode"},
      {p: "Chris Stapleton, barbu et discret, chante comme un soulman. En 2015, il chante avec Justin Timberlake lors d'une remise de prix. Le lendemain, son album, sorti depuis des mois, monte à la première place. Pendant quinze ans, il avait écrit des tubes pour les autres sans que personne connaisse son visage.", pic: "stapleton"},
      {p: "Lainey Wilson a vécu dans une caravane sur le parking d'un studio, en attendant sa chance.", pic: "lainey"},
      {p: "En 2023, Luke Combs reprend Fast Car, de Tracy Chapman, et la chanson de 1988 redevient un tube. Tracy Chapman est la première personne noire à recevoir le prix de la chanson de l'année des mains de l'industrie country.", pic: "combs"},
      {note: "La dernière frontière", p: "Les radios country passent encore peu de femmes, et très peu d'artistes noirs. La musique, elle, a cent ans d'avance : dès Bristol, elle était mélangée."},
      {p: "Mickey Guyton, que l'on voit sur la grande photo, a attendu dix ans avant de sortir son premier album. En 2021, sa chanson Black Like Me l'a menée jusqu'aux Grammy Awards."}
    ],
    keep: ["De Lil Nas X à Beyoncé, des artistes noirs rappellent que la country est aussi leur histoire.", "Le genre n'a jamais été aussi écouté, ni autant discuté."]
  }
};
