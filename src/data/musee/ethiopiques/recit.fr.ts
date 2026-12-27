/* Éthiopiques, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Arba Lijoch, Haile Selassie, Mulatu Astatke, Tilahun Gessesse, Mahmoud Ahmed, Alemayehu Eshete, Getatchew Mekurya, Derg, Éthiopiques, Hailu Mergia, Emahoy Tsegué-Maryam Guèbrou, Broken Flowers, Girma Bèyènè, The Ex, Ethio-jazz. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  empire: {
    when: "1896-1940", place: "Jérusalem, Addis-Abeba", title: "Quarante enfants et une fanfare",
    here: "Jérusalem, 1924. Un prince éthiopien visite un monastère arménien. Une fanfare d'orphelins joue pour lui. Il écoute, il pose des questions. Puis il décide de ramener tout l'orchestre à la maison.",
    story: [
      {h: "Un pays debout"},
      {p: "En 1896, à Adoua, l'Éthiopie a battu l'armée italienne qui voulait la coloniser. C'est presque unique en Afrique. Le tsar de Russie, impressionné, offre à l'empereur Ménélik des instruments de cuivre. On fait venir un professeur. Les premières trompettes sonnent sur les hauts plateaux."},
      {who: "Ras Tafari", role: "Le futur empereur Hailé Sélassié", pic: "tafari", p: "En voyage à Jérusalem, il rencontre quarante jeunes Arméniens rescapés du génocide. Il propose de les adopter et de leur payer un salaire. On les appelle les Arba Lijoch, les quarante enfants. Avec leur chef, Kevork Nalbandian, ils deviennent la première fanfare officielle du pays. Il compose même l'hymne national."},
      {p: "Sur cette photo, ils ont l'âge du collège et des uniformes tout neufs.", pic: "enfants"},
      {h: "Ce qu'il y avait avant"},
      {p: "Bien avant les trompettes, il y a l'azmari. Il va de maison en maison avec un violon à une seule corde, le masinqo. Il invente des vers sur les clients, flatte, se moque, et glisse des critiques dans des phrases à double sens. Les Éthiopiens appellent ça la cire et l'or : la cire, c'est ce que tu entends, l'or, ce qu'il faut comprendre.", pic: "azmari"},
      {p: "La grande lyre à dix cordes, la bégéna, ne sert qu'à prier. Son bourdonnement grave semble venir de sous la terre.", pic: "begena"},
      {h: "L'invasion"},
      {p: "En octobre 1935, Mussolini attaque de nouveau, avec des avions et des gaz interdits. L'empereur part en exil et va parler devant la Société des Nations, sans être aidé. Les musiciens se cachent ou se battent.", pic: "italie"},
      {note: "Une gamme à cinq notes", p: "La plupart des chansons utilisent cinq notes, mais pas celles auxquelles ton oreille s'attend. L'une de ces gammes, la tezeta, porte le nom de la nostalgie. On dit d'une chanson triste que c'est une tezeta."}
    ],
    keep: ["Une fanfare d'orphelins et de vieux chants moqueurs : voilà les deux parents de cette musique.", "Quand l'empereur revient, il veut des orchestres. Beaucoup d'orchestres."]
  },
  swinging: {
    when: "1941-1962", place: "Addis-Abeba", title: "Des soldats en smoking",
    here: "Addis-Abeba, 1955. Un théâtre tout neuf ouvre pour les vingt-cinq ans de règne. Dans la fosse, des musiciens de l'armée ont troqué l'uniforme contre un smoking.",
    story: [
      {h: "La musique appartient à l'État"},
      {p: "Revenu en 1941, l'empereur fait venir des professeurs étrangers. La police, l'armée et la Garde impériale ont chacune leur orchestre, avec leurs chanteurs et leurs danseurs. Aucun groupe privé n'existe. Pour être une vedette, il faut signer un engagement et obéir au colonel.", pic: "empereur"},
      {p: "Au Théâtre national, on joue des pièces de plusieurs heures avec du jazz entre les actes.", pic: "theatre"},
      {h: "Le saxophone qui crie"},
      {who: "Getatchew Mekurya", role: "Il joue comme un guerrier", pic: "getatchew", p: "Avant la bataille, les guerriers éthiopiens criaient leurs exploits, à toute vitesse, pour effrayer l'ennemi. Dans les années 1950, il imite ce cri avec son saxophone, en portant parfois une crinière de lion. Des critiques diront que c'est du free jazz, des années avant l'Amérique. Il répondait qu'il ne savait pas ce que c'était."},
      {p: "Le chanteur de la Garde, Tilahun Gessesse, rend le pays fou. On l'appelle simplement la Voix."},
      {h: "Le coup d'État manqué"},
      {p: "En décembre 1960, pendant que l'empereur est au Brésil, sa propre Garde se révolte. L'armée l'écrase en trois jours. Le célèbre Tilahun, soupçonné d'avoir chanté pour les rebelles, est arrêté un moment. Quelque chose vient de se fissurer."},
      {p: "Dans les bars, les jeunes rejouent au krar, une petite lyre, les airs qu'ils entendent sur la radio américaine. Elle émet d'une base militaire, à Asmara. Le rhythm and blues, le jazz et Elvis arrivent ainsi sur les hauts plateaux, sans visa ni valise.", pic: "krar"},
      {note: "Kagnew", p: "Près d'Asmara, une base de l'armée américaine diffuse du rhythm and blues sur sa radio. Les appelés revendent leurs disques et leurs pantalons. Toute une jeunesse apprend l'anglais avec Elvis et Ray Charles."}
    ],
    keep: ["Les meilleurs musiciens du pays sont des militaires, bien habillés et bien surveillés.", "La jeunesse veut des guitares, des pantalons serrés et des nuits plus longues."]
  },
  azmari: {
    when: "1963-1973", place: "Addis-Abeba, New York", title: "Swinging Addis",
    here: "Addis-Abeba, 1969, une nuit de week-end. Les clubs du quartier de Piazza débordent. Coupes afro, minijupes, cuivres à fond. Un homme passe de table en table avec une cigarette et un projet interdit.",
    story: [
      {h: "L'ingénieur au vibraphone"},
      {who: "Mulatu Astatke", role: "Le père de l'éthio-jazz", pic: "mulatu", p: "Sa famille l'envoie au pays de Galles pour qu'il devienne ingénieur. Il en revient musicien, après Londres, Boston, où il est le premier étudiant africain de l'école Berklee, et New York. Il a une idée : garder les cinq notes éthiopiennes dans la mélodie, et mettre autour les accords du jazz et des rythmes latins. Il faut que rien n'écrase rien. Il appelle ça l'éthio-jazz."},
      {p: "Il apporte aussi le vibraphone, un clavier de métal aux notes tremblantes. Quand il en joue à la télévision, certains le prennent pour un forgeron."},
      {p: "En 1973, Duke Ellington vient à Addis. Mulatu lui fait jouer un arrangement éthiopien. Le grand homme dit qu'il n'attendait pas cela d'un Africain. C'était censé être un compliment.", pic: "ellington"},
      {h: "Le disque interdit"},
      {p: "Seule une société de l'État a le droit de fabriquer des disques. Amha Eshèté, 24 ans, qui tient un magasin, décide de désobéir. Il fait presser des 45 tours en Inde, puis au Liban. On le menace, il continue. Entre 1969 et 1975, il publie une centaine de disques."},
      {p: "Alèmayèhu Eshèté chante le premier, avec les cris et la houppe d'un Elvis d'Abyssinie.", pic: "alemayehu"},
      {p: "Mahmoud Ahmed cirait des chaussures, puis réparait ce qui cassait dans un club. Un soir, le chanteur de l'orchestre n'est pas venu. Il est monté.", pic: "mahmoud"},
      {p: "La compagnie aérienne nationale emmène partout la mode et les disques. Les musiciens, eux, écoutent tout ce qui atterrit.", pic: "avion"},
      {note: "Pourquoi ça boite ?", p: "Beaucoup de morceaux tournent sur un rythme en six temps, le tchik-tchika. Ton pied hésite entre deux et trois. C'est voulu."}
    ],
    keep: ["Pendant cinq ans à peine, Addis invente une soul et un jazz que personne ne peut confondre.", "À la campagne, la famine tue en silence. En 1974, l'armée frappe à la porte du palais."]
  },
  derg: {
    when: "1974-1996", place: "Addis-Abeba, Washington", title: "Rentrez chez vous avant minuit",
    here: "Addis-Abeba, 12 septembre 1974. Des officiers font sortir un vieil homme de son palais et l'installent à l'arrière d'une Coccinelle Volkswagen. Trois mille ans de légende tiennent sur une banquette.",
    story: [
      {h: "Le silence"},
      {p: "Une junte, le Derg, prend le pouvoir. Le colonel Mengistu Hailé Mariam l'emporte sur ses rivaux en les faisant fusiller. La nuit appartient aux patrouilles. Le couvre-feu durera environ seize ans.", pic: "mengistu"},
      {p: "En 1977 et 1978, la Terreur rouge tue des dizaines de milliers de jeunes gens. On fait parfois payer aux familles le prix de la balle.", pic: "martyrs"},
      {p: "Une fête, ça commence tard. Sans la nuit, il n'y a plus de clubs, plus d'orchestres, plus de public. Amha Eshèté part en Amérique. Mulatu reste et enseigne. D'autres chantent pour le régime, ou se taisent."},
      {h: "De minuit à l'aube"},
      {who: "Hailu Mergia", role: "Le clavier qui jouait enfermé", pic: "musique", p: "Avec le Walias Band, il joue dans le grand hôtel Hilton. Le couvre-feu commence ? On ferme les portes, et l'orchestre joue jusqu'à 6 heures, avec le public à l'intérieur. En 1981, le groupe part en tournée aux États-Unis. Plusieurs musiciens ne remontent pas dans l'avion. Lui non plus."},
      {h: "La faim"},
      {p: "En 1984, la famine, aggravée par la guerre, tue des centaines de milliers de personnes. Le monde entier découvre l'Éthiopie à la télévision. Des vedettes de rock chantent pour elle, et l'on oublie qu'elle a une musique.", pic: "faim"},
      {p: "En mai 1991, les rebelles entrent dans la capitale. Mengistu s'enfuit au Zimbabwe. La nuit est rendue aux gens. On rallume les enseignes, on ressort les amplis. Mais une génération entière n'a jamais vu un orchestre jouer tard. Beaucoup de grands musiciens vivent désormais loin, à Washington.", pic: "chute"},
      {note: "La cassette", p: "Moins chère que le vinyle, et facile à cacher sous un siège. C'est par elle que la musique des exilés a continué d'entrer au pays."}
    ],
    keep: ["La dictature n'a pas interdit la musique : elle a interdit la nuit, et cela a suffi.", "Quelque part à Poitiers, un Français vient d'écouter un vinyle de Mahmoud Ahmed."]
  },
  collection: {
    when: "1997-2008", place: "Paris, Addis-Abeba, Hollywood", title: "L'homme qui cherchait les bandes",
    here: "Poitiers, 1984. Un ami prête à Francis Falceto un disque trouvé en Éthiopie. Il l'écoute, le réécoute, et n'y comprend rien. Un an plus tard, il est dans l'avion pour Addis, avec un visa de la dictature.",
    story: [
      {h: "Fouiller"},
      {p: "Il cherche les musiciens, les vendeurs, les vieux catalogues. Les bandes originales sont restées dans une usine d'Athènes. Il lui faut des années. En 1997 sort enfin le premier volume d'Éthiopiques. Il y en aura plus de trente. Chaque livret raconte une vie."},
      {who: "Emahoy Tsegué-Maryam Guèbrou", role: "La religieuse au piano", pic: "emahoy", p: "Fille d'une grande famille, violoniste et pianiste, elle devait étudier à Londres. On l'en a empêchée, elle n'a jamais su pourquoi. Elle est entrée au couvent et a marché pieds nus dix ans. Ses solos de piano, entre Chopin et l'Église éthiopienne, remplissent le volume 21. Elle a vécu dans une petite chambre d'un monastère de Jérusalem, avec son piano, jusqu'à 99 ans."},
      {h: "Bill Murray écoute Mulatu"},
      {p: "Le cinéaste Jim Jarmusch entend Mulatu et en met partout dans son film Broken Flowers, en 2005. @murray", pic: "jarmusch"},
      {p: "L'acteur Bill Murray y roule des heures en écoutant ce vibraphone étrange. Des milliers de spectateurs sortent du cinéma en demandant qui c'est. À plus de 60 ans, Mulatu recommence une carrière mondiale."},
      {h: "Punk et crinière"},
      {p: "Un groupe de punk hollandais, The Ex, admire Getatchew Mekurya. Le vieux saxophoniste accepte de jouer avec eux. Il trouve qu'ils font du bon bruit. Ils tourneront ensemble pendant dix ans.", pic: "theex"},
      {p: "Le danseur Melaku Belay, qui a dormi dans la rue, fait trembler ses épaules à une vitesse incroyable. Cette danse s'appelle l'eskista. Elle part des épaules et du cou, pas des hanches. Son petit club s'appelle Fendika.", pic: "belay"},
      {note: "Le numéro 4", p: "Le volume 4 d'Éthiopiques, consacré à Mulatu, est le plus vendu de la série. C'est souvent par lui qu'on entre."}
    ],
    keep: ["Une collection de disques a sauvé une musique que son propre pays risquait d'oublier.", "Les vieux maîtres sont de retour sur scène, et des jeunes veulent apprendre."]
  },
  aujourdhui: {
    when: "Depuis 2009", place: "Addis, Londres, Paris, Washington", title: "Le taxi de l'aéroport",
    here: "Nous y sommes. Washington, 2012. Un chauffeur de taxi attend un client à l'aéroport. Dans le coffre, il y a un clavier à piles. Entre deux courses, il s'assoit à l'arrière et joue.",
    story: [
      {h: "La deuxième vie de Hailu"},
      {p: "C'est Hailu Mergia. Un collectionneur américain a trouvé une de ses cassettes de 1985 dans une boutique éthiopienne, et l'appelle. En 2013, le disque ressort. Il a 67 ans et il reprend la route, cette fois assis devant l'orgue."},
      {h: "Un son que l'on emprunte"},
      {p: "En 2010, le rappeur Nas et Damian Marley construisent un morceau sur un air de Mulatu. Les producteurs de hip-hop adorent ces mélodies : trois notes, et le décor est posé.", pic: "nas"},
      {who: "Girma Bèyènè", role: "Pompiste pendant des années", pic: "girma", p: "Auteur et arrangeur de l'âge d'or, il avait arrêté la musique en Amérique et servait de l'essence. Des Français du groupe Akalé Wubé l'aident à refaire un disque, sorti en 2017. Il s'appelle Mistakes on Purpose, des erreurs volontaires."},
      {h: "Les nouveaux"},
      {p: "Mulatu enregistre avec les Londoniens des Heliocentrics, puis avec des Australiens. En 2025, à plus de 80 ans, il annonce sa tournée d'adieu.", pic: "helio"},
      {p: "Etenesh Wassié chante la tradition des azmaris avec une basse saturée.", pic: "etenesh"},
      {p: "Meklit Hadero, arrivée enfant en Amérique, mélange folk et gammes éthiopiennes.", pic: "meklit"},
      {p: "À Addis, des tours de verre poussent partout. Le quartier de Kazanchis, où chantaient les azmaris, a été presque entièrement rasé. La musique déménage encore.", pic: "ville"},
      {h: "Les adieux"},
      {p: "Alèmayèhu Eshèté est mort en 2021, quelques jours avant de remonter sur scène. Emahoy s'est éteinte en mars 2023."},
      {note: "Une année de retard", p: "L'Éthiopie a son propre calendrier, avec treize mois et sept ou huit ans de moins que le nôtre. Là-bas, l'an 2000 a été fêté en septembre 2007. Ses musiciens ont pris l'habitude d'arriver en même temps trop tôt et trop tard."}
    ],
    keep: ["L'âge d'or a duré cinq ans, l'oubli vingt-cinq, et la suite est en train de s'écrire.", "Quarante orphelins voulaient seulement une maison. On joue encore leur fanfare."]
  }
};
