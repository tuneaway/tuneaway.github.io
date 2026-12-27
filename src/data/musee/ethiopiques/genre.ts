/* ÉTHIOPIQUES : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "ethiopiques", motif: "eventail", archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "empire", from: 1896, to: 1940, listen: [{apple: "1653156551", title: "The Homeless Wanderer", artist: "Emahoy Tsegué-Maryam Guèbrou", year: 1963}]},
    {id: "swinging", from: 1941, to: 1962, listen: [{apple: "78952536", title: "Antchi Hoye", artist: "Getatchew Mekurya", year: 1972}, {apple: "1451136135", title: "Sigibgib Joro Tebi", artist: "Tilahun Gessesse", year: 1970}]},
    {id: "azmari", from: 1963, to: 1973, listen: [{apple: "1452199948", title: "Yèkèrmo Sèw", artist: "Mulatu Astatke", year: 1972}, {apple: "78934705", title: "Erè Mèla Mèla", artist: "Mahmoud Ahmed", year: 1975}]},
    {id: "derg", from: 1974, to: 1996, listen: [{apple: "918253071", title: "Musicawi Silt", artist: "Hailu Mergia & The Walias", year: 1977}, {apple: "656694410", title: "Shemonmuanaye", artist: "Hailu Mergia", year: 1985}]},
    {id: "collection", from: 1997, to: 2008, listen: [{apple: "1452199554", title: "Yègellé Tezeta", artist: "Mulatu Astatke", year: 1974}, {apple: "1733114652", title: "Ethiopia Hagere", artist: "Getatchew Mekurya & The Ex", year: 2006}]},
    {id: "aujourdhui", from: 2009, listen: [{apple: "1493975969", title: "Yene Mircha", artist: "Hailu Mergia", year: 2020}, {apple: "1189068712", title: "Enkèn Yèlélèbesh", artist: "Akalé Wubé & Girma Bèyènè", year: 2017}]}
  ],
  quiz: [
    {id: "orphelins", about: "empire", kind: "image", pic: "enfants"},
    {id: "cri", about: "swinging", kind: "choice"},
    {id: "ingenieur", about: "azmari", kind: "pick", pics: ["mulatu", "alemayehu", "mahmoud", "ellington"]},
    {id: "nuit", about: "derg", kind: "choice"},
    {id: "film", about: "collection", kind: "choice"},
    {id: "taxi", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
