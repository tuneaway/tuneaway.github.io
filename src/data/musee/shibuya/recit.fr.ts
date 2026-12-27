/* Shibuya-kei, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Shibuya-kei, Flipper's Guitar, Pizzicato Five, Cornelius (musicien), Kenji Ozawa, Kahimi Karie, Scha Dara Parr, Tower Records, HMV, Parco, Deee-Lite, Cibo Matto, Stereolab, Capsule, Yasutaka Nakata, A Bathing Ape, Kero Kero Bonito. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  avant: {
    when: "1973-1987", place: "Shibuya, Tokyo", title: "Un grand magasin sur la colline",
    here: "Tokyo, 1973. En haut d'une rue en pente, près de la gare de Shibuya, ouvre un grand magasin pas comme les autres. Il s'appelle Parco. Les affiches n'expliquent pas ce qu'on y vend.",
    story: [
      {h: "Des boutiques et des idées"},
      {p: "Dans Parco, il y a un théâtre, une galerie et une librairie autant que des robes. La rue devient une promenade où l'on vient pour être vu. Avant cela, Shibuya, c'était surtout une gare de correspondance et un chien.", pic: "parco"},
      {p: "Le chien s'appelait Hachiko. Il a attendu son maître mort devant la gare, pendant près de dix ans. Sa statue est toujours le lieu où l'on se donne rendez-vous.", pic: "hachiko"},
      {h: "Un magasin jaune"},
      {p: "En 1981, la chaîne américaine Tower Records ouvre à Shibuya et vend des disques importés moins cher. Autour poussent de minuscules boutiques spécialisées, dans des appartements, au troisième étage sans ascenseur. Un étage pour la soul, une chambre pour les musiques de film.", pic: "tower81"},
      {h: "Des grands frères"},
      {p: "Yellow Magic Orchestra a montré que la pop japonaise pouvait être savante, drôle et exportée. Haruomi Hosono, l'un des trois, produit à tour de bras. En 1985, il publie sur son label un groupe d'étudiants amoureux des années 1960 : Pizzicato Five.", pic: "ymo"},
      {who: "Burt Bacharach", role: "Le héros des étudiants", pic: "bacharach", p: "Pourquoi lui ? Ses chansons des années 1960 ont l'air légères et sont remplies de pièges : un temps en trop, un accord inattendu, une trompette mélancolique. Pour des jeunes gens qui trouvent le rock lourd et sérieux, c'est une révélation."},
      {p: "Avec lui, sur la même étagère, il y a Serge Gainsbourg et les chanteuses françaises, la bossa nova, et des films italiens dont personne n'a vu la fin.", pic: "gainsbourg"},
      {note: "Kei, ça veut dire quoi ?", p: "Kei veut dire système, ou style. Shibuya-kei : le style de Shibuya. Ce n'est pas un rythme ni un instrument. C'est une façon de choisir."}
    ],
    keep: ["Shibuya devient le quartier du monde où l'on trouve le plus de disques au mètre carré.", "Deux lycéens très bien habillés y passent tous leurs après-midi."]
  },
  flippers: {
    when: "1988-1991", place: "Shibuya", title: "Les garçons insolents",
    here: "Tokyo, août 1989. Un premier album sort, chanté en anglais par cinq Japonais inconnus. Peu après, trois d'entre eux quittent le groupe. Les deux qui restent n'ont pas l'air inquiets. Ils ont surtout l'air de se moquer de toi.",
    story: [
      {h: "Flipper's Guitar"},
      {who: "Keigo Oyamada et Kenji Ozawa", role: "Deux marinières et beaucoup de citations", pic: "oyamada", p: "Ils sont jeunes, beaux, cultivés et volontiers insupportables. En interview, ils inventent des réponses. Dans Camera Talk, en 1990, ils passent au japonais et mettent dans le même panier la pop écossaise, la bossa et des dialogues de films français. Une chanson devient le générique d'une série. Des filles copient leurs marinières et leurs bérets."},
      {h: "Un disque impossible à refaire"},
      {p: "En 1991, ils font Doctor Head's World Tower avec des morceaux des autres : Beach Boys, Primal Scream, My Bloody Valentine. À l'époque, les lois sur l'échantillon sont floues. Aujourd'hui, il serait impossible de payer tout le monde. L'album n'est toujours pas en écoute en ligne.", pic: "primal"},
      {p: "Trois mois plus tard, en octobre, ils se séparent en pleine tournée, sans explication. Les billets étaient vendus."},
      {h: "New York, au même moment"},
      {p: "Un graphiste de Tokyo, Towa Tei, part étudier à New York avec ses cassettes. Il entre dans un trio de club, Deee-Lite. En 1990, Groove Is in the Heart fait danser la planète, avec le même amour du collage et des combinaisons brillantes.", pic: "towa"},
      {p: "Le matériel vient des magasins de Shibuya, où un disque chasse l'autre toutes les heures.", pic: "bdd"},
      {h: "Une reine arrive"},
      {p: "En 1990, une chanteuse aux jambes immenses rejoint Pizzicato Five : Maki Nomiya. Elle change de perruque à chaque chanson. Le groupe tient enfin son personnage. On dirait toujours une héroïne de film français."},
      {note: "Voler ou aimer ?", p: "L'échantillon prend un bout de disque pour en faire un autre. Flipper's Guitar y ajoute un jeu : reconnaître la citation donne le droit de sourire en coin."}
    ],
    keep: ["Flipper's Guitar invente une attitude : tout connaître, tout mélanger, ne rien expliquer.", "Le groupe meurt, mais un vendeur de disques vient de trouver comment ranger tout ça."]
  },
  disquaires: {
    when: "1992-1994", place: "HMV Shibuya", title: "Le vendeur du rayon à part",
    here: "Shibuya, 1993. Au rez-de-chaussée d'HMV, un vendeur a construit un rayon à lui. Il y met ce qu'il aime, écrit les étiquettes à la main, et ça part plus vite que le numéro un du pays.",
    story: [
      {h: "Un classement de quartier"},
      {p: "Il s'appelle Hiroshi Ota. Il fait ce que personne ne fait : ranger la pop japonaise à côté des disques importés, comme si elle les valait. Dans tout le pays, on vend des ballades de feuilletons. À Shibuya, le classement ne ressemble à aucun autre. Des journalistes parlent alors du son de Shibuya. Le nom est né d'une étagère.", pic: "hmv"},
      {p: "En face, Tower Records prépare un immeuble de neuf étages. On dit que c'est le plus grand magasin de disques du monde.", pic: "tower"},
      {who: "Pizzicato Five", role: "Une minute de bonheur, cent références", pic: "nomiya", p: "Yasuharu Konishi achète des disques par centaines et en fait des chansons parfaites. Maki Nomiya les chante comme une hôtesse de l'air très élégante. Des perruques, des robes de couturier, des jingles. En 1993, Sweet Soul Revue, utilisée pour une publicité de maquillage, les fait connaître partout."},
      {h: "Boogie Back"},
      {p: "En mars 1994, Kenji Ozawa, désormais seul, chante avec les rappeurs de Scha Dara Parr. Kon'ya wa Boogie Back, une chanson de fin de fête, se vend à des centaines de milliers d'exemplaires. Beaucoup de Japonais entendent du rap pour la première fois et le trouvent gentil. Son album Life est encore le disque préféré de beaucoup de trentenaires, devenus cinquantenaires.", pic: "sdp"},
      {h: "Le singe"},
      {p: "En 1993, l'autre garçon, Keigo Oyamada, choisit un nom de scène en regardant La Planète des singes : Cornelius. Il ouvre un label, Trattoria, comme les restaurants italiens."},
      {p: "Au même moment, un étudiant en mode, Nigo, regarde le même film et lance une marque de T-shirts, A Bathing Ape. On fera bientôt la queue la nuit.", pic: "ape"},
      {note: "Le design compte autant", p: "Un disque de Shibuya se reconnaît à sa pochette : typographies des années 1960, formats bizarres, cadeaux dedans. Le graphiste Mitsuo Shindo en a signé des centaines."}
    ],
    keep: ["Un vendeur, une étagère et des journalistes : le Shibuya-kei existe, et il est à la mode.", "À New York, un label de rock indépendant demande à écouter."]
  },
  export: {
    when: "1995-1998", place: "New York, Paris, Londres", title: "Made in Japan",
    here: "New York, 1995. Un club branché. L'écran diffuse des diapositives, une femme en boa blanc salue comme une reine, et le public américain chante en japonais une chanson dont il ne comprend que twiggy.",
    story: [
      {h: "Matador"},
      {p: "Le label Matador, connu pour son rock mal coiffé, publie Pizzicato Five en 1994. On entend Twiggy Twiggy dans des films de Hollywood et des défilés de mode. Pour beaucoup d'Occidentaux, c'est la première pop japonaise. Ils la croient futuriste. Elle est surtout nostalgique."},
      {p: "Leurs collègues de label, Pavement, jouent à Tokyo, un peu perdus.", pic: "pavement"},
      {h: "Des voix comme des plumes"},
      {p: "Kahimi Karie chuchote en français et en anglais. Son grand succès est écrit par un Écossais, Momus, qui avait un faible pour Lolita et les malentendus. Le Français Bertrand Burgalat travaille avec elle.", pic: "kahimi"},
      {p: "Il aime les mêmes orgues et les mêmes costumes. Paris et Shibuya sont soudain voisins.", pic: "burgalat"},
      {p: "Takako Minekawa, elle, chante l'amour des claviers et des couleurs.", pic: "minekawa"},
      {p: "À New York, deux Japonaises, Cibo Matto, rappent sur du poulet et du gâteau au chocolat.", pic: "cibo"},
      {p: "À Londres, Stereolab tricote les mêmes influences, avec Marx en plus.", pic: "stereolab"},
      {h: "Le chef-d'œuvre"},
      {who: "Cornelius", role: "Fantasma, à écouter au casque", pic: "cornelius", p: "En 1997, il enregistre un disque comme un parc d'attractions : des sons passent d'une oreille à l'autre, un crayon gratte, un orchestre de dessin animé croise du métal. Les premières copies japonaises sont vendues avec des écouteurs. La presse américaine l'appelle le Beck japonais. Il répond avec un théremine, qu'il fait jouer à un spectateur. En Europe et en Amérique, on découvre que Tokyo ne copie pas. Elle découpe, elle recolle, elle polit, et renvoie au monde ses propres souvenirs, plus brillants qu'avant. Les disquaires de Shibuya vendaient hier nos vieux disques. Nous achetons maintenant les leurs."},
      {note: "Il n'y a pas de scène", p: "Presque tous ces artistes refusent l'étiquette. Ils se connaissent parfois à peine. C'est vrai de la plupart des genres de ce musée."}
    ],
    keep: ["En quatre ans, ces collages passent d'une étagère de Tokyo aux magazines du monde entier.", "Mais le quartier change, et ses clients grandissent."]
  },
  apres: {
    when: "1999-2009", place: "Shibuya, Harajuku", title: "La fête est au ralenti",
    here: "Tokyo, 31 mars 2001. Pizzicato Five donne son dernier concert, toute une nuit. Au matin, le groupe n'existe plus. Le nouveau siècle a trois mois.",
    story: [
      {h: "D'autres tribus"},
      {p: "À Shibuya, la mode a changé de trottoir. La tour 109 est aux gyaru : bronzage, cheveux clairs, semelles géantes. Elles se fichent de Burt Bacharach. On vend plus de sonneries de téléphone que de vinyles.", pic: "gyaru"},
      {p: "La rue principale est pleine d'écrans et de restaurants rapides. Les petites boutiques du troisième étage ferment.", pic: "centergai"},
      {h: "Moins, encore moins"},
      {p: "Cornelius, lui, enlève tout. Dans Point, en 2001, puis Sensuous, il ne garde que des gouttes d'eau, une guitare sèche, du silence, chaque son à sa place exacte. Sur scène, les images sont calées au millième de seconde.", pic: "point"},
      {p: "Ryuichi Sakamoto et ses anciens camarades l'invitent. Le petit frère joue désormais avec les grands.", pic: "sakamoto"},
      {who: "Yasutaka Nakata", role: "Le bon élève devient patron", pic: "nakata", p: "Avec Capsule, il commence par des chansons à la Pizzicato Five, hôtesses de l'air comprises. Puis il découvre les gros sons électroniques. En 2007, il produit un trio de Hiroshima, Perfume, avec des voix de robot sucrées. Le Japon entier apprend la chorégraphie. Dans ses accords, on entend encore l'étagère d'HMV."},
      {h: "Exporté, digéré"},
      {p: "Dans les clubs, les soirées de Capsule remplacent les salons.", pic: "capsule"},
      {p: "Beaucoup de publicités, de jeux et de dessins animés japonais des années 2000 sonnent Shibuya-kei sans le dire. Le style est devenu un papier peint très chic."},
      {p: "Les singes de Nigo, eux, sont partout : le rappeur Pharrell Williams en porte de la tête aux pieds. Le quartier a perdu ses disquaires, pas son regard.", pic: "bape"},
      {note: "Un théremine", p: "Un instrument électrique inventé vers 1920. On en joue sans le toucher, en bougeant les mains dans l'air. Cornelius en a fait l'ami du public."}
    ],
    keep: ["La mode passe, mais ses élèves dirigent maintenant la pop japonaise.", "En août 2010, HMV Shibuya ferme ses portes. Des clients pleurent sur le trottoir."]
  },
  aujourdhui: {
    when: "Depuis 2010", place: "Shibuya, Londres, Internet", title: "Le quartier sous les grues",
    here: "Nous y sommes. Shibuya est en chantier. Des tours de deux cents mètres poussent sur la gare. Sous terre, une rivière a été déplacée. Le chien, lui, n'a pas bougé.",
    story: [
      {h: "Le magasin renaît"},
      {p: "HMV avait fermé en 2010. Quatre ans plus tard, l'enseigne rouvre un magasin dans le quartier, et n'y vend presque que des vinyles. Tower Records tient toujours ses neuf étages, dont un est rempli de touristes.", pic: "ferme"},
      {p: "Parco a été reconstruit en 2019, avec des jeux vidéo au sixième étage.", pic: "parco2"},
      {h: "Les enfants d'Internet"},
      {who: "Kero Kero Bonito", role: "Londres rêve de Tokyo", pic: "kkb", p: "Une chanteuse mi-japonaise, mi-anglaise, deux garçons, des jouets et des chansons sur les flamants roses. Ils citent la pop japonaise des années 1990 comme Flipper's Guitar citait celle des années 1960. La boucle est bouclée, et ça donne envie de sauter."},
      {p: "Yasutaka Nakata a produit Kyary Pamyu Pamyu, reine d'Harajuku, dont les clips colorés ont fait le tour du monde.", pic: "kyary"},
      {h: "Une ombre"},
      {p: "En juillet 2021, Keigo Oyamada est choisi pour la musique d'ouverture des Jeux de Tokyo. On ressort alors de vieilles interviews où il racontait avoir maltraité des camarades handicapés à l'école. L'indignation est immense. Il s'excuse et démissionne à quelques jours de la cérémonie. L'insolence des années 1990 avait un côté très laid, et le public a eu raison de le regarder.", pic: "ceremonie"},
      {p: "Il a repris la musique l'année suivante, avec prudence."},
      {h: "Ce qui reste"},
      {p: "Scha Dara Parr joue toujours Boogie Back, et les parents la chantent avec leurs enfants.", pic: "sdp2"},
      {p: "Le carrefour est l'un des lieux les plus filmés de la planète. Quelques-uns y passent encore avec un sac de disques.", pic: "carrefour"},
      {p: "Aujourd'hui, une liste de lecture contient ce que contenait tout le quartier. Choisir, mélanger, surprendre : c'est ce que tu fais chaque jour. Le Shibuya-kei, c'était ça, avant toi, et à pied."},
      {note: "La carte au trésor", p: "Les vieux magazines de Shibuya publiaient des plans avec tous les disquaires. Il y en avait des dizaines à moins de dix minutes à pied. Certains collectionneurs ont gardé leur plan."}
    ],
    keep: ["Le quartier change, l'idée reste : bien choisir, c'est déjà créer.", "Une étagère bien rangée peut lancer une musique. Regarde la tienne."]
  }
};
