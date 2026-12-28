/* ISLANDE : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "iceland", motif: "ondes", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "sagas", from: 874, to: 1943, listen: [{apple: "1454032280", title: "Á Ferð til Breiðafjarðar Vorið 1922", artist: "Sigur Rós", year: 2001, late: true}, {apple: "606544579", title: "Rímur", artist: "Steindór Andersen", year: 2003, late: true}, {apple: "1769678167", title: "Heyr himna smiður", artist: "Árstíðir", year: 2014, late: true}]},
    {id: "base", from: 1944, to: 1979, listen: [{apple: "1626529212", title: "Vegir liggja til allra átta", artist: "Ellý Vilhjálms", year: 1962}, {apple: "1631781972", title: "If You Knew", artist: "Thor's Hammer", year: 1966}, {apple: "1631457863", title: "Spáðu í Mig", artist: "Megas", year: 1972}]},
    {id: "punk", from: 1980, to: 1992, listen: [{apple: "1624186265", title: "Ísbjarnarblús", artist: "Bubbi Morthens", year: 1980}, {apple: "41228431", title: "Birthday", artist: "The Sugarcubes", year: 1987}, {apple: "41228449", title: "Hit", artist: "The Sugarcubes", year: 1991}]},
    {id: "bjork", from: 1993, to: 2001, listen: [{apple: "1726662711", title: "Human Behaviour", artist: "Björk", year: 1993}, {apple: "1726654982", title: "Jóga", artist: "Björk", year: 1997}, {apple: "1652786755", title: "Svefn-g-englar", artist: "Sigur Rós", year: 1999}]},
    {id: "brume", from: 2002, to: 2010, listen: [{apple: "1726650250", title: "Green Grass of Tunnel", artist: "múm", year: 2002}, {apple: "697319568", title: "Hoppípolla", artist: "Sigur Rós", year: 2005}, {apple: "289405625", title: "Jungle Drum", artist: "Emilíana Torrini", year: 2008}]},
    {id: "aujourdhui", from: 2011, listen: [{apple: "1440809330", title: "Little Talks", artist: "Of Monsters and Men", year: 2011}, {apple: "1107254996", title: "Way Down We Go", artist: "Kaleo", year: 2015}, {apple: "1682357121", title: "From the Start", artist: "Laufey", year: 2023}]}
  ],
  quiz: [
    {id: "veillee", about: "sagas", kind: "choice"},
    {id: "jeudi", about: "base", kind: "choice"},
    {id: "carte", about: "punk", kind: "choice"},
    {id: "mots", about: "bjork", kind: "choice"},
    {id: "conserverie", about: "brume", kind: "image", pic: "usine"},
    {id: "joker", about: "aujourdhui", kind: "pick", pics: ["hildur", "laufey", "hatari", "asgeir"]},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
