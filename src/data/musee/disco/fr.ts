/* DISCO en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Le disco n'est pas né sous les paillettes. Il commence dans des appartements de New York, chez des gens qui n'avaient pas d'endroit pour danser. En dix ans, il conquiert le monde, se fait brûler dans un stade, puis revient sous d'autres noms.",
  learn: ["Pourquoi la première soirée s'est passée dans un salon", "Qui a inventé le rythme que tout le monde connaît", "Comment une chanson a annoncé la musique électronique", "Pourquoi on a fait exploser des disques dans un stade", "Ce que la pop d'aujourd'hui lui doit"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    loft: {ask: "Que vendait-on à la première soirée du Loft ?", options: ["Rien, pas même à boire", "Des disques", "Du champagne", "Des boules à facettes"], why: "C'était une fête privée, sur invitation, dans un appartement.", proof: "On ne vend rien, pas même à boire."},
    maxi: {ask: "Pourquoi a-t-on inventé le maxi ?", options: ["Pour de longues versions au son énorme", "Pour économiser du plastique", "Pour les juke-box", "Pour les enfants"], why: "Un seul morceau sur un grand disque : des sillons larges et un son puissant.", proof: "avec des sillons larges et un son énorme"},
    moog: {ask: "Quelle chanson a été faite avec cette machine ?", options: ["I Feel Love", "Y.M.C.A.", "Stayin' Alive", "We Are Family"], why: "Seule la grosse caisse y est jouée par un humain.", proof: "Le morceau s'appelle I Feel Love."},
    freak: {ask: "D'où vient Le Freak, de Chic ?", options: ["D'un soir où on leur a refusé l'entrée", "D'un film", "D'un pari perdu", "D'une publicité"], why: "Le portier du Studio 54 leur a rapporté beaucoup d'argent, sans le vouloir.", proof: "Le portier ne les laisse pas passer."},
    cents: {ask: "Que fallait-il apporter au stade pour payer 98 cents ?", options: ["Un disque disco à détruire", "Une photo de Travolta", "Un gant de baseball", "Une pancarte"], why: "Les organisateurs attendaient 20 000 personnes. Il en est venu plus du double.", proof: "l'entrée coûte 98 cents à ceux qui apportent un disque disco à détruire"},
    qui: {ask: "Qui disait que la house est la vengeance du disco ?", why: "Frankie Knuckles était le DJ du Warehouse, à Chicago.", proof: "la house, c'est la vengeance du disco"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["La première soirée du Loft", "I Feel Love", "Des disques explosent à Chicago", "Get Lucky"], why: "De 1970 à 2013, la grosse caisse n'a pas changé de place.", proof: "Pour Get Lucky, il joue comme en 1978, sur la même guitare blanche."}
  }
};
export default FR;
