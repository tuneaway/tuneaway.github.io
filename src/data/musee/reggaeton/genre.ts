/* REGGAETON : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "reggaeton", motif: "ondes", archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "panama", from: 1985, to: 1992, listen: [{apple: "254578235", title: "Te Ves Buena", artist: "El General", year: 1991}, {apple: "309083053", title: "Dem Bow", artist: "Shabba Ranks", year: 1991}]},
    {id: "underground", from: 1993, to: 2001, listen: [{apple: "317400915", title: "La Recta Final", artist: "Vico C", year: 1990}, {apple: "1293625635", title: "Quiero Bailar", artist: "Ivy Queen", year: 2003}]},
    {id: "gasolina", from: 2002, to: 2006, listen: [{apple: "1786000124", title: "Gasolina", artist: "Daddy Yankee", year: 2004}, {apple: "1467968652", title: "Dile", artist: "Don Omar", year: 2003}]},
    {id: "medellin", from: 2007, to: 2015, listen: [{apple: "1440835180", title: "Ginza", artist: "J Balvin", year: 2015}, {apple: "1063577679", title: "El Perdón", artist: "Nicky Jam & Enrique Iglesias", year: 2015}]},
    {id: "despacito", from: 2016, to: 2019, listen: [{apple: "1447401620", title: "Despacito", artist: "Luis Fonsi", year: 2017}, {apple: "1248364550", title: "Mi Gente", artist: "J Balvin", year: 2017}]},
    {id: "aujourdhui", from: 2020, listen: [{apple: "1619425410", title: "Provenza", artist: "KAROL G", year: 2022}]}
  ],
  quiz: [
    {id: "canal", about: "panama", kind: "image", pic: "canal"},
    {id: "police", about: "underground", kind: "choice"},
    {id: "harvard", about: "gasolina", kind: "choice"},
    {id: "second", about: "medellin", kind: "pick", pics: ["nicky", "balvin", "maluma", "planb"]},
    {id: "semaines", about: "despacito", kind: "choice"},
    {id: "crapaud", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
