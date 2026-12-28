/* METAL : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "metal", motif: "ondes", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "birmingham", from: 1965, to: 1974, listen: [{apple: "836967297", title: "Whole Lotta Love", artist: "Led Zeppelin", year: 1969}, {apple: "1438648678", title: "Black Sabbath", artist: "Black Sabbath", year: 1970}, {apple: "726174804", title: "Smoke on the Water", artist: "Deep Purple", year: 1972}]},
    {id: "cuir", from: 1975, to: 1979, listen: [{apple: "1440922977", title: "Stargazer", artist: "Rainbow", year: 1976}, {apple: "978784047", title: "Hell Bent for Leather", artist: "Judas Priest", year: 1978}, {apple: "1439539649", title: "Overkill", artist: "Motörhead", year: 1979}]},
    {id: "nwobhm", from: 1980, to: 1982, listen: [{apple: "1458154847", title: "Am I Evil?", artist: "Diamond Head", year: 1980}, {apple: "732069452", title: "Wheels of Steel", artist: "Saxon", year: 1980}, {apple: "979954059", title: "The Number of the Beast", artist: "Iron Maiden", year: 1982}]},
    {id: "thrash", from: 1983, to: 1989, listen: [{apple: "1442993961", title: "Master of Puppets", artist: "Metallica", year: 1986}, {apple: "1733769810", title: "Raining Blood", artist: "Slayer", year: 1986}, {apple: "1440838044", title: "Peace Sells", artist: "Megadeth", year: 1986}]},
    {id: "extreme", from: 1990, to: 1996, listen: [{apple: "1571968519", title: "Enter Sandman", artist: "Metallica", year: 1991}, {apple: "518549369", title: "Walk", artist: "Pantera", year: 1992}, {apple: "214473835", title: "Roots Bloody Roots", artist: "Sepultura", year: 1996}]},
    {id: "masques", from: 1997, to: 2010, listen: [{apple: "1390562691", title: "Du hast", artist: "Rammstein", year: 1997}, {apple: "927729070", title: "Wait and Bleed", artist: "Slipknot", year: 1999}, {apple: "273714640", title: "Chop Suey!", artist: "System of a Down", year: 2001}]},
    {id: "aujourdhui", from: 2011, listen: [{apple: "1830273490", title: "Gimme Chocolate!!", artist: "BABYMETAL", year: 2014}, {apple: "1104432807", title: "Stranded", artist: "Gojira", year: 2016}, {apple: "1440946234", title: "Square Hammer", artist: "Ghost", year: 2016}]}
  ],
  quiz: [
    {id: "doigt", about: "birmingham", kind: "choice"},
    {id: "cornes", about: "cuir", kind: "choice"},
    {id: "eddie", about: "nwobhm", kind: "image", pic: "maiden"},
    {id: "car", about: "thrash", kind: "choice"},
    {id: "seconde", about: "extreme", kind: "choice"},
    {id: "feu", about: "masques", kind: "pick", pics: ["rammstein", "korn", "tarja", "soad"]},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
