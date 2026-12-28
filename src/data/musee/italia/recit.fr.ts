/* Italie, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Canzone napoletana, Funiculì funiculà, Enrico Caruso, Festival de Sanremo, Nel blu dipinto di blu, Renato Carosone, Ennio Morricone, Alessandro Alessandroni, Luigi Tenco, Fabrizio De André, Lucio Battisti, Prisencolinensinainciusol, Goblin, Giorgio Moroder, Raffaella Carrà, Italo disco, Pino Daniele, Måneskin. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  naples: {
    when: "1880-1939", place: "Naples, New York", title: "La baie qui chante",
    here: "Naples, 7 septembre, la nuit de Piedigrotta. Des lampions, des trompettes en papier, cent mille personnes dans la rue. Demain, tout le monde connaîtra par cœur une chanson qui n'existait pas ce matin.", open: "baie",
    story: [
      {h: "Une publicité pour un funiculaire"},
      {p: "En 1880, on ouvre un petit train à câble sur les pentes du Vésuve. Les Napolitains se méfient : monter en wagon sur un volcan ? Un journaliste et un compositeur écrivent une chanson pour les convaincre, Funiculì funiculà. On en vend un million de partitions. Le train est détruit depuis longtemps par le volcan. La chanson, elle, tient. Un compositeur allemand, Richard Strauss, la prend pour un vieil air du peuple et la glisse dans une œuvre d'orchestre. L'auteur, Luigi Denza, est bien vivant, et le fait payer."},
      {p: "À Naples, on écrit alors des chansons comme on fait du pain, chaque jour, avec les meilleurs poètes de la ville. 'O sole mio, en 1898, est composée à Odessa, loin de ce soleil-là, par un Napolitain qui avait froid."},
      {who: "Enrico Caruso", role: "Le premier roi du disque", pic: "caruso", p: "Fils d'ouvrier, né dans un quartier pauvre. En avril 1902, à Milan, il enregistre dix airs en une après-midi, dans une chambre d'hôtel, pour cent livres. Sa voix est assez puissante pour marquer la cire. Il fait vendre des gramophones dans le monde entier. Sifflé un soir à Naples, il jure de ne plus jamais y chanter. Il n'y revient que pour manger des spaghettis, et pour mourir."},
      {p: "On collectionne son portrait en carte postale, comme on accroche aujourd'hui l'affiche d'un chanteur.", pic: "caruso2"},
      {h: "Ceux qui partent"},
      {p: "Entre 1880 et 1920, quatre millions d'Italiens embarquent pour l'Amérique. Dans leurs valises, des photos et des chansons. Santa Lucia luntana raconte le bateau qui s'éloigne et la ville qui rapetisse. À New York, on les chante le dimanche, la fenêtre ouverte, et l'on pleure un pays que les enfants ne connaissent pas.", pic: "plage"},
      {p: "Au café-concert, des reines comme Elvira Donnarumma chantent pour les princes et les cochers, dans la même salle.", pic: "donnarumma"},
      {p: "Puis Mussolini prend le pouvoir. Il n'aime ni les dialectes ni le jazz. On écoute les deux, plus bas. À la radio, dit-on, Louis Armstrong devient Luigi Braccioforte. Le jazz, lui, continue en cachette."},
      {p: "Trois sœurs venues des Pays-Bas, le Trio Lescano, chantent pourtant un swing à l'italienne, léger comme une limonade. Toute l'Italie les adore, jusqu'au jour où l'on se souvient que leur mère est juive. On les fait taire. Après la guerre, elles partent en Amérique du Sud et ne retrouvent jamais leur gloire."},
      {note: "Pas en italien", p: "Le napolitain n'est pas de l'italien mal parlé. C'est une langue, avec ses poètes. C'est pour cela que les autres Italiens ont besoin d'une traduction. Dans une même rue, on peut se disputer dans une langue et déclarer son amour dans l'autre. On se comprend quand même."}
    ],
    keep: ["Naples invente la chanson moderne, et Caruso la met sur disque.", "Après la guerre, un pays en ruines cherche un air neuf. Il le trouve dans un casino."],
    next: "Les villes sont détruites, les poches sont vides, mais il reste une radio par immeuble. Un directeur de casino, sur la côte, cherche une idée pour remplir ses salles en plein hiver. Il pense à des fleurs, et à un concours de chansons."
  },
  sanremo: {
    when: "1940-1959", place: "Sanremo, Naples, Milan", title: "Les bras ouverts",
    here: "Sanremo, 1er février 1958. Le casino, des fleurs partout. Jusqu'ici, les chanteurs se tiennent droits, une main sur le cœur. Celui-ci arrive en smoking bleu ciel. Au refrain, il ouvre les bras, comme s'il allait s'envoler.", open: "carosone",
    story: [
      {h: "Des fleurs et des tables"},
      {p: "Le premier festival de Sanremo a lieu en janvier 1951. Trois participants seulement, un public qui dîne, et la radio. Nilla Pizzi gagne, et occupe aussi la deuxième place. L'année suivante, elle prend les trois premières. Personne ne pense que cela durera plus de quelques hivers.", pic: "premier"},
      {p: "On y chante des colombes, des mamans et des coquelicots. Un pays détruit a besoin de bouquets. On juge des chansons, pas des vedettes, et chacune est chantée deux fois, par deux interprètes différents.", pic: "pizzi"},
      {p: "Une autre chanson circule sans festival ni orchestre : Bella ciao, que l'on associe aux partisans qui ont combattu le fascisme. Personne ne sait exactement qui l'a écrite. Elle fera pourtant plus de chemin que toutes les gagnantes."},
      {h: "Volare"},
      {who: "Domenico Modugno", role: "L'homme qui s'est envolé", pic: "modugno", p: "Il vient des Pouilles, il a été garçon de café, ouvrier et acteur. Sa chanson parle d'un rêve où l'on se peint le visage en bleu. Elle finit troisième à l'Eurovision, puis première aux États-Unis pendant cinq semaines. En 1959, elle reçoit les deux premiers grands Grammy de l'histoire, chanson et disque de l'année. Elle n'est même pas en anglais. Jusqu'à lui, on chantait les pieds sur terre. Le parolier, Franco Migliacci, en avait eu l'idée devant une reproduction de Chagall, un jour de vin blanc et d'ennui."},
      {p: "On le voit ici à Hilversum, en mars 1958, à peu près au moment où ses bras se lèvent.", pic: "euro"},
      {h: "L'Américain de Naples"},
      {p: "Renato Carosone mélange tarentelle, jazz et percussions de cuisine. Tu veux faire l'Américain, chante-t-il en 1956 à un garçon qui boit du whisky-soda avec l'argent de sa mère. En 1960, au sommet, il annonce à la télévision qu'il s'arrête. Il préfère partir avant qu'on se lasse. Son orchestre joue avec un sérieux parfait, et c'est ce qui le rend drôle."},
      {p: "À Naples aussi, l'acteur comique Totò écrit Malafemmena, en 1951, pour une femme qui l'a quitté. On l'attendait drôle. La chanson est déchirante, et tout chanteur napolitain se doit encore de la connaître."},
      {p: "À Turin, Fred Buscaglione joue le gangster, moustache et chapeau. Il meurt en 1960 au volant de sa Thunderbird rose, contre un camion. Il avait 38 ans, et toute l'Italie sifflait ses chansons.", pic: "buscaglione"},
      {note: "Le pays s'arrête", p: "Pendant la semaine de Sanremo, encore aujourd'hui, les Italiens votent, crient et parient. Même ceux qui disent ne pas regarder connaissent le classement. On débat de la robe, du chef d'orchestre et de l'injustice du jury jusqu'au printemps. La télévision, née en 1954, met la finale dans tous les cafés. Ceux qui n'ont pas de poste apportent leur chaise, et l'on fait silence comme à la messe."}
    ],
    keep: ["Avec Modugno, la chanson italienne quitte les fleurs et s'envole.", "Les Fiat se vendent, les juke-box aussi. Un ancien camarade d'école téléphone à un trompettiste."],
    next: "Le miracle économique commence. On achète à crédit une petite voiture, un frigo et un tourne-disque. Dans une salle de montage, à Rome, un cinéaste rond comme un tonneau explique qu'il veut refaire le western, mais sans aucun Américain autour."
  },
  cinema: {
    when: "1960-1969", place: "Rome, Milan, Almería", title: "Le sifflement",
    here: "Rome, 1964. Un homme en lunettes épaisses est assis devant un film de cow-boys tourné en Espagne. Il n'y a pas d'argent pour un orchestre. Il réfléchit à ce qu'il a : une guitare électrique, un fouet, une cloche, et un ami qui siffle.", open: "tabernas",
    story: [
      {h: "Deux élèves de la même classe"},
      {p: "Sergio Leone vient voir un compositeur pour son western. Ils se regardent. Ils étaient ensemble à l'école primaire. Une photo de classe le prouve.", pic: "leone"},
      {who: "Ennio Morricone", role: "Le bon, la flûte et le coyote", pic: "morricone", p: "Fils de trompettiste, il a étudié la musique la plus savante et arrange des tubes pour vivre. Pour Leone, il remplace les violons par un sifflet, un fouet, une guimbarde et un cri de coyote. Leone passe la musique sur le plateau pour que les acteurs marchent dessus. Morricone écrira plus de quatre cents musiques de films, debout à cinq heures du matin, sans piano, directement sur le papier."},
      {p: "Le sifflement est d'Alessandro Alessandroni, qui joue aussi la guitare. On n'a jamais fait entrer autant de désert dans une bouche. Une soprano, Edda Dell'Orso, y ajoute une voix sans paroles, qui passe au-dessus du sable comme un oiseau.", pic: "alessandroni"},
      {p: "Toujours à Rome, Nino Rota écrit pour Federico Fellini des airs de cirque et de rêve, dont celui de La dolce vita. Plus tard, il composera Le Parrain, et une simple trompette suffira pour faire peur."},
      {p: "Le désert, d'ailleurs, se trouve en Andalousie. On peut encore y visiter la prison et le saloon."},
      {h: "Le boom"},
      {p: "Le pays découvre le frigo, la Fiat 500 et le rock. Adriano Celentano danse comme s'il avait des ressorts. En 1966, il chante la rue de son enfance, mangée par le ciment. Le festival élimine la chanson dès le premier soir. Le public en fait un hymne.", pic: "celentano"},
      {p: "La maison existe toujours, au 14 de la via Gluck, à Milan. La ville a décidé de protéger la rue.", pic: "gluck"},
      {p: "Mina, la plus grande voix du pays, chante Il cielo in una stanza, de Gino Paoli. Le ciel dans une chambre : une maison close, au plafond violet, dira-t-il.", pic: "paoli"},
      {p: "Gigliola Cinquetti gagne l'Eurovision à 16 ans en chantant qu'elle n'a pas l'âge. Elle a l'air si sage que les parents achètent le disque eux-mêmes.", pic: "cinquetti"},
      {h: "La nuit du 27 janvier"},
      {p: "En 1967, Luigi Tenco présente à Sanremo une chanson sur les paysans qui quittent leur terre. Éliminée. On le retrouve mort dans sa chambre d'hôtel, avec une lettre contre le jury. Il avait 28 ans. Le festival continue le lendemain. Pour beaucoup d'Italiens, quelque chose s'est cassé là.", pic: "tenco"},
      {note: "Mah nà mah nà", p: "La chanson des Muppets est italienne. Piero Umiliani l'a écrite en 1968, pour un faux documentaire sur la Suède. C'était la scène du sauna. Ennio Morricone, lui, aurait préféré ne pas parler de western toute sa vie. Le monde entier siffle ses airs malgré lui."}
    ],
    keep: ["Morricone réinvente la musique de film avec presque rien, et la jeunesse trouve son rock.", "La mort de Tenco ouvre une porte. Les poètes prennent les guitares."],
    next: "La fête continue à la télévision, mais des étudiants ne la regardent plus. Ils se retrouvent dans des tavernes et des caves, avec une guitare et des tracts. Ils veulent des chansons où l'on parle enfin des gens qui perdent."
  },
  cantautori: {
    when: "1970-1979", place: "Gênes, Bologne, Rome", title: "Les poètes et les loups",
    here: "Bologne, 1972. Une taverne sous les arcades, du vin rouge, un jeu de cartes. Un grand type barbu pose sa main, prend sa guitare et chante treize minutes sur un train. Dehors, une sirène. Dans ces années-là, il y en a toujours une.", open: "battisti",
    story: [
      {h: "Les cantautori"},
      {p: "Le mot veut dire auteur et chanteur. Francesco Guccini chante les anarchistes et l'ennui des provinces, dans une taverne de Bologne qu'il a contribué à ouvrir.", pic: "guccini"},
      {who: "Fabrizio De André", role: "Du côté des perdants", pic: "deandre", p: "Fils d'un homme riche de Gênes, il préfère les ruelles du port. Il chante les prostituées, les voleurs, les fous et Jésus, tous à la même hauteur, d'une voix grave comme une cave. En août 1979, des bergers sardes l'enlèvent avec sa compagne. Quatre mois attachés dans la montagne. Libéré, il pardonnera à ses gardiens, et écrira pour eux l'une de ses plus belles chansons."},
      {p: "Lucio Battisti, lui, parle d'amour, avec des accords que personne n'avait osés. Ce soir de 1972, il chante avec Mina. Ce sera presque la dernière fois qu'on le verra à la télévision. Il disparaît, exprès, et vend toujours plus."},
      {p: "Lucio Dalla, clarinettiste de jazz, chante comme on raconte une blague triste. Un bonnet sur la tête, il vit entouré de chats, d'amis et de bateaux.", pic: "dalla"},
      {p: "À Rome, Francesco De Gregori et Antonello Venditti débutent au Folkstudio, une cave où l'on joue pour presque rien. On raconte que Bob Dylan, encore inconnu, y avait chanté un soir devant une quinzaine de personnes."},
      {h: "Des chansons sans mots"},
      {p: "En 1972, Celentano sort un morceau dans un anglais entièrement inventé, Prisencolinensinainciusol. Il voulait montrer que les Italiens aiment tout ce qui sonne américain. Il avait raison."},
      {h: "Le rock savant et la peur"},
      {p: "Premiata Forneria Marconi, nommée d'après une boulangerie, joue un rock plein de flûtes et de violons, et tourne aux États-Unis. Aux États-Unis, on les écoute assis, comme un concert classique, puis on demande la recette des lasagnes.", pic: "pfm"},
      {p: "En 1975, Dario Argento commande à de jeunes inconnus la musique de son film d'horreur. Goblin l'écrit en une nuit ou presque. Une boîte à musique, une basse : des générations n'oseront plus aller aux toilettes. Le film s'appelle Les Frissons de l'angoisse.", pic: "goblin"},
      {p: "En Sicile est né Franco Battiato. Il commence avec des synthétiseurs et des disques que personne ne comprend. En 1981, il fera danser tout le pays en chantant qu'il cherche un centre de gravité permanent."},
      {p: "Rino Gaetano, haut-de-forme et ukulélé, rit de tout le monde à Sanremo, en 1978. Il meurt trois ans plus tard, à 30 ans.", pic: "gaetano"},
      {note: "Les années de plomb", p: "Attentats, enlèvements, bombes dans les gares : la décennie fait des centaines de morts. Beaucoup de ces chansons, même d'amour, sont écrites en regardant par-dessus son épaule. Le 2 août 1980, une bombe tue 85 personnes à la gare de Bologne."}
    ],
    keep: ["Les cantautori donnent à la chanson italienne la profondeur d'un roman.", "À Munich, un moustachu du Tyrol branche une machine et règle le battement du futur."],
    next: "Après tant de réunions, d'enterrements et de grandes idées, beaucoup d'Italiens n'ont plus qu'une envie : sortir le samedi soir, bien coiffés, et ne penser à rien. Sur la côte, on installe des néons. En Allemagne, la machine est déjà chaude."
  },
  disco: {
    when: "1977-1991", place: "Munich, Rimini, Naples", title: "Le cœur des machines",
    here: "Rimini, août 1983. Une boîte en plein air au-dessus de la mer, des pins, des néons roses. Le chanteur a un nom américain, il est de Bergame. Il ne chante pas vraiment sur le disque. Personne ne le sait et tout le monde s'en moque.", open: "vasco",
    story: [
      {h: "La moustache de Munich"},
      {who: "Giorgio Moroder", role: "L'homme du clic", pic: "moroder", p: "Il naît dans les Alpes, où l'on parle allemand, ladin et italien. En 1977, à Munich, il veut faire un morceau qui sonne comme l'avenir. Il enlève l'orchestre et met une seule machine, réglée sur un battement régulier, avec la voix de Donna Summer. I Feel Love. Brian Eno court la faire écouter à Bowie en disant qu'il a entendu le son du futur. Il a trois Oscars."},
      {p: "En 2013, Daft Punk lui demandera simplement de raconter sa vie, et en fera une chanson. Personne ne la prend au sérieux, et tout le monde l'achète.", pic: "daft"},
      {p: "Gloria, d'Umberto Tozzi, sort en 1979. Traduite en anglais par Laura Branigan, elle reste plus de six mois dans les classements américains. Dans les stades de hockey, on la chante encore sans savoir d'où elle vient."},
      {h: "L'italo disco"},
      {p: "En Italie, des producteurs copient ce son avec des claviers bon marché, des boîtes à rythmes et un anglais approximatif. Une société allemande invente l'étiquette italo disco pour vendre des compilations. Mélodies tristes, rythme heureux, histoires de robots. À Chicago et Detroit, de jeunes DJ écoutent ces disques avec beaucoup d'attention. La house et la techno leur doivent un bout de leur squelette. On danse, et l'on a un peu envie de pleurer, sans savoir pourquoi.", pic: "italo"},
      {p: "Raffaella Carrà montre son nombril à la télévision dès 1970, et le Vatican s'étouffe. Elle chante que l'amour, c'est mieux avec quelqu'un que l'on aime, et que c'est aux filles de commencer. L'Espagne et l'Argentine l'adorent autant que l'Italie.", pic: "carra"},
      {p: "Ricchi e Poveri vendent des millions de disques en URSS, où l'on connaît mieux Sanremo que Woodstock.", pic: "ricchi"},
      {h: "Naples en bleu"},
      {p: "Pino Daniele mêle blues, napolitain et percussions africaines. En septembre 1981, il réunit deux cent mille personnes sur la grande place de Naples, un an après un tremblement de terre. Elle a changé la télévision sans demander la permission, avec une coupe de cheveux et beaucoup de travail.", pic: "pino"},
      {p: "Vasco Rossi, né dans un village de montagne, chante la vie imprudente. Il remplira des stades pendant quarante ans."},
      {p: "Et en 1986, Lucio Dalla, son bateau en panne à Sorrente, dort dans la chambre où Caruso a passé ses derniers jours. Il écrit Caruso avant le matin. Luciano Pavarotti la reprendra, et le monde entier croira qu'elle a cent ans."},
      {note: "Les faux chanteurs", p: "Beaucoup de vedettes de l'italo disco étaient des mannequins. La voix venait de quelqu'un d'autre, payé une fois, jamais montré. Certains ne l'ont dit que trente ans plus tard."}
    ],
    keep: ["L'Italie donne aux clubs leur battement mécanique et aux stades leurs refrains.", "Le mur tombe, les juges arrêtent des ministres, et Naples se met au dub."],
    next: "Dans les années 1990, on range les vestes à épaulettes. Des ministres vont en prison, des juges sont assassinés en Sicile, et les vieilles certitudes tombent. Des jeunes retrouvent alors dans la cuisine de leur grand-mère quelque chose de solide : son accent."
  },
  aujourdhui: {
    when: "Depuis 1992", place: "Naples, Milan, Rome, Rotterdam", title: "Taisez-vous, et bravo",
    here: "Nous y sommes. Rotterdam, 22 mai 2021. Quatre Romains en cuir lie-de-vin attendent un chiffre. Il y a cinq ans, ils jouaient dans la rue pour des pièces, Via del Corso. Le chiffre tombe. Le chanteur crie en anglais que le rock ne mourra jamais.", open: "calibro",
    story: [
      {h: "Les accents reviennent"},
      {p: "En 1992, l'Italie politique s'écroule dans les scandales. À Naples, Almamegretta chante en napolitain sur du dub, et rappelle que le général Hannibal était africain. Partout, on rappe en dialecte. Pour une fois, les grands-parents comprennent mieux que les jeunes.", pic: "almamegretta"},
      {p: "Jovanotti, d'abord moqué pour ses casquettes à l'envers, devient l'un des artistes les plus aimés du pays.", pic: "jovanotti"},
      {p: "Laura Pausini gagne Sanremo à 18 ans, en 1993, avec une histoire de garçon parti loin en train. Elle la chante aussi en espagnol, et conquiert l'Amérique latine. En 2006, elle est la première Italienne à recevoir un Grammy.", pic: "pausini"},
      {p: "En 1995, un ténor aveugle de Toscane, Andrea Bocelli, chante Con te partirò à Sanremo. Il finit quatrième. En duo avec l'Anglaise Sarah Brightman, la chanson devient l'une des plus vendues de l'histoire en Allemagne, puis fait le tour des mariages."},
      {p: "Vinicio Capossela, né en Allemagne, joue des valses de marins et de fantômes.", pic: "capossela"},
      {p: "Carmen Consoli, de Catane, chante la Sicile des femmes avec une guitare qui mord.", pic: "carmen"},
      {h: "Les vieux disques"},
      {p: "Des collectionneurs du monde entier fouillent les musiques de films italiens des années 1970. Calibro 35, à Milan, les rejoue, puis en écrit de nouvelles. Des rappeurs américains les échantillonnent."},
      {p: "Morricone reçoit enfin un Oscar pour une musique en 2016, à 87 ans. Il meurt en juillet 2020, après avoir écrit lui-même l'annonce de son décès, pour ne déranger personne. Raffaella Carrà part un an plus tard. L'Espagne donne son nom à une place."},
      {h: "Zitti e buoni"},
      {who: "Måneskin", role: "Quatre lycéens de Rome", pic: "maneskin", p: "Le nom veut dire clair de lune en danois. La bassiste, Victoria, l'a trouvé en vitesse pour s'inscrire à un concours. En mars 2021, ils gagnent Sanremo avec un morceau de rock qui dit taisez-vous et soyez sages. En mai, l'Eurovision. Trente et un ans que l'Italie attendait. Beggin', une vieille chanson américaine qu'ils avaient reprise à leurs débuts, leur ouvre ensuite les stades."},
      {p: "À Sanremo, on entend maintenant du trap, du reggaeton et des chansons qui parlent franchement. Modugno aurait ouvert les bras. En 2019, Mahmood, né à Milan d'un père égyptien, y gagne avec Soldi, et glisse quelques mots d'arabe dans la plus italienne des soirées. Des hommes politiques s'étranglent. Le public, lui, tape dans ses mains au bon moment.", pic: "madame"},
      {note: "Essaie en voiture", p: "Fenêtre ouverte, volume haut, une main hors de la portière. Les paroles comptent peu. L'Italie s'écoute mieux en roulant. Et si tu ne comprends rien, fais comme tout le monde : invente les mots, avec conviction. Personne ne t'en voudra."}
    ],
    keep: ["Du funiculaire à l'Eurovision, l'Italie a toujours su emballer une mélodie.", "Elle chante fort pour cacher qu'elle est émue. Ça ne trompe personne."]
  }
};
