/* SAMBA en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "On croit connaître la samba : des plumes, des paillettes, une fois par an. Le reste de l'année, elle se joue autour d'une table, avec des bières et des plaintes. Voici comment la musique des plus pauvres est devenue celle de tout un pays.",
  learn: ["Chez qui la première samba est née", "Pourquoi une école de samba s'appelle une école", "Qui a mis des fruits sur sa tête", "Comment un laveur de voitures est devenu un trésor national", "Ce qui s'est passé quand on a interdit une statue du Christ"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    cour: {ask: "Pourquoi la police laissait-elle Tia Ciata tranquille ?", options: ["Elle aurait guéri un président", "Elle payait une amende", "Elle était policière", "Elle habitait hors de la ville"], why: "La tradition parle d'une blessure à la jambe.", proof: "La tradition raconte qu'elle a guéri la jambe d'un président."},
    ecole: {ask: "Pourquoi dit-on école de samba ?", options: ["Il y avait une école juste à côté", "On y passait un examen", "Le chef était instituteur", "C'est une erreur de traduction"], why: "Les musiciens de l'Estácio se disaient professeurs, eux aussi.", proof: "Comme il y a une école normale juste à côté, ils se disent professeurs, eux aussi."},
    fruits: {ask: "Quel métier Carmen Miranda a-t-elle appris ?", options: ["Chapelière", "Cuisinière", "Infirmière", "Danseuse"], why: "Elle dessinait elle-même ses turbans.", proof: "Apprentie chapelière, elle devient la voix la mieux payée du pays."},
    laveur: {ask: "Que faisait Cartola quand on l'a retrouvé ?", options: ["Il lavait des voitures", "Il vendait des journaux", "Il conduisait un tramway", "Il dirigeait une école"], why: "Beaucoup le croyaient mort.", proof: "Un journaliste entre dans un café et reconnaît le laveur de voitures."},
    planete: {ask: "Qui venait de la planète Faim ?", why: "C'était sa réponse à une moquerie d'Ary Barroso.", proof: "De la planète Faim, avait-elle répondu."},
    christ: {ask: "Qu'a fait l'école quand son Christ a été interdit ?", options: ["Elle l'a couvert de plastique noir", "Elle l'a brûlé", "Elle a renoncé au défilé", "Elle l'a peint en rose"], why: "C'est l'une des images les plus célèbres du carnaval.", proof: "L'école le sort quand même, couvert de plastique noir"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Pelo Telefone", "Deixa Falar", "Le Zicartola", "Le Sambodrome"], why: "1917, 1928, 1963, 1984.", proof: "on joue au pied de la Pedra do Sal, là où tout a commencé"}
  }
};
export default FR;
