/* AUSTRALIE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Tout est loin. La ville d'à côté, l'Angleterre, l'Amérique. Alors les groupes australiens roulent des nuits entières, jouent dans des pubs où l'on ne les écoute que s'ils sont plus bruyants que le public, et arrivent en Europe déjà invincibles.",
  learn: ["Pourquoi Angus Young porte un uniforme d'écolier", "Quelle loi sur la bière a créé un style de rock", "Quel groupe chante en langue aborigène sur un tube de danse", "Combien de disques découpés contient un album de 2000", "Quel groupe a sorti cinq albums en une année"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    foyer: {ask: "Où se rencontrent les Easybeats ?", options: ["Dans un foyer pour migrants", "Sur un ring", "À l'université", "Dans un avion"], why: "Cinq fils d'Européens dans des baraques, près de Sydney.", proof: "dans un foyer pour migrants de la banlieue de Sydney"},
    uniforme: {ask: "Qui a eu l'idée de ce costume ?", options: ["La sœur d'Angus", "Son directeur d'école", "Bon Scott", "Molly Meldrum"], why: "Margaret Young a trouvé le costume et le nom du groupe.", proof: "C'est elle aussi qui propose l'uniforme"},
    desert: {ask: "Qu'est-ce qui a changé Midnight Oil en 1986 ?", options: ["Une tournée dans les villages aborigènes", "Un procès", "Un disque d'ABBA", "Un séjour à Berlin"], why: "Beds Are Burning en est sortie.", proof: "part avec le Warumpi Band jouer dans les villages aborigènes"},
    mot: {ask: "Quel mot fait lever les bras sur la chanson de Yothu Yindi ?", options: ["Treaty, un traité", "Friday, vendredi", "Sorry, pardon", "Rain, la pluie"], why: "Une promesse de 1988, jamais tenue.", proof: "lèvent les bras sur un seul mot, en anglais : treaty"},
    langue: {ask: "Qui chantait dans les langues yolngu, une guitare tenue à l'envers ?", why: "Gurrumul, aveugle et gaucher.", proof: "il tient sa guitare de droitier à l'envers"},
    cinq: {ask: "Qu'a fait King Gizzard en 2017 ?", options: ["Cinq albums", "Cinq concerts en tout", "Un opéra", "Une pause"], why: "Et l'un d'eux appartient à tout le monde.", proof: "sort cinq albums en 2017"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Friday on My Mind fait le tour du monde", "Back in Black sort en noir", "Treaty entre au hit-parade", "Baker Boy rappe en deux langues"], why: "Du foyer de tôle à la terre d'Arnhem.", proof: "rappe en yolngu matha et en anglais, avec un didgeridoo"}
  }
};
export default FR;
