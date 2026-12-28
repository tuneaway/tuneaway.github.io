/* DISCO : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "disco", motif: "eventail", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "loft", from: 1970, to: 1973, listen: [{apple: "1526109762", title: "Soul Makossa", artist: "Manu Dibango", year: 1972}, {apple: "1443817937", title: "Girl You Need a Change of Mind", artist: "Eddie Kendricks", year: 1972}, {apple: "570421837", title: "The Love I Lost", artist: "Harold Melvin & The Blue Notes", year: 1973}]},
    {id: "philly", from: 1974, to: 1976, listen: [{apple: "330984130", title: "TSOP", artist: "MFSB", year: 1974}, {apple: "1475169138", title: "Never Can Say Goodbye", artist: "Gloria Gaynor", year: 1975}, {apple: "1423290771", title: "Love to Love You Baby", artist: "Donna Summer", year: 1975}]},
    {id: "machine", from: 1977, to: 1977, listen: [{apple: "1442959426", title: "I Feel Love", artist: "Donna Summer", year: 1977}, {apple: "1522275920", title: "Supernature", artist: "Cerrone", year: 1977}, {apple: "1773309010", title: "Magic Fly", artist: "Space", year: 1977}]},
    {id: "fievre", from: 1978, to: 1978, listen: [{apple: "1445669633", title: "Stayin' Alive", artist: "Bee Gees", year: 1977, late: true}, {apple: "301649381", title: "Le Freak", artist: "CHIC", year: 1978}, {apple: "1517520864", title: "You Make Me Feel (Mighty Real)", artist: "Sylvester", year: 1978}]},
    {id: "rejet", from: 1979, to: 1981, listen: [{apple: "342984478", title: "We Are Family", artist: "Sister Sledge", year: 1979}, {apple: "1425179375", title: "Bad Girls", artist: "Donna Summer", year: 1979}, {apple: "1552121134", title: "Funkytown", artist: "Lipps Inc.", year: 1980}]},
    {id: "heritage", from: 1982, to: 2000, listen: [{apple: "273400238", title: "It's Raining Men", artist: "The Weather Girls", year: 1982}, {apple: "140249673", title: "I Feel for You", artist: "Chaka Khan", year: 1984}, {apple: "1472251299", title: "Music Sounds Better With You", artist: "Stardust", year: 1998}]},
    {id: "aujourdhui", from: 2001, listen: [{apple: "91989806", title: "Hung Up", artist: "Madonna", year: 2005}, {apple: "617154366", title: "Get Lucky", artist: "Daft Punk", year: 2013}, {apple: "1538003635", title: "Don't Start Now", artist: "Dua Lipa", year: 2019}]}
  ],
  quiz: [
    {id: "loft", about: "loft", kind: "choice"},
    {id: "maxi", about: "philly", kind: "choice"},
    {id: "moog", about: "machine", kind: "image", pic: "moog"},
    {id: "freak", about: "fievre", kind: "choice"},
    {id: "cents", about: "rejet", kind: "choice"},
    {id: "qui", about: "heritage", kind: "pick", pics: ["knuckles", "cowley", "chaka", "daft"]},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
