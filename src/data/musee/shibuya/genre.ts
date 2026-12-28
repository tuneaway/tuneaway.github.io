/* SHIBUYA-KEI : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "shibuya", motif: "grille", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "avant", from: 1973, to: 1987, listen: [{apple: "720330161", title: "タイムマシンにおねがい", artist: "Sadistic Mika Band", year: 1974}, {apple: "307247452", title: "Top Secret Man", artist: "Plastics", year: 1980}, {apple: "1291910512", title: "Kimi ni Mune Kyun", artist: "Yellow Magic Orchestra", year: 1983}]},
    {id: "flippers", from: 1988, to: 1991, listen: [{apple: "290714280", title: "Young, Alive, in Love", artist: "Flipper's Guitar", year: 1990}, {apple: "72784339", title: "Groove Is in the Heart", artist: "Deee-Lite", year: 1990}, {apple: "1289104395", title: "Groove Tube", artist: "Flipper's Guitar", year: 1991}]},
    {id: "disquaires", from: 1992, to: 1994, listen: [{apple: "1484037091", title: "Sweet Soul Revue", artist: "Pizzicato Five", year: 1993}, {apple: "1758304687", title: "Boogie Back", artist: "Kenji Ozawa", year: 1994}, {apple: "1758304675", title: "Lovely", artist: "Ozawa Kenji", year: 1994}]},
    {id: "export", from: 1995, to: 1998, listen: [{apple: "948639857", title: "Good Morning World", artist: "Kahimi Karie", year: 1995}, {apple: "1484037105", title: "Baby Portable Rock", artist: "Pizzicato Five", year: 1996}, {apple: "1254008348", title: "Star Fruits Surf Rider", artist: "Cornelius", year: 1997}]},
    {id: "apres", from: 1999, to: 2009, listen: [{apple: "1590358071", title: "Drop", artist: "Cornelius", year: 2001}, {apple: "1156376017", title: "come again", artist: "m-flo", year: 2001}, {apple: "1444899739", title: "Polyrhythm", artist: "Perfume", year: 2007}]},
    {id: "aujourdhui", from: 2010, listen: [{apple: "1078710004", title: "Flamingo", artist: "Kero Kero Bonito", year: 2014}, {apple: "1843727847", title: "If You're Here", artist: "Cornelius", year: 2017}, {apple: "1859681961", title: "Loretta", artist: "Ginger Root", year: 2021}]}
  ],
  quiz: [
    {id: "chien", about: "avant", kind: "image", pic: "hachiko"},
    {id: "kei", about: "avant", kind: "choice"},
    {id: "etagere", about: "disquaires", kind: "choice"},
    {id: "singe", about: "disquaires", kind: "choice"},
    {id: "mains", about: "export", kind: "pick", pics: ["theremine", "cibo", "pavement", "burgalat"]},
    {id: "perfume", about: "apres", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
