/* Rumba congolaise, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Rumba congolaise, Wendo Kolosoy, Joseph Kabasele, Indépendance Cha Cha, Franco Luambo, TPOK Jazz, Docteur Nico, Tabu Ley Rochereau, Manu Dibango, Zaïko Langa Langa, Zaïre 74, Abeti Masikini, Papa Wemba, Mbilia Bel, Koffi Olomidé, Wenge Musica, Werrason, Fally Ipupa, Innoss'B, Ferré Gola. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  racines: {
    when: "1930-1952", place: "Le fleuve Congo", title: "Le retour",
    here: "Léopoldville, 1948. Un mécanicien de bateau chante l'histoire d'une jeune fille, Marie-Louise. On raconte bientôt dans la ville que si l'on joue ce disque à minuit, les morts se lèvent pour danser.",
    story: [
      {h: "Le nombril"},
      {p: "Chez les Kongo, une danse se fait à deux, ventre contre ventre. On l'appelle nkumba, le nombril. Pendant des siècles, des centaines de milliers de personnes de cette région sont déportées comme esclaves vers les Amériques. À Cuba, leurs danses se mêlent à d'autres. Beaucoup pensent que le mot rumba vient de là.", pic: "danse"},
      {h: "Des disques venus de loin"},
      {p: "Dans les années 1930, des marins et des marchands apportent des disques cubains dans les ports du fleuve. Leurs étiquettes portent les lettres GV et un numéro. Les Congolais reconnaissent quelque chose. Ils apprennent les chansons par cœur, en espagnol, sans comprendre les paroles, puis en écrivent en lingala, la langue du fleuve.", pic: "fleuve"},
      {who: "Wendo Kolosoy", role: "Papa Wendo", p: "Orphelin très jeune, il travaille sur les bateaux et chante le soir. Marie-Louise, en 1948, avec le guitariste Henri Bowane, est le premier grand succès du pays. L'Église s'inquiète, les autorités aussi. Quatre-vingts ans plus tard, on le considère comme le père de cette musique."},
      {h: "Des marchands grecs"},
      {p: "La plupart des Congolais vivent encore au village, sous une administration belge très dure. Mais les villes grandissent.", pic: "village"},
      {p: "À Léopoldville, des commerçants grecs qui vendent du tissu ouvrent des studios d'enregistrement : Ngoma, Opika, Loningisa. On paie les musiciens à la chanson, et mal. Les disques, eux, voyagent dans toute l'Afrique centrale."},
      {note: "Deux capitales", p: "Kinshasa, qui s'appelait Léopoldville, et Brazzaville se regardent d'une rive à l'autre du fleuve. Deux pays, deux colonisateurs, une seule musique. Les musiciens traversent en pirogue ou en bateau, et aucun des deux pays n'accepte de dire que la rumba vient de l'autre."}
    ],
    keep: ["Des disques cubains reviennent au Congo dans les années 1930 et inspirent une nouvelle musique.", "En 1948, Marie-Louise de Wendo Kolosoy est le premier grand succès."]
  },
  independance: {
    when: "1953-1960", place: "Léopoldville, Bruxelles", title: "Indépendance cha cha",
    here: "Bruxelles, janvier 1960. Autour d'une table, des délégués congolais viennent d'obtenir une date : le 30 juin. Le soir, dans un hôtel, un orchestre venu avec eux joue une chanson toute neuve. Elle cite les noms de ceux qui ont négocié.",
    story: [
      {h: "Deux écoles"},
      {who: "Joseph Kabasele", role: "Grand Kallé", p: "Il chante avec une voix de velours et fonde African Jazz en 1953. Costumes, cuivres, guitares électriques, élégance. C'est la première école de la rumba moderne. Tous ceux qui suivent passeront par lui ou contre lui."},
      {p: "L'autre école est plus rude. François Luambo, dit Franco, est un gamin du marché de Ngiri-Ngiri, où sa mère vend des beignets.", pic: "franco"},
      {p: "Il s'est fabriqué une guitare avec ce qu'il trouvait. À quinze ans, il enregistre. Le 6 juin 1956, il fonde avec des amis l'OK Jazz, le nom du bar où ils jouent.", pic: "francogt"},
      {p: "Leur musique est répétitive et tournoyante, plus proche de la campagne. Dans la ville, on est pour l'un ou pour l'autre, comme au football.", pic: "okjazz"},
      {h: "La table ronde"},
      {p: "En janvier 1960, Patrice Lumumba et les autres chefs congolais discutent de l'indépendance avec la Belgique.", pic: "lumumba"},
      {p: "Kabasele est invité à venir jouer avec quelques musiciens, dont deux empruntés à l'OK Jazz. Il compose Indépendance cha cha. La radio la répand dans tout le continent. Cette année-là, dix-sept pays d'Afrique deviennent indépendants, et beaucoup dansent sur cette chanson."},
      {p: "Le 30 juin, le Congo est libre. Moins de sept mois plus tard, Lumumba est assassiné. La chanson n'a jamais cessé d'être jouée, et personne ne l'entend plus tout à fait de la même façon."},
      {note: "Le lingala", p: "C'est une langue de commerce, née le long du fleuve, que presque tout le monde comprend sans que ce soit celle de personne. Grâce aux orchestres, on la chante de Dakar à Nairobi, souvent sans savoir ce que l'on dit."}
    ],
    keep: ["African Jazz et l'OK Jazz de Franco sont les deux grandes écoles de la rumba moderne.", "En 1960, Indépendance cha cha accompagne la fin des colonies."]
  },
  guitares: {
    when: "1961-1969", place: "Léopoldville, Brazzaville", title: "Trois guitares qui se parlent",
    here: "Léopoldville, 1963, dans un bar en plein air. L'orchestre chante doucement pendant trois minutes. Puis la voix se tait, une guitare prend une petite phrase et ne la lâche plus. Les chaises se vident.",
    story: [
      {h: "Le sébène"},
      {p: "C'est l'invention du Congo. Une chanson a deux parties : une lente, pour les paroles et la séduction, puis une rapide, pour danser. Dans celle-ci, trois guitares jouent chacune un motif court. Aucune n'est compliquée. Ensemble, elles donnent l'impression de couler."},
      {who: "Docteur Nico", role: "Nicolas Kasanda, le guitariste", pic: "nico", p: "Professeur de mécanique, il devient le guitariste le plus copié d'Afrique. Sa ligne claire se promène au-dessus de l'orchestre avec une patience infinie. Quand il part de l'African Jazz en 1963, presque tout le monde le suit."},
      {p: "Avec lui s'en va Pascal Tabu, que l'on appelle Rochereau depuis l'école, parce qu'il était le seul à connaître le nom de ce général. Ils fondent l'African Fiesta. Deux ans plus tard, ils se disputent, et cela fait deux orchestres.", pic: "rochereau"},
      {p: "Celui de Nico s'appelle African Fiesta Sukisa.", pic: "sukisa"},
      {h: "L'orchestre infini"},
      {p: "L'OK Jazz de Franco grossit d'année en année. On y entre jeune et on y apprend le métier. Des dizaines de musiciens y passeront.", pic: "okjazz2"},
      {p: "Un jeune Camerounais, Manu Dibango, rencontre Kabasele à Bruxelles et le suit à Léopoldville. Il y joue, y tient un club, et y apprend beaucoup avant de faire danser le monde entier.", pic: "dibango"},
      {p: "À Brazzaville, les Bantous de la Capitale, fondés en 1959, tiennent tête à tous ceux d'en face."},
      {note: "Un pays à terre", p: "Pendant ces années, le Congo connaît des sécessions, des guerres et un coup d'État, en 1965. Les bars ne ferment pas. Des paroles d'amour cachent souvent autre chose, et le public sait très bien écouter entre les lignes."}
    ],
    keep: ["Le sébène, partie rapide menée par les guitares, devient la signature de la rumba.", "Docteur Nico, Rochereau et Franco forment tous les musiciens qui suivent."]
  },
  zaire: {
    when: "1970-1979", place: "Kinshasa, Paris", title: "Au pays de l'authenticité",
    here: "Kinshasa, septembre 1974, dans le grand stade. James Brown, Miriam Makeba, B.B. King et Celia Cruz sont venus pour trois jours. Mais quand Franco entre avec sa guitare, c'est lui que la ville acclame.",
    story: [
      {h: "Le Zaïre"},
      {p: "Le général Mobutu a pris le pouvoir. En 1971, il rebaptise le pays Zaïre. On doit changer de prénom, abandonner la cravate, chanter dans les langues du pays. Il aime les musiciens, surtout quand ils chantent pour lui.", pic: "mobutu"},
      {p: "Franco le fait, et se moque de lui à demi-mot. En 1978, des chansons jugées obscènes l'envoient en prison. Il en sort encore plus célèbre.", pic: "franco74"},
      {p: "En octobre 1974, un mois après le festival, Mohamed Ali bat George Foreman à Kinshasa.", pic: "ali"},
      {h: "À l'Olympia"},
      {p: "En décembre 1970, Tabu Ley Rochereau est le premier chanteur d'Afrique noire en vedette à l'Olympia, avec ses danseuses."},
      {p: "Abeti Masikini le suit en 1973, puis chante au Carnegie Hall de New York. Avec ses Tigresses et sa voix immense, elle ouvre la porte à toutes les autres.", pic: "abeti"},
      {h: "Des lycéens"},
      {p: "En décembre 1969, des jeunes de Kinshasa fondent Zaïko Langa Langa. Pas de cuivres : cela coûte trop cher. À la place, une batterie qui galope, des cris, des danses nouvelles chaque mois. Les anciens sont choqués. Toute la suite sort de là.", pic: "zaiko"},
      {who: "Papa Wemba", role: "L'élégant", pic: "wemba", p: "Shungu Wembadio chante d'une voix haute et plaintive, apprise auprès de sa mère, pleureuse aux enterrements. Il quitte Zaïko, fonde Viva La Musica en 1977, et s'habille comme un prince. Avec lui, la sape, l'art de bien se vêtir quand on n'a rien, devient une religion joyeuse."},
      {p: "Au grand marché, on trouve les tissus, les cassettes et les nouvelles des orchestres.", pic: "marche"},
      {note: "La cavacha", p: "C'est le rythme de batterie de Zaïko. On raconte qu'il a été trouvé dans un train, en écoutant les roues sur les rails. On l'entend toujours, du Kenya à la Colombie."}
    ],
    keep: ["Dans le Zaïre de Mobutu, Zaïko Langa Langa supprime les cuivres et accélère tout.", "Tabu Ley puis Abeti Masikini chantent à l'Olympia."]
  },
  reines: {
    when: "1980-1989", place: "Kinshasa, Paris, Nairobi", title: "La reine et le sorcier",
    here: "Kinshasa, 1985. Une chanson de quatorze minutes passe dans tous les bus. Franco y gronde un jeune paresseux qui vit aux crochets d'une femme plus âgée. Dans chaque quartier, on cherche qui est Mario.",
    story: [
      {h: "Le grand maître"},
      {p: "On appelle Franco le sorcier de la guitare. Il enregistre plus de mille chansons, dit-on, commente la vie des couples, le prix des choses, la bêtise des puissants. En 1987, il publie Attention na SIDA, une longue mise en garde, à un moment où presque personne n'ose en parler. Il meurt en octobre 1989. Le pays observe quatre jours de deuil."},
      {h: "Une voix"},
      {who: "Mbilia Bel", role: "La reine de la rumba", pic: "mbilia", p: "Elle danse derrière Abeti, puis Tabu Ley l'entend et l'engage en 1981. Très vite, on vient pour elle. Ses chansons parlent du point de vue des femmes : la deuxième épouse, la femme trompée, celle qui part. De Kinshasa à Nairobi, elle remplit les stades."},
      {p: "Tabu Ley écrit pour elle quelques-uns de ses plus beaux airs.", pic: "tabuley"},
      {h: "Crier"},
      {p: "En 1982, Zaïko fait monter sur scène deux animateurs de rue avec une maraca faite d'une bombe d'insecticide. Ils crient les noms des danses et des amis. On les appelle atalaku. Aujourd'hui, aucun orchestre ne peut s'en passer.", pic: "atalaku"},
      {h: "Paris"},
      {p: "Les studios de Paris et de Bruxelles attirent tout le monde. Là-bas, des producteurs gardent la partie rapide et coupent la lente. On appelle cela du soukous, et l'Europe danse.", pic: "viva"},
      {p: "Papa Wemba chante avec son ancien parolier, Koffi Olomidé. L'élève prépare déjà la suite.", pic: "duo"},
      {note: "Le mabanga", p: "Tu veux que ton nom soit dans la chanson ? Il faut payer. Commerçants, ministres et amoureux achètent une dédicace chantée. Quand on ne vend presque plus de disques, c'est ce qui fait vivre les orchestres. Certains morceaux citent plus de cent personnes."}
    ],
    keep: ["Mbilia Bel devient dans les années 1980 la première grande vedette féminine du continent.", "À la mort de Franco, en 1989, le pays observe quatre jours de deuil."]
  },
  ndombolo: {
    when: "1990-2005", place: "Kinshasa, Paris", title: "Les frères ennemis",
    here: "Kinshasa, décembre 1997. Le groupe le plus aimé du pays se sépare. Chacun des deux chanteurs garde la moitié des musiciens. Le lendemain, la ville est coupée en deux, rue par rue.",
    story: [
      {h: "Wenge Musica"},
      {p: "JB Mpiana et Werrason ont grandi ensemble dans Wenge Musica. Leur danse, le ndombolo, avec les hanches et les genoux pliés, se répand partout. Des pays l'interdisent à la télévision, ce qui l'aide beaucoup.", pic: "jb"},
      {p: "Après la rupture, chacun veut le plus grand stade, la plus longue chanson, le plus de fans. En septembre 2000, Werrason remplit Bercy, à Paris. JB Mpiana le fait l'année suivante.", pic: "werra"},
      {h: "La guerre"},
      {p: "À partir de 1996, l'est du pays est ravagé par des guerres qui font des millions de morts. Mobutu tombe en 1997, et le Zaïre redevient le Congo. À Kinshasa, on danse, et on sait pourquoi on danse."},
      {who: "Koffi Olomidé", role: "Le grand Mopao", pic: "koffi", p: "Diplômé d'une université française, il parle plus qu'il ne chante, d'une voix grave, sur une musique lente que l'on appelle tcha tcho. En février 2000, il est le premier chanteur d'Afrique noire à remplir seul Bercy. Sa violence envers son entourage lui a aussi valu des condamnations en justice."},
      {h: "Papa Wemba"},
      {p: "Il chante désormais pour le label de Peter Gabriel et tourne dans le monde entier. En 2003, il est arrêté en France : des gens ont payé pour entrer en Europe en se faisant passer pour ses musiciens. Il passe plusieurs mois en prison, et en revient changé.", pic: "wemba2"},
      {p: "D'autres prennent un chemin plus calme. Lokua Kanza chante presque seul, avec une guitare douce.", pic: "lokua"},
      {note: "Les fanatiques", p: "On ne dit pas fans. Chaque orchestre a ses comités, avec un président, des cotisations et des chemises assorties. Ils accueillent leur chanteur à l'aéroport par milliers. Il faut parfois une journée pour rentrer en ville."}
    ],
    keep: ["Wenge Musica se sépare en 1997 et divise Kinshasa entre Werrason et JB Mpiana.", "Koffi Olomidé remplit seul Bercy en 2000."]
  },
  aujourdhui: {
    when: "Depuis 2006", place: "Kinshasa, Goma, Paris", title: "Patrimoine de l'humanité",
    here: "Paris, 14 décembre 2021. Un marteau tombe sur une table. La rumba congolaise entre au patrimoine de l'humanité, sur demande commune des deux Congos. À Kinshasa et à Brazzaville, on danse dans les rues.",
    story: [
      {h: "L'aigle"},
      {who: "Fally Ipupa", role: "Dicap la Merveille", pic: "fally", p: "Il a passé sept ans dans l'orchestre de Koffi Olomidé. En 2006, son premier album seul, Droit chemin, le rend célèbre partout. Il mélange la rumba avec le R'n'B et le rap français. En avril 2026, il est le premier artiste africain à prendre la tête du classement des albums en France."},
      {h: "Les concerts interdits"},
      {p: "Pendant des années, des opposants congolais installés en Europe empêchent les vedettes du pays de s'y produire. Ils leur reprochent de chanter pour le pouvoir. Des salles annulent. En février 2020, Fally Ipupa chante enfin à Paris, tandis que des véhicules brûlent près de la gare de Lyon."},
      {h: "Ceux qui continuent"},
      {p: "Ferré Gola, passé par Wenge puis par l'orchestre de Koffi, est pour beaucoup la plus belle voix de sa génération.", pic: "ferre"},
      {p: "À Goma, dans l'est en guerre, un festival de musique pour la paix a réuni des foules immenses.", pic: "amani"},
      {p: "Innoss'B vient de cette ville. En 2019, son titre Yope fait danser toute l'Afrique.", pic: "inno"},
      {p: "Zaïko Langa Langa joue toujours, avec le même chanteur, cinquante-cinq ans après.", pic: "zaiko2"},
      {p: "À Paris, Gims, fils d'un chanteur de Papa Wemba, garde ces mélodies dans ses tubes.", pic: "gims"},
      {p: "Papa Wemba, lui, est tombé sur scène à Abidjan, en avril 2016, au milieu d'une chanson. Ses musiciens ont mis quelques secondes à comprendre."},
      {note: "Écoute jusqu'au bout", p: "Un morceau de rumba peut durer dix minutes. Si tu l'arrêtes après trois, tu n'as entendu que la politesse. Attends la guitare."}
    ],
    keep: ["La rumba congolaise est inscrite au patrimoine de l'humanité en décembre 2021.", "Fally Ipupa et Innoss'B la mélangent aux sons d'aujourd'hui sans la quitter."]
  }
};
