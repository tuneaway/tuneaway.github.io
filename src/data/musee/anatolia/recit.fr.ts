/* Anatolian Rock, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Aşık Veysel, Anatolian rock, Altın Mikrofon, Moğollar, Barış Manço, Cem Karaca, Erkin Koray, Selda Bağcan, Edip Akbayram, Neşet Ertaş, Coup d'État de 1980 en Turquie, Altın Gün, Gaye Su Akyol, BaBa ZuLa. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  ashik: {
    when: "1923-1960", place: "Sivas, Ankara, Istanbul", title: "Le poète aveugle",
    here: "Un village près de Sivas, 1933. Un homme aveugle accroche son luth à son dos. La République fête ses dix ans et il a écrit un poème. Il veut le lire à Ankara. Il n'a pas d'argent pour le train. Il part à pied, avec un ami. Il mettra trois mois.", open: "galata",
    story: [
      {h: "Les âşık"},
      {who: "Aşık Veysel", role: "Je suis sur une route longue et étroite", pic: "veysel", p: "La variole lui a pris un œil à 7 ans, un accident le second. Son père lui a offert un saz pour qu'il s'occupe. Un âşık, un amoureux, est un poète qui va de village en village et chante l'amour, la mort et l'injustice. Veysel devient le plus aimé de tous. À Ankara, un journal publie enfin son poème. Il repart à pied. Un jour, il mettra sa vie dans une seule chanson : deux portes, et la route entre elles, sur laquelle il marche nuit et jour. Des enfants l'apprennent toujours à l'école."},
      {p: "Avant lui, il y a eu des siècles de poètes comme Karacaoğlan. On chante encore leurs vers, signés dans le dernier couplet. Le poète s'appelle par son propre nom dans les derniers vers, comme un peintre signe en bas du tableau. Cela évite les voleurs.", pic: "karacaoglan"},
      {p: "Le saz, ou bağlama, est un luth au long manche, avec des notes cachées entre les notes du piano. Retiens ce détail : c'est lui qui fera tout le charme. Des ligatures mobiles entourent le manche. On les déplace d'un rien, et la tristesse change de couleur.", pic: "saz"},
      {p: "D'autres instruments viennent plus tard. Celui-ci, le cümbüş, tient du banjo et du luth, avec une caisse en métal. Un fabricant d'Istanbul, Zeynel Abidin, l'invente vers 1930, solide et bon marché, pour que tout le monde puisse en avoir un. Son nom veut dire fête.", pic: "cumbus"},
      {h: "Un pays qui change d'alphabet"},
      {p: "En 1923, Mustafa Kemal fonde la République sur les ruines d'un empire. Nouveau calendrier, nouvelles lettres, nouveaux chapeaux. En 1934, la radio cesse même pendant près de deux ans de passer la musique orientale, jugée trop vieille. Les gens tournent le bouton et écoutent Le Caire. Un maître d'école doit apprendre à lire à ses propres parents."},
      {p: "En même temps, l'État envoie des savants avec des enregistreurs récolter les chansons des villages. En 1936, le compositeur hongrois Béla Bartók vient même les aider. Dans les années qui suivent, la radio d'Ankara fait jouer ces chansons par un grand chœur, bien en rang. Elles sont sauvées, et un peu amidonnées."},
      {p: "À Istanbul, entre deux continents, les cabarets jouent des tangos, et les premiers disques de rock arrivent avec les marins américains. Le pays tout entier cherche encore sa voix."},
      {note: "Türkü", p: "C'est le nom des chansons populaires de Turquie, souvent anonymes. Il y en a des milliers. Beaucoup de grands titres de rock anatolien sont des türkü branchés sur le courant. On les chante en faisant la moisson, en berçant un enfant ou en suivant un cercueil."}
    ],
    keep: ["La Turquie moderne garde dans ses villages un trésor de chansons et un luth pas comme les autres.", "À Istanbul, un journal cherche une idée pour vendre plus d'exemplaires."],
    next: "En mai 1960, l'armée renverse le gouvernement pour la première fois, et ce ne sera pas la dernière. À Istanbul, des lycéens de bonne famille s'en aperçoivent à peine. Ils cherchent les accords d'une chanson d'Elvis. Leur grand-mère, dans la cuisine, chante autre chose."
  },
  concours: {
    when: "1961-1967", place: "Istanbul", title: "Le micro d'or",
    here: "Istanbul, 1965. Dans le journal Hürriyet, une annonce : écrivez une chanson en turc, jouée avec des instruments modernes. Le gagnant aura un disque, une tournée, et un micro d'or. Des centaines de cassettes de lycéens arrivent, ou plutôt des bandes.", open: "hurriyet",
    story: [
      {h: "Chanter dans quelle langue ?"},
      {p: "Au début des années 1960, les groupes d'Istanbul jouent du twist en anglais et les chanteurs traduisent des chansons françaises. En 1964, Tülay German chante un air ancien arrangé en jazz, Burçak Tarlası, l'histoire d'une mariée épuisée par les champs. Le disque fait un triomphe. Tout le monde comprend en même temps : il y a de l'or au village. Elle partira vivre en France avec cette voix-là, et n'en changera pas pour plaire.", pic: "pont"},
      {p: "À Istanbul, on ne mélange pourtant pas les torchons et les serviettes. D'un côté, la musique des villages, que l'on trouve pauvre et sale. De l'autre, celle des hôtels du Bosphore, propre et importée. Un journal va obliger les deux à partager le même autobus."},
      {h: "Altın Mikrofon"},
      {p: "Le journal imprime un disque des finalistes et envoie tout le monde en bus à travers le pays. Des groupes de lycée, avec des guitares bricolées, jouent devant des paysans qui n'en ont jamais vu. On joue dans des cinémas, des stades, sur une remorque. Au premier rang, un vieux monsieur se bouche les oreilles, puis reconnaît l'air et tape du pied."},
      {who: "Cem Karaca", role: "La voix de théâtre", pic: "cem", p: "Son père est acteur, sa mère chanteuse d'opérette arménienne. Il imite Elvis en anglais. Au service militaire, dans l'est du pays, il découvre les poètes âşık et ne sera plus jamais le même. En 1967, avec les Apaşlar, il chante Emrah, un poème ancien, avec une voix de tragédien et une guitare qui gronde. Deuxième du concours, premier dans les cœurs. Son père trouvait le rock indigne de lui. Il finit par venir écouter, au fond de la salle."},
      {h: "L'homme aux cheveux longs"},
      {p: "Erkin Koray joue du rock depuis le lycée allemand d'Istanbul. Il laisse pousser ses cheveux dans un pays où cela suffit à se faire insulter, et parfois frapper. Il pose ensuite un micro sur un bağlama et le branche dans son ampli. Le luth de village se met à miauler comme une fusée. On l'entend dès lors partout, ce saz électrique, du mariage de village au disque de psychédélisme. Il a gardé l'accent de la maison, et il a pris une voix de moteur."},
      {p: "Dans la rue, un vendeur d'eau porte encore son métier sur le dos. Le satellite et le chameau dans la même journée. Sa boutique tient tout entière entre ses deux épaules.", pic: "porteur"},
      {note: "Pourquoi un journal ?", p: "Il n'y a pas encore de télévision. Un quotidien, un concours, un vote des lecteurs et une tournée : Hürriyet invente la télé-réalité musicale trente-cinq ans trop tôt. Il ne lui manque que la publicité pour du dentifrice."}
    ],
    keep: ["Un concours de journal pousse la jeunesse à chanter en turc avec des guitares électriques.", "Un groupe prend le train pour l'est, avec une idée fixe et beaucoup de matériel."],
    next: "Le concours a prouvé que l'on pouvait brancher un village. Mais les gens de la ville n'y sont allés qu'en visite, avec un horaire de retour. Cinq musiciens trouvent cela insuffisant. Ils chargent un minibus, achètent des peaux de mouton, et partent sans date."
  },
  anadolupop: {
    when: "1968-1973", place: "Istanbul, Anatolie, Paris", title: "Des Mongols en minibus",
    here: "Une route d'Anatolie, 1969. Un minibus en panne, cinq chevelus en peaux de mouton, des amplis sur le toit. Un vieux berger s'approche et leur demande s'ils sont malades. Ils lui demandent de leur montrer comment il tient son luth.", open: "koray",
    story: [
      {p: "Le berger joue. Ils écoutent en silence, puis l'un d'eux sort un cahier. Le soir, dans la salle des fêtes, on jouera cet air avec une batterie. Le vieux trouvera cela trop fort, mais juste."},
      {h: "Moğollar"},
      {who: "Moğollar", role: "Les Mongols", pic: "berkay", p: "Ils parcourent le pays, écoutent, enregistrent, et reviennent avec un nom pour leur musique : Anadolu pop. Cahit Berkay joue de tout ce qui a des cordes. Partis à Paris, ils sortent un album de danses et rythmes de Turquie, électrique et instrumental, et reçoivent en 1971 le prix de l'académie Charles Cros, comme Pink Floyd et Hendrix avant eux. Le nom des Mongols amuse les journaux et fait peur aux directeurs de salle."},
      {h: "Le grand Barış"},
      {p: "Barış Manço a étudié le dessin à Liège. Il revient avec des bagues à chaque doigt, une moustache qui cache une cicatrice et des manteaux de sultan. En 1970, Dağlar Dağlar, avec un violon de village, se vend à des centaines de milliers d'exemplaires. Il raconte des histoires, des proverbes, des blagues de grand-père, sur des riffs énormes. La chanson dit : montagnes, montagnes, laissez-moi passer. Les chauffeurs de camion la prennent pour eux.", pic: "manco"},
      {p: "Son visage est encore peint sur les murs, un demi-siècle plus tard. On le voit en costume de prince, avec un sourire de voisin."},
      {p: "Erkin Koray, de son côté, chante des amours perdues sur un rock hypnotique. On l'appelle Erkin Baba, papa Erkin. Sa chanson Cemalim raconte un homme mort trop jeune, d'après une vieille complainte. On y danse en baissant la tête."},
      {h: "Trois frères"},
      {p: "Les 3 Hür-El construisent eux-mêmes un instrument à deux manches : une guitare et un saz collés ensemble. Quand le magasin n'a pas ce que tu veux, tu prends une scie. Leur nom veut dire à peu près les trois frères Hür-El, et ils fabriquent aussi leurs amplis, au grand désespoir des voisins."},
      {p: "Dans ce tourbillon, une chanteuse, Selda, enregistre ses premiers 45 tours avec une simple guitare. Une autre, Esmeray, chante la peau noire et la Turquie dans la même phrase. Les radios préfèrent les orchestres sages. Les disques, eux, se vendent au marché, entre les tomates et les savons."},
      {h: "Les étudiants"},
      {p: "Dehors, l'université brûle. Le chef étudiant Deniz Gezmiş est arrêté en 1971, après un premier coup de force des militaires, et pendu l'année suivante à 25 ans. Les chansons changent de ton. À chaque anniversaire, des gens posent des fleurs et des cigarettes sur sa tombe.", pic: "deniz"},
      {p: "La mode est au voyage. Des hippies d'Europe passent par Istanbul pour rejoindre l'Inde, et laissent des disques derrière eux. Ils cherchent la sagesse très loin, et passent devant sans s'arrêter.", pic: "cappadoce"},
      {note: "Une mesure boiteuse", p: "Beaucoup de danses anatoliennes se comptent en 5, 7 ou 9 temps, au lieu de 4. Essaie : deux, deux, deux, trois. Tu trébuches, puis tu danses. Le pied boite, et le cœur suit."}
    ],
    keep: ["Le rock anatolien trouve sa forme : poèmes anciens, luth électrique et rythmes boiteux.", "Le pays se divise. On va demander aux chanteurs dans quel camp ils sont."],
    next: "Les étudiants sont en prison ou en deuil, et les villages se vident vers les villes. On n'a plus très envie de costumes de sultan. Dans une chambre d'Ankara, une étudiante en physique accorde sa guitare. Elle a une petite taille, une grande voix, et elle ne sait pas parler doucement."
  },
  tension: {
    when: "1974-1979", place: "Istanbul, Ankara, Cologne", title: "Des chansons qui brûlent",
    here: "Ankara, 1976. Une petite femme en pantalon monte seule sur scène avec sa guitare. Quand elle ouvre la bouche, on dirait qu'un toit s'envole. Dans la salle, il y a des ouvriers, des étudiants, et un policier qui prend des notes.", open: "gecekondu",
    story: [
      {h: "Selda"},
      {who: "Selda Bağcan", role: "La voix amère", pic: "selda", p: "Elle a étudié la physique. Elle chante les poèmes des âşık et la colère des pauvres, soutenue par des synthétiseurs venus de l'espace. En 1976, son album porte simplement son nom. Il parle de mines, de prisons, de villages oubliés. Il sera presque introuvable pendant trente ans, et c'est aujourd'hui l'un des plus beaux disques du monde. On y entend un vieux poème, puis une machine qui bourdonne comme un essaim. Les deux colères vont très bien ensemble. L'homme aux claviers y travaille la nuit, quand le studio est moins cher."},
      {h: "Le petit mécanicien"},
      {p: "En 1975, Cem Karaca chante Tamirci Çırağı : un apprenti de garage tombe amoureux d'une cliente riche. Il a mis sa belle chemise. Elle ne le voit pas. Son patron lui dit : remets ton bleu, tu es un ouvrier. Tout un pays connaît l'histoire par cœur. La chanson tient du roman. On a appelé cela, plus tard, du rock engagé. Lui disait simplement qu'il racontait son quartier."},
      {p: "Edip Akbayram, qui boite depuis une polio d'enfance, chante lui aussi pour les siens. Il porte la moustache des siens et une veste brodée. Quand il chante Aldırma Gönül, ne t'en fais pas mon cœur, un poème écrit en prison, les salles se lèvent.", pic: "edip"},
      {p: "Ruhi Su, chanteur d'opéra renvoyé pour ses idées, a enseigné ces chansons à des générations. Ici, en Allemagne, devant des travailleurs immigrés. Il mourra en 1985, après avoir attendu en vain un passeport pour aller se soigner à l'étranger.", pic: "ruhisu"},
      {h: "La ville qui déborde"},
      {p: "Des millions de paysans arrivent à Istanbul, à Ankara, à Izmir. Ils construisent leur maison en une nuit, car la loi interdit de détruire un toit déjà posé. Ils ne se reconnaissent ni dans la variété ni dans le rock. Ils écoutent l'arabesque, des chansons de destin et de larmes. Le mot gecekondu dit d'ailleurs cela : posé pendant la nuit."},
      {p: "L'arabesque passe dans les dolmuş, les minibus partagés, à plein volume. La télévision nationale l'interdit. Ça ne change rien. Son roi s'appelle Orhan Gencebay. Il joue du saz comme un guitariste de rock, et supplie le monde entier de couler, puisqu'il est si mal fait. Les intellectuels se moquent. Les chauffeurs, eux, pleurent en doublant.", pic: "dolmus"},
      {p: "Chaque jour, des jeunes de gauche et de droite s'entretuent dans les rues. Des milliers de morts en quelques années. Certains concerts se finissent à coups de pierres, d'autres à coups de feu."},
      {note: "Disques de contrebande", p: "Les disques turcs de cette époque sont souvent des 45 tours, très fins, sans numéro ni date. Les collectionneurs s'arrachent les cheveux. Ils se les arrachent quand même."}
    ],
    keep: ["Entre 1974 et 1979, le rock anatolien est à son sommet, et en danger.", "Dans la nuit du 12 septembre 1980, des chars entrent dans Ankara."],
    next: "Les morts s'additionnent, l'argent ne vaut plus rien, et l'on fait la queue pour de l'huile et des ampoules. Certains en viennent à souhaiter qu'un homme fort remette de l'ordre. Ils vont être exaucés, et beaucoup le regretteront. On entend déjà des camions, la nuit, sur la route d'Ankara."
  },
  silence: {
    when: "1980-1999", place: "Ankara, Berlin, Istanbul", title: "Le bruit des bottes",
    here: "12 septembre 1980, 4 heures du matin. La radio joue une marche militaire. Une voix annonce que l'armée a pris le pouvoir. Dans tout le pays, des familles font un tri rapide dans les livres et les disques, et allument le poêle.", open: "berlin",
    story: [
      {h: "Le coup d'État"},
      {p: "Le général Evren dissout le Parlement et les partis. Des centaines de milliers de personnes sont arrêtées. Des milliers de films, de journaux et de disques sont détruits. Beaucoup de gens enterrent leurs 33 tours dans le jardin. Une génération entière apprend à parler sans rien dire. Au café, on change de sujet quand quelqu'un s'assoit.", pic: "evren"},
      {p: "Selda Bağcan est emprisonnée trois fois. On lui prend son passeport. En 1986, le festival WOMAD, en Angleterre, l'invite : elle ne peut pas sortir. L'année suivante, sous la pression, on le lui rend. Sur scène, enfin, elle prend son temps avant la première note, comme on respire en sortant de l'eau."},
      {who: "Cem Karaca, l'exilé", role: "Sans pays", pic: "cem2", p: "Il est en Allemagne quand on lui ordonne de rentrer. Il sait ce qui l'attend. En 1983, on lui retire sa nationalité. Son père meurt, il ne peut pas venir à l'enterrement. Il chante en allemand la vie des ouvriers turcs, qu'on a invités à travailler et pas à rester. Il ne rentrera qu'en 1987. Dans un disque enregistré là-bas, il chante en allemand et explique calmement à ses voisins qu'ils ont fait venir des bras, et que des êtres humains sont arrivés."},
      {p: "À Berlin, le grand joueur de saz Neşet Ertaş gagne sa vie en jouant dans les mariages. Chez lui, on le croit mort. On l'invitera plus tard au pays comme un trésor national. Il refusera le titre : il préfère être l'artiste du peuple."},
      {h: "Monsieur Barış"},
      {p: "Barış Manço, lui, ne fait pas de politique. En 1988, il devient l'ami de tous les enfants avec une émission de télévision, De 7 à 77 ans. Il goûte des fourmis, visite plus de cent pays et explique comment manger des tomates et des poivrons. Au Japon, des salles entières agitent des drapeaux turcs. Il meurt en février 1999. Istanbul s'arrête, des centaines de milliers de personnes suivent le cercueil. Il répond à chaque enfant : dix, dix, dix, la meilleure note, pour tout le monde.", pic: "tele"},
      {p: "Dans les années 1990, la pop de Sezen Aksu et de ses élèves fait danser le pays. Le rock anatolien, c'est la musique des oncles. Elle a formé des chanteurs comme on tient une pension de famille, et elle a écrit pour presque tous.", pic: "sezen"},
      {p: "Zeki Müren, lui, avait commencé bien avant, avec des plumes, des semelles hautes et un turc parfait. Un pays très conservateur l'adorait en paillettes, et l'appelait le soleil de l'art. Il meurt en 1996, sur un plateau de télévision, au milieu des applaudissements.", pic: "cassettes"},
      {note: "Une cassette pour deux", p: "Des millions de Turcs vivaient en Allemagne. On enregistrait des cassettes à Cologne ou à Duisbourg pour les mariages du week-end, avec un synthétiseur et un saz électrique très fort. Des bijoux s'y cachent. Des chercheurs en ont fait des expositions, très étonnés de trouver autant de basses."}
    ],
    keep: ["Le coup d'État de 1980 disperse les musiciens : prison, exil ou télévision.", "Les disques, eux, dorment dans des caves. Quelqu'un, à Londres ou à Amsterdam, en pose un sur sa platine."],
    next: "Les 33 tours enterrés dans les jardins prennent l'humidité. Ceux des greniers prennent la poussière. À Istanbul, un brocanteur vend une caisse entière à un Anglais très poli, qui a l'air de savoir ce qu'il cherche. Le brocanteur se demande s'il n'aurait pas dû compter autrement."
  },
  aujourdhui: {
    when: "Depuis 2000", place: "Istanbul, Amsterdam, partout", title: "Le retour du saz électrique",
    here: "Nous y sommes. Un festival breton, l'été. Six musiciens d'Amsterdam jouent une chanson vieille de deux siècles, en turc, avec une basse de disco. Vingt mille personnes lèvent les bras. Presque personne ne comprend. Tout le monde a compris.", open: "altin2",
    story: [
      {h: "Des fouilleurs"},
      {p: "En 2006, un petit label anglais réédite l'album de Selda. Des producteurs de rap tombent de leur chaise. Mos Def puis Dr. Dre en découpent des morceaux. À Istanbul, des adolescents découvrent par des Américains ce que leur oncle écoutait. Elle, au téléphone, demande qu'on lui répète le nom du rappeur. Puis elle demande si les paroles sont correctes."},
      {p: "Le visage de Selda est peint sur un mur d'Istanbul. Elle a plus de 75 ans et joue dans les festivals de rock. Elle répond aux jeunes gens qui la remercient qu'il reste beaucoup à faire.", pic: "mur"},
      {h: "Altın Gün"},
      {who: "Altın Gün", role: "L'âge d'or", pic: "altin", p: "Le bassiste néerlandais Jasper Verhulst est tombé amoureux de ces disques pendant une tournée. Il passe une annonce sur Internet pour trouver des chanteurs turcs. Erdinç Ecevit vient avec son saz. Ils reprennent les vieux türkü comme le faisaient les Moğollar. Leur album Gece est nommé aux Grammy Awards. Merve Daşdemir, l'autre voix du groupe, avait grandi avec ces airs sans y prêter attention, comme on ne remarque pas le papier peint. Elle est partie depuis suivre son propre chemin."},
      {p: "Le nom veut dire jour d'or. C'est aussi une réunion de voisines où l'on boit du thé. Chacune apporte une pièce d'or à tour de rôle, et l'on parle de tout le monde."},
      {h: "Istanbul n'a pas attendu"},
      {p: "BaBa ZuLa joue un saz électrique au milieu de la foule, avec une danseuse et des effets de dub. Le chanteur descend de scène, s'assoit à côté de toi, et l'instrument continue de miauler.", pic: "baba"},
      {p: "Gaye Su Akyol porte des capes de super-héroïne et mélange surf, poésie et grunge. Elle dit que rêver est un acte de résistance. Ses musiciens portent parfois un masque. Elle, jamais.", pic: "gaye"},
      {p: "Au Texas, Khruangbin a écouté beaucoup de guitares d'Anatolie et d'Asie, et cela s'entend. On appelle cela une politesse : ils citent leurs sources à chaque entretien.", pic: "khruangbin"},
      {p: "Les Moğollar, reformés, remplissent des théâtres en plein air, avec trois générations dans la salle. Cahit Berkay a composé entre-temps des dizaines de musiques de film, que tout le monde sifflote sans connaître son nom.", pic: "mogollar"},
      {p: "D'autres reprennent la route des villages, micro à la main. À Istanbul, à Berlin ou à Londres, des groupes de vingt ans cherchent de vieux claviers et de vieilles chansons. Le türkü n'a jamais eu besoin d'eux pour vivre. Il les laisse monter à bord, c'est tout."},
      {h: "Les adieux"},
      {p: "Cem Karaca est mort en 2004, Erkin Koray en 2023, Edip Akbayram en 2025. À chaque fois, on a chanté dans la rue. Le vieux berger du minibus doit bien rire."},
      {note: "Cherche les notes cachées", p: "Quand une guitare te semble un peu fausse et que c'est très beau, tu as trouvé : ce sont les notes entre les notes du saz. Accorde-toi dessus, et laisse le piano tranquille."}
    ],
    keep: ["Oublié chez lui, le rock anatolien est revenu par des disquaires et des rappeurs du monde entier.", "Un poète aveugle, un ampli et une route trop longue : la chanson continue."]
  }
};
