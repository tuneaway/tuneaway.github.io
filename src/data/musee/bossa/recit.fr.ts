/* Bossa Nova, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Pelo Telefone, Carmen Miranda, Aquarela do Brasil, João Gilberto, Antônio Carlos Jobim, Vinicius de Moraes, Black Orpheus, The Girl from Ipanema, Getz/Gilberto, Astrud Gilberto, Elis Regina, Chico Buarque, Elis & Tom, Bebel Gilberto, Sérgio Mendes. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  samba: {
    when: "1917-1945", place: "Rio de Janeiro", title: "Avant le silence, le tambour",
    here: "Rio de Janeiro, 1917. Le carnaval approche. Dans la rue, tout le monde chante la même chanson, une histoire de téléphone. Elle s'appelle Pelo Telefone.",
    story: [
      {h: "La musique qu'on cachait"},
      {p: "Le titre est signé Donga, mais il est né en groupe, chez Tia Ciata, une femme venue de Bahia. Dans sa maison, on prie les dieux africains, on cuisine et on danse. La police surveille ces tambours. Le mot samba est imprimé sur l'étiquette du disque, et la porte s'ouvre."},
      {p: "Avant cela, une femme avait déjà tout bousculé. Chiquinha Gonzaga quitte son mari, gagne sa vie au piano et compose, en 1899, la première marche écrite pour le carnaval. Au xixe siècle, une femme seule qui vit de sa musique, c'est un scandale.", pic: "gonzaga"},
      {h: "La radio et le rêve"},
      {p: "Dans les années 1930, la radio diffuse la samba dans tout le pays. Noel Rosa, étudiant en médecine maigre et malade, écrit des centaines de chansons drôles et amères. Il meurt à 26 ans.", pic: "rosa"},
      {who: "Carmen Miranda", role: "Des fruits sur la tête", pic: "carmen", p: "Née au Portugal, vedette à Rio, elle part pour les États-Unis en 1939. Hollywood l'adore et l'enferme dans un personnage : la Brésilienne au chapeau de bananes. À un moment, c'est l'une des femmes les mieux payées du pays. Quand elle rentre chanter à Rio, une partie du public la trouve trop américaine."},
      {p: "La même année, Ary Barroso, coincé chez lui par un orage, écrit Aquarela do Brasil. Walt Disney l'entend et la met dans un dessin animé. Des millions d'enfants découvrent le Brésil avec un perroquet.", pic: "barroso"},
      {note: "Une musique et une politique", p: "Le président Getúlio Vargas, qui gouverne seul à partir de 1937, encourage une samba fière et joyeuse. La musique qu'on pourchassait vingt ans plus tôt devient l'image officielle du pays."}
    ],
    keep: ["La samba, née dans les quartiers noirs de Rio, devient la musique de tout le Brésil.", "Elle est grande, joyeuse et bruyante. De jeunes gens vont avoir envie de fermer la fenêtre."]
  },
  chambre: {
    when: "1946-1959", place: "Rio, Diamantina", title: "Huit mois dans une salle de bains",
    here: "1955, dans une petite ville du Minas Gerais. Un jeune homme sans travail habite chez sa sœur. Il s'enferme toute la journée dans la salle de bains avec sa guitare. La famille s'inquiète.",
    story: [
      {h: "L'écho du carrelage"},
      {who: "João Gilberto", role: "Il cherche le plus petit son possible", pic: "joao", p: "Dans cette pièce, le carrelage renvoie chaque note. Il découvre qu'en chantant sans force et sans trembler, il peut avancer ou retarder la phrase pendant que la guitare garde le rythme. Son pouce joue le tambour grave de la samba, ses doigts les accords. Tout un orchestre de carnaval, dans une main."},
      {h: "Des appartements face à la mer"},
      {p: "À Copacabana, des jeunes de bonne famille écoutent du jazz américain. Dans un petit bar, le pianiste Johnny Alf leur montre des accords inattendus. Beaucoup l'appelleront le vrai père de la bossa.", pic: "alf"},
      {p: "On se retrouve le soir chez Nara Leão, une lycéenne, dans l'appartement de ses parents. Il faut jouer doucement, à cause des voisins. Cette contrainte aussi fait partie du style.", pic: "nara"},
      {p: "Le pays a confiance. Le président Juscelino Kubitschek promet cinquante ans de progrès en cinq ans et fait bâtir une capitale en plein désert vert, Brasília.", pic: "presidentjk"},
      {h: "Le mot nouveau"},
      {p: "Vinicius de Moraes est diplomate et poète. Tom Jobim est un pianiste qui travaille la nuit pour payer son loyer. Ils écrivent Chega de Saudade. En août 1958, João Gilberto l'enregistre. La chanson dure moins de deux minutes. On demande dans les magasins qui est ce chanteur sans voix.", pic: "vinicius"},
      {p: "En 1959, le film Orfeu Negro, tourné à Rio par un Français, gagne la Palme d'or à Cannes. Des millions de gens entendent les chansons de Jobim et de Luiz Bonfá.", pic: "orfeu"},
      {note: "Bossa nova, ça veut dire quoi ?", p: "Bossa, en argot de Rio, c'est le talent, le petit truc en plus. Nova, c'est nouvelle. La nouvelle façon de faire, en somme."}
    ],
    keep: ["João Gilberto réduit la samba à une voix et une guitare, et l'effet est immense.", "Le Brésil est optimiste. Les musiciens américains tendent l'oreille."]
  },
  ipanema: {
    when: "1960-1966", place: "Ipanema et New York", title: "Elle passe, et le monde se retourne",
    here: "Ipanema, 1962. Deux hommes boivent une bière à la terrasse d'un café. Une adolescente passe, comme tous les jours, pour aller à la plage. Ils ne lui parlent pas. Ils écrivent une chanson.",
    story: [
      {h: "La fille d'Ipanema"},
      {p: "Elle s'appelle Helô Pinheiro et elle a 17 ans environ. Tom Jobim et Vinicius de Moraes ne lui avoueront la vérité que des années plus tard. La chanson parle d'elle, mais surtout de celui qui regarde passer la beauté et sait qu'elle ne s'arrêtera pas.", pic: "helo"},
      {p: "Le 21 novembre 1962, les jeunes de Rio jouent au Carnegie Hall, à New York. Le son est mauvais, certains sont morts de peur. Mais les jazzmen sont dans la salle.", pic: "carnegie"},
      {h: "Une voix par hasard"},
      {who: "Astrud Gilberto", role: "Elle n'était pas chanteuse de métier", pic: "astrud", p: "En mars 1963, le saxophoniste Stan Getz enregistre à New York avec João Gilberto. Il faudrait quelqu'un pour chanter en anglais. Astrud, l'épouse de João, le parle un peu. Elle chante droit, presque comme on parle. Sa voix fait vendre des millions de disques. Elle touche 120 dollars, le tarif d'une séance."},
      {p: "En 1965, l'album Getz/Gilberto est élu disque de l'année aux Grammy Awards, l'année où les Beatles sont partout.", pic: "getz"},
      {p: "Sérgio Mendes, resté aux États-Unis, ajoute des chœurs et un piano qui saute. En 1966, Mas Que Nada, chantée en portugais, entre dans les classements américains.", pic: "mendes"},
      {h: "La fête est finie"},
      {p: "Au Brésil, le 1er avril 1964, l'armée prend le pouvoir. Chanter la mer, le sourire et la fleur devient difficile. Nara Leão, la muse des appartements, se met à chanter la pauvreté du Nordeste. La fête est finie, pas la chanson."},
      {note: "Un accord de plus", p: "Écoute l'accompagnement d'une bossa. Les accords ont presque toujours une ou deux notes de trop, qui frottent un peu. C'est elles qui donnent cette impression de bonheur légèrement triste."}
    ],
    keep: ["En deux ans, la bossa nova devient mondiale, portée par une voix payée 120 dollars.", "Au même moment, une dictature s'installe au Brésil. La douceur va devoir changer de ton."]
  },
  dictature: {
    when: "1967-1979", place: "Rio, São Paulo, Los Angeles", title: "Chanter entre les lignes",
    here: "Rio, 1968. Cent mille personnes marchent en silence contre la dictature. Des chanteurs sont au premier rang. En décembre, le régime supprime presque toutes les libertés.",
    story: [
      {h: "Le jeu du chat et du censeur"},
      {who: "Chico Buarque", role: "Il cache ses mots dans les mots", pic: "chico", p: "Chaque chanson doit passer devant la censure. En 1970, il fait valider Apesar de você, malgré toi, une dispute d'amoureux. Tout le pays comprend que le toi est le général au pouvoir. L'armée s'en aperçoit et fait détruire les disques. Il prend alors un faux nom, Julinho da Adelaide, pour continuer."},
      {p: "On le voit ici dans la grande marche de juin 1968.", pic: "marche"},
      {p: "Vinicius de Moraes est chassé de la diplomatie : trop de whisky, trop de chansons. Il s'en va chanter dans les universités avec un jeune guitariste, Toquinho.", pic: "toquinho"},
      {h: "La petite et le maître"},
      {p: "Elis Regina mesure un mètre cinquante-trois et chante comme une tempête. En 1974, elle retrouve Tom Jobim à Los Angeles. Il se méfie, elle aussi. Ils enregistrent Águas de Março, une liste de choses emportées par la pluie : un bâton, une pierre, la fin du chemin. À la fin, on les entend rire.", pic: "elis"},
      {p: "Milton Nascimento, venu du Minas Gerais, mêle la bossa aux Beatles et aux chants d'église.", pic: "milton"},
      {p: "Jorge Ben gratte sa guitare comme un tambour et invente presque un genre à lui seul.", pic: "jorge"},
      {p: "Joyce Moreno chante à la première personne, au féminin. À 19 ans, on l'avait accusée d'être vulgaire pour ça. Dans les années 1990, des DJ de Londres et de Tokyo se disputeront ses disques, et Feminina fera danser des clubs entiers.", pic: "joyce"},
      {note: "Sinatra au téléphone", p: "En 1967, Frank Sinatra, la plus grande vedette américaine, appelle Tom Jobim dans son bar habituel pour lui proposer un disque. Il dira qu'il n'avait jamais chanté aussi doucement."}
    ],
    keep: ["Sous la censure, les chansons d'amour apprennent à dire autre chose.", "La bossa se dissout dans une musique plus large, que les Brésiliens appellent MPB."]
  },
  retour: {
    when: "1980-1999", place: "Rio de Janeiro", title: "La musique de papa ?",
    here: "Rio, janvier 1985. Plus d'un million de personnes piétinent dans la boue pour le premier festival Rock in Rio. La dictature vit ses dernières semaines.",
    story: [
      {h: "Les adieux"},
      {p: "En juillet 1980, Vinicius de Moraes meurt dans sa baignoire, où il aimait écrire. En janvier 1982, Elis Regina s'éteint à 36 ans. Des dizaines de milliers de personnes la pleurent dans la rue. Sa version de O Bêbado e a Equilibrista avait accompagné le retour des exilés."},
      {h: "Le rock d'abord"},
      {p: "Des foules immenses réclament le droit de voter. Les jeunes veulent des guitares électriques. La bossa nova paraît vieille, un peu bourgeoise, bonne pour les halls d'hôtel.", pic: "direct"},
      {who: "Cazuza", role: "Un rockeur qui finit en bossa", pic: "cazuza", p: "Chanteur de rock insolent, il annonce en 1989 qu'il a le sida, ce que presque aucune célébrité brésilienne n'ose dire. L'un de ses derniers succès, Faz Parte do Meu Show, est une bossa pure, chantée d'une voix fragile. Il meurt en 1990, à 32 ans."},
      {p: "Djavan, Ivan Lins et d'autres emmènent ces harmonies vers la pop. Des vedettes américaines du jazz et du R&B reprennent leurs chansons.", pic: "djavan"},
      {p: "Marisa Monte fait le lien entre les vieux sambistes et sa génération, avec une voix formée à l'opéra.", pic: "marisa"},
      {h: "Le maestro s'en va"},
      {p: "Tom Jobim est mort à New York en décembre 1994. À Rio, le cortège traverse la ville au ralenti. L'aéroport international porte aujourd'hui son nom. On arrive au Brésil par Jobim. On croyait sa musique endormie dans les salons d'hôtel. Il suffit pourtant d'une guitare, d'une voix basse et de silence autour pour qu'elle redevienne neuve.", pic: "piano"},
      {note: "Et João Gilberto ?", p: "Il vit presque reclus. Il commande ses repas par téléphone, joue la nuit et quitte la scène si la climatisation fait du bruit. Quand il chante enfin, trois mille personnes n'osent plus tousser."}
    ],
    keep: ["Le Brésil retrouve la démocratie en chantant du rock, et la bossa passe pour une musique de parents.", "Elle attend. À l'étranger, des DJ fouillent déjà les vieux vinyles."]
  },
  aujourdhui: {
    when: "Depuis 2000", place: "New York, Rio, ton téléphone", title: "Le murmure ne meurt pas",
    here: "Nous y sommes. Le 5 août 2016, au stade Maracanã, l'ouverture des Jeux olympiques. La mannequin Gisele Bündchen traverse le terrain immense, toute seule. Au piano, le petit-fils de Tom Jobim joue La Fille d'Ipanema.",
    story: [
      {h: "La fille de João"},
      {who: "Bebel Gilberto", role: "Le murmure et la machine", pic: "bebel", p: "Son père est João Gilberto, sa mère la chanteuse Miúcha, son oncle Chico Buarque. En 2000, Tanto Tempo glisse un peu d'électronique sous la guitare. L'album passe dans les cafés du monde entier et devient l'un des disques brésiliens les plus vendus hors du Brésil."},
      {p: "Seu Jorge a dormi dans la rue avant de devenir acteur et chanteur. Dans un film de 2004, il reprend David Bowie en portugais, à la guitare. Bowie a écrit que ces versions donnaient à ses chansons une beauté nouvelle.", pic: "seujorge"},
      {p: "Sérgio Mendes refait Mas Que Nada avec les Black Eyed Peas en 2006, et une troisième génération danse dessus.", pic: "mendes2"},
      {h: "Silence"},
      {p: "João Gilberto donne son dernier concert en 2008. Il meurt le 6 juillet 2019, à 88 ans. Astrud Gilberto le suit en juin 2023."},
      {p: "Au Brésil, d'autres voix ont pris la suite. Liniker, chanteuse de São Paulo, est en 2022 la première artiste trans à gagner un Latin Grammy.", pic: "liniker"},
      {h: "Elle est partout"},
      {p: "Des adolescents apprennent ces accords sur Internet. Billie Eilish appelle une chanson Billie Bossa Nova. L'Islandaise Laufey fait un succès mondial avec From the Start, une bossa écrite par une fille de 23 ans. Elle joue aussi du violoncelle, et remplit des salles de gens qui n'étaient pas nés à la mort de Jobim. Le murmure de 1958 tient dans un téléphone."},
      {note: "La musique d'ascenseur", p: "On s'est beaucoup moqué de la bossa nova des supermarchés. Essaie de la jouer. La main droite ne s'arrête jamais, la voix n'est jamais là où on l'attend. Ce qui a l'air facile est presque impossible."}
    ],
    keep: ["La bossa nova revient à chaque génération, parce qu'elle va bien avec le silence.", "D'une salle de bains au stade Maracanã, elle n'a jamais eu besoin de monter le son."]
  }
};
