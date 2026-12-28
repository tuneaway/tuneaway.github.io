/* UK GARAGE : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "ukgarage", motif: "grille", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "basse", from: 1948, to: 1991, listen: [{apple: "460530161", title: "London Is the Place for Me", artist: "Lord Kitchener", year: 1951}, {apple: "6819735894", title: "Voodoo Ray", artist: "A Guy Called Gerald", year: 1988}, {apple: "724454303", title: "Back to Life (However Do You Want Me)", artist: "Soul II Soul", year: 1989}]},
    {id: "jungle", from: 1992, to: 1996, listen: [{apple: "119731429", title: "Renegade Snares", artist: "Omni Trio", year: 1993}, {apple: "1420032789", title: "Inner City Life", artist: "Goldie", year: 1994}, {apple: "486068250", title: "Incredible", artist: "M-Beat", year: 1994}]},
    {id: "twostep", from: 1997, to: 2001, listen: [{apple: "1744623901", title: "Re-Rewind (feat. Craig David)", artist: "Artful Dodger", year: 1999}, {apple: "1207938117", title: "Fill Me In", artist: "Craig David", year: 2000}, {apple: "1458134056", title: "21 Seconds", artist: "So Solid Crew", year: 2001}]},
    {id: "grime", from: 2002, to: 2009, listen: [{apple: "63836745", title: "Has It Come to This?", artist: "The Streets", year: 2002}, {apple: "7059180", title: "I Luv U", artist: "Dizzee Rascal", year: 2003}, {apple: "1790764001", title: "Midnight Request Line", artist: "Skream", year: 2005}]},
    {id: "retour", from: 2010, to: 2016, listen: [{apple: "398436813", title: "Katy on a Mission", artist: "Katy B", year: 2010}, {apple: "1435302859", title: "Latch (feat. Sam Smith)", artist: "Disclosure", year: 2012}, {apple: "1168849332", title: "Shutdown", artist: "Skepta", year: 2015}]},
    {id: "aujourdhui", from: 2017, listen: [{apple: "1847354622", title: "Vossi Bop", artist: "Stormzy", year: 2019}, {apple: "1571157966", title: "Pain", artist: "PinkPantheress", year: 2021}, {apple: "1835053797", title: "Jungle", artist: "Fred again..", year: 2022}]}
  ],
  quiz: [
    {id: "salon", about: "basse", kind: "choice"},
    {id: "amen", about: "jungle", kind: "choice"},
    {id: "pas", about: "twostep", kind: "choice"},
    {id: "secondes", about: "twostep", kind: "choice"},
    {id: "console", about: "grime", kind: "image", pic: "console"},
    {id: "bowie", about: "retour", kind: "pick", pics: ["skepta", "katy", "jamie", "sbtrkt"]},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
