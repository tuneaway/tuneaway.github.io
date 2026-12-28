/* AUSTRALIE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Tout est loin. La ville d'à côté, l'Angleterre, l'Amérique. Alors les groupes australiens roulent des nuits entières, jouent dans des pubs où l'on ne les écoute que s'ils sont plus bruyants que le public, et arrivent en Europe déjà invincibles.",
  learn: ["Pourquoi Angus Young porte un uniforme d'écolier", "Quelle loi sur la bière a créé un style de rock", "Quel groupe chante en langue aborigène sur un tube de danse", "Combien de disques découpés contient un album de 2000", "Quel groupe a sorti cinq albums en une année"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Un pays peuplé depuis plus de soixante mille ans a longtemps cru que sa musique était née sur un bateau d'immigrés. Il a mis du temps à écouter ceux qui étaient déjà là.",
    steps: [
      {ch: "wild", title: "Les enfants du bateau", pic: "easybeats", p: "Johnny O'Keefe hurle dans un stade de boxe. Dans un camp de migrants naissent The Easybeats. En 1967, les premiers habitants sont enfin comptés. Trois petits frères nommés Gibb repartent vers Londres. On les applaudit déjà entre deux courses de voitures."},
      {ch: "pub", title: "Plus fort que le bar", pic: "acdc", p: "Pour couvrir le bruit du comptoir, on joue simple et dur. AC/DC enfile un uniforme d'écolier. The Saints sortent un disque de punk avant les Anglais. Bon Scott meurt, et le groupe répond par une pochette toute noire. Countdown réunit les familles le dimanche. Pour gagner sa place, il faut couvrir le bruit des verres."},
      {ch: "melbourne", title: "Partir pour mieux voir", pic: "cave", p: "Nick Cave part prêcher à Berlin, INXS remplit Wembley. Midnight Oil fait le chemin inverse, vers le désert, avec le Warumpi Band, et chante qu'il faut rendre la terre. Crowded House console la fin des soirées. Dead Can Dance chante dans une langue inventée."},
      {ch: "voix", title: "Un traité, oui", pic: "yothu", p: "Yothu Yindi réclame un traité sur une piste de danse. Archie Roach raconte les enfants volés. Trois lycéens, Silverchair, enregistrent pendant les vacances. Natalie Imbruglia quitte son feuilleton. Kylie se laisse tuer par Nick Cave, en chanson."},
      {ch: "garage", title: "Pardon", pic: "gurrumul", p: "Aux Jeux de Sydney, un mot est cousu sur des vêtements : sorry. Gurrumul fait pleurer des salles en yolngu. En 2008, le Parlement demande enfin pardon. The Avalanches cousent des milliers de petits bouts de disques. Les guitares de garage reviennent."},
      {ch: "aujourdhui", title: "Seuls et ensemble", pic: "tame", p: "Kevin Parker fait tout dans sa chambre. King Gizzard sort cinq albums en une seule année. Baker Boy rappe dans deux langues. Le traité, lui, n'est toujours pas signé. Gotye enregistre un tube mondial chez ses parents. Courtney Barnett chante son samedi au jardin."}
    ],
    end: "Retiens une chose : quand tu arrives quelque part, demande qui chantait là avant toi."},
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
