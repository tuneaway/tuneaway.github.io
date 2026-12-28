/* J-POP : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "jpop", motif: "eventail", archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "kayo", from: 1945, to: 1969, listen: [{apple: "622714188", title: "Ue o Muite Aruko", artist: "Kyu Sakamoto", year: 1961}, {apple: "280271444", title: "Kawa no Nagare no Yo ni", artist: "Hibari Misora", year: 1989}]},
    {id: "idoles", from: 1970, to: 1987, listen: [{apple: "1291843647", title: "Rydeen", artist: "Yellow Magic Orchestra", year: 1979}, {apple: "1526178289", title: "Akai Sweet Pea", artist: "Seiko Matsuda", year: 1982}]},
    {id: "naissance", from: 1988, to: 1995, listen: [{apple: "290884855", title: "Kurenai", artist: "X Japan", year: 1989}, {apple: "76095814", title: "Makenaide", artist: "Zard", year: 1993}]},
    {id: "million", from: 1996, to: 2004, listen: [{apple: "1445055008", title: "First Love", artist: "Hikaru Utada", year: 1999}, {apple: "209705489", title: "Love Machine", artist: "Morning Musume", year: 1999}]},
    {id: "akiba", from: 2005, to: 2012, listen: [{apple: "1444899739", title: "Polyrhythm", artist: "Perfume", year: 2007}, {apple: "1542299296", title: "Heavy Rotation", artist: "AKB48", year: 2010}]},
    {id: "dehors", from: 2013, to: 2018, listen: [{apple: "1830273490", title: "Gimme Chocolate!!", artist: "Babymetal", year: 2013}, {apple: "1537460612", title: "Lemon", artist: "Kenshi Yonezu", year: 2018}]},
    {id: "aujourdhui", from: 2019, listen: [{apple: "1688334537", title: "Idol", artist: "Yoasobi", year: 2023}, {apple: "1535123742", title: "Usseewa", artist: "Ado", year: 2020}]}
  ],
  quiz: [
    {id: "boeuf", about: "kayo", kind: "choice"},
    {id: "micro", about: "idoles", kind: "choice"},
    {id: "mot", about: "naissance", kind: "choice"},
    {id: "record", about: "million", kind: "pick", pics: ["utada", "ayu", "amuro", "morning"]},
    {id: "sept", about: "akiba", kind: "image", pic: "akb"},
    {id: "roman", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
