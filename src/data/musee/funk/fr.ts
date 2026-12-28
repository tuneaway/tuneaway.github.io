/* FUNK en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Le funk ne se comprend pas, il se sent dans les genoux. Tout part d'une idée de James Brown : au lieu de raconter une mélodie, chaque instrument tape. Voici comment cette obsession du rythme a envoyé un vaisseau spatial sur scène, puis nourri le hip-hop.",
  learn: ["Ce que James Brown appelle le un", "Qui a inventé le claquement de la basse", "Comment un vaisseau s'est posé sur scène", "Pourquoi un batteur est l'homme le plus copié du monde", "Où se cache le funk dans tes chansons préférées"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Le funk tient dans une idée très simple : taper fort sur le premier temps, et laisser le reste bouger autour.",
    steps: [
      {ch: "one", title: "Tout sur le un", pic: "brown64", p: "James Brown transforme son orchestre en percussion géante. En 1967, Cold Sweat tient presque sur un seul accord. En 1969, Clyde Stubblefield joue seul quelques secondes, et invente sans le savoir la batterie du rap. À La Nouvelle-Orléans, The Meters jouent le même jeu avec plus de souplesse."},
      {ch: "famille", title: "La basse passe devant", pic: "sly", p: "Sly Stone réunit sur scène Noirs et Blancs, hommes et femmes. Son bassiste, Larry Graham, invente le slap en frappant ses cordes avec le pouce. Curtis Mayfield et Kool & the Gang font le reste. Le message est simple : tout le monde a droit à la scène."},
      {ch: "vaisseau", title: "Une planète à part", pic: "bootsy", p: "George Clinton fait atterrir un vaisseau spatial sur scène, avec ses héros et ses costumes. Bootsy Collins et Bernie Worrell inventent un son élastique. Earth, Wind & Fire remplit les stades, Betty Davis fait peur aux radios."},
      {ch: "machines", title: "Des robots qui transpirent", pic: "prince", p: "Une boîte à rythmes coûte moins cher qu'un orchestre. À Minneapolis, Prince en tire un son froid et brûlant. Roger Troutman fait chanter son clavier, et la guitare de Nile Rodgers passe chez toutes les vedettes de la pop. Cameo et Zapp gardent la basse, mais la jouent au clavier."},
      {ch: "echantillon", title: "Découpé en boucles", pic: "maceo", p: "Les producteurs de rap découpent les disques de James Brown et de George Clinton. Dr. Dre en tire le G-funk. Les Red Hot Chili Peppers ramènent le slap dans le rock."},
      {ch: "aujourdhui", title: "Le un tient toujours", pic: "vulf", p: "Prince joue sous la pluie, Uptown Funk fait danser les cours d'école, Vulfpeck remplit le Madison Square Garden sans maison de disques. George Clinton, lui, reçoit enfin son étoile. À plus de quatre-vingts ans, il chante encore avec ses petits-enfants."}
    ],
    end: "Retiens une chose : si une chanson te fait bouger la tête sans te demander ton avis, cherche le premier temps. James Brown n'est jamais loin, même sur un disque sorti ce matin."},
  quiz: {
    un: {ask: "Que demande James Brown à son orchestre ?", options: ["D'écraser le premier temps", "De jouer sans batterie", "De changer d'accord souvent", "De chanter en chœur"], why: "C'est le un. Toute la musique funk tourne autour de ce coup.", proof: "James Brown demande à son orchestre d'écraser le premier temps."},
    slap: {ask: "Pourquoi Larry Graham frappe-t-il ses cordes avec le pouce ?", options: ["Pour remplacer la batterie qui manque", "Pour casser moins de cordes", "Pour imiter une guitare", "Parce qu'il s'est blessé"], why: "Il jouait à deux avec sa mère. Il a trouvé seul comment faire la basse et la batterie en même temps.", proof: "Pour remplacer la grosse caisse, il frappe les cordes avec le pouce."},
    mothership: {ask: "Où se trouve aujourd'hui une réplique du Mothership ?", options: ["Au musée Smithsonian, à Washington", "Au fond d'un lac", "Chez James Brown", "À la NASA"], why: "Le musée la montre comme une pièce importante de l'histoire américaine.", proof: "a été achetée en 2011 par le musée Smithsonian, à Washington"},
    lm1: {ask: "Que contient cette machine, que Prince a rendue célèbre ?", options: ["De vrais sons de batterie enregistrés", "Une voix de robot", "Des disques vinyle", "Un petit piano"], why: "En changeant la hauteur des sons, Prince en a fait un instrument à lui.", proof: "contient de vrais sons de batterie enregistrés"},
    maceo: {ask: "À qui James Brown criait-il de partir en solo de saxophone ?", why: "Maceo Parker a joué avec James Brown, George Clinton et Prince.", proof: "Quand James Brown criait Maceo !, il partait en solo."},
    silence: {ask: "Que contient l'album Sleepify, de Vulfpeck ?", options: ["Du silence", "Des bruits de la mer", "Des reprises de Prince", "Des discours"], why: "Les fans l'ont laissé tourner pendant leur sommeil, et l'argent a payé une tournée gratuite.", proof: "un album de dix pistes totalement muettes"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Cold Sweat, de James Brown", "Le Mothership atterrit sur scène", "Blood Sugar Sex Magik", "Uptown Funk"], why: "De 1967 à 2014, le premier temps n'a pas bougé.", proof: "En novembre 2014, le producteur anglais Mark Ronson et Bruno Mars sortent Uptown Funk."}
  }
};
export default FR;
