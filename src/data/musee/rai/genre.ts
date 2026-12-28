/* RAÏ : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "rai", motif: "ondes", archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "oran", from: 1900, to: 1953, listen: [{apple: "135499689", title: "Nouar", artist: "Cheikha Rimitti", year: 2000}]},
    {id: "wahrani", from: 1954, to: 1973, listen: [{apple: "1594172475", title: "Wahran Wahran", artist: "Ahmed Wahby", year: 1965}]},
    {id: "cheb", from: 1974, to: 1984, listen: [{apple: "1440693751", title: "N'sel Fik", artist: "Chaba Fadela & Cheb Sahraoui", year: 1983}, {apple: "942711128", title: "Zina", artist: "Raïna Raï", year: 1983}]},
    {id: "bobigny", from: 1985, to: 1993, listen: [{apple: "1566382631", title: "Didi", artist: "Khaled", year: 1992}]},
    {id: "nuit", from: 1994, to: 1997, listen: [{apple: "913616294", title: "El Beida Mon Amour", artist: "Cheb Hasni", year: 1992}, {apple: "584733350", title: "Aïcha", artist: "Khaled", year: 1996}]},
    {id: "soleils", from: 1998, to: 2008, listen: [{apple: "1443711962", title: "Ya Rayah", artist: "Rachid Taha", year: 1997}, {apple: "859203065", title: "Abdel Kader", artist: "Khaled, Rachid Taha & Faudel", year: 1998}]},
    {id: "aujourdhui", from: 2009, listen: [{apple: "1626299777", title: "Disco Maghreb", artist: "DJ Snake", year: 2022}]}
  ],
  quiz: [
    {id: "mot", about: "oran", kind: "choice"},
    {id: "remettez", about: "oran", kind: "choice"},
    {id: "trompette", about: "wahrani", kind: "choice"},
    {id: "studio", about: "cheb", kind: "image", pic: "cassettes"},
    {id: "aicha", about: "nuit", kind: "choice"},
    {id: "bercy", about: "soleils", kind: "pick", pics: ["taha", "sting", "wonder", "faudel"]},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
