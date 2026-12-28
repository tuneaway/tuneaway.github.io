/* GOSPEL : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "gospel", motif: "eventail", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "spirituals", from: 1865, to: 1915, listen: [{apple: "1657735117", title: "Down on the Old Camp Ground", artist: "Dinwiddie Colored Quartet", year: 1902}, {apple: "112374567", title: "Swing Low, Sweet Chariot", artist: "Fisk Jubilee Singers", year: 1909}, {apple: "112374600", title: "Roll Jordan Roll", artist: "Fisk Jubilee Singers", year: 1909}]},
    {id: "dorsey", from: 1916, to: 1933, listen: [{apple: "1216869844", title: "My Soul Is a Witness", artist: "Arizona Dranes", year: 1926}, {apple: "158578579", title: "Dark Was the Night, Cold Was the Ground", artist: "Blind Willie Johnson", year: 1927}, {apple: "1215203770", title: "It's Tight Like That", artist: "Tampa Red", year: 1928}]},
    {id: "electrique", from: 1934, to: 1946, listen: [{apple: "331573949", title: "Golden Gate Gospel Train", artist: "Golden Gate Quartet", year: 1937}, {apple: "1450960566", title: "Rock Me", artist: "Sister Rosetta Tharpe", year: 1938}, {apple: "1487894775", title: "Strange Things Happening Every Day", artist: "Sister Rosetta Tharpe", year: 1944}]},
    {id: "mahalia", from: 1947, to: 1959, listen: [{apple: "847491148", title: "Move On Up a Little Higher", artist: "Mahalia Jackson", year: 1947}, {apple: "358097580", title: "Surely God Is Able", artist: "Clara Ward", year: 1950}, {apple: "1563325788", title: "Touch the Hem of His Garment", artist: "The Soul Stirrers", year: 1956}]},
    {id: "marche", from: 1960, to: 1966, listen: [{apple: "1032611423", title: "How I Got Over", artist: "Mahalia Jackson", year: 1961}, {apple: "1440495265", title: "A Change Is Gonna Come", artist: "Sam Cooke", year: 1964}, {apple: "298251813", title: "Freedom Highway", artist: "The Staple Singers", year: 1965}]},
    {id: "joie", from: 1967, to: 1992, listen: [{apple: "982349197", title: "Oh Happy Day", artist: "The Edwin Hawkins Singers", year: 1968}, {apple: "1055462078", title: "Mary, Don't You Weep", artist: "Aretha Franklin", year: 1972}, {apple: "1595227482", title: "You Brought the Sunshine", artist: "The Clark Sisters", year: 1981}]},
    {id: "aujourdhui", from: 1993, listen: [{apple: "494941522", title: "Stomp", artist: "Kirk Franklin", year: 1997}, {apple: "1565474675", title: "Asimbonanga / Biko", artist: "Soweto Gospel Choir", year: 2005}, {apple: "1126590950", title: "Take Me to the King", artist: "Tamela Mann", year: 2012}]}
  ],
  quiz: [
    {id: "ecole", about: "spirituals", kind: "image", pic: "fisk"},
    {id: "dorsey", about: "dorsey", kind: "choice"},
    {id: "guitare", about: "electrique", kind: "pick", pics: ["rosetta", "golden", "golden2", "aveugles"]},
    {id: "refus", about: "mahalia", kind: "choice"},
    {id: "reve", about: "marche", kind: "choice"},
    {id: "clap", about: "joie", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
