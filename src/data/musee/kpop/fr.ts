/* K-POP en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Tu connais les chorégraphies au millimètre, les couleurs, les cris. Tu connais peut-être moins ce qu'il y a derrière : une guerre, une dictature, une crise économique, et des adolescents qui dorment à huit dans un appartement en attendant leur tour.",
  learn: ["Quelle famille a joué plus de vingt fois à la télévision américaine", "Pourquoi la police avait des ciseaux et une règle", "Qui a eu la plus mauvaise note, puis a tout changé", "Ce que veut dire être trainee", "Pourquoi les fans offrent du riz"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    chocolat: {ask: "Comment les Kim Sisters étaient-elles d'abord payées ?", options: ["En chocolat et en whisky", "En dollars", "En disques", "Elles ne l'étaient pas"], why: "Leur mère échangeait le whisky contre du riz.", proof: "On les paie en chocolat et en whisky."},
    regle: {ask: "Que mesurait la police dans les rues de Séoul ?", options: ["La longueur des jupes", "La taille des guitares", "Le volume des radios", "Les trottoirs"], why: "Et elle coupait les cheveux jugés trop longs.", proof: "mesure avec une règle la distance entre un genou et une jupe"},
    note: {ask: "Quelle note son groupe reçoit-il à la télévision, en 1992 ?", options: ["La plus mauvaise de la soirée", "La meilleure", "Aucune, il est interdit", "Dix sur dix"], why: "Deux jours plus tard, toutes les écoles en parlaient.", proof: "Ils ont la plus mauvaise note de la soirée."},
    riz: {ask: "Qu'est-ce que les fans offrent pour aider les plus pauvres ?", why: "Des sacs de riz décorés de rubans, donnés à des associations.", proof: "les fans envoient du riz, par sacs entiers, pour les plus pauvres"},
    milliard: {ask: "Quel record Gangnam Style bat-il en décembre 2012 ?", options: ["Un milliard de vues", "Le clip le plus long", "Le plus cher", "Le premier en couleur"], why: "C'était la première vidéo à y arriver.", proof: "c'est la première vidéo de l'histoire à dépasser un milliard de vues"},
    army: {ask: "Que font les fans de BTS, l'ARMY ?", options: ["Ils traduisent, votent et donnent", "Ils font leur service militaire", "Ils jouent dans les clips", "Ils écrivent les chansons"], why: "Une organisation mondiale, sans bureau.", proof: "traduisent chaque mot en quarante langues, votent, donnent, corrigent les journalistes"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Les Kim Sisters partent pour Las Vegas", "Rosée du matin est interdite", "Seo Taiji passe à la télévision", "Dynamite est numéro un aux États-Unis"], why: "Soixante ans entre deux conquêtes de l'Amérique.", proof: "Dynamite est numéro un aux États-Unis, une première pour un groupe coréen"}
  }
};
export default FR;
