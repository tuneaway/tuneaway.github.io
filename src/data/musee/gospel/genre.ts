/* GOSPEL : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "gospel", motif: "eventail", archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "spirituals", from: 1865, to: 1915, listen: [{apple: "112374567", title: "Swing Low, Sweet Chariot", artist: "Fisk Jubilee Singers", year: 1909}]},
    {id: "dorsey", from: 1916, to: 1933},
    {id: "electrique", from: 1934, to: 1946, listen: [{apple: "1487894775", title: "Strange Things Happening Every Day", artist: "Sister Rosetta Tharpe", year: 1944}, {apple: "331573949", title: "Golden Gate Gospel Train", artist: "Golden Gate Quartet", year: 1937}]},
    {id: "mahalia", from: 1947, to: 1959, listen: [{apple: "847491148", title: "Move On Up a Little Higher", artist: "Mahalia Jackson", year: 1947}, {apple: "1563325788", title: "Touch the Hem of His Garment", artist: "The Soul Stirrers", year: 1956}]},
    {id: "marche", from: 1960, to: 1966, listen: [{apple: "298251813", title: "Freedom Highway", artist: "The Staple Singers", year: 1965}, {apple: "1032611423", title: "How I Got Over", artist: "Mahalia Jackson", year: 1961}]},
    {id: "joie", from: 1967, to: 1992, listen: [{apple: "982349197", title: "Oh Happy Day", artist: "The Edwin Hawkins Singers", year: 1968}, {apple: "1055462078", title: "Mary, Don't You Weep", artist: "Aretha Franklin", year: 1972}]},
    {id: "aujourdhui", from: 1993, listen: [{apple: "494941522", title: "Stomp", artist: "Kirk Franklin", year: 1997}, {apple: "1565474675", title: "Asimbonanga / Biko", artist: "Soweto Gospel Choir", year: 2005}]}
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
