/* Australie, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Johnny O'Keefe, Bee Gees, The Easybeats, The Seekers, AC/DC, Countdown (émission australienne), Pub rock, The Saints, INXS, Nick Cave, Crowded House, Midnight Oil, Warumpi Band, Yothu Yindi, Archie Roach, Silverchair, The Avalanches, Gurrumul, Gotye, King Gizzard and the Lizard Wizard, Tame Impala, Baker Boy. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  wild: {
    when: "1956-1972", place: "Sydney, Redcliffe, Melbourne", title: "Les enfants du bateau",
    here: "Sydney, 1958. Un ancien stade de boxe au toit de tôle, sans fenêtre. Onze mille adolescents tapent du pied. Un vendeur de meubles de 23 ans, en costume rouge bordé de fourrure, tombe à genoux. Il n'a pas une belle voix. Il s'en moque complètement.",
    story: [
      {h: "The Wild One"},
      {p: "Johnny O'Keefe chante dans ce stade avant les vedettes américaines. On le siffle, il insiste. En 1958, il est le premier rocker australien au hit-parade, avec Wild One, qu'Iggy Pop reprendra. Il se jettera sur scène jusqu'à en tomber malade.", pic: "stade"},
      {p: "L'Australie blanche a peu d'habitants et beaucoup de place. Elle paie le voyage aux Européens : dix livres par adulte, gratuit pour les enfants. Le rock du pays descendra de ces bateaux."},
      {who: "The Easybeats", role: "Cinq garçons dans un camp", pic: "easybeats", p: "Deux Néerlandais, deux Anglais, un Écossais. Ils se rencontrent en 1964 dans un foyer pour migrants de la banlieue de Sydney, des baraques de tôle, où l'on parle mal anglais et bien guitare. En 1966, Friday on My Mind raconte la semaine d'un ouvrier qui attend le vendredi. Un tube mondial. L'Écossais, George Young, a deux petits frères qui le regardent répéter."},
      {p: "Trois autres petits Anglais, les frères Gibb, chantent à 10 ans entre deux courses automobiles, à Redcliffe. On leur jette des pièces. En 1967, ils repartent vers Londres et deviennent les Bee Gees.", pic: "beegees"},
      {p: "The Seekers, sages et parfaits, sont les premiers Australiens à dépasser le million. En 1967, deux cent mille personnes viennent les voir dans un parc de Melbourne.", pic: "seekers"},
      {h: "Les premiers habitants"},
      {p: "Cette année-là, un référendum décide enfin que les Aborigènes comptent dans la population. Ils sont là depuis plus de soixante mille ans. Leurs chants décrivent la terre comme une carte : on peut traverser un désert en chantant dans le bon ordre."},
      {note: "Le didgeridoo", p: "Une branche d'eucalyptus creusée par les termites. On y souffle sans s'arrêter, en respirant par le nez. Il vient du Nord, et chaque peuple a ses règles sur qui a le droit d'en jouer."}
    ],
    keep: ["Le rock australien naît dans un stade de boxe et un foyer pour migrants.", "Les petits frères Young ont grandi. Leur sœur a une idée de costume."]
  },
  pub: {
    when: "1973-1982", place: "Melbourne, Sydney, Brisbane", title: "Plus fort que le bar",
    here: "Un hôtel de banlieue, 1975. En Australie, un hôtel est un pub. Moquette collante, carrelage aux murs pour pouvoir laver au jet, huit cents personnes et une seule sortie. Si le groupe est mauvais, une canette vole. Si le groupe est bon, deux.",
    story: [
      {h: "Six heures du soir"},
      {p: "Longtemps, les bars ont dû fermer à 18 heures. On buvait tout en une heure. Quand la loi change, dans les années 1960, il faut occuper ces immenses salles. On y met des groupes. Pour couvrir le bruit, ils jouent simple, dur et fort. C'est le pub rock.", pic: "pub"},
      {who: "AC/DC", role: "Le courant et l'écolier", pic: "acdc", p: "Malcolm et Angus Young, les petits frères de George, fondent le groupe fin 1973. Leur sœur Margaret lit le nom sur sa machine à coudre. C'est elle aussi qui propose l'uniforme : Angus rentrait de l'école et attrapait sa guitare sans se changer. Au chant, Bon Scott, ancien facteur, ancien chauffeur du groupe. Trois accords, aucun gras."},
      {p: "L'uniforme est toujours là, avec quelques décennies de plus.", pic: "uniforme"},
      {p: "Bon Scott meurt à Londres en février 1980. Cinq mois plus tard sort Back in Black, pochette noire. C'est l'un des disques les plus vendus de tous les temps."},
      {h: "Dimanche, 18 heures"},
      {p: "Toute la famille regarde Countdown. Molly Meldrum, le présentateur, bafouille, mais il a l'oreille : il passe ABBA et Blondie avant tout le monde. En 1975, le pays découvre la télévision en couleur et les paillettes de Skyhooks.", pic: "molly"},
      {h: "Brisbane"},
      {p: "Au nord, le Queensland est tenu par un Premier ministre qui interdit les manifestations. The Saints répètent dans une maison à la vitrine cassée. En septembre 1976, ils publient eux-mêmes (I'm) Stranded, avant les premiers disques des Damned et des Sex Pistols.", pic: "saints"},
      {p: "Cold Chisel, avec Jimmy Barnes, hurle les histoires des ouvriers et des anciens du Vietnam.", pic: "barnes"},
      {note: "Down Under", p: "En 1981, Men at Work parle d'un voyageur nourri à la Vegemite. Deux ans après, l'Australie gagne une course de bateaux que l'Amérique n'avait jamais perdue. La chanson devient presque un hymne."}
    ],
    keep: ["Dans les pubs, le rock apprend à être simple, dangereux et ponctuel.", "À Melbourne, un fils de professeur trouve tout cela trop joyeux."]
  },
  melbourne: {
    when: "1983-1989", place: "Melbourne, Berlin, le désert", title: "Partir pour mieux voir",
    here: "Papunya, désert central, 1986. Sept heures de piste depuis Alice Springs, ou un peu moins si l'on connaît le chemin. Un groupe de rock de Sydney installe sa scène sur du sable rouge. Les enfants tapent sur les amplis. Les anciens attendent de voir si ces gens ont quelque chose à dire.",
    story: [
      {h: "Les noirs"},
      {who: "Nick Cave", role: "Le prêcheur maigre", pic: "cave", p: "À Melbourne, son père professeur lui lisait Dostoïevski. Avec The Birthday Party, il part pour Londres, s'y ennuie, gagne Berlin. En 1984, il crée les Bad Seeds. La Bible, le blues, les meurtres : il écrit comme si Dieu lisait par-dessus son épaule. À 19 ans, il avait appris la mort de son père au commissariat, où sa mère venait le chercher."},
      {p: "Lisa Gerrard et Brendan Perry, de Dead Can Dance, quittent aussi Melbourne. Elle chante dans une langue à elle, depuis l'enfance. On l'entendra dans Gladiator.", pic: "dcd"},
      {p: "À Saint-Kilda, les palmiers sont fatigués et les loyers bas. Tout le monde s'y croise.", pic: "acland"},
      {h: "Les lumineux"},
      {p: "INXS, trois frères et trois amis, jouait dans les pubs avec Midnight Oil. En 1987, Kick a quatre grands succès. La maison de disques avait proposé un million de dollars pour qu'ils recommencent tout.", pic: "inxs"},
      {p: "Neil Finn, Néo-Zélandais installé à Melbourne, écrit Don't Dream It's Over sur le piano de son frère. Le groupe s'appelle Crowded House, maison pleine, car la leur l'était.", pic: "crowded"},
      {p: "À Brisbane, The Go-Betweens écrivent des chansons d'amour comme des nouvelles. The Triffids, de Perth, chantent la route la plus vide du monde."},
      {h: "Le désert"},
      {p: "En 1986, Midnight Oil part avec le Warumpi Band jouer dans les villages aborigènes. Le Warumpi Band a enregistré, en 1983, le premier disque de rock dans une langue aborigène. Midnight Oil en revient changé. Beds Are Burning, en 1987, dit simplement : le pays leur appartient, rendons-le. On danse dessus dans le monde entier.", pic: "oil"},
      {note: "Le géant chauve", p: "Peter Garrett, chanteur de Midnight Oil, mesure presque deux mètres et danse comme un homme électrocuté. Avocat de formation, il est devenu ministre de l'Environnement en 2007."}
    ],
    keep: ["Les groupes australiens deviennent célèbres au loin et regardent enfin leur propre désert.", "Le Premier ministre a promis un traité. Un instituteur aborigène a bonne mémoire."]
  },
  voix: {
    when: "1990-1999", place: "Terre d'Arnhem, Newcastle, Melbourne", title: "Un traité, oui",
    here: "Une boîte de nuit de Sydney, 1991. Un didgeridoo vibre dans les caissons de basse. Des paroles en gumatj, une langue parlée par quelques milliers de personnes. Mille danseurs, qui n'y comprennent rien, lèvent les bras sur un seul mot, en anglais : treaty.",
    story: [
      {h: "La promesse"},
      {who: "Yothu Yindi", role: "Mère et enfant", pic: "yothu", p: "Mandawuy Yunupingu est le premier directeur d'école aborigène de sa région. En 1988, le Premier ministre a promis un traité entre l'État et les premiers habitants. Rien ne vient. Le groupe écrit Treaty avec Paul Kelly et Peter Garrett. Des DJ de Melbourne le remixent, et la chanson entre au hit-parade. Le traité, lui, n'est toujours pas signé."},
      {p: "En 1985, l'État a rendu Uluru, le grand rocher rouge, à ses propriétaires. Il a fallu attendre 2019 pour que l'on arrête de l'escalader.", pic: "uluru"},
      {h: "Les enfants volés"},
      {p: "Pendant des décennies, l'État a enlevé des milliers d'enfants aborigènes à leurs parents pour les blanchir. Archie Roach a été pris vers 3 ans. On lui a dit que sa famille était morte dans un incendie. C'était faux. En 1990, il chante Took the Children Away dans un silence total.", pic: "roach"},
      {p: "Christine Anu, du détroit de Torres, transforme Island Home en hymne pop.", pic: "anu"},
      {h: "Le garage de Newcastle"},
      {p: "En 1994, trois garçons de 14 ans gagnent un concours avec une démo. Les groupes américains de grunge se font voler leur place par des enfants qui rentrent pour les contrôles. Silverchair enregistre Frogstomp en neuf jours, pendant les vacances scolaires.", pic: "silver"},
      {p: "La radio publique Triple J diffuse les jeunes groupes dans tout le pays, jusqu'aux stations les plus reculées.", pic: "triplej"},
      {p: "Dirty Three, un violon, une guitare, une batterie, joue la mer à marée basse.", pic: "dirty"},
      {p: "Natalie Imbruglia quitte un feuilleton, comme Kylie Minogue avant elle. Torn, en 1997, est partout. Et en 1995, Kylie s'est laissé tuer par Nick Cave, dans une chanson, au bord d'une rivière. Les deux publics en sont restés muets.", pic: "imbruglia"},
      {note: "La tente", p: "Depuis 1972, une ambassade aborigène est installée sur la pelouse du Parlement, à Canberra. Un parasol au départ. On l'a démontée, elle est revenue. Beaucoup de ces chansons y ont été chantées."}
    ],
    keep: ["La musique aborigène entre au hit-parade et dit ce que le pays taisait.", "Septembre 2000 : le monde entier regarde Sydney. Un groupe a écrit un mot sur ses vêtements."]
  },
  garage: {
    when: "2000-2009", place: "Sydney, Melbourne, île d'Elcho", title: "Le mot sur les vêtements",
    here: "Sydney, 1er octobre 2000. Cérémonie de clôture des Jeux. Midnight Oil arrive en combinaison noire. Sur chaque manche, chaque dos, un mot en blanc : sorry. Au premier rang, le Premier ministre qui refuse de le dire. Des centaines de millions de téléspectateurs savent lire.",
    story: [
      {h: "Coudre des disques"},
      {p: "À Melbourne, The Avalanches passent des mois dans les bacs à un dollar. Ils assemblent des milliers de petits bouts, une flûte, un cheval, un comique, et en font Since I Left You. Personne ne sait exactement combien : trois mille cinq cents, dit-on. Il leur faudra seize ans pour en faire un deuxième.", pic: "avalanches"},
      {h: "Le retour du garage"},
      {p: "Jet, The Vines, Wolfmother : l'Australie ressort les amplis de papa. Are You Gonna Be My Girl vend des lecteurs de musique, Wolfmother gagne un Grammy avec une perruque naturelle.", pic: "wolf"},
      {p: "The Drones, de Perth, regardent le passé colonial en face, avec une guitare désaccordée.", pic: "drones"},
      {p: "Powderfinger, de Brisbane, est le groupe que tout le pays connaît et que personne d'autre n'écoute.", pic: "powder"},
      {p: "The Living End met une contrebasse dans le punk.", pic: "living"},
      {h: "La voix d'Elcho"},
      {who: "Gurrumul", role: "Il parlait peu et chantait tout", pic: "gurrumul", p: "Geoffrey Gurrumul Yunupingu est né aveugle, sur une île du Nord. Gaucher, il tient sa guitare de droitier à l'envers. Il a joué avec Yothu Yindi. En 2008, à 37 ans, il sort un album dans les langues yolngu : l'arc-en-ciel, le crocodile, ses ancêtres. Il refuse presque toutes les interviews. Des salles entières pleurent sans rien comprendre, et comprennent."},
      {p: "Le 13 février 2008, un nouveau Premier ministre, Kevin Rudd, se lève au Parlement. Il demande pardon aux générations volées. Le mot est enfin dit à voix haute."},
      {h: "La route"},
      {p: "Nick Cave, moustache, relance un groupe de garage à 50 ans. Il l'appelle Grinderman, le rémouleur.", pic: "grinder"},
      {note: "Quatorze heures de camion", p: "Entre Sydney et Adélaïde, il y a près de quatorze heures de route. Entre Adélaïde et Perth, trente. Un groupe qui tient une tournée australienne tient toutes les autres."}
    ],
    keep: ["Un album cousu de mille disques et une voix en yolngu racontent le même pays.", "À Perth, un étudiant en astronomie enregistre tout, tout seul, avec un casque."]
  },
  aujourdhui: {
    when: "Depuis 2010", place: "Perth, Melbourne, terre d'Arnhem", title: "Le bout du monde est au centre",
    here: "Nous y sommes. Une maison de Fremantle, port de Perth, la ville la plus isolée du monde. Un homme seul joue la batterie, puis la basse, puis se ravise. Il recommence le même coup de caisse claire. Dans un an, trois chanteuses américaines voudront le même son.",
    story: [
      {h: "Tout seul"},
      {who: "Tame Impala", role: "Kevin Parker et personne d'autre", pic: "tame", p: "Sur scène, un groupe. Sur les disques, lui. Il a étudié l'astronomie et ses chansons flottent. Currents, en 2015, passe des guitares aux claviers. Rihanna le reprend. Dua Lipa et Lady Gaga l'appellent."},
      {p: "Gotye enregistre Somebody That I Used to Know dans la maison de ses parents. En 2012, c'est la chanson la plus vendue de l'année aux États-Unis. Il refuse la publicité et repart jouer de la batterie avec ses amis."},
      {h: "Tous ensemble"},
      {p: "King Gizzard and the Lizard Wizard, six ou sept amis de Melbourne, sort cinq albums en 2017, dont un que chacun a le droit de presser et de vendre. Ils approchent des trente.", pic: "gizz"},
      {p: "Courtney Barnett raconte une crise d'asthme ou un samedi au jardin, à moitié parlée, avec un humour de cuisine.", pic: "barnett"},
      {p: "Amy Taylor, d'Amyl and the Sniffers, a retrouvé l'esprit des pubs. Elle vérifie si tu tiens debout.", pic: "amyl"},
      {p: "The Chats, trois garçons à la coupe affreuse, chantent la pause cigarette.", pic: "chats"},
      {p: "Flume a appris à composer à 13 ans, avec un logiciel offert dans une boîte de céréales.", pic: "flume"},
      {p: "Sia, d'Adélaïde, se cache derrière une perruque et écrit pour tous les autres.", pic: "sia"},
      {h: "Deux langues"},
      {p: "Baker Boy, de la terre d'Arnhem, rappe en yolngu matha et en anglais, avec un didgeridoo. Son père dansait dans le premier groupe de breakdance de la région.", pic: "baker"},
      {p: "En octobre 2023, le pays vote sur une Voix pour les peuples autochtones au Parlement. C'est non. Le lendemain, on rejoue Treaty."},
      {p: "Malcolm Young est mort en novembre 2017, deux semaines après son frère George. Angus, lui, a remis l'uniforme.", pic: "malcolm"},
      {note: "Demande le nom", p: "À Melbourne ou à Sydney, les concerts commencent souvent par un hommage aux propriétaires traditionnels du lieu. Le nom du peuple change à chaque ville. Il y en a des centaines."}
    ],
    keep: ["Loin de tout, l'Australie n'a plus besoin de partir pour être entendue.", "On y chante depuis soixante mille ans. Les amplis viennent d'arriver."]
  }
};
