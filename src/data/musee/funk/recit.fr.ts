/* Funk, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : James Brown, Funky Drummer, Clyde Stubblefield, Sly and the Family Stone, Larry Graham, The Meters, Bootsy Collins, George Clinton, P-Funk Mothership, Betty Davis, Roger Troutman, Prince, Dr. Dre, Red Hot Chili Peppers, Living Colour, Uptown Funk, Vulfpeck, Thundercat. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  one: {
    when: "1964-1969", place: "Géorgie, Ohio, New York", title: "Le jour où tout devient un tambour",
    here: "Nous sommes en 1964. James Brown est déjà une vedette de la soul. Sur scène, il danse, tombe à genoux, se relève et recommence. Mais il cherche autre chose.",
    story: [
      {h: "Tout sur le un"},
      {p: "Dans la plupart des chansons, on tape des mains sur le deux et le quatre. James Brown demande à son orchestre d'écraser le premier temps. Il appelle ça le un. Après ce coup, chacun est libre, à condition d'être tous là pour le suivant.", pic: "brown64"},
      {p: "Il va plus loin. La guitare ne joue plus de jolis accords, elle gratte. Les cuivres ne chantent plus, ils claquent. Même la voix devient un instrument : des cris, des souffles, des ordres. En 1965, Papa's Got a Brand New Bag surprend tout le monde. En 1967, Cold Sweat tient presque sur un seul accord."},
      {who: "James Brown", role: "Le patron", pic: "brown69", p: "Enfant très pauvre, en Géorgie, il a ciré des chaussures et dansé pour quelques pièces. Adulte, il dirige son orchestre d'une main de fer. Une fausse note, des chaussures sales, un retard : l'amende tombe, parfois en plein concert, d'un signe de la main."},
      {h: "Le batteur le plus copié"},
      {p: "En novembre 1969, il enregistre Funky Drummer. Au milieu, il demande aux autres de s'arrêter et laisse jouer Clyde Stubblefield, seul, pendant quelques secondes. Ce petit passage sera repris dans des centaines de chansons de rap. Le batteur, lui, ne touchera presque rien.", pic: "stubble"},
      {h: "À La Nouvelle-Orléans, on traîne des pieds"},
      {p: "Au même moment, à La Nouvelle-Orléans, The Meters jouent un funk sans chanteur, plus souple, qui vient des fanfares de rue. Cissy Strut tient sur quatre musiciens et beaucoup de vide.", pic: "meters"},
      {note: "D'où vient le mot ?", p: "Funky, dans l'argot des Noirs américains, veut dire qui sent fort. Une musique funky, c'est une musique qui transpire. C'est devenu un compliment."}
    ],
    keep: ["James Brown supprime presque la mélodie : tous les instruments deviennent des percussions.", "Il manque à cette musique une basse qui claque et un peu de folie. Elles arrivent de Californie."]
  },
  famille: {
    when: "1970-1974", place: "San Francisco, Chicago, Cincinnati", title: "Une famille, un pouce et une pédale",
    here: "San Francisco, 1970. Un groupe pas comme les autres sort de Woodstock : des Noirs et des Blancs, des hommes et des femmes, tous à égalité sur scène.",
    story: [
      {h: "Sly et les siens"},
      {p: "Sly Stone a réuni son frère, sa sœur et des amis. Chez lui, la trompettiste est une femme et le batteur est blanc. À Woodstock, en août 1969, ils jouent au milieu de la nuit, et réveillent tout le monde.", pic: "sly"},
      {p: "Leur musique mélange la soul, le rock et l'église. Puis l'espoir des années 1960 retombe. En 1971, There's a Riot Goin' On est un disque sombre et enfumé, enregistré presque seul, avec une boîte à rythmes. Le funk sait aussi être triste.", pic: "slywood"},
      {who: "Larry Graham", role: "Le pouce qui a changé la basse", pic: "graham", p: "Adolescent, il joue avec sa mère dans des clubs, à deux, sans batteur. Pour remplacer la grosse caisse, il frappe les cordes avec le pouce. Pour la caisse claire, il les tire d'un coup sec. On appelle ça le slap. Tous les bassistes du monde l'ont essayé au moins une fois."},
      {h: "Des sons qui parlent"},
      {p: "Une pédale sous le pied, et la guitare se met à dire wah-wah, comme une bouche qui s'ouvre et se ferme. Elle est partout dans la musique des films policiers noirs de l'époque.", pic: "wah"},
      {p: "En 1972, Curtis Mayfield écrit celle de Super Fly. Le disque rapporte plus que le film.", pic: "mayfield"},
      {p: "Dans le New Jersey, Kool & the Gang viennent du jazz et trouvent une formule irrésistible avec Jungle Boogie, en 1973.", pic: "kool"},
      {note: "Deux frères démissionnent", p: "En 1970, James Brown engage en urgence un groupe d'adolescents de Cincinnati. Le bassiste, Bootsy Collins, a 18 ans et des idées plein la tête. Il tient moins d'un an : trop de règles. Il part chercher un patron plus fou que lui. Il va le trouver."}
    ],
    keep: ["Sly Stone ouvre le funk à tous, et Larry Graham invente le slap.", "La basse passe devant. Il ne reste plus qu'à quitter la planète."]
  },
  vaisseau: {
    when: "1975-1979", place: "Detroit et l'espace", title: "Un vaisseau spatial atterrit sur scène",
    here: "Octobre 1976. Dans une salle de concert américaine, la lumière s'éteint. Un énorme engin descend du plafond dans la fumée. La porte s'ouvre.",
    story: [
      {h: "Le docteur Funkenstein"},
      {who: "George Clinton", role: "Du salon de coiffure aux étoiles", pic: "clinton", p: "Il a commencé en défrisant des cheveux dans un salon du New Jersey, en chantant avec des amis. Son idée : si l'on n'a jamais vu de Noirs dans l'espace, il faut les y envoyer. Il dirige deux groupes à la fois, Parliament et Funkadelic, avec les mêmes musiciens et beaucoup de costumes."},
      {p: "Le vaisseau s'appelle le Mothership. Il coûte une fortune et fait de chaque concert un spectacle de science-fiction. En dessous, la musique est très sérieuse : des grooves de dix minutes, et des refrains que toute la salle peut crier."},
      {p: "Au clavier, Bernie Worrell, un ancien enfant prodige du piano classique, remplace la basse par un synthétiseur. Ce son gras et élastique servira aux rappeurs de Los Angeles, quinze ans plus tard.", pic: "worrell"},
      {p: "Bootsy Collins a trouvé sa maison. Lunettes en forme d'étoile, basse en forme d'étoile, humour partout.", pic: "bootsy"},
      {h: "Le funk des grandes salles"},
      {p: "Earth, Wind & Fire préfère la lumière. Des cuivres précis, des voix très hautes, des tours de magie sur scène. September, en 1978, fait encore danser les mariages.", pic: "ewf"},
      {h: "Celle qui faisait peur aux radios"},
      {p: "Betty Davis chante le désir sans demander la permission. Ses concerts sont critiqués, des radios refusent ses disques. Elle a écrit et produit elle-même son funk. Elle abandonne la musique à la fin des années 1970. On la redécouvrira trente ans après.", pic: "betty"},
      {note: "Où est le vaisseau aujourd'hui ?", p: "L'original a disparu. Une réplique, qui servait en tournée, a été achetée en 2011 par le musée Smithsonian, à Washington. Elle y est exposée comme une pièce de l'histoire américaine."}
    ],
    keep: ["Avec George Clinton, le funk devient un monde entier, avec ses héros, son humour et son vaisseau.", "La disco puis les machines vont lui prendre la piste de danse. Il va s'en servir."]
  },
  machines: {
    when: "Les années 1980", place: "Minneapolis, Ohio, New York", title: "Des robots qui transpirent",
    here: "Nous sommes en 1980. Un orchestre de douze musiciens coûte cher. Une boîte à rythmes, non. Le funk va-t-il survivre à l'électricité ?",
    story: [
      {h: "Le petit homme de Minneapolis"},
      {who: "Prince", role: "Un homme-orchestre", pic: "prince", p: "Sur ses premiers albums, il joue presque tout lui-même. Il remplace les cuivres par des synthétiseurs et programme une batterie électronique que personne ne fait sonner comme lui. Le résultat est froid et brûlant à la fois. On appellera cela le son de Minneapolis."},
      {p: "Cette machine, la LM-1 de Roger Linn, contient de vrais sons de batterie enregistrés. En changeant leur hauteur, Prince obtient des bruits de porte et de métal, et construit des tubes autour.", pic: "linn"},
      {p: "Un gros synthétiseur joue les accords. Dans l'Ohio, des groupes entiers se mettent à ce funk électronique.", pic: "oberheim"},
      {h: "Une bouche en plastique"},
      {p: "Roger Troutman, du groupe Zapp, glisse un tuyau entre ses dents. Le son du clavier passe par le tuyau, et sa bouche lui donne des mots. C'est la talk box : un robot qui chante l'amour. More Bounce to the Ounce, en 1980, sera l'un des morceaux les plus empruntés du rap californien."},
      {p: "Rick James se présente comme le roi du punk funk. En 1981, Super Freak tourne partout. Neuf ans plus tard, MC Hammer en reprendra la boucle pour un tube encore plus gros.", pic: "rick"},
      {p: "Chaka Khan a débuté dans le groupe Rufus. En 1984, elle chante I Feel for You, une chanson de Prince, avec Stevie Wonder à l'harmonica et un rappeur pour l'introduction.", pic: "chaka"},
      {note: "La guitare de Nile Rodgers", p: "Il a fondé Chic pendant la disco. Dans les années 1980, il produit David Bowie, Madonna et Duran Duran. Sa main droite gratte sans jamais s'arrêter. Quand une chanson pop de cette époque te donne envie de danser, cherche bien : c'est souvent lui.", pic: "nile"}
    ],
    keep: ["Le funk prouve qu'une machine peut transpirer, si on la programme avec les hanches.", "Pendant ce temps, des DJ fouillent les vieux disques de James Brown. Ils ont une idée."]
  },
  echantillon: {
    when: "1990-2003", place: "Los Angeles, New York, Londres", title: "Découpé, rejoué, jamais mort",
    here: "Los Angeles, 1990. Le funk ne passe plus beaucoup à la radio. Pourtant, on l'entend partout, en petits morceaux, dans les chansons des autres.",
    story: [
      {h: "La plus grande bibliothèque du rap"},
      {p: "Avec un échantillonneur, on enregistre deux secondes d'un disque et on les fait tourner en boucle. Les producteurs de rap adorent le funk, parce que la batterie y joue souvent seule. Public Enemy, N.W.A et LL Cool J utilisent tous le même passage de Clyde Stubblefield."},
      {p: "En 1992, Dr. Dre construit le son de la Californie sur les disques de George Clinton. Il l'appelle le G-funk. Des adolescents découvrent Parliament en remontant la piste.", pic: "funkadelic"},
      {who: "Maceo Parker", role: "Le saxophone de James Brown", pic: "maceo", p: "Quand James Brown criait Maceo !, il partait en solo. Trente ans plus tard, il remplit des salles sous son propre nom. Sa promesse : très peu de jazz, et presque tout en funk."},
      {p: "Fred Wesley, le tromboniste, reprend lui aussi la route. Les musiciens de l'ombre passent enfin devant.", pic: "wesley"},
      {h: "Le rock prend une leçon"},
      {p: "À Los Angeles, les Red Hot Chili Peppers jouent du funk avec l'énergie du punk. George Clinton a produit leur deuxième album. En 1991, Blood Sugar Sex Magik en fait des vedettes mondiales, et des milliers d'adolescents apprennent le slap.", pic: "peppers"},
      {p: "À New York, Living Colour rappelle qu'un groupe noir peut jouer du rock très fort. Beaucoup l'avaient oublié. En Californie, les Red Hot Chili Peppers avaient déjà fait produire un album par George Clinton lui-même, en 1985.", pic: "living"},
      {note: "Pendant ce temps, à Londres", p: " Au début des années 1990, des groupes anglais ressortent les cuivres et les pantalons larges. On parle d'acid jazz. Jamiroquai, avec son chanteur au grand chapeau, vend des millions de disques. Dans le clip de Virtual Insanity, en 1996, le sol bouge sous ses pieds."}
    ],
    keep: ["Le funk nourrit le rap et le rock : on l'écoute sans toujours savoir son nom.", "Les musiciens d'origine reviennent sur scène. Leurs élèves sont prêts."]
  },
  aujourdhui: {
    when: "Depuis 2004", place: "Partout où l'on danse", title: "Le premier temps tient toujours",
    here: "Nous y sommes. James Brown est mort le jour de Noël 2006. À New York, des milliers de personnes ont fait la queue pour le saluer une dernière fois, sur la scène de l'Apollo.",
    story: [
      {h: "Le retour en grand"},
      {p: "En février 2007, Prince joue sous une pluie battante à la mi-temps du Super Bowl. Il chante Purple Rain, et il pleut pour de vrai. Beaucoup y voient le plus beau concert jamais donné à cet endroit."},
      {p: "En novembre 2014, le producteur anglais Mark Ronson et Bruno Mars sortent Uptown Funk. Ils ont mis des mois à trouver la bonne partie de guitare. La chanson reste quatorze semaines numéro un aux États-Unis. Le funk des années 1980 est de retour dans les cours d'école.", pic: "ronson"},
      {h: "Le groupe qui vendait du silence"},
      {who: "Vulfpeck", role: "Quatre amis d'une université du Michigan", pic: "vulf", p: "En 2014, ils mettent en ligne Sleepify, un album de dix pistes totalement muettes, et demandent à leurs fans de l'écouter en boucle en dormant. L'argent récolté paie une tournée gratuite. Cinq ans plus tard, ils remplissent le Madison Square Garden sans maison de disques."},
      {p: "Leur invité Cory Wong montre que la main droite, à la guitare, peut suffire à tenir une salle.", pic: "cory"},
      {h: "La basse mène l'enquête"},
      {p: "À Los Angeles, Thundercat joue d'une basse à six cordes à une vitesse folle et chante d'une voix d'ange. On l'entend sur To Pimp a Butterfly, l'album de Kendrick Lamar, où George Clinton passe aussi dire bonjour.", pic: "cat"},
      {p: "George Clinton, justement, est toujours là. Ses petits-enfants chantent sur scène avec lui. En 2024, il reçoit enfin son étoile sur Hollywood Boulevard, à 82 ans.", pic: "pfunk"},
      {note: "Écoute bien", p: "Choisis une chanson que tu aimes pour danser. Compte un, deux, trois, quatre. Si ton corps tombe toujours sur le un, tu viens de trouver James Brown."}
    ],
    keep: ["D'Uptown Funk à Vulfpeck, le funk revient dès que les gens ont envie de danser ensemble.", "Une basse, une batterie, un premier temps : rien n'a été ajouté depuis 1965, ou presque."]
  }
};
