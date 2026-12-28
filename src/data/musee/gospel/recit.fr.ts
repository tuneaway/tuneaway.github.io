/* Gospel, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Fisk Jubilee Singers, Charles Albert Tindley, Thomas A. Dorsey, Take My Hand Precious Lord, Hammond organ, Golden Gate Quartet, Sister Rosetta Tharpe, The Blind Boys of Alabama, Mahalia Jackson, Sam Cooke, March on Washington, We Shall Overcome, Fannie Lou Hamer, The Staple Singers, Mavis Staples, Oh Happy Day, Amazing Grace (album, film), Al Green, Kirk Franklin, The Preacher's Wife, The Kingdom Choir, Soweto Gospel Choir, CeCe Winans. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  spirituals: {
    when: "1865-1915", place: "Nashville, Tennessee", title: "Neuf étudiants pour sauver une école",
    here: "Nashville, 1871. L'esclavage est aboli depuis six ans. Dans une ancienne caserne, une université pour les Noirs est au bord de la fermeture.",
    story: [
      {h: "Des chants que l'on gardait pour soi"},
      {p: "Dans les plantations, les esclaves chantaient la Bible à leur manière. Le peuple hébreu qui s'enfuit d'Égypte, le Jourdain que l'on traverse : tout parlait aussi de leur propre liberté. Ces chants s'appellent les spirituals. Ils n'étaient écrits nulle part.", pic: "bapteme"},
      {p: "À l'université Fisk, le trésorier George White entend des élèves en chanter entre eux. L'école n'a plus un sou. En octobre 1871, il part avec neuf d'entre eux donner des concerts. La plupart sont nés esclaves.", pic: "fisk"},
      {h: "De la salle vide au palais"},
      {p: "Au début, presque personne ne vient. On leur refuse des hôtels, des trains, des repas. Puis ils osent chanter les spirituals devant des Blancs, et les salles se remplissent. Ils prennent le nom de Jubilee Singers, en souvenir de l'année où, dans la Bible, on libère les esclaves."},
      {who: "Les Fisk Jubilee Singers", role: "Les premiers ambassadeurs", pic: "quartet", p: "En 1873, ils traversent l'océan et chantent pour la reine Victoria. Leurs tournées rapportent environ 150 000 dollars. Avec cet argent, l'école bâtit Jubilee Hall, qui est toujours debout."},
      {p: "Quarante ans plus tard, on les enregistre. Des chants nés sans papier entrent dans les phonographes. L'université a toujours son chœur, et il porte toujours le même nom.", pic: "priere"},
      {note: "Swing Low, Sweet Chariot", p: "Un char descend du ciel pour ramener quelqu'un chez lui. Les Jubilee Singers l'ont fait connaître partout. Aujourd'hui, les supporters anglais de rugby le chantent dans les stades, souvent sans savoir d'où il vient.", pic: "moore"}
    ],
    keep: ["Les spirituals sont nés chez les esclaves, sans être écrits.", "En 1871, neuf étudiants de Nashville les chantent en public et sauvent leur université."]
  },
  dorsey: {
    when: "1916-1933", place: "Philadelphie, Chicago", title: "Le pianiste des bars entre à l'église",
    here: "Chicago, août 1932. Un musicien en déplacement reçoit un télégramme au milieu d'une soirée. Il lit, et le sol se dérobe.",
    story: [
      {h: "Un pasteur qui écrit ses chansons"},
      {p: "À Philadelphie, le pasteur Charles Tindley, fils d'esclave, a appris à lire presque seul. Il écrit des cantiques pour les pauvres, avec des mots de tous les jours.", pic: "tindley"},
      {p: "Il laisse des espaces dans la mélodie, pour que chacun ajoute sa plainte ou son cri. Cette idée va tout changer.", pic: "partition"},
      {h: "Georgia Tom"},
      {who: "Thomas A. Dorsey", role: "Celui qu'on appelle le père du gospel", pic: "pilgrim", p: "Fils d'un prédicateur de Géorgie, il joue du blues au piano dans des fêtes louches. Sous le nom de Georgia Tom, il accompagne la grande Ma Rainey et chante des chansons coquines. Puis il décide de mettre la même musique au service de Dieu. Des pasteurs le mettent à la porte."},
      {p: "En août 1932, il est loin de chez lui quand sa femme Nettie meurt en accouchant. Leur bébé meurt peu après. Dorsey veut tout arrêter. Quelques jours plus tard, seul devant un piano, il trouve une chanson : Take My Hand, Precious Lord. Prends ma main, Seigneur, je suis fatigué."},
      {p: "La même année, il prend la direction du chœur de l'église Pilgrim Baptist, à Chicago, et y restera près de cinquante ans. On y frappe dans ses mains, on y crie, on s'y lève.", pic: "arche"},
      {h: "Une musique qui se vend à la feuille"},
      {p: "La chanteuse Sallie Martin comprend vite que Dorsey est un mauvais commerçant. Elle met de l'ordre dans ses comptes, voyage de ville en ville et vend ses partitions. En quelques années, le pays entier chante leurs chansons."},
      {note: "L'orgue du pauvre", p: "En 1935, l'Américain Laurens Hammond met en vente un orgue électrique, bien moins cher qu'un orgue à tuyaux. Les petites églises se jettent dessus. Son grondement chaud est devenu la voix du gospel.", pic: "hammond"}
    ],
    keep: ["Thomas Dorsey, pianiste de blues, invente le gospel moderne à Chicago.", "Take My Hand, Precious Lord est né d'un deuil terrible, en 1932."]
  },
  electrique: {
    when: "1934-1946", place: "New York, Norfolk, Talladega", title: "Une guitare électrique dans le chœur",
    here: "New York, 1938. Au Cotton Club, un cabaret chic, une jeune femme venue des églises branche sa guitare. Certains fidèles ne le lui pardonneront pas.",
    story: [
      {h: "La sœur qui a allumé le rock"},
      {who: "Sister Rosetta Tharpe", role: "Née dans une famille de cueilleurs de coton", pic: "rosetta", p: "À six ans, elle joue déjà devant des foules d'église, à côté de sa mère. En 1938, elle enregistre du gospel avec un orchestre de danse. Elle pince ses cordes, tord les notes, lève le bras. En 1945, Strange Things Happening Every Day monte dans le classement des disques noirs : une première pour le gospel."},
      {p: "Little Richard, Johnny Cash et Elvis Presley l'ont écoutée enfants ou jeunes gens. En 1951, elle se marie dans un stade de Washington. Les places sont payantes, 25 000 personnes viennent, et la mariée donne ensuite un concert, en robe, guitare au cou.", pic: "rosetta2"},
      {p: "En 1964, elle chante en Angleterre, sur le quai d'une gare désaffectée, pour la télévision. De jeunes guitaristes anglais la regardent bouche bée.", pic: "rosetta3"},
      {h: "Quatre voix font un orchestre"},
      {p: "Dans le Sud, les groupes de quatre hommes sont partout. Le Golden Gate Quartet est né dans un lycée de Norfolk. Sans instruments, ils imitent un train, une foule, une batterie. En 1941, ils chantent pour la prise de fonctions du président Roosevelt.", pic: "golden"},
      {p: "Ils s'installeront à Paris en 1959. Beaucoup de Français ont découvert le gospel avec eux.", pic: "golden2"},
      {note: "Les garçons de Talladega", p: "En 1939, des élèves d'une école pour enfants aveugles, dans l'Alabama, forment un groupe. Les Blind Boys of Alabama chantent toujours. Les voix ont changé avec les années, le nom et la ferveur, non.", pic: "aveugles"}
    ],
    keep: ["Sister Rosetta Tharpe joue du gospel à la guitare électrique avant l'arrivée du rock.", "Les quatuors remplacent les instruments par la voix, et partent en tournée partout."]
  },
  mahalia: {
    when: "1947-1959", place: "Chicago, New York", title: "La blanchisseuse et le garçon trop beau",
    here: "Chicago, 1947. Une femme qui a lavé le linge des autres pendant des années entre dans un studio. Elle ferme les yeux et prend tout son temps.",
    story: [
      {h: "Une voix qui ne se vend pas"},
      {who: "Mahalia Jackson", role: "Née à La Nouvelle-Orléans, petite-fille d'esclaves", pic: "mahalia", p: "Elle grandit pauvre, près d'une église où l'on chante avec des tambours. À Chicago, elle fait des ménages et vend les partitions de Dorsey avec lui. En 1947, Move On Up a Little Higher se vend à deux millions d'exemplaires. On lui propose souvent de chanter du blues, pour beaucoup d'argent. Elle refuse toujours."},
      {p: "En 1950, elle remplit Carnegie Hall, la grande salle de New York. Elle a si peur qu'elle ne veut pas y aller. Le public se lève, des gens dansent dans les allées. L'Europe suit.", pic: "mahalia2"},
      {p: "En 1958, au festival de jazz de Newport, il est minuit passé et il pleut. Personne ne part.", pic: "newport"},
      {h: "Celui qui franchit la porte"},
      {p: "Le chanteur des Soul Stirrers a 19 ans à ses débuts et une voix de velours. Quand Sam Cooke monte en scène, les jeunes filles poussent les bancs pour s'approcher.", pic: "cooke"},
      {p: "En 1956, il enregistre en secret une chanson d'amour, sous le nom de Dale Cook. Tout le monde le reconnaît. En 1957, il quitte l'église pour la pop, et des fidèles pleurent comme à un enterrement.", pic: "wonderful"},
      {p: "D'autres font le même chemin. Ray Charles prend une chanson de gospel, remplace le Seigneur par une femme, et obtient I Got a Woman. On appellera cela la soul."},
      {note: "Dieu ou le diable", p: "Pour beaucoup de familles, chanter pour l'argent était une trahison. Des vedettes comme Aretha Franklin, fille de pasteur, ont vécu toute leur vie entre les deux. C'est pourtant l'église qui leur avait tout appris.", pic: "cookestudio"}
    ],
    keep: ["Mahalia Jackson porte le gospel dans les plus grandes salles sans jamais le quitter.", "Sam Cooke et Ray Charles en sortent, et la soul naît de cette fuite."]
  },
  marche: {
    when: "1960-1966", place: "Washington, Mississippi, Alabama", title: "Chanter plutôt que courir",
    here: "Washington, 28 août 1963. Il y a 250 000 personnes devant le monument à Lincoln. Martin Luther King lit son discours. Derrière lui, une chanteuse attend.",
    story: [
      {h: "Le rêve"},
      {p: "Mahalia Jackson vient de chanter. King parle depuis plusieurs minutes, les yeux sur ses pages. Selon des témoins, elle lui lance alors : parle-leur du rêve, Martin ! Il pousse ses feuilles et improvise. I have a dream.", pic: "foule"},
      {p: "Son nom à elle figure sur le programme du jour, au milieu des pasteurs et des syndicalistes. Cinq ans plus tard, elle chantera Precious Lord à l'enterrement de King.", pic: "programme"},
      {h: "Une arme que personne ne peut confisquer"},
      {p: "Pour marcher vers la police et ses chiens, il faut du courage, et le chant en donne. We Shall Overcome, nous vaincrons, descend en partie d'un cantique du pasteur Tindley. Des ouvrières du tabac l'ont chanté pendant une grève, en 1945. Il devient l'hymne du mouvement.", pic: "selma"},
      {who: "Fannie Lou Hamer", role: "Ouvrière du coton, Mississippi", pic: "hamer", p: "En 1962, elle va s'inscrire pour voter avec dix-sept voisins. Au retour, la police arrête leur autobus. Dans le silence, elle se met à chanter This Little Light of Mine, cette petite lumière, je la ferai briller. Elle perd sa maison et son travail le soir même. Elle ne s'arrêtera plus."},
      {h: "Une famille sur la route"},
      {p: "À Chicago, un ouvrier des abattoirs, Pops Staples, chante avec ses enfants. Il a entendu King prêcher et leur dit : s'il peut le prêcher, nous pouvons le chanter. Les Staple Singers accompagnent les marches.", pic: "staples"},
      {p: "On chante dans les autobus, dans les cellules, sur les trottoirs. Des milliers de gens qui ne se connaissent pas respirent ensemble.", pic: "pancarte"},
      {note: "Non, monsieur Dylan", p: "Mavis Staples a une voix si grave qu'à la radio, on la prenait pour un homme. Bob Dylan est tombé amoureux et l'a demandée en mariage. Elle a dit non, et l'a souvent raconté en riant.", pic: "mavis"}
    ],
    keep: ["Dans les marches pour les droits civiques, on chante du gospel pour ne pas avoir peur.", "Mahalia Jackson aurait soufflé à King l'idée de parler de son rêve."]
  },
  joie: {
    when: "1967-1992", place: "Berkeley, Los Angeles, Memphis", title: "Le disque de paroisse",
    here: "Berkeley, Californie, 1967. Un chœur de jeunes enregistre un disque dans son église, avec un matériel tout simple. Ils veulent payer un voyage.",
    story: [
      {h: "Oh Happy Day"},
      {p: "Edwin Hawkins dirige une cinquantaine de jeunes. Il a repris un cantique du XVIIIe siècle et lui a donné un balancement de musique latine. Le chœur vend le disque lui-même, à la sortie des offices. Deux ans plus tard, un animateur de radio de San Francisco le passe à l'antenne.", pic: "hawkins"},
      {p: "Le téléphone sonne toute la nuit. En 1969, Oh Happy Day est numéro 4 aux États-Unis et l'un des plus grands tubes de l'année en Europe. On la chante encore dans toutes les chorales de France."},
      {h: "Le retour d'Aretha"},
      {who: "Aretha Franklin", role: "Fille de pasteur, reine de la soul", pic: "aretha", p: "En janvier 1972, au sommet de sa gloire, elle revient à l'église. Pendant deux soirs, dans une ancienne salle de cinéma de Los Angeles, elle chante devant des fidèles, son père et Mick Jagger, assis au fond. L'album Amazing Grace se vend à plus de deux millions d'exemplaires."},
      {p: "Le quartier de Watts, tout proche, se relève encore des émeutes de 1965. Ces soirs-là, des choristes pleurent en chantant.", pic: "watts"},
      {note: "Un film perdu 46 ans", p: "Les concerts ont été filmés, mais l'équipe a oublié les claps : impossible de caler le son sur l'image. Les bobines ont dormi des années. Des techniciens ont fini par y arriver, et le film est sorti en 2018, quelques mois après la mort d'Aretha."},
      {h: "Le pasteur de Memphis"},
      {p: "Al Green est la plus belle voix d'amour des années 1970. En 1976, il achète une église à Memphis et devient pasteur. Le dimanche, des touristes sont venus l'écouter prêcher.", pic: "algreen"},
      {p: "Shirley Caesar, elle, n'a jamais hésité entre deux mondes. Elle raconte des histoires entières au milieu de ses chansons, en courant dans les allées.", pic: "caesar"},
      {p: "À Washington, les femmes de Sweet Honey in the Rock chantent sans aucun instrument l'histoire des Noirs américains.", pic: "sweet"}
    ],
    keep: ["En 1969, Oh Happy Day, enregistré par un chœur de jeunes, fait le tour du monde.", "En 1972, Aretha Franklin revient à l'église et signe un sommet du gospel."]
  },
  aujourdhui: {
    when: "Depuis 1993", place: "Texas, Londres, Soweto", title: "Le chœur est partout",
    here: "Windsor, 19 mai 2018. Au mariage du prince Harry et de Meghan Markle, vingt choristes noirs se lèvent sous les voûtes. Des centaines de millions de gens regardent.",
    story: [
      {h: "Des canettes au sommet"},
      {who: "Kirk Franklin", role: "Né au Texas, élevé par sa grand-tante", pic: "kirk", p: "Pour lui payer des leçons de piano, elle ramassait des canettes et les revendait. En 1997, avec Stomp, il met du funk et du rap dans le gospel, et passe sur MTV. Il ne chante presque pas : il crie, danse et dirige."},
      {p: "En 1996, Whitney Houston, qui a débuté dans le chœur de son église du New Jersey, revient au gospel pour un film. Le disque se vend à trois millions d'exemplaires aux États-Unis.", pic: "whitney"},
      {p: "CeCe Winans a gagné dix-huit Grammy Awards, plus que toute autre chanteuse de gospel.", pic: "winans"},
      {h: "Un tour du monde des voix"},
      {p: "Le Soweto Gospel Choir est né en 2002 en Afrique du Sud. Il chante en zoulou, en sotho, en anglais, et danse sans s'arrêter.", pic: "soweto"},
      {p: "À Londres, le gospel a son grand chœur depuis 1982. Celui du mariage royal, le Kingdom Choir, a chanté Stand by Me, une chanson pop qui vient elle-même d'un gospel.", pic: "londres"},
      {p: "Le rappeur Lecrae dit sa foi sur des rythmes de hip-hop. Kanye West a réuni son propre chœur le dimanche, et l'a emmené au festival de Coachella en 2019.", pic: "japon"},
      {h: "La flamme et ceux qui la tiennent"},
      {p: "Mavis Staples a chanté pour King. À plus de 80 ans, elle montait encore sur scène, avec des musiciens qui pourraient être ses petits-enfants.", pic: "mavis2"},
      {note: "Tu en entends tous les jours", p: "Les longues notes qui tournent, les réponses du chœur, les mains qui frappent à contretemps : de Beyoncé à Adele, la pop chante avec les gestes du gospel. Écoute bien le prochain refrain.", pic: "ecole"}
    ],
    keep: ["Kirk Franklin mêle le gospel au hip-hop, et des chœurs naissent sur tous les continents.", "Presque toute la pop d'aujourd'hui chante avec des gestes venus de l'église."]
  }
};
