/* ZOUK en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "En créole, un zouk, c'est d'abord une fête : une salle, des amis, la nuit. Un groupe en a fait une musique, puis un drapeau. Derrière ses synthétiseurs, il y a un tambour que les maîtres avaient interdit.",
  learn: ["Ce que l'on dansait à Paris en 1930", "Pourquoi le tambour ka a une statue", "Ce que veut dire le nom de Kassav'", "Quelle chanson de fête parle de ménage", "Comment le zouk s'est installé en Angola"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Pendant des siècles, on a dit aux Antillais que leur langue n'était pas une langue et que leurs tambours faisaient du bruit. Un jour, ils ont mis les deux dans un studio.",
    steps: [
      {ch: "biguine", title: "La clarinette et le volcan", pic: "partition", p: "En 1902, un volcan détruit Saint-Pierre, la ville des bals. La biguine survit et gagne Paris. Alexandre Stellio y fait danser la rue Blomet, un cousin du jazz sous le bras. Joséphine Baker et des poètes viennent regarder. Au bal, un clarinettiste vaut bien un ministre."},
      {ch: "tambours", title: "Le tambour appelle", pic: "tibwa", p: "Le gwoka et le bèlè, longtemps méprisés, redeviennent une fierté. Dans les bals, on danse pourtant sur le compas d'Haïti et la cadence de la Dominique. Dans la rue, à Pointe-à-Pitre, Vélo joue chaque jour et meurt pauvre. Des milliers de gens l'accompagnent."},
      {ch: "kassav", title: "Une galette de manioc", pic: "carnaval", p: "En 1979, Jacob Desvarieux et les frères Décimus mélangent carnaval, funk et machines, tout en créole. En 1984, une chanson donne son nom à cette musique : le zouk. Avant cela, cinq ans de disques et de patience."},
      {ch: "zenith", title: "Remplir la salle", pic: "beroard", p: "Kassav' remplit le Zénith de Paris sans l'aide des radios. Jocelyne Béroard reçoit un disque d'or. L'Afrique chante en créole. Zouk Machine cache une colère dans un tube. Malavoi, avec ses violons, garde la mémoire de la biguine."},
      {ch: "voyage", title: "Plus lent, plus loin", pic: "kizomba", p: "Le zouk love baisse la lumière. Au Cap-Vert, en Angola et au Brésil, on l'adopte et on le transforme. En 2009, Kassav' joue au Stade de France. Cesária Évora chante pieds nus, et tout le monde se tait."},
      {ch: "aujourdhui", title: "L'héritage", pic: "aya", p: "Jacob Desvarieux meurt en 2021, et le groupe continue. Aya Nakamura, Theodora et Joé Dwèt Filé portent ces rythmes en tête des écoutes. À Ouidah, au Bénin, Kassav' chante face à l'océan qui avait emporté les ancêtres. On danse toujours serré, les yeux fermés, dans les salles des fêtes."}
    ],
    end: "Retiens une chose : une musique que l'on t'interdit d'aimer à l'école peut très bien, un jour, remplir le plus grand stade du pays."},
  quiz: {
    volcan: {ask: "Que s'est-il passé à Saint-Pierre en 1902 ?", options: ["Un volcan a détruit la ville", "Un cyclone a coulé le port", "Une révolte a éclaté", "Le premier disque a été gravé"], why: "La montagne Pelée a tué près de 28 000 personnes.", proof: "Le 8 mai 1902, la montagne Pelée explose."},
    ka: {ask: "Dans le gwoka, qui suit qui ?", options: ["Le tambour suit le danseur", "Le danseur suit le tambour", "Tous suivent un chef", "Personne ne suit personne"], why: "Le danseur invente, et le tambour répond.", proof: "Le danseur invente, et c'est le tambour qui le suit."},
    nom: {ask: "Que veut dire Kassav' ?", options: ["Une galette de manioc", "Un poisson", "Un vent d'est", "Un pas de danse"], why: "On retire le poison de la racine avant de la manger.", proof: "C'est une galette de manioc."},
    maldon: {ask: "De quoi parle Maldòn ?", options: ["D'une femme qui en a assez du ménage", "D'un voyage en bateau", "D'un carnaval", "D'un volcan"], why: "Beaucoup l'ont dansée sans le savoir.", proof: "une femme en a assez de nettoyer et de balayer pour un homme qui ne fait rien"},
    angola: {ask: "Comment s'appelle la danse née en Angola ?", options: ["La kizomba", "La lambada", "La biguine", "Le compas"], why: "Le mot veut dire fête en kimbundu.", proof: "Il en sort la kizomba, un mot qui veut dire fête en kimbundu."},
    jo: {ask: "Qui a chanté à l'ouverture des Jeux de Paris ?", why: "C'était le 26 juillet 2024, sur un pont de la Seine.", proof: "Le 26 juillet 2024, elle chante à l'ouverture des Jeux olympiques de Paris."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Stellio arrive à Paris", "Naissance de Kassav'", "Kassav' au Stade de France", "Kassav' à Ouidah"], why: "1929, 1979, 2009, 2025.", proof: "En janvier 2025, il joue au Bénin, à Ouidah"}
  }
};
export default FR;
