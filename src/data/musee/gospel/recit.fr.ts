/* Gospel, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Fisk Jubilee Singers, Charles Albert Tindley, Thomas A. Dorsey, Take My Hand Precious Lord, Hammond organ, Golden Gate Quartet, Sister Rosetta Tharpe, The Blind Boys of Alabama, Mahalia Jackson, Sam Cooke, March on Washington, We Shall Overcome, Fannie Lou Hamer, The Staple Singers, Mavis Staples, Oh Happy Day, Amazing Grace (album, film), Al Green, Kirk Franklin, The Preacher's Wife, The Kingdom Choir, Soweto Gospel Choir, CeCe Winans. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  spirituals: {
    when: "1865-1915", place: "Nashville, Tennessee", title: "Neuf étudiants pour sauver une école",
    here: "Nashville, 1871. L'esclavage est aboli depuis six ans. Dans une ancienne caserne, une université pour les Noirs est au bord de la fermeture.", open: "fisk",
    story: [
      {h: "Des chants que l'on gardait pour soi"},
      {p: "Dans les plantations, les esclaves chantaient la Bible à leur manière. Le peuple hébreu qui s'enfuit d'Égypte, le Jourdain que l'on traverse : tout parlait aussi de leur propre liberté. Ces chants s'appellent les spirituals. Ils n'étaient écrits nulle part. Le chant servait à tenir le rythme du travail, à prier, et parfois à prévenir. Celui qui commande n'y entendait qu'une prière.", pic: "bapteme"},
      {p: "À l'université Fisk, le trésorier George White entend des élèves en chanter entre eux. L'école n'a plus un sou. En octobre 1871, il part avec neuf d'entre eux donner des concerts. La plupart sont nés esclaves. Ils ont entre 14 et 25 ans. Il a dépensé ses économies pour payer les billets."},
      {note: "Répondre à la voix", p: "Dans une église noire du Sud, le pasteur ne parle jamais seul. Il lance une phrase, les fidèles répondent. Il monte, ils montent. Ce dialogue vient d'Afrique de l'Ouest. Tu l'entendras dans presque toutes les musiques nées ici : le blues, le jazz, la soul, le rap."},
      {h: "De la salle vide au palais"},
      {p: "Au début, presque personne ne vient. On leur refuse des hôtels, des trains, des repas. Puis ils osent chanter les spirituals devant des Blancs, et les salles se remplissent. Ils prennent le nom de Jubilee Singers, en souvenir de l'année où, dans la Bible, on libère les esclaves. On leur demandait des chansons drôles, avec des visages noircis et des grimaces. Eux restent debout, en costume sombre, sans bouger, et chantent très doucement. Le silence se fait."},
      {who: "Les Fisk Jubilee Singers", role: "Les premiers ambassadeurs", pic: "quartet", p: "En 1873, ils traversent l'océan et chantent pour la reine Victoria. Leurs tournées rapportent environ 150 000 dollars. Avec cet argent, l'école bâtit Jubilee Hall, qui est toujours debout. On raconte que la reine en a été émue et leur a fait demander un second chant."},
      {p: "Quarante ans plus tard, on les enregistre. Des chants nés sans papier entrent dans les phonographes. L'université a toujours son chœur, et il porte toujours le même nom. Sur ces disques de 1909, quatre voix d'hommes chantent serrées, sans aucun instrument. On entend les craquements de la cire et, derrière, une école qui n'aurait pas dû survivre.", pic: "priere"},
      {p: "Le voyage n'a rien de facile. Certains chanteurs tombent malades, d'autres quittent le groupe. Ella Sheppard, la pianiste, tient les répétitions et note sur le papier des airs que sa famille se transmettait de bouche à oreille. Sans elle, beaucoup seraient perdus."},
      {note: "Swing Low, Sweet Chariot", p: "Un char descend du ciel pour ramener quelqu'un chez lui. Les Jubilee Singers l'ont fait connaître partout. Aujourd'hui, les supporters anglais de rugby le chantent dans les stades, souvent sans savoir d'où il vient.", pic: "moore"}
    ],
    keep: ["Les spirituals sont nés chez les esclaves, sans être écrits.", "En 1871, neuf étudiants de Nashville les chantent en public et sauvent leur université."],
    next: "Ces chants ont maintenant des partitions et un public. Mais ils parlent d'un temps que les plus jeunes n'ont pas connu. À Chicago, des familles arrivées du Sud ont d'autres soucis, et un pianiste de blues a une idée jugée scandaleuse."
  },
  dorsey: {
    when: "1916-1933", place: "Philadelphie, Chicago", title: "Le pianiste des bars entre à l'église",
    here: "Chicago, août 1932. Un musicien en déplacement reçoit un télégramme au milieu d'une soirée. Il lit, et le sol se dérobe.", open: "temple",
    story: [
      {h: "Un pasteur qui écrit ses chansons"},
      {p: "À Philadelphie, le pasteur Charles Tindley, fils d'esclave, a appris à lire presque seul. Il écrit des cantiques pour les pauvres, avec des mots de tous les jours.", pic: "tindley"},
      {p: "Il laisse des espaces dans la mélodie, pour que chacun ajoute sa plainte ou son cri. Cette idée va tout changer.", pic: "partition"},
      {p: "Son église déborde. Dans les années 1920, on construit le temple immense de la grande photo, qui porte aujourd'hui son nom."},
      {note: "Le bon mot", p: "Gospel veut dire la bonne nouvelle, l'Évangile. Un spiritual est un chant ancien, sans auteur. Un gospel, lui, a un auteur, une date, un accompagnement. Il parle au présent : tu as perdu ton travail, tu es malade, et voici quelqu'un à qui le dire."},
      {h: "Georgia Tom"},
      {who: "Thomas A. Dorsey", role: "Celui qu'on appelle le père du gospel", pic: "pilgrim", p: "Fils d'un prédicateur de Géorgie, il joue du blues au piano dans des fêtes louches. Sous le nom de Georgia Tom, il accompagne la grande Ma Rainey et chante des chansons coquines. Puis il décide de mettre la même musique au service de Dieu. Des pasteurs le mettent à la porte. Dans son bureau, il a deux piles de partitions : celles du samedi et celles du dimanche. L'une d'elles, It's Tight Like That, s'est très bien vendue, et n'avait rien d'un cantique."},
      {p: "En août 1932, il est loin de chez lui quand sa femme Nettie meurt en accouchant. Leur bébé meurt peu après. Dorsey veut tout arrêter. Quelques jours plus tard, seul devant un piano, il trouve une chanson : Take My Hand, Precious Lord. Prends ma main, Seigneur, je suis fatigué. Trente ans plus tard, c'est la chanson que Martin Luther King demandait le plus souvent."},
      {p: "La même année, il prend la direction du chœur de l'église Pilgrim Baptist, à Chicago, et y restera près de cinquante ans. On y frappe dans ses mains, on y crie, on s'y lève. Sur les photos, il ne reste aujourd'hui que des murs : l'église a brûlé en 2006.", pic: "arche"},
      {h: "Une musique qui se vend à la feuille"},
      {p: "La chanteuse Sallie Martin comprend vite que Dorsey est un mauvais commerçant. Elle met de l'ordre dans ses comptes, voyage de ville en ville et vend ses partitions. En quelques années, le pays entier chante leurs chansons. Dorsey et elle fondent aussi une grande rencontre annuelle de chorales, qui existe encore."},
      {p: "À la même époque, dans la rue, d'autres chantent Dieu avec une guitare. Au Texas, Blind Willie Johnson, aveugle, fredonne sans paroles sur des cordes qui glissent. Son Dark Was the Night, enregistré en 1927, voyage maintenant dans l'espace, sur le disque emporté par la sonde Voyager."},
      {note: "L'orgue du pauvre", p: "En 1935, l'Américain Laurens Hammond met en vente un orgue électrique, bien moins cher qu'un orgue à tuyaux. Les petites églises se jettent dessus. Son grondement chaud est devenu la voix du gospel.", pic: "hammond"}
    ],
    keep: ["Thomas Dorsey, pianiste de blues, invente le gospel moderne à Chicago.", "Take My Hand, Precious Lord est né d'un deuil terrible, en 1932."],
    next: "Le blues est entré à l'église par le piano. Il reste une frontière plus difficile à passer : l'électricité. Une petite fille de l'Arkansas, qui joue de la guitare depuis qu'elle sait marcher, va s'en charger."
  },
  electrique: {
    when: "1934-1946", place: "New York, Norfolk, Talladega", title: "Une guitare électrique dans le chœur",
    here: "New York, 1938. Au Cotton Club, un cabaret chic, une jeune femme venue des églises branche sa guitare. Certains fidèles ne le lui pardonneront pas.", open: "rosetta3",
    story: [
      {h: "La sœur qui a allumé le rock"},
      {who: "Sister Rosetta Tharpe", role: "Née dans une famille de cueilleurs de coton", pic: "rosetta", p: "À six ans, elle joue déjà devant des foules d'église, à côté de sa mère. En 1938, elle enregistre du gospel avec un orchestre de danse. Elle pince ses cordes, tord les notes, lève le bras. En 1945, Strange Things Happening Every Day monte dans le classement des disques noirs : une première pour le gospel. On l'aime dans les cabarets et on la critique dans les paroisses. Elle répond en faisant les deux, parfois dans la même journée."},
      {note: "Le même geste, un autre lieu", p: "Écoute sa chanson Rock Me, de 1938. C'est un cantique de Thomas Dorsey. Mais le mot rock, bercer ou balancer, fait sourire les danseurs du Cotton Club. Un mot, deux sens : l'église et la piste de danse se partagent souvent les mêmes chansons."},
      {p: "Little Richard, Johnny Cash et Elvis Presley l'ont écoutée enfants ou jeunes gens. En 1951, elle se marie dans un stade de Washington. Les places sont payantes, 25 000 personnes viennent, et la mariée donne ensuite un concert, en robe, guitare au cou. Avec la chanteuse Marie Knight, elle a parcouru le pays en autobus, en dormant dans le véhicule quand les hôtels refusaient les Noirs.", pic: "rosetta2"},
      {p: "En 1964, elle chante en Angleterre, sur le quai d'une gare désaffectée, pour la télévision. De jeunes guitaristes anglais la regardent bouche bée. Il avait plu juste avant. Elle commence donc par Didn't It Rain, n'a-t-il pas plu, et tout le monde sourit."},
      {p: "Quand elle meurt, en 1973, sa tombe reste longtemps sans nom. Il faut attendre des admirateurs pour qu'une pierre soit posée. En 2018, elle entre enfin au Rock and Roll Hall of Fame, quarante-cinq ans après sa mort."},
      {h: "Quatre voix font un orchestre"},
      {p: "Dans le Sud, les groupes de quatre hommes sont partout. Le Golden Gate Quartet est né dans un lycée de Norfolk. Sans instruments, ils imitent un train, une foule, une batterie. En 1941, ils chantent pour la prise de fonctions du président Roosevelt. Un chanteur tient la basse, un autre claque de la langue, les deux autres se partagent l'histoire. Fermez les yeux : on jurerait qu'il y a un orchestre.", pic: "golden"},
      {p: "Ils s'installeront à Paris en 1959. Beaucoup de Français ont découvert le gospel avec eux. Ils ont chanté en Afrique, en Asie, en Amérique du Sud, et sont restés l'un des groupes les plus anciens du monde.", pic: "golden2"},
      {note: "Les garçons de Talladega", p: "En 1939, des élèves d'une école pour enfants aveugles, dans l'Alabama, forment un groupe. Les Blind Boys of Alabama chantent toujours. Les voix ont changé avec les années, le nom et la ferveur, non. L'école leur apprenait à fabriquer des balais et des matelas. Ils ont préféré partir chanter, en échappant à la surveillance du directeur.", pic: "aveugles"}
    ],
    keep: ["Sister Rosetta Tharpe joue du gospel à la guitare électrique avant l'arrivée du rock.", "Les quatuors remplacent les instruments par la voix, et partent en tournée partout."],
    next: "Des guitares, des quatuors, des tournées : le gospel est devenu un métier. À Chicago, une femme refuse pourtant de l'appeler un métier. Elle lave encore le linge des autres, et chante comme si personne ne l'écoutait."
  },
  mahalia: {
    when: "1947-1959", place: "Chicago, New York", title: "La blanchisseuse et le garçon trop beau",
    here: "Chicago, 1947. Une femme qui a lavé le linge des autres pendant des années entre dans un studio. Elle ferme les yeux et prend tout son temps.", open: "newport",
    story: [
      {note: "Prendre son temps", p: "Mahalia Jackson chante parfois sans aucun rythme fixe. Elle étire un mot, le retourne, s'arrête, respire. L'orgue la suit, le public aussi. On n'écoute pas une chanson : on regarde quelqu'un chercher la phrase juste, et la trouver devant soi."},
      {h: "Une voix qui ne se vend pas"},
      {who: "Mahalia Jackson", role: "Née à La Nouvelle-Orléans, petite-fille d'esclaves", pic: "mahalia", p: "Elle grandit pauvre, près d'une église où l'on chante avec des tambours. À Chicago, elle fait des ménages et vend les partitions de Dorsey avec lui. En 1947, Move On Up a Little Higher se vend à deux millions d'exemplaires. On lui propose souvent de chanter du blues, pour beaucoup d'argent. Elle refuse toujours. Elle avait appris cette liberté en écoutant en cachette les disques de Bessie Smith, l'impératrice du blues."},
      {p: "En 1950, elle remplit Carnegie Hall, la grande salle de New York. Elle a si peur qu'elle ne veut pas y aller. Le public se lève, des gens dansent dans les allées. L'Europe suit. À Paris, à Londres, à Copenhague, des gens qui ne comprennent pas un mot d'anglais pleurent au premier rang.", pic: "mahalia2"},
      {p: "En 1958, au festival de jazz de Newport, il est minuit passé et il pleut. Personne ne part. Elle chante sous la pluie, dans une robe claire, et l'on voit sur le film des spectateurs de jazz, très chics, qui ont oublié leur parapluie. Pour eux, c'est souvent la première fois."},
      {p: "Elle n'est pas seule. Clara Ward et ses chanteuses portent des robes brillantes et des coiffures immenses. Leur Surely God Is Able, en 1950, se vend à des centaines de milliers d'exemplaires. À Detroit, une petite fille les écoute et rêve de leur ressembler : Aretha Franklin."},
      {h: "Celui qui franchit la porte"},
      {p: "Le chanteur des Soul Stirrers a 19 ans à ses débuts et une voix de velours. Quand Sam Cooke monte en scène, les jeunes filles poussent les bancs pour s'approcher. Il ne crie pas, il glisse. À la fin d'un mot, sa voix monte, tourne et redescend, comme un escalier.", pic: "cooke"},
      {p: "En 1956, il enregistre en secret une chanson d'amour, sous le nom de Dale Cook. Tout le monde le reconnaît. En 1957, il quitte l'église pour la pop, et des fidèles pleurent comme à un enterrement. Son groupe trouve un remplaçant et continue sans lui.", pic: "wonderful"},
      {p: "D'autres font le même chemin. Ray Charles prend une chanson de gospel, remplace le Seigneur par une femme, et obtient I Got a Woman. On appellera cela la soul. Les uns parlent de vol, les autres de liberté. Dans les faits, c'est la même voix et le même piano."},
      {note: "Dieu ou le diable", p: "Pour beaucoup de familles, chanter pour l'argent était une trahison. Des vedettes comme Aretha Franklin, fille de pasteur, ont vécu toute leur vie entre les deux. C'est pourtant l'église qui leur avait tout appris.", pic: "cookestudio"}
    ],
    keep: ["Mahalia Jackson porte le gospel dans les plus grandes salles sans jamais le quitter.", "Sam Cooke et Ray Charles en sortent, et la soul naît de cette fuite."],
    next: "Dehors, une autre histoire commence. À Montgomery, une couturière a refusé de céder sa place dans un bus. Les réunions du mouvement se tiennent dans les églises, et dans une église, avant de parler, on chante."
  },
  marche: {
    when: "1960-1966", place: "Washington, Mississippi, Alabama", title: "Chanter plutôt que courir",
    here: "Washington, 28 août 1963. Il y a 250 000 personnes devant le monument à Lincoln. Martin Luther King lit son discours. Derrière lui, une chanteuse attend.", open: "selma",
    story: [
      {h: "Le rêve"},
      {p: "Mahalia Jackson vient de chanter. King parle depuis plusieurs minutes, les yeux sur ses pages. Selon des témoins, elle lui lance alors : parle-leur du rêve, Martin ! Il pousse ses feuilles et improvise. I have a dream. Ce jour-là, elle a choisi un vieux spiritual, I've Been 'Buked and I've Been Scorned : on m'a grondé, on m'a méprisé.", pic: "foule"},
      {p: "Son nom à elle figure sur le programme du jour, au milieu des pasteurs et des syndicalistes. Cinq ans plus tard, elle chantera Precious Lord à l'enterrement de King.", pic: "programme"},
      {h: "Une arme que personne ne peut confisquer"},
      {p: "Pour marcher vers la police et ses chiens, il faut du courage, et le chant en donne. We Shall Overcome, nous vaincrons, descend en partie d'un cantique du pasteur Tindley. Des ouvrières du tabac l'ont chanté pendant une grève, en 1945. Il devient l'hymne du mouvement. Un chant facile, une mélodie lente, des mains qui se tiennent : on peut l'apprendre en une minute, même au moment d'être arrêté."},
      {note: "Changer un mot", p: "Les militants prennent des cantiques connus de tous et en changent quelques mots. Je me suis réveillé ce matin en pensant à Jésus devient : en pensant à la liberté. Personne n'a besoin de partition. Toute une prison peut chanter ensemble, et les gardiens n'y peuvent rien."},
      {who: "Fannie Lou Hamer", role: "Ouvrière du coton, Mississippi", pic: "hamer", p: "En 1962, elle va s'inscrire pour voter avec dix-sept voisins. Au retour, la police arrête leur autobus. Dans le silence, elle se met à chanter This Little Light of Mine, cette petite lumière, je la ferai briller. Elle perd sa maison et son travail le soir même. Elle ne s'arrêtera plus. En août 1964, elle raconte à la télévision, devant tout le pays, les coups reçus en prison. Le président Johnson, inquiet, convoque la presse au même moment pour qu'on ne la voie plus. Trop tard : les chaînes la repassent le soir."},
      {h: "Une famille sur la route"},
      {p: "À Chicago, un ouvrier des abattoirs, Pops Staples, chante avec ses enfants. Il a entendu King prêcher et leur dit : s'il peut le prêcher, nous pouvons le chanter. Les Staple Singers accompagnent les marches. Leur chanson Freedom Highway est écrite pour les marcheurs de Selma, en 1965, l'année de la photo.", pic: "staples"},
      {p: "On chante dans les autobus, dans les cellules, sur les trottoirs. Des milliers de gens qui ne se connaissent pas respirent ensemble. Même Sam Cooke, parti vers la pop, y revient. En 1964, il écrit A Change Is Gonna Come, un changement va venir. Il ne le verra pas : il est tué en décembre.", pic: "pancarte"},
      {note: "Non, monsieur Dylan", p: "Mavis Staples a une voix si grave qu'à la radio, on la prenait pour un homme. Bob Dylan est tombé amoureux et l'a demandée en mariage. Elle a dit non, et l'a souvent raconté en riant.", pic: "mavis"}
    ],
    keep: ["Dans les marches pour les droits civiques, on chante du gospel pour ne pas avoir peur.", "Mahalia Jackson aurait soufflé à King l'idée de parler de son rêve."],
    next: "La loi a changé, King est mort, et beaucoup de voix sont fatiguées. Le gospel semble appartenir au passé. En Californie, une bande de jeunes enregistre pourtant un vieux cantique, juste pour payer un voyage en autocar."
  },
  joie: {
    when: "1967-1992", place: "Berkeley, Los Angeles, Memphis", title: "Le disque de paroisse",
    here: "Berkeley, Californie, 1967. Un chœur de jeunes enregistre un disque dans son église, avec un matériel tout simple. Ils veulent payer un voyage.", open: "hawkins",
    story: [
      {h: "Oh Happy Day"},
      {p: "Edwin Hawkins dirige une cinquantaine de jeunes. Il a repris un cantique du XVIIIe siècle et lui a donné un balancement de musique latine. Le chœur vend le disque lui-même, à la sortie des offices. Deux ans plus tard, un animateur de radio de San Francisco le passe à l'antenne. Le disque se fait avec un magnétophone à deux pistes. Ils en commandent cinq cents exemplaires, en espérant les vendre à leurs voisins."},
      {p: "Le téléphone sonne toute la nuit. En 1969, Oh Happy Day est numéro 4 aux États-Unis et l'un des plus grands tubes de l'année en Europe. On la chante encore dans toutes les chorales de France. La voix principale est celle de Dorothy Morrison. Pour la première fois, on passe un disque d'église entre les Beatles et les Rolling Stones."},
      {h: "Le retour d'Aretha"},
      {who: "Aretha Franklin", role: "Fille de pasteur, reine de la soul", pic: "aretha", p: "En janvier 1972, au sommet de sa gloire, elle revient à l'église. Pendant deux soirs, dans une ancienne salle de cinéma de Los Angeles, elle chante devant des fidèles, son père et Mick Jagger, assis au fond. L'album Amazing Grace se vend à plus de deux millions d'exemplaires. Elle ne parle presque pas, et ne salue pas la foule. À un moment, son père lui essuie le visage avec un mouchoir, comme à une enfant."},
      {p: "Le quartier de Watts, tout proche, se relève encore des émeutes de 1965. Ces soirs-là, des choristes pleurent en chantant.", pic: "watts"},
      {note: "Un film perdu 46 ans", p: "Les concerts ont été filmés, mais l'équipe a oublié les claps : impossible de caler le son sur l'image. Les bobines ont dormi des années. Des techniciens ont fini par y arriver, et le film est sorti en 2018, quelques mois après la mort d'Aretha. On y voit la sueur, les larmes, et une femme de 29 ans qui sait exactement ce qu'elle fait."},
      {h: "Le pasteur de Memphis"},
      {p: "Al Green est la plus belle voix d'amour des années 1970. En 1976, il achète une église à Memphis et devient pasteur. Le dimanche, des touristes sont venus l'écouter prêcher. Entre deux sermons, il chante parfois un de ses tubes, et regarde le ciel comme pour s'excuser.", pic: "algreen"},
      {p: "Shirley Caesar, elle, n'a jamais hésité entre deux mondes. Elle raconte des histoires entières au milieu de ses chansons, en courant dans les allées. Elle a reçu douze Grammy Awards et s'est aussi présentée à des élections dans sa ville.", pic: "caesar"},
      {p: "À Washington, les femmes de Sweet Honey in the Rock chantent sans aucun instrument l'histoire des Noirs américains. Leur fondatrice, Bernice Johnson Reagon, chantait déjà dans les prisons, au temps des marches.", pic: "sweet"},
      {p: "À Detroit, cinq sœurs vont plus loin encore. En 1981, les Clark Sisters sortent You Brought the Sunshine, avec un synthétiseur et une basse qui rebondit. La chanson passe dans les boîtes de nuit. Des fidèles s'inquiètent, d'autres dansent. Beaucoup de chanteuses de R&B diront avoir tout appris d'elles."}
    ],
    keep: ["En 1969, Oh Happy Day, enregistré par un chœur de jeunes, fait le tour du monde.", "En 1972, Aretha Franklin revient à l'église et signe un sommet du gospel."],
    next: "Si un gospel peut faire danser une boîte de nuit, pourquoi pas un gospel qui rappe ? Au Texas, un garçon dirige déjà le chœur des adultes à 11 ans. Il a grandi avec la Bible d'un côté et la radio de l'autre."
  },
  aujourdhui: {
    when: "Depuis 1993", place: "Texas, Londres, Soweto", title: "Le chœur est partout",
    here: "Windsor, 19 mai 2018. Au mariage du prince Harry et de Meghan Markle, vingt choristes noirs se lèvent sous les voûtes. Des centaines de millions de gens regardent.", open: "soweto",
    story: [
      {h: "Des canettes au sommet"},
      {who: "Kirk Franklin", role: "Né au Texas, élevé par sa grand-tante", pic: "kirk", p: "Pour lui payer des leçons de piano, elle ramassait des canettes et les revendait. En 1997, avec Stomp, il met du funk et du rap dans le gospel, et passe sur MTV. Il ne chante presque pas : il crie, danse et dirige. À 15 ans, il a perdu un ami, tué par accident. Il est revenu à la musique après cela, pour ne pas sombrer."},
      {p: "En 1996, Whitney Houston, qui a débuté dans le chœur de son église du New Jersey, revient au gospel pour un film. Le disque se vend à trois millions d'exemplaires aux États-Unis. La femme du pasteur, titre français du film, la montre au milieu d'une vraie chorale. Derrière elle, ce sont de vrais choristes de Géorgie.", pic: "whitney"},
      {p: "CeCe Winans a gagné dix-huit Grammy Awards, plus que toute autre chanteuse de gospel. Elle a commencé avec ses frères : ils étaient dix enfants, à Detroit, et tous chantaient.", pic: "winans"},
      {h: "Un tour du monde des voix"},
      {p: "Le Soweto Gospel Choir est né en 2002 en Afrique du Sud. Il chante en zoulou, en sotho, en anglais, et danse sans s'arrêter. La troupe est née à Soweto, le quartier de Johannesburg où l'on s'est battu contre l'apartheid, la séparation des gens selon leur couleur. Elle a gagné trois Grammy Awards."},
      {p: "À Londres, le gospel a son grand chœur depuis 1982. Celui du mariage royal, le Kingdom Choir, a chanté Stand by Me, une chanson pop qui vient elle-même d'un gospel. Leur cheffe, Karen Gibson, a reçu des messages du monde entier le soir même.", pic: "londres"},
      {note: "Et en France ?", p: "Tu as sûrement déjà croisé une chorale de gospel dans une fête de Noël ou un mariage. Il y en a des centaines dans le pays. Beaucoup de chanteurs n'y sont pas croyants. Ils viennent pour ce qui se passe quand cinquante voix montent d'un coup."},
      {p: "Le rappeur Lecrae dit sa foi sur des rythmes de hip-hop. Kanye West a réuni son propre chœur le dimanche, et l'a emmené au festival de Coachella en 2019. Chacun à sa manière pose la même vieille question : où s'arrête l'église, et où commence la scène ?", pic: "japon"},
      {h: "La flamme et ceux qui la tiennent"},
      {p: "Mavis Staples a chanté pour King. À plus de 80 ans, elle montait encore sur scène, avec des musiciens qui pourraient être ses petits-enfants. Elle disait qu'elle arrêterait quand elle n'aurait plus rien à dire.", pic: "mavis2"},
      {note: "Tu en entends tous les jours", p: "Les longues notes qui tournent, les réponses du chœur, les mains qui frappent à contretemps : de Beyoncé à Adele, la pop chante avec les gestes du gospel. Écoute bien le prochain refrain.", pic: "ecole"}
    ],
    keep: ["Kirk Franklin mêle le gospel au hip-hop, et des chœurs naissent sur tous les continents.", "Presque toute la pop d'aujourd'hui chante avec des gestes venus de l'église."]
  }
};
