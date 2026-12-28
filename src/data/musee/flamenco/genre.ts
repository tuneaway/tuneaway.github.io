/* FLAMENCO : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "flamenco", motif: "eventail", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "origines", from: 1842, to: 1909, listen: [{apple: "1339168358", title: "Malagueña", artist: "Don Antonio Chacón", year: 1909}, {apple: "198622769", title: "Siguiriyas", artist: "Manuel Torre", year: 1909}, {apple: "296035625", title: "Cartageneras", artist: "Antonio Chacón", year: 1909}]},
    {id: "grenade", from: 1910, to: 1935, listen: [{apple: "311019853", title: "Tangos", artist: "La Niña de los Peines", year: 1910}, {apple: "634435253", title: "Campanilleros", artist: "Manuel Torre", year: 1929}, {apple: "828148312", title: "Anda Jaleo", artist: "La Argentinita", year: 1931}]},
    {id: "exil", from: 1936, to: 1959, listen: [{apple: "790557892", title: "La Salvaora", artist: "Manolo Caracol", year: 1950}, {apple: "425358964", title: "Jaleo por bulerías", artist: "Carmen Amaya", year: 1957}, {apple: "581133431", title: "Bronce Gitano", artist: "Sabicas", year: 1959}]},
    {id: "camaron", from: 1960, to: 1979, listen: [{apple: "1451208220", title: "Entre Dos Aguas", artist: "Paco de Lucía", year: 1973}, {apple: "1049532476", title: "Te Estoy Amando Locamente", artist: "Las Grecas", year: 1974}, {apple: "1442703859", title: "La Leyenda del Tiempo", artist: "Camarón de la Isla", year: 1979}]},
    {id: "nuevo", from: 1980, to: 1999, listen: [{apple: "1769222141", title: "Soy Gitano", artist: "Camarón de la Isla", year: 1989}, {apple: "1445878618", title: "Zyryab", artist: "Paco de Lucía", year: 1990}, {apple: "1442948498", title: "Pequeño Vals Vienés", artist: "Enrique Morente", year: 1996}]},
    {id: "aujourdhui", from: 2000, listen: [{apple: "1552699934", title: "Lágrimas Negras", artist: "Diego El Cigala", year: 2003}, {apple: "780452343", title: "Volver", artist: "Estrella Morente", year: 2006}, {apple: "1386337708", title: "Malamente", artist: "Rosalía", year: 2018}]}
  ],
  quiz: [
    {id: "cafe", about: "origines", kind: "image", pic: "cafe"},
    {id: "pluie", about: "grenade", kind: "choice"},
    {id: "ouragan", about: "exil", kind: "pick", pics: ["carmen", "lola", "mairena", "caracol"]},
    {id: "rendu", about: "camaron", kind: "choice"},
    {id: "caisse", about: "nuevo", kind: "choice"},
    {id: "voiture", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
