/* SALSA : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "salsa", motif: "eventail", archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "cuba", from: 1930, to: 1947, listen: [{apple: "464510722", title: "Bruca Maniguá", artist: "Arsenio Rodríguez", year: 1937}]},
    {id: "palladium", from: 1948, to: 1964, listen: [{apple: "1464267065", title: "Ran Kan Kan", artist: "Tito Puente", year: 1951}, {apple: "1466334309", title: "Tanga", artist: "Machito", year: 1949}]},
    {id: "barrio", from: 1965, to: 1970, listen: [{apple: "1508050955", title: "Che Che Colé", artist: "Willie Colón", year: 1969}, {apple: "1464285259", title: "Bang Bang", artist: "Joe Cuba", year: 1966}]},
    {id: "fania", from: 1971, to: 1977, listen: [{apple: "1701025846", title: "El Cantante", artist: "Héctor Lavoe", year: 1978}, {apple: "881879080", title: "Quimbara", artist: "Celia Cruz & Johnny Pacheco", year: 1974}]},
    {id: "siembra", from: 1978, to: 1986, listen: [{apple: "1464957419", title: "Pedro Navaja", artist: "Willie Colón & Rubén Blades", year: 1978}, {apple: "6562160", title: "Rebelión", artist: "Joe Arroyo", year: 1986}]},
    {id: "romantica", from: 1987, to: 2003, listen: [{apple: "201265571", title: "Valió la Pena", artist: "Marc Anthony", year: 2004}, {apple: "1445663595", title: "La Vida Es un Carnaval", artist: "Celia Cruz", year: 1998}]},
    {id: "aujourdhui", from: 2004, listen: [{apple: "668743167", title: "Vivir Mi Vida", artist: "Marc Anthony", year: 2013}, {apple: "1712815173", title: "Cali Pachanguero", artist: "Grupo Niche", year: 1984}]}
  ],
  quiz: [
    {id: "clave", about: "cuba", kind: "image", pic: "claves"},
    {id: "pieds", about: "palladium", kind: "choice"},
    {id: "coffre", about: "barrio", kind: "choice"},
    {id: "yankee", about: "fania", kind: "choice"},
    {id: "courrier", about: "siembra", kind: "pick", pics: ["blades", "dleon", "arroyo", "niche"]},
    {id: "khaled", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
