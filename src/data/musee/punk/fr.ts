/* PUNK en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Le punk a duré deux ans, disent les anciens. C'est faux : il recommence chaque fois que quelqu'un qui ne sait pas jouer monte quand même sur une scène. Suis-le depuis une usine de Detroit jusqu'à une bibliothèque de Los Angeles.",
  learn: ["Quel club devait passer de la country", "Combien a coûté le premier album des Ramones", "Pourquoi des épingles à nourrice", "Ce que Fugazi refusait de vendre plus de cinq dollars", "Comment trois femmes masquées ont fini en prison"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    country: {ask: "Quelle musique le CBGB devait-il passer ?", options: ["De la country", "De l'opéra", "Du disco", "De la techno"], why: "Les initiales du club commencent par country et bluegrass.", proof: "Hilly Kristal voulait un club de country, de bluegrass et de blues."},
    blouson: {ask: "Combien a coûté leur premier album ?", options: ["6 400 dollars", "64 000 dollars", "640 000 dollars", "64 dollars"], why: "Il a été enregistré en une semaine.", proof: "coûte 6 400 dollars"},
    reine: {ask: "Où les Sex Pistols ont-ils joué en juin 1977 ?", options: ["Sur un bateau", "Dans un palais", "Dans un train", "Sur un toit"], why: "C'était pour le jubilé de la reine.", proof: "la jouent sur un bateau, devant le Parlement"},
    clown: {ask: "Quel groupe avait un chanteur candidat à la mairie ?", why: "C'était Jello Biafra, avec un programme de farces et d'idées sérieuses.", proof: "se présente à la mairie de San Francisco en 1979"},
    cinq: {ask: "Combien coûtait l'entrée d'un concert de Fugazi ?", options: ["Cinq dollars", "Cinquante dollars", "Rien", "Cent dollars"], why: "Le groupe tenait à ce que tout le monde puisse venir.", proof: "fait payer l'entrée cinq dollars"},
    livre: {ask: "Où les Linda Lindas se sont-elles fait connaître ?", options: ["Dans une bibliothèque", "Dans un stade", "Dans une église", "À la télévision"], why: "Leur vidéo a été vue des millions de fois.", proof: "jouent dans une bibliothèque publique"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Premier album des Stooges", "God Save the Queen", "Dookie", "Pussy Riot dans la cathédrale"], why: "1969, 1977, 1994, 2012.", proof: "Trois d'entre elles sont arrêtées et jugées."}
  }
};
export default FR;
