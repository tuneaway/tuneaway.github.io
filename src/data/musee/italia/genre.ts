/* ITALIE : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "italia", motif: "eventail", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "naples", from: 1880, to: 1939, listen: [{apple: "298971132", title: "Core 'ngrato", artist: "Enrico Caruso", year: 1911}, {apple: "298971109", title: "'O sole mio", artist: "Enrico Caruso", year: 1916}, {apple: "1442440823", title: "Santa Lucia", artist: "Enrico Caruso", year: 1916}]},
    {id: "sanremo", from: 1940, to: 1959, listen: [{apple: "6781011430", title: "Grazie dei fiori", artist: "Nilla Pizzi", year: 1951}, {apple: "581147734", title: "Tu Vuò Fà l'Americano", artist: "Renato Carosone", year: 1956}, {apple: "597997219", title: "Nel Blu Dipinto di Blu (Volare)", artist: "Domenico Modugno", year: 1958}]},
    {id: "cinema", from: 1960, to: 1969, listen: [{apple: "533710111", title: "Il Buono, il Brutto, il Cattivo", artist: "Ennio Morricone", year: 1966}, {apple: "1423193119", title: "Se Telefonando", artist: "Mina", year: 1966}, {apple: "1781320968", title: "Azzurro", artist: "Adriano Celentano", year: 1968}]},
    {id: "cantautori", from: 1970, to: 1979, listen: [{apple: "254227280", title: "Il Pescatore", artist: "Fabrizio De André", year: 1970}, {apple: "983680061", title: "Profondo Rosso", artist: "Goblin", year: 1975}, {apple: "269015398", title: "Rimmel", artist: "Francesco De Gregori", year: 1975}]},
    {id: "disco", from: 1980, to: 1991, listen: [{apple: "453193304", title: "Dolce Vita", artist: "Ryan Paris", year: 1983}, {apple: "1259176472", title: "Vamos a la Playa", artist: "Righeira", year: 1983}, {apple: "690357445", title: "Ride on Time", artist: "Black Box", year: 1989}]},
    {id: "aujourdhui", from: 1992, listen: [{apple: "269954976", title: "Figli di Annibale", artist: "Almamegretta", year: 1992}, {apple: "1453013867", title: "Soldi", artist: "Mahmood", year: 2019}, {apple: "1560996535", title: "Zitti e Buoni", artist: "Måneskin", year: 2021}]}
  ],
  quiz: [
    {id: "funiculaire", about: "naples", kind: "choice"},
    {id: "bras", about: "sanremo", kind: "pick", pics: ["modugno", "pizzi", "carosone", "buscaglione"]},
    {id: "siffle", about: "cinema", kind: "choice"},
    {id: "sens", about: "cantautori", kind: "choice"},
    {id: "futur", about: "disco", kind: "choice"},
    {id: "lune", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
