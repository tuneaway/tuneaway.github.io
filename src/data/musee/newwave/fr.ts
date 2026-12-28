/* NEW WAVE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Le punk disait que tout le monde pouvait jouer de la guitare. La new wave ajoute : et pourquoi une guitare ? En cinq ans, des timides, des étudiants en art et des coiffeurs inventent le son et l'image des années 1980.",
  learn: ["Pourquoi un patron de disques a changé de mot", "Comment Gary Numan a découvert le synthétiseur", "Qui a été refusé à l'entrée du Blitz", "Quel clip a lancé MTV", "Pourquoi des ballons ont fait le tour du monde"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    mot: {ask: "Pourquoi a-t-on choisi le mot new wave ?", options: ["Punk faisait peur aux radios", "C'était le nom d'un bar", "C'est un modèle de clavier", "À cause de la mer"], why: "L'idée vient d'un patron de disques new-yorkais.", proof: "les radios américaines ont peur du mot punk"},
    vert: {ask: "De quelle ville vient ce groupe ?", options: ["Düsseldorf", "Tokyo", "Sheffield", "Vienne"], why: "Autobahn date de 1974.", proof: "Quatre Allemands de Düsseldorf avaient ouvert la voie."},
    vestiaire: {ask: "Où travaillait le futur Boy George, au Blitz ?", options: ["Au vestiaire", "À la porte", "Aux platines", "En cuisine"], why: "Son vrai nom est George O'Dowd.", proof: "Au vestiaire travaille un garçon appelé George O'Dowd."},
    pret: {ask: "Qui a acheté son matériel avec un prêt ?", why: "La banque a bien fait de dire oui.", proof: "achètent leur matériel avec un prêt de la banque"},
    ballons: {ask: "De quoi parle 99 Luftballons ?", options: ["D'une guerre par erreur", "D'un anniversaire", "D'un voyage en avion", "D'un match"], why: "Des radars prennent des ballons pour une attaque.", proof: "des ballons pris pour une attaque, et le monde détruit par erreur"},
    ordre: {ask: "Remets ces chansons dans l'ordre.", options: ["Are Friends Electric", "Don't You Want Me", "Take On Me", "Blinding Lights"], why: "1979, 1981, 1985, 2019.", proof: "En 2019, Blinding Lights semble sorti d'une voiture de 1984."}
  }
};
export default FR;
