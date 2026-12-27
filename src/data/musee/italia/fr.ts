/* ITALIE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "L'Italie ne chante pas pour faire joli. Elle chante pour inaugurer un funiculaire, pour enterrer un poète, pour effrayer les spectateurs d'un film d'horreur et pour faire danser les robots. Avec les mains, toujours.",
  learn: ["Quelle chanson a été écrite pour un funiculaire", "Pourquoi Modugno a ouvert les bras", "Qui siffle vraiment dans les westerns", "Quelle chanson à succès ne veut rien dire du tout", "Comment un Italien a inventé la musique des clubs"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    funiculaire: {ask: "Pourquoi Funiculì funiculà a-t-elle été écrite ?", options: ["Pour vanter un funiculaire", "Pour un mariage royal", "Pour une équipe de football", "Pour vendre des glaces"], why: "Les Napolitains avaient peur de monter sur le Vésuve.", proof: "Un journaliste et un compositeur écrivent une chanson pour les convaincre"},
    bras: {ask: "Qui a ouvert les bras et changé la chanson italienne ?", why: "Domenico Modugno, en chantant qu'il volait.", proof: "Au refrain, il ouvre les bras, comme s'il allait s'envoler."},
    siffle: {ask: "Qui siffle dans les westerns de Morricone ?", options: ["Alessandro Alessandroni", "Clint Eastwood", "Sergio Leone", "Adriano Celentano"], why: "Il joue aussi la guitare sur les mêmes disques.", proof: "Le sifflement est d'Alessandro Alessandroni"},
    sens: {ask: "Que raconte Prisencolinensinainciusol ?", options: ["Rien : l'anglais est inventé", "Une histoire de cow-boys", "Un voyage à New York", "Une recette de cuisine"], why: "Celentano voulait montrer que tout ce qui sonne américain plaît.", proof: "un morceau dans un anglais entièrement inventé"},
    futur: {ask: "Avec quoi Moroder fabrique-t-il I Feel Love ?", options: ["Une seule machine et une voix", "Un orchestre de cent musiciens", "Des casseroles", "Un orgue d'église"], why: "Et un battement réglé au millimètre.", proof: "Il enlève l'orchestre et met une seule machine"},
    lune: {ask: "Que veut dire Måneskin en danois ?", options: ["Clair de lune", "Peau de loup", "Silence", "Quatre amis"], why: "La bassiste est à moitié danoise.", proof: "Le nom veut dire clair de lune en danois."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Caruso enregistre à Milan", "Modugno chante Volare", "Goblin compose pour Argento", "Måneskin gagne l'Eurovision"], why: "Une voix, deux bras, une boîte à musique et du cuir.", proof: "En mai, l'Eurovision. Trente et un ans que l'Italie attendait."}
  }
};
export default FR;
