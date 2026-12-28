/* Éthiopiques, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : Arba Lijoch, Haile Selassie, Mulatu Astatke, Tilahun Gessesse, Mahmoud Ahmed, Alemayehu Eshete, Getatchew Mekurya, Derg, Éthiopiques, Hailu Mergia, Emahoy Tsegué-Maryam Guèbrou, Broken Flowers, Girma Bèyènè, The Ex, Ethio-jazz. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  empire: {
    when: "1896-1940", place: "Jérusalem, Addis-Abeba", title: "Quarante enfants et une fanfare",
    here: "Jérusalem, 1924. Un prince éthiopien visite un monastère arménien. Une fanfare d'orphelins joue pour lui. Il écoute, il pose des questions. Puis il décide de ramener tout l'orchestre à la maison.", open: "tafari",
    story: [
      {h: "Un pays debout"},
      {p: "En 1896, à Adoua, l'Éthiopie a battu l'armée italienne qui voulait la coloniser. C'est presque unique en Afrique. Le tsar de Russie, impressionné, offre à l'empereur Ménélik des instruments de cuivre. On fait venir un professeur. Les premières trompettes sonnent sur les hauts plateaux. Avant cela, la musique officielle, c'étaient de longues trompes droites et des tambours, que l'on promenait devant le souverain. On garde les deux. Les jours de fête, on ne s'entend plus."},
      {who: "Ras Tafari", role: "Le futur empereur Hailé Sélassié", p: "En voyage à Jérusalem, il rencontre quarante jeunes Arméniens rescapés du génocide. Il propose de les adopter et de leur payer un salaire. On les appelle les Arba Lijoch, les quarante enfants. Avec leur chef, Kevork Nalbandian, ils deviennent la première fanfare officielle du pays. Il compose même l'hymne national. En 1930, il devient empereur sous le nom de Hailé Sélassié. À l'autre bout du monde, des Jamaïcains pauvres voient sa photo dans le journal et le tiennent pour un dieu. Il est aussi surpris que tout le monde."},
      {p: "Sur cette photo, ils ont l'âge du collège et des uniformes tout neufs. Ils ont perdu leurs parents et leur pays. On leur donne une langue de plus, un lit et une trompette.", pic: "enfants"},
      {h: "Ce qu'il y avait avant"},
      {p: "Bien avant les trompettes, il y a l'azmari. Il va de maison en maison avec un violon à une seule corde, le masinqo. Il invente des vers sur les clients, flatte, se moque, et glisse des critiques dans des phrases à double sens. Les Éthiopiens appellent ça la cire et l'or : la cire, c'est ce que tu entends, l'or, ce qu'il faut comprendre. Le client rit, puis se demande ce qu'il vient d'entendre.", pic: "azmari"},
      {p: "La grande lyre à dix cordes, la bégéna, ne sert qu'à prier. Son bourdonnement grave semble venir de sous la terre.", pic: "begena"},
      {p: "L'Église, elle, chante depuis plus de mille ans. Une légende dit que le premier maître, Yared, avait appris ses airs auprès de trois oiseaux. Un jour, il chantait si bien que le roi, bouleversé, lui planta sa lance dans le pied sans s'en apercevoir. Ni l'un ni l'autre ne s'arrêta."},
      {h: "L'invasion"},
      {p: "En octobre 1935, Mussolini attaque de nouveau, avec des avions et des gaz interdits. L'empereur part en exil et va parler devant la Société des Nations, sans être aidé. Les musiciens se cachent ou se battent. On se souvient encore, dans les familles, de ceux qui ne sont pas rentrés.", pic: "italie"},
      {note: "Une gamme à cinq notes", p: "La plupart des chansons utilisent cinq notes, mais pas celles auxquelles ton oreille s'attend. L'une de ces gammes, la tezeta, porte le nom de la nostalgie. On dit d'une chanson triste que c'est une tezeta. Apprends à la reconnaître : elle ne te lâchera plus."}
    ],
    keep: ["Une fanfare d'orphelins et de vieux chants moqueurs : voilà les deux parents de cette musique.", "Quand l'empereur revient, il veut des orchestres. Beaucoup d'orchestres."],
    next: "Cinq ans d'occupation, puis l'empereur rentre dans sa capitale, en mai 1941. Il retrouve ses palais et beaucoup de ruines. Un pays moderne, pense-t-il, doit avoir des écoles, des avions et de bons orchestres. Pour les orchestres, il s'adresse aux seuls gens qui obéissent : les militaires."
  },
  swinging: {
    when: "1941-1962", place: "Addis-Abeba", title: "Des soldats en smoking",
    here: "Addis-Abeba, 1955. Un théâtre tout neuf ouvre pour les vingt-cinq ans de règne. Dans la fosse, des musiciens de l'armée ont troqué l'uniforme contre un smoking.", open: "empereur",
    story: [
      {h: "La musique appartient à l'État"},
      {p: "Revenu en 1941, l'empereur fait venir des professeurs étrangers. La police, l'armée et la Garde impériale ont chacune leur orchestre, avec leurs chanteurs et leurs danseurs. Aucun groupe privé n'existe. Pour être une vedette, il faut signer un engagement et obéir au colonel. On répète en rang, on salue, et l'on joue une valse. Certains soirs, ces mêmes hommes accompagnent des chansons d'amour, avec six saxophones et des chaussures cirées."},
      {p: "Au Théâtre national, on joue des pièces de plusieurs heures avec du jazz entre les actes. Le neveu de Nalbandian, Nersès, y dirige l'orchestre et le chœur. C'est lui qui apprend aux cuivres à respecter les vieilles gammes, au lieu de les corriger. Sans cette politesse, rien de la suite n'aurait eu lieu.", pic: "theatre"},
      {h: "Le saxophone qui crie"},
      {p: "Le violon à une corde des azmaris a, lui aussi, une voix qui racle et qui supplie. Écoute-le juste avant un saxophone d'ici, et tu entendras le père et le fils.", pic: "masinqo"},
      {who: "Getatchew Mekurya", role: "Il joue comme un guerrier", pic: "getatchew", p: "Avant la bataille, les guerriers éthiopiens criaient leurs exploits, à toute vitesse, pour effrayer l'ennemi. Dans les années 1950, il imite ce cri avec son saxophone, en portant parfois une crinière de lion. Des critiques diront que c'est du free jazz, des années avant l'Amérique. Il répondait qu'il ne savait pas ce que c'était."},
      {p: "Le chanteur de la Garde, Tilahun Gessesse, rend le pays fou. On l'appelle simplement la Voix. Il est entré là presque enfant, en s'enfuyant de chez son grand-père pour chanter. Quand il mourra, en 2009, on lui fera des funérailles nationales."},
      {p: "Parmi ces uniformes, il y a aussi des femmes. Bezunesh Bekele chante avec l'orchestre de la Garde, d'une voix grave et droite. On la comparera aux grandes chanteuses de soul américaines, alors qu'elle avait commencé avant de les entendre."},
      {h: "Le coup d'État manqué"},
      {p: "En décembre 1960, pendant que l'empereur est au Brésil, sa propre Garde se révolte. L'armée l'écrase en trois jours. Le célèbre Tilahun, soupçonné d'avoir chanté pour les rebelles, est arrêté un moment. Quelque chose vient de se fissurer. On remet les chaises en place, on rejoue les mêmes airs, et chacun surveille un peu son voisin."},
      {p: "Dans les bars, les jeunes rejouent au krar, une petite lyre, les airs qu'ils entendent sur la radio américaine. Elle émet d'une base militaire, à Asmara. Le rhythm and blues, le jazz et Elvis arrivent ainsi sur les hauts plateaux, sans visa ni valise.", pic: "krar"},
      {note: "Kagnew", p: "Près d'Asmara, une base de l'armée américaine diffuse du rhythm and blues sur sa radio. Les appelés revendent leurs disques et leurs pantalons. Toute une jeunesse apprend l'anglais avec Elvis et Ray Charles. Les airs changent de poche, puis de vitesse, et personne ne demande la permission."}
    ],
    keep: ["Les meilleurs musiciens du pays sont des militaires, bien habillés et bien surveillés.", "La jeunesse veut des guitares, des pantalons serrés et des nuits plus longues."],
    next: "Les orchestres en uniforme jouent toujours, mais les musiciens s'ennuient. Le soir, ils retirent leur veste et vont jouer ailleurs, sous un autre nom. En Angleterre, puis en Amérique, un étudiant sérieux abandonne ses cours d'ingénieur. Il prépare un mélange, comme on prépare une expérience."
  },
  azmari: {
    when: "1963-1973", place: "Addis-Abeba, New York", title: "Swinging Addis",
    here: "Addis-Abeba, 1969, une nuit de week-end. Les clubs du quartier de Piazza débordent. Coupes afro, minijupes, cuivres à fond. Un homme passe de table en table avec une cigarette et un projet interdit.", open: "mahmoud",
    story: [
      {p: "Dans la journée, on croise des ânes, des Fiat et des messieurs en costume anglais. Des jeunes Américains, venus enseigner dans les écoles, ont laissé des disques de soul derrière eux. Le samedi, toute la ville veut ressembler à une pochette.", pic: "rue"},
      {h: "L'ingénieur au vibraphone"},
      {who: "Mulatu Astatke", role: "Le père de l'éthio-jazz", pic: "mulatu", p: "Sa famille l'envoie au pays de Galles pour qu'il devienne ingénieur. Il en revient musicien, après Londres, Boston, où il est le premier étudiant africain de l'école Berklee, et New York. Il a une idée : garder les cinq notes éthiopiennes dans la mélodie, et mettre autour les accords du jazz et des rythmes latins. Il faut que rien n'écrase rien. Il appelle ça l'éthio-jazz. Il compare cela à la chimie : il faut mettre les bonnes doses, sinon tout explose."},
      {p: "Il apporte aussi le vibraphone, un clavier de métal aux notes tremblantes. Quand il en joue à la télévision, certains le prennent pour un forgeron. Il s'en amuse encore. Le forgeron, dans les vieilles croyances, est un peu sorcier, et ce n'était pas si mal vu."},
      {p: "En 1973, Duke Ellington vient à Addis. Mulatu lui fait jouer un arrangement éthiopien. Le grand homme dit qu'il n'attendait pas cela d'un Africain. C'était censé être un compliment. Sur la photo de la rencontre, ils sont habillés pareil, et ils ont l'air de deux ministres.", pic: "ellington"},
      {h: "Le disque interdit"},
      {p: "Seule une société de l'État a le droit de fabriquer des disques. Amha Eshèté, 24 ans, qui tient un magasin, décide de désobéir. Il fait presser des 45 tours en Inde, puis au Liban. On le menace, il continue. Entre 1969 et 1975, il publie une centaine de disques. Il va lui-même chercher les chanteurs, paie l'orchestre, et surveille les pochettes. Son commerce est minuscule. Sans lui, nous n'aurions presque rien de cette époque."},
      {p: "Alèmayèhu Eshèté chante le premier, avec les cris et la houppe d'un Elvis d'Abyssinie. Il s'était enfui de chez lui, enfant, pour aller à Hollywood à pied. On l'a rattrapé au bord de la mer.", pic: "alemayehu"},
      {p: "Mahmoud Ahmed cirait des chaussures, puis réparait ce qui cassait dans un club. Un soir, le chanteur de l'orchestre n'est pas venu. Il est monté. On ne l'a plus laissé redescendre. Sa voix monte en vrilles, comme de la fumée d'encens."},
      {p: "La compagnie aérienne nationale emmène partout la mode et les disques. Les musiciens, eux, écoutent tout ce qui atterrit. Une hôtesse peut ainsi rapporter de Rome ce que toute la ville portera le mois suivant.", pic: "avion"},
      {note: "Pourquoi ça boite ?", p: "Beaucoup de morceaux tournent sur un rythme en six temps, le tchik-tchika. Ton pied hésite entre deux et trois. C'est voulu. Laisse-la hésiter."}
    ],
    keep: ["Pendant cinq ans à peine, Addis invente une soul et un jazz que personne ne peut confondre.", "À la campagne, la famine tue en silence. En 1974, l'armée frappe à la porte du palais."],
    next: "Pendant que l'on danse à Piazza, on meurt de faim dans la province du Wollo, et le palais ne veut pas en parler. Un film anglais montre ce que l'on cachait. Les étudiants défilent, les soldats aussi. L'orchestre joue encore un peu, comme sur un bateau qui penche."
  },
  derg: {
    when: "1974-1996", place: "Addis-Abeba, Washington", title: "Rentrez chez vous avant minuit",
    here: "Addis-Abeba, 12 septembre 1974. Des officiers font sortir un vieil homme de son palais et l'installent à l'arrière d'une Coccinelle Volkswagen. Trois mille ans de légende tiennent sur une banquette.", open: "chute",
    story: [
      {p: "L'empereur meurt l'année suivante, prisonnier dans son propre palais. On dira longtemps qu'il était malade. On apprendra ensuite qu'il avait été tué, et enterré en cachette."},
      {h: "Le silence"},
      {p: "Une junte, le Derg, prend le pouvoir. Le colonel Mengistu Hailé Mariam l'emporte sur ses rivaux en les faisant fusiller. La nuit appartient aux patrouilles. Le couvre-feu durera environ seize ans. Un soir, il lève devant la foule des bouteilles pleines d'un liquide rouge et les jette au sol. Tout le monde comprend le message.", pic: "mengistu"},
      {p: "En 1977 et 1978, la Terreur rouge tue des dizaines de milliers de jeunes gens. On fait parfois payer aux familles le prix de la balle. Aujourd'hui, un musée garde leurs photos d'identité. Ils ont l'âge des clients de Piazza.", pic: "martyrs"},
      {p: "Une fête, ça commence tard. Sans la nuit, il n'y a plus de clubs, plus d'orchestres, plus de public. Amha Eshèté part en Amérique. Mulatu reste et enseigne. D'autres chantent pour le régime, ou se taisent. Dans chaque quartier, on organise des troupes de chant pour vanter les récoltes et l'armée. On y apprend tout de même à jouer juste."},
      {h: "De minuit à l'aube"},
      {who: "Hailu Mergia", role: "Le clavier qui jouait enfermé", pic: "musique", p: "Avec le Walias Band, il joue dans le grand hôtel Hilton. Le couvre-feu commence ? On ferme les portes, et l'orchestre joue jusqu'à 6 heures, avec le public à l'intérieur. En 1981, le groupe part en tournée aux États-Unis. Plusieurs musiciens ne remontent pas dans l'avion. Lui non plus. Imagine la scène. Dehors, des soldats et des chiens. Dedans, une centaine de personnes en tenue de soirée, obligées de danser jusqu'au matin, faute de pouvoir rentrer."},
      {p: "Une jeune chanteuse, Aster Aweke, part elle aussi en Amérique, au début des années 1980. Elle chante dans des restaurants de Washington, entre deux plats. Sa voix peut trembler sur une seule syllabe pendant dix secondes. Les cassettes rentrent au pays sans elle, et la rendent célèbre là où elle n'est plus."},
      {h: "La faim"},
      {p: "En 1984, la famine, aggravée par la guerre, tue des centaines de milliers de personnes. Le monde entier découvre l'Éthiopie à la télévision. Des vedettes de rock chantent pour elle, et l'on oublie qu'elle a une musique. Le mot Éthiopie devient, pour des millions d'enfants d'Europe, l'image d'un ventre vide. Les Éthiopiens, eux, se demandent où est passé leur saxophone.", pic: "faim"},
      {p: "En mai 1991, les rebelles entrent dans la capitale. Mengistu s'enfuit au Zimbabwe. La nuit est rendue aux gens. On rallume les enseignes, on ressort les amplis. Mais une génération entière n'a jamais vu un orchestre jouer tard. Beaucoup de grands musiciens vivent désormais loin, à Washington. Dans les garages de cette ville, on répète le dimanche, après la messe."},
      {note: "La cassette", p: "Moins chère que le vinyle, et facile à cacher sous un siège. C'est par elle que la musique des exilés a continué d'entrer au pays. Elle s'use, on la recopie, et le chanteur finit par avoir l'air de chanter sous l'eau."}
    ],
    keep: ["La dictature n'a pas interdit la musique : elle a interdit la nuit, et cela a suffi.", "Quelque part à Poitiers, un Français vient d'écouter un vinyle de Mahmoud Ahmed."],
    next: "Voilà donc un âge d'or enfermé dans des boîtes. Les disques d'Amha dorment chez des particuliers, rayés, sans pochette. Personne ne pense à les réveiller. Personne, sauf un organisateur de concerts de Poitiers, un peu têtu, qui a entendu un soir quelque chose qu'il ne comprenait pas."
  },
  collection: {
    when: "1997-2008", place: "Paris, Addis-Abeba, Hollywood", title: "L'homme qui cherchait les bandes",
    here: "Poitiers, 1984. Un ami prête à Francis Falceto un disque trouvé en Éthiopie. Il l'écoute, le réécoute, et n'y comprend rien. Un an plus tard, il est dans l'avion pour Addis, avec un visa de la dictature.", open: "jarmusch",
    story: [
      {h: "Fouiller"},
      {p: "Il cherche les musiciens, les vendeurs, les vieux catalogues. Les bandes originales sont restées dans une usine d'Athènes. Il lui faut des années. En 1997 sort enfin le premier volume d'Éthiopiques. Il y en aura plus de trente. Chaque livret raconte une vie. Dès 1986, il avait réussi à faire sortir en Europe un disque de Mahmoud Ahmed, Erè Mèla Mèla. Des critiques américains en étaient restés bouche ouverte. Ce n'était qu'un hors-d'œuvre."},
      {who: "Emahoy Tsegué-Maryam Guèbrou", role: "La religieuse au piano", pic: "emahoy", p: "Fille d'une grande famille, violoniste et pianiste, elle devait étudier à Londres. On l'en a empêchée, elle n'a jamais su pourquoi. Elle est entrée au couvent et a marché pieds nus dix ans. Ses solos de piano, entre Chopin et l'Église éthiopienne, remplissent le volume 21. Elle a vécu dans une petite chambre d'un monastère de Jérusalem, avec son piano, jusqu'à 99 ans. Le peu d'argent de ses disques est allé à des orphelins et à des étudiants."},
      {h: "Bill Murray écoute Mulatu"},
      {p: "Le cinéaste Jim Jarmusch entend Mulatu et en met partout dans son film Broken Flowers, en 2005. @murray"},
      {p: "L'acteur Bill Murray y roule des heures en écoutant ce vibraphone étrange. Des milliers de spectateurs sortent du cinéma en demandant qui c'est. À plus de 60 ans, Mulatu recommence une carrière mondiale. Un film peut faire cela, à des milliers de kilomètres."},
      {p: "Dans l'histoire, un voisin éthiopien, passionné de romans policiers, lui grave un disque pour la route. C'est ainsi que Mulatu entre dans une voiture américaine, et dans des milliers de salons.", pic: "murray"},
      {h: "Punk et crinière"},
      {p: "Un groupe de punk hollandais, The Ex, admire Getatchew Mekurya. Le vieux saxophoniste accepte de jouer avec eux. Il trouve qu'ils font du bon bruit. Ils tourneront ensemble pendant dix ans. Sur scène, c'est le vieux monsieur qui décide, et les punks suivent. On n'avait jamais vu autant de cheveux gris dans une salle de punk.", pic: "theex"},
      {p: "Sur scène, il a plus de soixante-dix ans et une cape. Il souffle face au danseur, et l'on ne sait plus lequel provoque l'autre.", pic: "duo"},
      {p: "Le danseur Melaku Belay, qui a dormi dans la rue, fait trembler ses épaules à une vitesse incroyable. Cette danse s'appelle l'eskista. Elle part des épaules et du cou, pas des hanches. Son petit club s'appelle Fendika. On y vient de partout, on s'assoit sur des tabourets, et l'on repart avec le cou douloureux.", pic: "belay"},
      {note: "Le numéro 4", p: "Le volume 4 d'Éthiopiques, consacré à Mulatu, est le plus vendu de la série. C'est souvent par lui qu'on entre. Commence tard le soir, avec une petite lampe."}
    ],
    keep: ["Une collection de disques a sauvé une musique que son propre pays risquait d'oublier.", "Les vieux maîtres sont de retour sur scène, et des jeunes veulent apprendre."],
    next: "Les disques font le tour du monde, et les musiciens redécouverts reçoivent des invitations. Certains sont trop vieux, d'autres ont vendu leur instrument. À Washington, il en reste un que personne n'a encore appelé. Il conduit un taxi, et il n'a jamais arrêté de répéter."
  },
  aujourdhui: {
    when: "Depuis 2009", place: "Addis, Londres, Paris, Washington", title: "Le taxi de l'aéroport",
    here: "Nous y sommes. Washington, 2012. Un chauffeur de taxi attend un client à l'aéroport. Dans le coffre, il y a un clavier à piles. Entre deux courses, il s'assoit à l'arrière et joue.", open: "ville",
    story: [
      {h: "La deuxième vie de Hailu"},
      {p: "C'est Hailu Mergia. Un collectionneur américain a trouvé une de ses cassettes de 1985 dans une boutique éthiopienne, et l'appelle. En 2013, le disque ressort. Il a 67 ans et il reprend la route, cette fois assis devant l'orgue. Il s'était enregistré tout seul, à l'époque, avec un accordéon et des machines. Il avait presque oublié cette cassette. Au premier concert, des jeunes gens connaissent les airs mieux que lui."},
      {h: "Un son que l'on emprunte"},
      {p: "En 2010, le rappeur Nas et Damian Marley construisent un morceau sur un air de Mulatu. Les producteurs de hip-hop adorent ces mélodies : trois notes, et le décor est posé. Le vieux maître est payé, cité, et invité. Ce n'est pas toujours le cas dans cette histoire.", pic: "nas"},
      {who: "Girma Bèyènè", role: "Pompiste pendant des années", pic: "girma", p: "Auteur et arrangeur de l'âge d'or, il avait arrêté la musique en Amérique et servait de l'essence. Des Français du groupe Akalé Wubé l'aident à refaire un disque, sorti en 2017. Il s'appelle Mistakes on Purpose, des erreurs volontaires. On l'avait connu élégant, une main sur le piano. On le retrouve avec la même élégance, et quarante ans de silence."},
      {h: "Les nouveaux"},
      {p: "Mulatu enregistre avec les Londoniens des Heliocentrics, puis avec des Australiens. En 2025, à plus de 80 ans, il annonce sa tournée d'adieu. Il parle encore de son expérience de chimie, qui n'est pas finie.", pic: "helio"},
      {p: "Etenesh Wassié chante la tradition des azmaris avec une basse saturée. Elle peut passer du murmure au cri sans prévenir ses voisins de table.", pic: "etenesh"},
      {p: "Meklit Hadero, arrivée enfant en Amérique, mélange folk et gammes éthiopiennes. Elle dit que la musique est la seule valise que l'on ne pèse jamais à l'aéroport.", pic: "meklit"},
      {p: "Au pays aussi, on invente. Rophnan, chanteur et producteur, prend des chants de village et les fait passer par ses machines, devant des foules immenses. Les parents reconnaissent les airs, les enfants reconnaissent les basses. Pour une fois, on danse sans se disputer."},
      {p: "À Addis, des tours de verre poussent partout. Le quartier de Kazanchis, où chantaient les azmaris, a été presque entièrement rasé. La musique déménage encore. On coule du béton là où l'on improvisait des moqueries."},
      {p: "Au nord, une guerre terrible a ravagé le Tigré de 2020 à 2022. Elle a fait des centaines de milliers de morts et séparé des musiciens qui partageaient la même scène. On chante de nouveau des tezetas, et elles ne parlent plus seulement d'amour."},
      {h: "Les adieux"},
      {p: "Alèmayèhu Eshèté est mort en 2021, quelques jours avant de remonter sur scène. Emahoy s'est éteinte en mars 2023. Getatchew Mekurya, le guerrier au saxophone, était parti en 2016."},
      {note: "Une année de retard", p: "L'Éthiopie a son propre calendrier, avec treize mois et sept ou huit ans de moins que le nôtre. Là-bas, l'an 2000 a été fêté en septembre 2007. Ses musiciens ont pris l'habitude d'arriver en même temps trop tôt et trop tard. Demande-leur l'heure : là-bas, la journée commence au lever du soleil."}
    ],
    keep: ["L'âge d'or a duré cinq ans, l'oubli vingt-cinq, et la suite est en train de s'écrire.", "Quarante orphelins voulaient seulement une maison. On joue encore leur fanfare."]
  }
};
