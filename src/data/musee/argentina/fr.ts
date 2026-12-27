/* TANGO & ROCK ARGENTIN en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Buenos Aires est une ville de gens venus d'ailleurs et qui n'en reviennent pas d'être là. Ils ont inventé le tango pour danser leur tristesse. Leurs petits-enfants ont pris des guitares électriques, et ça parlait de la même chose.",
  learn: ["Quel instrument d'église allemand a fait le tango", "Où est vraiment né Carlos Gardel", "Pourquoi on posait un œillet sur un piano", "Ce qu'une professeure parisienne a dit à Piazzolla", "Comment une guerre a mis le rock à la radio"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    eglise: {ask: "À quoi servait cet instrument, au départ ?", options: ["À jouer des cantiques sans orgue", "À appeler les marins", "À endormir les enfants", "À accompagner le cirque"], why: "Fabriqué en Allemagne, arrivé au port par hasard.", proof: "pour jouer des cantiques là où l'on n'avait pas d'orgue"},
    toulouse: {ask: "Que dit l'acte de naissance de Carlos Gardel ?", options: ["Qu'il est né à Toulouse", "Qu'il est né à Naples", "Qu'il est né à New York", "Qu'il est né en mer"], why: "L'Uruguay n'est pas d'accord. La discussion peut durer toute la nuit.", proof: "Son acte de naissance dit Toulouse, en 1890"},
    oeillet: {ask: "Que signifiait un œillet rouge sur le piano ?", options: ["Pugliese était en prison", "C'était un anniversaire", "Le piano était à vendre", "La dernière danse"], why: "L'orchestre jouait quand même, sans lui.", proof: "l'on pose un œillet rouge sur le piano fermé"},
    mains: {ask: "Que dit Nadia Boulanger à Piazzolla en entendant son tango ?", options: ["De ne jamais le quitter", "D'arrêter la musique", "De jouer plus vite", "D'apprendre la flûte"], why: "Il voulait cacher ses tangos. Elle y a reconnu sa voix.", proof: "voilà Piazzolla, ne le quittez jamais"},
    interdit: {ask: "Pourquoi le rock argentin passe-t-il partout à la radio en 1982 ?", options: ["On interdit les chansons en anglais", "Il est gratuit", "C'est la Coupe du monde", "Les disques étrangers ont brûlé"], why: "Une guerre perdue, et une porte ouverte par erreur.", proof: "On interdit la chanson en anglais à la radio."},
    chambre: {ask: "Qui publie des séances numérotées, enregistrées dans sa chambre au départ ?", why: "Bizarrap, qui parle peu et compte beaucoup.", proof: "Il invite un artiste, numérote la séance et publie."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Gardel chante un tango triste", "Piazzolla joue pour Nadia Boulanger", "Los Gatos enregistrent La Balsa", "La séance de Shakira bat des records"], why: "Un siècle de gens qui voulaient partir et qui sont restés.", proof: "La 53, avec Shakira, bat des records en janvier 2023."}
  }
};
export default FR;
