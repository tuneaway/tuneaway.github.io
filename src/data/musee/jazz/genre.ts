/* JAZZ : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "jazz", motif: "eventail", archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "racines", from: 1817, to: 1899, listen: [{apple: "112374567", title: "Swing Low, Sweet Chariot", artist: "Fisk Jubilee Singers", year: 1909}, {apple: "1535112023", title: "Maple Leaf Rag", artist: "Scott Joplin", year: 1916}]},
    {id: "orleans", from: 1900, to: 1917, listen: [{apple: "1524047330", title: "Livery Stable Blues", artist: "Original Dixieland Jazz Band", year: 1917}]},
    {id: "nord", from: 1918, to: 1929, listen: [{apple: "1444100903", title: "Dippermouth Blues", artist: "King Oliver's Creole Jazz Band", year: 1923}, {apple: "1726476509", title: "West End Blues", artist: "Louis Armstrong", year: 1928}]},
    {id: "swing", from: 1930, to: 1939, listen: [{apple: "199333177", title: "It Don't Mean a Thing", artist: "Duke Ellington", year: 1932}, {apple: "1429177627", title: "Strange Fruit", artist: "Billie Holiday", year: 1939}]},
    {id: "bebop", from: 1940, to: 1949, listen: [{apple: "1491387110", title: "Ko-Ko", artist: "Charlie Parker", year: 1945}]},
    {id: "peuple", from: 1955, to: 1968, listen: [{apple: "268443097", title: "So What", artist: "Miles Davis", year: 1959}, {apple: "1469583675", title: "Mississippi Goddam", artist: "Nina Simone", year: 1964}]},
    {id: "aujourdhui", from: 1969, listen: [{apple: "158571527", title: "Chameleon", artist: "Herbie Hancock", year: 1973}, {apple: "1783201933", title: "God Gave Me Feet for Dancing", artist: "Ezra Collective", year: 2024}]}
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
