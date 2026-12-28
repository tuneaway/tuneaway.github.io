/* Tropicália & Samba-Funk, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Tropicália, Caetano Veloso, Gilberto Gil, Os Mutantes, Gal Costa, Tom Zé, Hélio Oiticica, Novos Baianos, Jorge Ben Jor, Tim Maia, Raul Seixas, Secos & Molhados, Chico Science, Olodum, Ilê Aiyê, Elza Soares, Rita Lee, BaianaSystem. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  bahia: {
    when: "1942-1966", place: "Salvador de Bahia", title: "La ville aux cent tambours",
    here: "Salvador de Bahia, au début des années 1960. L'air sent l'huile de palme et la mer. Dans une église on chante une messe, et dans la maison d'à côté on frappe des tambours pour des dieux venus d'Afrique.", open: "lina",
    story: [
      {h: "Des enfants de la radio"},
      {p: "À la radio, Dorival Caymmi chante les pêcheurs et les filles de Bahia. Toute une génération grandit avec cette voix grave. Il écrit peu, il chante bas, et chaque chanson sent le poisson et le vent.", pic: "caymmi"},
      {p: "Salvador a été la première capitale du Brésil, et l'un des plus grands ports de l'esclavage. La plupart de ses habitants ont des ancêtres africains. Leurs dieux, les orixás, se cachent derrière les saints des églises. On allume une bougie pour l'un, et l'on pense aussi à l'autre."},
      {p: "Il y a aussi Luiz Gonzaga, avec son chapeau de cuir et son accordéon. Il raconte la sécheresse du Nordeste et les familles obligées de partir. Un petit garçon, Gilberto Gil, veut le même accordéon. Un baião tient en trois instruments : l'accordéon, un triangle et un gros tambour. On peut l'emporter sur un âne.", pic: "gonzaga"},
      {who: "Caetano Veloso et Gilberto Gil", role: "Ils se rencontrent en 1963", pic: "caetano", p: "L'un veut faire du cinéma, l'autre étudie la gestion. Caetano a vu Gil à la télévision, et sa mère l'appelait devant l'écran pour lui montrer ce Noir qu'il aimait tant. Ils deviennent inséparables. Autour d'eux, il y a Gal, Tom Zé, et Maria Bethânia, la petite sœur. Un autre choc les a déjà réunis sans qu'ils le sachent. En 1959, chacun chez soi, ils ont entendu à la radio João Gilberto, un voisin de la région, murmurer Chega de Saudade. Caetano dit que ce jour a décidé de sa vie."},
      {h: "Une ville en avance"},
      {p: "L'architecte Lina Bo Bardi, venue d'Italie, expose dans un musée moderne des lampes fabriquées avec des boîtes de conserve par des gens pauvres. L'université invite des compositeurs d'avant-garde. Pour ces étudiants, le populaire et le bizarre vont ensemble. Un directeur d'université, un peu fou, a ouvert des écoles de danse, de théâtre et de musique, où l'on joue aussi bien Bach que du bois frappé sur du bois."},
      {p: "En 1965, Maria Bethânia, 18 ans, part remplacer une chanteuse dans un spectacle à Rio. Elle chante un oiseau de proie du Nordeste, et la salle se lève. Son frère Caetano l'accompagne pour veiller sur elle. Il ne rentrera pas. L'année précédente, à Salvador, ils avaient monté ensemble un spectacle, Nous, par exemple, avec Gilberto Gil, Gal Costa et Tom Zé. Des inconnus sur la scène d'un théâtre tout neuf. Trois ans plus tard, tout le Brésil connaîtra leurs noms, et l'armée aussi. Elle n'a pas envie d'être une vedette sage. Elle entre pieds nus, et le restera.", pic: "bethania"},
      {note: "Le 1er avril 1964", p: "L'armée prend le pouvoir. Au début, beaucoup croient que cela durera quelques mois. Cela durera vingt et un ans, soit toute la jeunesse de nos chanteurs. On ferme des syndicats, on arrête des professeurs. L'architecte Lina Bo Bardi perd son musée."}
    ],
    keep: ["À Bahia, l'Afrique, l'Église, l'accordéon et l'art moderne vivent dans les mêmes rues.", "Les amis partent pour Rio et São Paulo. Dans leurs valises, il y a déjà tout ce mélange."],
    next: "Les amis de Bahia arrivent l'un après l'autre à São Paulo, la ville des usines et des chaînes de télévision. Le pays entier y regarde des concours de chansons, comme on regarde un match. On choisit son camp, on siffle, on casse des guitares."
  },
  explosion: {
    when: "1967-1968", place: "São Paulo", title: "Il est interdit d'interdire",
    here: "São Paulo, juillet 1967. Quelques centaines de personnes défilent, banderole en tête. Elles ne protestent pas contre la dictature. Elles protestent contre la guitare électrique.", open: "mutantes",
    story: [
      {p: "Les concours de chansons remplissent alors des théâtres entiers, en direct à la télévision. Un soir, un chanteur sifflé, Sérgio Ricardo, casse sa guitare et la jette au public. On y joue l'avenir du pays, ou du moins on le croit."},
      {h: "Tout manger"},
      {p: "Pour ces manifestants, la guitare électrique, c'est l'Amérique qui envahit le Brésil. Caetano et Gil pensent autrement. Ils ont lu un poète des années 1920, Oswald de Andrade, qui proposait d'imiter les cannibales : avaler ce qui vient d'ailleurs, le digérer, et en faire du brésilien. Au même festival que Gil, Caetano chante Alegria, Alegria avec des musiciens de rock. Il y marche sans mouchoir ni papiers, parmi des bombes et Brigitte Bardot."},
      {p: "En octobre 1967, au grand festival de la télévision, Gil chante Domingo no Parque, une histoire de meurtre un dimanche, avec un arc musical de Bahia et un groupe de rock. On dirait un film, avec le couteau, la glace à la fraise et la grande roue.", pic: "gil"},
      {who: "Os Mutantes", role: "Trois adolescents déguisés", p: "Rita Lee et les frères Baptista ont autour de 18 ans. Un troisième frère fabrique leurs guitares et leurs effets à la maison, avec ce qu'il trouve. Ils ont utilisé une bombe d'insecticide pour imiter un son de cymbale. Des années plus tard, Kurt Cobain écrira à Arnaldo Baptista pour lui dire son admiration. Un arrangeur venu de la musique contemporaine, Rogério Duprat, leur ajoute des klaxons, des fanfares et des bruits de cuisine."},
      {p: "Le mot Tropicália vient d'une œuvre d'Hélio Oiticica : un labyrinthe avec du sable, des plantes, des perroquets et, tout au fond, une télévision allumée. On entre, on se déchausse, on se perd un peu. Au Brésil, dit l'artiste, la pureté est un mythe.", pic: "oiticica"},
      {p: "Le journaliste Torquato Neto écrit des paroles et explique tout cela dans les journaux, à des lecteurs méfiants.", pic: "poete"},
      {p: "En juillet 1968 sort leur disque manifeste, Tropicália ou Panis et Circencis. Sur la pochette, ils posent comme une vieille famille bourgeoise. Gil est assis par terre, et l'arrangeur tient un pot de chambre comme une tasse de thé."},
      {h: "Les tomates"},
      {p: "En septembre 1968, Caetano monte sur une scène d'étudiants, en plastique vert et noir, et chante qu'il est interdit d'interdire. On lui jette des œufs et des tomates. Il s'arrête et leur crie dessus : si vous êtes en politique comme en musique, nous sommes fichus. Le discours est sorti sur disque. Dehors, la censure lit toutes les paroles. Dedans, la jeunesse de gauche le trouve trop américain. Les tropicalistes ont réussi à fâcher tout le monde à la fois."},
      {p: "Deux mois plus tôt, ces étudiants avaient manifesté par dizaines de milliers.", pic: "etudiants"},
      {note: "Deux colères à la fois", p: "La gauche les trouve trop américains. Les militaires les trouvent dangereux. Il n'y a presque personne pour les défendre, sauf ceux qui dansent. Et ils sont nombreux."}
    ],
    keep: ["La Tropicália avale tout : samba, Beatles, poésie, publicité, kitsch. Et cela devient très brésilien.", "Le 13 décembre 1968, le régime se durcit. Le rire va coûter cher."],
    next: "Le 13 décembre 1968, le régime publie un texte, l'acte numéro cinq. Il peut désormais arrêter n'importe qui, sans juge. À la télévision, Caetano chante un air de Noël avec un pistolet sur la tempe. Quelques jours plus tard, on sonne à sa porte."
  },
  exil: {
    when: "1969-1972", place: "Londres, Rio", title: "Il fait froid à Londres",
    here: "São Paulo, 27 décembre 1968, au petit matin. Des policiers sonnent chez Caetano Veloso et chez Gilberto Gil. On leur demande de les suivre. On ne leur dit pas pourquoi.", open: "chars",
    story: [
      {h: "Prisonniers"},
      {p: "Un animateur a raconté qu'ils s'étaient moqués de l'hymne national. C'est faux. Ils passent des semaines en cellule. On leur coupe les cheveux. Gil demande une guitare et compose. Dans une autre prison, Caetano voit dans un magazine les premières photos de la Terre prises depuis l'espace. Il en fera l'une de ses plus belles chansons, Terra. Personne ne les frappe, mais personne ne leur dit combien de temps cela durera. Dehors, leurs familles les cherchent de caserne en caserne."},
      {p: "Dehors, les chars ont déjà roulé dans les avenues de Rio. On en a tellement vu que les enfants savent les dessiner."},
      {p: "En juillet 1969, on leur permet un concert à Salvador, pour payer leurs billets d'avion. Ils quittent le pays. Gil écrit pour l'occasion Aquele Abraço, une accolade à Rio et à tous ceux qui restent. La chanson devient un tube après son départ. Il part sans savoir qu'il a offert au pays une façon de dire au revoir."},
      {h: "La maison de Chelsea"},
      {p: "À Londres, Gil découvre le reggae, Pink Floyd et le festival de l'île de Wight, où il joue. Caetano, lui, a le mal du pays. Il écrit en anglais des chansons tristes, avec des morceaux de portugais dedans. Il en rapporte une guitare électrique et des envies de voyage. Un autre disque de Caetano, Transa, passe d'une langue à l'autre comme on change de bus. Il est aujourd'hui son plus aimé.", pic: "gil72"},
      {who: "Gal Costa", role: "Celle qui est restée", pic: "gal", p: "Au Brésil, c'est elle qui porte le mouvement. Elle passe du murmure au cri, avec une guitare saturée derrière. Chaque soir, en 1971, la jeunesse de Rio vient l'écouter comme on va prendre des nouvelles des absents. Le spectacle s'appelle Fa-Tal. Elle est assise, les jambes écartées, une fleur dans les cheveux, et ne demande pardon à personne."},
      {p: "Le poète Torquato Neto, qui écrivait leurs mots, se suicide en 1972, le lendemain de ses 28 ans. Il avait été journaliste, acteur, malade et drôle. On lit toujours ses chroniques.", pic: "torquato"},
      {h: "Une équipe de football"},
      {p: "Les Novos Baianos vivent à dix ou douze dans un appartement, puis dans une ferme près de Rio. On fait de la musique, des enfants et du football. João Gilberto vient les voir et leur conseille de regarder du côté de la vieille samba. Résultat : Acabou Chorare, en 1972, souvent élu meilleur disque brésilien. On y partage la caisse, le linge et les enfants. Celui qui joue mal au ballon a intérêt à bien chanter.", pic: "novos"},
      {note: "Le retour", p: "Caetano et Gil rentrent en 1972. Ils ne chanteront plus jamais tout à fait la même chose. À l'aéroport, on les attend avec des fleurs, et deux policiers."}
    ],
    keep: ["La dictature envoie les chanteurs en exil, et ils en reviennent avec le monde dans les oreilles.", "Pendant ce temps, dans les banlieues de Rio, une autre jeunesse se met à danser sur la soul."],
    next: "Les exilés rentrent dans un pays riche en apparence, et muselé. À la télévision, tout va bien. Mais dans les banlieues de Rio, des jeunes se coiffent en boule, impriment le mot soul sur leurs chemises et n'écoutent plus personne. Ils ont trouvé leur propre Amérique."
  },
  sambafunk: {
    when: "1973-1979", place: "Rio, zone nord", title: "Black Rio",
    here: "Rio, un samedi soir des années 1970. Dans un gymnase de banlieue, dix mille jeunes Noirs en pantalons larges et chaussures à plateforme dansent sur James Brown. La police prend des notes.", open: "ney",
    story: [
      {note: "Un nom et beaucoup d'enceintes", p: "On appelle ces fêtes les bailes. Une équipe, Soul Grand Prix ou Furacão 2000, apporte des murs de haut-parleurs et projette des photos de sportifs noirs. En 1976, un journal baptise le mouvement Black Rio. Le groupe Banda Black Rio en fait un disque, sans une seule parole."},
      {h: "La soul arrive par bateau"},
      {who: "Tim Maia", role: "La grosse voix et le mauvais caractère", pic: "timmaia", p: "Parti à New York à 17 ans, il en est expulsé quelques années plus tard, avec la soul dans la tête. Son mélange de funk et de musique du Nordeste fait fureur. En 1974, il entre dans une secte qui attend des soucoupes volantes, arrête l'alcool et enregistre deux disques à sa gloire. Il en sort, dégoûté, et cherche à faire oublier ces disques. Ce sont aujourd'hui les plus recherchés. Il arrive en retard, ou pas du tout, et engueule les techniciens du son. On lui pardonne tout au premier refrain."},
      {p: "Jorge Ben, avec le Trio Mocotó, gratte sa guitare de façon unique. En 1974, il fait un album sur l'alchimie. En 1976, il branche tout et sort África Brasil, avec une chanson sur un footballeur, Ponta de Lança Africano. Rod Stewart lui a emprunté un refrain, l'a reconnu et a donné l'argent à l'Unicef. On ne sait jamais si ses chansons sont très simples ou très savantes. Il ne répond pas à la question.", pic: "benjor"},
      {h: "Les fous"},
      {p: "Secos & Molhados chante des poèmes, visages peints et torses nus. Leur premier disque, en 1973, se vend à une vitesse jamais vue. La voix très aiguë de Ney Matogrosso trouble les généraux autant que les familles. Elle se maquille de blanc et de noir et danse presque nue. Des enfants l'adorent. Le groupe ne survit pas à son succès, et se sépare en un an."},
      {p: "Raul Seixas mélange Elvis et l'accordéon, et rêve d'une société alternative. On l'arrête aussi. Au Brésil, quand un concert traîne, quelqu'un crie toujours : joue du Raul !", pic: "raul"},
      {p: "Chaque texte passe devant des censeurs, qui tapent leur avis à la machine. On interdit un mot, une couleur, parfois une virgule. Certains auteurs envoient exprès des horreurs pour que le reste passe inaperçu.", pic: "censure"},
      {p: "Tom Zé fait de la musique avec des cireuses et des ciseaux. Plus personne ne l'écoute. Il pense retourner travailler dans la station-service d'un neveu. En 1976, il a pourtant enregistré Estudando o Samba, étudier la samba, où il démonte la musique nationale comme un réveil. Le disque n'intéresse presque personne. Retiens son titre.", pic: "tomze"},
      {note: "Samba plus funk", p: "La basse et la batterie viennent d'Amérique, les percussions et le balancement de Rio. Entre les deux, il y a un tout petit retard, et c'est lui qui fait bouger les hanches. C'est exactement le principe du plan de 1967 : avaler, digérer, danser."}
    ],
    keep: ["Le funk américain devient brésilien, et une jeunesse noire se montre avec fierté.", "Dans le nord-est du pays, les tambours préparent leur retour."],
    next: "La dictature s'use, l'argent manque, et les grands noms de 1967 sont devenus des vedettes installées. On croit l'histoire finie. Elle recommence plus bas, dans deux villes que la télévision ne montre jamais : un vieux quartier d'esclaves et une ville bâtie sur la boue."
  },
  heritiers: {
    when: "1980-1999", place: "Salvador, Recife", title: "Des tambours et des crabes",
    here: "Recife, début des années 1990. Une étude vient de classer la ville parmi les pires où vivre au monde. Au bord de la mangrove, des jeunes plantent une image : une antenne parabolique dans la boue.", open: "olodum",
    story: [
      {h: "Salvador bat plus fort"},
      {p: "En 1974, un bloc de carnaval, Ilê Aiyê, avait choisi de ne défiler qu'avec des Noirs, pour dire leur beauté. Les journaux avaient crié au scandale. Ils répondent par une chanson : quel est ce groupe ? C'est le monde noir que nous venons vous montrer.", pic: "ile"},
      {p: "À partir des années 1980, le groupe Olodum, dans le vieux quartier du Pelourinho, invente avec Neguinho do Samba un mélange de samba et de reggae. Des dizaines de tambours, un seul corps. Paul Simon les enregistre en 1990, et Michael Jackson vient tourner un clip avec eux en 1996. Le Pelourinho tient son nom du poteau où l'on fouettait les esclaves. Les tambours y répètent le mardi soir, et les pavés tremblent."},
      {p: "Carlinhos Brown, un voisin du quartier de Candeal, a pris son nom à James Brown et à un militant noir. Avec ses Timbalada, il peint les corps en blanc. Avec l'argent des concerts, il fait construire des maisons, une école de musique et des égouts dans sa rue.", pic: "brown"},
      {h: "Le sauvetage de Tom Zé"},
      {p: "David Byrne, le chanteur des Talking Heads, fouille chez un disquaire de Rio. Il achète Estudando o Samba, à cause de la pochette, un fil barbelé. Il l'écoute, n'en revient pas, et cherche l'auteur partout. En 1990, il publie Tom Zé aux États-Unis. La station-service attendra. À New York, des critiques découvrent un monsieur de 54 ans qui joue de la perceuse avec un sourire d'enfant. Il devient l'un des musiciens les plus aimés des amateurs de rock étrange.", pic: "byrne"},
      {h: "L'homme-crabe"},
      {who: "Chico Science", role: "Un pied dans la boue, une antenne au ciel", pic: "science", p: "Avec Nação Zumbi, il met ensemble les gros tambours du maracatu, une danse de rois africains, le hip-hop et des guitares lourdes. Son manifeste parle de crabes avec un cerveau. Da Lama ao Caos sort en 1994. En février 1997, il meurt dans un accident de voiture, à 30 ans. Des milliers de personnes suivent le cercueil. Le titre de l'album veut dire : de la boue au chaos. Il porte des lunettes de soleil et un chapeau de paille de pêcheur."},
      {p: "Autour de lui, c'est toute une ville qui se réveille. Mundo Livre S/A, un autre groupe, a écrit le manifeste avec un journaliste, Fred Zero Quatro. On ouvre des bars, on imprime des tee-shirts, on tourne des films. Recife n'est pas devenue riche. Elle est devenue fière, ce qui aide."},
      {p: "Marisa Monte, Arnaldo Antunes et Carlinhos Brown font la même chose en version pop, et vendent des millions de disques sous le nom de Tribalistas. Rio, São Paulo et Salvador chantent enfin ensemble. Leur chanson Já sei namorar passe jusque dans les supermarchés.", pic: "marisa"},
      {note: "La mangrove", p: "C'est une forêt qui pousse dans l'eau salée. Ça sent mauvais et ça grouille de vie. Recife est construite dessus. Pour ces musiciens, une ville pauvre est exactement pareille. Le crabe, lui, avance de travers, et il avance quand même."}
    ],
    keep: ["Bahia et Recife font ce que faisait la Tropicália : avaler le monde sans perdre leurs tambours.", "Un disque oublié peut changer une vie, si la bonne personne le trouve."],
    next: "Un pays qui a mis ses musiciens en prison les regarde maintenant vieillir avec tendresse. Il lui reste à faire une chose que personne n'aurait osé écrire dans une chanson. Un nouveau président, ancien ouvrier, téléphone à l'un des deux prisonniers de 1968."
  },
  aujourdhui: {
    when: "Depuis 2000", place: "Brasília, São Paulo, Salvador", title: "Monsieur le ministre a une guitare",
    here: "Nous y sommes. Janvier 2003. Trente-quatre ans après sa cellule, Gilberto Gil, avec ses dreadlocks et son costume, devient ministre de la Culture du Brésil.", open: "metameta",
    story: [
      {h: "Le prisonnier au gouvernement"},
      {who: "Gilberto Gil", role: "Ministre pendant cinq ans", pic: "ministre", p: "Il continue de donner des concerts. À l'ONU, il fait danser le secrétaire général, Kofi Annan, qui joue des percussions à côté de lui. Il défend le partage de la musique sur Internet et la culture des quartiers pauvres. Il ouvre des centaines de petits studios dans des quartiers oubliés, avec un ordinateur, une caméra et une connexion. Il appelle cela un massage doux sur le corps du pays."},
      {p: "En 2006, Os Mutantes remontent sur scène à Londres, sans Rita Lee. Dans la salle, des musiciens américains connaissent les paroles par cœur. Depuis des années, Beck, Kurt Cobain et David Byrne racontaient partout que l'avenir avait déjà eu lieu, à São Paulo, vers 1968.", pic: "mutantes2"},
      {h: "La femme de la fin du monde"},
      {p: "Elza Soares a grandi dans la faim. Un jour, à la radio, on lui avait demandé en riant de quelle planète elle venait. Elle avait répondu : de la planète Faim. À 85 ans, en 2015, elle sort un disque de rock furieux, A Mulher do Fim do Mundo. Elle chante assise, le dos abîmé, et rien n'est plus fort. Elle meurt en janvier 2022. Le disque parle de femmes battues, de carnaval et de survie. Elle a perdu des enfants, un mari, presque tout. Elle n'a pas perdu l'envie de recommencer.", pic: "elza"},
      {p: "Les musiciens de São Paulo qui l'entourent, comme Metá Metá, jouent les dieux africains comme du punk. Saxophone, guitare et voix : ils sont trois, et font le bruit d'une foule en colère."},
      {h: "Les petits-enfants"},
      {p: "À Goiânia, les Boogarins ont enregistré leur premier disque à la maison. On les invite aussitôt aux États-Unis. Leurs guitares nagent sous l'eau, comme celles des Mutantes. Ils avaient posté leurs chansons sans prévenir personne.", pic: "boogarins"},
      {p: "Luedji Luna, de Salvador, chante d'une voix douce la vie des femmes noires. BaianaSystem fait sauter tout le carnaval avec une petite guitare et d'énormes basses. On danse, et l'on se rend compte après coup que l'on vient d'écouter un cours d'histoire.", pic: "luedji"},
      {p: "À São Paulo, une chanteuse, Céu, mêle la samba, le dub et l'électronique sans hausser le ton. Un collectif, Bixiga 70, rejoue l'afrobeat de Lagos dans un vieux quartier italien. Personne ne se demande plus si une guitare électrique est brésilienne."},
      {h: "Les adieux"},
      {p: "Gal Costa meurt en novembre 2022, Rita Lee en mai 2023. Caetano et Gil, plus de 80 ans, remplissent encore des stades. En 2025, Gil commence sa grande tournée d'adieu, et trois générations chantent avec lui."},
      {note: "Et le funk de Rio ?", p: "Celui qu'on entend dans les soirées du monde entier, avec ses basses énormes, est né des mêmes gymnases que Black Rio. Dans les années 1990, on y a remplacé James Brown par des boîtes à rythmes. Tout le monde le dansait déjà, bien avant que l'on songe à demander si c'était de la culture."}
    ],
    keep: ["Ceux qu'on arrêtait en 1968 sont devenus la fierté du pays.", "Leur recette reste ouverte : prends tout, n'aie pas honte, et danse dessus."]
  }
};
