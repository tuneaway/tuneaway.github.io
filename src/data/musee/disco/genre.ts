/* DISCO : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "disco", motif: "eventail", archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "loft", from: 1970, to: 1973, listen: [{apple: "1526109762", title: "Soul Makossa", artist: "Manu Dibango", year: 1972}, {apple: "1443817937", title: "Girl You Need a Change of Mind", artist: "Eddie Kendricks", year: 1972}]},
    {id: "philly", from: 1974, to: 1976, listen: [{apple: "570421837", title: "The Love I Lost", artist: "Harold Melvin & The Blue Notes", year: 1973}, {apple: "1475169138", title: "Never Can Say Goodbye", artist: "Gloria Gaynor", year: 1975}]},
    {id: "machine", from: 1977, to: 1977, listen: [{apple: "1442959426", title: "I Feel Love", artist: "Donna Summer", year: 1977}, {apple: "1522275920", title: "Supernature", artist: "Cerrone", year: 1977}]},
    {id: "fievre", from: 1978, to: 1978, listen: [{apple: "1445669633", title: "Stayin' Alive", artist: "Bee Gees", year: 1977}, {apple: "301649381", title: "Le Freak", artist: "CHIC", year: 1978}]},
    {id: "rejet", from: 1979, to: 1981, listen: [{apple: "1443818368", title: "I Will Survive", artist: "Gloria Gaynor", year: 1978}, {apple: "342984478", title: "We Are Family", artist: "Sister Sledge", year: 1979}]},
    {id: "heritage", from: 1982, to: 2000, listen: [{apple: "282453145", title: "Menergy", artist: "Patrick Cowley", year: 1981}, {apple: "140249673", title: "I Feel for You", artist: "Chaka Khan", year: 1984}]},
    {id: "aujourdhui", from: 2001, listen: [{apple: "697335612", title: "Spinning Around", artist: "Kylie Minogue", year: 2000}, {apple: "1538003635", title: "Don't Start Now", artist: "Dua Lipa", year: 2019}]}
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
