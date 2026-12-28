/* J-Pop, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Hibari Misora, Shizuko Kasagi, Kyu Sakamoto, Sukiyaki, The Peanuts, Group Sounds, Pink Lady, Momoe Yamaguchi, Seiko Matsuda, Yellow Magic Orchestra, Karaoke, J-pop, X Japan, Tetsuya Komuro, Namie Amuro, Hikaru Utada, Ayumi Hamasaki, Morning Musume, Arashi, Johnny Kitagawa, AKB48, Perfume, Hatsune Miku, Kyary Pamyu Pamyu, Yoasobi, Ado. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  kayo: {
    when: "1945-1969", place: "Tokyo, Yokohama", title: "Chanter dans les ruines",
    here: "Yokohama, 1948. La ville est encore à moitié rasée. Sur scène, une fillette de 11 ans, en robe de dame, chante d'une voix d'adulte. Le public n'en revient pas.",
    story: [
      {h: "Après la défaite"},
      {p: "En 1945, le Japon a perdu la guerre et ses villes ont brûlé. On fait la queue pour du riz. Les soldats américains occupent le pays et apportent leurs disques : du jazz, du swing, du boogie.", pic: "queue"},
      {p: "Shizuko Kasagi s'en empare. En 1947, elle danse et crie Tokyo Boogie-Woogie devant un public qui n'avait plus ri depuis des années.", pic: "kasagi"},
      {who: "Hibari Misora", role: "La fille du poissonnier", pic: "hibari", p: "Elle commence enfant et ne s'arrête jamais. Films, ballades, jazz : elle chante tout. Pour les Japonais, sa voix raconte la reconstruction du pays. En 1988, malade, elle remplit encore le tout nouveau Tokyo Dome. Elle meurt l'année suivante, à 52 ans."},
      {h: "Un plat de bœuf en tête des ventes"},
      {p: "En 1961, Kyu Sakamoto chante Ue o Muite Aruko : je marche la tête levée, pour que mes larmes ne tombent pas. L'auteur l'avait écrite en rentrant d'une manifestation perdue. Deux ans plus tard, le disque est numéro 1 aux États-Unis. Comme personne ne sait prononcer le titre, on l'appelle Sukiyaki. C'est le nom d'un plat de bœuf.", pic: "tokyo60"},
      {p: "Les Peanuts, deux jumelles aux voix presque identiques, chantent pour un papillon géant dans le film Mothra, puis chantent en Europe.", pic: "peanuts"},
      {p: "En 1966, les Beatles jouent au Budokan. Des dizaines de groupes à guitares apparaissent dans les mois qui suivent.", pic: "shibuya59"},
      {note: "Le réveillon rouge et blanc", p: "Chaque 31 décembre depuis les années 1950, la télévision publique oppose les chanteuses et les chanteurs du pays. Au début des années 1960, huit foyers sur dix regardaient. Être invité reste une consécration, et un devoir de famille."}
    ],
    keep: ["Après la guerre, Hibari Misora et Shizuko Kasagi redonnent une voix au Japon.", "En 1963, Sukiyaki est numéro 1 aux États-Unis, en japonais."]
  },
  idoles: {
    when: "1970-1987", place: "Tokyo", title: "Le micro sur la scène",
    here: "Tokyo, 5 octobre 1980. Au Budokan, une jeune femme de 21 ans en robe blanche finit sa dernière chanson. Elle pose son micro au milieu de la scène et s'en va. On ne la reverra plus jamais chanter.",
    story: [
      {h: "La fabrique à idoles"},
      {who: "Momoe Yamaguchi", role: "Idole de 1973 à 1980", p: "Repérée à 13 ans dans un concours télévisé, elle chante l'amour avec un sérieux qui trouble. Elle joue dans des films avec son futur mari. Au sommet, elle annonce qu'elle arrête tout pour se marier. Elle a tenu parole, et n'est jamais revenue."},
      {p: "Une idole n'est pas forcément la meilleure chanteuse. On la suit pour sa sincérité, ses maladresses, ses progrès. Les fans la voient grandir. En échange, elle ne s'appartient plus tout à fait.", pic: "budokan"},
      {p: "Seiko Matsuda enchaîne les numéros 1 tout au long des années 1980. Des millions de filles demandent sa coupe de cheveux. Pink Lady, un duo, fait apprendre ses gestes à tous les enfants du pays.", pic: "coupe"},
      {h: "Trois hommes et des ordinateurs"},
      {p: "En 1978, Haruomi Hosono, Yukihiro Takahashi et Ryuichi Sakamoto fondent le Yellow Magic Orchestra. Synthétiseurs, humour, costumes rouges : ils s'amusent des clichés sur l'Asie, et influencent la techno, le hip-hop et les jeux vidéo.", pic: "ymo"},
      {h: "Chanter soi-même"},
      {p: "À Kobe, en 1971, le musicien Daisuke Inoue bricole une machine à pièces qui joue l'accompagnement à sa place. C'est l'un des premiers karaokés. Il ne dépose pas de brevet.", pic: "bouquin"},
      {p: "En 1979, Sony sort le Walkman. La musique quitte le salon et descend dans le métro.", pic: "walkman"},
      {note: "Deux inventions, un pays", p: "Le karaoké permet de chanter ensemble, le Walkman d'écouter seul. Toute la pop japonaise est entre les deux : des refrains faits pour être repris à dix, et des paroles qui parlent de solitude."}
    ],
    keep: ["Dans les années 1970, la télévision invente l'idole, que l'on regarde grandir.", "Le Yellow Magic Orchestra, le karaoké et le Walkman changent la musique partout."]
  },
  naissance: {
    when: "1988-1995", place: "Tokyo, Shibuya", title: "Un mot pour la radio",
    here: "Tokyo, 1988. Une nouvelle radio, J-Wave, ne passe que des disques étrangers. Ses responsables cherchent quelques chansons d'ici assez élégantes pour se glisser au milieu. Il faut leur trouver un nom.",
    story: [
      {h: "J, comme Japon"},
      {p: "On essaie plusieurs mots. J-pop l'emporte. Au début, il désigne seulement ce qui sonne comme l'étranger. Dix ans plus tard, il désigne tout.", pic: "tower"},
      {p: "L'argent coule à flots, puis la bulle éclate en 1991. Étrangement, c'est à ce moment-là que les disques se vendent le mieux. Un petit CD à deux titres coûte le prix d'un repas."},
      {h: "Maquillage et larmes"},
      {p: "X Japan joue un métal furieux en robes, crinières rouges et ballades au piano. Le batteur, Yoshiki, s'évanouit parfois en fin de concert. On appelle ce style le visual kei. Quand le guitariste Hide meurt, en 1998, des dizaines de milliers de fans se pressent devant le temple.", pic: "xjapan"},
      {who: "Tetsuya Komuro", role: "Le producteur aux mains partout", pic: "komuro", p: "Claviériste de TM Network, il découvre les raves anglaises et les mélange aux refrains japonais. Entre 1994 et 1998, ses protégés occupent les classements chaque semaine. On parle de la famille TK. Il gagne une fortune, la perd, et sera condamné pour escroquerie en 2009."},
      {p: "Le duo B'z vend plus de disques que n'importe qui dans l'histoire du pays, avec du rock très musclé.", pic: "bz"},
      {p: "Izumi Sakai, du groupe Zard, chante une chanson, Ne perds pas, que l'on passe dans les écoles et aux compétitions. Elle ne se montre presque jamais.", pic: "zard"},
      {note: "Le feuilleton du lundi", p: "Beaucoup de tubes sont d'abord des génériques. Une série passe le lundi soir, la chanson tombe pile au moment du baiser, et le lendemain, tout le monde la cherche en magasin. Plus tard, les dessins animés prendront le relais."}
    ],
    keep: ["Le mot J-pop est lancé en 1988 par la radio J-Wave.", "Tetsuya Komuro, B'z et X Japan dominent un marché qui explose."]
  },
  million: {
    when: "1996-2004", place: "Tokyo, Okinawa, New York", title: "Sept millions d'exemplaires",
    here: "Tokyo, 10 mars 1999. Un album sort. Sur la pochette, un visage de 16 ans, en gris, sans décor. Bientôt, près d'un foyer japonais sur sept en aura un exemplaire.",
    story: [
      {h: "La fille d'Okinawa"},
      {p: "Namie Amuro a grandi dans une île lointaine, pauvre, couverte de bases américaines. Elle danse mieux que tout le monde. En 1996, les adolescentes copient ses bottes, ses sourcils et son bronzage.", pic: "amuro"},
      {p: "Leur quartier général est un immeuble rond de Shibuya, le 109. Leur téléphone sonne sans arrêt. Les adultes s'inquiètent, et les marques prennent des notes.", pic: "centneuf"},
      {h: "Quinze ans"},
      {who: "Hikaru Utada", role: "Né·e à New York, enfant de musiciens", pic: "utada", p: "Utada écrit ses chansons à 15 ans, entre deux devoirs, dans un rhythm and blues que le Japon n'avait jamais entendu dans sa langue. First Love, en 1999, dépasse sept millions d'exemplaires. C'est encore l'album le plus vendu de l'histoire du pays. En 2021, Utada annonce se définir comme non binaire."},
      {p: "La même année, Ayumi Hamasaki sort son premier album. Elle écrit elle-même des textes sombres, sur l'abandon et la peur, et change de visage à chaque pochette. Le Japon se partage en deux camps.", pic: "ayu"},
      {h: "Cinquante mille cassettes"},
      {p: "Une émission de télévision choisit une chanteuse. Le producteur Tsunku prend plutôt les perdantes et leur lance un défi : vendre 50 000 disques en cinq jours, à la main. Elles y arrivent. Morning Musume est née. Les membres changent, le groupe reste.", pic: "morning"},
      {p: "Ringo Sheena, en kimono et guitare électrique, brise des vitres dans ses clips et chante Tokyo la nuit.", pic: "sheena"},
      {note: "Un million, sinon rien", p: "En 1998, le Japon achète plus de 450 millions de disques en une année. Vendre un million d'exemplaires devient presque banal. Ce sommet ne sera jamais retrouvé."}
    ],
    keep: ["First Love, d'Hikaru Utada, reste l'album le plus vendu au Japon.", "Namie Amuro, Ayumi Hamasaki et Morning Musume habillent toute une génération."]
  },
  akiba: {
    when: "2005-2012", place: "Tokyo, Akihabara, Sapporo", title: "Des idoles à portée de main",
    here: "Akihabara, 8 décembre 2005. Au huitième étage d'un magasin de bricoles, vingt filles inconnues donnent leur premier spectacle. Dans la salle, elles comptent sept spectateurs payants.",
    story: [
      {h: "Les rencontrer chaque jour"},
      {who: "AKB48", role: "Un groupe et son théâtre", pic: "akb", p: "Le parolier Yasushi Akimoto veut des idoles que l'on puisse voir tous les soirs, et non à la télévision. Des dizaines de filles se relaient. Dans chaque disque, il y a un ticket pour serrer la main de sa préférée, ou un bulletin de vote. Certains fans achètent cent fois le même."},
      {p: "Le système rapporte énormément et fait débat : les filles sont très jeunes, et on leur interdit d'avoir un amoureux.", pic: "billet"},
      {h: "Trois robots gracieux"},
      {p: "Perfume vient d'Hiroshima. Le producteur Yasutaka Nakata passe leurs voix à la machine et les pose sur de l'électro. Leur danse est réglée au millimètre, avec des lumières qui suivent chaque geste.", pic: "perfume"},
      {p: "Nakata habille aussi Kyary Pamyu Pamyu, venue des rues d'Harajuku : des yeux qui volent, des squelettes roses, des refrains de comptine.", pic: "kyary"},
      {h: "La chanteuse qui n'existe pas"},
      {p: "En 2007, une société de Sapporo vend un logiciel qui chante. Sur la boîte, une fille aux longues couettes turquoise : Hatsune Miku. Des amateurs lui écrivent des milliers de chansons. Bientôt, elle donne des concerts, projetée sur un écran transparent, avec de vrais musiciens.", pic: "miku"},
      {p: "Sa voix vient d'une actrice, Saki Fujita, enregistrée syllabe par syllabe.", pic: "ito"},
      {note: "Des bâtons de lumière", p: "Au concert, chacun agite un bâton lumineux de la couleur de sa préférée. Les cris sont écrits à l'avance et tout le monde les connaît. De loin, on dirait un champ de fleurs bien élevé."}
    ],
    keep: ["AKB48 invente l'idole que l'on peut rencontrer, avec ses tickets et ses votes.", "Hatsune Miku, voix de synthèse, est chantée par des milliers d'amateurs."]
  },
  dehors: {
    when: "2013-2018", place: "Tokyo, Londres", title: "Du métal en tutu",
    here: "Angleterre, juillet 2014. Un festival de métal, une mer de barbus en noir. Trois adolescentes en jupes rouges arrivent en courant. On ricane. Au deuxième refrain, la boue vole.",
    story: [
      {h: "Babymetal"},
      {p: "L'idée paraît absurde : des chansons sur le chocolat ou le chiffre quatre, avec des musiciens masqués qui jouent comme des démons. Elle marche parce que tout le monde la prend au sérieux. Le groupe devient l'un des rares à remplir des salles en Europe et en Amérique.", pic: "baby"},
      {p: "One Ok Rock, de son côté, chante de plus en plus en anglais et tourne partout.", pic: "masques"},
      {h: "Pourquoi on ne savait rien"},
      {p: "Le marché japonais était si grand qu'il suffisait à tous. Les maisons de disques bloquaient les clips à l'étranger et vendaient des CD quand le reste du monde écoutait en ligne. La pop coréenne, elle, faisait l'inverse.", pic: "dome"},
      {p: "Le public se retrouve donc au stade, dans des tournées gigantesques et parfaitement organisées, dont la presse étrangère ne parle jamais.", pic: "fans"},
      {who: "Kenshi Yonezu", role: "Un auteur sorti d'internet", p: "Adolescent, il écrit pour Hatsune Miku sous le nom d'Hachi. Puis il chante lui-même, caché derrière une longue mèche. En 2018, il compose Lemon pour une série sur la mort. Pendant l'enregistrement, son grand-père meurt. La chanson devient la plus écoutée du pays, deux ans de suite."},
      {h: "Adieu, Namie"},
      {p: "Le 16 septembre 2018, Namie Amuro prend sa retraite à 40 ans, au sommet, comme Momoe autrefois. Tokyo éclaire sa tour en son honneur.", pic: "adieu"},
      {note: "Des groupes pour la vie", p: "Certains fans suivent la même idole pendant vingt ans, voyagent, tiennent des comptes, s'occupent des nouveaux. On appelle cela oshi, celui que l'on pousse. C'est une passion, un budget, et souvent une bande d'amis.", pic: "momo"}
    ],
    keep: ["Babymetal conquiert les festivals de métal à partir de 2014.", "Le Japon, longtemps refermé sur son marché, découvre tard la musique en ligne."]
  },
  aujourdhui: {
    when: "Depuis 2019", place: "Tokyo, le monde", title: "Des romans qui chantent",
    here: "Seattle, août 2026. Plusieurs milliers de jeunes Américains chantent par cœur en japonais. Beaucoup ont découvert cette langue par les dessins animés.",
    story: [
      {h: "Le dessin animé ouvre la porte"},
      {who: "Yoasobi", role: "Ayase, compositeur, et Ikura, chanteuse", pic: "yoasobi", p: "Leur principe : prendre une courte nouvelle et en faire une chanson. Ils commencent en 2019. En 2023, Idol, écrit pour la série Oshi no Ko, raconte le mensonge d'une idole parfaite. C'est la première chanson en japonais numéro 1 du classement mondial hors États-Unis."},
      {p: "Creepy Nuts, un duo de rap, fait danser la planète en 2024 avec un autre générique.", pic: "ayase"},
      {p: "LiSA, Official Hige Dandism ou Fujii Kaze trouvent des fans au Brésil et en Indonésie sans avoir changé de langue.", pic: "creepy"},
      {h: "Celle que l'on ne voit pas"},
      {p: "Ado avait 17 ans quand elle a crié Usseewa, ferme-la, contre les adultes qui savent tout. Elle a enregistré dans le placard de sa chambre. Sur scène, elle chante dans une cage de lumière, en ombre chinoise. À l'opposé, Atarashii Gakko! grimace en uniforme d'écolière et ne cache rien.", pic: "gakko"},
      {h: "La fin d'un silence"},
      {p: "Pendant soixante ans, l'agence de Johnny Kitagawa a fabriqué presque tous les groupes de garçons du pays. En 2023, après une enquête de la télévision anglaise, elle reconnaît que son fondateur a abusé d'adolescents pendant des décennies. Des centaines de victimes se font connaître. Des journalistes et des chaînes savaient, et se taisaient. L'agence a changé de nom et indemnise les victimes.", pic: "arashi"},
      {p: "Yukihiro Takahashi et Ryuichi Sakamoto sont morts à quelques semaines d'écart, début 2023.", pic: "sakamoto"},
      {note: "Le conseil du musée", p: "Lis la traduction des paroles d'un refrain japonais très joyeux. Une fois sur deux, il parle de quelqu'un qui n'est plus là. Marcher la tête levée pour que les larmes ne tombent pas : tout était déjà dans la chanson de 1961.", pic: "vaundy"}
    ],
    keep: ["En 2023, Idol, de Yoasobi, devient un succès mondial en japonais.", "Le Japon regarde enfin en face les crimes de Johnny Kitagawa."]
  }
};
