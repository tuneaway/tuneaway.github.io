/* ZOUK en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "En créole, un zouk, c'est d'abord une fête : une salle, des amis, la nuit. Un groupe en a fait une musique, puis un drapeau. Derrière ses synthétiseurs, il y a un tambour que les maîtres avaient interdit.",
  learn: ["Ce que l'on dansait à Paris en 1930", "Pourquoi le tambour ka a une statue", "Ce que veut dire le nom de Kassav'", "Quelle chanson de fête parle de ménage", "Comment le zouk s'est installé en Angola"],
  chapters: RECIT, archives: CARTELS,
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
