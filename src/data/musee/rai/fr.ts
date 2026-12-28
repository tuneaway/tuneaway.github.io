/* RAÏ en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Raï, en arabe, veut dire avis, opinion. Pendant un siècle, des gens que l'on faisait taire ont chanté le leur : le vin, le désir, l'exil, l'ennui. Certains l'ont payé de leur vie. Tout a commencé dans un port d'Algérie.",
  learn: ["Pourquoi une chanteuse s'appelait Remettez", "Qui a remplacé la flûte par la trompette", "Comment une cassette voyage sans la radio", "Ce que des hommes armés reprochaient à des chansons d'amour", "Comment une petite boutique est revenue sur tous les téléphones"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    mot: {ask: "Que veut dire le mot raï ?", options: ["Avis, opinion", "Soleil", "Danse", "Rivière"], why: "Les chanteuses criaient ya raï entre deux couplets.", proof: "Mon avis, mon choix, mon malheur."},
    remettez: {ask: "D'où vient le nom de Cheikha Rimitti ?", options: ["D'une tournée au bar", "De son village", "De son mari", "D'une chanson d'amour"], why: "Elle répétait en français : remettez !", proof: "elle veut offrir une tournée et répète en français : remettez, remettez !"},
    trompette: {ask: "Que joue Bellemou à la trompette ?", options: ["Ce que jouait la flûte de roseau", "Du jazz américain", "L'hymne national", "Des airs d'opéra"], why: "Il a fait entrer le raï en ville.", proof: "jouer à la trompette ce que jouait la flûte de roseau"},
    studio: {ask: "Pourquoi le raï passait-il par ces objets ?", options: ["La radio ne le diffusait pas", "Ils étaient gratuits", "Les disques étaient interdits", "Pour les envoyer en Amérique"], why: "Taxis et marchés faisaient le reste.", proof: "Ni la radio ni la télévision ne passent cette musique. Les cassettes s'en chargent."},
    aicha: {ask: "Qui a écrit Aïcha pour Khaled ?", options: ["Jean-Jacques Goldman", "Sting", "Rachid Taha", "Charles Trenet"], why: "Khaled la lui a demandée sur un plateau de télévision.", proof: "Khaled demande une chanson à Jean-Jacques Goldman"},
    bercy: {ask: "Qui a chanté Douce France en arabe et en guitares ?", why: "C'était avec son groupe Carte de séjour.", proof: "reprend Douce France, de Charles Trenet, en arabe et en guitares"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Charrag Gatta", "Le festival de Bobigny", "Le concert de Bercy", "Le raï à l'UNESCO"], why: "1954, 1986, 1998, 2022.", proof: "En décembre 2022, l'UNESCO inscrit le raï"}
  }
};
export default FR;
