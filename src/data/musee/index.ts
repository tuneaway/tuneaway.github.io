/* les genres du musée, dans l'ordre du hall. Ajouter un genre = son dossier + une carte ici (tests/musee.test.ts vérifie les nombres). */
import type {Card} from "./types";
import {tk} from "../../i18n/i18n";
import {COVER as jazz} from "./jazz/couverture";
import {COVER as frenchtouch} from "./frenchtouch/couverture";
import {COVER as hiphop} from "./hiphop/couverture";
export const CARDS: Card[] = [
  {id: "jazz", bac: "usjazz", name: tk("Jazz"), promise: tk("Comment des musiciens privés de droits ont inventé la musique de la liberté."), from: 1817, chapters: 7, archives: 45, minutes: 14, cover: jazz, load: () => import("./jazz/genre").then(m => m.GENRE)},
  {id: "hiphop", name: tk("Hip-hop"), promise: tk("Comment une fête d'immeuble, dans le Bronx, a changé la musique du monde entier."), from: 1973, chapters: 7, archives: 45, minutes: 14, cover: hiphop, load: () => import("./hiphop/genre").then(m => m.GENRE)},
  {id: "frenchtouch", name: tk("French Touch"), promise: tk("Comment des chambres d'ados parisiens ont fait danser la planète avec du vieux disco."), from: 1976, chapters: 7, archives: 45, minutes: 12, cover: frenchtouch, load: () => import("./frenchtouch/genre").then(m => m.GENRE)}
];
