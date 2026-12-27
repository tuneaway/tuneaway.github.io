/* Tropicália & Samba-Funk, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Tropicália, Caetano Veloso, Gilberto Gil, Os Mutantes, Gal Costa, Tom Zé, Hélio Oiticica, Novos Baianos, Jorge Ben Jor, Tim Maia, Raul Seixas, Secos & Molhados, Chico Science, Olodum, Ilê Aiyê, Elza Soares, Rita Lee, BaianaSystem. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  bahia: {
    when: "1942-1966", place: "Salvador de Bahia", title: "La ville aux cent tambours",
    here: "Salvador de Bahia, au début des années 1960. L'air sent l'huile de palme et la mer. Dans une église on chante une messe, et dans la maison d'à côté on frappe des tambours pour des dieux venus d'Afrique.",
    story: [
      {h: "Des enfants de la radio"},
      {p: "À la radio, Dorival Caymmi chante les pêcheurs et les filles de Bahia. Toute une génération grandit avec cette voix grave.", pic: "caymmi"},
      {p: "Il y a aussi Luiz Gonzaga, avec son chapeau de cuir et son accordéon. Il raconte la sécheresse du Nordeste et les familles obligées de partir. Un petit garçon, Gilberto Gil, veut le même accordéon.", pic: "gonzaga"},
      {who: "Caetano Veloso et Gilberto Gil", role: "Ils se rencontrent en 1963", pic: "caetano", p: "L'un veut faire du cinéma, l'autre étudie la gestion. Caetano a vu Gil à la télévision, et sa mère l'appelait devant l'écran pour lui montrer ce Noir qu'il aimait tant. Ils deviennent inséparables. Autour d'eux, il y a Gal, Tom Zé, et Maria Bethânia, la petite sœur."},
      {h: "Une ville en avance"},
      {p: "L'architecte Lina Bo Bardi, venue d'Italie, expose dans un musée moderne des lampes fabriquées avec des boîtes de conserve par des gens pauvres. L'université invite des compositeurs d'avant-garde. Pour ces étudiants, le populaire et le bizarre vont ensemble.", pic: "lina"},
      {p: "En 1965, Maria Bethânia, 18 ans, part remplacer une chanteuse dans un spectacle à Rio. Elle chante un oiseau de proie du Nordeste, et la salle se lève. Son frère Caetano l'accompagne pour veiller sur elle. Il ne rentrera pas. L'année précédente, à Salvador, ils avaient monté ensemble un spectacle, Nous, par exemple, avec Gilberto Gil, Gal Costa et Tom Zé. Des inconnus sur la scène d'un théâtre tout neuf. Trois ans plus tard, tout le Brésil connaîtra leurs noms, et l'armée aussi.", pic: "bethania"},
      {note: "Le 1er avril 1964", p: "L'armée prend le pouvoir. Au début, beaucoup croient que cela durera quelques mois. Cela durera vingt et un ans, soit toute la jeunesse de nos chanteurs."}
    ],
    keep: ["À Bahia, l'Afrique, l'Église, l'accordéon et l'art moderne vivent dans les mêmes rues.", "Les amis partent pour Rio et São Paulo. Dans leurs valises, il y a déjà tout ce mélange."]
  },
  explosion: {
    when: "1967-1968", place: "São Paulo", title: "Il est interdit d'interdire",
    here: "São Paulo, juillet 1967. Quelques centaines de personnes défilent, banderole en tête. Elles ne protestent pas contre la dictature. Elles protestent contre la guitare électrique.",
    story: [
      {h: "Tout manger"},
      {p: "Pour ces manifestants, la guitare électrique, c'est l'Amérique qui envahit le Brésil. Caetano et Gil pensent autrement. Ils ont lu un poète des années 1920, Oswald de Andrade, qui proposait d'imiter les cannibales : avaler ce qui vient d'ailleurs, le digérer, et en faire du brésilien."},
      {p: "En octobre 1967, au grand festival de la télévision, Gil chante Domingo no Parque, une histoire de meurtre un dimanche, avec un arc musical de Bahia et un groupe de rock.", pic: "gil"},
      {who: "Os Mutantes", role: "Trois adolescents déguisés", pic: "mutantes", p: "Rita Lee et les frères Baptista ont autour de 18 ans. Un troisième frère fabrique leurs guitares et leurs effets à la maison, avec ce qu'il trouve. Ils ont utilisé une bombe d'insecticide pour imiter un son de cymbale. Des années plus tard, Kurt Cobain écrira à Arnaldo Baptista pour lui dire son admiration."},
      {p: "Le mot Tropicália vient d'une œuvre d'Hélio Oiticica : un labyrinthe avec du sable, des plantes, des perroquets et, tout au fond, une télévision allumée.", pic: "oiticica"},
      {h: "Les tomates"},
      {p: "En septembre 1968, Caetano monte sur une scène d'étudiants, en plastique vert et noir, et chante qu'il est interdit d'interdire. On lui jette des œufs et des tomates. Il s'arrête et leur crie dessus : si vous êtes en politique comme en musique, nous sommes fichus. Le discours est sorti sur disque. Dehors, la censure lit toutes les paroles. Dedans, la jeunesse de gauche le trouve trop américain. Les tropicalistes ont réussi à fâcher tout le monde à la fois."},
      {note: "Deux colères à la fois", p: "La gauche les trouve trop américains. Les militaires les trouvent dangereux. Il n'y a presque personne pour les défendre, sauf ceux qui dansent."}
    ],
    keep: ["La Tropicália avale tout : samba, Beatles, poésie, publicité, kitsch. Et cela devient très brésilien.", "Le 13 décembre 1968, le régime se durcit. Le rire va coûter cher."]
  },
  exil: {
    when: "1969-1972", place: "Londres, Rio", title: "Il fait froid à Londres",
    here: "São Paulo, 27 décembre 1968, au petit matin. Des policiers sonnent chez Caetano Veloso et chez Gilberto Gil. On leur demande de les suivre. On ne leur dit pas pourquoi.",
    story: [
      {h: "Prisonniers"},
      {p: "Un animateur a raconté qu'ils s'étaient moqués de l'hymne national. C'est faux. Ils passent des semaines en cellule. On leur coupe les cheveux. Gil demande une guitare et compose. Dans une autre prison, Caetano voit dans un magazine les premières photos de la Terre prises depuis l'espace. Il en fera l'une de ses plus belles chansons, Terra."},
      {p: "Dehors, les chars ont déjà roulé dans les avenues de Rio.", pic: "chars"},
      {p: "En juillet 1969, on leur permet un concert à Salvador, pour payer leurs billets d'avion. Ils quittent le pays."},
      {h: "La maison de Chelsea"},
      {p: "À Londres, Gil découvre le reggae, Pink Floyd et le festival de l'île de Wight, où il joue. Caetano, lui, a le mal du pays. Il écrit en anglais des chansons tristes, avec des morceaux de portugais dedans.", pic: "gil72"},
      {who: "Gal Costa", role: "Celle qui est restée", pic: "gal", p: "Au Brésil, c'est elle qui porte le mouvement. Elle passe du murmure au cri, avec une guitare saturée derrière. Chaque soir, en 1971, la jeunesse de Rio vient l'écouter comme on va prendre des nouvelles des absents."},
      {p: "Le poète Torquato Neto, qui écrivait leurs mots, se suicide en 1972, le lendemain de ses 28 ans.", pic: "torquato"},
      {h: "Une équipe de football"},
      {p: "Les Novos Baianos vivent à dix ou douze dans un appartement, puis dans une ferme près de Rio. On fait de la musique, des enfants et du football. João Gilberto vient les voir et leur conseille de regarder du côté de la vieille samba. Résultat : Acabou Chorare, en 1972, souvent élu meilleur disque brésilien.", pic: "novos"},
      {note: "Le retour", p: "Caetano et Gil rentrent en 1972. Ils ne chanteront plus jamais tout à fait la même chose."}
    ],
    keep: ["La dictature envoie les chanteurs en exil, et ils en reviennent avec le monde dans les oreilles.", "Pendant ce temps, dans les banlieues de Rio, une autre jeunesse se met à danser sur la soul."]
  },
  sambafunk: {
    when: "1973-1979", place: "Rio, zone nord", title: "Black Rio",
    here: "Rio, un samedi soir des années 1970. Dans un gymnase de banlieue, dix mille jeunes Noirs en pantalons larges et chaussures à plateforme dansent sur James Brown. La police prend des notes.",
    story: [
      {h: "La soul arrive par bateau"},
      {who: "Tim Maia", role: "La grosse voix et le mauvais caractère", pic: "timmaia", p: "Parti à New York à 17 ans, il en est expulsé quelques années plus tard, avec la soul dans la tête. Son mélange de funk et de musique du Nordeste fait fureur. En 1974, il entre dans une secte qui attend des soucoupes volantes, arrête l'alcool et enregistre deux disques à sa gloire. Il en sort, dégoûté, et cherche à faire oublier ces disques. Ce sont aujourd'hui les plus recherchés."},
      {p: "Jorge Ben, avec le Trio Mocotó, gratte sa guitare de façon unique. En 1974, il fait un album sur l'alchimie. En 1976, il branche tout et sort África Brasil, avec une chanson sur un footballeur, Ponta de Lança Africano. Rod Stewart lui a emprunté un refrain, l'a reconnu et a donné l'argent à l'Unicef.", pic: "benjor"},
      {h: "Les fous"},
      {p: "Secos & Molhados chante des poèmes, visages peints et torses nus. Leur premier disque, en 1973, se vend à une vitesse jamais vue. La voix très aiguë de Ney Matogrosso trouble les généraux autant que les familles.", pic: "ney"},
      {p: "Raul Seixas mélange Elvis et l'accordéon, et rêve d'une société alternative. On l'arrête aussi.", pic: "raul"},
      {p: "Chaque texte passe devant des censeurs, qui tapent leur avis à la machine.", pic: "censure"},
      {p: "Tom Zé fait de la musique avec des cireuses et des ciseaux. Plus personne ne l'écoute. Il pense retourner travailler dans la station-service d'un neveu.", pic: "tomze"},
      {note: "Samba plus funk", p: "La basse et la batterie viennent d'Amérique, les percussions et le balancement de Rio. Entre les deux, il y a un tout petit retard, et c'est lui qui fait bouger les hanches."}
    ],
    keep: ["Le funk américain devient brésilien, et une jeunesse noire se montre avec fierté.", "Dans le nord-est du pays, les tambours préparent leur retour."]
  },
  heritiers: {
    when: "1980-1999", place: "Salvador, Recife", title: "Des tambours et des crabes",
    here: "Recife, début des années 1990. Une étude vient de classer la ville parmi les pires où vivre au monde. Au bord de la mangrove, des jeunes plantent une image : une antenne parabolique dans la boue.",
    story: [
      {h: "Salvador bat plus fort"},
      {p: "En 1974, un bloc de carnaval, Ilê Aiyê, avait choisi de ne défiler qu'avec des Noirs, pour dire leur beauté. Les journaux avaient crié au scandale.", pic: "ile"},
      {p: "À partir des années 1980, le groupe Olodum, dans le vieux quartier du Pelourinho, invente avec Neguinho do Samba un mélange de samba et de reggae. Des dizaines de tambours, un seul corps. Paul Simon les enregistre en 1990, et Michael Jackson vient tourner un clip avec eux en 1996.", pic: "olodum"},
      {h: "Le sauvetage de Tom Zé"},
      {p: "David Byrne, le chanteur des Talking Heads, fouille chez un disquaire de Rio. Il achète Estudando o Samba, à cause de la pochette, un fil barbelé. Il l'écoute, n'en revient pas, et cherche l'auteur partout. En 1990, il publie Tom Zé aux États-Unis. La station-service attendra.", pic: "byrne"},
      {h: "L'homme-crabe"},
      {who: "Chico Science", role: "Un pied dans la boue, une antenne au ciel", pic: "science", p: "Avec Nação Zumbi, il met ensemble les gros tambours du maracatu, une danse de rois africains, le hip-hop et des guitares lourdes. Son manifeste parle de crabes avec un cerveau. Da Lama ao Caos sort en 1994. En février 1997, il meurt dans un accident de voiture, à 30 ans. Des milliers de personnes suivent le cercueil."},
      {p: "Marisa Monte, Arnaldo Antunes et Carlinhos Brown font la même chose en version pop, et vendent des millions de disques sous le nom de Tribalistas. Rio, São Paulo et Salvador chantent enfin ensemble.", pic: "marisa"},
      {note: "La mangrove", p: "C'est une forêt qui pousse dans l'eau salée. Ça sent mauvais et ça grouille de vie. Recife est construite dessus. Pour ces musiciens, une ville pauvre est exactement pareille."}
    ],
    keep: ["Bahia et Recife font ce que faisait la Tropicália : avaler le monde sans perdre leurs tambours.", "Un disque oublié peut changer une vie, si la bonne personne le trouve."]
  },
  aujourdhui: {
    when: "Depuis 2000", place: "Brasília, São Paulo, Salvador", title: "Monsieur le ministre a une guitare",
    here: "Nous y sommes. Janvier 2003. Trente-quatre ans après sa cellule, Gilberto Gil, avec ses dreadlocks et son costume, devient ministre de la Culture du Brésil.",
    story: [
      {h: "Le prisonnier au gouvernement"},
      {who: "Gilberto Gil", role: "Ministre pendant cinq ans", pic: "ministre", p: "Il continue de donner des concerts. À l'ONU, il fait danser le secrétaire général, Kofi Annan, qui joue des percussions à côté de lui. Il défend le partage de la musique sur Internet et la culture des quartiers pauvres."},
      {p: "En 2006, Os Mutantes remontent sur scène à Londres, sans Rita Lee. Dans la salle, des musiciens américains connaissent les paroles par cœur.", pic: "mutantes2"},
      {h: "La femme de la fin du monde"},
      {p: "Elza Soares a grandi dans la faim. Un jour, à la radio, on lui avait demandé en riant de quelle planète elle venait. Elle avait répondu : de la planète Faim. À 85 ans, en 2015, elle sort un disque de rock furieux, A Mulher do Fim do Mundo. Elle chante assise, le dos abîmé, et rien n'est plus fort. Elle meurt en janvier 2022.", pic: "elza"},
      {p: "Les musiciens de São Paulo qui l'entourent, comme Metá Metá, jouent les dieux africains comme du punk.", pic: "metameta"},
      {h: "Les petits-enfants"},
      {p: "À Goiânia, les Boogarins ont enregistré leur premier disque à la maison. On les invite aussitôt aux États-Unis.", pic: "boogarins"},
      {p: "Luedji Luna, de Salvador, chante d'une voix douce la vie des femmes noires. BaianaSystem fait sauter tout le carnaval avec une petite guitare et d'énormes basses.", pic: "luedji"},
      {h: "Les adieux"},
      {p: "Gal Costa meurt en novembre 2022, Rita Lee en mai 2023. Caetano et Gil, plus de 80 ans, remplissent encore des stades."},
      {note: "Et le funk de Rio ?", p: "Celui qu'on entend dans les soirées du monde entier, avec ses basses énormes, est né des mêmes gymnases que Black Rio. Dans les années 1990, on y a remplacé James Brown par des boîtes à rythmes."}
    ],
    keep: ["Ceux qu'on arrêtait en 1968 sont devenus la fierté du pays.", "Leur recette reste ouverte : prends tout, n'aie pas honte, et danse dessus."]
  }
};
