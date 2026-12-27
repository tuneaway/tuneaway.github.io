/* FLAMENCO en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Au fond d'une cour d'Andalousie, quelqu'un frappe sur une table. Une voix part, sans mots, comme un cri qui aurait appris à chanter. Le flamenco n'est pas un spectacle avec des éventails. C'est ce que des gens pauvres faisaient quand ils étaient entre eux.",
  learn: ["Pourquoi le flamenco est né chez les Gitans d'Andalousie", "Ce qui s'est passé à l'Alhambra une nuit de pluie", "Qui aurait fait griller des sardines dans un palace", "Pourquoi on a rapporté un disque de Camarón au magasin", "D'où vient la caisse sur laquelle on tape assis"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    cafe: {ask: "Que montre cette photo de 1885 ?", options: ["Un café chantant", "Un mariage royal", "Une école", "Une gare"], why: "Le premier endroit où les artistes de flamenco ont été payés.", proof: "il ouvre un café cantante, un café chantant"},
    pluie: {ask: "Que se passe-t-il le deuxième soir du concours de Grenade ?", options: ["Il pleut et personne ne part", "On annule tout", "Le roi chante", "L'électricité saute"], why: "On met les chaises sur les têtes et on continue.", proof: "Le deuxième soir, il pleut. Personne ne part."},
    ouragan: {ask: "Qui frappait du talon comme un homme et a conquis New York ?", why: "Carmen Amaya, née dans une cabane au bord de la mer.", proof: "Elle frappe du talon comme un homme, ce qui ne se faisait pas."},
    rendu: {ask: "Pourquoi des clients rapportent-ils La leyenda del tiempo ?", options: ["Ils ne reconnaissent pas Camarón", "Le disque est rayé", "Il est trop cher", "La pochette est vide"], why: "Basse, sitar et synthétiseurs : c'était trop, et trop tôt.", proof: "ce n'est pas lui, on nous a trompés"},
    caisse: {ask: "D'où vient le cajón ?", options: ["Des esclaves noirs du Pérou", "D'un menuisier de Séville", "Du Japon", "D'une usine de guitares"], why: "On leur interdisait les tambours. Il restait les caisses.", proof: "Le cajón vient des esclaves noirs du Pérou, à qui l'on interdisait les tambours."},
    voiture: {ask: "Comment Rosalía découvre-t-elle Camarón ?", options: ["Dans une voiture, devant le lycée", "À l'opéra", "Par son professeur", "À la télévision"], why: "Elle a mis dix ans à répondre à cette voix.", proof: "Une voiture ouvre ses portières, la musique à fond."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Silverio ouvre son café", "Le concours de Grenade", "Camarón et Paco enregistrent ensemble", "El mal querer sort"], why: "Du café enfumé au club, avec la même gorge serrée.", proof: "En 2018, El mal querer raconte une histoire d'amour prison"}
  }
};
export default FR;
