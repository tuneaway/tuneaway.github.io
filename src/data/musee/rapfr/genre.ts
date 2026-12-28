/* RAP FRANÇAIS : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "rapfr", motif: "grille", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "sidney", from: 1982, to: 1989, listen: [{apple: "1604623462", title: "Planet Rock", artist: "Afrika Bambaataa", year: 1982}, {apple: "1437169292", title: "Chacun fait (c'qui lui plaît)", artist: "Chagrin d'amour", year: 1982}, {apple: "1741747173", title: "Paname City Rappin'", artist: "Dee Nasty", year: 1984}]},
    {id: "solaar", from: 1990, to: 1994, listen: [{apple: "1572972314", title: "Bouge de là", artist: "MC Solaar", year: 1990}, {apple: "1572972309", title: "Caroline", artist: "MC Solaar", year: 1991}, {apple: "945574656", title: "Je danse le Mia", artist: "IAM", year: 1993}]},
    {id: "agedor", from: 1995, to: 1998, listen: [{apple: "1092775498", title: "Nirvana", artist: "Doc Gynéco", year: 1996}, {apple: "698793901", title: "Demain, c'est loin", artist: "IAM", year: 1997}, {apple: "1369255762", title: "L'enfant seul", artist: "Oxmo Puccino", year: 1998}]},
    {id: "princes", from: 1999, to: 2004, listen: [{apple: "1794374384", title: "Tonton du bled", artist: "113", year: 1999}, {apple: "1443997358", title: "J'pète les plombs", artist: "Disiz", year: 2000}, {apple: "695557761", title: "Qui est l'exemple", artist: "Rohff", year: 2001}]},
    {id: "feu", from: 2005, to: 2009, listen: [{apple: "696154848", title: "La Boulette", artist: "Diam's", year: 2006}, {apple: "1449175609", title: "La Rage", artist: "Keny Arkana", year: 2006}, {apple: "1240250645", title: "Banlieusards", artist: "Kery James", year: 2008}]},
    {id: "ecoles", from: 2010, to: 2015, listen: [{apple: "1788305522", title: "La terre est ronde", artist: "Orelsan", year: 2011}, {apple: "1843687295", title: "Zoo", artist: "Kaaris", year: 2013}, {apple: "1048964883", title: "Le monde ou rien", artist: "PNL", year: 2015}]},
    {id: "aujourdhui", from: 2016, listen: [{apple: "1666680115", title: "Tchikita", artist: "Jul", year: 2016}, {apple: "1439806289", title: "Djadja", artist: "Aya Nakamura", year: 2018}, {apple: "1788305307", title: "L'odeur de l'essence", artist: "Orelsan", year: 2021}]}
  ],
  quiz: [
    {id: "dimanche", about: "sidney", kind: "image", pic: "sidney"},
    {id: "quota", about: "solaar", kind: "choice"},
    {id: "million", about: "agedor", kind: "choice"},
    {id: "bled", about: "princes", kind: "choice"},
    {id: "caen", about: "ecoles", kind: "pick", pics: ["orelsan", "nekfeu", "kaaris", "sexion"]},
    {id: "flamme", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
