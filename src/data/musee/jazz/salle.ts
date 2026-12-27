/* SALLE JAZZ · de Congo Square (1817) au bebop (1945).
   Faits relus le 27/12/2026 sur Wikipédia en anglais : Congo Square, Buddy Bolden, Livery Stable Blues, Original Dixieland Jass Band,
   Fate Marable, Louis Armstrong, King Oliver, Savoy Ballroom, Chick Webb, Minton's Playhouse, Bebop, Ko-Ko, 1942–1944 musicians' strike. */
import type {Room} from "../types";
import {PICS} from "./images";

export const JAZZ: Room = {
  id: "jazz", motif: "eventail", eras: ["origines", "swing", "bebop"],
  works: [
    {id: "congo", era: "origines", when: {y: 1817}, pic: PICS.congo},
    {id: "bolden", era: "origines", when: {y: 1905, circa: true}, pic: PICS.bolden},
    {id: "disque", era: "origines", when: {y: 1917}, pic: PICS.disque, listen: {apple: "1524047330", title: "Livery Stable Blues", artist: "Original Dixieland Jazz Band", year: 1917}},
    {id: "bateau", era: "swing", when: {y: 1918}, pic: PICS.bateau, spots: [{id: "dodds", x: 12, y: 71}, {id: "armstrong", x: 34.5, y: 57}, {id: "marable", x: 54, y: 60}],
      listen: {apple: "1444100903", title: "Dippermouth Blues", artist: "King Oliver's Creole Jazz Band", year: 1923}},
    {id: "savoy", era: "swing", when: {y: 1937}, pic: PICS.savoy, listen: {apple: "464007650", title: "Stompin' at the Savoy", artist: "Chick Webb", year: 1934}},
    {id: "minton", era: "bebop", when: {y: 1941}, pic: PICS.minton, spots: [{id: "monk", x: 22, y: 52}, {id: "mcghee", x: 36.5, y: 58}, {id: "eldridge", x: 57, y: 60}, {id: "hill", x: 73, y: 50}]},
    {id: "parker", era: "bebop", when: {y: 1945}, pic: PICS.parker, listen: {apple: "1491387110", title: "Ko-Ko", artist: "Charlie Parker", year: 1945}}
  ],
  quiz: [
    {id: "ville", about: "congo", kind: "choice"},
    {id: "imaginee", about: "congo", kind: "pick", works: ["congo", "bateau", "savoy", "minton"]},
    {id: "ordre", about: "parker", kind: "order", works: ["congo", "disque", "savoy", "parker"]},
    {id: "ecole", about: "bateau", kind: "image"},
    {id: "greve", about: "parker", kind: "choice"},
    {id: "bolden", about: "bolden", kind: "choice"},
    {id: "trompeur", about: "disque", kind: "choice"},
    {id: "piste", about: "savoy", kind: "image"},
    {id: "amende", about: "minton", kind: "choice"}
  ],
  text: {fr: () => import("./fr"), en: () => import("./en"), es: () => import("./es"), de: () => import("./de"), it: () => import("./it"), ja: () => import("./ja")}
};
