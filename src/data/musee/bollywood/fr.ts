/* BOLLYWOOD en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "En Inde, pendant des décennies, une chanson à succès était presque toujours une chanson de film. À l'écran, une star ouvre la bouche. La voix que tu entends est celle de quelqu'un d'autre, debout dans un studio, que personne ne reconnaît dans la rue.",
  learn: ["Pourquoi les acteurs indiens ne chantent pas eux-mêmes", "Quelle voix a été jugée trop fine, puis a régné soixante-dix ans", "Comment une bouteille est devenue un instrument célèbre", "Pourquoi des Russes connaissent Jimmy Jimmy par cœur", "Qui a dansé sur le toit d'un train en marche"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    nuit: {ask: "Pourquoi a-t-on tourné ce film surtout la nuit ?", options: ["À cause du bruit des trains", "À cause de la chaleur", "Pour cacher les acteurs", "C'était un film de fantômes"], why: "Un seul micro, une voie ferrée à côté. Il fallait attendre le silence.", proof: "alors on tourne la nuit, entre deux trains"},
    fine: {ask: "Que reproche-t-on à Lata Mangeshkar à ses débuts ?", options: ["Sa voix est trop fine", "Elle danse mal", "Elle est trop vieille", "Elle chante trop fort"], why: "Le producteur a dû le regretter pendant soixante-dix ans.", proof: "Trop fine, dit-il."},
    ceylan: {ask: "Où écoutait-on les chansons de film quand la radio indienne les a interdites ?", options: ["Sur la radio de Ceylan", "Au théâtre", "À la BBC", "Nulle part"], why: "L'île voisine a gagné des millions d'auditeurs.", proof: "Les auditeurs tournent simplement le bouton vers Ceylan"},
    cabaret: {ask: "Qui était la danseuse de tous les cabarets de cinéma ?", why: "Helen, arrivée enfant de Birmanie en fuyant la guerre.", proof: "Elle devient la danseuse de tous les cabarets de cinéma"},
    bouteille: {ask: "Avec quoi R. D. Burman fait-il le rythme de Mehbooba ?", options: ["Des bouteilles", "Des chaussures", "Un moteur", "Des cloches de vache"], why: "On souffle dedans, et on boit un peu pour changer la note.", proof: "Pancham chante lui-même, d'une voix de fauve, sur les fameuses bouteilles"},
    urss: {ask: "Dans quel pays lointain Disco Dancer fait-il un triomphe ?", options: ["En Union soviétique", "Au Brésil", "En Islande", "Au Canada"], why: "Jimmy Jimmy y est toujours chantée dans les mariages.", proof: "Le film fait un triomphe jusqu'en URSS"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Alam Ara fait parler l'écran", "Yahoo ! dans la neige", "Sholay reste cinq ans à l'affiche", "Naatu Naatu gagne l'Oscar"], why: "Près d'un siècle de chansons cachées dans des films.", proof: "En 2023, une chanson en télougou, Naatu Naatu, gagne à son tour l'Oscar"}
  }
};
export default FR;
