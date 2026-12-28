/* TANGO & ROCK ARGENTIN en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Buenos Aires est une ville de gens venus d'ailleurs et qui n'en reviennent pas d'être là. Ils ont inventé le tango pour danser leur tristesse. Leurs petits-enfants ont pris des guitares électriques, et ça parlait de la même chose.",
  learn: ["Quel instrument d'église allemand a fait le tango", "Où est vraiment né Carlos Gardel", "Pourquoi on posait un œillet sur un piano", "Ce qu'une professeure parisienne a dit à Piazzolla", "Comment une guerre a mis le rock à la radio"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Des hommes seuls, dans un port, ont inventé une danse pour se tenir dans les bras. Cent trente ans plus tard, un garçon qui ne parle pas invite le monde dans sa chambre.",
    steps: [
      {ch: "port", title: "Le port des hommes seuls", pic: "bandoneon", p: "Des immigrés d'Europe et des descendants d'Africains mélangent leurs danses. Le bandonéon, venu d'Allemagne, donne le soupir. Paris l'adopte, donc Buenos Aires aussi. On invite d'un regard, sans un mot."},
      {ch: "gardel", title: "Le sourire du tango", pic: "une", p: "Carlos Gardel met la danse dans la gorge. Ses disques et ses films font le tour du monde. Il meurt en avion en 1935, et l'on dit qu'il chante mieux chaque jour. Un étudiant de Montevideo écrit La Cumparsita et passe sa vie en procès."},
      {ch: "orchestres", title: "L'âge d'or", pic: "pugliese", p: "Troilo, D'Arienzo et Pugliese font tourner des milliers de couples. Quand Pugliese est en prison, un œillet rouge est posé sur le piano. Evita est adorée par les ouvriers. La radio doit passer de la musique du pays."},
      {ch: "piazzolla", title: "Ceci n'est pas du tango", pic: "piazzolla", p: "Nadia Boulanger rend Piazzolla à lui-même. Il invente un tango pour les oreilles, et on l'insulte dans la rue. Mercedes Sosa chante les paysans. Il compose Adiós Nonino en une demi-heure, à la mort de son père."},
      {ch: "rocknacional", title: "Construire un radeau", pic: "spinetta", p: "La Balsa prouve que l'on peut faire du rock en espagnol. Spinetta et Charly García écrivent sous la dictature. La guerre des Malouines ouvre les radios. Les mères de la place de Mai tournent en silence, un lange sur la tête."},
      {ch: "democratie", title: "La fête", pic: "soda", p: "En 1983, on vote enfin. Soda Stereo traverse l'Amérique latine. Los Redondos font déplacer des foules. Le tango revient par Broadway. Fito Páez vend un million de disques."},
      {ch: "aujourdhui", title: "La chambre et le stade", pic: "biza", p: "Gotan Project et Fernández Fierro réveillent le bandonéon. Le trap naît sur des places. Bizarrap et Shakira battent des records. Gustavo Cerati meurt après quatre ans de coma. Ca7riel et Paco Amoroso font rire et danser depuis un minuscule bureau."}
    ],
    end: "Retiens une chose : ici, on danse avec sa tristesse au lieu de l'attendre à la maison."},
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
