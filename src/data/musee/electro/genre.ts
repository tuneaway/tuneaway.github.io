/* ÉLECTRO / SYNTHPOP : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "electro", motif: "ondes", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "pionniers", from: 1913, to: 1959, listen: [{apple: "670099512", title: "Étude aux chemins de fer", artist: "Pierre Schaeffer", year: 1948}, {apple: "670100388", title: "Voile d'Orphée", artist: "Pierre Henry", year: 1953}, {apple: "502971089", title: "Main Titles - Overture", artist: "Louis and Bebe Barron", year: 1956}]},
    {id: "synthes", from: 1960, to: 1979, listen: [{apple: "1719812575", title: "Oxygène, Pt. 4", artist: "Jean-Michel Jarre", year: 1976}, {apple: "1442959426", title: "I Feel Love", artist: "Donna Summer", year: 1977}, {apple: "693113326", title: "Das Model", artist: "Kraftwerk", year: 1978}]},
    {id: "house", from: 1980, to: 1987, listen: [{apple: "1604623462", title: "Planet Rock", artist: "Afrika Bambaataa", year: 1982}, {apple: "439593497", title: "Blue Monday", artist: "New Order", year: 1983}, {apple: "1601915657", title: "Move Your Body", artist: "Marshall Jefferson", year: 1986}]},
    {id: "rave", from: 1988, to: 1994, listen: [{apple: "6819735894", title: "Voodoo Ray", artist: "A Guy Called Gerald", year: 1988}, {apple: "1136814255", title: "Out of Space", artist: "The Prodigy", year: 1992}, {apple: "1806053645", title: "Halcyon + On + On", artist: "Orbital", year: 1993}]},
    {id: "stades", from: 1995, to: 2009, listen: [{apple: "724466700", title: "Teardrop", artist: "Massive Attack", year: 1998}, {apple: "714174441", title: "Hey Boy Hey Girl", artist: "The Chemical Brothers", year: 1999}, {apple: "697195462", title: "One More Time", artist: "Daft Punk", year: 2000}]},
    {id: "aujourdhui", from: 2010, listen: [{apple: "434543347", title: "Scary Monsters and Nice Sprites", artist: "Skrillex", year: 2010}, {apple: "1440787349", title: "Levels", artist: "Avicii", year: 2011}, {apple: "1706358880", title: "(It Goes Like) Nanana", artist: "Peggy Gou", year: 2023}]}
  ],
  quiz: [
    {id: "air", about: "pionniers", kind: "image", pic: "clara"},
    {id: "bach", about: "synthes", kind: "choice"},
    {id: "rate", about: "house", kind: "image", pic: "tb303"},
    {id: "mur", about: "rave", kind: "choice"},
    {id: "centrale", about: "stades", kind: "choice"},
    {id: "main", about: "aujourdhui", kind: "pick", pics: ["coffee", "guetta", "skrillex", "jamie"]},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
