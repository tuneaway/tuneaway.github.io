/* CUMBIA en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Tu as sûrement déjà dansé sur une cumbia sans savoir que c'en était une. Tchiki-tchi, tchiki-tchi. De la Colombie au Mexique, du Pérou à l'Argentine, chaque pays jure que la sienne est la vraie. Elles viennent toutes de la même plage.",
  learn: ["Pourquoi on danse la cumbia en traînant un pied", "Quelle flûte se joue avec de la cire et une plume", "Comment une usine de disques a envahi un continent", "Ce que le pétrole vient faire dans la guitare amazonienne", "Comment une platine en surchauffe a créé un genre"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    plume: {ask: "Que trouve-t-on au bout de cette flûte ?", options: ["De la cire et une plume", "Un micro", "Une pièce d'argent", "Un sifflet de police"], why: "De la cire d'abeille, du charbon et une plume d'oie pour souffler.", proof: "plantée d'une plume d'oie dans laquelle on souffle"},
    contretemps: {ask: "Quel tambour frappe toujours sur le contretemps ?", options: ["Le llamador", "L'alegre", "La maraca", "La grosse caisse"], why: "Son nom veut dire : celui qui appelle.", proof: "Le llamador, plus petit, frappe toujours sur le contretemps."},
    roman: {ask: "Qui comparait son grand roman à une chanson d'accordéon ?", options: ["Gabriel García Márquez", "Lucho Bermúdez", "Antonio Fuentes", "Aníbal Velásquez"], why: "Cent ans de solitude, une chanson de plusieurs centaines de pages.", proof: "son roman Cent ans de solitude n'est qu'une chanson de ce genre"},
    route: {ask: "Quelle ville n'a aucune route pour y aller ?", why: "Iquitos, au Pérou. C'est là que la guitare a appris à imiter les oiseaux.", proof: "La plus grande ville du monde sans route pour y aller"},
    panne: {ask: "Comment naît la cumbia rebajada ?", options: ["Une platine surchauffe et ralentit", "Un chanteur s'endort", "Une loi limite la vitesse", "Un orchestre est fatigué"], why: "Les danseurs de Monterrey ont adoré la panne.", proof: "la platine d'un sonidero, Gabriel Dueñez, surchauffe"},
    pizza: {ask: "Avec quel argent Pablo Lescano achète-t-il son clavier ?", options: ["Celui de l'assurance, après un accident", "Un prix de concours", "Un héritage", "La vente de sa moto"], why: "Une moto, une chute, et un genre musical.", proof: "Avec l'argent de l'assurance, il s'est acheté un clavier qui se porte comme une guitare."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Lucho Bermúdez joue à Bogotá", "La Sonora Dinamita est créée", "Selena chante Bidi Bidi Bom Bom", "Bomba Estéreo sort Fuego"], why: "Du smoking au club, sans perdre le pas.", proof: "En 2008, Fuego met la flûte et le tambour dans un club."}
  }
};
export default FR;
