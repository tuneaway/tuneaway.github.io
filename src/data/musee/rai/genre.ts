/* RAÏ : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "rai", motif: "ondes", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "oran", from: 1900, to: 1953, listen: [{apple: "975981225", title: "La Camel", artist: "Cheikha Rimitti", year: 1960, late: true}, {apple: "135499737", title: "Saïda", artist: "Cheikha Rimitti", year: 1967, late: true}, {apple: "135499689", title: "Nouar", artist: "Cheikha Rimitti", year: 2000, late: true}]},
    {id: "wahrani", from: 1954, to: 1973, listen: [{apple: "1594172475", title: "Wahran Wahran", artist: "Ahmed Wahby", year: 1965}, {apple: "1887950406", title: "Ya Rayah", artist: "Dahmane El Harrachi", year: 1973}, {apple: "546252476", title: "Sidi Mansour", artist: "Cheikha Rimitti", year: 1994, late: true}]},
    {id: "cheb", from: 1974, to: 1984, listen: [{apple: "1440693751", title: "N'sel Fik", artist: "Chaba Fadela & Cheb Sahraoui", year: 1983}, {apple: "942711128", title: "Zina", artist: "Raïna Raï", year: 1983}, {apple: "443908815", title: "Hada Raykoum", artist: "Cheb Khaled", year: 1984}]},
    {id: "bobigny", from: 1985, to: 1993, listen: [{apple: "881509657", title: "La Camel", artist: "Khaled", year: 1988}, {apple: "1566382631", title: "Didi", artist: "Khaled", year: 1992}, {apple: "913616294", title: "El Beida Mon Amour", artist: "Cheb Hasni", year: 1992}]},
    {id: "nuit", from: 1994, to: 1997, listen: [{apple: "584733350", title: "Aïcha", artist: "Khaled", year: 1996}, {apple: "1444006085", title: "Ouelli El Darek", artist: "Khaled", year: 1996}, {apple: "1443711962", title: "Ya Rayah", artist: "Rachid Taha", year: 1997}]},
    {id: "soleils", from: 1998, to: 2008, listen: [{apple: "859203065", title: "Abdel Kader", artist: "Khaled, Rachid Taha & Faudel", year: 1998}, {apple: "1445283779", title: "Desert Rose", artist: "Cheb Mami", year: 1999}, {apple: "1486676269", title: "Desert Rose", artist: "Sting", year: 1999}]},
    {id: "aujourdhui", from: 2009, listen: [{apple: "1443473542", title: "C'est la vie", artist: "Khaled", year: 2012}, {apple: "1800714996", title: "Guérilla", artist: "Soolking", year: 2018}, {apple: "1626299777", title: "Disco Maghreb", artist: "DJ Snake", year: 2022}]}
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
