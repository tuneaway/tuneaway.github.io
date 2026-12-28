/* FUNK : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "funk", motif: "grille", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "one", from: 1964, to: 1969, listen: [{apple: "1426968396", title: "Cold Sweat", artist: "James Brown", year: 1967}, {apple: "59401193", title: "Cissy Strut", artist: "The Meters", year: 1969}, {apple: "1794699341", title: "Thank You (Falettinme Be Mice Elf Agin)", artist: "Sly & The Family Stone", year: 1969}]},
    {id: "famille", from: 1970, to: 1974, listen: [{apple: "480350370", title: "Maggot Brain", artist: "Funkadelic", year: 1971}, {apple: "1440808985", title: "Superstition", artist: "Stevie Wonder", year: 1972}, {apple: "1442286486", title: "Jungle Boogie", artist: "Kool & The Gang", year: 1973}]},
    {id: "vaisseau", from: 1975, to: 1979, listen: [{apple: "1440838031", title: "Give Up the Funk (Tear the Roof off the Sucker)", artist: "Parliament", year: 1976}, {apple: "1456446747", title: "September", artist: "Earth, Wind & Fire", year: 1978}, {apple: "300994538", title: "Good Times", artist: "CHIC", year: 1979}]},
    {id: "machines", from: 1980, to: 1989, listen: [{apple: "1375524844", title: "More Bounce to the Ounce", artist: "Zapp", year: 1980}, {apple: "1452870594", title: "Super Freak", artist: "Rick James", year: 1981}, {apple: "260336471", title: "Kiss", artist: "Prince", year: 1986}]},
    {id: "echantillon", from: 1990, to: 2003, listen: [{apple: "945581838", title: "Give It Away", artist: "Red Hot Chili Peppers", year: 1991}, {apple: "1683195629", title: "Nuthin' But a \"G\" Thang", artist: "Dr. Dre", year: 1992}, {apple: "1479062292", title: "Virtual Insanity", artist: "Jamiroquai", year: 1996}]},
    {id: "aujourdhui", from: 2004, listen: [{apple: "943946671", title: "Uptown Funk (feat. Bruno Mars)", artist: "Mark Ronson", year: 2014}, {apple: "1197789431", title: "Them Changes", artist: "Thundercat", year: 2015}, {apple: "1611637863", title: "Fly As Me", artist: "Silk Sonic", year: 2021}]}
  ],
  quiz: [
    {id: "un", about: "one", kind: "choice"},
    {id: "slap", about: "famille", kind: "choice"},
    {id: "mothership", about: "vaisseau", kind: "choice"},
    {id: "lm1", about: "machines", kind: "image", pic: "linn"},
    {id: "maceo", about: "echantillon", kind: "pick", pics: ["maceo", "wesley", "living", "peppers"]},
    {id: "silence", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
