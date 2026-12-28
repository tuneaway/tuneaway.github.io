/* Funk, raconté (français). Faits relus le 28/12/2026 sur Wikipédia : James Brown, Funky Drummer, Clyde Stubblefield, Sly and the Family Stone, Larry Graham, The Meters, Bootsy Collins, George Clinton, P-Funk Mothership, Betty Davis, Roger Troutman, Prince, Dr. Dre, Red Hot Chili Peppers, Living Colour, Uptown Funk, Vulfpeck, Thundercat. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  one: {
    when: "1964-1969", place: "Géorgie, Ohio, New York", title: "Le jour où tout devient un tambour",
    here: "Nous sommes en 1964. James Brown est déjà une vedette de la soul. Sur scène, il danse, tombe à genoux, se relève et recommence. Mais il cherche autre chose.", open: "brown69",
    story: [
      {h: "Tout sur le un"},
      {p: "Dans la plupart des chansons, on tape des mains sur le deux et le quatre. James Brown demande à son orchestre d'écraser le premier temps. Il appelle ça le un. Après ce coup, chacun est libre, à condition d'être tous là pour le suivant. Essaie : compte jusqu'à quatre et appuie seulement sur le premier. Ton corps retombe toujours au même endroit, et tu ne peux plus t'arrêter.", pic: "brown64"},
      {p: "Il va plus loin. La guitare ne joue plus de jolis accords, elle gratte. Les cuivres ne chantent plus, ils claquent. Même la voix devient un instrument : des cris, des souffles, des ordres. En 1965, Papa's Got a Brand New Bag surprend tout le monde. En 1967, Cold Sweat tient presque sur un seul accord. Un accord, ce sont plusieurs notes jouées ensemble. D'habitude, une chanson en change sans cesse, pour avancer. Ici, on reste sur place, et c'est le rythme qui voyage."},
      {who: "James Brown", role: "Le patron", p: "Enfant très pauvre, en Géorgie, il a ciré des chaussures et dansé pour quelques pièces. Adulte, il dirige son orchestre d'une main de fer. Une fausse note, des chaussures sales, un retard : l'amende tombe, parfois en plein concert, d'un signe de la main."},
      {note: "Dis-le fort", p: "En août 1968, quelques mois après l'assassinat de Martin Luther King, il enregistre Say It Loud, I'm Black and I'm Proud : dis-le fort, je suis noir et j'en suis fier. Des enfants reprennent le refrain en chœur. Une musique de danse devient une phrase que l'on répète la tête haute."},
      {h: "Le batteur le plus copié"},
      {p: "En novembre 1969, il enregistre Funky Drummer. Au milieu, il demande aux autres de s'arrêter et laisse jouer Clyde Stubblefield, seul, pendant quelques secondes. Ce petit passage sera repris dans des centaines de chansons de rap. Le batteur, lui, ne touchera presque rien. Personne, ce jour-là, ne pense à l'histoire. On pense à finir la prise.", pic: "stubble"},
      {h: "À La Nouvelle-Orléans, on traîne des pieds"},
      {p: "Au même moment, à La Nouvelle-Orléans, The Meters jouent un funk sans chanteur, plus souple, qui vient des fanfares de rue. Cissy Strut tient sur quatre musiciens et beaucoup de vide. Le silence entre deux coups compte autant que le coup lui-même : c'est là que l'on bouge.", pic: "meters"},
      {p: "Au clavier, le fondateur du groupe, Art Neville. Ses frères chantent et jouent aussi. À La Nouvelle-Orléans, la musique est souvent une affaire de famille et de quartier : on l'apprend dans la rue, derrière une fanfare, avant de l'apprendre à l'école.", pic: "neville"},
      {note: "D'où vient le mot ?", p: "Funky, dans l'argot des Noirs américains, veut dire qui sent fort. Une musique funky, c'est une musique qui transpire. C'est devenu un compliment."}
    ],
    keep: ["James Brown supprime presque la mélodie : tous les instruments deviennent des percussions.", "Il manque à cette musique une basse qui claque et un peu de folie. Elles arrivent de Californie."],
    next: "Avec James Brown, tout le monde obéit à un seul homme. En Californie, un ancien animateur de radio rêve du contraire : un groupe où personne ne commande, où les frères, les sœurs et les amis chantent chacun leur tour."
  },
  famille: {
    when: "1970-1974", place: "San Francisco, Chicago, Cincinnati", title: "Une famille, un pouce et une pédale",
    here: "San Francisco, 1970. Un groupe pas comme les autres sort de Woodstock : des Noirs et des Blancs, des hommes et des femmes, tous à égalité sur scène.", open: "slywood",
    story: [
      {p: "On danse aussi devant la télévision. Chaque semaine, l'émission Soul Train filme de jeunes Noirs américains, leurs coiffures, leurs vêtements, leurs pas. Pour beaucoup, c'est la première fois que l'écran leur ressemble.", pic: "soultrain"},
      {h: "Sly et les siens"},
      {p: "Sly Stone a réuni son frère, sa sœur et des amis. Chez lui, la trompettiste est une femme et le batteur est blanc. À Woodstock, en août 1969, ils jouent au milieu de la nuit, et réveillent tout le monde. Leur chanson Everyday People dit la même chose : on est tous des gens ordinaires, chacun sa différence. Pour l'époque, cette simple photo de groupe est déjà une prise de position. Des salles refusent encore de mélanger leur public.", pic: "sly"},
      {p: "Leur musique mélange la soul, le rock et l'église. Puis l'espoir des années 1960 retombe. En 1971, There's a Riot Goin' On est un disque sombre et enfumé, enregistré presque seul, avec une boîte à rythmes. Le funk sait aussi être triste."},
      {who: "Larry Graham", role: "Le pouce qui a changé la basse", pic: "graham", p: "Adolescent, il joue avec sa mère dans des clubs, à deux, sans batteur. Pour remplacer la grosse caisse, il frappe les cordes avec le pouce. Pour la caisse claire, il les tire d'un coup sec. On appelle ça le slap. Tous les bassistes du monde l'ont essayé au moins une fois."},
      {p: "Son instrument reste le même que celui des autres : quatre cordes et un manche. Seul le geste a changé. Un seul doigt déplacé, et la basse, qui restait au fond, devient l'instrument que tout le monde regarde.", pic: "jazzbass"},
      {h: "Des sons qui parlent"},
      {p: "Une pédale sous le pied, et la guitare se met à dire wah-wah, comme une bouche qui s'ouvre et se ferme. Elle est partout dans la musique des films policiers noirs de l'époque. On l'entend dès les premières secondes du thème de Shaft, d'Isaac Hayes, en 1971.", pic: "wah"},
      {p: "En 1972, Curtis Mayfield écrit celle de Super Fly. Le disque rapporte plus que le film. Ses paroles, elles, refusent d'admirer le héros, un vendeur de drogue : la musique dit ce que le film montre mal.", pic: "mayfield"},
      {p: "Dans le New Jersey, Kool & the Gang viennent du jazz et trouvent une formule irrésistible avec Jungle Boogie, en 1973. Tout le groupe crie, souffle et tape ensemble, comme une fête dans une seule pièce. L'année suivante, Hollywood Swinging les emmène en tête du classement soul.", pic: "kool"},
      {note: "Deux frères démissionnent", p: "En 1970, James Brown engage en urgence un groupe d'adolescents de Cincinnati. Le bassiste, Bootsy Collins, a 18 ans et des idées plein la tête. Il tient moins d'un an : trop de règles. Il part chercher un patron plus fou que lui. Il va le trouver."}
    ],
    keep: ["Sly Stone ouvre le funk à tous, et Larry Graham invente le slap.", "La basse passe devant. Il ne reste plus qu'à quitter la planète."],
    next: "Bootsy Collins a claqué la porte de James Brown. À Detroit, un ancien coiffeur aux idées très étranges cherche justement un bassiste. Il ne veut pas seulement un groupe : il veut une planète."
  },
  vaisseau: {
    when: "1975-1979", place: "Detroit et l'espace", title: "Un vaisseau spatial atterrit sur scène",
    here: "Octobre 1976. Dans une salle de concert américaine, la lumière s'éteint. Un énorme engin descend du plafond dans la fumée. La porte s'ouvre.", open: "ewf",
    story: [
      {h: "Le docteur Funkenstein"},
      {who: "George Clinton", role: "Du salon de coiffure aux étoiles", pic: "clinton", p: "Il a commencé en défrisant des cheveux dans un salon du New Jersey, en chantant avec des amis. Son idée : si l'on n'a jamais vu de Noirs dans l'espace, il faut les y envoyer. Il dirige deux groupes à la fois, Parliament et Funkadelic, avec les mêmes musiciens et beaucoup de costumes. Funkadelic joue des guitares de rock, longues et tristes. En 1971, sur Maggot Brain, Eddie Hazel joue un solo de dix minutes. Clinton lui aurait demandé d'imaginer qu'il apprend la mort de sa mère."},
      {p: "Le vaisseau s'appelle le Mothership. Il coûte une fortune et fait de chaque concert un spectacle de science-fiction. En dessous, la musique est très sérieuse : des grooves de dix minutes, et des refrains que toute la salle peut crier. On vient déguisé, on attend l'atterrissage, on connaît les personnages par leur nom."},
      {note: "Un monde avec ses règles", p: "Dans les histoires de George Clinton, il y a des héros, comme le docteur Funkenstein, et des méchants, comme Sir Nose, qui refuse de danser. Tout l'album raconte comment on va lui faire bouger les pieds. C'est drôle, et c'est sérieux : danser, ici, c'est être libre."},
      {p: "Au clavier, Bernie Worrell, un ancien enfant prodige du piano classique, remplace la basse par un synthétiseur. Ce son gras et élastique servira aux rappeurs de Los Angeles, quinze ans plus tard.", pic: "worrell"},
      {p: "Bootsy Collins a trouvé sa maison. Lunettes en forme d'étoile, basse en forme d'étoile, humour partout. Avec James Brown, il a appris la discipline. Avec Clinton, il apprend à s'amuser. Entre les deux, il a trouvé sa règle : peu de notes, mais jamais au mauvais endroit.", pic: "bootsy"},
      {h: "Le funk des grandes salles"},
      {p: "Earth, Wind & Fire préfère la lumière. Des cuivres précis, des voix très hautes, des tours de magie sur scène. September, en 1978, fait encore danser les mariages."},
      {p: "À Los Angeles, le groupe War ajoute du jazz et des rythmes latins, avec un harmoniciste venu du Danemark. Dans une ville coupée en quartiers, tous dansent sur Low Rider.", pic: "war"},
      {h: "Celle qui faisait peur aux radios"},
      {p: "Betty Davis chante le désir sans demander la permission. Ses concerts sont critiqués, des radios refusent ses disques. Elle a écrit et produit elle-même son funk. Elle abandonne la musique à la fin des années 1970. On la redécouvrira trente ans après. Son ancien mari, le trompettiste Miles Davis, a découvert grâce à elle Jimi Hendrix et Sly Stone. Presque personne ne le dit à l'époque : on préfère parler de ses tenues.", pic: "betty"},
      {note: "Où est le vaisseau aujourd'hui ?", p: "L'original a disparu. Une réplique, qui servait en tournée, a été achetée en 2011 par le musée Smithsonian, à Washington. Elle y est exposée comme une pièce de l'histoire américaine."}
    ],
    keep: ["Avec George Clinton, le funk devient un monde entier, avec ses héros, son humour et son vaisseau.", "La disco puis les machines vont lui prendre la piste de danse. Il va s'en servir."],
    next: "Les costumes, la fumée, trente musiciens sur scène : tout cela coûte très cher. La décennie se termine, et un appareil pas plus grand qu'une valise promet de remplacer la moitié de l'orchestre."
  },
  machines: {
    when: "Les années 1980", place: "Minneapolis, Ohio, New York", title: "Des robots qui transpirent",
    here: "Nous sommes en 1980. Un orchestre de douze musiciens coûte cher. Une boîte à rythmes, non. Le funk va-t-il survivre à l'électricité ?", open: "nile",
    story: [
      {h: "Le petit homme de Minneapolis"},
      {who: "Prince", role: "Un homme-orchestre", pic: "prince", p: "Sur ses premiers albums, il joue presque tout lui-même. Il remplace les cuivres par des synthétiseurs et programme une batterie électronique que personne ne fait sonner comme lui. Le résultat est froid et brûlant à la fois. On appellera cela le son de Minneapolis. Il a grandi dans une ville froide du nord du pays, où la radio passait surtout du rock. Il a gardé les deux."},
      {p: "Cette machine, la LM-1 de Roger Linn, contient de vrais sons de batterie enregistrés. En changeant leur hauteur, Prince obtient des bruits de porte et de métal, et construit des tubes autour. Sur When Doves Cry, en 1984, il enlève même la basse. Une chanson funk sans basse : personne n'aurait osé.", pic: "linn"},
      {p: "Un gros synthétiseur joue les accords. Dans l'Ohio, des groupes entiers se mettent à ce funk électronique. Autrefois, il fallait six cuivres pour faire ce bruit. Maintenant, deux mains suffisent.", pic: "oberheim"},
      {note: "La basse au clavier", p: "Sur un synthétiseur, on peut jouer une basse plus grave et plus grosse que n'importe quelle corde. Elle glisse d'une note à l'autre, comme du caoutchouc. Des groupes de l'Ohio en font leur signature. Quand tu l'entends dans un vieux morceau de rap, c'est souvent d'eux qu'elle vient."},
      {h: "Une bouche en plastique"},
      {p: "Roger Troutman, du groupe Zapp, glisse un tuyau entre ses dents. Le son du clavier passe par le tuyau, et sa bouche lui donne des mots. C'est la talk box : un robot qui chante l'amour. More Bounce to the Ounce, en 1980, sera l'un des morceaux les plus empruntés du rap californien. Roger Troutman apprend cela sur scène, en jouant de la guitare en même temps, et en souriant."},
      {p: "Rick James se présente comme le roi du punk funk. En 1981, Super Freak tourne partout. Neuf ans plus tard, MC Hammer en reprendra la boucle pour un tube encore plus gros. Il est né à Buffalo, dans le nord de l'État de New York, et aime autant le rock que les cuivres.", pic: "rick"},
      {p: "Chaka Khan a débuté dans le groupe Rufus. En 1984, elle chante I Feel for You, une chanson de Prince, avec Stevie Wonder à l'harmonica et un rappeur pour l'introduction. Tout y est : la voix de la soul, la chanson d'un inventeur, l'harmonica d'un ancien et le débit des plus jeunes. La chanson gagne un Grammy, et Prince aussi.", pic: "chaka"},
      {note: "La guitare de Nile Rodgers", p: "Il a fondé Chic pendant la disco. Dans les années 1980, il produit David Bowie, Madonna et Duran Duran. Sa main droite gratte sans jamais s'arrêter. Quand une chanson pop de cette époque te donne envie de danser, cherche bien : c'est souvent lui."}
    ],
    keep: ["Le funk prouve qu'une machine peut transpirer, si on la programme avec les hanches.", "Pendant ce temps, des DJ fouillent les vieux disques de James Brown. Ils ont une idée."],
    next: "Ces disques de machines, et ceux d'avant avec de vrais batteurs, finissent dans les bacs à petits prix. Des adolescents de New York et de Los Angeles les achètent, les écoutent deux secondes à la fois, et reviennent toujours au même endroit."
  },
  echantillon: {
    when: "1990-2003", place: "Los Angeles, New York, Londres", title: "Découpé, rejoué, jamais mort",
    here: "Los Angeles, 1990. Le funk ne passe plus beaucoup à la radio. Pourtant, on l'entend partout, en petits morceaux, dans les chansons des autres.", open: "peppers",
    story: [
      {note: "Le trou au milieu du disque", p: "Sur un vieux disque de funk, il y a souvent un moment où tout s'arrête, sauf la batterie. On appelle cela un break, une coupure. Les danseurs l'attendaient. Les DJ ont appris à le faire durer. Le rap est né dans ce trou."},
      {h: "La plus grande bibliothèque du rap"},
      {p: "Avec un échantillonneur, on enregistre deux secondes d'un disque et on les fait tourner en boucle. Les producteurs de rap adorent le funk, parce que la batterie y joue souvent seule. Public Enemy, N.W.A et LL Cool J utilisent tous le même passage de Clyde Stubblefield. Cela pose une question d'argent : qui faut-il payer ? Pendant longtemps, les batteurs de l'ombre n'ont presque rien touché."},
      {p: "En 1992, Dr. Dre construit le son de la Californie sur les disques de George Clinton. Il l'appelle le G-funk. Des adolescents découvrent Parliament en remontant la piste. Le tempo ralentit, la basse grossit, un petit son aigu siffle au-dessus. Pour l'été californien, c'est parfait. George Clinton, lui, répète aux jeunes rappeurs de se servir.", pic: "funkadelic"},
      {who: "Maceo Parker", role: "Le saxophone de James Brown", pic: "maceo", p: "Quand James Brown criait Maceo !, il partait en solo. Trente ans plus tard, il remplit des salles sous son propre nom. Sa promesse : très peu de jazz, et presque tout en funk. Son disque de 1992, enregistré en concert, s'appelle d'ailleurs La vie sur la planète groove."},
      {p: "Fred Wesley, le tromboniste, reprend lui aussi la route. Les musiciens de l'ombre passent enfin devant. Sa section de cuivres avait sonné chez James Brown, puis chez George Clinton : à elle seule, elle raconte toute l'histoire.", pic: "wesley"},
      {h: "Le rock prend une leçon"},
      {p: "À Los Angeles, les Red Hot Chili Peppers jouent du funk avec l'énergie du punk. George Clinton a produit leur deuxième album. En 1991, Blood Sugar Sex Magik en fait des vedettes mondiales, et des milliers d'adolescents apprennent le slap. Sur la grande photo, ils débutent à peine. Leur bassiste, Flea, joue torse nu et saute partout."},
      {p: "À New York, Living Colour rappelle qu'un groupe noir peut jouer du rock très fort. Beaucoup l'avaient oublié. En Californie, les Red Hot Chili Peppers avaient déjà fait produire un album par George Clinton lui-même, en 1985. Son guitariste, Vernon Reid, défend les musiciens noirs que les maisons de disques rangent toujours dans la même case. Pour un public qui croit que le rock est né blanc, c'est une leçon d'histoire à plein volume.", pic: "living"},
      {note: "Pendant ce temps, à Londres", p: " Au début des années 1990, des groupes anglais ressortent les cuivres et les pantalons larges. On parle d'acid jazz. Jamiroquai, avec son chanteur au grand chapeau, vend des millions de disques. Dans le clip de Virtual Insanity, en 1996, le sol bouge sous ses pieds."}
    ],
    keep: ["Le funk nourrit le rap et le rock : on l'écoute sans toujours savoir son nom.", "Les musiciens d'origine reviennent sur scène. Leurs élèves sont prêts."],
    next: "En 2003, le funk vit surtout dans les morceaux des autres. Il lui manque une grande occasion de revenir en personne. Elle arrive un soir de pluie, devant plus de cent millions de téléspectateurs."
  },
  aujourdhui: {
    when: "Depuis 2004", place: "Partout où l'on danse", title: "Le premier temps tient toujours",
    here: "Nous y sommes. James Brown est mort le jour de Noël 2006. À New York, des milliers de personnes ont fait la queue pour le saluer une dernière fois, sur la scène de l'Apollo.", open: "pfunk",
    story: [
      {h: "Le retour en grand"},
      {p: "En février 2007, Prince joue sous une pluie battante à la mi-temps du Super Bowl. Il chante Purple Rain, et il pleut pour de vrai. Beaucoup y voient le plus beau concert jamais donné à cet endroit. On avait demandé à Prince si la pluie le gênait. Il aurait répondu : pouvez-vous en faire tomber davantage ?"},
      {p: "En novembre 2014, le producteur anglais Mark Ronson et Bruno Mars sortent Uptown Funk. Ils ont mis des mois à trouver la bonne partie de guitare. La chanson reste quatorze semaines numéro un aux États-Unis. Le funk des années 1980 est de retour dans les cours d'école. On y entend tout ce que tu as croisé dans ce parcours : la basse qui claque, les cuivres courts, un refrain qui donne des ordres.", pic: "ronson"},
      {h: "Le groupe qui vendait du silence"},
      {who: "Vulfpeck", role: "Quatre amis d'une université du Michigan", pic: "vulf", p: "En 2014, ils mettent en ligne Sleepify, un album de dix pistes totalement muettes, et demandent à leurs fans de l'écouter en boucle en dormant. L'argent récolté paie une tournée gratuite. Cinq ans plus tard, ils remplissent le Madison Square Garden sans maison de disques."},
      {p: "À la basse, Joe Dart joue droit, sans grimace, presque sans bouger. Ses lignes sont si aimées que le public les chante à la place des paroles.", pic: "dart"},
      {p: "Leur invité Cory Wong montre que la main droite, à la guitare, peut suffire à tenir une salle. Il joue du rythme comme d'autres jouent des solos. Devant lui, des salles entières regardent un poignet.", pic: "cory"},
      {p: "Cory Henry, lui, tient l'orgue depuis l'âge de 2 ans. Il a commencé à l'église, comme tant d'autres. Le funk et le gospel n'ont jamais été très loin l'un de l'autre.", pic: "henry"},
      {h: "La basse mène l'enquête"},
      {p: "À Los Angeles, Thundercat joue d'une basse à six cordes à une vitesse folle et chante d'une voix d'ange. On l'entend sur To Pimp a Butterfly, l'album de Kendrick Lamar, où George Clinton passe aussi dire bonjour. Chez lui, le jazz le plus savant et la blague la plus bête tiennent dans la même chanson.", pic: "cat"},
      {p: "George Clinton, justement, est toujours là. Ses petits-enfants chantent sur scène avec lui. En 2024, il reçoit enfin son étoile sur Hollywood Boulevard, à 82 ans. Il avait 14 ans quand il a monté son premier groupe vocal, dans l'arrière-salle du salon de coiffure. Cette année-là, dans la salle, trois générations connaissent les paroles par cœur."},
      {note: "Écoute bien", p: "Choisis une chanson que tu aimes pour danser. Compte un, deux, trois, quatre. Si ton corps tombe toujours sur le un, tu viens de trouver James Brown."}
    ],
    keep: ["D'Uptown Funk à Vulfpeck, le funk revient dès que les gens ont envie de danser ensemble.", "Une basse, une batterie, un premier temps : rien n'a été ajouté depuis 1965, ou presque."]
  }
};
