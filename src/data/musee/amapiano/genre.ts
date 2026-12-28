/* AMAPIANO : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "amapiano", motif: "grille", archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "racines", from: 1990, to: 2011, listen: [{apple: "724904387", title: "Nkalakatha", artist: "Mandoza", year: 2000}, {apple: "285585169", title: "Township Funk", artist: "DJ Mujava", year: 2008}]},
    {id: "townships", from: 2012, to: 2016, listen: [{apple: "1068092860", title: "Ngud'", artist: "Kwesta", year: 2016}]},
    {id: "tambour", from: 2017, to: 2019, listen: [{apple: "1478001102", title: "Akulaleki", artist: "Samthing Soweto", year: 2019}, {apple: "1680728759", title: "Sponono", artist: "Kabza De Small", year: 2020}]},
    {id: "confinement", from: 2020, to: 2021},
    {id: "monde", from: 2022, to: 2023, listen: [{apple: "1639130924", title: "Tanzania", artist: "Uncle Waffles", year: 2022}, {apple: "1681754831", title: "Mnike", artist: "Tyler ICU", year: 2023}]},
    {id: "aujourdhui", from: 2024, listen: [{apple: "1699082734", title: "Water", artist: "Tyla", year: 2023}, {apple: "1639089705", title: "Amukelani", artist: "Kelvin Momo", year: 2021}]}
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
