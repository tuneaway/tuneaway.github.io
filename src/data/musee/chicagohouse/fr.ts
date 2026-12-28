/* CHICAGO HOUSE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "House, ça veut dire maison. C'est la musique de gens que l'on ne laissait pas entrer ailleurs, et qui en ont construit une. Le toit a tenu : aujourd'hui, la moitié des tubes de l'été y habitent.",
  learn: ["Quelle nuit on a fait exploser des disques dans un stade", "D'où vient le mot house", "Comment un postier a mis du piano dans la house", "Quel appareil raté a inventé l'acid", "Pourquoi une rue de Chicago s'appelle Frankie Knuckles"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    mot: {ask: "D'où vient probablement le mot house ?", options: ["Du nom d'un club, le Warehouse", "D'un producteur, M. House", "D'une marque de platines", "D'un quartier de Londres"], why: "Les clients demandaient la musique du Warehouse.", proof: "Les disquaires reçoivent des clients qui demandent la musique du Warehouse."},
    stade: {ask: "Que s'est-il passé dans ce stade en 1979 ?", options: ["On y a fait exploser des disques", "On y a fêté la house", "Un avion s'est posé", "Un concert de disco géant"], why: "Il fallait apporter un disque de disco pour entrer.", proof: "Il en remplit une caisse et la fait exploser."},
    poste: {ask: "Quel métier faisait Marshall Jefferson ?", options: ["Postier", "Pilote", "Coiffeur", "Pompier"], why: "Il triait des lettres la nuit.", proof: "Employé de nuit à la poste"},
    fois: {ask: "Combien de fois Ron Hardy a-t-il passé la bande avant que la salle danse ?", options: ["Quatre", "Une", "Deux", "Dix"], why: "Les trois premières fois, la piste s'est vidée.", proof: "À la quatrième fois, des danseurs marchent sur les mains."},
    cafe: {ask: "Avec quel bruit Cajmere a-t-il fait un tube ?", options: ["Une cafetière", "Un aspirateur", "Un train", "Une machine à écrire"], why: "Le morceau s'appelle Percolator.", proof: "il fait un tube avec un bruit de cafetière"},
    rue: {ask: "Où se trouvait le Warehouse ?", why: "Le bout de rue porte le nom de Frankie Knuckles.", proof: "la ville donne le nom de Frankie Knuckles au bout de rue où se trouvait le Warehouse"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Ouverture du Warehouse", "On and On", "Jack Your Body numéro 1", "Renaissance de Beyoncé"], why: "1977, 1984, 1987, 2022.", proof: "En 2023, Renaissance reçoit le Grammy"}
  }
};
export default FR;
