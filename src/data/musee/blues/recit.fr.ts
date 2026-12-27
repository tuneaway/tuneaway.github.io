/* Blues, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : W. C. Handy, Mamie Smith, Crazy Blues, Ma Rainey, Bessie Smith, Charley Patton, Dockery Plantation, Robert Johnson, Lead Belly, Alan Lomax, Memphis Minnie, Muddy Waters, Chess Records, Big Mama Thornton, B.B. King, American Folk Blues Festival, Sister Rosetta Tharpe, Mississippi John Hurt, Skip James, Son House, Albert King, Rory Gallagher, Stevie Ray Vaughan, Bonnie Raitt, Junior Kimbrough, Ali Farka Touré, Buddy Guy, The Black Keys, Gary Clark Jr., Christone Ingram, Sinners. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  racines: {
    when: "1903-1929", place: "Le delta du Mississippi", title: "Une musique née dans les champs de coton",
    here: "Le delta du Mississippi, vers 1903. L'esclavage est aboli depuis près de quarante ans, mais les familles noires travaillent toujours la terre des autres.",
    story: [
      {h: "Un inconnu sur un quai de gare"},
      {p: "En 1903, le chef d'orchestre W. C. Handy attend un train à Tutwiler, un village du Mississippi. À côté de lui, un homme joue de la guitare en faisant glisser un couteau sur les cordes. Handy trouve cette musique étrange, et ne l'oublie jamais. Il sera l'un des premiers à écrire des blues sur du papier.", pic: "tutwiler"},
      {p: "Personne n'a inventé le blues un jour précis. Il descend des chants de travail, des appels lancés d'un champ à l'autre et des chants d'église. On y parle d'amour, d'argent qui manque et d'envie de partir.", pic: "handy"},
      {note: "Douze mesures", p: " Presque tous les blues ont la même forme. On chante une phrase, on la répète, puis on y répond. Le tout dure douze mesures, sur trois accords. C'est simple, donc tout le monde peut entrer dans la danse. Le rock s'en servira des milliers de fois."},
      {h: "Le premier disque"},
      {p: "En août 1920, à New York, Mamie Smith enregistre Crazy Blues. Le patron du studio a reçu des menaces : on ne veut pas de chanteuse noire sur disque. Il le sort quand même. En deux mois, il s'en vend 75 000. Les maisons de disques découvrent un public qu'elles ignoraient.", pic: "crazy"},
      {p: "Alors on cherche des voix partout. Ma Rainey, qui chante sous des chapiteaux depuis des années, entre en studio en 1923. On l'appelle la mère du blues.", pic: "rainey"},
      {who: "Bessie Smith", role: "L'impératrice du blues, années 1920", pic: "bessie", p: "Sa voix remplit une salle sans micro. Elle devient l'artiste noire la mieux payée de son époque et voyage dans son propre wagon de chemin de fer, ce qui lui évite les hôtels interdits aux Noirs."},
      {h: "Pendant ce temps, à la campagne"},
      {p: "Les disques montrent surtout des chanteuses de la ville. Mais à la plantation Dockery, un ouvrier agricole nommé Charley Patton fait danser tout le monde, seul avec sa guitare. En 1929, il grave Pony Blues. Autour de lui, des plus jeunes l'écoutent et apprennent.", pic: "patton"}
    ],
    keep: ["Des chants de travail deviennent une chanson de douze mesures, puis un disque en 1920.", "Les chanteuses des villes sont des vedettes. Les guitaristes du Delta, eux, restent presque inconnus."]
  },
  carrefour: {
    when: "Années 1930", place: "Mississippi, Texas, Louisiane", title: "Un homme, une guitare et le diable",
    here: "Nous sommes en 1930. La crise économique ruine le pays et les ventes de disques s'écroulent. Le blues continue sans les studios, le samedi soir.",
    story: [
      {h: "Le samedi soir"},
      {p: "On l'entend dans les juke joints, des cabanes en bois au bord des champs. On y boit, on y joue, on y danse. Le musicien doit couvrir le bruit à lui tout seul. Il tape du pied, frappe sa guitare et fait claquer les cordes graves.", pic: "juke"},
      {who: "Robert Johnson", role: "29 chansons et une légende", pic: "johnson", p: "Jeune, il jouait mal, racontent les anciens. Il disparaît quelque temps, puis revient capable de tout faire : la basse, le rythme et le chant en même temps. On dira qu'il a vendu son âme au diable à un carrefour. La vérité est plus simple : il a énormément travaillé."},
      {p: "Il n'entre en studio que deux fois, en 1936 à San Antonio, puis en 1937 à Dallas. Il laisse vingt-neuf chansons. Il meurt en août 1938, à 27 ans, sans avoir connu le succès. Quelques mois plus tard, on le cherche pour le faire jouer dans la grande salle de Carnegie Hall, à New York. Il est trop tard."},
      {h: "Des micros dans une prison"},
      {p: "Certains ont compris que cette musique pouvait disparaître. John Lomax et son fils Alan, 18 ans, parcourent le Sud avec une machine à enregistrer dans le coffre de leur voiture. Ils travaillent pour la Bibliothèque du Congrès.", pic: "lomax"},
      {p: "En 1933, à la prison d'Angola, en Louisiane, ils rencontrent un détenu à la voix énorme, qui connaît des centaines de chansons. Tout le monde l'appelle Lead Belly.", pic: "angola"},
      {p: "Libéré, il part à New York et chante pour un public blanc qui n'avait jamais entendu cela. Une partie de la mémoire du Sud passe par lui.", pic: "leadbelly"},
      {note: "Le concours de Memphis Minnie", p: "Dans ses souvenirs, le chanteur Big Bill Broonzy raconte un duel de guitare perdu à Chicago contre une femme, Memphis Minnie. Le prix : une bouteille de whisky et une bouteille de gin. Elle joue et chante mieux que la plupart des hommes, et sera parmi les premières à passer à la guitare électrique.", pic: "minnie"}
    ],
    keep: ["Le blues du Delta tient sur une seule personne, qui fait l'orchestre entier avec six cordes.", "Robert Johnson meurt inconnu. Ses vingt-neuf chansons attendront vingt-trois ans leur public."]
  },
  chicago: {
    when: "1941-1954", place: "Chicago", title: "Le blues monte à la ville et se branche",
    here: "Le Mississippi, été 1941. Alan Lomax arrive chez un conducteur de tracteur de 28 ans qui joue de la guitare. Il s'appelle McKinley Morganfield, mais on dit Muddy Waters.",
    story: [
      {h: "Un aller simple"},
      {p: "Quand Muddy Waters entend sa propre voix sortir de la machine de Lomax, il comprend qu'il est un vrai chanteur. Deux ans plus tard, il quitte la plantation pour Chicago. Il n'est pas seul : des centaines de milliers de familles noires fuient alors le Sud, son racisme et ses salaires de misère."},
      {p: "Le dimanche, ces nouveaux habitants se retrouvent au marché de Maxwell Street. On y vend de tout, et des musiciens jouent sur le trottoir. Pour se faire entendre au milieu de la foule, il faut une prise de courant et un amplificateur.", pic: "maxwell"},
      {who: "Muddy Waters", role: "Le père du blues de Chicago", pic: "muddy", p: "En 1944, il achète sa première guitare électrique. Dans les clubs, dit-il, personne ne pouvait entendre une guitare sans ampli. Il s'entoure d'un harmonica, d'un piano, d'une basse et d'une batterie. C'est déjà la forme d'un groupe de rock."},
      {h: "Deux frères et un petit studio"},
      {p: "Leonard et Phil Chess sont nés en Pologne. En 1950, ils donnent leur nom à une maison de disques de Chicago. Ils enregistrent Muddy Waters, puis Howlin' Wolf, un géant à la voix de gravier. Le contrebassiste Willie Dixon leur écrit des chansons sur mesure.", pic: "chess"},
      {p: "Une chanson de Muddy Waters sortie en 1950, Rollin' Stone, donnera son nom à un groupe anglais et à un magazine.", pic: "spoonful"},
      {h: "Ailleurs, l'orage gronde"},
      {p: "Au Texas et en Californie, T-Bone Walker joue de la guitare électrique comme un soliste de jazz, et en fait un spectacle.", pic: "tbone"},
      {note: "La guitare qui a un prénom", p: "Un soir, dans l'Arkansas, un jeune chanteur joue quand deux hommes se battent et mettent le feu à la salle. Dehors, il s'aperçoit qu'il a oublié sa guitare et retourne la chercher dans les flammes. La bagarre était pour une certaine Lucille. Il donne ce prénom à sa guitare, pour se rappeler de ne plus jamais faire ça. C'est B.B. King."},
      {p: "En 1952, Big Mama Thornton enregistre Hound Dog. Quatre ans après, un certain Elvis Presley en fera un tube mondial."}
    ],
    keep: ["Des millions de gens quittent le Sud. À Chicago, leur blues prend l'électricité et devient un groupe.", "Tout est prêt pour le rock. Le public blanc va bientôt l'adorer, en oubliant souvent d'où il vient."]
  },
  europe: {
    when: "1955-1966", place: "Manchester, Londres, Newport", title: "Des Anglais tombent amoureux du blues",
    here: "Nous sommes à la fin des années 1950. Le rock et la soul prennent toute la place. Pour beaucoup de jeunes Noirs américains, le blues est la musique des parents.",
    story: [
      {h: "Un festival qui voyage"},
      {p: "En 1962, deux Allemands ont une idée : inviter des bluesmen américains et les emmener de ville en ville, en Europe. À la première date anglaise, à Manchester, il y a dans le public Mick Jagger, Keith Richards, Brian Jones et Jimmy Page. Aucun n'est encore connu.", pic: "dixon"},
      {p: "En mai 1964, Sister Rosetta Tharpe chante sur le quai d'une gare désaffectée de Manchester, pour la télévision. Le public est assis sur le quai d'en face. Elle arrive en manteau, sa guitare électrique en bandoulière. Des guitaristes anglais s'en souviendront toute leur vie.", pic: "rosetta"},
      {p: "Brian Jones a baptisé son groupe d'après la chanson de Muddy Waters : les Rolling Stones. En 1965, une émission américaine les invite. Ils acceptent à une condition : que Howlin' Wolf y chante aussi. Des adolescents anglais présentent à l'Amérique un musicien de chez elle.", pic: "stones"},
      {p: "À Londres, John Mayall transforme son groupe en école. Eric Clapton y passe, puis Peter Green. Sur un mur de la ville, quelqu'un écrira que Clapton est Dieu.", pic: "mayall"},
      {h: "Retrouver les disparus"},
      {p: "En Amérique, des étudiants collectionnent les vieux disques et se demandent ce que sont devenus ces chanteurs."},
      {who: "Mississippi John Hurt", role: "Retrouvé grâce à une chanson, 1963", pic: "hurt", p: "Il a enregistré en 1928, puis plus rien. Dans une chanson, il cite son village, Avalon. Un passionné cherche ce nom sur une carte et demande à un ami d'aller voir. John Hurt est là, il a 70 ans, il garde des vaches. Quelques mois plus tard, il joue devant des milliers de personnes."},
      {p: "En 1964, on retrouve Skip James dans un hôpital, et Son House près d'une gare de l'État de New York. Il ne jouait plus depuis des années et ne savait pas qu'on le cherchait."}
    ],
    keep: ["L'Europe accueille les bluesmen comme des maîtres et leur fabrique une deuxième carrière.", "Les groupes anglais renvoient le blues à l'Amérique, plus fort et plus rapide."]
  },
  rois: {
    when: "1967-1982", place: "San Francisco, Memphis, Amsterdam", title: "Trois rois et des guitares qui crient",
    here: "San Francisco, 1967. Dans une salle de concert pleine de hippies, on annonce B.B. King. Le public se lève avant la première note.",
    story: [
      {h: "Les trois King"},
      {who: "B.B. King", role: "L'homme aux 342 concerts en une année", pic: "bbking", p: "C'était en 1956 : presque un concert par jour. Il ne joue jamais d'accords en chantant. Il chante une phrase, puis Lucille, sa guitare, lui répond d'une seule note qui tremble. The Thrill Is Gone lui vaut un Grammy en 1970, après plus de vingt ans de route."},
      {p: "Albert King n'est pas de sa famille. Gaucher, il a appris seul en retournant la guitare. Il tire les cordes vers le bas, d'où ce son de plainte que beaucoup de guitaristes de rock vont copier.", pic: "albert"},
      {p: "Le troisième, Freddie King, vient du Texas. En juillet 1973, il joue gratuitement dans un parc d'Amsterdam, devant une foule assise dans l'herbe. L'Europe est devenue la deuxième maison du blues.", pic: "freddie"},
      {h: "Les enfants du blues"},
      {p: "Janis Joplin chante sur scène Ball and Chain, une chanson de Big Mama Thornton. Elle ne cache pas d'où elle vient : elle le dit à tout le monde.", pic: "janis"},
      {p: "En Irlande, Rory Gallagher parcourt les routes avec une vieille guitare dont le vernis est presque entièrement parti. Il refuse les costumes et les tubes faciles.", pic: "rory"},
      {h: "Le creux de la vague"},
      {p: "À la fin des années 1970, la radio préfère le disco. Les grandes maisons de disques lâchent les bluesmen. Beaucoup retournent jouer dans des bars de quartier. Le blues redevient une affaire de voisins."},
      {note: "Trois accords partout", p: "Écoute les premiers disques de Led Zeppelin ou de Fleetwood Mac : ce sont des blues, joués très fort. Le bluesman Willie Dixon attaquera d'ailleurs Led Zeppelin en justice pour une chanson trop ressemblante. L'affaire se règle à l'amiable en 1987."}
    ],
    keep: ["B.B., Albert et Freddie King apprennent à toute une génération qu'une seule note peut suffire.", "Le rock est riche grâce au blues. Le blues, lui, cherche un nouveau public."]
  },
  renouveau: {
    when: "1983-2002", place: "Austin, Chicago, Holly Springs", title: "Un Texan rallume la flamme",
    here: "Nous sommes en 1983. À la radio, David Bowie chante Let's Dance. Au milieu de la chanson surgit une guitare de blues. Qui joue ?",
    story: [
      {h: "Le garçon au chapeau noir"},
      {who: "Stevie Ray Vaughan", role: "Austin, Texas, 1983", pic: "srv", p: "Bowie l'a découvert l'été précédent, au festival de Montreux, en Suisse. La même année, son album Texas Flood remet la guitare blues au centre. Des jeunes qui n'avaient jamais entendu parler d'Albert King veulent soudain l'écouter."},
      {p: "Le 27 août 1990, après un concert, son hélicoptère s'écrase dans le brouillard. Il avait 35 ans.", pic: "srvscene"},
      {h: "La revanche des anciens"},
      {p: "Au début de 1990, la chanteuse et guitariste Bonnie Raitt reçoit le Grammy de l'album de l'année, après presque vingt ans de carrière sans grand succès. Le même soir, elle est aussi récompensée pour un duo avec John Lee Hooker, 72 ans au moins.", pic: "raitt"},
      {p: "Buddy Guy, lui, n'a pas eu de contrat de disque pendant une bonne partie des années 1980. En 1991, l'album Damn Right, I've Got the Blues le remet au premier plan.", pic: "guy83"},
      {p: "Même Robert Johnson a sa revanche. En 1990, un coffret réunit ses vingt-neuf chansons. Il dépasse le million d'exemplaires, plus de cinquante ans après sa mort."},
      {h: "Le blues qui hypnotise"},
      {p: "Dans les collines du nord du Mississippi, R.L. Burnside et Junior Kimbrough jouent un blues sur un seul accord, qui tourne sans fin. Kimbrough a ouvert son propre juke joint dans une ancienne église. Un petit label d'Oxford, dans le Mississippi, Fat Possum, enregistre ces anciens juste à temps.", pic: "burnside"},
      {note: "Le voyage de retour", p: "Au Mali, le guitariste Ali Farka Touré entend un jour John Lee Hooker et croit reconnaître la musique de chez lui. Son album avec l'Américain Ry Cooder gagne un Grammy. Le blues serait-il un voyageur africain rentré à la maison ?"}
    ],
    keep: ["Stevie Ray Vaughan ramène les jeunes au blues, et les anciens reçoivent enfin leurs récompenses.", "On comprend aussi d'où il vient : la mémoire de l'Afrique est encore dedans."]
  },
  aujourdhui: {
    when: "Depuis 2003", place: "Clarksdale et le reste du monde", title: "Retour à Clarksdale",
    here: "Nous y sommes. Le blues a plus de cent ans. On le croit rangé dans les musées, et il ressort toujours par une autre porte.",
    story: [
      {h: "Deux garçons dans une cave"},
      {p: "À Akron, dans l'Ohio, deux amis enregistrent un album entier dans la cave de l'un d'eux. Une guitare, une batterie, rien d'autre. Les Black Keys finiront par remplir des salles géantes et par gagner plusieurs Grammy Awards.", pic: "keys"},
      {p: "Joe Bonamassa a commencé encore plus tôt : à 12 ans, il jouait déjà en première partie de B.B. King.", pic: "bonamassa"},
      {who: "Gary Clark Jr.", role: "Austin, Texas", pic: "clark", p: "Il mélange le blues, le rock et la soul, avec un son très épais. En février 2012, il joue à la Maison-Blanche avec B.B. King, Buddy Guy et Mick Jagger. Ce soir-là, le président Barack Obama prend le micro et chante quelques mots de Sweet Home Chicago."},
      {h: "La ville qui n'a pas oublié"},
      {p: "Retour dans le Mississippi, à Clarksdale. En 2001, l'acteur Morgan Freeman et des amis y ont ouvert un club dans un bâtiment laissé tel quel, avec ses murs couverts de signatures.", pic: "groundzero"},
      {p: "À quelques pas, le musée du blues du Delta conserve ce qui reste de la cabane où Muddy Waters a grandi.", pic: "musee"},
      {p: "C'est là qu'est né en 1999 Christone Ingram, surnommé Kingfish. Enfant, il joue dans les clubs de la ville. En 2022, il reçoit un Grammy pour un album qui porte le numéro de téléphone de sa région : 662.", pic: "kingfish"},
      {note: "Un film de vampires", p: " En 2025, le film Sinners raconte une nuit de 1932 dans un juke joint du Mississippi. Un jeune guitariste y joue si bien qu'il réveille les morts et les générations futures. À la toute fin, Buddy Guy apparaît dans le rôle de ce musicien devenu vieux. Le film gagne quatre Oscars."}
    ],
    keep: ["Le blues passe d'une cave de l'Ohio à la Maison-Blanche, puis au cinéma, sans changer de trois accords.", "Rock, soul, funk, rap : quand tu les écoutes, tu entends encore l'homme au couteau de Tutwiler."]
  }
};
