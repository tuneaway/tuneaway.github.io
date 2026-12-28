/* JAPANESE JAZZ : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "jjazz", motif: "eventail", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "moga", from: 1920, to: 1944, listen: [{apple: "1452821520", title: "On the Sunny Side of the Street", artist: "Louis Armstrong", year: 1934}, {apple: "1865148174", title: "ダイナ", artist: "ディック・ミネ", year: 1934}, {apple: "1695535055", title: "Wakare no Blues", artist: "Noriko Awaya", year: 1937}]},
    {id: "occupation", from: 1945, to: 1959, listen: [{apple: "567635341", title: "Tokyo Boogie Woogie", artist: "Shizuko Kasagi", year: 1948}, {apple: "567605526", title: "Tennessee Waltz", artist: "Eri Chiemi", year: 1952}, {apple: "1468323069", title: "What Is This Thing Called Love", artist: "Toshiko Akiyoshi", year: 1953}]},
    {id: "funky", from: 1960, to: 1968, listen: [{apple: "715839403", title: "The Tokyo Blues", artist: "Horace Silver", year: 1962}, {apple: "1442929434", title: "Ugetsu", artist: "Art Blakey & The Jazz Messengers", year: 1963}, {apple: "257559227", title: "Toki's Theme", artist: "The Dave Brubeck Quartet", year: 1964}]},
    {id: "elan", from: 1969, to: 1979, listen: [{apple: "1781139836", title: "Kogun", artist: "Toshiko Akiyoshi-Lew Tabackin Big Band", year: 1974}, {apple: "1464111615", title: "Romance", artist: "Hiroshi Suzuki", year: 1975}, {apple: "1329457872", title: "Early Summer", artist: "Ryo Fukui", year: 1976}]},
    {id: "fusion", from: 1980, to: 1999, listen: [{apple: "1538800833", title: "宝島", artist: "T-Square", year: 1986}, {apple: "1538801199", title: "Truth", artist: "T-Square", year: 1987}, {apple: "294778506", title: "Domino Line", artist: "Casiopea", year: 1994}]},
    {id: "aujourdhui", from: 2000, listen: [{apple: "1721843001", title: "Aruarian Dance", artist: "Nujabes", year: 2004}, {apple: "1556348684", title: "Spiral", artist: "Hiromi", year: 2006}, {apple: "1701869443", title: "Sonicwonderland", artist: "Hiromi", year: 2023}]}
  ],
  quiz: [
    {id: "ticket", about: "moga", kind: "image", pic: "yotsuya"},
    {id: "peterson", about: "occupation", kind: "choice"},
    {id: "silence", about: "funky", kind: "choice"},
    {id: "feu", about: "elan", kind: "pick", pics: ["yamashita", "fukui", "suzuki", "akiyoshi"]},
    {id: "chat", about: "elan", kind: "choice"},
    {id: "youtube", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
