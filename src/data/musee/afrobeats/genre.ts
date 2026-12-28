/* AFROBEATS : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "afrobeats", motif: "ondes", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "racines", from: 1965, to: 1997, listen: [{apple: "559710302", title: "Zombie", artist: "Fela Kuti", year: 1976}, {apple: "1631642983", title: "Ja Funmi", artist: "King Sunny Adé", year: 1982}, {apple: "1520053113", title: "Send Down the Rain", artist: "Majek Fashek", year: 1988}]},
    {id: "naissance", from: 1998, to: 2007, listen: [{apple: "1776205806", title: "African Queen", artist: "2Baba", year: 2004}, {apple: "1616502731", title: "Bizzy Body", artist: "P-Square", year: 2005}, {apple: "1616496565", title: "Do Me", artist: "P-Square", year: 2007}]},
    {id: "azonto", from: 2008, to: 2013, listen: [{apple: "1616506567", title: "Chop My Money", artist: "P-Square", year: 2011}, {apple: "6775771099", title: "Oliver Twist", artist: "D'banj", year: 2012}, {apple: "1443112779", title: "Antenna", artist: "Fuse ODG", year: 2013}]},
    {id: "etoiles", from: 2014, to: 2017, listen: [{apple: "1627800107", title: "Ojuelegba", artist: "Wizkid", year: 2014}, {apple: "1188068892", title: "Pana", artist: "Tekno", year: 2016}, {apple: "1243164657", title: "Fall", artist: "Davido", year: 2017}]},
    {id: "geant", from: 2018, to: 2020, listen: [{apple: "1471446273", title: "On the Low", artist: "Burna Boy", year: 2018}, {apple: "1471034860", title: "Joro", artist: "Wizkid", year: 2019}, {apple: "1479694296", title: "Dumebi", artist: "Rema", year: 2019}]},
    {id: "aujourdhui", from: 2021, listen: [{apple: "1614063459", title: "Calm Down", artist: "Rema", year: 2022}, {apple: "1623677811", title: "Last Last", artist: "Burna Boy", year: 2022}, {apple: "1675381085", title: "Rush", artist: "Ayra Starr", year: 2022}]}
  ],
  quiz: [
    {id: "lettre", about: "racines", kind: "image", pic: "fela"},
    {id: "clip", about: "naissance", kind: "choice"},
    {id: "gestes", about: "azonto", kind: "choice"},
    {id: "yoruba", about: "etoiles", kind: "pick", pics: ["olamide", "davido", "tiwa", "skepta"]},
    {id: "affiche", about: "geant", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
