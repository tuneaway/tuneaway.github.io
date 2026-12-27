/* FRENCH TOUCH en français : contexte, questions, prononciation. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "La French Touch n'est pas tombée du ciel avec deux robots. C'est une longue histoire de disques oubliés, de machines d'occasion et de copains qui se passent le relais entre Paris, Chicago et Manchester.",
  learn: ["Pourquoi tout part du disco, puis de sa disparition", "Ce que Chicago et Detroit ont apporté", "Comment les raves et quelques clubs ont formé une génération", "La recette du fameux son filtré", "Ce qui relie Daft Punk, Justice et les Jeux de Paris"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    stade: {ask: "Chicago, juillet 1979 : la foule envahit un terrain de baseball. Que vient-on de faire exploser ?", options: ["Des disques de disco", "Des boîtes à rythmes", "Des enceintes", "Des affiches de concert"], why: "Cinquante mille personnes sont venues, et la soirée a fini en émeute. Le disco passe de mode en quelques mois.", proof: "apporter leurs disques de disco dans un stade de baseball de Chicago, pour les faire exploser"},
    maison: {ask: "D'où vient le mot « house » ?", options: ["D'un club, le Warehouse", "De la chambre de Daft Punk", "D'une marque de synthétiseurs", "D'une chanson de Cerrone"], why: "Les clients demandaient la musique du Warehouse, le club de Frankie Knuckles. On a raccourci.", proof: "Les clients demandent aux disquaires la musique du Warehouse."},
    rex: {ask: "Où Laurent Garnier découvre-t-il la house ?", options: ["À Manchester", "À Berlin", "À New York", "À Marseille"], why: "Il y vit après avoir été serveur à Londres. L'Haçienda change sa vie, et bientôt les nuits de Paris.", proof: "En 1987, il découvre la house dans un club devenu légendaire, l'Haçienda"},
    filtre: {ask: "Sur la piste, que fait le DJ quand il ouvre le filtre ?", options: ["Le son étouffé redevient clair", "Le morceau s'arrête", "La voix devient robotique", "Le tempo double"], why: "Comme quand quelqu'un ouvre la porte de la fête d'à côté : toute la musique revient d'un coup.", proof: "Puis quelqu'un ouvre la porte, et la musique t'éclate au visage."},
    nom: {ask: "D'où vient le nom Daft Punk ?", options: ["D'une mauvaise critique de leur premier groupe", "D'un personnage de film", "Du nom de leur chien", "D'un club de Londres"], why: "Le groupe s'appelait Darlin'. Ils ont gardé l'insulte et en ont fait un drapeau.", proof: "Les deux amis gardent l'insulte et en font leur nom : Daft Punk."},
    croix: {ask: "Qui a perdu un concours de remix avant de signer chez Ed Banger ?", why: "Le morceau de Justice, rebaptisé We Are Your Friends, a gagné bien mieux que le concours.", proof: "Pour un concours de remix, ils refont une chanson du groupe anglais Simian. Ils perdent."},
    ordre: {ask: "Remets cette histoire dans l'ordre.", options: ["Le disco de Cerrone", "La house de Chicago", "Homework de Daft Punk", "La croix de Justice", "Les Jeux de Paris"], why: "Presque cinquante ans, et une seule idée qui voyage : une machine, une boucle, et tout le monde danse.", proof: "Le 11 août 2024, Paris ferme ses Jeux olympiques."}
  },
  say: {"DJ": "dijé", "Ed Banger": "Ed Bannegueur", "So Me": "So Mi", "Love in C Minor": "Love ine Ci Maïnor", "thrash": "trache"}
};
export default FR;
