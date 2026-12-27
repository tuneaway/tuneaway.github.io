/* CITY POP : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "citypop", motif: "ondes", archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "rock", from: 1964, to: 1972, listen: [{apple: "164362528", title: "Kaze wo Atsumete", artist: "Happy End", year: 1971}, {apple: "1444000816", title: "Ginza Lights", artist: "The Ventures", year: 1966}]},
    {id: "groove", from: 1973, to: 1978, listen: [{apple: "1537521860", title: "Down Town", artist: "Sugar Babe", year: 1975}, {apple: "1597423772", title: "4:00 A.M.", artist: "Taeko Onuki", year: 1978}]},
    {id: "walkman", from: 1979, to: 1981, listen: [{apple: "1858846444", title: "Mayonaka no Door (Stay With Me)", artist: "Miki Matsubara", year: 1979}]},
    {id: "bulle", from: 1982, to: 1988, listen: [{apple: "1541673399", title: "Plastic Love", artist: "Mariya Takeuchi", year: 1984}, {apple: "834248226", title: "Last Summer Whisper", artist: "Anri", year: 1982}]},
    {id: "oubli", from: 1989, to: 2009, listen: [{apple: "1300670407", title: "Christmas Eve", artist: "Tatsuro Yamashita", year: 1983}, {apple: "1500818105", title: "Merry Christmas Mr. Lawrence", artist: "Ryuichi Sakamoto", year: 1983}]},
    {id: "aujourdhui", from: 2010, listen: [{apple: "339701060", title: "Midnight Pretenders", artist: "Tomoko Aran", year: 1983}]}
  ],
  quiz: [
    {id: "titanic", about: "rock", kind: "image", pic: "hosono"},
    {id: "orange", about: "walkman", kind: "choice"},
    {id: "chiffres", about: "walkman", kind: "pick", pics: ["mc8", "walkman", "mariya", "ymo"]},
    {id: "bulle", about: "bulle", kind: "choice"},
    {id: "yens", about: "oubli", kind: "choice"},
    {id: "algo", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
