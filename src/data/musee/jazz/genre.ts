/* JAZZ : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "jazz", motif: "eventail", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "racines", from: 1817, to: 1899, listen: [{apple: "112374567", title: "Swing Low, Sweet Chariot", artist: "Fisk Jubilee Singers", year: 1909, late: true}, {apple: "646242079", title: "Maple Leaf Rag", artist: "Scott Joplin", year: 1916, late: true}, {apple: "1015944766", title: "Matchbox Blues", artist: "Blind Lemon Jefferson", year: 1927, late: true}]},
    {id: "orleans", from: 1900, to: 1917, listen: [{apple: "1486465336", title: "Down Home Rag", artist: "Wilbur Sweatman", year: 1916}, {apple: "1524047330", title: "Livery Stable Blues", artist: "Original Dixieland Jazz Band", year: 1917}, {apple: "290669069", title: "Dixie Jass Band One-Step", artist: "Original Dixieland Jazz Band", year: 1917}]},
    {id: "nord", from: 1918, to: 1929, listen: [{apple: "1444100903", title: "Dippermouth Blues", artist: "King Oliver's Creole Jazz Band", year: 1923}, {apple: "1499362343", title: "St. Louis Blues", artist: "Bessie Smith", year: 1925}, {apple: "1726476509", title: "West End Blues", artist: "Louis Armstrong", year: 1928}]},
    {id: "swing", from: 1930, to: 1939, listen: [{apple: "199333177", title: "It Don't Mean a Thing", artist: "Duke Ellington", year: 1932}, {apple: "1486461465", title: "Minor Swing", artist: "Django Reinhardt", year: 1937}, {apple: "1429177627", title: "Strange Fruit", artist: "Billie Holiday", year: 1939}]},
    {id: "bebop", from: 1940, to: 1949, listen: [{apple: "1491387110", title: "Ko-Ko", artist: "Charlie Parker", year: 1945}, {apple: "1434611539", title: "Salt Peanuts", artist: "Dizzy Gillespie", year: 1945}, {apple: "258589921", title: "Manteca", artist: "Dizzy Gillespie", year: 1947}]},
    {id: "peuple", from: 1955, to: 1968, listen: [{apple: "268443097", title: "So What", artist: "Miles Davis", year: 1959}, {apple: "1469583675", title: "Mississippi Goddam", artist: "Nina Simone", year: 1964}, {apple: "1414423010", title: "Alabama", artist: "John Coltrane", year: 1964}]},
    {id: "aujourdhui", from: 1969, listen: [{apple: "158571527", title: "Chameleon", artist: "Herbie Hancock", year: 1973}, {apple: "1263764683", title: "Truth", artist: "Kamasi Washington", year: 2017}, {apple: "1783201933", title: "God Gave Me Feet for Dancing", artist: "Ezra Collective", year: 2024}]}
  ],
  quiz: [
    {id: "place", about: "racines", kind: "choice"},
    {id: "impro", about: "orleans", kind: "choice"},
    {id: "coin", about: "nord", kind: "choice"},
    {id: "piste", about: "swing", kind: "image", pic: "savoy"},
    {id: "bird", about: "bebop", kind: "pick", pics: ["parker", "ellington", "miles", "armstrong"]},
    {id: "alabama", about: "peuple", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
