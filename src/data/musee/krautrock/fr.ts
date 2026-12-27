/* KRAUTROCK & MOTORIK en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Imagine que tu as 20 ans et que tu ne peux rien garder de tes parents : ni leurs chansons, ni leurs histoires, ni leur fierté. En Allemagne, en 1968, c'est la situation. Alors on repart de zéro, avec une batterie qui ne s'arrête plus.",
  learn: ["Pourquoi une génération a refusé les chansons de ses parents", "Comment un chanteur a été embauché dans la rue, le jour même", "Ce que veut dire motorik", "Comment une autoroute est entrée au hit-parade", "Pourquoi Bowie est venu vivre à Berlin"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    briques: {ask: "Pourquoi ces étudiants portent-ils des briques ?", options: ["Ils déblaient leur ville détruite", "Ils construisent un club", "C'est un sport", "Ils montent un décor"], why: "C'est l'heure zéro, celle où tout est à refaire, la musique aussi.", proof: "Avant d'aller en cours, il faut déblayer."},
    embauche: {ask: "Comment Can a-t-il trouvé Damo Suzuki ?", options: ["Il chantait devant un café", "Par une petite annonce", "À la télévision", "À l'école"], why: "Embauché l'après-midi, sur scène le soir. La salle s'est vidée.", proof: "Un Japonais aux cheveux jusqu'à la taille prie le soleil et hurle devant la terrasse d'un café."},
    monotone: {ask: "À qui un inconnu a-t-il conseillé de jouer monotone ?", why: "Jaki Liebezeit, le batteur de Can, a suivi le conseil toute sa vie.", proof: "Un inconnu lui avait dit un soir : tu dois jouer monotone."},
    fahren: {ask: "De quoi parle Autobahn, de Kraftwerk ?", options: ["De rouler sur l'autoroute", "D'un train de nuit", "D'un voyage sur la Lune", "D'une usine de chocolat"], why: "La portière claque au début, et la route dure vingt-deux minutes.", proof: "Autobahn chante la joie de rouler sur l'autoroute."},
    echecs: {ask: "Pourquoi Manuel Göttsching enregistre-t-il E2-E4 ?", options: ["Pour l'écouter dans l'avion", "Pour un film", "Pour un tournoi d'échecs", "Pour un mariage"], why: "Une heure, une seule prise. Les DJ ne s'en sont jamais remis.", proof: "pour avoir quelque chose à écouter dans l'avion"},
    cartes: {ask: "Que faisait Brian Eno quand tout le monde était bloqué ?", options: ["Il tirait une carte avec un conseil", "Il éteignait la lumière", "Il appelait Kraftwerk", "Il jouait aux échecs"], why: "Des conseils bizarres, tirés au hasard. Bowie a joué le jeu.", proof: "il fait tirer une carte au hasard, avec un conseil bizarre écrit dessus"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Le Zodiak ouvre à Berlin", "Neu! sort son premier album", "Autobahn entre dans les classements", "Kraftwerk joue dans les musées"], why: "De l'arrière-salle au musée, toujours tout droit.", proof: "Kraftwerk joue dans les musées, à New York et à Londres"}
  }
};
export default FR;
