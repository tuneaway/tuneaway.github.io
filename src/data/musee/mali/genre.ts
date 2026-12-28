/* MALI & MANDINGUE : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "mali", motif: "grille", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "griots", from: 1235, to: 1959, listen: [{apple: "1629109827", title: "Jarabi", artist: "Toumani Diabaté", year: 1988, late: true}, {apple: "1629189247", title: "Kita Kaira", artist: "Toumani Diabaté & Ballaké Sissoko", year: 1999, late: true}, {apple: "288291369", title: "Bassekou", artist: "Bassekou Kouyate & Ngoni ba", year: 2007, late: true}]},
    {id: "independance", from: 1960, to: 1969, listen: [{apple: "451590777", title: "Mali Twist", artist: "Boubacar Traoré", year: 1963}, {apple: "1377717467", title: "Rendez-vous chez Fatimata", artist: "Las Maravillas de Mali", year: 2018, late: true}, {apple: "1436959640", title: "Africa Mia", artist: "Las Maravillas de Mali", year: 2018, late: true}]},
    {id: "orchestres", from: 1970, to: 1984, listen: [{apple: "563004201", title: "Soundiata", artist: "Rail Band", year: 1975}, {apple: "1528519340", title: "Timbarma", artist: "Ali Farka Touré", year: 1976}, {apple: "1443164170", title: "Mandjou", artist: "Les Ambassadeurs Internationaux", year: 1978}]},
    {id: "monde", from: 1985, to: 1999, listen: [{apple: "1442817357", title: "Sina", artist: "Salif Keita", year: 1987}, {apple: "1766700016", title: "Diaraby Nene", artist: "Oumou Sangaré", year: 1990}, {apple: "1214736736", title: "Diaraby", artist: "Ali Farka Touré & Ry Cooder", year: 1994}]},
    {id: "desert", from: 2000, to: 2011, listen: [{apple: "1511482388", title: "Yamore", artist: "Salif Keita", year: 2002}, {apple: "56371635", title: "Beaux dimanches", artist: "Amadou & Mariam", year: 2004}, {apple: "1458138458", title: "Cler Achel", artist: "Tinariwen", year: 2007}]},
    {id: "aujourdhui", from: 2012, listen: [{apple: "932915699", title: "Al Hassidi Terei", artist: "Songhoy Blues", year: 2015}, {apple: "1195892873", title: "Yere Faga", artist: "Oumou Sangaré", year: 2017}, {apple: "1368671267", title: "Nterini", artist: "Fatoumata Diawara", year: 2018}]}
  ],
  quiz: [
    {id: "or", about: "griots", kind: "image", pic: "musa"},
    {id: "photo", about: "independance", kind: "choice"},
    {id: "gare", about: "orchestres", kind: "choice"},
    {id: "prince", about: "orchestres", kind: "pick", pics: ["salif", "ambassadeurs", "mory", "train"]},
    {id: "bidon", about: "desert", kind: "choice"},
    {id: "interdit", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
