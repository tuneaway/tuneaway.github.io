/* BLUES en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Le blues naît dans le sud des États-Unis, chez des gens qui ont tout perdu sauf leur voix. Trois accords, une guitare, une plainte qui fait du bien. Voici comment cette petite musique de campagne a donné naissance au rock, à la soul et à bien d'autres.",
  learn: ["Pourquoi le blues tient en douze mesures", "Ce qu'il y a de vrai dans l'histoire du diable au carrefour", "Comment l'électricité a tout changé à Chicago", "Pourquoi des Anglais ont dû le rappeler à l'Amérique", "Où il se joue encore aujourd'hui"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    mesures: {ask: "Comment est construit un couplet de blues ?", options: ["Une phrase, la même, puis une réponse", "Quatre phrases différentes", "Un seul mot répété", "Un dialogue entre deux chanteurs"], why: "Douze mesures et trois accords suffisent. Cette forme sert encore tous les jours.", proof: "On chante une phrase, on la répète, puis on y répond."},
    diable: {ask: "Combien de chansons Robert Johnson a-t-il laissées ?", options: ["Vingt-neuf", "Deux", "Une centaine", "Trois cents"], why: "Deux passages en studio, et c'est tout. Elles ont pourtant marqué tous les guitaristes de rock.", proof: "Il laisse vingt-neuf chansons."},
    ampli: {ask: "Pourquoi Muddy Waters passe-t-il à la guitare électrique ?", options: ["Pour qu'on l'entende dans les clubs", "Pour jouer du jazz", "Parce qu'elle coûte moins cher", "Pour imiter Elvis Presley"], why: "À Chicago, tout est plus bruyant qu'à la campagne. L'électricité change le son du blues pour toujours.", proof: "personne ne pouvait entendre une guitare sans ampli"},
    avalon: {ask: "Qui a été retrouvé grâce au nom de son village dans une de ses chansons ?", why: "Avalon, dans le Mississippi : il suffisait de regarder une carte.", proof: "Dans une chanson, il cite son village, Avalon."},
    gaucher: {ask: "Comment Albert King, gaucher, a-t-il appris la guitare ?", options: ["En la retournant", "Avec un couteau", "En jouant du piano", "Dans une école de Memphis"], why: "Les cordes sont à l'envers, et son jeu ne ressemble à aucun autre.", proof: "Gaucher, il a appris seul en retournant la guitare."},
    bowie: {ask: "Sur quelle chanson de David Bowie entend-on Stevie Ray Vaughan ?", options: ["Let's Dance", "Heroes", "Space Oddity", "Starman"], why: "Bowie l'avait entendu un an plus tôt, au festival de Montreux.", proof: "À la radio, David Bowie chante Let's Dance."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["W. C. Handy à la gare de Tutwiler", "Crazy Blues", "Muddy Waters achète une guitare électrique", "Kingfish reçoit un Grammy"], why: "De 1903 à 2022 : un quai de gare, un disque, une prise de courant, un prix.", proof: "En 2022, il reçoit un Grammy"}
  }
};
export default FR;
