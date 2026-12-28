/* AUSTRALIE : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "outback", motif: "grille", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "wild", from: 1956, to: 1972, listen: [{apple: "213542749", title: "Wild One", artist: "Johnny O'Keefe", year: 1958}, {apple: "373348438", title: "Royal Telephone", artist: "Jimmy Little", year: 1963}, {apple: "1440508809", title: "Friday on My Mind", artist: "The Easybeats", year: 1966}]},
    {id: "pub", from: 1973, to: 1982, listen: [{apple: "574124819", title: "It's a Long Way to the Top (If You Wanna Rock 'n' Roll)", artist: "AC/DC", year: 1975}, {apple: "1778358691", title: "(I'm) Stranded", artist: "The Saints", year: 1976}, {apple: "1443225779", title: "Khe Sanh", artist: "Cold Chisel", year: 1978}]},
    {id: "melbourne", from: 1983, to: 1989, listen: [{apple: "1440823110", title: "Don't Dream It's Over", artist: "Crowded House", year: 1986}, {apple: "288955173", title: "Beds Are Burning", artist: "Midnight Oil", year: 1987}, {apple: "1525580739", title: "The Mercy Seat", artist: "Nick Cave & The Bad Seeds", year: 1988}]},
    {id: "voix", from: 1990, to: 1999, listen: [{apple: "213585983", title: "Took the Children Away", artist: "Archie Roach", year: 1990}, {apple: "1641094121", title: "Treaty", artist: "Yothu Yindi", year: 1991}, {apple: "193023048", title: "Tomorrow", artist: "Silverchair", year: 1994}]},
    {id: "garage", from: 2000, to: 2009, listen: [{apple: "1558003296", title: "Since I Left You", artist: "The Avalanches", year: 2000}, {apple: "1778048261", title: "Are You Gonna Be My Girl", artist: "Jet", year: 2003}, {apple: "1537933617", title: "Wiyathul", artist: "Gurrumul", year: 2008}]},
    {id: "aujourdhui", from: 2010, listen: [{apple: "1440838060", title: "Let It Happen", artist: "Tame Impala", year: 2015}, {apple: "1657717660", title: "Pedestrian at Best", artist: "Courtney Barnett", year: 2015}, {apple: "1291502703", title: "Marryuna", artist: "Baker Boy", year: 2017}]}
  ],
  quiz: [
    {id: "foyer", about: "wild", kind: "choice"},
    {id: "uniforme", about: "pub", kind: "image", pic: "uniforme"},
    {id: "desert", about: "melbourne", kind: "choice"},
    {id: "mot", about: "voix", kind: "choice"},
    {id: "langue", about: "garage", kind: "pick", pics: ["gurrumul", "wolf", "drones", "grinder"]},
    {id: "cinq", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
