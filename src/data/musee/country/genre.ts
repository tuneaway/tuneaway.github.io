/* COUNTRY : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "country", motif: "grille", archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "bristol", from: 1922, to: 1932, listen: [{apple: "1112865276", title: "Wildwood Flower", artist: "The Carter Family", year: 1928}, {apple: "255350792", title: "Blue Yodel No. 1 (T for Texas)", artist: "Jimmie Rodgers", year: 1927}]},
    {id: "cowboys", from: 1933, to: 1946, listen: [{apple: "192769631", title: "Back in the Saddle Again", artist: "Gene Autry", year: 1939}, {apple: "1593245577", title: "I Want to Be a Cowboy's Sweetheart", artist: "Patsy Montana", year: 1935}]},
    {id: "honkytonk", from: 1947, to: 1957, listen: [{apple: "1705468830", title: "I'm So Lonesome I Could Cry", artist: "Hank Williams", year: 1949}, {apple: "1434915078", title: "It Wasn't God Who Made Honky Tonk Angels", artist: "Kitty Wells", year: 1952}]},
    {id: "nashville", from: 1958, to: 1968, listen: [{apple: "489881490", title: "Crazy", artist: "Patsy Cline", year: 1961}, {apple: "825516880", title: "Folsom Prison Blues", artist: "Johnny Cash", year: 1968}]},
    {id: "outlaws", from: 1969, to: 1985, listen: [{apple: "1062400330", title: "Jolene", artist: "Dolly Parton", year: 1973}, {apple: "277810312", title: "Blue Eyes Crying in the Rain", artist: "Willie Nelson", year: 1975}]},
    {id: "stades", from: 1986, to: 2005, listen: [{apple: "1445668856", title: "Man! I Feel Like a Woman!", artist: "Shania Twain", year: 1997}]},
    {id: "aujourdhui", from: 2006, listen: [{apple: "1468166326", title: "Old Town Road (Remix)", artist: "Lil Nas X & Billy Ray Cyrus", year: 2019}, {apple: "1811448568", title: "A Bar Song (Tipsy)", artist: "Shaboozey", year: 2024}]}
  ],
  quiz: [
    {id: "banjo", about: "bristol", kind: "image", pic: "banjo"},
    {id: "opry", about: "cowboys", kind: "choice"},
    {id: "payne", about: "honkytonk", kind: "choice"},
    {id: "pieces", about: "nashville", kind: "choice"},
    {id: "prison", about: "nashville", kind: "pick", pics: ["cash", "haggard", "atkins", "pride"]},
    {id: "dolly", about: "outlaws", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
