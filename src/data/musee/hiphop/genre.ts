/* HIP-HOP : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "hiphop", motif: "grille", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "bronx", from: 1973, to: 1978, listen: [{apple: "781204156", title: "Apache", artist: "Incredible Bongo Band", year: 1973}, {apple: "1444080149", title: "Funky President", artist: "James Brown", year: 1974}, {apple: "1404206038", title: "Take Me to the Mardi Gras", artist: "Bob James", year: 1975}]},
    {id: "disque", from: 1979, to: 1985, listen: [{apple: "1709475425", title: "Rapper's Delight", artist: "The Sugarhill Gang", year: 1979}, {apple: "309789866", title: "The Breaks", artist: "Kurtis Blow", year: 1980}, {apple: "1439469092", title: "The Message", artist: "Grandmaster Flash and the Furious Five", year: 1982}]},
    {id: "agedor", from: 1986, to: 1991, listen: [{apple: "254344996", title: "Walk This Way", artist: "Run-DMC et Aerosmith", year: 1986}, {apple: "1440841589", title: "Paid in Full", artist: "Eric B. et Rakim", year: 1987}, {apple: "1440838444", title: "Fight the Power", artist: "Public Enemy", year: 1989}]},
    {id: "cotes", from: 1992, to: 1997, listen: [{apple: "856131732", title: "N.Y. State of Mind", artist: "Nas", year: 1994}, {apple: "204669680", title: "Juicy", artist: "The Notorious B.I.G.", year: 1994}, {apple: "698793165", title: "L'École du micro d'argent", artist: "IAM", year: 1997}]},
    {id: "monde", from: 1998, to: 2007, listen: [{apple: "1276760748", title: "Doo Wop (That Thing)", artist: "Lauryn Hill", year: 1998}, {apple: "1440903439", title: "Lose Yourself", artist: "Eminem", year: 2002}, {apple: "1774799818", title: "Hey Ya!", artist: "OutKast", year: 2003}]},
    {id: "ecrans", from: 2008, to: 2016, listen: [{apple: "1442518006", title: "Day 'n' Nite", artist: "Kid Cudi", year: 2008}, {apple: "1048964883", title: "Le monde ou rien", artist: "PNL", year: 2015}, {apple: "1440871886", title: "Alright", artist: "Kendrick Lamar", year: 2015}]},
    {id: "aujourdhui", from: 2017, listen: [{apple: "1440907873", title: "HUMBLE.", artist: "Kendrick Lamar", year: 2017}, {apple: "1561184461", title: "Point and Kill", artist: "Little Simz", year: 2021}, {apple: "1781353929", title: "Not Like Us", artist: "Kendrick Lamar", year: 2024}]}
  ],
  quiz: [
    {id: "break", about: "bronx", kind: "choice"},
    {id: "machine", about: "disque", kind: "image", pic: "tr808"},
    {id: "sample", about: "agedor", kind: "choice"},
    {id: "illmatic", about: "cotes", kind: "pick", pics: ["nas", "solaar", "ericb", "orelsan"]},
    {id: "grammy", about: "monde", kind: "choice"},
    {id: "pnl", about: "ecrans", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
