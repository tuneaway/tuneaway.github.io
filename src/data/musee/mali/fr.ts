/* MALI & MANDINGUE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Au Mali, certains naissent musiciens comme d'autres naissent princes. Leur métier est de se souvenir. Cette histoire commence avec un enfant qui ne marchait pas, en 1235, et elle passe par une gare, un village au bord du fleuve et un désert rempli de guitares.",
  learn: ["Ce qu'est vraiment un griot", "Pourquoi un orchestre jouait dans une gare", "Comment un prince a été chassé pour avoir chanté", "Où le blues américain retrouve sa famille", "Pourquoi des hommes armés ont interdit les sonneries de téléphone"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Dans ce pays, on n'a pas écrit l'histoire, on l'a chantée. Alors quand quelqu'un a voulu interdire la musique, tout le monde a compris ce qu'il voulait vraiment effacer.",
    steps: [
      {ch: "griots", title: "Les gardiens des noms", pic: "griot", p: "Vers 1235, Soundiata fonde l'empire du Mali. On le sait grâce aux griots, qui récitent les noms des familles depuis huit siècles, avec une kora ou un ngoni. L'empereur Moussa distribue tant d'or au Caire que son prix s'effondre. Personne ne devient griot : on naît dans une famille de griots."},
      {ch: "independance", title: "Danser la liberté", pic: "malick", p: "En 1960, le Mali est libre. Chaque région a son orchestre. Malick Sidibé photographie les fêtes. Les rythmes partis en esclavage reviennent sur des disques cubains. Dix étudiants partent apprendre la musique à La Havane."},
      {ch: "orchestres", title: "Le buffet de la gare", pic: "salif", p: "Le Rail Band joue pour les voyageurs. Salif Keïta, prince et albinos, chante malgré son rang. Ses rivaux, les Ambassadeurs, partent à Abidjan. Les musiciens reçoivent un salaire, comme les contrôleurs du train. Leurs chansons durent vingt minutes. Il faut bien cela pour un voyage de nuit."},
      {ch: "monde", title: "Le fleuve et le Mississippi", pic: "oumou", p: "Mory Kanté fait danser l'Europe avec un chant de mariage. Ali Farka Touré gagne un Grammy et retourne à ses champs. Oumou Sangaré parle pour les femmes. Toumani Diabaté enregistre un disque entier de kora seule, sans rien ajouter."},
      {ch: "desert", title: "Des guitares dans le sable", pic: "tinariwen", p: "Tinariwen, anciens combattants, choisit la guitare. Un festival se tient dans les dunes. Amadou et Mariam font chanter la France entière. Ali Farka Touré, maire de son village, s'éteint en 2006. Ballaké Sissoko joue la nuit, sur un toit. On y vient à dos de chameau ou en voiture."},
      {ch: "aujourdhui", title: "Le jour sans musique", pic: "fatou", p: "En 2012, des hommes armés interdisent la musique dans le nord. Songhoy Blues la rejoue à Bamako. Fatoumata Diawara réunit quarante voix pour la paix. Au Niger, Mdou Moctar a fabriqué sa première guitare avec des câbles de vélo."}
    ],
    end: "Retiens une chose : tant que quelqu'un connaît ton nom et sait le chanter, tu n'as pas disparu."},
  quiz: {
    or: {ask: "Qu'a fait ce roi en passant au Caire ?", options: ["Il a distribué tellement d'or que son prix s'est effondré", "Il a perdu sa couronne", "Il a acheté les pyramides", "Il a construit une gare"], why: "L'empire du Mali contrôlait de très riches mines d'or.", proof: "Il distribue tellement d'or au Caire que le prix du métal s'effondre."},
    photo: {ask: "Que faisait Malick Sidibé le samedi soir ?", options: ["Il photographiait les soirées dansantes", "Il conduisait le train", "Il gardait la radio", "Il réparait des trompettes"], why: "Quatre soirées par nuit, et les photos au mur le lendemain.", proof: "Il fait jusqu'à quatre soirées dans la même nuit"},
    gare: {ask: "Qui payait les musiciens du Rail Band ?", options: ["Les chemins de fer", "Une banque", "Un roi", "Le public"], why: "Ils jouaient au buffet de la gare de Bamako, et recevaient un salaire.", proof: "Les musiciens reçoivent un salaire, comme les contrôleurs."},
    prince: {ask: "Qui n'avait pas le droit de chanter parce qu'il était prince ?", why: "Salif Keïta descend de Soundiata. Un noble ne chantait pas.", proof: "Dans son monde, un noble ne chante pas"},
    bidon: {ask: "Avec quoi le fondateur de Tinariwen a-t-il fait sa première guitare ?", options: ["Un bidon, un bâton et du fil de frein", "Une selle de chameau", "Une porte", "Une calebasse et de l'or"], why: "Il était enfant, réfugié, et il avait vu une guitare dans un film.", proof: "Il se fabrique une guitare avec un bidon, un bâton et du fil de frein."},
    interdit: {ask: "Qu'est-ce qui est interdit à Gao, pendant l'été 2012 ?", options: ["Toute musique, même les sonneries", "Les bicyclettes", "Le thé", "Les livres de cuisine"], why: "Des artistes ont fui et ont répondu avec des amplis.", proof: "La musique est interdite, même les sonneries de téléphone."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Soundiata fonde l'empire du Mali", "Le Rail Band joue à la gare", "Yéké Yéké se vend à un million", "Songhoy Blues sort Music in Exile"], why: "Huit cents ans dans quatre cartes.", proof: "Leur premier album s'appelle Music in Exile."}
  }
};
export default FR;
