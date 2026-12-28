/* DETROIT TECHNO : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "detroittechno", motif: "grille", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "motor", from: 1955, to: 1976, listen: [{apple: "1440851980", title: "Papa Was a Rollin' Stone", artist: "The Temptations", year: 1972}, {apple: "726155181", title: "Autobahn", artist: "Kraftwerk", year: 1974}, {apple: "1440838031", title: "Give Up the Funk", artist: "Parliament", year: 1976}]},
    {id: "belleville", from: 1977, to: 1984, listen: [{apple: "1434914315", title: "Flash Light", artist: "Parliament", year: 1977}, {apple: "1533732464", title: "Alleys of Your Mind", artist: "Cybotron", year: 1981}, {apple: "1715390274", title: "Clear", artist: "Cybotron", year: 1983}]},
    {id: "techno", from: 1985, to: 1988, listen: [{apple: "1539427286", title: "No UFO's", artist: "Model 500", year: 1985}, {apple: "1678920653", title: "Strings of Life", artist: "Rhythim Is Rhythim", year: 1987}, {apple: "724914276", title: "Big Fun", artist: "Inner City", year: 1988}]},
    {id: "resistance", from: 1989, to: 1994, listen: [{apple: "257002397", title: "Hi-Tech Jazz", artist: "Galaxy 2 Galaxy", year: 1993}, {apple: "1621738415", title: "Minus", artist: "Robert Hood", year: 1994}, {apple: "1217019293", title: "Throw", artist: "Paperclip People", year: 1994}]},
    {id: "ruines", from: 1995, to: 1999, listen: [{apple: "1450900172", title: "The Bells", artist: "Jeff Mills", year: 1997}, {apple: "1436962540", title: "Knights of the Jaguar", artist: "DJ Rolando", year: 1999}, {apple: "1114488818", title: "Shades of Jae", artist: "Moodymann", year: 1999}]},
    {id: "festival", from: 2000, to: 2012, listen: [{apple: "1216983567", title: "Sandstorms", artist: "Carl Craig", year: 2004}, {apple: "273919662", title: "Falling Up", artist: "Theo Parrish", year: 2005}, {apple: "455789692", title: "We Magnify His Name", artist: "Floorplan", year: 2011}]},
    {id: "aujourdhui", from: 2013, listen: [{apple: "796538583", title: "Lyk U Use 2", artist: "Moodymann", year: 2014}, {apple: "1523064083", title: "We All Move Together", artist: "Inner City", year: 2020}, {apple: "1826576897", title: "Taken Away", artist: "Moodymann", year: 2020}]}
  ],
  quiz: [
    {id: "vaisseau", about: "belleville", kind: "choice"},
    {id: "lycee", about: "belleville", kind: "image", pic: "rue"},
    {id: "nom", about: "techno", kind: "choice"},
    {id: "coffre", about: "resistance", kind: "choice"},
    {id: "mask", about: "resistance", kind: "pick", pics: ["ur", "mills", "hawtin", "tresor"]},
    {id: "usine", about: "ruines", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
