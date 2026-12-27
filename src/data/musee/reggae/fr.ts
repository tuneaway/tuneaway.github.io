/* REGGAE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "La Jamaïque compte moins de trois millions d'habitants. Elle a pourtant inventé le ska, le reggae, le dub et une façon de parler sur la musique qui a mené au rap. Tout commence avec des haut-parleurs dans la rue.",
  learn: ["Pourquoi les fêtes de Kingston se passaient dans la rue", "Ce qu'est le contretemps, et pourquoi il fait balancer la tête", "Comment Bob Marley a réuni deux ennemis sur scène", "Comment un réparateur de radios a inventé le remix", "Ce que le reggaeton doit à la Jamaïque"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    sound: {ask: "Pourquoi écoute-t-on la musique dans la rue, à Kingston, dans les années 1950 ?", options: ["Presque personne n'a de tourne-disque", "Il est interdit de chanter chez soi", "Les salles sont inondées", "La radio n'existe pas"], why: "Le sound system apporte la musique à tout un quartier d'un coup.", proof: "Presque personne n'a de tourne-disque chez soi."},
    mot: {ask: "Qui a chanté la première chanson où l'on entend le mot reggae ?", why: "Do the Reggay, en 1968, a donné son nom à toute une musique.", proof: "C'est la première chanson à employer le mot."},
    dub: {ask: "Quel était le métier de King Tubby, l'inventeur du dub ?", options: ["Il réparait des radios", "Il était boxeur", "Il était policier", "Il vendait des fruits"], why: "Il connaissait si bien les machines qu'il a su leur faire dire autre chose.", proof: "King Tubby répare des postes et des amplis à Kingston."},
    mains: {ask: "Que fait Bob Marley pendant le concert One Love, en 1978 ?", options: ["Il unit les mains de deux rivaux politiques", "Il brûle sa guitare", "Il chante l'hymne anglais", "Il annonce sa retraite"], why: "Manley et Seaga dirigeaient les deux camps qui se combattaient dans la rue.", proof: "leur prend la main au-dessus de sa tête"},
    casio: {ask: "D'où vient la musique de Under Mi Sleng Teng ?", options: ["D'une touche d'un petit clavier Casio", "D'un orchestre de cuivres", "D'une fanfare militaire", "D'un disque de Bob Marley"], why: "Un son d'usine, ralenti, et toute la musique jamaïcaine change de cap.", proof: "L'un d'eux appuie sur la touche rock. Une boucle démarre."},
    koffee: {ask: "Que réussit Koffee en janvier 2020 ?", options: ["Première femme à gagner le Grammy du reggae", "Premier concert sur la Lune", "Record de ventes de Jamaïque", "Médaille olympique de natation"], why: "Elle a 19 ans. C'est aussi la plus jeune gagnante.", proof: "elle devient la première femme à gagner le Grammy du meilleur album de reggae"},
    ordre: {ask: "Remets ces styles dans l'ordre d'arrivée.", options: ["Le ska", "Le rocksteady", "Le reggae", "Le dancehall numérique"], why: "À chaque fois, la Jamaïque change de vitesse.", proof: "l'île continue de donner le rythme"}
  }
};
export default FR;
