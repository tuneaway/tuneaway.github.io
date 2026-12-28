/* New wave, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : New wave, Talking Heads, Blondie, Devo, Elvis Costello, Stiff Records, Ian Dury, Joy Division, Gary Numan, Kraftwerk, Yellow Magic Orchestra, OMD, The Human League, The B-52's, Blitz Kids, Visage, Ultravox, Soft Cell, Depeche Mode, MTV, Duran Duran, Eurythmics, Culture Club, New Order, Nena, Falco, Trio, Étienne Daho, a-ha, Pet Shop Boys, The Weeknd, Molchat Doma. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  newyork: {
    when: "1975-1976", place: "New York, Akron", title: "Ne dites pas punk",
    here: "New York, juin 1975. Dans un bar du Bowery, trois étudiants en art passent en première partie des Ramones. Le chanteur a l'air terrifié, et c'est justement cela que l'on ne peut plus quitter des yeux.",
    story: [
      {h: "Des étudiants sages"},
      {who: "Talking Heads", role: "David Byrne, Tina Weymouth, Chris Frantz", pic: "heads", p: "Ils se sont rencontrés dans une école d'art. Ils aiment la soul, les dessins et les phrases bizarres. Tina Weymouth a appris la basse parce qu'il manquait quelqu'un. Pas de cuir, pas de cris : ils ont l'air de vendre des assurances. C'est ce qui les rend inquiétants."},
      {p: "Tout se passe au CBGB, où les punks jouent aussi. Personne ne voit encore deux familles.", pic: "cbgb"},
      {p: "Blondie joue du rock des années 1960 avec un sourire en coin. Debbie Harry, la chanteuse, a été serveuse et danseuse. Elle a déjà trente ans, et elle sait exactement ce qu'elle fait de son image.", pic: "blondie"},
      {h: "Un mot plus vendable"},
      {p: "Seymour Stein signe ces groupes sur son label, Sire. Mais les radios américaines ont peur du mot punk. Il demande donc à tout le monde de dire new wave, nouvelle vague, comme le cinéma français. Au début, les deux mots désignent la même chose. Puis ils se séparent.", pic: "stein"},
      {h: "Loin de New York"},
      {p: "Dans l'Ohio, cinq garçons ont une théorie : l'humanité ne progresse plus, elle recule. Certains étaient étudiants à Kent State en 1970, le jour où la garde nationale y a tué quatre jeunes. Ils s'appellent Devo, comme dé-évolution. Ils jouent en combinaisons, comme des robots mal réglés.", pic: "devo"},
      {note: "Alors, c'est quoi ?", p: "Personne n'a jamais été d'accord. Un groupe new wave peut avoir des guitares ou aucune, être joyeux ou sinistre. Ce qu'ils ont en commun : ils viennent après le punk, ils n'ont pas peur du bizarre, et ils veulent quand même que l'on danse."}
    ],
    keep: ["Talking Heads, Blondie et Devo sortent du punk avec d'autres idées et d'autres habits.", "Le nom new wave est choisi parce que le mot punk fait peur aux radios."]
  },
  londres: {
    when: "1977-1978", place: "Londres, Manchester", title: "Des lunettes et des nerfs",
    here: "New York, 17 décembre 1977, en direct à la télévision. Un Anglais à grosses lunettes commence sa chanson, s'arrête au bout de quelques secondes, s'excuse, et en joue une autre, interdite. On ne le réinvitera pas de sitôt.",
    story: [
      {h: "Un petit label"},
      {p: "Stiff Records commence avec 400 livres empruntées. On y engage ceux dont personne ne veut : trop vieux, trop laids, trop drôles."},
      {who: "Elvis Costello", role: "L'employé en colère", pic: "costello", p: "Declan MacManus travaillait sur un ordinateur, dans une usine de cosmétiques, et écrivait la nuit. On lui donne le prénom d'une légende et des lunettes d'un autre temps. Ses chansons sont courtes, pleines de rancune et de mélodies parfaites. Il en écrira des centaines, dans tous les styles."},
      {p: "Ian Dury, que la polio a rendu boiteux enfant, a trente-cinq ans quand il devient une vedette. Il parle plus qu'il ne chante, avec l'accent de Londres et beaucoup de tendresse.", pic: "dury"},
      {p: "En 1978, le label loue un train et envoie toute la troupe en tournée dans le pays.", pic: "train"},
      {h: "Plus froid"},
      {p: "À Manchester, quatre jeunes qui ont vu les Sex Pistols fondent un groupe. La basse porte la mélodie, la batterie résonne comme dans une usine vide. Joy Division fait descendre la température de dix degrés."},
      {p: "Ian Curtis, le chanteur, est employé de bureau et souffre d'épilepsie. Il meurt le 18 mai 1980, à vingt-trois ans, la veille d'une tournée américaine. Ses amis changent de nom et continuent.", pic: "guitare"},
      {note: "Après le punk", p: "On parle aussi de post-punk pour les groupes les plus sombres : Joy Division, Siouxsie and the Banshees, The Cure à ses débuts. La frontière n'existe que dans les livres. À l'époque, ils partagent les scènes, les studios et le public."}
    ],
    keep: ["Le label Stiff lance Elvis Costello et Ian Dury, que personne d'autre ne voulait.", "À Manchester, Joy Division invente un rock froid et profond."]
  },
  machines: {
    when: "1979", place: "Sheffield, Londres, Tokyo", title: "Des amis électriques",
    here: "Londres, un studio, vers 1978. Un garçon timide vient enregistrer un disque de guitare. Dans un coin, quelqu'un a oublié un synthétiseur. Il appuie sur une touche. Le son est énorme. Il ne repartira pas sans.",
    story: [
      {h: "Les grands frères"},
      {p: "Quatre Allemands de Düsseldorf avaient ouvert la voie. Depuis Autobahn, en 1974, Kraftwerk joue debout devant ses machines, en cravate, sans bouger. Pour un jeune Anglais, c'est plus étrange que n'importe quel punk.", pic: "kraftwerk"},
      {p: "Jusque-là, un synthétiseur coûte le prix d'une voiture. À la fin de la décennie, des modèles japonais deviennent abordables. Pas besoin de savoir en jouer : un doigt suffit.", pic: "minimoog"},
      {who: "Gary Numan", role: "Le visiteur", pic: "numan", p: "Il a 21 ans. Il se maquille en blanc et ne sourit pas, parce qu'il est terriblement timide. En 1979, Are Friends Electric, une chanson sans refrain sur un robot, est numéro un en Angleterre. Bien plus tard, sa femme lui parle du syndrome d'Asperger, une forme d'autisme. Il s'y reconnaît."},
      {h: "Partout à la fois"},
      {p: "À Sheffield, ville de l'acier, The Human League donne son premier concert en juin 1978 avec des machines et un projecteur de diapositives.", pic: "plaque"},
      {p: "Près de Liverpool, deux copains d'école, OMD, sortent leur premier disque, une chanson joyeuse sur l'électricité.", pic: "omd"},
      {p: "Au Japon, Yellow Magic Orchestra mélange la mélodie d'Asie, l'humour et les bruits de jeux vidéo. Ryuichi Sakamoto, l'un des trois, deviendra l'un des grands compositeurs du siècle.", pic: "ymo"},
      {p: "En Géorgie, les B-52's préfèrent un vieil orgue, des perruques géantes et une histoire de homard.", pic: "bfifty"},
      {note: "Ce n'est pas de la musique", p: "En Angleterre, le syndicat des musiciens s'inquiète : ces appareils vont-ils mettre les instrumentistes au chômage ? La dispute dure des années. Pendant ce temps, les groupes de deux personnes se multiplient, et personne ne leur manque."}
    ],
    keep: ["En 1979, Gary Numan est numéro un avec une chanson de synthétiseurs.", "Kraftwerk inspire des groupes de Sheffield à Tokyo."]
  },
  blitz: {
    when: "1980-1981", place: "Londres, Leeds, Basildon", title: "Le mardi soir, au Blitz",
    here: "Londres, 1980, un mardi. Devant une petite porte, un portier maquillé regarde les gens de haut en bas. Trop ordinaire : tu ne rentres pas. Le chanteur des Rolling Stones, raconte-t-on, est resté dehors.",
    story: [
      {h: "Les nouveaux romantiques"},
      {p: "Le Blitz est un bar à vin décoré avec des souvenirs de guerre. Des étudiants en mode sans argent y viennent en pirates, en religieuses, en officiers d'opérette.", pic: "club"},
      {who: "Steve Strange", role: "Le portier", pic: "strange", p: "Un Gallois de vingt ans décide qui est assez beau, c'est-à-dire assez bizarre. Au vestiaire travaille un garçon appelé George O'Dowd. David Bowie passe un soir et repart avec quatre clients pour son clip. Avec Visage, Strange chante Fade to Grey et devient lui-même une vedette."},
      {p: "Ses musiciens viennent en partie d'Ultravox. Leur Vienna, lente et solennelle, reste des semaines à la deuxième place, derrière une chanson comique.", pic: "ultravox"},
      {h: "Les filles de la piste"},
      {p: "À Sheffield, The Human League vient de se séparer. Le chanteur, Phil Oakey, doit partir en tournée dans quelques jours. Il aborde dans une discothèque deux lycéennes qui dansent bien, Joanne et Susan, et les engage. Leurs parents finissent par dire oui. Un an plus tard, Don't You Want Me est numéro un à Noël.", pic: "league"},
      {h: "Deux, c'est assez"},
      {p: "À Leeds, deux étudiants en art reprennent une vieille chanson de soul oubliée. Tainted Love, par Soft Cell, reste quarante-trois semaines au classement américain.", pic: "softcell"},
      {p: "À Basildon, quatre garçons très jeunes vont à la télévision en train, leurs synthétiseurs sous le bras. Ils ont pris leur nom dans un magazine français : Depeche Mode.", pic: "depeche"},
      {note: "Les garçons maquillés", p: "Dans la rue, on se fait insulter et parfois frapper pour un trait d'eye-liner. Aller au Blitz demandait du courage. Beaucoup de ceux qui y étaient ont changé la mode, la presse et la photographie pendant vingt ans."}
    ],
    keep: ["Autour du Blitz, à Londres, naissent les nouveaux romantiques.", "The Human League, Soft Cell et Depeche Mode font des tubes avec des machines."]
  },
  clips: {
    when: "1982-1984", place: "New York, Birmingham, Manchester", title: "La musique se regarde",
    here: "États-Unis, 1er août 1981, minuit une. Une nouvelle chaîne de télévision s'allume. Elle ne passera que des clips. Le premier annonce que la vidéo a tué les vedettes de la radio.",
    story: [
      {h: "MTV cherche des images"},
      {p: "Il y a un problème : la chaîne n'a presque rien à montrer. Les groupes américains ne tournent pas de clips. Les Anglais, si. Des inconnus aux cheveux étranges entrent d'un coup dans les salons du Texas."},
      {who: "Duran Duran", role: "Cinq garçons de Birmingham", pic: "duran", p: "Ils portent le nom d'un personnage de film de science-fiction. En 1982, ils partent au Sri Lanka tourner des aventures avec des éléphants et des marchés. Les chansons sont solides, les images irrésistibles. L'Amérique tombe amoureuse."},
      {p: "Le chanteur de A Flock of Seagulls est coiffeur. On a oublié ses chansons, jamais sa coupe.", pic: "seagulls"},
      {p: "Eurythmics, deux anciens amoureux, achètent leur matériel avec un prêt de la banque. Dans Sweet Dreams, Annie Lennox porte un costume d'homme et les cheveux ras. Des chaînes demandent si c'est bien une femme.", pic: "eurythmics"},
      {p: "Le garçon du vestiaire est devenu Boy George. Avec Culture Club, il chante d'une voix douce, en tresses et en robe. Les grands-mères l'adorent.", pic: "culture"},
      {h: "Pendant ce temps, on danse"},
      {p: "Les anciens de Joy Division s'appellent maintenant New Order. Blue Monday, en 1983, dure plus de sept minutes. Aucun disque de ce format ne s'est autant vendu.", pic: "order"},
      {p: "L'argent file dans leur club, l'Haçienda, à Manchester. Il en faudra beaucoup.", pic: "hacienda"},
      {note: "Le Fairlight", p: "Cet ordinateur australien enregistre n'importe quel son, une vitre, un chien, un orchestre, et le joue au clavier. Il coûte le prix d'une maison. Presque toute la musique d'aujourd'hui fonctionne ainsi, dans un téléphone.", pic: "fairlight"}
    ],
    keep: ["Grâce à MTV, les groupes anglais et leurs clips envahissent l'Amérique.", "Blue Monday, de New Order, relie la new wave aux pistes de danse."]
  },
  europe: {
    when: "1985-1992", place: "Berlin, Vienne, Rennes, Oslo", title: "Chacun sa langue",
    here: "Berlin-Ouest, quelques années plus tôt. À un concert, des ballons s'envolent. Un guitariste les regarde partir vers le mur et se demande ce que croiront les radars de l'autre côté. Il rentre écrire une chanson.",
    story: [
      {h: "En allemand"},
      {who: "Nena", role: "99 ballons", pic: "nena", p: "Gabriele Kerner chante 99 Luftballons en 1983 : des ballons pris pour une attaque, et le monde détruit par erreur. En pleine peur de la guerre nucléaire, la chanson est deuxième aux États-Unis, dans sa version allemande. Elle est encore plus gaie que triste, et c'est ce qui serre la gorge."},
      {p: "Trio a fait plus court : Da Da Da, un petit clavier bon marché et trois syllabes que l'on n'oublie plus.", pic: "trio"},
      {p: "À Vienne, Falco rappe la vie de Mozart en perruque. En 1986, Rock Me Amadeus est numéro un en Amérique.", pic: "falco"},
      {h: "En français"},
      {p: "Elli et Jacno, Taxi Girl, Lio : Paris a eu ses jeunes gens modernes, élégants et un peu distants.", pic: "elli"},
      {p: "En Belgique, Plastic Bertrand avait ouvert la fête avec Ça plane pour moi. On apprendra plus tard que ce n'est pas lui qui chante sur le disque.", pic: "bertrand"},
      {p: "À Rennes, un étudiant discret organise des concerts puis se lance. Étienne Daho murmure plus qu'il ne chante. En 1986, il chante à l'Olympia.", pic: "daho"},
      {h: "La fin de la fête"},
      {p: "Trois Norvégiens, a-ha, avaient échoué avec Take On Me. On refait le clip en dessinant plus de trois mille images au crayon. Le monde entier le voit en 1985.", pic: "aha"},
      {p: "Tears for Fears, de Bath, tire ses premières chansons d'une thérapie par le cri, et les chante dans les stades.", pic: "tears"},
      {p: "Neil Tennant, journaliste dans un magazine pour adolescents, quitte son poste pour les Pet Shop Boys. Il fait bien.", pic: "petshop"},
      {note: "Le son de l'année", p: "Un clavier de Yamaha sorti en 1983, le DX7, se vend à plus de deux cent mille exemplaires. Tout le monde utilise les mêmes sons déjà enregistrés. Un jour, on s'aperçoit que tous les disques se ressemblent. Les guitares reviennent.", pic: "dx"}
    ],
    keep: ["Nena et Falco montent au sommet des classements américains en allemand.", "En France, Elli et Jacno, Taxi Girl et Étienne Daho inventent une pop froide et tendre."]
  },
  aujourdhui: {
    when: "Depuis 2001", place: "Glasgow, Minsk, Toronto", title: "Le futur d'hier",
    here: "Été 2022. Des adolescents découvrent sur leur téléphone une chanson de 1985, entendue dans une série avec des monstres. Kate Bush est numéro un en Angleterre, trente-sept ans après. Elle écrit un mot pour dire merci.",
    story: [
      {h: "Retour des guitares nerveuses"},
      {p: "Au début des années 2000, des groupes ressortent les vestes étroites et les rythmes secs. Franz Ferdinand, de Glasgow, dit vouloir faire danser les filles.", pic: "franz"},
      {p: "À New York, James Murphy, avec LCD Soundsystem, chante l'angoisse d'un homme qui a tous les bons disques et qui vieillit.", pic: "lcd"},
      {h: "Retour des claviers"},
      {p: "En 2009, La Roux arrive avec une mèche dressée et des sons de 1981. Beaucoup de ses fans n'étaient pas nés.", pic: "laroux"},
      {p: "Chvrches, de Glasgow aussi, met des synthétiseurs énormes derrière une voix claire.", pic: "chvrches"},
      {who: "The Weeknd", role: "Abel Tesfaye, de Toronto", pic: "weeknd", p: "En 2019, Blinding Lights semble sorti d'une voiture de 1984. Quelques notes de clavier, une batterie qui court, et une solitude immense. Aucune chanson n'a mieux marché dans toute l'histoire du classement américain. La new wave n'est plus une nostalgie : c'est une couleur que l'on prend quand on en a besoin."},
      {h: "À Minsk"},
      {p: "Trois Biélorusses enregistrent des chansons glacées, en russe. L'une d'elles reprend les vers d'un poète. Le groupe s'appelle Molchat Doma, les maisons se taisent. En 2020, elle fait le tour des téléphones du monde entier.", pic: "molchat"},
      {p: "Nation of Language, à New York, joue comme si 1980 était la semaine dernière."},
      {note: "Pourquoi cela revient", p: "Ces chansons parlaient de peur du futur, de machines, de guerre et d'écrans. Elles étaient dansantes quand même. Il se peut que l'on y revienne chaque fois que l'avenir a une drôle de tête."}
    ],
    keep: ["Depuis 2001, des groupes comme Franz Ferdinand reprennent le son nerveux de 1979.", "Blinding Lights, de The Weeknd, est la chanson qui a le mieux marché au classement américain."]
  }
};
