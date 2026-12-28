/* AMAPIANO : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "amapiano", motif: "grille", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "racines", from: 1990, to: 2011, listen: [{apple: "1695775885", title: "It's About Time", artist: "Boom Shaka", year: 1993}, {apple: "724904387", title: "Nkalakatha", artist: "Mandoza", year: 2000}, {apple: "285585169", title: "Township Funk", artist: "DJ Mujava", year: 2008}]},
    {id: "townships", from: 2012, to: 2016, listen: [{apple: "1690056713", title: "Khona", artist: "Mafikizolo", year: 2013}, {apple: "1140261675", title: "We Dance Again", artist: "Black Coffee", year: 2015}, {apple: "1068092860", title: "Ngud'", artist: "Kwesta", year: 2016}]},
    {id: "tambour", from: 2017, to: 2019, listen: [{apple: "1478001102", title: "Akulaleki", artist: "Samthing Soweto", year: 2019}, {apple: "1680877972", title: "Lorch", artist: "Kabza De Small", year: 2019}, {apple: "1483225542", title: "Love You Tonight", artist: "MFR Souls", year: 2019}]},
    {id: "confinement", from: 2020, to: 2021, listen: [{apple: "1680728759", title: "Sponono", artist: "Kabza De Small", year: 2020}, {apple: "1585843153", title: "Abalele", artist: "Kabza De Small", year: 2021}, {apple: "1590848587", title: "Adiwele", artist: "Young Stunna", year: 2021}]},
    {id: "monde", from: 2022, to: 2023, listen: [{apple: "1639130924", title: "Tanzania", artist: "Uncle Waffles", year: 2022}, {apple: "1681754831", title: "Mnike", artist: "Tyler ICU", year: 2023}, {apple: "1699082734", title: "Water", artist: "Tyla", year: 2023}]},
    {id: "aujourdhui", from: 2024, listen: [{apple: "1741824557", title: "Tshwala Bam", artist: "TitoM", year: 2024}, {apple: "1717680441", title: "Jump", artist: "Tyla", year: 2024}, {apple: "1772394889", title: "PUSH 2 START", artist: "Tyla", year: 2024}]}
  ],
  quiz: [
    {id: "house", about: "racines", kind: "choice"},
    {id: "mot", about: "townships", kind: "choice"},
    {id: "bois", about: "tambour", kind: "image", pic: "fente"},
    {id: "foot", about: "confinement", kind: "pick", pics: ["focalistic", "davido", "riky", "affiche"]},
    {id: "remplace", about: "monde", kind: "choice"},
    {id: "prix", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
