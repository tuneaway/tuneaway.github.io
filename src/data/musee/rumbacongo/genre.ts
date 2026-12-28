/* RUMBA CONGOLAISE : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "rumbacongo", motif: "eventail", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "racines", from: 1930, to: 1952, listen: [{apple: "1606885919", title: "El Manisero", artist: "Don Azpiazú", year: 1930}, {apple: "277642798", title: "The Peanut Vendor", artist: "Don Azpiazu", year: 1930}, {apple: "679351560", title: "Marie-Louise", artist: "Wendo Kolosoy", year: 1999, late: true}]},
    {id: "independance", from: 1953, to: 1960, listen: [{apple: "6817551040", title: "Parafifi", artist: "Grand Kallé & l'African Jazz", year: 1954}, {apple: "203733010", title: "On entre OK, on sort KO", artist: "Franco & OK Jazz", year: 1956}, {apple: "1246713956", title: "Indépendance cha cha", artist: "Grand Kallé & l'African Jazz", year: 1960}]},
    {id: "guitares", from: 1961, to: 1969, listen: [{apple: "1779476105", title: "African Jazz Mokili Mobimba", artist: "African Jazz", year: 1961}, {apple: "563085332", title: "Mokolo Nakokufa", artist: "Tabu Ley Rochereau", year: 1966}, {apple: "6817119588", title: "Tu m'as déçu Chouchou", artist: "Docteur Nico", year: 1967}]},
    {id: "zaire", from: 1970, to: 1979, listen: [{apple: "1095445857", title: "Bibile", artist: "Abeti Masikini", year: 1973}, {apple: "201776363", title: "Zaïko Wa Wa", artist: "Zaïko Langa Langa", year: 1976}, {apple: "1243672059", title: "Georgette Eckins", artist: "Sam Mangwana", year: 1979}]},
    {id: "reines", from: 1980, to: 1989, listen: [{apple: "1242459309", title: "Eswi Yo Wapi", artist: "Mbilia Bel", year: 1983}, {apple: "6816521114", title: "Mario", artist: "Franco & TPOK Jazz", year: 1985}, {apple: "1242459676", title: "Nakei Nairobi", artist: "Mbilia Bel", year: 1986}]},
    {id: "ndombolo", from: 1990, to: 2005, listen: [{apple: "1653378555", title: "Yolele", artist: "Papa Wemba", year: 1995}, {apple: "953596645", title: "Loi", artist: "Koffi Olomidé", year: 1997}, {apple: "711701975", title: "Coupé Bibamba", artist: "Awilo Longomba", year: 1998}]},
    {id: "aujourdhui", from: 2006, listen: [{apple: "1048700388", title: "Selfie", artist: "Koffi Olomide", year: 2015}, {apple: "1247531257", title: "Eloko Oyo", artist: "Fally Ipupa", year: 2017}, {apple: "1475872004", title: "Yope", artist: "Innoss'B", year: 2019}]}
  ],
  quiz: [
    {id: "nombril", about: "racines", kind: "choice"},
    {id: "table", about: "independance", kind: "image", pic: "lumumba"},
    {id: "sebene", about: "guitares", kind: "choice"},
    {id: "train", about: "zaire", kind: "pick", pics: ["zaiko", "abeti", "franco74", "mobutu"]},
    {id: "deuil", about: "reines", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
