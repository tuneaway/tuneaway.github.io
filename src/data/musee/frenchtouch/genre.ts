/* FRENCH TOUCH : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "frenchtouch", motif: "ondes", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "disco", from: 1976, to: 1982, listen: [{apple: "1719812575", title: "Oxygène, Pt. 4", artist: "Jean-Michel Jarre", year: 1976}, {apple: "1522275920", title: "Supernature", artist: "Cerrone", year: 1977}, {apple: "256602193", title: "Spacer", artist: "Sheila", year: 1979}]},
    {id: "usa", from: 1983, to: 1987, listen: [{apple: "1803241947", title: "Can You Feel It", artist: "Mr. Fingers", year: 1986}, {apple: "1601915277", title: "Your Love", artist: "Frankie Knuckles", year: 1987}, {apple: "1831059987", title: "Strings of Life", artist: "Rhythim Is Rhythim", year: 1987}]},
    {id: "rave", from: 1988, to: 1995, listen: [{apple: "1003391094", title: "Astral Dreams", artist: "Laurent Garnier", year: 1994}, {apple: "696885792", title: "Da Funk", artist: "Daft Punk", year: 1995}, {apple: "541808112", title: "Deep in It", artist: "St Germain", year: 1995}]},
    {id: "filtre", from: 1996, to: 1996, listen: [{apple: "1590865239", title: "Ezio", artist: "Motorbass", year: 1996}, {apple: "254397512", title: "Prix choc", artist: "Étienne de Crécy", year: 1996}, {apple: "1590116605", title: "Le patron est devenu fou", artist: "Étienne de Crécy", year: 1996}]},
    {id: "monde", from: 1997, to: 2001, listen: [{apple: "696886431", title: "Around the World", artist: "Daft Punk", year: 1997}, {apple: "1472251299", title: "Music Sounds Better With You", artist: "Stardust", year: 1998}, {apple: "285317128", title: "The Man with the Red Face", artist: "Laurent Garnier", year: 2000}]},
    {id: "edbanger", from: 2003, to: 2010, listen: [{apple: "1663629931", title: "We Are Your Friends", artist: "Justice vs Simian", year: 2006}, {apple: "1330757218", title: "Signatune", artist: "DJ Mehdi", year: 2006}, {apple: "259751997", title: "D.A.N.C.E.", artist: "Justice", year: 2007}]},
    {id: "aujourdhui", from: 2011, listen: [{apple: "617154366", title: "Get Lucky", artist: "Daft Punk", year: 2013}, {apple: "1594343938", title: "Ani Kuni", artist: "Polo & Pan", year: 2021}, {apple: "1724935211", title: "Neverender", artist: "Justice & Tame Impala", year: 2024}]}
  ],
  quiz: [
    {id: "stade", about: "disco", kind: "image", pic: "stade"},
    {id: "maison", about: "usa", kind: "choice"},
    {id: "rex", about: "rave", kind: "choice"},
    {id: "filtre", about: "filtre", kind: "choice"},
    {id: "nom", about: "monde", kind: "choice"},
    {id: "croix", about: "edbanger", kind: "pick", pics: ["justice", "air", "kraftwerk", "rodgers"]},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
