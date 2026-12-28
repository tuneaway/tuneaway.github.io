/* Raï, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Raï, Cheikha Rimitti, Ahmed Wahby, Blaoui Houari, Messaoud Bellemou, Rachid Baba Ahmed, Khaled, Chaba Fadela, Raïna Raï, Cheb Hasni, Cheba Zahouania, Cheb Mami, Aïcha, Didi, Rachid Taha, Faudel, Desert Rose, Disco Maghreb (label et chanson), Soolking, Sofiane Saidi, Acid Arab. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  oran: {
    when: "1900-1953", place: "Oran, Relizane", title: "Les femmes qui chantaient la nuit",
    here: "L'ouest de l'Algérie, dans les années 1940. Une fête de moisson. Deux hommes soufflent dans des roseaux. Une femme s'avance, tatouée, et chante ce qu'aucune femme ne doit dire.",
    story: [
      {h: "Un port, des langues, des verres"},
      {p: "Oran est une ville française posée en Afrique. On y parle arabe, espagnol, français, hébreu. Dans le port, dans les bars, on entend du flamenco, de l'accordéon et des tambours.", pic: "oran"},
      {p: "À la campagne, des poètes respectés, les cheikhs, chantent de longs textes en arabe au son de la gasba, une flûte de roseau, et d'un tambour de bois.", pic: "flute"},
      {p: "Les femmes ont leurs propres chanteuses. Certaines, les meddahates, louent le Prophète devant un public de femmes. D'autres, les cheikhates, chantent dans les fêtes et les cabarets. On les écoute, on les paye, et on les méprise.", pic: "mausolee"},
      {h: "Ya raï"},
      {p: "Quand les paroles manquent, elles lancent : ya raï ! Mon avis, mon choix, mon malheur. Le mot revient si souvent qu'il donnera son nom à la musique."},
      {who: "Cheikha Rimitti", role: "Orpheline, ouvrière des champs, poète", p: "Née en 1923 près de Sidi Bel Abbès, elle dort dehors et travaille à la journée. Elle suit des musiciens ambulants et invente ses chansons sans savoir écrire. Un jour, dans un bar, elle veut offrir une tournée et répète en français : remettez, remettez ! Le public en fait son nom."},
      {p: "Elle chante la faim, l'alcool, le corps, le typhus. Son premier disque sort en 1952.", pic: "oran32"},
      {note: "Le tambour en gobelet", p: "Dans les fêtes, la derbouka donne le rythme. C'est un simple vase de terre fermé par une peau. On le tient sous le bras, et deux mains suffisent pour faire danser une cour entière.", pic: "derbouka"}
    ],
    keep: ["Le raï naît autour d'Oran, chez des gens pauvres qui disent ce qu'ils pensent.", "Cheikha Rimitti chante le désir et la misère sans demander la permission."]
  },
  wahrani: {
    when: "1954-1973", place: "Oran", title: "L'accordéon et la guerre",
    here: "Oran, 1954. La guerre d'indépendance va commencer. Dans les postes de radio, une chanteuse souffle une histoire de tissu déchiré. Tout le monde comprend.",
    story: [
      {h: "Une déchirure"},
      {p: "En 1954, Cheikha Rimitti enregistre Charrag Gatta, déchire, lacère. Beaucoup y entendent une attaque contre l'obligation d'être vierge au mariage. Le scandale est énorme, le succès aussi."},
      {h: "Les messieurs en costume"},
      {who: "Ahmed Wahby", role: "La voix élégante d'Oran", pic: "wahby", p: "Avec le compositeur Blaoui Houari, il invente un chant plus moderne, l'asri. Des violons d'Égypte, un piano, un accordéon, et les poèmes de la région. Sa chanson Wahran, Wahran, Oran, Oran, fait encore pleurer ceux qui sont partis."},
      {p: "Le soir, on sort au cinéma et au café. Les deux mondes ne se saluent pas : d'un côté la chanson que l'on écoute en famille, de l'autre celle que l'on cache.", pic: "cinema"},
      {h: "Huit ans de guerre"},
      {p: "De 1954 à 1962, l'Algérie se bat contre la France. Des centaines de milliers d'Algériens meurent. Des chanteurs partent, se taisent ou sont arrêtés.", pic: "revue"},
      {p: "En juillet 1962, le pays est libre. On danse dans les rues pendant des jours.", pic: "independance"},
      {p: "Mais le nouvel État veut une culture sérieuse, en arabe classique. La radio oublie Rimitti, trop crue. Elle continue dans les mariages. En 1971, un accident de voiture tue trois de ses musiciens et la laisse dans le coma. Elle survit, va à La Mecque, cesse de boire, et chante de plus belle."},
      {note: "L'homme à la trompette", p: "À Aïn Témouchent, près d'Oran, Messaoud Bellemou a appris à jouer dans la fanfare municipale. Il a une idée simple : jouer à la trompette ce que jouait la flûte de roseau. On l'entend dans les mariages, puis dans les stades de football. Le raï vient de trouver sa voix de ville."}
    ],
    keep: ["Pendant que Rimitti scandalise, Ahmed Wahby donne à Oran ses grandes chansons.", "Avec Bellemou, la trompette remplace la flûte de roseau."]
  },
  cheb: {
    when: "1974-1984", place: "Oran, Tlemcen", title: "Les jeunes et leurs cassettes",
    here: "Oran, 1976. Un garçon de seize ans rentre d'un mariage à l'aube. Il y a joué toute la nuit. Son père, policier, l'attend derrière la porte.",
    story: [
      {h: "Cheb veut dire jeune"},
      {p: "On appelait les anciens cheikhs, maîtres. Les nouveaux se disent cheb ou cheba, jeune homme, jeune femme. En Algérie, plus de la moitié de la population a moins de vingt ans. Il y a peu de travail, peu de logements, peu de lieux pour se parler."},
      {who: "Khaled", role: "Du quartier de Sidi El Houari", pic: "khaled80", p: "Enfant, il touche à tout : guitare, accordéon, harmonica. À 14 ans, il enregistre Trig Lycée, l'histoire d'un élève qui sèche les cours pour voir une fille. Il chante dans les mariages et les cabarets. Sa voix déchire et sourit en même temps."},
      {p: "Ni la radio ni la télévision ne passent cette musique. Les cassettes s'en chargent. On enregistre un album en un après-midi, il est au marché le lendemain, et dans les taxis de tout le pays la semaine suivante.", pic: "cassettes"},
      {h: "Le laboratoire de Tlemcen"},
      {p: "À Tlemcen, Rachid Baba Ahmed et son frère installent un studio de 24 pistes. Ils apportent des synthétiseurs et des boîtes à rythmes. Chaba Fadela y chante. Elle a joué dans un film à 14 ans, et fut l'une des premières à se produire dans les clubs.", pic: "studio"},
      {p: "En 1983, avec Cheb Sahraoui, son mari, elle enregistre N'sel Fik. Un duo d'amour entre un homme et une femme, cela ne se faisait pas. La chanson fait le tour du monde.", pic: "dx7"},
      {p: "À Sidi Bel Abbès, Raïna Raï met des guitares électriques dans tout cela, comme un groupe de rock.", pic: "sidibel"},
      {note: "Des couplets à la minute", p: "Beaucoup de textes naissent au micro. L'éditeur connaît les goûts de sa clientèle, et il lui arrive de couper un mot trop osé, ou d'en ajouter un. Le chanteur est payé une fois. Pour le reste, il compte sur les mariages.", pic: "tlemcen"}
    ],
    keep: ["Les jeunes chanteurs prennent le nom de cheb et passent par les cassettes.", "À Tlemcen, Rachid Baba Ahmed donne au raï ses synthétiseurs."]
  },
  bobigny: {
    when: "1985-1993", place: "Oran, Bobigny, Paris", title: "La permission du colonel",
    here: "Bobigny, près de Paris, janvier 1986. Dans un théâtre, quatre jeunes venus d'Algérie s'habillent pour la scène. Dans la salle, des grands-mères en foulard et des critiques de rock.",
    story: [
      {h: "Sorti de l'ombre"},
      {p: "En août 1985, Oran organise un premier festival de raï. Khaled y est acclamé. Un colonel amateur de musique, Snoussi, a convaincu le pouvoir : ces jeunes ne sont pas dangereux, et le pays a tout à gagner à les montrer."},
      {p: "En janvier 1986, le festival de Bobigny réunit en France Khaled, Cheb Mami, Cheb Sahraoui, Chaba Fadela et Raïna Raï. La presse se passionne. Les enfants d'immigrés entendent enfin en public la musique des cassettes de leurs parents.", pic: "quatre"},
      {p: "À Paris, ces cassettes se vendent à Barbès, entre les valises et les tissus. C'est la capitale du raï hors d'Algérie.", pic: "barbes"},
      {h: "Pas seulement une fête"},
      {p: "En octobre 1988, la jeunesse algérienne se soulève. L'armée tire, et l'on compte des centaines de morts. Dans les rues, on reprend une chanson de Khaled : où fuir ?"},
      {p: "Cheb Mami, venu de Saïda, a une voix haute et fine. Il s'installe à Paris, puis rentre faire deux ans de service militaire en Algérie.", pic: "mami"},
      {p: "Avec le musicien Safy Boutella, Khaled enregistre Kutché, un disque ambitieux, en 1988. Il quitte ensuite l'Algérie.", pic: "boutella"},
      {who: "Didi", role: "1992, le tube", p: "Pour son premier grand album international, Khaled part à Los Angeles et à Bruxelles. Les producteurs viennent du rock et du funk. Didi a une basse énorme et des paroles en arabe. On la danse en France, en Égypte, en Inde. C'est l'une des premières chansons en arabe à monter dans le classement français."},
      {note: "Une petite fille de La Baraka", p: "À Oran, un autre raï grandit, plus tendre, avec des claviers. En 1987, Cheb Hasni et Zahouania chantent un couple ivre dans une baraque. Les familles s'étranglent, et les ventes s'envolent. Hasni passera ensuite aux chansons d'amour.", pic: "sahraoui"}
    ],
    keep: ["En 1985 et 1986, les festivals d'Oran et de Bobigny font sortir le raï de l'ombre.", "En 1992, Didi, de Khaled, fait danser jusqu'en Inde."]
  },
  nuit: {
    when: "1994-1997", place: "Oran, Paris", title: "Le rossignol",
    here: "Oran, 29 septembre 1994. Dans le quartier de Gambetta, un jeune homme de 26 ans discute dans la rue où il a grandi. Deux hommes approchent.",
    story: [
      {h: "La décennie noire"},
      {p: "En janvier 1992, l'armée arrête des élections que les islamistes allaient gagner. Une guerre commence entre l'État et des groupes armés. Elle fera plus de cent mille morts, surtout des civils. Des journalistes, des enseignants, des artistes sont visés.", pic: "chars"},
      {who: "Cheb Hasni", role: "Le rossignol du raï", pic: "hasni", p: "Il a voulu être footballeur. Il chante l'amour qui finit mal, les visas refusés, les lettres sans réponse. Il a enregistré une centaine de cassettes en sept ans. Le 5 juillet 1993, à Alger, un public immense l'écoute jusqu'à l'aube. On le menace, on lui dit de partir. Il répond que son public est ici."},
      {p: "Le 29 septembre 1994, il est abattu près de la maison de ses parents. Des milliers de gens suivent son cercueil. Ses cassettes n'ont jamais cessé de se vendre."},
      {p: "En février 1995, Rachid Baba Ahmed est assassiné devant son magasin de disques, à Tlemcen. L'homme qui avait construit le son du raï est mort, et le studio se tait."},
      {h: "Ceux qui partent, ceux qui restent"},
      {p: "Zahouania, sa partenaire, s'installe en France. Khaled et Mami vivent déjà à Paris. Mais à Oran, des chanteurs continuent dans les mariages, portes fermées, voitures surveillées."},
      {p: "Dans le centre-ville, la petite boutique de Disco Maghreb, qui a édité Hasni, Khaled et Mami, garde ses étagères de cassettes. Elle fermera dans les années 2000.", pic: "boutique"},
      {note: "Une chanson pour Aïcha", p: "En 1996, sur un plateau de télévision, Khaled demande une chanson à Jean-Jacques Goldman. De quoi veux-tu parler ? D'amour. Aïcha raconte une femme qui refuse les bijoux et veut le respect. En pleine guerre, la France entière chante un prénom arabe."}
    ],
    keep: ["Pendant la guerre civile, Cheb Hasni et Rachid Baba Ahmed sont assassinés.", "Au même moment, Aïcha, chantée par Khaled, est un immense succès en France."]
  },
  soleils: {
    when: "1998-2008", place: "Paris", title: "Un soir à Bercy",
    here: "Paris, 26 septembre 1998. Deux mois et demi plus tôt, une équipe de France de toutes les couleurs a gagné la Coupe du monde. Ce soir, Bercy est plein pour le raï.",
    story: [
      {h: "Un, deux, trois soleils"},
      {p: "Khaled, Rachid Taha et Faudel partagent la scène avec un orchestre énorme et des violons du Caire. Trois générations, un seul concert. Le disque se vend par centaines de milliers. Il finit sur Abdel Kader, un vieux chant de la région d'Oran.", pic: "bercy"},
      {who: "Rachid Taha", role: "Rockeur, Lyonnais, Algérien", pic: "taha", p: "Ouvrier à Lyon, il monte dans les années 1980 le groupe Carte de séjour et reprend Douce France, de Charles Trenet, en arabe et en guitares. Plus tard, il ressuscite Ya Rayah, une chanson d'exil des années 1970. Celui qui part, dit-elle, finit par revenir."},
      {p: "Il disait avoir donné une cassette aux Clash, à Paris, avant leur Rock the Casbah. En 2004, il en fait sa propre version, en arabe. Il est mort en 2018.", pic: "taha2"},
      {p: "Faudel, né à Mantes-la-Jolie, a 20 ans. Avec lui, le raï devient aussi une musique de banlieue française.", pic: "faudel"},
      {h: "Le désert de Sting"},
      {p: "Le chanteur anglais Sting a découvert Cheb Mami sur un disque. En 1999, ils sortent Desert Rose, moitié anglais, moitié arabe. Elle devient un tube mondial.", pic: "sting"},
      {p: "Khaled chante avec des vedettes de tous les pays.", pic: "wonder"},
      {h: "La grand-mère a le dernier mot"},
      {p: "À plus de 80 ans, Cheikha Rimitti joue encore en talons, bracelets au poignet, avec de jeunes musiciens. Le 13 mai 2006, elle partage la scène du Zénith de Paris avec les chebs. Elle voulait, disait-elle, les remettre à leur place. Elle meurt deux jours plus tard."},
      {note: "Le raï de l'été", p: "Au même moment, des producteurs mélangent raï et R'n'B pour les pistes de danse. Certains anciens font la grimace. Les mariages, eux, ne s'en plaignent pas."}
    ],
    keep: ["En 1998, Khaled, Taha et Faudel remplissent Bercy avec un concert devenu légendaire.", "Cheikha Rimitti chante à Paris deux jours avant sa mort, à 83 ans."]
  },
  aujourdhui: {
    when: "Depuis 2009", place: "Oran, Alger, Paris", title: "L'avis de tout un pays",
    here: "Alger, un vendredi de mars 2019. Une foule sans fin descend les avenues, contre un président malade qui veut rester. On y chante La liberté.",
    story: [
      {h: "Les stades, puis la rue"},
      {p: "En 2019, des millions d'Algériens manifestent chaque vendredi, sans violence. Les slogans et les chansons viennent souvent des tribunes de football.", pic: "foule"},
      {p: "Soolking, rappeur venu de la banlieue d'Alger, reprend l'un de ces chants avec le groupe de supporters qui l'a créé. Liberté est vue des centaines de millions de fois. Il a grandi avec le raï, et cela s'entend dans chaque refrain.", pic: "soolking"},
      {h: "La boutique aux volets baissés"},
      {who: "Disco Maghreb", role: "Une vitrine et un tube", pic: "vitrine", p: "En 2022, DJ Snake, né d'une mère algérienne, sort un morceau qui porte le nom du vieux magasin d'Oran. Il tourne le clip en Algérie. En quelques semaines, des jeunes du monde entier viennent se photographier devant la façade. Boualem Benhaoua, l'éditeur des cassettes, voit défiler ses clients d'autrefois avec leurs enfants."},
      {p: "Le morceau reprend les rythmes des mariages de l'Ouest algérien. Il a rendu le raï à ceux qui l'avaient oublié.", pic: "snake"},
      {p: "En décembre 2022, l'UNESCO inscrit le raï, chant populaire d'Algérie, au patrimoine de l'humanité. Ce que l'on interdisait à la radio est devenu un trésor officiel."},
      {h: "Des synthés dans la nuit"},
      {p: "Sofiane Saidi, de Sidi Bel Abbès, garde les vieux claviers et les chansons d'alcool triste. On l'appelle le prince du raï 2.0.", pic: "saidi"},
      {p: "À Paris, Acid Arab mélange les flûtes, les claviers de mariage et les machines de la techno.", pic: "acid"},
      {p: "Khaled a refait danser l'Europe en 2012 avec C'est la vie. Le garçon de Sidi El Houari est l'un des chanteurs en arabe les plus vendus de l'histoire.", pic: "khaled"},
      {note: "Écoute les premières secondes", p: "Dans un morceau de raï, le chanteur salue souvent un ami, une ville, un quartier d'exil. Ces dédicaces viennent des mariages, où l'on payait pour entendre son nom. Aujourd'hui, elles sont partout dans le rap."}
    ],
    keep: ["Le raï est entré au patrimoine de l'UNESCO en 2022.", "De Soolking à DJ Snake, une nouvelle génération le mélange au rap et à l'électro."]
  }
};
