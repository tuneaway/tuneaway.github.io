/* JAPANESE JAZZ : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "jjazz", motif: "eventail", archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "moga", from: 1920, to: 1944, listen: [{apple: "1695535055", title: "Wakare no Blues", artist: "Noriko Awaya", year: 1937}, {apple: "1452821520", title: "On the Sunny Side of the Street", artist: "Louis Armstrong", year: 1934}]},
    {id: "occupation", from: 1945, to: 1959, listen: [{apple: "567635341", title: "Tokyo Boogie Woogie", artist: "Shizuko Kasagi", year: 1948}]},
    {id: "funky", from: 1960, to: 1968, listen: [{apple: "1442929434", title: "Ugetsu", artist: "Art Blakey & The Jazz Messengers", year: 1963}, {apple: "715839403", title: "The Tokyo Blues", artist: "Horace Silver", year: 1962}]},
    {id: "elan", from: 1969, to: 1979, listen: [{apple: "1329457872", title: "Early Summer", artist: "Ryo Fukui", year: 1976}, {apple: "1781139836", title: "Kogun", artist: "Toshiko Akiyoshi-Lew Tabackin Big Band", year: 1974}]},
    {id: "fusion", from: 1980, to: 1999, listen: [{apple: "1409492639", title: "California Shower", artist: "Sadao Watanabe", year: 1978}, {apple: "294778502", title: "Asayake", artist: "Casiopea", year: 1979}]},
    {id: "aujourdhui", from: 2000, listen: [{apple: "1556348684", title: "Spiral", artist: "Hiromi", year: 2006}, {apple: "1721843001", title: "Aruarian Dance", artist: "Nujabes", year: 2004}]}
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
