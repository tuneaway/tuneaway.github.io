/* UK garage, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Empire Windrush, Carnaval de Notting Hill, Soul II Soul, A Guy Called Gerald, Jungle (musique), Goldie, UK garage, Todd Edwards, Artful Dodger, Craig David, So Solid Crew, Grime, Wiley, Dizzee Rascal, Dubstep, Burial, The Streets, Skepta, Stormzy, Disclosure, PinkPantheress, Central Cee. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  basse: {
    when: "1948-1991", place: "Londres, Bristol, Manchester", title: "Des caissons dans l'escalier",
    here: "Londres, 1975. Une maison de Ladbroke Grove, meubles poussés, papier peint qui colle. Dans la cuisine, on vend des bières. Dans le salon, deux armoires à haut-parleurs montent jusqu'au plafond. La basse fait trembler les verres chez les voisins, qui finissent par descendre danser.",
    story: [
      {h: "Le Windrush"},
      {p: "En juin 1948, un ancien navire de guerre dépose près de Londres plusieurs centaines de Jamaïcains, venus reconstruire le pays. On leur refuse les chambres, les pubs et souvent la main. Alors ils font la fête chez eux. Ils construisent des sound systems, comme à Kingston : de très grosses enceintes, un homme aux disques, un homme au micro."},
      {who: "Le carnaval", role: "Notting Hill, fin août", pic: "carnaval", p: "En 1958, des bandes blanches attaquent les Antillais du quartier. L'année suivante, la journaliste Claudia Jones organise un carnaval, en salle, en plein janvier, pour rendre la joie. Il descend dans la rue en 1966. Deux jours, des plumes, des tambours d'acier, et un mur de son à chaque carrefour. Tout ce qui suit dans ce musée a été testé là."},
      {h: "La fille de Chicago"},
      {p: "À la fin des années 1980, Jazzie B et Soul II Soul font danser un dimanche soir sur deux un mélange de reggae, de soul et de boîtes à rythmes, à l'Africa Centre. Back to Life est un tube mondial. L'Angleterre noire a enfin son propre son.", pic: "soul"},
      {p: "À Manchester, A Guy Called Gerald pose la voix d'une panthère sur une machine : Voodoo Ray, 1988. La house et la techno américaines arrivent en même temps qu'une petite pilule. On danse dans des hangars et des champs, la nuit, avec la police derrière.", pic: "gerald"},
      {p: "L'outil, c'est elle : une platine que l'on peut accélérer d'un doigt.", pic: "platine"},
      {note: "Une antenne sur le toit", p: "Dans les tours, des bricoleurs cachent un émetteur près de la cage d'ascenseur. Quand la police le confisque, un autre est déjà prêt. Sans les radios pirates, aucune des musiques de ce parcours n'existerait."}
    ],
    keep: ["Des enceintes venues de Jamaïque, des machines venues de Chicago, et Londres au milieu.", "Un DJ passe un disque en 45 tours au lieu de 33. Les danseurs hurlent. Il ne corrige pas."]
  },
  jungle: {
    when: "1992-1996", place: "Londres, Bristol", title: "Cent soixante battements",
    here: "Londres, 1993. Un club sous une gare. La batterie va deux fois trop vite, la basse deux fois trop lentement. On peut danser sur l'une ou sur l'autre, on ne peut pas s'asseoir. Le DJ remet le disque au début. Tout le monde tape sur les murs pour dire oui.",
    story: [
      {h: "Six secondes"},
      {p: "En 1969, un groupe de Washington, The Winstons, joue un solo de batterie de six secondes sur une face B. Vingt ans plus tard, des adolescents anglais le découpent, l'accélèrent, le retournent. C'est l'amen break. On en a tiré des milliers de morceaux. Son batteur, Gregory Coleman, est mort sans abri en 2006, sans avoir touché un sou."},
      {who: "Fabio et Grooverider", role: "Un lundi en enfer, un mardi au paradis", pic: "fabio", p: "Au club Rage, ces deux DJ passent des disques de house un peu cassés, et les font aller trop vite. On les renvoie parce que le public change : plus jeune, plus noir, plus fou. La jungle vient de naître. Elle a les basses du reggae, les cris du dancehall et l'odeur du métro."},
      {p: "Shy FX, en 1994, sample un film de gangsters pour Original Nuttah, avec la voix d'UK Apache, un Londonien d'origine indienne, irakienne et sud-africaine. On ne fait pas plus londonien.", pic: "shy"},
      {h: "Interdit de répéter"},
      {p: "En 1994, une loi permet à la police d'arrêter les fêtes où l'on joue une musique faite de battements répétitifs. Le texte le dit mot pour mot. Un groupe sort aussitôt un disque sans deux mesures identiques."},
      {p: "Goldie, dents en or, ancien graffeur, publie Timeless en 1995, une symphonie pour boîte à rythmes. À Bristol, Roni Size ajoute une contrebasse. Son album gagnera le prix Mercury devant Radiohead, en 1997. On dit maintenant drum and bass, et les cadres en achètent.", pic: "size"},
      {p: "Pendant ce temps, dans les immeubles, les petits frères enregistrent les radios pirates sur cassette.", pic: "tours"},
      {h: "La fatigue"},
      {p: "La jungle devient sombre, dure, très masculine. Les filles quittent la piste. Dans la salle d'à côté, quelqu'un passe de la house américaine chantée, un peu trop vite. Elles y restent."},
      {note: "Rewind", p: "Quand un disque fait exploser la salle, le DJ l'arrête, le rembobine et recommence. C'est jamaïcain. C'est aussi la meilleure critique musicale du monde."}
    ],
    keep: ["La jungle prend six secondes de batterie et en fait une culture entière.", "Dimanche, neuf heures du matin. Les clubs ferment. Un pub ouvre."]
  },
  twostep: {
    when: "1997-2001", place: "Londres, Southampton, Ayia Napa", title: "Champagne et mocassins",
    here: "Elephant and Castle, 1996, un dimanche à dix heures. Des gens qui n'ont pas dormi entrent dans un pub en chemise repassée. Personne n'a envie de violence. Quelqu'un pose un disque du New Jersey et monte la vitesse. La basse saute un temps. Les filles sourient.",
    story: [
      {h: "Les dimanches"},
      {p: "Le garage vient de New York et de son club, le Paradise Garage. À Londres, on le joue après la nuit, plus vite, pour tenir debout. On l'appelle la scène du dimanche. Puis les producteurs locaux enlèvent un coup de grosse caisse sur deux : cela s'appelle le 2-step. Le rythme boite, et l'on se met à danser des épaules.", pic: "elephant"},
      {who: "Todd Edwards", role: "Dieu, une voix, cent morceaux", pic: "todd", p: "Un garçon timide du New Jersey découpe des chœurs en syllabes minuscules et les recolle en mosaïque. À Londres, on le vénère comme un prophète. Lui n'en sait rien pendant des années. Très croyant, il cache des messages religieux dans ses morceaux. En 2013, il chantera avec Daft Punk."},
      {p: "Le code vestimentaire est sérieux : pas de baskets, des chemises italiennes, du champagne. On veut avoir l'air riche au moins une nuit.", pic: "champagne"},
      {h: "Craig"},
      {p: "En 1999, à Southampton, le duo Artful Dodger enregistre un voisin de 18 ans. Re-Rewind est partout. L'année suivante, Fill Me In fait de Craig David le plus jeune Anglais à avoir écrit et chanté un numéro un.", pic: "craig"},
      {p: "L'été, tout Londres déménage à Ayia Napa, un village de pêcheurs de Chypre qui n'avait rien demandé.", pic: "napa"},
      {p: "Daniel Bedingfield fait Gotta Get Thru This dans sa chambre, avec un micro bon marché. Numéro un.", pic: "daniel"},
      {h: "Vingt et une secondes"},
      {p: "So Solid Crew, de Battersea, ce sont une trentaine d'amis. En 2001, le morceau dure peu et ils sont dix à vouloir rapper : chacun aura vingt et une secondes. Numéro un. Mais des bagarres et des armes à la porte des clubs font peur. On annule les tournées. Les journaux accusent la musique.", pic: "solid"},
      {note: "La basse qui sourit", p: "Dans le garage, la basse ne marque pas le temps : elle répond à la voix, elle glisse, elle fait des blagues. Monte le son sur une petite enceinte, et tu perds la moitié de la conversation."}
    ],
    keep: ["Le garage rend la nuit anglaise élégante et sexy, puis se fait fermer la porte au nez.", "À Bow, un adolescent trop jeune pour entrer allume sa console de jeux."]
  },
  grime: {
    when: "2002-2009", place: "Bow, Croydon, Birmingham", title: "Froid comme un ascenseur",
    here: "Bow, est de Londres, 2002. Au dix-huitième étage, une fenêtre donne sur les tours de verre des banques. Ici, l'ascenseur est en panne. Un garçon de 17 ans, exclu de ses quatre collèges, sauf du cours de musique, tape sur un clavier. Le son ressemble à une alarme de voiture.",
    story: [
      {h: "Eski"},
      {p: "Les tours de Canary Wharf clignotent à deux kilomètres. Un autre monde, que l'on voit de sa chambre.", pic: "tours2"},
      {p: "Wiley invente l'eskibeat, des sons glacés comme son humeur, dit-il. Il vend ses disques lui-même, depuis le coffre de sa voiture.", pic: "wiley"},
      {who: "Dizzee Rascal", role: "Boy in da Corner", pic: "dizzee", p: "Il compose sur l'ordinateur de l'école, avec un professeur qui ferme les yeux. En 2003, à 18 ans, il reçoit le prix Mercury pour un premier album brutal, drôle et terrifié. Quelques semaines plus tôt, on l'avait poignardé à Ayia Napa. La scène n'a pas encore de nom fixe. Ce sera grime, la crasse."},
      {p: "Beaucoup commencent sur une PlayStation, avec un jeu de musique, ou sur un logiciel piraté. Le téléphone sert de studio de poche : on y enregistre des duels de rimes, et l'on se les passe dans la cour.", pic: "console"},
      {h: "Le sud"},
      {p: "À Croydon, au sud, un magasin de disques attire des collégiens qui n'aiment que les faces B, les versions sans voix. Ils ralentissent tout et ne gardent que la basse. Skream et Benga ont 15 ans. Le dubstep se danse presque immobile, capuche baissée, dans une salle noire de Shoreditch.", pic: "skream"},
      {p: "Kode9, docteur en philosophie, publie en 2007 Untrue, de Burial, un inconnu qui refuse les photos. Des voix de garage passées sous la pluie. On dirait un dernier bus, vu par la vitre.", pic: "kode9"},
      {h: "Les autres"},
      {p: "Mike Skinner, de Birmingham, raconte sur du garage un samedi soir de jeune homme ordinaire : un kebab, un ex, une manette. The Streets.", pic: "streets"},
      {p: "Lady Sovereign, un mètre cinquante-cinq, insulte tout le monde avec grâce.", pic: "sov"},
      {note: "Le formulaire 696", p: "Jusqu'en 2017, la police de Londres demande aux organisateurs de concerts un formulaire de risques. On y trouve longtemps une question sur l'origine du public. Beaucoup de soirées grime n'ont jamais eu lieu."}
    ],
    keep: ["Trop jeunes pour les clubs, des adolescents créent chez eux le grime et le dubstep.", "Les majors les habillent en pop. Un jour, l'un d'eux remet son survêtement noir."]
  },
  retour: {
    when: "2010-2016", place: "Londres, Tottenham, Croydon", title: "Survêtement noir",
    here: "Shoreditch, avril 2015. Un message sur Internet : venez au parking. Une heure plus tard, des centaines de jeunes sautent sur des voitures. Pas de scène, pas de costume, pas de maison de disques. Un homme en survêtement noir demande au monde entier d'éteindre.",
    story: [
      {h: "Le garage revient par la fenêtre"},
      {who: "Disclosure", role: "Deux frères nés après la fête", pic: "disclosure", p: "Guy et Howard Lawrence ont 18 et 21 ans quand sort Latch, avec un inconnu nommé Sam Smith. Ils étaient à l'école primaire au temps de Craig David. Ils ont découvert le 2-step par les disques des autres et l'ont rendu à l'Amérique, qui le croyait nouveau."},
      {p: "Katy B, étudiante, chante sur les ondes de Rinse FM, ancienne radio pirate devenue légale en 2010.", pic: "katy"},
      {p: "SBTRKT joue masqué, avec à ses côtés un jeune homme discret de la banlieue sud, Sampha.", pic: "sbtrkt"},
      {p: "AlunaGeorge plie le R&B en origami.", pic: "aluna"},
      {p: "Jamie xx, en 2015, raconte dans In Colour des soirées pirates qu'il était trop petit pour avoir vues.", pic: "jamie"},
      {h: "Shutdown"},
      {p: "Skepta, de Tottenham, a connu les faux tubes et les vestes ridicules. Il jette tout. That's Not Me, en 2014, est tourné avec quatre-vingts livres. En février 2015, Kanye West invite une quarantaine d'artistes de grime sur la scène des Brit Awards, avec des lance-flammes. Le public en smoking ne sait pas où regarder. En 2016, Konnichiwa gagne le prix Mercury contre le dernier disque de Bowie.", pic: "skepta"},
      {p: "Stormzy, de Croydon, chante Shut Up dans un parc, en survêtement rouge, avec des copains autour. Une vidéo de deux minutes. Sans maison de disques, il entre dans les dix premières ventes.", pic: "stormzy"},
      {h: "Une génération"},
      {p: "Rien n'est plus séparé : grime, garage, house, afrobeats des parents nigérians et ghanéens. Les jeunes de Londres appellent simplement cela leur playlist."},
      {note: "Une question d'accent", p: "Longtemps, les rappeurs anglais imitaient New York. Le grime parle comme le bus 25 : du cockney, du jamaïcain, du yoruba. Aujourd'hui, ce sont des adolescents de Toronto qui imitent Londres."}
    ],
    keep: ["Le grime gagne en redevenant lui-même, et le garage revient par la nouvelle génération.", "Juin 2017. Une tour brûle à l'ouest de Londres. Une chanson demande où est passé l'argent."]
  },
  aujourdhui: {
    when: "Depuis 2017", place: "Londres, Glastonbury, Bristol", title: "Minuit dans des écouteurs",
    here: "Nous y sommes. Glastonbury, 28 juin 2019. Cent mille personnes. Un rappeur noir de Croydon, le premier rappeur britannique en tête d'affiche, monte sur scène avec un gilet pare-lames. Dessus, le drapeau anglais, noir et blanc, taché. C'est Banksy qui l'a peint.",
    story: [
      {h: "Le gilet"},
      {who: "Stormzy", role: "La voix de Croydon", pic: "gilet", p: "Le gilet parle des adolescents poignardés. Sur scène, un ballet de danseurs noirs, un chœur de gospel, un discours de député. L'année précédente, aux Brit Awards, sous une pluie artificielle, il avait demandé à la Première ministre où était l'argent pour les victimes de la tour Grenfell. Il paie aussi des études à Cambridge à des étudiants noirs."},
      {p: "Dans la nuit du 14 juin 2017, soixante-douze personnes sont mortes dans cet immeuble, tout près des rues du carnaval.", pic: "grenfell"},
      {p: "Dave, de Streatham, joue du piano et dissèque son pays. Il gagne le Mercury à 21 ans.", pic: "dave"},
      {p: "Little Simz a refusé tous les contrats. Elle gagne le même prix en 2022, avec un orchestre.", pic: "simz"},
      {h: "La chambre"},
      {p: "En 2021, une étudiante de Londres chante sur de vieux morceaux de garage et de jungle, dans sa résidence, la nuit, pour ne réveiller personne. Ses chansons durent une minute trente. La plupart sont sortis avant sa naissance. Boy's a Liar fera danser des millions de chambres.", pic: "pink"},
      {p: "Nia Archives remet la jungle en route, avec du piment brésilien et des larmes.", pic: "nia"},
      {p: "Fred again.. construit des morceaux avec des messages vocaux d'amis et annonce parfois ses concerts quelques heures avant.", pic: "fred"},
      {p: "Central Cee, de Shepherd's Bush, vend la drill en costume de sport et en français parfois. En 2023, Sprinter, avec Dave, reste dix semaines numéro un.", pic: "cench"},
      {h: "Toujours dimanche"},
      {p: "Jorja Smith, de Walsall, chante sur un rythme boiteux qui a plus de vingt-cinq ans. Craig David mixe chez lui et remplit à nouveau les salles. Le carnaval a lieu chaque dernier week-end d'août.", pic: "jorja"},
      {note: "Fais le test", p: "Mets un vieux 2-step, puis un morceau de cette année. Tape la grosse caisse avec le pied. Il manque toujours le même coup. C'est dans ce trou que l'on danse."}
    ],
    keep: ["Jungle, garage, grime, dubstep, drill : une seule famille, qui change de prénom.", "Du salon de Ladbroke Grove à tes écouteurs, la basse n'a jamais quitté l'immeuble."]
  }
};
