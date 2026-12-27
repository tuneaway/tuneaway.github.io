/* AFROBEAT en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Un morceau d'afrobeat peut durer une demi-heure. La basse tourne, les cuivres attendent, et au bout de dix minutes un homme se met à insulter le gouvernement. Voici son histoire, et celle du pays qui a dansé avec lui.",
  learn: ["Pourquoi les bals d'Afrique de l'Ouest jouaient des valses", "Où Fela a découvert qu'il était africain", "Ce qui s'est passé le 18 février 1977", "Pourquoi il fallait quatre batteurs pour en remplacer un", "La différence entre afrobeat et afrobeats"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    fenetre: {ask: "D'où vient le mot highlife ?", options: ["De ceux qui regardaient les clubs chics de la rue", "D'une marque de radio", "D'une montagne du Ghana", "D'un film américain"], why: "Ils n'avaient pas les moyens d'entrer. La musique, elle, a fini par sortir.", proof: "Ils appellent ça la high life, la grande vie."},
    medecine: {ask: "Que devait étudier Fela à Londres ?", options: ["La médecine", "Le droit", "La peinture", "L'aviation"], why: "Deux de ses frères sont devenus médecins. Lui a choisi la trompette.", proof: "Un jeune Nigérian débarque pour étudier la médecine."},
    sandra: {ask: "Où cet homme a-t-il découvert l'histoire de l'Afrique ?", options: ["À Los Angeles", "À Lagos", "À Londres", "Au Caire"], why: "C'est Sandra Smith, une ancienne des Black Panthers, qui lui a prêté les livres.", proof: "Fela découvre en Amérique qu'il ne connaît rien de l'histoire de l'Afrique."},
    zombie: {ask: "À qui Fela compare-t-il les soldats, dans une chanson ?", options: ["À des zombies", "À des moutons", "À des robots", "À des perroquets"], why: "Ils n'obéissent qu'aux ordres. La réponse de l'armée a été terrible.", proof: "Il y compare les soldats à des morts-vivants"},
    quatre: {ask: "Sur quelle image vois-tu le batteur qu'il a fallu remplacer par quatre autres ?", why: "Tony Allen, l'inventeur du rythme de l'afrobeat, avec Damon Albarn et Flea.", proof: "on raconte qu'il a fallu quatre batteurs pour faire le même travail"},
    pluriel: {ask: "Les afrobeats, au pluriel, c'est quoi ?", options: ["La pop d'aujourd'hui du Nigeria et du Ghana", "L'orchestre de Fela", "Une danse de Cuba", "Un instrument"], why: "Un petit s, et on passe de l'orchestre à l'ordinateur.", proof: "Les afrobeats, au pluriel, c'est la pop du Nigeria et du Ghana d'aujourd'hui"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["L'indépendance du Ghana", "Fela crée la république de Kalakuta", "Fela! ouvre à Broadway", "Essence entre dans le classement américain"], why: "D'une fenêtre d'Accra aux stades du monde.", proof: "fait entrer pour la première fois une chanson nigériane dans le grand classement américain"}
  }
};
export default FR;
