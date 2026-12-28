/* REGGAE : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "reggae", motif: "ondes", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "ska", from: 1948, to: 1965, listen: [{apple: "1487983388", title: "Simmer Down", artist: "The Wailers", year: 1963}, {apple: "1443334806", title: "My Boy Lollipop", artist: "Millie Small", year: 1964}, {apple: "631151960", title: "Guns of Navarone", artist: "The Skatalites", year: 1964}]},
    {id: "rocksteady", from: 1966, to: 1971, listen: [{apple: "150372695", title: "Rock Steady", artist: "Alton Ellis", year: 1967}, {apple: "1442877127", title: "54-46 Was My Number", artist: "Toots & The Maytals", year: 1968}, {apple: "414881571", title: "Israelites", artist: "Desmond Dekker", year: 1968}]},
    {id: "roots", from: 1972, to: 1976, listen: [{apple: "1535475648", title: "The Harder They Come", artist: "Jimmy Cliff", year: 1972}, {apple: "1440861526", title: "No Woman, No Cry", artist: "Bob Marley & The Wailers", year: 1974}, {apple: "1436091624", title: "Marcus Garvey", artist: "Burning Spear", year: 1975}]},
    {id: "monde", from: 1977, to: 1984, listen: [{apple: "1469576116", title: "Jamming", artist: "Bob Marley & The Wailers", year: 1977}, {apple: "957490896", title: "Brigadier Sabari", artist: "Alpha Blondy", year: 1982}, {apple: "1799638137", title: "Bam Bam", artist: "Sister Nancy", year: 1982}]},
    {id: "dancehall", from: 1985, to: 1999, listen: [{apple: "383364324", title: "Under Me Sleng Teng", artist: "Wayne Smith", year: 1985}, {apple: "1440921938", title: "Murder She Wrote", artist: "Chaka Demus & Pliers", year: 1992}, {apple: "1443856325", title: "Untold Stories", artist: "Buju Banton", year: 1995}]},
    {id: "aujourdhui", from: 2000, listen: [{apple: "1652782418", title: "Get Busy", artist: "Sean Paul", year: 2002}, {apple: "1440723209", title: "Welcome to Jamrock", artist: "Damian \"Jr. Gong\" Marley", year: 2005}, {apple: "1712950232", title: "Toast", artist: "Koffee", year: 2018}]}
  ],
  quiz: [
    {id: "sound", about: "ska", kind: "choice"},
    {id: "mot", about: "rocksteady", kind: "pick", pics: ["toots", "dekker", "cliff", "buster"]},
    {id: "dub", about: "roots", kind: "choice"},
    {id: "mains", about: "monde", kind: "choice"},
    {id: "casio", about: "dancehall", kind: "choice"},
    {id: "koffee", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
