/* FADO : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "fado", motif: "eventail", archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "severa", from: 1820, to: 1868, listen: [{apple: "415500463", title: "Barco Negro", artist: "Amália Rodrigues", year: 1955}, {apple: "6809568329", title: "Canção do Mar", artist: "Dulce Pontes", year: 1993}]},
    {id: "guitare", from: 1869, to: 1925, listen: [{apple: "1394668457", title: "Verdes Anos", artist: "Carlos Paredes", year: 1967}, {apple: "1770781916", title: "A Casa da Mariquinhas", artist: "Alfredo Marceneiro", year: 1960}]},
    {id: "dictature", from: 1926, to: 1938, listen: [{apple: "1394725340", title: "O Leilão da Casa da Mariquinhas", artist: "Alfredo Marceneiro", year: 1961}, {apple: "1437582784", title: "Fado da Sina", artist: "Hermínia Silva", year: 1943}]},
    {id: "amalia", from: 1939, to: 1961, listen: [{apple: "41826112", title: "Uma Casa Portuguesa", artist: "Amália Rodrigues", year: 1953}, {apple: "41826110", title: "Estranha Forma de Vida", artist: "Amália Rodrigues", year: 1962}]},
    {id: "oeillets", from: 1962, to: 1989, listen: [{apple: "1806612847", title: "Grândola, Vila Morena", artist: "José Afonso", year: 1971}, {apple: "1470242683", title: "Lisboa Menina e Moça", artist: "Carlos do Carmo", year: 1976}]},
    {id: "nouvelles", from: 1990, to: 2010, listen: [{apple: "734801951", title: "Ó Gente da Minha Terra", artist: "Mariza", year: 2001}, {apple: "1223004183", title: "Os Búzios", artist: "Ana Moura", year: 2007}]},
    {id: "aujourdhui", from: 2011, listen: [{apple: "1812636468", title: "Amar Pelos Dois", artist: "Salvador Sobral", year: 2017}, {apple: "1442814539", title: "Desfado", artist: "Ana Moura", year: 2012}]}
  ],
  quiz: [
    {id: "mot", about: "severa", kind: "choice"},
    {id: "guitare", about: "guitare", kind: "image", pic: "guitares"},
    {id: "carte", about: "dictature", kind: "choice"},
    {id: "fruits", about: "amalia", kind: "choice"},
    {id: "signal", about: "oeillets", kind: "choice"},
    {id: "mouraria", about: "nouvelles", kind: "pick", pics: ["mariza", "camane", "moura", "pontes"]},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
