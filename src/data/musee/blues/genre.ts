/* BLUES : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "blues", motif: "ondes", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "racines", from: 1903, to: 1929, listen: [{apple: "77030830", title: "Crazy Blues", artist: "Mamie Smith", year: 1920}, {apple: "193121804", title: "Downhearted Blues", artist: "Bessie Smith", year: 1923}, {apple: "598299269", title: "Pony Blues", artist: "Charley Patton", year: 1929}]},
    {id: "carrefour", from: 1930, to: 1940, listen: [{apple: "917954460", title: "My Black Mama", artist: "Son House", year: 1930}, {apple: "157432239", title: "Cross Road Blues", artist: "Robert Johnson", year: 1936}, {apple: "2472787", title: "Midnight Special", artist: "Lead Belly", year: 1940}]},
    {id: "chicago", from: 1941, to: 1954, listen: [{apple: "1621355393", title: "Boogie Chillen'", artist: "John Lee Hooker", year: 1948}, {apple: "1741235930", title: "Rollin' Stone", artist: "Muddy Waters", year: 1950}, {apple: "1607216638", title: "Hound Dog", artist: "Big Mama Thornton", year: 1953}]},
    {id: "europe", from: 1955, to: 1966, listen: [{apple: "1425203551", title: "Smokestack Lightnin'", artist: "Howlin' Wolf", year: 1956}, {apple: "471589249", title: "Avalon Blues", artist: "Mississippi John Hurt", year: 1963}, {apple: "1440758714", title: "Little Red Rooster", artist: "The Rolling Stones", year: 1964}]},
    {id: "rois", from: 1967, to: 1982, listen: [{apple: "1469546315", title: "Born Under a Bad Sign", artist: "Albert King", year: 1967}, {apple: "1469584492", title: "The Thrill Is Gone", artist: "B.B. King", year: 1969}, {apple: "723415747", title: "Going Down", artist: "Freddie King", year: 1971}]},
    {id: "renouveau", from: 1983, to: 2002, listen: [{apple: "592756953", title: "Pride and Joy", artist: "Stevie Ray Vaughan & Double Trouble", year: 1983}, {apple: "1440860248", title: "Smoking Gun", artist: "Robert Cray", year: 1986}, {apple: "894599694", title: "Damn Right, I've Got the Blues", artist: "Buddy Guy", year: 1991}]},
    {id: "aujourdhui", from: 2003, listen: [{apple: "1052966684", title: "Lonely Boy", artist: "The Black Keys", year: 2011}, {apple: "568807282", title: "Bright Lights", artist: "Gary Clark Jr.", year: 2011}, {apple: "1881168127", title: "662", artist: "Christone \"Kingfish\" Ingram", year: 2021}]}
  ],
  quiz: [
    {id: "mesures", about: "racines", kind: "choice"},
    {id: "diable", about: "carrefour", kind: "choice"},
    {id: "ampli", about: "chicago", kind: "choice"},
    {id: "avalon", about: "europe", kind: "pick", pics: ["hurt", "dixon", "mayall", "rosetta"]},
    {id: "gaucher", about: "rois", kind: "choice"},
    {id: "bowie", about: "renouveau", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
