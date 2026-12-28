/* BOLLYWOOD : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "bollywood", motif: "eventail", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "parole", from: 1931, to: 1946, listen: [{apple: "1571306768", title: "Babul Mora", artist: "K. L. Saigal", year: 1938}, {apple: "1544090630", title: "Toofan Mail", artist: "Kanan Devi", year: 1942}, {apple: "1327816118", title: "Awaz De Kahan Hai", artist: "Noor Jehan", year: 1946}]},
    {id: "ageor", from: 1947, to: 1959, listen: [{apple: "1410103805", title: "Aayega Aanewala", artist: "Lata Mangeshkar", year: 1949}, {apple: "1503618819", title: "Awaara Hoon", artist: "Mukesh", year: 1951}, {apple: "1726551858", title: "Babuji Dheere Chalna", artist: "Geeta Dutt", year: 1954}]},
    {id: "couleur", from: 1960, to: 1969, listen: [{apple: "790612887", title: "Pyar Kiya To Darna Kya", artist: "Lata Mangeshkar", year: 1960}, {apple: "1679955432", title: "Yahoo! Chahe Koi Mujhe Junglee Kahe", artist: "Mohammed Rafi", year: 1961}, {apple: "1355010915", title: "Lag Ja Gale", artist: "Lata Mangeshkar", year: 1964}]},
    {id: "rd", from: 1970, to: 1981, listen: [{apple: "1680719524", title: "Dum Maro Dum", artist: "Asha Bhosle", year: 1971}, {apple: "1337334623", title: "Chura Liya Hai Tumne Jo Dil Ko", artist: "Asha Bhosle", year: 1973}, {apple: "1443485697", title: "Mehbooba Mehbooba", artist: "R. D. Burman", year: 1975}]},
    {id: "disco", from: 1982, to: 1997, listen: [{apple: "1364954823", title: "I Am a Disco Dancer", artist: "Vijay Benedict", year: 1982}, {apple: "1364954990", title: "Jimmy Jimmy Jimmy Aaja", artist: "Parvati Khan", year: 1982}, {apple: "1352484512", title: "Tujhe Dekha To", artist: "Kumar Sanu", year: 1995}]},
    {id: "aujourdhui", from: 1998, listen: [{apple: "1130322151", title: "Chaiyya Chaiyya", artist: "Sukhwinder Singh", year: 1998}, {apple: "1445277970", title: "Jai Ho", artist: "A.R. Rahman", year: 2008}, {apple: "1073359419", title: "Tum Hi Ho", artist: "Arijit Singh", year: 2013}]}
  ],
  quiz: [
    {id: "nuit", about: "parole", kind: "image", pic: "alamara"},
    {id: "fine", about: "ageor", kind: "choice"},
    {id: "ceylan", about: "ageor", kind: "choice"},
    {id: "cabaret", about: "couleur", kind: "pick", pics: ["helen", "asha1", "affiche", "madhubala"]},
    {id: "bouteille", about: "rd", kind: "choice"},
    {id: "urss", about: "disco", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
