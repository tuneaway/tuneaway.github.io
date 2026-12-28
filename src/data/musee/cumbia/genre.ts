/* CUMBIA : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "cumbia", motif: "eventail", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "cote", from: 1888, to: 1939, listen: [{apple: "1653541294", title: "El Pescador", artist: "Totó la Momposina", year: 1993, late: true}, {apple: "1653542206", title: "La Candela Viva", artist: "Totó la Momposina", year: 1993, late: true}, {apple: "1281052632", title: "Fuego de Cumbia", artist: "Los Gaiteros de San Jacinto", year: 2006, late: true}]},
    {id: "bigband", from: 1940, to: 1959, listen: [{apple: "1413619753", title: "Prende la Vela", artist: "Lucho Bermúdez", year: 1950}, {apple: "1760193572", title: "Ay Cosita Linda", artist: "Pacho Galán", year: 1955}, {apple: "366408830", title: "Guaracha en España", artist: "Aníbal Velásquez", year: 1959}]},
    {id: "medellin", from: 1960, to: 1974, listen: [{apple: "46915795", title: "La Burrita", artist: "Los Corraleros de Majagual", year: 1962}, {apple: "26879331", title: "Festival en Guararé", artist: "Los Corraleros de Majagual", year: 1964}, {apple: "277078772", title: "La Pava Congona", artist: "Andrés Landero", year: 1970}]},
    {id: "voyage", from: 1975, to: 1989, listen: [{apple: "962277907", title: "Sonido Amazónico", artist: "Los Mirlos", year: 1975}, {apple: "6771072114", title: "La Colegiala", artist: "Rodolfo Aicardi", year: 1980}, {apple: "6562160", title: "Rebelión", artist: "Joe Arroyo", year: 1986}]},
    {id: "villera", from: 1990, to: 2005, listen: [{apple: "1440827910", title: "Bidi Bidi Bom Bom", artist: "Selena", year: 1994}, {apple: "324307402", title: "Se Te Ve la Tanga", artist: "Damas Gratis", year: 2000}, {apple: "1116228786", title: "Cumbia Sobre el Río", artist: "Celso Piña", year: 2001}]},
    {id: "aujourdhui", from: 2006, listen: [{apple: "380672571", title: "Fuego", artist: "Bomba Estéreo", year: 2008}, {apple: "1381535217", title: "Nunca Es Suficiente", artist: "Los Ángeles Azules", year: 2018}, {apple: "1672673942", title: "Cumbia Pa' Tu Madre", artist: "Son Rompe Pera", year: 2020}]}
  ],
  quiz: [
    {id: "plume", about: "cote", kind: "image", pic: "gaita"},
    {id: "contretemps", about: "cote", kind: "choice"},
    {id: "roman", about: "bigband", kind: "choice"},
    {id: "route", about: "voyage", kind: "pick", pics: ["iquitos", "tepito", "rigo", "arroyo"]},
    {id: "panne", about: "voyage", kind: "choice"},
    {id: "pizza", about: "villera", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
