/* FADO : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "fado", motif: "eventail", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "severa", from: 1820, to: 1868, listen: [{apple: "415500463", title: "Barco Negro", artist: "Amália Rodrigues", year: 1955, late: true}, {apple: "677211440", title: "Rua do Capelão", artist: "Amália Rodrigues", year: 1957, late: true}, {apple: "688588639", title: "Maria Lisboa", artist: "Mariza", year: 2003, late: true}]},
    {id: "guitare", from: 1869, to: 1925, listen: [{apple: "1770781916", title: "A Casa da Mariquinhas", artist: "Alfredo Marceneiro", year: 1960, late: true}, {apple: "1394668457", title: "Verdes Anos", artist: "Carlos Paredes", year: 1967, late: true}, {apple: "280167473", title: "Movimento Perpétuo", artist: "Carlos Paredes", year: 1971, late: true}]},
    {id: "dictature", from: 1926, to: 1938, listen: [{apple: "158350977", title: "Fado Armandinho", artist: "Armandinho", year: 1928}, {apple: "1174986901", title: "Fado Menor", artist: "Maria Alice", year: 1929}, {apple: "1437582784", title: "Fado da Sina", artist: "Hermínia Silva", year: 1943, late: true}]},
    {id: "amalia", from: 1939, to: 1961, listen: [{apple: "341514611", title: "Ai Mouraria", artist: "Amália Rodrigues", year: 1945}, {apple: "1792435310", title: "Foi Deus", artist: "Amália Rodrigues", year: 1952}, {apple: "41826112", title: "Uma Casa Portuguesa", artist: "Amália Rodrigues", year: 1953}]},
    {id: "oeillets", from: 1962, to: 1989, listen: [{apple: "41826110", title: "Estranha Forma de Vida", artist: "Amália Rodrigues", year: 1962}, {apple: "1806612847", title: "Grândola, Vila Morena", artist: "José Afonso", year: 1971}, {apple: "1470242683", title: "Lisboa Menina e Moça", artist: "Carlos do Carmo", year: 1976}]},
    {id: "nouvelles", from: 1990, to: 2010, listen: [{apple: "696886793", title: "O Pastor", artist: "Madredeus", year: 1990}, {apple: "734801951", title: "Ó Gente da Minha Terra", artist: "Mariza", year: 2001}, {apple: "1223004183", title: "Os Búzios", artist: "Ana Moura", year: 2007}]},
    {id: "aujourdhui", from: 2011, listen: [{apple: "1666503315", title: "Meu Amor Marinheiro", artist: "Carminho", year: 2011}, {apple: "1442814539", title: "Desfado", artist: "Ana Moura", year: 2012}, {apple: "1812636468", title: "Amar Pelos Dois", artist: "Salvador Sobral", year: 2017}]}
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
