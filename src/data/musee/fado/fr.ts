/* FADO en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "On éteint les lampes, on demande le silence, et une personne chante, les yeux fermés, ce qu'elle a perdu. Le fado est né chez les prostituées et les marins. Une dictature s'en est servie, une révolution l'a boudé. Il chante toujours.",
  learn: ["Qui était la première vedette du fado, morte à 26 ans", "Pourquoi on tousse au lieu d'applaudir à Coimbra", "Quand il a fallu une carte pour avoir le droit de chanter", "Comment une marchande de fruits a conquis Paris", "Quelle chanson a donné le signal d'une révolution"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    mot: {ask: "Que veut dire saudade ?", options: ["Le manque de ce que l'on a aimé", "La colère", "La fête du village", "Le vent du large"], why: "Un mélange de tristesse et de douceur.", proof: "C'est le manque de quelqu'un ou de quelque chose que l'on a aimé"},
    guitare: {ask: "Combien de cordes a la guitare portugaise ?", options: ["Douze", "Six", "Quatre", "Dix-huit"], why: "Elles vont par paires.", proof: "Elle a un corps rond et douze cordes de métal, par paires."},
    carte: {ask: "Que fallait-il pour chanter sous la dictature ?", options: ["Une carte et des paroles autorisées", "Un diplôme de musique", "Un uniforme", "L'accord de l'église"], why: "La censure rayait ce qui la gênait.", proof: "Pour chanter le fado, il faut désormais une carte professionnelle."},
    fruits: {ask: "Que vendait la jeune Amália sur les quais ?", options: ["Des fruits", "Du poisson", "Des journaux", "Des fleurs"], why: "Les passants s'arrêtaient pour l'entendre.", proof: "vend des fruits sur les quais d'Alcântara"},
    signal: {ask: "Qu'est-ce qui a lancé la révolution de 1974 ?", options: ["Une chanson à la radio", "Un coup de canon", "Un match de football", "Un discours"], why: "C'était Grândola, Vila Morena, de José Afonso.", proof: "Une radio passe une chanson interdite."},
    mouraria: {ask: "Qui a grandi dans la taverne de ses parents, à la Mouraria ?", why: "Mariza y chantait debout sur une chaise.", proof: "Ses parents tiennent une taverne dans le quartier de la Severa."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Mort de Maria Severa", "Amália à l'Olympia", "La révolution des Œillets", "Le fado à l'UNESCO"], why: "1846, 1956, 1974, 2011.", proof: "l'UNESCO inscrit le fado au patrimoine de l'humanité"}
  }
};
export default FR;
