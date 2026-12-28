/* J-POP en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Le Japon est longtemps resté le deuxième pays du monde à acheter de la musique, et presque personne, ailleurs, ne savait laquelle. Derrière les refrains qui sourient, il y a une guerre perdue, des enfants vedettes, des machines et des foules très bien organisées.",
  learn: ["Quelle chanson japonaise a été numéro 1 en Amérique sous un faux nom", "Pourquoi une idole a posé son micro par terre", "Qui a inventé le mot J-pop", "Quel disque détient le record de ventes au Japon", "Comment une voix de synthèse donne des concerts"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    boeuf: {ask: "Pourquoi la chanson de Kyu Sakamoto s'appelle-t-elle Sukiyaki ailleurs ?", options: ["Le vrai titre semblait imprononçable", "Elle parle de cuisine", "C'est le nom du chanteur", "Une erreur d'imprimerie"], why: "Sukiyaki est un plat de bœuf, sans rapport avec la chanson.", proof: "Comme personne ne sait prononcer le titre, on l'appelle Sukiyaki."},
    micro: {ask: "Qu'a fait Momoe Yamaguchi à la fin de son dernier concert ?", options: ["Elle a posé son micro par terre", "Elle a cassé une guitare", "Elle a pleuré une heure", "Elle a annoncé une tournée"], why: "Elle n'est jamais revenue sur scène.", proof: "Elle pose son micro au milieu de la scène et s'en va."},
    mot: {ask: "D'où vient le mot J-pop ?", options: ["D'une radio de Tokyo", "D'un film", "D'un magasin américain", "D'un dessin animé"], why: "J-Wave cherchait un nom pour les chansons japonaises.", proof: "J-pop l'emporte."},
    record: {ask: "Qui a signé l'album le plus vendu de l'histoire du Japon ?", why: "First Love, en 1999, dépasse sept millions d'exemplaires.", proof: "C'est encore l'album le plus vendu de l'histoire du pays."},
    sept: {ask: "Combien de spectateurs payants pour la première d'AKB48 ?", options: ["Sept", "Soixante-dix", "Sept cents", "Sept mille"], why: "Le groupe remplira ensuite des stades.", proof: "elles comptent sept spectateurs payants"},
    roman: {ask: "À partir de quoi Yoasobi écrit-il ses chansons ?", options: ["De courtes histoires", "De poèmes anciens", "De recettes", "De rêves de fans"], why: "Le duo parle de transformer des romans en musique.", proof: "prendre une courte nouvelle et en faire une chanson"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Sukiyaki numéro 1", "Le Yellow Magic Orchestra", "First Love", "Hatsune Miku"], why: "1963, 1978, 1999, 2007.", proof: "tout était déjà dans la chanson de 1961"}
  }
};
export default FR;
