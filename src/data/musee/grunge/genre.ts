/* GRUNGE : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "grunge", motif: "ondes", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "pluie", from: 1977, to: 1985, listen: [{apple: "135132647", title: "Hey Hey, My My (Into the Black)", artist: "Neil Young", year: 1979}, {apple: "1031831707", title: "Youth of America", artist: "Wipers", year: 1981}, {apple: "117618576", title: "My War", artist: "Black Flag", year: 1984}]},
    {id: "subpop", from: 1986, to: 1989, listen: [{apple: "723132752", title: "Hunted Down", artist: "Soundgarden", year: 1987}, {apple: "669728225", title: "About a Girl", artist: "Nirvana", year: 1989}, {apple: "3243412", title: "Here Comes Sickness", artist: "Mudhoney", year: 1989}]},
    {id: "veille", from: 1990, to: 1990, listen: [{apple: "1452787816", title: "Stardog Champion", artist: "Mother Love Bone", year: 1990}, {apple: "1434917069", title: "Sliver", artist: "Nirvana", year: 1990}, {apple: "217358876", title: "We Die Young", artist: "Alice In Chains", year: 1990}]},
    {id: "nevermind", from: 1991, to: 1992, listen: [{apple: "1586895442", title: "Smells Like Teen Spirit", artist: "Nirvana", year: 1991}, {apple: "425465319", title: "Alive", artist: "Pearl Jam", year: 1991}, {apple: "1440657642", title: "Hunger Strike", artist: "Temple of the Dog", year: 1991}]},
    {id: "poids", from: 1993, to: 1994, listen: [{apple: "1413921237", title: "Heart-Shaped Box", artist: "Nirvana", year: 1993}, {apple: "1445732617", title: "Doll Parts", artist: "Hole", year: 1994}, {apple: "1440811686", title: "Black Hole Sun", artist: "Soundgarden", year: 1994}]},
    {id: "apres", from: 1995, to: 2009, listen: [{apple: "993823473", title: "River of Deceit", artist: "Mad Season", year: 1995}, {apple: "362133505", title: "Everlong", artist: "Foo Fighters", year: 1997}, {apple: "1413920646", title: "You Know You're Right", artist: "Nirvana", year: 2002}]},
    {id: "aujourdhui", from: 2010, listen: [{apple: "1751194765", title: "Stone", artist: "Alice In Chains", year: 2013}, {apple: "1440820465", title: "Sirens", artist: "Pearl Jam", year: 2013}, {apple: "1738104079", title: "Dark Matter", artist: "Pearl Jam", year: 2024}]}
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
