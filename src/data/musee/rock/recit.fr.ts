/* Rock, raconté (français). Faits relus le 27/12/2026 sur Wikipédia : Rocket 88, That's All Right, Chuck Berry, Sister Rosetta Tharpe, Elvis Presley, The Beatles, The Kinks, Marshall Amplification, Jimi Hendrix, The Velvet Underground & Nico, Black Sabbath, The Dark Side of the Moon, CBGB, Ramones, Live Aid, Kate Bush, Nevermind, Kurt Cobain, The White Stripes, Arctic Monkeys, Måneskin, Oasis. Aucune parole citée. */
import type {GenreText} from "../types";
export const RECIT: GenreText["chapters"] = {
  naissance: {
    when: "1951-1958", place: "Memphis, Saint-Louis, La Nouvelle-Orléans", title: "Un ampli abîmé et des adolescents",
    here: "Mars 1951, sur la route de Memphis. Le groupe d'Ike Turner part enregistrer, et un ampli de guitare s'abîme en chemin. On le bourre de papier. Il grésille. Le producteur, Sam Phillips, trouve ça formidable.",
    story: [
      {h: "Avant Elvis"},
      {p: "Le morceau s'appelle Rocket 88. Beaucoup y voient le premier disque de rock. Mais la recette existait déjà en morceaux."},
      {p: "Dès les années 1930, Sister Rosetta Tharpe chante du gospel en jouant de la guitare électrique comme une rockeuse. Chuck Berry et Little Richard l'ont écoutée.", pic: "tharpe"},
      {who: "Chuck Berry", role: "L'homme qui a écrit la grammaire", pic: "berry", p: "En 1955, avec Maybellene, il raconte des histoires de voitures, de lycée et de filles, avec une introduction de guitare qu'on reconnaît en une seconde. Tous les guitaristes de rock ont commencé par le copier."},
      {p: "Little Richard hurle Tutti Frutti, debout au piano, maquillé, les cheveux dressés. Rien de tout ça n'est sage.", pic: "richard"},
      {p: "À La Nouvelle-Orléans, Fats Domino fait la même chose en souriant. Il vendra des dizaines de millions de disques.", pic: "fats"},
      {h: "Le garçon au camion"},
      {p: "En juillet 1954, un jeune chauffeur de camion enregistre That's All Right, un blues d'un chanteur noir, dans le studio de Sam Phillips. Il s'appelle Elvis Presley et il a 19 ans. À la radio, des auditeurs le croient noir. Deux ans plus tard, sa façon de bouger les hanches fait scandale à la télévision.", pic: "elvis"},
      {p: "En 1956, le film Rock Around the Clock arrive en Europe. Dans certaines villes, des jeunes dansent dans les allées du cinéma, et la police attend à la sortie. Les journaux s'inquiètent, les ventes montent.", pic: "cinema"},
      {note: "Une histoire de couleur", p: "Des chanteurs blancs ont souvent vendu bien plus de disques que les artistes noirs qu'ils reprenaient. Le rock a fait danser ensemble des jeunes qu'on séparait partout ailleurs. Il n'a pas partagé l'argent aussi bien que la musique."}
    ],
    keep: ["Le rock naît du blues et du gospel noirs, mêlés à la country, vers 1951.", "Il parle aux adolescents, et il inquiète leurs parents. De l'autre côté de l'océan, on écoute."]
  },
  invasion: {
    when: "1959-1965", place: "Liverpool, Londres, New York", title: "Quatre garçons traversent l'océan",
    here: "Le 3 février 1959, un petit avion s'écrase dans l'Iowa, avec Buddy Holly à bord. Il avait 22 ans. Elvis est à l'armée, Little Richard est devenu pasteur. Le rock semble déjà fini.",
    story: [
      {h: "La cave de Liverpool"},
      {p: "Dans le port de Liverpool, des adolescents guettent les disques américains rapportés par les marins. Quatre d'entre eux jouent dans une cave humide, le Cavern Club, après s'être usé les doigts dans les bars de Hambourg, des heures durant, chaque nuit.", pic: "cavern"},
      {who: "Les Beatles", role: "Ils écrivent leurs propres chansons", pic: "beatles", p: "John Lennon, Paul McCartney, George Harrison et Ringo Starr. Le 9 février 1964, ils passent à la télévision américaine. Environ 73 millions de personnes regardent. Le lendemain, des milliers de garçons veulent une guitare."},
      {p: "On appelle ça la Beatlemania. Les filles crient si fort que les musiciens ne s'entendent plus jouer.", pic: "fan"},
      {p: "Aux journalistes, ils répondent par des blagues. On n'avait jamais vu des vedettes si peu impressionnées.", pic: "press"},
      {h: "Plus sale, plus fort"},
      {p: "Les Rolling Stones, à Londres, aiment le blues et jouent les mauvais garçons. En 1964, dans une petite maison du nord de la ville, le guitariste des Kinks, Dave Davies, entaille le haut-parleur de son ampli avec une lame de rasoir. Le son déchiré de You Really Got Me est né. L'ampli abîmé, encore."},
      {h: "Dylan branche sa guitare"},
      {p: "Bob Dylan est le héros de la chanson engagée, seul avec sa guitare en bois. En juillet 1965, au festival de Newport, il monte sur scène avec un groupe électrique. Une partie du public le hue. Il vient de prouver qu'une chanson de rock peut être un grand texte.", pic: "dylan"},
      {note: "L'invasion britannique", p: " En avril 1964, les Beatles occupent les cinq premières places du classement américain. Derrière eux arrivent des dizaines de groupes anglais. Ils rapportent aux États-Unis une musique née aux États-Unis."}
    ],
    keep: ["Des groupes anglais, nourris de disques américains, écrivent leurs chansons et conquièrent le monde.", "Avec Dylan, les paroles comptent autant que le rythme. Tout devient permis."]
  },
  revolution: {
    when: "1966-1972", place: "Londres, San Francisco, New York", title: "Le volume à fond, la tête dans les étoiles",
    here: "Londres, automne 1966. Un inconnu américain monte sur scène dans un club. Eric Clapton et Pete Townshend sont dans la salle. Ils ressortent inquiets.",
    story: [
      {h: "La guitare en feu"},
      {who: "Jimi Hendrix", role: "Il jouait à l'envers", pic: "hendrix", p: "Gaucher, il retourne une guitare de droitier. Il fait chanter le bruit, les sifflements, les accidents. En juin 1967, à Monterey, il met le feu à son instrument. À Woodstock, en 1969, il joue l'hymne américain et on croit entendre des bombes. Il meurt à Londres en 1970, à 27 ans."},
      {p: "Derrière lui, un mur d'amplis Marshall. Leur inventeur tenait un magasin de batteries à Londres, et ses jeunes clients lui réclamaient plus de puissance.", pic: "marshall"},
      {h: "Les foules et la fin d'un rêve"},
      {p: "Janis Joplin chante comme on arrache une affiche. À la fin des années 1960, elle est l'une des rares femmes à diriger la scène dans un monde d'hommes. Elle meurt seize jours après Hendrix, au même âge.", pic: "janis"},
      {p: "Les festivals deviennent des villes. À l'île de Wight, en août 1970, on attend une foule énorme, et il en vient bien davantage.", pic: "wight"},
      {p: "Pendant ce temps, les Beatles ne donnent plus de concerts. Ils transforment le studio d'Abbey Road en laboratoire. En avril 1970, c'est fini : ils se séparent.", pic: "abbey"},
      {h: "Trois portes ouvertes"},
      {p: "À New York, le Velvet Underground parle de drogue et de solitude, avec un violon qui grince. Presque personne n'achète leur premier disque, mais il va inspirer des centaines de groupes.", pic: "velvet"},
      {p: "À Birmingham, le guitariste Tony Iommi a perdu le bout de deux doigts à l'usine. Il se fabrique des embouts en plastique et détend ses cordes. Le son devient lourd et sombre. Black Sabbath vient d'inventer le heavy metal.", pic: "sabbath"},
      {p: "Led Zeppelin mélange le blues, le folk et la puissance pure.", pic: "zeppelin"},
      {note: "Le club des 27", p: "Hendrix, Joplin, puis Jim Morrison, des Doors, en 1971 : trois vedettes mortes à 27 ans en moins d'un an. On en a fait une légende. C'était surtout beaucoup de drogue, d'alcool et de solitude."}
    ],
    keep: ["En six ans, le rock invente presque tous ses langages : psychédélique, hard rock, metal, expérimental.", "Il devient aussi énorme et cher. Certains vont trouver qu'il a oublié d'où il vient."]
  },
  punk: {
    when: "1973-1979", place: "New York et Londres", title: "Trop gros, trop long : on recommence",
    here: "Nous sommes en 1973. Le rock remplit les stades. Pink Floyd sort The Dark Side of the Moon, qui restera plus de mille semaines dans le classement américain.",
    story: [
      {h: "Les géants"},
      {p: "Pink Floyd construit des disques comme des films, avec des horloges, des battements de cœur et des caisses enregistreuses. C'est somptueux. Un adolescent sans argent ne peut pas en faire autant.", pic: "floyd"},
      {p: "Queen, en 1975, empile des dizaines de voix pour Bohemian Rhapsody. Six minutes, un passage d'opéra, pas de refrain. On leur dit que la radio n'en voudra jamais.", pic: "queen"},
      {p: "En 1977, Fleetwood Mac sort Rumours. Deux couples du groupe se séparent pendant l'enregistrement, et se le disent en chansons.", pic: "fleetwood"},
      {h: "Un bar qui sent mauvais"},
      {p: "À New York, le CBGB devait accueillir de la country. Le patron accepte à la place des groupes dont personne ne veut, à condition qu'ils jouent leurs propres morceaux.", pic: "cbgb"},
      {who: "Les Ramones", role: "Un, deux, trois, quatre !", pic: "ramones", p: "Blousons noirs, jeans troués, faux frères. Leurs chansons durent deux minutes et tiennent sur trois accords. En 1976, leur premier album coûte 6 400 dollars et prend une semaine. N'importe qui peut essayer, et c'est tout l'intérêt."},
      {p: "Patti Smith, elle, vient de la poésie. Horses, en 1975, commence par une phrase que personne n'aurait osé chanter à l'église.", pic: "patti"},
      {h: "Londres s'énerve"},
      {p: "En 1976, l'Angleterre est en crise et beaucoup de jeunes sont au chômage. Les Sex Pistols insultent la reine dans une chanson interdite d'antenne. Les Clash mêlent la colère au reggae du quartier voisin. Trois ans plus tard, beaucoup de ces groupes ont disparu. Ils ont laissé une idée simple : tu peux commencer ce soir.", pic: "clash"},
      {note: "Fais-le toi-même", p: "Pas de maison de disques ? On presse soi-même un petit disque. Pas de journal ? On photocopie le sien. Le punk dure peu, mais cette idée-là, elle, n'a jamais disparu."}
    ],
    keep: ["Le rock devient géant et parfait, puis le punk le ramène à trois accords et une idée.", "La leçon reste : pas besoin d'être virtuose, il faut avoir quelque chose à dire."]
  },
  stades: {
    when: "1980-1990", place: "Manchester, Londres, New Jersey", title: "D'un côté les stades, de l'autre les chambres",
    here: "Le 13 juillet 1985, à Londres, 72 000 personnes tapent dans leurs mains au même moment. Sur scène, Freddie Mercury n'a que vingt minutes.",
    story: [
      {h: "Le plus grand concert du monde"},
      {who: "Queen à Live Aid", role: "Vingt minutes parfaites", pic: "queen85", p: "Le concert est organisé contre la famine en Éthiopie et diffusé dans le monde entier. Les autres groupes jouent leurs nouveautés. Queen, lui, a répété un condensé de ses tubes, minuté à la seconde. Beaucoup le considèrent comme la meilleure prestation de l'histoire du rock."},
      {p: "Dans le New Jersey, Bruce Springsteen raconte des ouvriers et des villes qui ferment. En 1984, Born in the U.S.A. ressemble à un chant de victoire. Écoute les paroles : c'est l'histoire d'un ancien soldat qu'on a oublié.", pic: "springsteen"},
      {h: "Les timides"},
      {p: "À Manchester, les Smiths chantent l'ennui, la timidité et la pluie, avec une guitare claire comme de l'eau. Ils n'ont pas de costumes et presque pas de clips.", pic: "smiths"},
      {p: "À Athens, en Géorgie, R.E.M. sillonne les États-Unis en camionnette et joue dans les universités. Les radios des étudiants les passent en boucle. On commence à parler de rock alternatif.", pic: "rem"},
      {p: "À New York, Sonic Youth plante des tournevis dans ses guitares pour en tirer des sons inconnus.", pic: "sonic"},
      {h: "Celle qui travaille seule"},
      {p: "Kate Bush a signé très jeune, à 16 ans, et décide de tout. Elle installe un studio chez elle, dans une grange. Running Up That Hill sort en 1985. Trente-sept ans plus tard, une série la fait découvrir à des adolescents, et la chanson devient numéro un au Royaume-Uni. Elle a alors 63 ans.", pic: "bush"},
      {note: "Le metal prend la route", p: "Pendant que MTV montre des groupes de hard rock très maquillés, Metallica joue plus vite et plus dur, presque sans télévision. Leurs fans s'échangent des cassettes copiées à la main."}
    ],
    keep: ["Dans les années 1980, le rock est à la fois un spectacle mondial et un secret d'étudiants.", "Le secret grandit. En 1991, il va faire tomber les géants."]
  },
  grunge: {
    when: "1991-2000", place: "Seattle, Manchester, Oxford", title: "La saison où tout bascule",
    here: "Seattle, septembre 1991. Une ville pluvieuse, loin de tout. Trois garçons en chemise de bûcheron sortent un deuxième album. La maison de disques espère en vendre 250 000.",
    story: [
      {h: "Nirvana"},
      {who: "Kurt Cobain", role: "Une vedette malgré lui", pic: "nirvana", p: "Smells Like Teen Spirit commence tout bas, puis explose. En janvier 1992, l'album Nevermind passe devant Michael Jackson en tête des ventes américaines. Kurt Cobain déteste cette gloire. Il souffre, il se drogue, et il se donne la mort en avril 1994, à 27 ans."},
      {p: "À Seattle, il n'est pas seul : Pearl Jam, Soundgarden et Alice in Chains viennent des mêmes salles. La presse appelle ça le grunge, la crasse. Du jour au lendemain, les coiffures géantes des années 1980 ont l'air ridicules.", pic: "pearl"},
      {h: "Des femmes en colère"},
      {p: "En Angleterre, PJ Harvey chante le désir et la rage avec une guitare sèche comme un coup de bâton.", pic: "pj"},
      {p: "Aux États-Unis, Courtney Love et son groupe Hole ne demandent pas qu'on les trouve jolies. Autour d'Olympia, près de Seattle, des groupes de filles impriment leurs journaux et réclament la place devant la scène.", pic: "hole"},
      {h: "La fierté anglaise"},
      {p: "Dans une rue tranquille de Manchester grandissent les frères Gallagher. Ils se détestent et forment Oasis. En août 1995, leur chanson sort le même jour que celle de Blur. Les journaux télévisés en parlent comme d'un match.", pic: "oasis"},
      {p: "Radiohead, à Oxford, refuse de choisir son camp. OK Computer, en 1997, parle de machines, de voyages et d'angoisse. En 2000, le groupe laisse presque tomber les guitares pour Kid A. Des fans crient à la trahison, puis finissent par le placer parmi les plus grands."},
      {note: "Le mot alternatif", p: "Quand tout le monde écoute la même musique alternative, est-elle encore une alternative ? En 1992, le rock indépendant remplit les stades. Beaucoup de groupes ne s'en remettront pas."}
    ],
    keep: ["Avec Nirvana, un rock venu de petites salles renverse les vedettes en quelques mois.", "À la fin du siècle, le rock doute, et le rap occupe la première place."]
  },
  aujourdhui: {
    when: "Depuis 2001", place: "Detroit, Sheffield, Rome", title: "Toujours mort, toujours là",
    here: "Nous y sommes. En 2001, à Detroit, un groupe n'a que deux membres, trois couleurs et pas de bassiste.",
    story: [
      {h: "Moins, c'est plus"},
      {who: "Les White Stripes", role: "Rouge, blanc, noir", pic: "stripes", p: "Jack et Meg White se présentent comme frère et sœur. Ils ont en réalité été mariés. En 2003, Seven Nation Army tient sur sept notes. Des supporters de football les ont reprises, et des stades entiers les chantent aujourd'hui sans connaître le titre."},
      {h: "Le bouche-à-oreille devient numérique"},
      {p: "À Sheffield, les Arctic Monkeys distribuent leurs maquettes gratuitement à la fin des concerts. Les fans les mettent en ligne. En 2006, leur premier album bat le record de vente pour un début de groupe au Royaume-Uni.", pic: "arctic"},
      {p: "Muse prend le chemin inverse et rebâtit des cathédrales, avec des lasers et du piano classique.", pic: "muse"},
      {p: "En France, Phoenix chante en anglais et devient, en 2013, tête d'affiche du festival Coachella, en Californie.", pic: "phoenix"},
      {h: "Le retour des guitares"},
      {p: "Quatre jeunes Italiens jouaient dans la rue, à Rome. En mai 2021, Måneskin gagne l'Eurovision avec une chanson de rock. Le chanteur lance au micro que le rock ne meurt jamais.", pic: "maneskin"},
      {p: "En Angleterre, Idles crie qu'un homme a le droit de pleurer. Dans leurs concerts, tout le monde se bouscule, puis se relève en se tenant par l'épaule.", pic: "idles"},
      {p: "Sur l'île de Wight, là où Hendrix a donné l'un de ses derniers concerts, deux amies fondent Wet Leg presque pour rire. Un an après leur première chanson, elles font déborder une tente à Glastonbury. Elles gagnent deux Grammy Awards en 2023.", pic: "wetleg"},
      {note: "Et Oasis ?", p: "Les frères Gallagher ne se parlaient plus depuis 2009. À l'été 2025, ils sont remontés sur scène ensemble. Des parents y ont emmené leurs enfants, qui connaissaient toutes les paroles."}
    ],
    keep: ["Le rock n'est plus la musique dominante. Il est redevenu ce qu'il était : une bande de copains et du bruit.", "De l'ampli abîmé de 1951 à Wet Leg, l'idée tient en un mot : essaie."]
  }
};
