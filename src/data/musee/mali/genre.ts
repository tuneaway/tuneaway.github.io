/* MALI & MANDINGUE : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "mali", motif: "grille", archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "griots", from: 1235, to: 1959, listen: [{apple: "1629189247", title: "Kita Kaira", artist: "Toumani Diabaté & Ballaké Sissoko", year: 1999}, {apple: "288291369", title: "Bassekou", artist: "Bassekou Kouyate & Ngoni ba", year: 2007}]},
    {id: "independance", from: 1960, to: 1969, listen: [{apple: "1438155651", title: "Duga", artist: "Orchestre National \"A\" de la République du Mali", year: 1970}]},
    {id: "orchestres", from: 1970, to: 1984, listen: [{apple: "1443164170", title: "Mandjou", artist: "Les Ambassadeurs Internationaux", year: 1978}, {apple: "563004201", title: "Soundiata", artist: "Rail Band", year: 1975}]},
    {id: "monde", from: 1985, to: 1999, listen: [{apple: "1214736736", title: "Diaraby", artist: "Ali Farka Touré & Ry Cooder", year: 1994}, {apple: "1766700016", title: "Diaraby Nene", artist: "Oumou Sangaré", year: 1990}]},
    {id: "desert", from: 2000, to: 2011, listen: [{apple: "1458138458", title: "Cler Achel", artist: "Tinariwen", year: 2007}, {apple: "56371635", title: "Beaux dimanches", artist: "Amadou & Mariam", year: 2004}]},
    {id: "aujourdhui", from: 2012, listen: [{apple: "932915699", title: "Al Hassidi Terei", artist: "Songhoy Blues", year: 2015}, {apple: "1368671267", title: "Nterini", artist: "Fatoumata Diawara", year: 2018}]}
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
