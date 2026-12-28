/* ZOUK : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "zouk", motif: "eventail", archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "biguine", from: 1902, to: 1954, listen: [{apple: "250901221", title: "Sepent maigre", artist: "Alexandre Stellio", year: 1929}]},
    {id: "tambours", from: 1955, to: 1978, listen: [{apple: "1718054022", title: "Aki Yaka", artist: "Exile One", year: 1974}]},
    {id: "kassav", from: 1979, to: 1984, listen: [{apple: "1175000386", title: "Zouk-la sé sèl médikaman nou ni", artist: "Kassav'", year: 1984}]},
    {id: "zenith", from: 1985, to: 1989, listen: [{apple: "525382459", title: "Maldòn", artist: "Zouk Machine", year: 1989}, {apple: "1043595424", title: "Kolé Séré", artist: "Jocelyne Béroard", year: 1986}]},
    {id: "voyage", from: 1990, to: 2012, listen: [{apple: "1337878126", title: "La klé", artist: "Édith Lefel", year: 1988}, {apple: "980124856", title: "Ancrée à ton port", artist: "Fanny J", year: 2008}]},
    {id: "aujourdhui", from: 2013, listen: [{apple: "1439806289", title: "Djadja", artist: "Aya Nakamura", year: 2018}]}
  ],
  quiz: [
    {id: "volcan", about: "biguine", kind: "choice"},
    {id: "ka", about: "tambours", kind: "image", pic: "danseuse"},
    {id: "nom", about: "kassav", kind: "choice"},
    {id: "maldon", about: "zenith", kind: "choice"},
    {id: "angola", about: "voyage", kind: "choice"},
    {id: "jo", about: "aujourdhui", kind: "pick", pics: ["aya", "theodora", "beroard3", "ouidah"]},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
