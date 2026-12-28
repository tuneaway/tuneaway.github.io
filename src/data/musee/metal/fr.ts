/* METAL en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "On l'a accusé de rendre fou, sourd et sataniste. Ses fans sont pourtant connus pour ramasser celui qui tombe dans la foule. Pour comprendre le metal, il faut commencer par une presse à tôle, un vendredi, dans une ville grise.",
  learn: ["Quel accident a inventé le son du metal", "D'où vient l'uniforme de cuir et de clous", "Qui a popularisé le signe des cornes", "Pourquoi une chanson dure une seconde", "Comment Ozzy a dit adieu à sa ville"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    doigt: {ask: "Pourquoi Tony Iommi a-t-il détendu ses cordes ?", options: ["Elles lui faisaient mal après son accident", "Pour imiter un tigre", "Sa guitare était cassée", "On le lui avait commandé"], why: "Il avait perdu le bout de deux doigts à l'usine.", proof: "Comme les cordes lui font mal, il les détend."},
    cornes: {ask: "De qui Dio tenait-il le signe des cornes ?", options: ["De sa grand-mère", "D'un prêtre", "D'un film", "D'un fan"], why: "C'était une protection contre le mauvais œil.", proof: "un signe appris de sa grand-mère italienne"},
    eddie: {ask: "Comment s'appelle la mascotte de ce groupe ?", options: ["Eddie", "Bruno", "Lucifer", "Derek"], why: "Il change de costume à chaque album.", proof: "Sur chaque pochette, un mort-vivant, Eddie"},
    car: {ask: "Où Dave Mustaine a-t-il imaginé Megadeth ?", options: ["Dans un car, après son renvoi", "En prison", "Au Sénat", "Dans une église"], why: "Il avait quatre jours de route pour ruminer.", proof: "Pendant le trajet, il imagine Megadeth."},
    seconde: {ask: "Combien de temps dure You Suffer ?", options: ["Un peu plus d'une seconde", "Une minute", "Dix minutes", "Une heure"], why: "C'est un record du monde.", proof: "dure un peu plus d'une seconde"},
    feu: {ask: "Quel groupe a un chanteur diplômé pour manier le feu ?", why: "Till Lindemann est aussi artificier.", proof: "a passé le diplôme d'artificier"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Premier album de Black Sabbath", "Master of Puppets", "L'album noir de Metallica", "Gojira aux Jeux olympiques"], why: "1970, 1986, 1991, 2024.", proof: "Ce sont les Français de Gojira"}
  }
};
export default FR;
