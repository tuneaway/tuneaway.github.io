/* AFROBEATS en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Attention à la dernière lettre. L'afrobeat, sans s, est l'invention d'un homme en colère. L'afrobeats, avec un s, est l'invention de toute une génération qui voulait danser. L'un est un peu le grand-père de l'autre.",
  learn: ["Ce que change un simple s", "Quel clip a ouvert une chaîne de télévision", "Comment une danse d'Accra a gagné Londres", "Pourquoi Burna Boy s'est fâché contre une affiche", "Quelle chanson africaine a passé le milliard d'écoutes"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    lettre: {ask: "Comment s'appelle la musique qu'il a inventée ?", options: ["L'afrobeat, sans s", "L'afrobeats, avec un s", "La juju", "L'azonto"], why: "Le s est arrivé quarante ans plus tard.", proof: "Sans lui, disait Fela, il n'y aurait pas d'afrobeat."},
    clip: {ask: "Quel clip ouvre la chaîne africaine de MTV ?", options: ["African Queen", "Zombie", "Fall", "Essence"], why: "C'est une chanson d'amour de 2Baba.", proof: "c'est le premier clip diffusé"},
    gestes: {ask: "Que fait-on quand on danse l'azonto ?", options: ["On mime la vie de tous les jours", "On saute à la corde", "On tourne sur la tête", "On reste immobile"], why: "Repasser, téléphoner, conduire : tout devient danse.", proof: "On y mime des gestes de tous les jours."},
    yoruba: {ask: "Qui rappe surtout en yoruba ?", why: "Il a aussi lancé beaucoup de jeunes artistes.", proof: "Olamide rappe en yoruba, la langue de la rue"},
    affiche: {ask: "Pourquoi Burna Boy s'est-il fâché en 2019 ?", options: ["Son nom était trop petit", "Il pleuvait", "On avait oublié sa chanson", "L'affiche était trop chère"], why: "Il a répondu qu'il était un géant africain.", proof: "écrit son nom en tout petit sur l'affiche"},
    ordre: {ask: "Remets ces chansons dans l'ordre.", options: ["Zombie", "African Queen", "Oliver Twist", "Calm Down"], why: "1976, 2004, 2012, 2022.", proof: "Rema, de Benin City, publie Calm Down en 2022."}
  }
};
export default FR;
