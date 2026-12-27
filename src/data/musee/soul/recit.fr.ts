/* Soul / R&B, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Ray Charles, Sam Cooke, Berry Gordy, Motown, The Supremes, Stax Records, Booker T. & the M.G.'s, Otis Redding, Aretha Franklin, Muscle Shoals Rhythm Section, What's Going On, Stevie Wonder, Wattstax, Michael Jackson, Whitney Houston, Tina Turner, Neo soul, D'Angelo, Back to Black, Sharon Jones, Lemonade, Leon Bridges. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  gospel: {
    when: "1948-1958", place: "Le sud des États-Unis", title: "De l'église à la radio",
    here: "Le sud des États-Unis, vers 1950. Noirs et Blancs n'ont ni les mêmes écoles, ni les mêmes hôtels, ni les mêmes sièges dans le bus. Le dimanche, chacun a aussi son église.",
    story: [
      {h: "Chanter à en trembler"},
      {p: "Dans les églises noires, on ne chante pas sagement en rang. Un soliste lance une phrase, la salle répond, le ton monte, des gens se lèvent et pleurent. C'est le gospel. Mahalia Jackson en est la reine, et refuse toute sa vie de chanter autre chose.", pic: "mahalia"},
      {p: "D'autres osent. Pourquoi garder cette énergie pour Dieu seul ?"},
      {who: "Ray Charles", role: "Le pianiste qui mélange tout, 1954", pic: "ray", p: "Aveugle depuis l'enfance, il connaît le blues, le jazz et les chants d'église. Dans I Got a Woman, il prend l'élan du gospel et le met au service d'une femme. Des croyants crient au scandale. Le public, lui, se jette sur le disque. Beaucoup y entendent la naissance de la soul."},
      {h: "L'idole des chorales change de camp"},
      {p: "Sam Cooke est une vedette du gospel, adorée des jeunes filles dans les églises. En 1957, il sort une chanson d'amour toute douce, You Send Me. Elle monte en tête des ventes, chez les Noirs comme chez les Blancs. Il ne reviendra pas en arrière.", pic: "cooke"},
      {p: "Dans les villes, la radio et les juke-boxes diffusent déjà le rhythm and blues. À New York, le label Atlantic doit tant aux succès de Ruth Brown qu'on le surnomme la maison que Ruth a construite.", pic: "ruth"},
      {p: "À Detroit, un ancien boxeur, Jackie Wilson, chante Lonely Teardrops. L'un des auteurs de la chanson est un jeune homme qui a travaillé dans une usine de voitures. Il s'appelle Berry Gordy, et il touche très peu d'argent.", pic: "wilson"},
      {note: "Soul, ça veut dire quoi ?", p: "Le mot veut dire âme. Une chanteuse de soul n'essaie pas d'être parfaite : elle craque, elle crie, elle retient son souffle. On doit croire qu'elle vit la chanson au moment où elle la chante."}
    ],
    keep: ["La soul prend la ferveur du gospel et la met dans des chansons d'amour.", "Un auteur mal payé de Detroit, Berry Gordy, décide de créer sa propre maison de disques."]
  },
  motown: {
    when: "1959-1966", place: "Detroit", title: "L'usine à tubes",
    here: "Detroit, 1959, la capitale de l'automobile. Berry Gordy emprunte 800 dollars à sa famille et achète une petite maison avec un studio de photo au fond.",
    story: [
      {h: "Une chaîne de montage pour chansons"},
      {p: "Sur la façade, il écrit Hitsville U.S.A., la ville des tubes. Son idée vient de l'usine : une chanson entre par une porte, et elle en ressort terminée. Des auteurs, des musiciens, des danseurs, un professeur de bonnes manières. Chaque semaine, on vote pour décider ce qui mérite de sortir."},
      {p: "Smokey Robinson est l'un des premiers à y croire. Avec les Miracles, il écrit, il chante, et il pousse Gordy à se lancer. En 1961, Please Mr. Postman, des Marvelettes, devient le premier numéro un de la maison.", pic: "miracles"},
      {who: "Les Supremes", role: "Trois amies d'un quartier populaire", pic: "supremes", p: "Diana Ross, Mary Wilson et Florence Ballard ont grandi dans les logements sociaux de Detroit. Leurs premiers disques ne marchent pas. Puis tout s'emballe : douze titres numéro un aux États-Unis. Seuls les Beatles leur tiennent tête."},
      {h: "Le secret du sous-sol"},
      {p: "Dans le studio, qu'on surnomme la fosse aux serpents, jouent toujours les mêmes musiciens. Ils viennent du jazz et leur nom n'est écrit nulle part sur les pochettes. La basse de James Jamerson rebondit, un tambourin claque, les chœurs répondent. C'est le son Motown."},
      {p: "Sur scène, rien n'est laissé au hasard. Les Temptations tournent, se croisent et claquent des doigts ensemble. Costumes impeccables, sourires, élégance : Gordy veut que personne ne puisse leur fermer une porte.", pic: "temptations"},
      {p: "Martha and the Vandellas chantent Dancing in the Street, une invitation à danser dehors. Dans des villes en colère, certains y entendent aussi un appel à manifester.", pic: "vandellas"},
      {note: "La jeune Amérique", p: "Motown s'est donné un slogan : le son de la jeune Amérique. Pas de l'Amérique noire, de la jeune Amérique. Des adolescents blancs accrochent dans leur chambre des photos de chanteurs noirs. À l'époque, ce n'est pas un détail."}
    ],
    keep: ["À Detroit, Motown fabrique des tubes élégants que Noirs et Blancs achètent ensemble.", "Au Sud, une autre soul se prépare, plus brute et moins bien coiffée."]
  },
  stax: {
    when: "1967-1969", place: "Memphis et Muscle Shoals", title: "La soul du Sud demande le respect",
    here: "Memphis, 1967. Dans un vieux cinéma transformé en studio, le sol penche encore, comme au temps des fauteuils. C'est le label Stax.",
    story: [
      {h: "Un groupe comme on n'en voit pas"},
      {p: "Dans la ville, la ségrégation est partout. Dans le studio, non. Le groupe maison, Booker T. & the M.G.'s, réunit deux musiciens noirs et deux musiciens blancs. Leur son est sec : une guitare, un orgue, une batterie, et des cuivres qui tapent comme des poings.", pic: "bookert"},
      {who: "Otis Redding", role: "La voix qui supplie", pic: "otis", p: "Il chante comme si sa vie dépendait de la prochaine phrase. En juin 1967, au festival de Monterey, il retourne une foule de hippies. En décembre, son avion s'écrase dans un lac. Il avait 26 ans. Il venait d'enregistrer (Sittin' On) The Dock of the Bay, qui sera numéro un sans lui."},
      {h: "Aretha"},
      {p: "Fille d'un pasteur célèbre, Aretha Franklin chante depuis l'enfance. Sa première maison de disques lui a fait faire du jazz trop sage. En 1967, on l'envoie dans une petite ville de l'Alabama, à Muscle Shoals, et on lui dit de s'asseoir au piano. Tout change.", pic: "aretha"},
      {p: "Les musiciens du studio FAME, dans cette ville, sont blancs. Des chanteurs noirs arrivés de New York n'en croient pas leurs yeux, tant leur musique est profonde.", pic: "fame"},
      {p: "Wilson Pickett y a enregistré avant elle, et y retournera.", pic: "pickett"},
      {h: "Sept lettres"},
      {p: "Respect est une chanson d'Otis Redding : un homme réclame des égards en rentrant du travail. Aretha Franklin renverse les rôles. Cette fois, c'est une femme qui exige, et elle épelle le mot lettre par lettre pour qu'on comprenne bien."},
      {note: "Une chanson devenue un drapeau", p: "Le titre sort en avril 1967. Les femmes le chantent, et le mouvement pour les droits civiques aussi. Le pasteur Martin Luther King est un ami de la famille Franklin. Il est assassiné à Memphis en avril 1968, un an après la sortie du disque."}
    ],
    keep: ["Au Sud, la soul est plus brute. Des musiciens noirs et blancs la fabriquent ensemble, malgré la loi du dehors.", "Avec Respect, une chanson de couple devient une demande de toute une population."]
  },
  conscience: {
    when: "Les années 1970", place: "Detroit, Chicago, Los Angeles", title: "Quand la soul ouvre les yeux",
    here: "Nous sommes en 1970. La guerre du Vietnam continue, des quartiers entiers ont brûlé. Chanter seulement l'amour ne suffit plus.",
    story: [
      {h: "Marvin Gaye contre son patron"},
      {who: "Marvin Gaye", role: "Il refuse d'être seulement un séducteur, 1971", pic: "marvin", p: "Son frère revient du Vietnam et lui raconte. Marvin Gaye écrit What's Going On, une chanson triste et douce qui demande ce qui arrive au monde. Berry Gordy la trouve ridicule. Le chanteur refuse d'enregistrer autre chose tant qu'elle n'est pas sortie. Elle paraît, et c'est un triomphe."},
      {p: "Stevie Wonder, aveugle, a signé chez Motown à 11 ans. À 21 ans, il obtient la liberté totale. Il joue presque tous les instruments lui-même et apprivoise les premiers synthétiseurs. En 1977, Songs in the Key of Life est sacré album de l'année.", pic: "stevie"},
      {h: "La bande-son d'une époque"},
      {p: "À Chicago, Curtis Mayfield chante la fierté et la misère d'une voix haute et fragile. Isaac Hayes, lui, porte des chaînes en or comme une armure et étire les chansons sur dix minutes.", pic: "curtis"},
      {p: "En 1972, il ferme la soirée de Wattstax, un immense concert à Los Angeles. La place coûte un dollar, pour que tout le quartier de Watts puisse venir. Ils sont 112 000.", pic: "hayes"},
      {h: "La douceur, aussi"},
      {p: "À Memphis, Al Green chuchote presque. Let's Stay Together semble chantée à l'oreille.", pic: "green"},
      {p: "Bill Withers fabriquait des sièges de toilettes pour avions quand il a enregistré Ain't No Sunshine. Il a gardé son emploi quelque temps, au cas où la musique ne durerait pas. Le disque sort en 1971 et gagne un Grammy. Il a déjà plus de 30 ans, un âge où l'on n'attend plus un débutant.", pic: "withers"},
      {note: "Cinq frères", p: "En 1969, Motown lance cinq frères venus de Gary, dans l'Indiana : les Jackson 5. Le plus petit chante devant. Il a 11 ans et s'appelle Michael."}
    ],
    keep: ["Marvin Gaye et Stevie Wonder prennent le pouvoir en studio : la soul devient un art d'album.", "Elle parle de guerre, de pauvreté et de fierté, sans perdre sa douceur."]
  },
  pop: {
    when: "1980-1991", place: "Los Angeles, Minneapolis, New York", title: "Des voix plus grandes que les stades",
    here: "Nous sommes au début des années 1980. Une nouvelle chaîne, MTV, ne montre que des clips. Au départ, on n'y voit presque aucun artiste noir.",
    story: [
      {h: "Le mur de la télévision"},
      {p: "Le petit garçon des Jackson 5 a grandi. Fin 1982, Michael Jackson sort Thriller, avec le producteur Quincy Jones. Ses clips sont si forts que MTV ne peut plus l'ignorer. L'album devient le plus vendu de l'histoire. Des années après, de graves accusations d'abus sur des enfants pèseront sur son nom.", pic: "michael"},
      {p: "À Minneapolis, Prince joue de tout, écrit tout et porte des talons. En 1984, avec Purple Rain, il a en même temps le film, l'album et la chanson numéro un du pays.", pic: "prince"},
      {who: "Tina Turner", role: "Recommencer à 44 ans, 1984", p: "Elle a quitté un mari violent, Ike Turner, avec presque rien. L'industrie la croit finie. Elle revient avec l'album Private Dancer, et sa chanson What's Love Got to Do with It est élue disque de l'année aux Grammy Awards."},
      {h: "L'héritière"},
      {p: "Whitney Houston a l'église dans le sang : sa mère, Cissy, a chanté derrière Elvis Presley et Aretha Franklin. Une voix immense, une technique parfaite. En 1986, son premier album reste quatorze semaines en tête des ventes américaines.", pic: "whitney"},
      {p: "En 1985, la plupart de ces voix se réunissent une nuit pour We Are the World, une chanson contre la famine en Éthiopie. À l'entrée du studio, un petit mot demande à chacun de laisser son ego dehors.", pic: "usa"},
      {h: "La machine remplace l'orchestre"},
      {p: "Les batteries électroniques et les synthétiseurs ont pris la place des cuivres. On ne dit plus soul, on dit R&B. C'est brillant et propre. Certains trouvent qu'il y manque un peu de sueur."},
      {note: "Deux lettres", p: " R&B veut dire rhythm and blues. C'est le nom que les magazines américains donnaient à la musique noire dans les années 1940. Le mot revient, mais il ne désigne plus tout à fait la même musique."}
    ],
    keep: ["Michael Jackson, Prince et Whitney Houston font tomber les dernières barrières : la soul est partout.", "Le son devient électronique et parfait. Une nouvelle génération va vouloir le salir un peu."]
  },
  neo: {
    when: "1992-2007", place: "New York, Philadelphie, Londres", title: "Retrouver la poussière des vieux disques",
    here: "Nous sommes au milieu des années 1990. Le hip-hop a tout changé. De jeunes chanteurs ont grandi avec le rap et avec les vinyles de leurs parents.",
    story: [
      {h: "La reine du hip-hop soul"},
      {p: "Mary J. Blige vient d'un quartier dur de Yonkers, près de New York. Elle pose une voix de gospel, blessée, sur des rythmes de rap. Des millions de femmes ont l'impression qu'elle raconte leur vie.", pic: "blige"},
      {h: "Un nom pour les vieux sons neufs"},
      {who: "D'Angelo", role: "Le fils de pasteur qui voulait un son humain", pic: "dangelo", p: "En 1995, son album Brown Sugar ramène l'orgue et la chaleur. Pour Voodoo, sorti en 2000, il s'enferme dans l'ancien studio de Jimi Hendrix avec le batteur Questlove. Ils jouent exprès un peu en retard, comme si l'orchestre titubait. Le disque est lent, moite, et devient un modèle."},
      {p: "Erykah Badu arrive avec un turban et de l'encens. Pour vendre ces artistes, un producteur invente une étiquette : neo soul, la nouvelle soul. Beaucoup la détestent. Elle est restée.", pic: "badu"},
      {p: "Lauryn Hill, elle, passe du rap au chant dans la même chanson. En 1999, elle repart des Grammy Awards avec cinq trophées.", pic: "lauryn"},
      {h: "Une Anglaise et un groupe de Brooklyn"},
      {who: "Sharon Jones", role: "Trop petite, trop vieille, disait-on", pic: "sharon", p: "Elle a été gardienne de prison à Rikers Island. Son premier album sort quand elle a plus de 40 ans. Avec les Dap-Kings, elle joue la soul de 1967 sur de vieux magnétophones, à Brooklyn."},
      {p: "En 2006, une Londonienne de 23 ans emprunte ce groupe pour son deuxième album. Back to Black parle d'alcool et d'un amour raté, avec un humour terrible. Amy Winehouse gagne cinq Grammy Awards en une soirée. Elle meurt en 2011, à 27 ans. Dans son quartier de Camden, à Londres, une statue la montre coiffée de son immense chignon. Des inconnus viennent y laisser des fleurs et des bracelets.", pic: "amy"}
    ],
    keep: ["Une génération élevée au rap retrouve les vieux orgues, les voix fêlées et les erreurs volontaires.", "Avec Amy Winehouse, le monde entier redécouvre la soul des années 1960."]
  },
  aujourdhui: {
    when: "Depuis 2008", place: "Partout", title: "Toujours la même âme",
    here: "Nous y sommes. Le 20 janvier 2009, à Washington, Aretha Franklin chante devant Barack Obama, qui devient le premier président noir des États-Unis. Elle porte un chapeau gris que tout le monde remarque.",
    story: [
      {h: "Dire ce qu'on cachait"},
      {who: "Frank Ocean", role: "Une lettre, puis un album, 2012", pic: "frank", p: "Quelques jours avant la sortie de Channel Orange, il publie un texte où il raconte que son premier amour était un homme. Dans le R&B, presque personne ne l'avait fait. Ses chansons sont des petites nouvelles, sans refrain évident."},
      {p: "En 2016, Beyoncé sort Lemonade sans prévenir, avec un film d'une heure. Elle y part d'une infidélité pour raconter les femmes noires d'Amérique. La même année, sa sœur Solange publie A Seat at the Table, plus calme et tout aussi fier."},
      {p: "Les deux sœurs ont grandi à Houston, au Texas, et leurs disques regardent sans cesse vers le Sud de leurs grands-parents.", pic: "solange"},
      {h: "Faire du neuf avec du vieux"},
      {p: "Leon Bridges faisait la plonge dans un restaurant du Texas quand il a enregistré ses premières chansons. On croirait entendre Sam Cooke. Il ne copie pas : il continue.", pic: "bridges"},
      {p: "Anderson .Paak chante en jouant de la batterie. Avec Bruno Mars, il fonde Silk Sonic et ressort les costumes des années 1970. Leur chanson Leave the Door Open gagne quatre Grammy Awards en 2022.", pic: "paak"},
      {p: "À Londres, Michael Kiwanuka, fils de parents ougandais, mêle la soul, le folk et les guitares. En 2020, il reçoit le prix Mercury. Son morceau Cold Little Heart, long de dix minutes, a servi de générique à une série américaine regardée dans le monde entier.", pic: "kiwanuka"},
      {note: "Les adieux d'une reine", p: " Aretha Franklin meurt le 16 août 2018, à Detroit. L'année suivante, le jury du prix Pulitzer lui décerne une récompense spéciale pour plus de cinquante ans de musique. C'est la première femme, à titre individuel, à la recevoir."}
    ],
    keep: ["La soul raconte maintenant des vies qu'on taisait, et elle rejoue ses classiques avec le sourire.", "D'une chorale du Sud à ton casque, l'idée n'a pas changé : chanter comme si c'était vrai."]
  }
};
