/* Tango & Rock argentin, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Tango, Bandonéon, Carlos Gardel, La cumparsita, Aníbal Troilo, Osvaldo Pugliese, Astor Piazzolla, Nadia Boulanger, Rock argentin, La balsa, Tanguito, Luis Alberto Spinetta, Charly García, Serú Girán, Gustavo Cerati, Guerre des Malouines, Bizarrap. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  port: {
    when: "1880-1916", place: "Buenos Aires, La Boca", title: "Le port des hommes seuls",
    here: "Buenos Aires, 1895. Un bateau de Gênes débarque six cents personnes. Presque que des hommes. Le soir, dans une cour entourée de chambres minuscules, un Napolitain, un Espagnol et le fils d'une esclave essaient de jouer ensemble.",
    story: [
      {h: "Les cours"},
      {p: "En trente ans, des millions d'Européens arrivent. Ils s'entassent dans les conventillos, d'anciennes maisons divisées en chambres. À La Boca, on peint les tôles avec les restes de peinture des bateaux. On compte beaucoup plus d'hommes que de femmes. Pour en inviter une, il faut très bien danser. Alors les hommes s'entraînent entre eux.", pic: "boca"},
      {p: "Le mot tango vient sans doute des Africains de la ville, dont on parle trop peu. Leurs tambours, la habanera de Cuba, la milonga des gauchos et les polkas d'Europe se mélangent dans les bals mal famés."},
      {who: "Le bandonéon", role: "Un orgue pour églises pauvres", pic: "bandoneon", p: "Il a été inventé en Allemagne, pour jouer des cantiques là où l'on n'avait pas d'orgue. Un marin l'aurait échangé contre une bouteille. Soixante et onze boutons, aucune logique, et un son différent quand on tire ou quand on pousse. Il sonne comme quelqu'un qui respire mal. Le tango ralentit pour l'écouter."},
      {h: "Du péché au salon"},
      {p: "Les bonnes familles interdisent cette danse. Mais leurs fils vont dans les bals, puis à Paris. Vers 1912, Paris en est fou : on boit du thé tango, on porte du orange tango, l'archevêque s'énerve. Si Paris l'aime, Buenos Aires peut l'aimer aussi.", pic: "morocha"},
      {p: "El Choclo, l'épi de maïs, est jouée en 1903 dans un restaurant chic. On l'annonce comme une danse créole, pour ne pas faire peur. Le tango entre par la grande porte.", pic: "choclo"},
      {note: "Cabeceo", p: "Au bal, on n'invite pas avec des mots. On cherche un regard de loin, on incline la tête. Si l'autre détourne les yeux, personne n'a rien vu, et l'honneur est sauf."}
    ],
    keep: ["Le tango naît dans un port, entre des gens que tout sépare sauf la solitude.", "Il ne lui manque que des paroles. Un gros garçon du marché couvert va les chanter."]
  },
  gardel: {
    when: "1917-1935", place: "Buenos Aires, Paris, Medellín", title: "Chaque jour, il chante mieux",
    here: "Buenos Aires, 1917. Au théâtre, un chanteur de chansons de campagne tente quelque chose. Il chante un tango triste, du début à la fin : une femme l'a quitté, la guitare est dans l'armoire. Le public ne sait pas s'il doit applaudir. Puis il se lève.",
    story: [
      {h: "Mi noche triste"},
      {who: "Carlos Gardel", role: "Le sourire et la gomina", pic: "une", p: "Officiellement, il est né en Uruguay. Son acte de naissance dit Toulouse, en 1890, père inconnu. Il a grandi près du marché de l'Abasto avec sa mère, repasseuse. Avec lui, le tango descend des pieds à la gorge. Il enregistre des centaines de disques, conquiert Paris et tourne des films à New York, impeccable même au réveil."},
      {p: "Les paroles sont en lunfardo, l'argot des voleurs et des immigrés italiens. On y pleure des mères, des ruelles et des amis morts.", pic: "disque"},
      {p: "Le vieux port change : on construit des ponts et des avenues larges comme des fleuves.", pic: "pont"},
      {h: "La Cumparsita"},
      {p: "À Montevideo, un étudiant en architecture de 18 ans avait écrit une marche pour un carnaval, la petite fanfare. D'autres y mettent des paroles, sans lui demander. Elle devient le tango le plus joué au monde. Il passera sa vie en procès."},
      {p: "Azucena Maizani chante en costume d'homme, chapeau sur l'œil. Personne n'ose rire.", pic: "maizani"},
      {p: "En 1933, le premier film parlant argentin s'appelle, évidemment, Tango.", pic: "film"},
      {h: "Medellín"},
      {p: "Le 24 juin 1935, à l'aéroport de Medellín, en Colombie, deux avions se percutent au sol. Gardel est dans l'un d'eux. Il a 44 ans. À Buenos Aires, des femmes s'évanouissent. Une foule immense suit le cercueil. Sur sa tombe, une statue de bronze tient une cigarette entre les doigts. Des passants la lui allument encore. On dit qu'il chante mieux chaque jour."},
      {note: "Chaque jour il chante mieux", p: "C'est ce que disent les Argentins de Gardel. Il est mort depuis longtemps, et ils ont raison : les vrais amateurs entendent toujours quelque chose de neuf."}
    ],
    keep: ["Gardel invente le tango chanté et meurt au sommet, comme dans un tango.", "La radio et les grands bals prennent le relais. Toute la ville va danser."]
  },
  orchestres: {
    when: "1936-1954", place: "Buenos Aires", title: "L'âge d'or",
    here: "Buenos Aires, un samedi de 1944. Sur la rue Corrientes, on passe d'un orchestre à l'autre en traversant le trottoir. Chaque quartier a son club, chaque club son bal. À minuit, dix mille couples tournent dans le même sens, contre les aiguilles d'une montre.",
    story: [
      {h: "Chacun son orchestre"},
      {who: "Aníbal Troilo", role: "Pichuco, le bandonéon du peuple", pic: "troilo", p: "Il joue les yeux fermés, le menton sur la poitrine. On dirait qu'il s'endort, et la salle pleure. On choisit son orchestre comme un club de football : D'Arienzo pour le rythme, Di Sarli pour l'élégance, Troilo pour les larmes. En 1939, un gamin de 18 ans qui connaît tout son répertoire par cœur vient le supplier de l'embaucher. Il s'appelle Astor Piazzolla."},
      {p: "Sur cette photo de 1944, ils sont presque tous là, les poètes et les musiciens.", pic: "corrientes"},
      {h: "L'œillet rouge"},
      {p: "Osvaldo Pugliese est communiste, et son orchestre est une coopérative où chacun touche sa part. On l'arrête souvent. Ces soirs-là, l'orchestre joue sans pianiste, et l'on pose un œillet rouge sur le piano fermé. Le public comprend.", pic: "pugliese"},
      {h: "Perón"},
      {p: "En 1946, Juan Perón devient président. Sa femme, Evita, fille pauvre et ancienne actrice de radio, est adorée par les ouvriers. Le tango est la musique de ce peuple-là. La loi oblige même les radios à passer une moitié de musique nationale.", pic: "evita"},
      {p: "Nelly Omar chante pour eux, et le paiera quand ils tomberont.", pic: "omar"},
      {p: "Le poète Discépolo avait écrit Cambalache : le XXe siècle est une brocante où l'on pose la Bible contre un chauffe-eau. Plusieurs gouvernements l'ont interdit. Il n'a pas pris une ride. Dans les bals, personne n'invite à voix haute : un regard, un signe de tête, et deux inconnus traversent la piste. Cela s'appelle le cabeceo.", pic: "cambalache"},
      {note: "Trois orchestres, une nuit", p: "On danse par séries de trois ou quatre morceaux, la tanda, avec la même personne. Entre deux, une musique sans rapport vide la piste. Partir au milieu serait une offense."}
    ],
    keep: ["Pendant vingt ans, tout un peuple danse le tango chaque semaine.", "Un musicien de Troilo s'ennuie. Il écrit des notes que l'orchestre efface en riant."]
  },
  piazzolla: {
    when: "1955-1966", place: "Paris, Buenos Aires", title: "Ceci n'est pas du tango",
    here: "Paris, automne 1954. Une vieille dame à lunettes lit des partitions, sans un mot. Elle a formé la moitié des compositeurs du siècle. C'est bien écrit, dit-elle. Mais où êtes-vous là-dedans, monsieur ?",
    story: [
      {h: "La leçon de la rue Ballu"},
      {who: "Astor Piazzolla", role: "Il cache quelque chose", pic: "piazzolla", p: "Il a honte d'avouer qu'il joue du bandonéon dans les cabarets. Nadia Boulanger insiste. Il se met au piano et joue un de ses tangos. Au bout de huit mesures, elle lui prend les mains : voilà Piazzolla, ne le quittez jamais. Il rentre en Argentine en 1955 et monte un octuor avec une guitare électrique."},
      {p: "L'immeuble est toujours là, avec une plaque.", pic: "boulanger"},
      {p: "Les vieux amateurs deviennent fous. On l'insulte à la radio, on le menace dans la rue. Un chauffeur de taxi refuse de le prendre. Il faut dire qu'il n'est pas commode : boxeur amateur, pêcheur de requins, il répond avec les poings."},
      {h: "Adiós Nonino"},
      {p: "En octobre 1959, en tournée, il apprend la mort de son père, qui lui avait offert son premier bandonéon chez un prêteur sur gages de New York. Il s'enferme dans une pièce, en silence, et ressort une demi-heure plus tard avec Adiós Nonino. Il dira qu'il était entouré d'anges."},
      {p: "Son quintette joue debout, comme un groupe de jazz. Le pied sur une chaise, le bandonéon sur le genou, prêt à sauter.", pic: "quintette"},
      {p: "En 1965, l'écrivain Borges lui donne des poèmes. Les deux hommes ne s'apprécient pas beaucoup. Le disque est superbe.", pic: "borges"},
      {h: "Pendant ce temps, les jeunes"},
      {p: "La télévision lance des chanteurs gominés qui sourient tout le temps. Le bal du samedi se vide.", pic: "nouvelle"},
      {p: "Au nord, Mercedes Sosa chante les paysans, avec un poncho et un tambour. On l'appellera la voix de l'Amérique latine.", pic: "sosa"},
      {note: "Un tango pour écouter", p: "Avant Piazzolla, un tango qui ne se danse pas n'avait pas de sens. Il répondait que pour lui, le tango avait toujours été pour les oreilles plutôt que pour les pieds."}
    ],
    keep: ["Piazzolla rend le tango libre, et se fait détester pour cela.", "Dans un bar de la ville, à l'aube, un garçon pauvre cherche une phrase dans les toilettes."]
  },
  rocknacional: {
    when: "1967-1982", place: "Buenos Aires", title: "Construire un radeau",
    here: "Buenos Aires, 2 mai 1967, avant l'aube. Un café près de la place Once. Dans les toilettes, où l'écho est bon, un garçon surnommé Tanguito gratte sa guitare et chante qu'il est très seul et triste dans ce monde abandonné. Un ami ajoute la suite.",
    story: [
      {h: "La Balsa"},
      {p: "Litto Nebbia, 18 ans, termine la chanson : je veux construire un radeau et partir à la dérive. Son groupe, Los Gatos, l'enregistre. Plus de deux cent mille disques. Tout le monde croyait qu'on ne pouvait pas faire de rock en espagnol. Un pays entier vient d'entendre le contraire.", pic: "balsa"},
      {p: "Avant cela, on se retrouvait dans une cave, La Cueva, où la police entrait presque chaque nuit pour couper des cheveux.", pic: "cueva"},
      {p: "Tanguito, lui, ne profite de rien. Drogue, prison, asile. En mai 1972, il s'enfuit de l'hôpital et meurt sous un train. Il avait 26 ans.", pic: "tanguito"},
      {h: "Spinetta"},
      {who: "Luis Alberto Spinetta", role: "El Flaco, le maigre", pic: "spinetta", p: "Avec Almendra, il écrit à 19 ans Muchacha, une berceuse pour sa petite amie. En 1973, il publie Artaud, du nom du poète français. La pochette a une forme impossible, qui n'entre dans aucun bac. Les disquaires protestent. Des millions d'Argentins le tiennent pour le plus beau disque du pays."},
      {p: "Charly García a l'oreille absolue et une moustache à moitié blanche. En septembre 1975, son duo Sui Generis dit adieu à trente mille personnes au Luna Park.", pic: "sui"},
      {h: "La nuit"},
      {p: "Le 24 mars 1976, l'armée prend le pouvoir. Jusqu'à trente mille personnes disparaissent, dont beaucoup d'étudiants. On les enlève la nuit, on les torture, on en jette dans le fleuve.", pic: "junte"},
      {p: "Chaque jeudi, leurs mères tournent en silence sur la place de Mai, un lange blanc noué sur la tête. Dans les concerts, on allume des briquets. C'est souvent le seul endroit où l'on est plusieurs.", pic: "meres"},
      {p: "Avec Serú Girán, Charly García cache la vérité dans les paroles. Les gens ne savent pas toujours ce qu'ils applaudissent. Lui, si."},
      {h: "La guerre"},
      {p: "En avril 1982, la dictature envahit les Malouines, tenues par les Anglais. On interdit la chanson en anglais à la radio. Il faut remplir les programmes : les animateurs sortent les disques qu'on leur interdisait. Le rock argentin est partout. La guerre, elle, est perdue en dix semaines."},
      {note: "Rock nacional", p: "Le nom surprend. C'est une façon de dire : ce rock n'est pas une copie, il est à nous. Il se chante avec l'accent de Buenos Aires et beaucoup de tristesse de tango."}
    ],
    keep: ["Un radeau imaginaire ouvre la voie, puis le rock devient l'abri d'une jeunesse en danger.", "La dictature s'effondre. Trois garçons bien coiffés allument leurs amplis."]
  },
  democratie: {
    when: "1983-2000", place: "Buenos Aires, Mexico, Santiago", title: "Merci, à bientôt, merci pour tout",
    here: "Buenos Aires, 10 décembre 1983. Un président élu entre au palais. Les gens s'embrassent dans la rue sans se connaître. Les caves rouvrent. On a le droit de danser, et on a sept ans de retard.",
    story: [
      {h: "La fête"},
      {p: "Raúl Alfonsín a gagné avec 52 % des voix. Il fait juger les généraux, ce que presque aucun pays n'avait osé.", pic: "vote"},
      {p: "Los Twist se moquent de la police sur un rythme de fête foraine. Charly García part à New York et revient avec Clics Modernos, des boîtes à rythmes et les dinosaures qui vont disparaître.", pic: "twist"},
      {who: "Soda Stereo", role: "Le continent en noir et rouge à lèvres", pic: "soda", p: "Gustavo Cerati, Zeta Bosio et Charly Alberti ont écouté The Police en faisant leurs études. Cheveux dressés, mélodies parfaites. Ils prennent des bus et traversent le Chili, le Pérou, la Colombie, le Mexique. Partout, des foules. Pour la première fois, un groupe est chez lui dans toute l'Amérique latine. En 1997, au stade de River, Cerati termine sur trois mots de remerciement que chaque Argentin peut réciter."},
      {h: "Le rock du quartier"},
      {p: "À l'opposé, Los Redondos refusent la télévision et les maisons de disques. Leur public vient en train de tout le pays, dort dehors, et saute tous ensemble, ce que l'on appelle un pogo. Le plus grand du monde, disent-ils.", pic: "redondos"},
      {p: "Fito Páez, de Rosario, vend un million de copies de L'Amour après l'amour, en 1992. C'est toujours l'album de rock argentin le plus vendu.", pic: "paez"},
      {p: "Los Fabulosos Cadillacs jettent ska, salsa et punk dans Matador.", pic: "cadillacs"},
      {h: "Deux adieux"},
      {p: "Piazzolla est mort en 1992, enfin célébré partout. Pugliese a joué au théâtre Colón en 1985 et salué en disant qu'il venait du peuple."},
      {p: "Une revue de danseurs plus tout jeunes, Tango Argentino, triomphe à Paris puis à Broadway. Des Japonais, des Finlandais, des Berlinois se mettent au tango. Buenos Aires s'y remet aussi.", pic: "tango"},
      {note: "Le théâtre des mères", p: "Beaucoup de concerts de ces années-là commençaient par une chanson pour les disparus. Certaines grand-mères cherchent encore leurs petits-enfants volés, et en retrouvent."}
    ],
    keep: ["La liberté revenue, Soda Stereo unit un continent et Los Redondos un peuple.", "En décembre 2001, les banques ferment leurs portes. On sort les casseroles."]
  },
  aujourdhui: {
    when: "Depuis 2001", place: "Buenos Aires, une chambre, le monde", title: "La chambre et le stade",
    here: "Nous y sommes. Ramos Mejía, banlieue de Buenos Aires. Une chambre, un ordinateur, un garçon en casquette qui ne parle jamais. À côté de lui, quelqu'un chante debout dans un micro. Le lendemain, des centaines de millions de personnes ont vu la chambre.",
    story: [
      {h: "Après la chute"},
      {p: "En 2001, le pays fait faillite et change cinq fois de président en deux semaines. Des musiciens au chômage se retrouvent, montent des orchestres, louent d'anciens garages."},
      {p: "L'orchestre Fernández Fierro joue du tango avec des dreadlocks et la rage de Pugliese.", pic: "fierro"},
      {p: "À Paris, Gotan Project pose le bandonéon sur des basses. Bajofondo fait de même entre Buenos Aires et Montevideo, avec Gustavo Santaolalla, l'homme aux deux Oscars.", pic: "gotan"},
      {p: "Le vieil orgue d'église a encore trouvé un nouveau bal.", pic: "bajo"},
      {h: "Les fantômes"},
      {p: "En mai 2010, après un concert à Caracas, Gustavo Cerati fait une attaque. Il reste quatre ans dans le coma. Des fans chantent sous sa fenêtre. Il meurt en septembre 2014. Spinetta était parti en 2012. Charly, lui, qui a sauté un jour du neuvième étage dans une piscine pour voir, est toujours là.", pic: "cerati"},
      {h: "Une nouvelle vague"},
      {p: "Juana Molina était une comique de télévision très populaire. Elle a tout quitté pour des chansons étranges, faites de boucles et de murmures.", pic: "molina"},
      {p: "À La Plata, El Mató a un Policía Motorizado écrit des refrains simples pour des nuits longues.", pic: "mato"},
      {who: "Bizarrap", role: "Biza, casquette, lunettes, silence", pic: "biza", p: "Il invite un artiste, numérote la séance et publie. La 53, avec Shakira, bat des records en janvier 2023. Le trap argentin est né sur des places publiques, dans des concours de rap où l'on montait sur scène pour l'honneur."},
      {p: "Ca7riel et Paco Amoroso, amis depuis l'école primaire, jouent en 2024 dans un minuscule bureau de radio américain, avec des vestes ridicules et un orchestre fantastique. Le monde entier s'arrête pour regarder.", pic: "catriel"},
      {p: "Nathy Peluso peut chanter un tango, une salsa et un rap dans la même minute, sans changer de chaussures.", pic: "peluso"},
      {note: "Une milonga ce soir ?", p: "Une milonga est aussi le nom du bal. Il y en a tous les soirs à Buenos Aires, et sûrement une près de chez toi. On n'a besoin de personne pour y aller. Il suffit d'un regard."}
    ],
    keep: ["Du conventillo à la chambre d'adolescent, l'Argentine fait de grandes choses dans de petites pièces.", "On y chante toujours la même chose : partir sur un radeau, et regretter la ville."]
  }
};
