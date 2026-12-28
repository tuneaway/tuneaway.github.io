/* RAP FRANÇAIS en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "On a dit que ce serait une mode, puis un problème, puis une menace. C'est aujourd'hui la chanson française. Voici comment des gamins de Saint-Denis, de Marseille et de Vitry ont changé la langue de tout le monde.",
  learn: ["Quelle émission du dimanche a tout déclenché", "Pourquoi une loi sur la chanson a aidé le rap", "Quel album marseillais tout le monde connaît", "Pourquoi PNL ne parle jamais aux journalistes", "Qui a allumé la flamme à Marseille en 2024"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "On a dit que c'était une mode, puis un danger, puis plus de la chanson. Quarante ans après, c'est la musique que la France écoute le plus.",
    steps: [
      {ch: "sidney", title: "Le dimanche, on tourne sur la tête", pic: "sidney", p: "En 1984, Sidney présente le hip-hop à la télévision, le dimanche. Quand l'émission s'arrête, tout continue dehors : Dee Nasty réunit les premiers rappeurs sur un terrain vague. On danse sur des cartons, on peint sur des murs."},
      {ch: "solaar", title: "Trois écoles", pic: "solaar", p: "En 1991 arrivent MC Solaar le poète, NTM l'incendie et IAM le Marseillais. Trois ans plus tard, une loi oblige les radios à passer plus de chansons en français. Le rap en profite. Un disque réunit toute la bande. On apprend leurs textes par cœur dans les cours de récréation."},
      {ch: "agedor", title: "L'âge d'or", pic: "akh", p: "IAM vend plus d'un million d'exemplaires de L'École du micro d'argent. NTM est condamné pour des mots contre la police. Doc Gynéco et Oxmo Puccino changent le ton. À Marseille, la Fonky Family lève le poing. Dans les banlieues, chaque ville a maintenant son groupe."},
      {ch: "princes", title: "Les princes de la ville", pic: "booba", p: "Le 113 raconte les vacances au bled et gagne deux Victoires. Booba et Ali créent leur propre label. Les disques se copient, les ventes s'effondrent. Skyrock ne passe presque plus que du rap."},
      {ch: "feu", title: "Ce qu'ils avaient dit", pic: "keny", p: "En 2005, deux adolescents meurent à Clichy-sous-Bois, et les banlieues brûlent. On accuse les rappeurs. L'année suivante, Diam's vend plus d'albums que tout le monde. Le slam et le théâtre ouvrent d'autres portes."},
      {ch: "ecoles", title: "Tout le monde rappe", pic: "orelsan", p: "Avec Internet, plus besoin de permission. Orelsan raconte la province, Kaaris apporte la trap, PNL chante sa tristesse sans donner une seule interview. Le rap devient la musique la plus écoutée du pays."},
      {ch: "aujourdhui", title: "La chanson française", pic: "aya", p: "Jul devient le plus gros vendeur du genre. Aya Nakamura chante aux Jeux de Paris. SCH, Damso et Laylow écrivent des disques comme des films."}
    ],
    end: "Retiens une chose : pour savoir comment va un pays, écoute ce que ses jeunes écrivent quand personne ne leur demande rien."},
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
