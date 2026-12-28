/* GRUNGE : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "grunge", motif: "ondes", archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "pluie", from: 1977, to: 1985, listen: [{apple: "553598778", title: "Have Love Will Travel", artist: "The Sonics", year: 1965}, {apple: "276578848", title: "Boris", artist: "Melvins", year: 1991}]},
    {id: "subpop", from: 1986, to: 1989, listen: [{apple: "669728225", title: "About a Girl", artist: "Nirvana", year: 1989}]},
    {id: "veille", from: 1990, to: 1990, listen: [{apple: "1452788053", title: "Chloe Dancer/Crown of Thorns", artist: "Mother Love Bone", year: 1989}]},
    {id: "nevermind", from: 1991, to: 1992, listen: [{apple: "1586895442", title: "Smells Like Teen Spirit", artist: "Nirvana", year: 1991}, {apple: "425465319", title: "Alive", artist: "Pearl Jam", year: 1991}]},
    {id: "poids", from: 1993, to: 1994, listen: [{apple: "1413921237", title: "Heart-Shaped Box", artist: "Nirvana", year: 1993}, {apple: "1445732617", title: "Doll Parts", artist: "Hole", year: 1994}]},
    {id: "apres", from: 1995, to: 2009, listen: [{apple: "362133505", title: "Everlong", artist: "Foo Fighters", year: 1997}, {apple: "1497206463", title: "Nearly Lost You", artist: "Screaming Trees", year: 1992}]},
    {id: "aujourdhui", from: 2010, listen: [{apple: "1440811686", title: "Black Hole Sun", artist: "Soundgarden", year: 1994}, {apple: "425465351", title: "Black", artist: "Pearl Jam", year: 1991}]}
  ],
  quiz: [
    {id: "parking", about: "pluie", kind: "choice"},
    {id: "prix", about: "subpop", kind: "image", pic: "bleach"},
    {id: "surf", about: "veille", kind: "choice"},
    {id: "deo", about: "nevermind", kind: "choice"},
    {id: "billet", about: "poids", kind: "pick", pics: ["jam", "courtney", "weiland", "mustang"]},
    {id: "foo", about: "apres", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
