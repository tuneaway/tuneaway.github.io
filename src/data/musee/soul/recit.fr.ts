/* Soul / R&B, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Ray Charles, Sam Cooke, Berry Gordy, Motown, The Supremes, Stax Records, Booker T. & the M.G.'s, Otis Redding, Aretha Franklin, Muscle Shoals Rhythm Section, What's Going On, Stevie Wonder, Wattstax, Michael Jackson, Whitney Houston, Tina Turner, Neo soul, D'Angelo, Back to Black, Sharon Jones, Lemonade, Leon Bridges. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  gospel: {
    when: "1948-1958", place: "Le sud des États-Unis", title: "De l'église à la radio",
    here: "Le sud des États-Unis, vers 1950. Noirs et Blancs n'ont ni les mêmes écoles, ni les mêmes hôtels, ni les mêmes sièges dans le bus. Le dimanche, chacun a aussi son église.", open: "mahalia",
    story: [
      {h: "Chanter à en trembler"},
      {p: "Dans les églises noires, on ne chante pas sagement en rang. Un soliste lance une phrase, la salle répond, le ton monte, des gens se lèvent et pleurent. C'est le gospel. Mahalia Jackson en est la reine, et refuse toute sa vie de chanter autre chose."},
      {p: "D'autres osent. Pourquoi garder cette énergie pour Dieu seul ? La frontière est solide. Un chanteur qui passe des cantiques aux chansons d'amour risque de perdre d'un coup son public, ses amis et parfois sa famille."},
      {who: "Ray Charles", role: "Le pianiste qui mélange tout, 1954", pic: "ray", p: "Aveugle depuis l'enfance, il connaît le blues, le jazz et les chants d'église. Dans I Got a Woman, il prend l'élan du gospel et le met au service d'une femme. Des croyants crient au scandale. Le public, lui, se jette sur le disque. Beaucoup y entendent la naissance de la soul."},
      {note: "L'appel et la réponse", p: "Écoute What'd I Say, que Ray Charles sort en 1959. Il lance un petit cri, les chanteuses lui répondent par le même, et ainsi de suite. C'est exactement ce qui se passe entre un pasteur et ses fidèles. Sauf que là, tout le monde danse."},
      {h: "L'idole des chorales change de camp"},
      {p: "Sam Cooke est une vedette du gospel, adorée des jeunes filles dans les églises. En 1957, il sort une chanson d'amour toute douce, You Send Me. Elle monte en tête des ventes, chez les Noirs comme chez les Blancs. Il ne reviendra pas en arrière. Il fait aussi une chose rare : il fonde sa propre maison de disques, pour rester maître de ses chansons.", pic: "cooke"},
      {p: "Dans les villes, la radio et les juke-boxes diffusent déjà le rhythm and blues. À New York, le label Atlantic doit tant aux succès de Ruth Brown qu'on le surnomme la maison que Ruth a construite. Le rhythm and blues, c'est le blues des villes, plus rapide, avec un saxophone et une batterie qui donnent envie de bouger.", pic: "ruth"},
      {h: "Un homme à genoux"},
      {p: "En Géorgie, James Brown sort en 1956 Please, Please, Please, avec son groupe. Il répète presque un seul mot, supplie, s'écroule, et recommence. À la fin du concert, on pose une cape sur ses épaules pour l'emmener. Il la jette et revient au micro. C'est du théâtre, et c'est aussi ce que l'on voit à l'église."},
      {p: "À Detroit, un ancien boxeur, Jackie Wilson, chante Lonely Teardrops. L'un des auteurs de la chanson est un jeune homme qui a travaillé dans une usine de voitures. Il s'appelle Berry Gordy, et il touche très peu d'argent.", pic: "wilson"},
      {note: "Soul, ça veut dire quoi ?", p: "Le mot veut dire âme. Une chanteuse de soul n'essaie pas d'être parfaite : elle craque, elle crie, elle retient son souffle. On doit croire qu'elle vit la chanson au moment où elle la chante."}
    ],
    keep: ["La soul prend la ferveur du gospel et la met dans des chansons d'amour.", "Un auteur mal payé de Detroit, Berry Gordy, décide de créer sa propre maison de disques."],
    next: "Berry Gordy a compris deux choses : cette musique peut plaire à tout le pays, et celui qui écrit la chanson n'est pas celui qui devient riche. Il connaît bien l'usine. Il va s'en inspirer."
  },
  motown: {
    when: "1959-1966", place: "Detroit", title: "L'usine à tubes",
    here: "Detroit, 1959, la capitale de l'automobile. Berry Gordy emprunte 800 dollars à sa famille et achète une petite maison avec un studio de photo au fond.", open: "supremes2",
    story: [
      {h: "Une chaîne de montage pour chansons"},
      {p: "Sur la façade, il écrit Hitsville U.S.A., la ville des tubes. Son idée vient de l'usine : une chanson entre par une porte, et elle en ressort terminée. Des auteurs, des musiciens, des danseurs, un professeur de bonnes manières. Chaque semaine, on vote pour décider ce qui mérite de sortir. Sept jours sur sept, il y a de la lumière dans cette maison. Les voisins s'habituent à voir des adolescents répéter des pas de danse sur la pelouse."},
      {p: "Smokey Robinson est l'un des premiers à y croire. Avec les Miracles, il écrit, il chante, et il pousse Gordy à se lancer. En 1961, Please Mr. Postman, des Marvelettes, devient le premier numéro un de la maison. À la batterie, sur ce disque, il y a un tout jeune homme de la maison : Marvin Gaye.", pic: "miracles"},
      {who: "Les Supremes", role: "Trois amies d'un quartier populaire", pic: "supremes", p: "Diana Ross, Mary Wilson et Florence Ballard ont grandi dans les logements sociaux de Detroit. Leurs premiers disques ne marchent pas. Puis tout s'emballe : douze titres numéro un aux États-Unis. Seuls les Beatles leur tiennent tête. En 1965, on les voit poser devant la presse, en Europe. Un an plus tôt, elles étaient presque inconnues."},
      {h: "Le secret du sous-sol"},
      {p: "Dans le studio, qu'on surnomme la fosse aux serpents, jouent toujours les mêmes musiciens. Ils viennent du jazz et leur nom n'est écrit nulle part sur les pochettes. La basse de James Jamerson rebondit, un tambourin claque, les chœurs répondent. C'est le son Motown."},
      {note: "Le son de l'autoradio", p: "Detroit fabrique des voitures, et les voitures ont maintenant la radio. Chez Motown, on teste les chansons sur un tout petit haut-parleur, comme celui d'une auto. Si le refrain passe malgré la route, on le garde."},
      {p: "Sur scène, rien n'est laissé au hasard. Les Temptations tournent, se croisent et claquent des doigts ensemble. Costumes impeccables, sourires, élégance : Gordy veut que personne ne puisse leur fermer une porte.", pic: "temptations"},
      {p: "Marvin Gaye rêvait d'être un chanteur de jazz en smoking. Motown en fait le prince des chansons d'amour. Il obéit, avec une voix de velours. Plus tard, il n'obéira plus. La nuit, dans les studios voisins, on continue de chercher le refrain du lendemain. Il y a toujours quelqu'un pour en proposer un autre, et c'est cette concurrence, entre amis, qui rend la maison si forte.", pic: "marvin66"},
      {p: "Martha and the Vandellas chantent Dancing in the Street, une invitation à danser dehors. Dans des villes en colère, certains y entendent aussi un appel à manifester.", pic: "vandellas"},
      {note: "La jeune Amérique", p: "Motown s'est donné un slogan : le son de la jeune Amérique. Pas de l'Amérique noire, de la jeune Amérique. Des adolescents blancs accrochent dans leur chambre des photos de chanteurs noirs. À l'époque, ce n'est pas un détail."}
    ],
    keep: ["À Detroit, Motown fabrique des tubes élégants que Noirs et Blancs achètent ensemble.", "Au Sud, une autre soul se prépare, plus brute et moins bien coiffée."],
    next: "Pendant que Detroit apprend à ses vedettes à bien se tenir, une autre soul se fabrique dans le Sud. Le studio est un ancien cinéma. Les musiciens jouent en chemise, et personne ne leur demande de sourire."
  },
  stax: {
    when: "1967-1969", place: "Memphis et Muscle Shoals", title: "La soul du Sud demande le respect",
    here: "Memphis, 1967. Dans un vieux cinéma transformé en studio, le sol penche encore, comme au temps des fauteuils. C'est le label Stax.", open: "jackson",
    story: [
      {h: "Un groupe comme on n'en voit pas"},
      {p: "Dans la ville, la ségrégation est partout. Dans le studio, non. Le groupe maison, Booker T. & the M.G.'s, réunit deux musiciens noirs et deux musiciens blancs. Leur son est sec : une guitare, un orgue, une batterie, et des cuivres qui tapent comme des poings. Dehors, ils n'auraient pas le droit de déjeuner ensemble dans tous les restaurants. Dedans, ils finissent les phrases les uns des autres.", pic: "bookert"},
      {p: "Le nom vient de deux personnes, un frère et une sœur : Jim Stewart et Estelle Axton. Elle tient un magasin de disques à l'entrée du cinéma, et fait écouter les nouveautés aux clients du quartier. S'ils dansent, on sort le disque.", pic: "stax"},
      {who: "Otis Redding", role: "La voix qui supplie", pic: "otis", p: "Il chante comme si sa vie dépendait de la prochaine phrase. En juin 1967, au festival de Monterey, il retourne une foule de hippies. En décembre, son avion s'écrase dans un lac. Il avait 26 ans. Il venait d'enregistrer (Sittin' On) The Dock of the Bay, qui sera numéro un sans lui."},
      {h: "Aretha"},
      {p: "Fille d'un pasteur célèbre, Aretha Franklin chante depuis l'enfance. Sa première maison de disques lui a fait faire du jazz trop sage. En 1967, on l'envoie dans une petite ville de l'Alabama, à Muscle Shoals, et on lui dit de s'asseoir au piano. Tout change.", pic: "aretha"},
      {p: "Les musiciens du studio FAME, dans cette ville, sont blancs. Des chanteurs noirs arrivés de New York n'en croient pas leurs yeux, tant leur musique est profonde.", pic: "fame"},
      {p: "Wilson Pickett y a enregistré avant elle, et y retournera. En 1969, les musiciens partent ouvrir leur propre studio, dans l'ancien magasin de cercueils de la grande photo. Les Rolling Stones y enregistreront la même année.", pic: "pickett"},
      {h: "Sept lettres"},
      {p: "Respect est une chanson d'Otis Redding : un homme réclame des égards en rentrant du travail. Aretha Franklin renverse les rôles. Cette fois, c'est une femme qui exige, et elle épelle le mot lettre par lettre pour qu'on comprenne bien."},
      {p: "Elle y ajoute aussi des chœurs moqueurs, chantés par ses sœurs, et un rythme qui avance sans jamais se presser. Otis Redding le reconnaîtra lui-même en souriant : cette fille lui a pris sa chanson."},
      {note: "Une chanson devenue un drapeau", p: "Le titre sort en avril 1967. Les femmes le chantent, et le mouvement pour les droits civiques aussi. Le pasteur Martin Luther King est un ami de la famille Franklin. Il est assassiné à Memphis en avril 1968, un an après la sortie du disque. À Memphis, il était venu soutenir une grève d'éboueurs. Il dormait au Lorraine Motel, un hôtel où les musiciens de Stax avaient leurs habitudes. Dans la ville en deuil, rien ne sera plus comme avant, même dans le studio."}
    ],
    keep: ["Au Sud, la soul est plus brute. Des musiciens noirs et blancs la fabriquent ensemble, malgré la loi du dehors.", "Avec Respect, une chanson de couple devient une demande de toute une population."],
    next: "Après la mort de Martin Luther King, chanter le grand amour en costume brillant ne suffit plus. À Detroit, le prince des chansons douces laisse pousser sa barbe et pose une question à tout le pays."
  },
  conscience: {
    when: "Les années 1970", place: "Detroit, Chicago, Los Angeles", title: "Quand la soul ouvre les yeux",
    here: "Nous sommes en 1970. La guerre du Vietnam continue, des quartiers entiers ont brûlé. Chanter seulement l'amour ne suffit plus.", open: "hayes",
    story: [
      {h: "Marvin Gaye contre son patron"},
      {who: "Marvin Gaye", role: "Il refuse d'être seulement un séducteur, 1971", pic: "marvin", p: "Son frère revient du Vietnam et lui raconte. Marvin Gaye écrit What's Going On, une chanson triste et douce qui demande ce qui arrive au monde. Berry Gordy la trouve ridicule. Le chanteur refuse d'enregistrer autre chose tant qu'elle n'est pas sortie. Elle paraît, et c'est un triomphe. Il y chante plusieurs fois avec lui-même, voix contre voix, comme s'il se répondait."},
      {p: "Stevie Wonder, aveugle, a signé chez Motown à 11 ans. À 21 ans, il obtient la liberté totale. Il joue presque tous les instruments lui-même et apprivoise les premiers synthétiseurs. En 1977, Songs in the Key of Life est sacré album de l'année. On n'entend plus un chanteur accompagné par un orchestre, mais une seule personne qui invente un monde entier.", pic: "stevie"},
      {h: "La bande-son d'une époque"},
      {p: "À Chicago, Curtis Mayfield chante la fierté et la misère d'une voix haute et fragile. Isaac Hayes, lui, porte des chaînes en or comme une armure et étire les chansons sur dix minutes. Le slogan du mouvement, Black is beautiful, le noir est beau, passe dans les vêtements, les coiffures et les pochettes de disques.", pic: "curtis"},
      {p: "En 1972, il ferme la soirée de Wattstax, un immense concert à Los Angeles. La place coûte un dollar, pour que tout le quartier de Watts puisse venir. Ils sont 112 000. On l'y présente en homme-montagne, crâne rasé et lunettes noires. L'année précédente, il a écrit la musique du film Shaft, qui lui vaut un Oscar : il est le premier Noir à recevoir celui de la meilleure chanson."},
      {h: "La douceur, aussi"},
      {p: "À Memphis, Al Green chuchote presque. Let's Stay Together semble chantée à l'oreille. Derrière lui, la batterie tape à peine, comme si elle avait peur de réveiller quelqu'un.", pic: "green"},
      {p: "Bill Withers fabriquait des sièges de toilettes pour avions quand il a enregistré Ain't No Sunshine. Il a gardé son emploi quelque temps, au cas où la musique ne durerait pas. Le disque sort en 1971 et gagne un Grammy. Il a déjà plus de 30 ans, un âge où l'on n'attend plus un débutant.", pic: "withers"},
      {note: "Cinq frères", p: "En 1969, Motown lance cinq frères venus de Gary, dans l'Indiana : les Jackson 5. Le plus petit chante devant. Il a 11 ans et s'appelle Michael. I Want You Back, puis ABC : leurs quatre premiers titres montent tous à la première place.", pic: "jackson5"},
      {h: "Le mur de la danse"},
      {p: "À Philadelphie, deux producteurs, Kenny Gamble et Leon Huff, entourent les voix de grands orchestres à cordes. Leur soul est riche et régulière, avec un battement qui ne s'arrête pas. Sur les pistes de danse, on commence à allonger ces morceaux. La disco va naître de là."}
    ],
    keep: ["Marvin Gaye et Stevie Wonder prennent le pouvoir en studio : la soul devient un art d'album.", "Elle parle de guerre, de pauvreté et de fierté, sans perdre sa douceur."],
    next: "Le petit Michael a grandi sous les projecteurs. Quand les boules à facettes s'éteignent, il a vingt-quatre ans et un nouvel album. Il lui reste à faire tomber une porte : celle de la télévision."
  },
  pop: {
    when: "1980-1991", place: "Los Angeles, Minneapolis, New York", title: "Des voix plus grandes que les stades",
    here: "Nous sommes au début des années 1980. Une nouvelle chaîne, MTV, ne montre que des clips. Au départ, on n'y voit presque aucun artiste noir.", open: "usa",
    story: [
      {h: "Le mur de la télévision"},
      {p: "Le petit garçon des Jackson 5 a grandi. Fin 1982, Michael Jackson sort Thriller, avec le producteur Quincy Jones. Ses clips sont si forts que MTV ne peut plus l'ignorer. L'album devient le plus vendu de l'histoire. Des années après, de graves accusations d'abus sur des enfants pèseront sur son nom. Le premier clip à passer vraiment, c'est Billie Jean : une rue la nuit, des dalles qui s'allument sous ses pas. En mars 1983, devant les caméras, il recule en donnant l'impression d'avancer. Le lendemain, dans les cours d'école, tout le monde essaie.", pic: "michael"},
      {p: "À Minneapolis, Prince joue de tout, écrit tout et porte des talons. En 1984, avec Purple Rain, il a en même temps le film, l'album et la chanson numéro un du pays. Sa musique refuse les étagères : est-ce du rock, du funk, de la soul ? Il répond en jouant plus fort.", pic: "prince"},
      {who: "Tina Turner", role: "Recommencer à 44 ans, 1984", p: "Elle a quitté un mari violent, Ike Turner, avec presque rien. L'industrie la croit finie. Elle revient avec l'album Private Dancer, et sa chanson What's Love Got to Do with It est élue disque de l'année aux Grammy Awards."},
      {p: "Ces vedettes ont un point commun. Elles viennent de la soul, mais elles chantent pour tout le monde à la fois, dans des stades. La voix doit porter jusqu'au dernier rang."},
      {h: "L'héritière"},
      {p: "Whitney Houston a l'église dans le sang : sa mère, Cissy, a chanté derrière Elvis Presley et Aretha Franklin. Une voix immense, une technique parfaite. En 1986, son premier album reste quatorze semaines en tête des ventes américaines.", pic: "whitney"},
      {p: "En 1985, la plupart de ces voix se réunissent une nuit pour We Are the World, une chanson contre la famine en Éthiopie. À l'entrée du studio, un petit mot demande à chacun de laisser son ego dehors. Quarante-cinq voix environ se partagent un seul refrain. Stevie Wonder, Tina Turner, Ray Charles et Michael Jackson sont là : trente ans d'histoire dans la même pièce."},
      {h: "La machine remplace l'orchestre"},
      {p: "Les batteries électroniques et les synthétiseurs ont pris la place des cuivres. On ne dit plus soul, on dit R&B. C'est brillant et propre. Certains trouvent qu'il y manque un peu de sueur. La basse n'est plus une corde, c'est une touche. La batterie ne fatigue jamais."},
      {note: "Le chaînon manquant", p: "À la fin des années 1980, de jeunes producteurs posent des mélodies de soul sur des rythmes de rap. On appelle cela le new jack swing. Le mélange paraît évident aujourd'hui. À l'époque, les deux publics ne se parlaient presque pas."},
      {note: "Deux lettres", p: " R&B veut dire rhythm and blues. C'est le nom que les magazines américains donnaient à la musique noire dans les années 1940. Le mot revient, mais il ne désigne plus tout à fait la même musique."}
    ],
    keep: ["Michael Jackson, Prince et Whitney Houston font tomber les dernières barrières : la soul est partout.", "Le son devient électronique et parfait. Une nouvelle génération va vouloir le salir un peu."],
    next: "Tout brille, tout est à sa place, et c'est justement ce qui gêne. Dans les chambres, des adolescents ressortent les disques rayés de leurs parents. Ils aiment le rap, et ils aiment aussi ce craquement."
  },
  neo: {
    when: "1992-2007", place: "New York, Philadelphie, Londres", title: "Retrouver la poussière des vieux disques",
    here: "Nous sommes au milieu des années 1990. Le hip-hop a tout changé. De jeunes chanteurs ont grandi avec le rap et avec les vinyles de leurs parents.", open: "badu",
    story: [
      {h: "La reine du hip-hop soul"},
      {p: "Mary J. Blige vient d'un quartier dur de Yonkers, près de New York. Elle pose une voix de gospel, blessée, sur des rythmes de rap. Des millions de femmes ont l'impression qu'elle raconte leur vie. Son premier album, What's the 411?, sort en 1992. Elle chante en bottes et en casquette, sans robe de soirée.", pic: "blige"},
      {h: "Un nom pour les vieux sons neufs"},
      {who: "D'Angelo", role: "Le fils de pasteur qui voulait un son humain", pic: "dangelo", p: "En 1995, son album Brown Sugar ramène l'orgue et la chaleur. Pour Voodoo, sorti en 2000, il s'enferme dans l'ancien studio de Jimi Hendrix avec le batteur Questlove. Ils jouent exprès un peu en retard, comme si l'orchestre titubait. Le disque est lent, moite, et devient un modèle. Il ne sortira ensuite plus d'album pendant quatorze ans."},
      {p: "Erykah Badu arrive avec un turban et de l'encens. Pour vendre ces artistes, un producteur invente une étiquette : neo soul, la nouvelle soul. Beaucoup la détestent. Elle est restée. Son album Baduizm, en 1997, se vend à des millions d'exemplaires avec une basse, un piano électrique et beaucoup d'air."},
      {p: "Lauryn Hill, elle, passe du rap au chant dans la même chanson. En 1999, elle repart des Grammy Awards avec cinq trophées. Son disque, The Miseducation of Lauryn Hill, reçoit celui de l'album de l'année. C'est une première pour le hip-hop.", pic: "lauryn"},
      {note: "Un vieux son, des outils neufs", p: "Ces musiciens ne copient pas le passé. Ils ont écouté des vinyles découpés par des producteurs de rap, avec les craquements et les petits décalages. Alors, quand ils prennent de vrais instruments, ils rejouent aussi ces défauts."},
      {h: "Une Anglaise et un groupe de Brooklyn"},
      {who: "Sharon Jones", role: "Trop petite, trop vieille, disait-on", pic: "sharon", p: "Elle a été gardienne de prison à Rikers Island. Son premier album sort quand elle a plus de 40 ans. Avec les Dap-Kings, elle joue la soul de 1967 sur de vieux magnétophones, à Brooklyn. On lui avait dit qu'elle n'avait pas le physique pour vendre des disques. Elle monte sur scène, enlève ses chaussures et danse pendant deux heures. Pas de nostalgie là-dedans : pour elle, cette musique n'a jamais cessé d'exister. Elle continue de chanter pendant sa maladie, jusqu'à sa mort en 2016, et donne ses derniers concerts sans perruque, crâne nu, devant un public debout."},
      {p: "En 2006, une Londonienne de 23 ans emprunte ce groupe pour son deuxième album. Back to Black parle d'alcool et d'un amour raté, avec un humour terrible. Amy Winehouse gagne cinq Grammy Awards en une soirée. Elle meurt en 2011, à 27 ans. Dans son quartier de Camden, à Londres, une statue la montre coiffée de son immense chignon. Des inconnus viennent y laisser des fleurs et des bracelets.", pic: "amy"}
    ],
    keep: ["Une génération élevée au rap retrouve les vieux orgues, les voix fêlées et les erreurs volontaires.", "Avec Amy Winehouse, le monde entier redécouvre la soul des années 1960."],
    next: "Le monde entier a redécouvert les cuivres et les voix blessées. Il reste à chanter des vies qui, elles, n'avaient jamais eu leur chanson. À Washington, une grande dame ajuste son chapeau."
  },
  aujourdhui: {
    when: "Depuis 2008", place: "Partout", title: "Toujours la même âme",
    here: "Nous y sommes. Le 20 janvier 2009, à Washington, Aretha Franklin chante devant Barack Obama, qui devient le premier président noir des États-Unis. Elle porte un chapeau gris que tout le monde remarque.", open: "paak",
    story: [
      {note: "Une voix anglaise au sommet", p: "En 2011, une jeune Londonienne, Adele, publie l'album 21. Rolling in the Deep ouvre le disque avec une guitare sèche et un talon qui frappe le sol, comme dans une église du Sud. Il devient l'un des albums les plus vendus du siècle."},
      {h: "Dire ce qu'on cachait"},
      {who: "Frank Ocean", role: "Une lettre, puis un album, 2012", pic: "frank", p: "Quelques jours avant la sortie de Channel Orange, il publie un texte où il raconte que son premier amour était un homme. Dans le R&B, presque personne ne l'avait fait. Ses chansons sont des petites nouvelles, sans refrain évident. L'album reçoit un Grammy, et la porte reste ouverte derrière lui."},
      {p: "En 2016, Beyoncé sort Lemonade sans prévenir, avec un film d'une heure. Elle y part d'une infidélité pour raconter les femmes noires d'Amérique. La même année, sa sœur Solange publie A Seat at the Table, plus calme et tout aussi fier."},
      {p: "Les deux sœurs ont grandi à Houston, au Texas, et leurs disques regardent sans cesse vers le Sud de leurs grands-parents. Solange y laisse parler ses parents, entre les chansons, pour raconter leur histoire. On écoute l'album comme on feuillette un album de famille : une mère y dit sa fierté, un père ses souvenirs d'école, au temps de la ségrégation.", pic: "solange"},
      {h: "Faire du neuf avec du vieux"},
      {p: "Leon Bridges faisait la plonge dans un restaurant du Texas quand il a enregistré ses premières chansons. On croirait entendre Sam Cooke. Il ne copie pas : il continue. Dans sa chanson River, il demande simplement à être pardonné, avec une guitare et un tambourin. Tout le reste autour de lui est silence.", pic: "bridges"},
      {p: "Anderson .Paak chante en jouant de la batterie. Avec Bruno Mars, il fonde Silk Sonic et ressort les costumes des années 1970. Leur chanson Leave the Door Open gagne quatre Grammy Awards en 2022. Les deux compères s'amusent, mais ils jouent tout pour de vrai, comme les groupes qu'ils imitent."},
      {p: "À Londres, Michael Kiwanuka, fils de parents ougandais, mêle la soul, le folk et les guitares. En 2020, il reçoit le prix Mercury. Son morceau Cold Little Heart, long de dix minutes, a servi de générique à une série américaine regardée dans le monde entier.", pic: "kiwanuka"},
      {note: "Les adieux d'une reine", p: " Aretha Franklin meurt le 16 août 2018, à Detroit. L'année suivante, le jury du prix Pulitzer lui décerne une récompense spéciale pour plus de cinquante ans de musique. C'est la première femme, à titre individuel, à la recevoir. Le jour de ses funérailles, dans sa ville, la cérémonie dure des heures, et on y chante, bien sûr, du gospel. L'histoire est revenue à l'église d'où elle était partie."}
    ],
    keep: ["La soul raconte maintenant des vies qu'on taisait, et elle rejoue ses classiques avec le sourire.", "D'une chorale du Sud à ton casque, l'idée n'a pas changé : chanter comme si c'était vrai."]
  }
};
