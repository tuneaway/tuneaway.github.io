/* K-POP : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "kpop", motif: "grille", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "trot", from: 1926, to: 1959, listen: [{apple: "1471480720", title: "사의 찬미", artist: "윤심덕", year: 1926}, {apple: "901292655", title: "목포의 눈물", artist: "이난영", year: 1935}, {apple: "1638613687", title: "신라의 달밤", artist: "현인", year: 1949}]},
    {id: "folk", from: 1960, to: 1991, listen: [{apple: "1454098987", title: "Morning Dew", artist: "Yang Hee-eun", year: 1971}, {apple: "1461058287", title: "The Beauty (Mi In)", artist: "Shin Joong Hyun", year: 1974}, {apple: "1451025188", title: "돌아와요 부산항에", artist: "조용필", year: 1976}]},
    {id: "taiji", from: 1992, to: 1998, listen: [{apple: "1614225468", title: "Nan Arayo", artist: "Seo Taiji and Boys", year: 1992}, {apple: "1825017994", title: "여름 안에서", artist: "듀스", year: 1994}, {apple: "1060455878", title: "Candy", artist: "H.O.T.", year: 1996}]},
    {id: "hallyu", from: 1999, to: 2008, listen: [{apple: "1061506229", title: "No. 1", artist: "BoA", year: 2002}, {apple: "1698696429", title: "It's Raining", artist: "Rain", year: 2004}, {apple: "1062475773", title: "Rising Sun", artist: "TVXQ!", year: 2005}]},
    {id: "gangnam", from: 2009, to: 2016, listen: [{apple: "1440769489", title: "Gee", artist: "Girls' Generation", year: 2009}, {apple: "1445168940", title: "I AM THE BEST", artist: "2NE1", year: 2011}, {apple: "1452862511", title: "Gangnam Style", artist: "Psy", year: 2012}]},
    {id: "aujourdhui", from: 2017, listen: [{apple: "1596529381", title: "Spring Day", artist: "BTS", year: 2017}, {apple: "1551479993", title: "DDU-DU DDU-DU", artist: "BLACKPINK", year: 2018}, {apple: "1657231962", title: "Ditto", artist: "NewJeans", year: 2022}]}
  ],
  quiz: [
    {id: "chocolat", about: "trot", kind: "choice"},
    {id: "regle", about: "folk", kind: "choice"},
    {id: "note", about: "taiji", kind: "image", pic: "taiji"},
    {id: "riz", about: "hallyu", kind: "pick", pics: ["riz", "baton", "sonate", "hanoi"]},
    {id: "milliard", about: "gangnam", kind: "choice"},
    {id: "army", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
