/* RUMBA CONGOLAISE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "C'est un aller-retour. Des gens arrachés au Congo ont emporté leurs rythmes à Cuba. Des siècles plus tard, des disques cubains arrivent à Léopoldville, et quelqu'un dit : mais cela, c'est à nous.",
  learn: ["Ce que veut dire nkumba", "Quelle chanson a annoncé dix-sept indépendances", "Pourquoi Franco a fait de la prison", "Ce qui se passe quand la guitare s'emballe", "Pourquoi des concerts ont été annulés à Paris"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    nombril: {ask: "Que veut dire nkumba ?", options: ["Le nombril", "La guitare", "Le fleuve", "La fête"], why: "On danse à deux, ventre contre ventre.", proof: "On l'appelle nkumba, le nombril."},
    table: {ask: "Quelle chanson naît pendant ces discussions ?", options: ["Indépendance cha cha", "Marie-Louise", "Mario", "Yope"], why: "Grand Kallé la joue à Bruxelles, puis toute l'Afrique la reprend.", proof: "Il compose Indépendance cha cha."},
    sebene: {ask: "Que se passe-t-il pendant le sébène ?", options: ["Les guitares s'emballent", "Le chanteur se tait pour toujours", "On joue sans rythme", "Le public s'assoit"], why: "C'est la partie rapide, faite pour danser.", proof: "une rapide, pour danser"},
    train: {ask: "Quel groupe a supprimé les cuivres ?", why: "Des lycéens l'ont fondé en décembre 1969.", proof: "Pas de cuivres : cela coûte trop cher."},
    deuil: {ask: "Combien de jours de deuil à la mort de Franco ?", options: ["Quatre jours", "Un jour", "Un mois", "Aucun"], why: "Il est mort en octobre 1989.", proof: "Le pays observe quatre jours de deuil."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Marie-Louise", "Indépendance cha cha", "Mario", "L'entrée au patrimoine de l'humanité"], why: "1948, 1960, 1985, 2021.", proof: "La rumba congolaise entre au patrimoine de l'humanité, sur demande commune des deux Congos."}
  }
};
export default FR;
