/* ISLANDE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Moins de quatre cent mille habitants, plus de volcans que de cinémas, et cette impression que chacun a un groupe, ou un cousin dans un groupe. Longtemps, il n'y a eu ici ni orgue ni violon. Seulement des voix, du vent et de très longues histoires.",
  learn: ["Comment chanter pendant six mois de nuit", "Pourquoi il n'y avait pas de télévision le jeudi", "Quel groupe est né le même jour qu'un bébé", "Dans quelle langue chante Sigur Rós", "Qui a écrit la musique du Joker"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    veillee: {ask: "Qu'est-ce que les rímur ?", options: ["De longs poèmes chantés sans accompagnement", "Des danses de mariage", "Des prières en latin", "Des tambours de guerre"], why: "On les chantait pendant les veillées, en travaillant la laine.", proof: "de longs poèmes sur quelques notes, sans accompagnement"},
    jeudi: {ask: "Que se passait-il le jeudi en Islande ?", options: ["Pas de télévision", "Pas d'école", "Pas de poisson", "Pas de voitures"], why: "Pour que les gens se voient. Et rien en juillet non plus.", proof: "Elle s'arrête le jeudi, pour que les gens se voient"},
    carte: {ask: "Qu'est-ce qui a payé le premier disque des Sugarcubes ?", options: ["Une carte postale du sommet Reagan-Gorbatchev", "Un prix de la loterie", "La vente d'un bateau", "Une subvention américaine"], why: "Une carte postale imprimée pour rire.", proof: "Elle se vend si bien qu'elle finance le premier disque."},
    mots: {ask: "Que chante souvent Jónsi, de Sigur Rós ?", options: ["Des mots inventés", "Des recettes", "Des poèmes anglais", "Des noms de volcans"], why: "Le vonlenska, une langue d'espoir sans dictionnaire.", proof: "Souvent, il invente les mots : le vonlenska"},
    conserverie: {ask: "Que s'est-il passé dans cette usine en 2006 ?", options: ["Un concert gratuit de Sigur Rós", "Le tournage du Joker", "Une éruption", "La naissance de Björk"], why: "Dans une ancienne conserverie de harengs, au bout d'une piste.", proof: "une conserverie de harengs abandonnée depuis cinquante ans"},
    joker: {ask: "Qui a composé la musique du Joker ?", why: "Hildur Guðnadóttir, au violoncelle.", proof: "Joker lui vaut l'Oscar"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Snorri écrit sur les dieux", "The Sugarcubes sortent Birthday", "Sigur Rós joue gratuitement dans toute l'île", "Daði Freyr devait gagner l'Eurovision"], why: "Huit siècles de veillées.", proof: "allait gagner en 2020. L'Eurovision est annulée."}
  }
};
export default FR;
