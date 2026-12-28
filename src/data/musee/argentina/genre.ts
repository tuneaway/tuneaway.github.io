/* TANGO & ROCK ARGENTIN : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "argentina", motif: "ondes", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "port", from: 1880, to: 1916, listen: [{apple: "890134058", title: "Don Juan", artist: "Vicente Greco", year: 1910}, {apple: "6792003129", title: "Sos Mi Tirador Plateado", artist: "Carlos Gardel", year: 1912}, {apple: "892864714", title: "El Choclo", artist: "Juan D'Arienzo", year: 1937, late: true}]},
    {id: "gardel", from: 1917, to: 1935, listen: [{apple: "120451587", title: "Mi Noche Triste", artist: "Carlos Gardel", year: 1917}, {apple: "1887951675", title: "Mano a Mano", artist: "Carlos Gardel", year: 1923}, {apple: "534575978", title: "Por una Cabeza", artist: "Carlos Gardel", year: 1935}]},
    {id: "orchestres", from: 1936, to: 1954, listen: [{apple: "387279868", title: "La Cumparsita", artist: "Juan D'Arienzo", year: 1937}, {apple: "687704218", title: "La Yumba", artist: "Osvaldo Pugliese", year: 1946}, {apple: "359566605", title: "Sur", artist: "Aníbal Troilo", year: 1948}]},
    {id: "piazzolla", from: 1955, to: 1966, listen: [{apple: "1329256132", title: "Adiós Nonino", artist: "Astor Piazzolla", year: 1960}, {apple: "376141871", title: "Buenos Aires Hora Cero", artist: "Astor Piazzolla", year: 1963}, {apple: "1504737664", title: "Zamba para No Morir", artist: "Mercedes Sosa", year: 1965}]},
    {id: "rocknacional", from: 1967, to: 1982, listen: [{apple: "966058167", title: "La Balsa", artist: "Los Gatos", year: 1967}, {apple: "410017756", title: "Muchacha (Ojos de Papel)", artist: "Almendra", year: 1969}, {apple: "1443295832", title: "Sólo le pido a Dios", artist: "Mercedes Sosa", year: 1982}]},
    {id: "democratie", from: 1983, to: 2000, listen: [{apple: "262638322", title: "De Música Ligera", artist: "Soda Stereo", year: 1990}, {apple: "201571436", title: "El Amor Después del Amor", artist: "Fito Páez", year: 1992}, {apple: "466873882", title: "Matador", artist: "Los Fabulosos Cadillacs", year: 1993}]},
    {id: "aujourdhui", from: 2001, listen: [{apple: "278035379", title: "Santa Maria (Del Buen Ayre)", artist: "Gotan Project", year: 2001}, {apple: "1526873954", title: "Pa' Bailar", artist: "Bajofondo", year: 2007}, {apple: "1736637743", title: "DUMBAI", artist: "CA7RIEL & Paco Amoroso", year: 2024}]}
  ],
  quiz: [
    {id: "eglise", about: "port", kind: "image", pic: "bandoneon"},
    {id: "toulouse", about: "gardel", kind: "choice"},
    {id: "oeillet", about: "orchestres", kind: "choice"},
    {id: "mains", about: "piazzolla", kind: "choice"},
    {id: "interdit", about: "rocknacional", kind: "choice"},
    {id: "chambre", about: "aujourdhui", kind: "pick", pics: ["biza", "molina", "gotan", "fierro"]},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
