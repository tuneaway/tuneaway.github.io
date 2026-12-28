/* POP NORDIQUE : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "nordic", motif: "grille", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "folkpark", from: 1893, to: 1957, listen: [{apple: "1500474176", title: "Livet i Finnskogarna", artist: "Carl Jularbo", year: 1915}, {apple: "1443353376", title: "Calle Schewens Vals", artist: "Evert Taube", year: 1931}, {apple: "1788095977", title: "Swing It, Magistern!", artist: "Alice Babs", year: 1940}]},
    {id: "twist", from: 1958, to: 1973, listen: [{apple: "1442777704", title: "Sakta vi gå genom stan", artist: "Monica Zetterlund", year: 1962}, {apple: "932816172", title: "Hava Nagila", artist: "The Spotnicks", year: 1963}, {apple: "697349150", title: "Sunny Girl", artist: "Hep Stars", year: 1966}]},
    {id: "abba", from: 1974, to: 1982, listen: [{apple: "1422649021", title: "Waterloo", artist: "ABBA", year: 1974}, {apple: "1422648513", title: "Dancing Queen", artist: "ABBA", year: 1976}, {apple: "1422648844", title: "The Winner Takes It All", artist: "ABBA", year: 1980}]},
    {id: "cheiron", from: 1983, to: 1999, listen: [{apple: "935672093", title: "The Look", artist: "Roxette", year: 1988}, {apple: "293814574", title: "The Sign", artist: "Ace of Base", year: 1993}, {apple: "273143820", title: "...Baby One More Time", artist: "Britney Spears", year: 1998}]},
    {id: "indie", from: 2000, to: 2009, listen: [{apple: "89500804", title: "Heartbeats", artist: "The Knife", year: 2003}, {apple: "1442990320", title: "Young Folks", artist: "Peter Bjorn and John", year: 2006}, {apple: "1530604715", title: "With Every Heartbeat", artist: "Robyn", year: 2007}]},
    {id: "aujourdhui", from: 2010, listen: [{apple: "1440787349", title: "Levels", artist: "Avicii", year: 2011}, {apple: "1440835067", title: "Younger", artist: "Seinabo Sey", year: 2013}, {apple: "1583785399", title: "Don't Shut Me Down", artist: "ABBA", year: 2021}]}
  ],
  quiz: [
    {id: "espace", about: "twist", kind: "choice"},
    {id: "cote", about: "twist", kind: "image", pic: "route"},
    {id: "impot", about: "abba", kind: "choice"},
    {id: "radio", about: "cheiron", kind: "choice"},
    {id: "max", about: "cheiron", kind: "pick", pics: ["max", "roxette", "ace", "neneh"]},
    {id: "siffle", about: "indie", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
