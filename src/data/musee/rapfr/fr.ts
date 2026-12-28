/* RAP FRANÇAIS en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "On a dit que ce serait une mode, puis un problème, puis une menace. C'est aujourd'hui la chanson française. Voici comment des gamins de Saint-Denis, de Marseille et de Vitry ont changé la langue de tout le monde.",
  learn: ["Quelle émission du dimanche a tout déclenché", "Pourquoi une loi sur la chanson a aidé le rap", "Quel album marseillais tout le monde connaît", "Pourquoi PNL ne parle jamais aux journalistes", "Qui a allumé la flamme à Marseille en 2024"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    dimanche: {ask: "Sur quelle chaîne passait son émission ?", options: ["TF1", "Canal+", "M6", "Arte"], why: "C'était en 1984, chaque dimanche.", proof: "TF1 lui confie en 1984 une émission entière sur le hip-hop."},
    quota: {ask: "Combien de chansons en français la loi demande-t-elle aux radios ?", options: ["Au moins 40 %", "Au moins 90 %", "Au moins 10 %", "Toutes"], why: "Cette loi a beaucoup aidé le rap, sans le vouloir.", proof: "au moins 40 % de chansons en français"},
    million: {ask: "Quel album d'IAM dépasse le million en 1997 ?", options: ["L'École du micro d'argent", "Authentik", "Opéra Puccino", "Temps mort"], why: "On l'étudie même au collège.", proof: "L'École du micro d'argent, d'IAM, sort en mars 1997."},
    bled: {ask: "Que raconte Tonton du bled ?", options: ["Des vacances en famille", "Un match de football", "Un mariage", "Une nuit à Paris"], why: "La voiture est pleine et la route est longue.", proof: "les vacances au bled, en voiture"},
    caen: {ask: "Lequel vient de Caen ?", why: "Il a commencé en Normandie, avec des vidéos.", proof: "Aurélien Cotentin, fils d'une institutrice et d'un directeur de collège, a commencé avec des vidéos."},
    flamme: {ask: "Qui allume le chaudron olympique à Marseille ?", options: ["Jul", "Booba", "Orelsan", "Gims"], why: "C'était le 8 mai 2024, sur le Vieux-Port.", proof: "La foule fait avec ses doigts le signe de Jul."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["L'émission H.I.P. H.O.P.", "L'École du micro d'argent", "La Boulette", "Bande organisée"], why: "1984, 1997, 2006, 2020.", proof: "En août 2020, il réunit sept voix de la ville sur Bande organisée."}
  }
};
export default FR;
