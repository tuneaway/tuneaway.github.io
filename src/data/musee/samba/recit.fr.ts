/* Samba, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Samba, Samba de roda, Tia Ciata, Pelo Telefone, Donga, Pixinguinha, Oito Batutas, Deixa Falar, Ismael Silva, Noel Rosa, Cartola, Mangueira, Portela, Carmen Miranda, Aquarela do Brasil, Dorival Caymmi, Zicartola, Nelson Cavaquinho, Clementina de Jesus, Elza Soares, Martinho da Vila, Clara Nunes, Dona Ivone Lara, Beth Carvalho, Fundo de Quintal, Zeca Pagodinho, Sambadrome, Joãosinho Trinta. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  ciata: {
    when: "1870-1922", place: "Bahia, Rio de Janeiro", title: "La cour de Tia Ciata",
    here: "Rio, une nuit de 1916. Au salon, on danse poliment pour rassurer les voisins. Au fond de la cour, là où la police n'entre pas, les mains frappent et les pieds nus répondent.",
    story: [
      {h: "La petite Afrique"},
      {p: "À Bahia, des esclaves venus d'Angola et du golfe du Bénin dansaient en cercle. L'un entre au milieu, danse, puis invite le suivant en le touchant du ventre. C'est la samba de roda. L'esclavage est aboli en 1888 seulement, le dernier du continent. Des milliers de Bahianais partent alors pour Rio.", pic: "roda"},
      {p: "Ils s'installent près du port, autour d'un rocher où l'on déchargeait le sel. On appelle bientôt ce quartier la petite Afrique.", pic: "pedra"},
      {who: "Tia Ciata", role: "Hilária Batista de Almeida, cuisinière et prêtresse", pic: "ciata", p: "Elle vend des gâteaux dans la rue, en robe blanche, et tient chez elle des cérémonies du candomblé, une religion venue d'Afrique. La tradition raconte qu'elle a guéri la jambe d'un président. Depuis, la police laisse ses fêtes tranquilles. Les meilleurs musiciens de la ville s'y retrouvent."},
      {h: "Au téléphone"},
      {p: "En novembre 1916, le guitariste Donga dépose Pelo Telefone à la Bibliothèque nationale. C'est la première samba à devenir un succès. Dispute immédiate : tout le monde l'avait composée ensemble, dans la cour de Ciata, et un seul homme a signé.", pic: "donga"},
      {p: "Le disque sort en 1917. La samba n'est plus seulement une fête, c'est une marchandise.", pic: "edison"},
      {p: "Pixinguinha, flûtiste de génie, part en 1922 jouer à Paris avec ses Oito Batutas. Au Brésil, des journalistes ont honte : des Noirs pour représenter le pays ? Paris, lui, les garde six mois.", pic: "batutas"},
      {note: "Ce que dit le mot", p: "Samba vient sans doute de langues bantoues d'Afrique centrale. Au XIXe siècle, le mot désigne n'importe quelle danse de Noirs, et les journaux l'emploient avec mépris."}
    ],
    keep: ["La samba naît chez des femmes de Bahia installées à Rio, comme Tia Ciata.", "Pelo Telefone, en 1917, en fait un succès de disque."]
  },
  estacio: {
    when: "1923-1937", place: "Rio, Estácio et les collines", title: "Une école sans professeur",
    here: "Rio, 1928. Un cordonnier tend une peau sur une grosse boîte de beurre vide. Il frappe. Un coup sourd, profond : tout le quartier se met à marcher en même temps.",
    story: [
      {h: "Marcher et danser"},
      {p: "Dans le quartier de l'Estácio, une bande de jeunes a un problème. L'ancienne samba tourne sur place. Eux veulent défiler dans la rue sans s'arrêter de danser. Alcebíades Barcelos, dit Bide, bricole un gros tambour, le surdo, qui donne le pas.", pic: "estacio"},
      {p: "Ismael Silva et ses amis fondent Deixa Falar le 12 août 1928. Leur nom veut dire : laisse-les parler. Comme il y a une école normale juste à côté, ils se disent professeurs, eux aussi. Voilà la première école de samba. On n'y donne pas de cours."},
      {p: "Sur la colline de Mangueira, un groupe choisit le vert et le rose. À Oswaldo Cruz, la future Portela prend le bleu et le blanc. Son chef exige que ses hommes viennent en cravate, pour qu'on les respecte.", pic: "pastorinhas"},
      {h: "Le premier concours"},
      {p: "En 1932, un petit journal sportif organise un concours entre les écoles, car il n'a rien à raconter hors saison de football. Mangueira gagne. Le carnaval de Rio vient de trouver sa forme.", pic: "mangueira"},
      {h: "La ville écrit aussi"},
      {who: "Noel Rosa", role: "Étudiant en médecine, buveur de bière", pic: "noel", p: "Un accouchement difficile lui a laissé la mâchoire abîmée. Blanc, de famille modeste, il monte sur les collines pour composer avec des musiciens noirs. Ses chansons parlent de garçons de café, de dettes et de menteurs. Il en écrit plus de deux cents, et meurt de la tuberculose à 26 ans."},
      {p: "Francisco Alves, le roi de la radio, achète des sambas à Ismael Silva. Il chante, et il signe avec lui.", pic: "alves"},
      {note: "La boîte de beurre", p: "Écoute une école qui défile : le surdo respire comme un cœur, et le tamborim, tout petit, pique par-dessus. Entre les deux, il y a des dizaines d'instruments, et personne n'a de partition.", pic: "tamborim"}
    ],
    keep: ["En 1928, Deixa Falar se dit école de samba, et le surdo donne le pas du défilé.", "Noel Rosa fait entrer la vie de la ville dans les paroles."]
  },
  radio: {
    when: "1938-1955", place: "Rio, Hollywood", title: "Des fruits sur la tête",
    here: "New York, 1939. Sur une scène de Broadway, une petite femme juchée sur d'immenses semelles roule des yeux et chante trop vite pour qu'on la comprenne. Le lendemain, tout Manhattan veut son turban.",
    story: [
      {h: "Une musique d'État"},
      {p: "Le président Getúlio Vargas est devenu dictateur en 1937. Il veut un pays uni, et la radio pour le lui dire. La samba lui convient, à condition qu'elle parle de travail et de belles plages. Les paroles sur les voyous et la paresse passent mal devant la censure.", pic: "casque"},
      {p: "Un soir de pluie, en 1939, Ary Barroso ne peut pas sortir. Il écrit Aquarela do Brasil, un hymne à son pays, immense, presque trop beau. Walt Disney la met dans un dessin animé en 1942. Le monde entier la fredonne sous le nom de Brazil.", pic: "barroso"},
      {h: "La bombe brésilienne"},
      {who: "Carmen Miranda", role: "Née au Portugal, élevée à Rio", pic: "carmen", p: "Apprentie chapelière, elle devient la voix la mieux payée du pays. Pour une chanson de Dorival Caymmi, elle s'habille en vendeuse de Bahia, avec un panier de fruits sur la tête. Hollywood l'engage et ne lui propose plus que ce costume."},
      {p: "Quand elle rentre au Brésil, en 1940, un public chic la reçoit froidement : trop américaine. Elle répond par une chanson moqueuse. Elle meurt en 1955, à 46 ans. Une foule énorme suit son cercueil à Rio.", pic: "revue"},
      {p: "Caymmi, lui, chante la mer de Bahia, les pêcheurs et les filles qui passent. Il compose lentement, une centaine de chansons en toute une vie.", pic: "caymmi"},
      {p: "Ataulfo Alves vient de la campagne, toujours élégant, avec un chœur de femmes, ses bergères.", pic: "pastoras"},
      {note: "La samba des autres villes", p: "À São Paulo, Adoniran Barbosa chante la ville des usines et des immigrés italiens, avec leurs fautes de langue. Son héros le plus célèbre ne peut pas rester chez sa fiancée : il va rater le dernier train.", pic: "adoniran"}
    ],
    keep: ["Dans les années 1930 et 1940, la radio et l'État font de la samba la musique du Brésil.", "Carmen Miranda la rend célèbre à Hollywood, au prix d'une caricature."]
  },
  zicartola: {
    when: "1956-1966", place: "Rio, Mangueira", title: "Le laveur de voitures",
    here: "Rio, une nuit de 1956. Un journaliste entre dans un café et reconnaît le laveur de voitures. C'est Cartola, le fondateur de Mangueira. On le croyait mort.",
    story: [
      {h: "Disparu"},
      {who: "Cartola", role: "Angenor de Oliveira, maçon et poète", pic: "cartola", p: "Apprenti sur les chantiers, il porte un chapeau melon pour se protéger du ciment. D'où son surnom : haut-de-forme. À 20 ans, il fonde Mangueira. Puis viennent la maladie et un deuil, et il disparaît. Le journaliste qui le retrouve lui cherche du travail et le fait rejouer."},
      {p: "Avec sa femme Zica, cuisinière réputée, il ouvre en 1963 un petit restaurant au centre de Rio : le Zicartola. On y mange des haricots noirs. Des étudiants blancs et des vieux sambistes se retrouvent à la même table.", pic: "colline"},
      {p: "On y découvre un employé de banque timide, Paulinho da Viola. Quand on lui remet son premier petit cachet de chanteur, il commence à croire qu'il peut changer de métier.", pic: "paulinho"},
      {h: "Des voix que l'on n'attendait plus"},
      {p: "Clementina de Jesus a été domestique pendant plus de vingt ans. En 1963, un producteur l'entend dans une taverne. Elle a plus de 60 ans. Sa voix rauque porte des chants d'esclaves que personne n'avait enregistrés.", pic: "clementina"},
      {p: "Nelson Cavaquinho joue avec deux doigts et chante la mort en souriant. Il a servi dans la police à cheval. Un soir, dit-on, il est resté si longtemps au bar que son cheval est rentré seul à la caserne.", pic: "nelson"},
      {p: "Zé Keti écrit des sambas pour le cinéma et le théâtre, avec les favelas en plein écran.", pic: "ze"},
      {note: "La reconnaissance tardive", p: "Le Zicartola ferme après moins de deux ans. Cartola n'enregistre son premier disque à lui qu'en 1974. Il a 65 ans. Deux ans après, il y chante que les roses ne parlent pas. Tout le Brésil connaît cette chanson."}
    ],
    keep: ["Cartola, retrouvé en 1956, ouvre un restaurant où deux Brésil se rencontrent.", "Clementina de Jesus commence sa carrière après 60 ans."]
  },
  voix: {
    when: "1967-1977", place: "Rio, São Paulo", title: "Cent mille disques pour une femme",
    here: "Rio, 1971. Une jeune femme en robe blanche, des colliers jusqu'à la taille, chante les dieux d'Afrique. Les maisons de disques répétaient qu'une femme ne se vend pas. Elles vont refaire leurs calculs.",
    story: [
      {h: "Sous une nouvelle dictature"},
      {p: "Depuis 1964, les militaires gouvernent. La bossa-nova et le rock ont pris les radios. La samba revient pourtant, plus forte, par les disques et par la rue.", pic: "cacique74"},
      {p: "Martinho da Vila est sergent dans l'armée. Il chante avec un sourire paresseux des choses toutes simples : une maison pleine de monde, un étudiant sans argent. Son premier disque, en 1969, bat des records.", pic: "martinho"},
      {who: "Clara Nunes", role: "Ancienne ouvrière du textile", pic: "clara", p: "Orpheline, elle a tissé du coton dès l'adolescence. Elle étudie les musiques d'Afrique et s'habille comme pour une cérémonie. Première Brésilienne à dépasser 100 000 disques, elle ouvre la porte aux autres. Elle meurt en 1983, à 40 ans, après une opération ordinaire."},
      {h: "Celle qui venait de la faim"},
      {p: "En 1953, une très jeune mère s'était présentée à un concours de radio, dans une robe trop grande tenue par des épingles. L'animateur, Ary Barroso, avait ri : de quelle planète viens-tu ? De la planète Faim, avait-elle répondu. Plus personne n'avait ri. Elza Soares mélange la samba et le jazz avec une voix éraillée.", pic: "elza"},
      {p: "Elle vit avec Garrincha, le footballeur adoré. Le pays la juge et l'insulte. Une nuit, on tire sur leur maison. Ils partent pour l'Italie.", pic: "garrincha"},
      {p: "Pendant ce temps, les anciens vieillissent ensemble, une bière à la main.", pic: "clenelson"},
      {note: "L'infirmière", p: "Dona Ivone Lara a soigné des malades mentaux pendant plus de trente ans. En 1965, elle est la première femme à signer la samba d'une grande école. Avant, elle faisait passer ses chansons pour celles d'un cousin.", pic: "ivone"}
    ],
    keep: ["Clara Nunes est la première Brésilienne à vendre plus de 100 000 disques.", "Elza Soares, venue de la planète Faim, impose sa voix malgré tout."]
  },
  pagode: {
    when: "1978-1999", place: "Rio, Ramos et Sapucaí", title: "Sous le tamarinier",
    here: "Rio, un mercredi de 1978. Dans la cour d'un club de quartier, des hommes ont fini leur match de football. Ils s'assoient sous un arbre et commencent à jouer. Une chanteuse célèbre vient d'arriver, et elle n'en croit pas ses oreilles.",
    story: [
      {h: "Trois instruments de plus"},
      {p: "Le Cacique de Ramos est un groupe de carnaval déguisé en Indiens. Dans son arrière-cour, chaque mercredi, on invente. Un banjo avec un manche de cavaquinho, pour couvrir les conversations. Un tantã, tambour couché sur les genoux. Un repique joué à main nue. On peut enfin faire danser cent personnes assis autour d'une table.", pic: "cacique"},
      {p: "Ces musiciens forment Fundo de Quintal, le fond du jardin. On appelle leurs fêtes des pagodes.", pic: "fundo"},
      {who: "Beth Carvalho", role: "La marraine", pic: "beth", p: "Fille de la classe moyenne, elle a appris la guitare avec la bossa-nova. En 1978, elle enregistre avec les gens du Cacique, sans rien adoucir. Puis elle invite un jeune inconnu maigre et moqueur, Zeca Pagodinho. En quelques années, tout le pays chante ses refrains de comptoir."},
      {h: "L'avenue en béton"},
      {p: "En 1984, l'architecte Oscar Niemeyer dessine le Sambodrome : une rue de 700 mètres bordée de gradins. Chaque école y fait défiler des milliers de personnes en un peu plus d'une heure. La télévision paie. Les loges coûtent cher.", pic: "avenue"},
      {p: "Joãosinho Trinta, ancien danseur, invente le luxe géant. À ceux qui le critiquent, il répond que le peuple aime le luxe, et que ce sont les intellectuels qui aiment la misère.", pic: "trinta"},
      {p: "Les petites écoles, elles, peinent à suivre.", pic: "imperio"},
      {note: "Le Christ interdit", p: "En 1989, Trinta fait défiler des mendiants en haillons. Au milieu, un Christ géant, mendiant lui aussi. L'Église obtient son interdiction. L'école le sort quand même, couvert de plastique noir, avec un écriteau : même interdit, veille sur nous."}
    ],
    keep: ["Au Cacique de Ramos, le pagode ramène la samba autour d'une table.", "Le Sambodrome, en 1984, fait du défilé un spectacle mondial."]
  },
  aujourdhui: {
    when: "Depuis 2000", place: "Rio, Tokyo", title: "L'histoire que l'on n'apprend pas",
    here: "Rio, février 2019. Au milieu du défilé, Mangueira déploie un drapeau brésilien vert et rose. À la place de la devise, trois mots : Indiens, Noirs, pauvres. Les gradins pleurent.",
    story: [
      {h: "Le trésor et la rue"},
      {p: "En 2005, l'UNESCO reconnaît la samba de roda de Bahia. À Rio, chaque lundi, on joue au pied de la Pedra do Sal, là où tout a commencé. L'entrée est gratuite, et on chante tous les couplets.", pic: "rodamains"},
      {p: "Le quartier de Lapa, à l'abandon, revit avec ses bars à samba. Des jeunes y redécouvrent les chansons de leurs grands-parents.", pic: "lapa"},
      {p: "Seu Jorge a dormi dans la rue avant d'être chanteur et acteur. En 2004, dans un film américain, il chante David Bowie en portugais, seul à la guitare, coiffé d'un bonnet rouge.", pic: "seu"},
      {h: "Une dernière planète"},
      {who: "Elza Soares, encore", role: "La femme du bout du monde", pic: "zeca", p: "En 2015, à 85 ans, elle enregistre avec de jeunes rockeurs de São Paulo un disque furieux sur les coups, le racisme et la survie. Elle chante assise, comme une reine. Elle meurt chez elle le 20 janvier 2022, trente-neuf ans jour pour jour après Garrincha."},
      {p: "Mart'nália, fille de Martinho da Vila, continue la famille en baskets et en riant.", pic: "martnalia"},
      {h: "Une école, vraiment"},
      {p: "Le défilé reste une course à l'argent. Mais c'est aussi le plus grand cours d'histoire du pays. En 2019, Mangueira raconte les esclaves révoltés et les Indiens oubliés, et cite Marielle Franco, une élue noire assassinée un an plus tôt. Elle gagne le concours.", pic: "portela"},
      {note: "De l'autre côté du monde", p: "Chaque année, à Tokyo, des écoles de samba japonaises défilent dans le quartier d'Asakusa. Elles ont leurs tambours, leurs plumes et leurs reines. Des centaines de milliers de gens viennent les voir.", pic: "asakusa"}
    ],
    keep: ["La samba de roda entre au patrimoine de l'UNESCO en 2005.", "En 2019, Mangueira gagne en racontant l'histoire des oubliés du Brésil."]
  }
};
