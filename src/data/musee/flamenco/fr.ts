/* FLAMENCO en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Au fond d'une cour d'Andalousie, quelqu'un frappe sur une table. Une voix part, sans mots, comme un cri qui aurait appris à chanter. Le flamenco n'est pas un spectacle avec des éventails. C'est ce que des gens pauvres faisaient quand ils étaient entre eux.",
  learn: ["Pourquoi le flamenco est né chez les Gitans d'Andalousie", "Ce qui s'est passé à l'Alhambra une nuit de pluie", "Qui aurait fait griller des sardines dans un palace", "Pourquoi on a rapporté un disque de Camarón au magasin", "D'où vient la caisse sur laquelle on tape assis"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Le flamenco est né chez des gens à qui l'on ne donnait rien. Ils ont gardé le meilleur pour eux, puis ils l'ont vendu, puis ils l'ont offert au monde.",
    steps: [
      {ch: "origines", title: "Le café chantant", pic: "chacon", p: "En Andalousie, des familles gitanes mêlent leurs chants à ceux du pays. Silverio Franconetti ouvre un café où l'on paie pour les entendre. La guitare et la danse deviennent des métiers. Chaque chant a son humeur, de l'adieu à la moquerie."},
      {ch: "grenade", title: "Une nuit à l'Alhambra", pic: "lorca", p: "En 1922, Lorca et Manuel de Falla organisent un concours pour sauver le vieux chant. La Niña de los Peines montre ce qu'est le duende, ce frisson noir. La Argentina danse seule dans les grands théâtres. Un vieux chanteur vient à pied."},
      {ch: "exil", title: "Des sardines au palace", pic: "carmen", p: "Lorca est assassiné, et beaucoup d'artistes partent. Carmen Amaya danse comme un ouragan à New York. En Espagne, la dictature préfère les robes à pois. Les tablaos accueillent les touristes, et parfois, tard le soir, la vérité."},
      {ch: "camaron", title: "La crevette et le guitariste", pic: "paco", p: "Camarón de la Isla et Paco de Lucía rendent cette musique à la jeunesse. En 1979, La leyenda del tiempo choque tout le monde. On la vénère aujourd'hui. À Séville, le groupe Triana mêle rock et vieux chants. Antonio Gades emmène la danse au cinéma."},
      {ch: "nuevo", title: "La caisse du Pérou", pic: "morente", p: "Paco rapporte une caisse péruvienne, le cajón. Enrique Morente chante avec un groupe de rock. Camarón meurt à 41 ans, et des milliers de gens pleurent dans la rue. Près d'Arles, les Gipsy Kings font danser la planète."},
      {ch: "aujourdhui", title: "Une fille, un parking", pic: "estrella", p: "Rosalía entend Camarón dans une voiture et étudie pendant des années. Israel Galván danse en silence. Paco de Lucía meurt en 2014, mais on chante toujours au fond des bars de Jerez. Rocío Márquez et Estrella Morente gardent la mémoire et la bousculent. Des femmes prennent enfin la guitare."}
    ],
    end: "Retiens une chose : le duende ne vient pas à ceux qui chantent bien. Il vient à ceux qui n'ont plus rien à cacher."},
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
