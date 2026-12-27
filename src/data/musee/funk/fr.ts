/* FUNK en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Le funk ne se comprend pas, il se sent dans les genoux. Tout part d'une idée de James Brown : au lieu de raconter une mélodie, chaque instrument tape. Voici comment cette obsession du rythme a envoyé un vaisseau spatial sur scène, puis nourri le hip-hop.",
  learn: ["Ce que James Brown appelle le un", "Qui a inventé le claquement de la basse", "Comment un vaisseau s'est posé sur scène", "Pourquoi un batteur est l'homme le plus copié du monde", "Où se cache le funk dans tes chansons préférées"],
  chapters: RECIT, archives: CARTELS,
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
