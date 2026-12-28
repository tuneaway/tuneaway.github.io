/* CHICAGO HOUSE : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "chicagohouse", motif: "grille", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "warehouse", from: 1977, to: 1982, listen: [{apple: "1438755016", title: "Let No Man Put Asunder", artist: "First Choice", year: 1977}, {apple: "977003823", title: "Disco Circus", artist: "Martin Circus", year: 1979}, {apple: "1442115705", title: "Love Sensation", artist: "Loleatta Holloway", year: 1980}]},
    {id: "maison", from: 1983, to: 1985, listen: [{apple: "23616540", title: "On and On", artist: "Jesse Saunders", year: 1984}, {apple: "353724892", title: "Funk U Up", artist: "Jesse Saunders", year: 1984}, {apple: "354662023", title: "Music Is the Key", artist: "J.M. Silk", year: 1985}]},
    {id: "jack", from: 1986, to: 1987, listen: [{apple: "1601915657", title: "Move Your Body", artist: "Marshall Jefferson", year: 1986}, {apple: "1803241947", title: "Can You Feel It", artist: "Mr. Fingers", year: 1986}, {apple: "1601915277", title: "Your Love", artist: "Frankie Knuckles", year: 1987}]},
    {id: "acid", from: 1988, to: 1989, listen: [{apple: "885922991", title: "Acid Tracks", artist: "Phuture", year: 1987, late: true}, {apple: "304962874", title: "That's the Way Love Is", artist: "Ten City", year: 1989}, {apple: "1450903033", title: "French Kiss", artist: "Lil Louis", year: 1989}]},
    {id: "quatrevingtdix", from: 1990, to: 1999, listen: [{apple: "1443855501", title: "Gypsy Woman", artist: "Crystal Waters", year: 1991}, {apple: "60736191", title: "Percolator", artist: "Cajmere", year: 1992}, {apple: "301002607", title: "Show Me Love", artist: "Robin S.", year: 1992}]},
    {id: "footwork", from: 2000, to: 2014, listen: [{apple: "1046239888", title: "Footworkin on Air", artist: "Traxman", year: 2012}, {apple: "1456187633", title: "Feelin", artist: "DJ Rashad", year: 2013}, {apple: "1783190660", title: "Let It Go", artist: "DJ Rashad", year: 2013}]},
    {id: "aujourdhui", from: 2015, listen: [{apple: "1636790511", title: "Break My Soul", artist: "Beyoncé", year: 2022}, {apple: "1630230657", title: "Massive", artist: "Drake", year: 2022}, {apple: "1620692742", title: "Around the Sun", artist: "Mr. Fingers", year: 2022}]}
  ],
  quiz: [
    {id: "mot", about: "warehouse", kind: "choice"},
    {id: "stade", about: "warehouse", kind: "image", pic: "stade"},
    {id: "poste", about: "jack", kind: "choice"},
    {id: "fois", about: "acid", kind: "choice"},
    {id: "cafe", about: "quatrevingtdix", kind: "choice"},
    {id: "rue", about: "footwork", kind: "pick", pics: ["rue", "rashad", "mighty", "spring"]},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
