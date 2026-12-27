/* MALI & MANDINGUE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Au Mali, certains naissent musiciens comme d'autres naissent princes. Leur métier est de se souvenir. Cette histoire commence avec un enfant qui ne marchait pas, en 1235, et elle passe par une gare, un village au bord du fleuve et un désert rempli de guitares.",
  learn: ["Ce qu'est vraiment un griot", "Pourquoi un orchestre jouait dans une gare", "Comment un prince a été chassé pour avoir chanté", "Où le blues américain retrouve sa famille", "Pourquoi des hommes armés ont interdit les sonneries de téléphone"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    or: {ask: "Qu'a fait ce roi en passant au Caire ?", options: ["Il a distribué tellement d'or que son prix s'est effondré", "Il a perdu sa couronne", "Il a acheté les pyramides", "Il a construit une gare"], why: "L'empire du Mali contrôlait de très riches mines d'or.", proof: "Il distribue tellement d'or au Caire que le prix du métal s'effondre."},
    photo: {ask: "Que faisait Malick Sidibé le samedi soir ?", options: ["Il photographiait les soirées dansantes", "Il conduisait le train", "Il gardait la radio", "Il réparait des trompettes"], why: "Quatre soirées par nuit, et les photos au mur le lendemain.", proof: "Il fait jusqu'à quatre soirées dans la même nuit"},
    gare: {ask: "Qui payait les musiciens du Rail Band ?", options: ["Les chemins de fer", "Une banque", "Un roi", "Le public"], why: "Ils jouaient au buffet de la gare de Bamako, et recevaient un salaire.", proof: "Les musiciens reçoivent un salaire, comme les contrôleurs."},
    prince: {ask: "Qui n'avait pas le droit de chanter parce qu'il était prince ?", why: "Salif Keïta descend de Soundiata. Un noble ne chantait pas.", proof: "Dans son monde, un noble ne chante pas"},
    bidon: {ask: "Avec quoi le fondateur de Tinariwen a-t-il fait sa première guitare ?", options: ["Un bidon, un bâton et du fil de frein", "Une selle de chameau", "Une porte", "Une calebasse et de l'or"], why: "Il était enfant, réfugié, et il avait vu une guitare dans un film.", proof: "Il se fabrique une guitare avec un bidon, un bâton et du fil de frein."},
    interdit: {ask: "Qu'est-ce qui est interdit à Gao, pendant l'été 2012 ?", options: ["Toute musique, même les sonneries", "Les bicyclettes", "Le thé", "Les livres de cuisine"], why: "Des artistes ont fui et ont répondu avec des amplis.", proof: "La musique est interdite, même les sonneries de téléphone."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Soundiata fonde l'empire du Mali", "Le Rail Band joue à la gare", "Yéké Yéké se vend à un million", "Songhoy Blues sort Music in Exile"], why: "Huit cents ans dans quatre cartes.", proof: "Leur premier album s'appelle Music in Exile."}
  }
};
export default FR;
