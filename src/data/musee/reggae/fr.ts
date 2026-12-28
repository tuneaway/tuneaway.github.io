/* REGGAE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "La Jamaïque compte moins de trois millions d'habitants. Elle a pourtant inventé le ska, le reggae, le dub et une façon de parler sur la musique qui a mené au rap. Tout commence avec des haut-parleurs dans la rue.",
  learn: ["Pourquoi les fêtes de Kingston se passaient dans la rue", "Ce qu'est le contretemps, et pourquoi il fait balancer la tête", "Comment Bob Marley a réuni deux ennemis sur scène", "Comment un réparateur de radios a inventé le remix", "Ce que le reggaeton doit à la Jamaïque"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Une île que l'on traverse en quatre heures de route a inventé le ska, le rocksteady, le reggae, le dub et le dancehall. Et elle a prêté l'idée du rap à New York.",
    steps: [
      {ch: "ska", title: "La rue comme salle de bal", pic: "kingston", p: "Des sound systems grands comme des armoires passent des disques américains. Vers 1959, les musiciens de Kingston appuient entre les temps : voilà le ska. L'indépendance arrive en 1962, et il lui faut une fanfare. En 1964, Millie Small le fait connaître au monde."},
      {ch: "rocksteady", title: "On ralentit", pic: "toots", p: "La basse prend la première place. L'empereur d'Éthiopie visite l'île, et la foi rasta entre dans les chansons. En 1968, Toots Hibbert invente le mot reggae. On raconte qu'il faisait trop chaud pour danser vite. Les chanteurs parlent d'amour, et les bandes rivales se calment un peu."},
      {ch: "roots", title: "Un visage et un écho", pic: "perry", p: "Jimmy Cliff joue dans un film, Bob Marley signe chez Island. King Tubby efface les voix, ajoute de l'écho et crée le dub, l'ancêtre du remix. L'Amérique et l'Europe découvrent un accent. Le patron de la maison de disques leur avance de l'argent, sans rien demander."},
      {ch: "monde", title: "Deux mains au-dessus d'une tête", pic: "tosh", p: "On tire sur Bob Marley, et il chante deux jours plus tard. Il meurt en 1981, à 36 ans. L'Angleterre, la France et la Côte d'Ivoire ont déjà leur propre reggae. À Londres, les punks et les rastas partagent les mêmes haut-parleurs, le samedi soir."},
      {ch: "dancehall", title: "Un petit clavier", pic: "buju", p: "En 1985, une boucle de Casio remplace l'orchestre. Yellowman, Buju Banton et Beenie Man remplissent les salles. Au Panama, le même rythme va donner naissance au reggaeton. Lucky Dube chante contre l'apartheid."},
      {ch: "aujourdhui", title: "Toujours vivant", pic: "chronixx", p: "Damian Marley, Sean Paul et Koffee gagnent des Grammy Awards. Tiken Jah Fakoly et Dub Inc remplissent les salles. En 2018, le reggae entre au patrimoine de l'humanité. À Kingston, les sound systems sont toujours dans la rue."}
    ],
    end: "Retiens une chose : pour porter un message lourd, mets-le sur une musique légère. Les gens le chanteront avant de l'avoir compris."},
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
