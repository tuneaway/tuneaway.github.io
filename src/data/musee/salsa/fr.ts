/* SALSA en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Le mot veut dire sauce. On y met du son cubain, des trombones de New York, de la nostalgie de Porto Rico et beaucoup de piment. La salsa est née loin des plages, dans des immeubles froids, chez des gens qui avaient deux pays et se sentaient étrangers dans les deux.",
  learn: ["Quel petit bout de bois commande tout l'orchestre", "Pourquoi tout s'est joué à New York et non à La Havane", "Comment un label est né dans un coffre de voiture", "Qui a fait entrer la rue et la politique dans la danse", "Où l'on danse la salsa le plus vite du monde"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    clave: {ask: "Que font ces deux bâtons dans l'orchestre ?", options: ["Ils donnent la clé du rythme", "Ils servent à frapper les congas", "Ils tiennent les partitions", "Ils appellent les danseurs"], why: "Trois coups, puis deux : tous les musiciens se règlent dessus.", proof: "Leur rythme vient d'Afrique"},
    pieds: {ask: "Qu'est-ce qui comptait au Palladium ?", options: ["Bien danser", "Être célèbre", "Être riche", "Parler espagnol"], why: "Toutes les origines s'y mélangeaient, ce qui était rare à New York.", proof: "ici, on ne regarde que vos pieds"},
    coffre: {ask: "Où étaient les premiers disques de Fania ?", options: ["Dans le coffre d'une voiture", "Dans une église", "Dans un avion", "Dans une cave de La Havane"], why: "Johnny Pacheco livrait les magasins lui-même.", proof: "avec les disques dans le coffre de sa voiture"},
    yankee: {ask: "Pourquoi le concert du Yankee Stadium s'est-il arrêté ?", options: ["Le public a envahi la pelouse", "Il pleuvait", "Le courant a sauté", "Lavoe était en retard"], why: "C'était pendant un duel de congas.", proof: "le public saute les barrières et envahit la pelouse"},
    courrier: {ask: "Qui a commencé en triant le courrier de Fania ?", why: "Rubén Blades avait aussi un diplôme de droit.", proof: "il trie d'abord le courrier de Fania"},
    khaled: {ask: "D'où vient l'air de Vivir Mi Vida ?", options: ["D'une chanson de Khaled", "D'un chant de Noël", "D'un disque de Tito Puente", "D'une publicité"], why: "Le raï d'Oran est devenu une salsa.", proof: "c'est C'est la vie, du chanteur de raï Khaled"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Celia Cruz quitte Cuba", "Le concert du Yankee Stadium", "Siembra", "La pièce de 25 cents"], why: "La reine de la salsa ouvre et ferme cette histoire, de 1960 à 2024.", proof: "En 2024, les États-Unis gravent son visage et son cri sur une pièce de 25 cents."}
  }
};
export default FR;
