/* Krautrock & Motorik, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Krautrock, Can (groupe), Faust (groupe), Neu!, Kraftwerk, Autobahn (album), Amon Düül, Tangerine Dream, Klaus Schulze, Zodiak Free Arts Lab, Damo Suzuki, Jaki Liebezeit, Conny Plank, Low (David Bowie), Manuel Göttsching, Einstürzende Neubauten, Stereolab. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  zero: {
    when: "1945-1967", place: "Allemagne de l'Ouest", title: "L'année zéro",
    here: "Zweibrücken, 1946. Des étudiants chargent des briques dans un wagon, à la main. Leur ville n'existe presque plus. Avant d'aller en cours, il faut déblayer.",
    story: [
      {h: "Le grand silence"},
      {p: "Les Allemands appellent ce moment l'heure zéro. On reconstruit vite, les usines, les routes, les magasins. Mais à table, on ne parle pas de la guerre. Un professeur, un juge, un policier ont souvent gardé leur place. Les enfants posent des questions, et on leur répond de finir leur assiette.", pic: "gravats"},
      {p: "À la radio passe le Schlager, une chanson douce sur la mer et l'amour. Pour beaucoup de jeunes, cette douceur est insupportable. Les vieux chants populaires ? Les nazis les ont trop chantés. Il n'y a plus rien à reprendre."},
      {h: "Des sons fabriqués"},
      {who: "Karlheinz Stockhausen", role: "Le savant fou de Cologne", pic: "stockhausen", p: "Orphelin de guerre, il a soigné des blessés à 16 ans. Dans les studios de la radio, à Cologne, il fabrique de la musique avec des générateurs électriques et des ciseaux. Chaque été, à Darmstadt, des compositeurs du monde entier se disputent pour savoir à quoi doit ressembler l'avenir. Deux de ses élèves, Holger Czukay et Irmin Schmidt, vont fonder un groupe de rock."},
      {p: "Sur les bancs de Darmstadt, on prend des notes très sérieuses.", pic: "cours"},
      {h: "La nuit de Hambourg"},
      {p: "Les soldats américains et anglais ont apporté le rock avec leurs radios. À Hambourg, le Star-Club fait jouer les Beatles, Jimi Hendrix et des dizaines de groupes locaux, qui copient de leur mieux. Un jour, quelqu'un demande : et nous, à quoi ressemblerait notre musique ? Personne n'a la réponse. Ils vont la chercher chacun de leur côté, dans des caves.", pic: "starclub"},
      {note: "Une langue embarrassante", p: "Chanter en allemand rappelle les discours. Chanter en anglais, c'est faire semblant. Une solution simple s'impose : ne presque pas chanter."}
    ],
    keep: ["Une génération refuse la musique de ses parents et ne veut pas copier celle des Américains.", "Elle a la page blanche, l'électricité, et beaucoup de colère. 1968 arrive."]
  },
  communes: {
    when: "1968-1970", place: "Berlin, Munich, Cologne", title: "Tout le monde est musicien",
    here: "Berlin-Ouest, 1968. Une arrière-salle peinte moitié en noir, moitié en blanc. Il y a des amplis, des poêles, un flipper, une batterie. Entre qui veut, joue qui veut, aussi longtemps qu'il veut.",
    story: [
      {h: "Le Zodiak"},
      {p: "L'endroit s'appelle le Zodiak. Il ne tiendra que quelques mois. Tangerine Dream y joue six heures d'affilée. Hans-Joachim Roedelius, masseur de métier, y frappe des bouts de ferraille. La règle est simple : si ça ressemble à un morceau connu, on arrête."},
      {p: "Dehors, la ville brûle. Le 11 avril 1968, on tire sur Rudi Dutschke, la voix des étudiants. Il reste un vélo sur le trottoir. Des milliers de jeunes attaquent les journaux qui l'avaient insulté.", pic: "velo"},
      {p: "Il survit, mais mourra des suites de ses blessures onze ans plus tard.", pic: "dutschke"},
      {h: "La vie en commun"},
      {p: "À Berlin, la Kommune 1 veut abolir la famille, la propriété et la porte des toilettes. Les journaux à scandale en raffolent. À Munich, une autre communauté, Amon Düül, joue tous ensemble, y compris ceux qui ne savent pas. Quelques-uns, lassés, fondent Amon Düül II pour jouer un peu mieux.", pic: "langhans"},
      {h: "Un château et un batteur"},
      {who: "Can", role: "Un orchestre sans chef", pic: "can", p: "À Cologne, deux élèves de Stockhausen, un batteur de jazz et un guitariste de 20 ans s'installent dans un château prêté par un ami collectionneur. Ils mettent tout au même niveau, improvisent des heures, et découpent les bandes ensuite. Leur premier chanteur est un sculpteur américain, Malcolm Mooney. Il crie si fort la même phrase qu'il finit par tomber malade."},
      {p: "Le château de Nörvenich, près de Cologne, avec ses statues un peu gênantes.", pic: "chateau"},
      {note: "Pourquoi ce drôle de nom ?", p: "Kraut veut dire chou. C'était l'insulte des soldats anglais pour les Allemands. Des journalistes de Londres ont collé le mot sur cette musique, pour rire. Les musiciens ne l'ont jamais beaucoup aimé."}
    ],
    keep: ["Des communes et des clubs sans règles inventent un rock sans refrain et sans vedette.", "Il leur manque un moteur. Deux déserteurs de Kraftwerk vont le construire."]
  },
  motorik: {
    when: "1971-1973", place: "Düsseldorf, Cologne, Wümme", title: "Tout droit, sans freiner",
    here: "Munich, mai 1970. Un Japonais aux cheveux jusqu'à la taille prie le soleil et hurle devant la terrasse d'un café. Deux clients se regardent. Tu fais quoi ce soir ? Rien. Tu veux chanter dans notre groupe ?",
    story: [
      {h: "Un métier trouvé dans la rue"},
      {who: "Damo Suzuki", role: "Il chante dans une langue qui n'existe pas", pic: "damo", p: "Il monte sur scène quelques heures plus tard, sans répétition. Il commence tout bas, puis explose. Presque toute la salle s'enfuit. Avec lui, Can enregistre Tago Mago et Ege Bamyası, dont la pochette est une boîte de gombos. En 1972, la chanson Spoon, générique d'un feuilleton, se vend à des centaines de milliers d'exemplaires."},
      {p: "Derrière, il y a Jaki Liebezeit. Un inconnu lui avait dit un soir : tu dois jouer monotone. Il l'a pris au sérieux. On dirait une machine, mais une machine qui respire.", pic: "liebezeit"},
      {h: "Le mot sur la route"},
      {p: "Klaus Dinger et Michael Rother quittent Kraftwerk et fondent Neu!, avec un point d'exclamation, comme sur une lessive. La batterie joue un seul rythme, toujours tout droit, sans jamais annoncer la suite. Des journalistes l'appellent motorik. Dinger préférait dire le rythme sans fin, ou la longue ligne droite.", pic: "rother"},
      {p: "Pour le deuxième album, l'argent manque. Ils remplissent la face B en passant leur 45 tours trop vite, puis trop lentement. Le public se sent volé. Vingt ans plus tard, on dira qu'ils ont inventé le remix."},
      {p: "Aux commandes, un ingénieur du son, Conny Plank, transforme une ferme en studio et fait sonner tout ce monde.", pic: "studio"},
      {h: "L'école de Wümme"},
      {p: "Un journaliste convainc une grosse maison de disques qu'il a trouvé les nouveaux Beatles. Avec l'avance, il loge le groupe Faust dans une vieille école de village, un an, sans surveillance. Ils jouent parfois nus et livrent un disque transparent, sans presque aucune chanson. La maison de disques s'étrangle.", pic: "faust"},
      {note: "Le rythme motorik", p: "Compte jusqu'à quatre, toujours pareil, avec la grosse caisse presque partout. Ferme les yeux. Tu es à l'avant d'une voiture, la nuit."}
    ],
    keep: ["Le motorik ne monte pas, ne descend pas : il avance. C'est le grand son de l'Allemagne nouvelle.", "À Düsseldorf, deux jeunes gens bien coiffés trouvent que même les guitares sont de trop."]
  },
  autobahn: {
    when: "1974-1976", place: "Düsseldorf, Berlin, Reims", title: "Une autoroute au hit-parade",
    here: "Novembre 1974. Tu montes dans une Coccinelle. La portière claque, le moteur tousse, un klaxon, et c'est parti pour vingt-deux minutes. Tu n'as pas quitté ta chambre.",
    story: [
      {h: "Des hommes en costume"},
      {who: "Kraftwerk", role: "La centrale électrique", pic: "kraftwerk", p: "Ralf Hütter et Florian Schneider sont fils de bonne famille. Ils coupent leurs cheveux, mettent une cravate et remplacent les tambours par des plaques de métal que l'on touche avec une baguette. Autobahn chante la joie de rouler sur l'autoroute. Raccourci à trois minutes, le morceau entre dans les classements américains. Beaucoup d'auditeurs croient entendre les Beach Boys. Fahren, en allemand, veut dire conduire."},
      {p: "Un journaliste les traite de robots. Ils trouvent l'idée excellente et en font fabriquer.", pic: "zurich"},
      {p: "Leur studio, Kling Klang, n'a ni sonnette ni téléphone. Pour les joindre, il faut appeler à l'heure exacte convenue.", pic: "klingklang"},
      {h: "Musique cosmique"},
      {p: "À Berlin, on regarde plutôt le ciel. Tangerine Dream achète un synthétiseur géant et sort Phaedra en 1974. Presque aucune batterie : des vagues de notes, réglées en direct par des machines capricieuses. Le disque entre dans le top 20 anglais sans une seule radio.", pic: "tangerine"},
      {p: "Klaus Schulze, leur ancien batteur, a vendu sa batterie. Seul, assis par terre, il compose des morceaux d'une demi-heure.", pic: "schulze"},
      {p: "En décembre 1974, Tangerine Dream joue dans la cathédrale de Reims. Six mille personnes se serrent là où il y en a deux mille d'habitude, sans assez de toilettes. Le pape est mis au courant. On interdit au groupe de rejouer dans une église."},
      {p: "Tout cela tient à une invention : le Minimoog, un synthétiseur que l'on peut porter sous le bras. Il coûte le prix d'une voiture, une Volkswagen par exemple.", pic: "minimoog"},
      {note: "Une musique sans blues", p: "Les groupes anglais viennent du blues. Kraftwerk dit s'inspirer du bruit des villes, des trains et de la chanson allemande des années 1920. C'est peut-être ce qui la rend si facile à programmer."}
    ],
    keep: ["L'Allemagne exporte ses machines, et cette fois, elles chantent.", "Dans une voiture, quelque part en Amérique, David Bowie écoute Autobahn en boucle."]
  },
  berlin: {
    when: "1977-1989", place: "Berlin-Ouest", title: "La ville entourée",
    here: "Berlin-Ouest, été 1977. Un studio au bord du Mur. Par la fenêtre, on voit un mirador et des gardes avec des jumelles. À l'intérieur, un Anglais maigre cherche une phrase.",
    story: [
      {h: "Le locataire du 155"},
      {p: "David Bowie a fui Los Angeles et la cocaïne. Il s'installe dans un appartement banal, au-dessus d'un magasin de pièces détachées, avec Iggy Pop. Il fait ses courses à vélo. Personne ne l'embête. Il a emporté ses disques de Neu!, de Can et de Kraftwerk, et cela s'entend sur Low et sur Heroes."},
      {p: "Iggy Pop enregistre The Idiot et Lust for Life la même année.", pic: "iggy"},
      {who: "Brian Eno", role: "L'homme aux cartes", pic: "eno", p: "Il travaille avec Bowie. Quand on est bloqués, il fait tirer une carte au hasard, avec un conseil bizarre écrit dessus. Avant cela, il était venu vivre quelques jours chez les musiciens de Harmonia, à la campagne. Il dit d'eux que c'est le groupe de rock le plus important du monde. Presque personne n'a alors acheté leurs disques."},
      {p: "À quelques centaines de mètres, la place la plus animée d'autrefois est un terrain vague avec des lapins.", pic: "mur"},
      {h: "Planet Rock"},
      {p: "En 1982, à New York, Afrika Bambaataa et le producteur Arthur Baker rejouent deux morceaux de Kraftwerk sous du rap. Planet Rock lance l'electro, et la techno de Detroit suivra. Des messieurs en cravate de Düsseldorf font danser le Bronx.", pic: "planet"},
      {h: "Une partie d'échecs"},
      {p: "En décembre 1981, Manuel Göttsching rentre de tournée. Il allume ses machines, prend sa guitare et joue une heure, d'un seul coup, pour avoir quelque chose à écouter dans l'avion. Cela s'appelle E2-E4, comme une ouverture d'échecs. Les DJ de house en feront une bible.", pic: "gottsching"},
      {h: "Des perceuses"},
      {p: "Einstürzende Neubauten, les bâtiments neufs qui s'écroulent, jouent avec des marteaux-piqueurs, des ressorts et de la tôle. À Londres, en 1984, ils percent la scène. Le directeur appelle la police.", pic: "neubauten"},
      {p: "Au club SO36, juste à côté du Mur, les punks ont leur propre salle des fêtes.", pic: "so36"},
      {note: "Pourquoi tant d'artistes ?", p: "Berlin-Ouest était une île entourée par l'Allemagne de l'Est. Les loyers y étaient très bas, les bars ouvraient toute la nuit, et les garçons qui y vivaient n'avaient pas de service militaire."}
    ],
    keep: ["Bowie, le hip-hop et la techno puisent dans ces disques que l'Allemagne n'achetait pas.", "Le 9 novembre 1989, le Mur s'ouvre. La jeunesse des deux côtés se met à danser dans les caves."]
  },
  aujourdhui: {
    when: "Depuis 1990", place: "Le monde entier", title: "La route ne finit pas",
    here: "Nous y sommes. Un festival, l'été, quelque part. La batterie joue le même rythme depuis onze minutes. Personne dans la foule n'a envie qu'il change.",
    story: [
      {h: "Les élèves"},
      {p: "Stereolab, à Londres, chante en français des idées politiques sur un rythme de Neu!. Radiohead reprend Can. LCD Soundsystem cite le nom de tous ces groupes dans une chanson moqueuse sur les collectionneurs.", pic: "stereolab"},
      {p: "À Chicago, Tortoise mélange le motorik au jazz, et l'on parle de post-rock.", pic: "tortoise"},
      {who: "Beak>", role: "Trois Anglais et peu de notes", pic: "beak", p: "Geoff Barrow, du groupe Portishead, joue la batterie et chante en même temps. Ils ont commencé avec une règle : enregistrer dans une seule pièce, en direct, sans rien ajouter après."},
      {h: "Les maîtres sur la route"},
      {p: "Irmin Schmidt, le dernier fondateur de Can encore en vie, a fait publier des concerts que l'on croyait perdus, sauvés par un admirateur qui cachait un micro dans son pantalon.", pic: "irmin"},
      {p: "Kraftwerk joue dans les musées, à New York et à Londres, avec des lunettes en trois dimensions. Florian Schneider est mort en 2020. Ralf Hütter continue, toujours derrière son pupitre, toujours sans dire bonjour."},
      {p: "Damo Suzuki a fait le tour du monde pendant vingt ans sans groupe. Dans chaque ville, il chantait avec des musiciens rencontrés une heure avant, sans rien préparer. Il est mort en 2024.", pic: "damo2"},
      {p: "Tangerine Dream tourne toujours, sans aucun de ses fondateurs.", pic: "dream"},
      {h: "Sur ta route"},
      {p: "Quand tu entends une publicité de voiture, une bande originale nocturne ou un morceau de rock qui refuse de freiner, tu entends des enfants de 1946. Ils cherchaient une musique sans passé. Elle a fini par avoir un très long avenir."},
      {note: "La troisième vague", p: "Faust existe maintenant en deux versions, qui portent le même nom et ne jouent pas ensemble. Aucune ne trouve cela étrange."}
    ],
    keep: ["Repartir de zéro a donné une musique que tout le monde a voulu reprendre.", "Le secret tient en un conseil : joue monotone, et regarde au loin."]
  }
};
