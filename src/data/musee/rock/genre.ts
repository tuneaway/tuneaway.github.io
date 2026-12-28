/* ROCK : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "rock", motif: "ondes", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "naissance", from: 1951, to: 1958, listen: [{apple: "304705047", title: "That's All Right", artist: "Elvis Presley", year: 1954}, {apple: "1440936639", title: "Tutti Frutti", artist: "Little Richard", year: 1955}, {apple: "1425230917", title: "Johnny B. Goode", artist: "Chuck Berry", year: 1958}]},
    {id: "invasion", from: 1959, to: 1965, listen: [{apple: "1441133632", title: "I Want to Hold Your Hand", artist: "The Beatles", year: 1963}, {apple: "1436281753", title: "You Really Got Me", artist: "The Kinks", year: 1964}, {apple: "834450817", title: "Like a Rolling Stone", artist: "Bob Dylan", year: 1965}]},
    {id: "revolution", from: 1966, to: 1972, listen: [{apple: "359540151", title: "Purple Haze", artist: "The Jimi Hendrix Experience", year: 1967}, {apple: "471306671", title: "Paranoid", artist: "Black Sabbath", year: 1970}, {apple: "580708180", title: "Stairway to Heaven", artist: "Led Zeppelin", year: 1971}]},
    {id: "punk", from: 1973, to: 1979, listen: [{apple: "6781027645", title: "Bohemian Rhapsody", artist: "Queen", year: 1975}, {apple: "1127410268", title: "Blitzkrieg Bop", artist: "Ramones", year: 1976}, {apple: "684811768", title: "London Calling", artist: "The Clash", year: 1979}]},
    {id: "stades", from: 1980, to: 1990, listen: [{apple: "799995891", title: "This Charming Man", artist: "The Smiths", year: 1983}, {apple: "203708455", title: "Born in the U.S.A.", artist: "Bruce Springsteen", year: 1984}, {apple: "1675375090", title: "Running Up That Hill (A Deal with God)", artist: "Kate Bush", year: 1985}]},
    {id: "grunge", from: 1991, to: 2000, listen: [{apple: "1586895442", title: "Smells Like Teen Spirit", artist: "Nirvana", year: 1991}, {apple: "1517447333", title: "Wonderwall", artist: "Oasis", year: 1995}, {apple: "1097861770", title: "Paranoid Android", artist: "Radiohead", year: 1997}]},
    {id: "aujourdhui", from: 2001, listen: [{apple: "1543262843", title: "Seven Nation Army", artist: "The White Stripes", year: 2003}, {apple: "111153391", title: "I Bet You Look Good on the Dancefloor", artist: "Arctic Monkeys", year: 2005}, {apple: "1560996535", title: "ZITTI E BUONI", artist: "Måneskin", year: 2021}]}
  ],
  quiz: [
    {id: "ampli", about: "naissance", kind: "choice"},
    {id: "sullivan", about: "invasion", kind: "choice"},
    {id: "iommi", about: "revolution", kind: "choice"},
    {id: "punk", about: "punk", kind: "pick", pics: ["ramones", "floyd", "queen", "fleetwood"]},
    {id: "nevermind", about: "grunge", kind: "choice"},
    {id: "sept", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
