/* SAMBA : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "samba", motif: "eventail", archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "ciata", from: 1870, to: 1922, listen: [{apple: "713644326", title: "Carinhoso", artist: "Pixinguinha", year: 1928}]},
    {id: "estacio", from: 1923, to: 1937, listen: [{apple: "1463465761", title: "Com que Roupa?", artist: "Noel Rosa", year: 1930}, {apple: "1460624638", title: "Conversa de Botequim", artist: "Noel Rosa", year: 1935}]},
    {id: "radio", from: 1938, to: 1955, listen: [{apple: "602390070", title: "O Que É Que a Baiana Tem?", artist: "Carmen Miranda", year: 1939}]},
    {id: "zicartola", from: 1956, to: 1966, listen: [{apple: "1444043177", title: "As Rosas Não Falam", artist: "Cartola", year: 1976}, {apple: "1439820368", title: "Juízo Final", artist: "Nelson Cavaquinho", year: 1973}]},
    {id: "voix", from: 1967, to: 1977, listen: [{apple: "1442582588", title: "O Mar Serenou", artist: "Clara Nunes", year: 1975}, {apple: "567939577", title: "Casa de Bamba", artist: "Martinho da Vila", year: 1969}]},
    {id: "pagode", from: 1978, to: 1999, listen: [{apple: "496619249", title: "Vou Festejar", artist: "Beth Carvalho", year: 1978}, {apple: "1403584741", title: "Deixa a Vida Me Levar", artist: "Zeca Pagodinho", year: 2002}]},
    {id: "aujourdhui", from: 2000, listen: [{apple: "1677842974", title: "Mulher do Fim do Mundo", artist: "Elza Soares", year: 2015}, {apple: "1628676707", title: "Burguesinha", artist: "Seu Jorge", year: 2007}]}
  ],
  quiz: [
    {id: "cour", about: "ciata", kind: "choice"},
    {id: "ecole", about: "estacio", kind: "choice"},
    {id: "fruits", about: "radio", kind: "image", pic: "carmen"},
    {id: "laveur", about: "zicartola", kind: "choice"},
    {id: "planete", about: "voix", kind: "pick", pics: ["clara", "elza", "ivone", "martinho"]},
    {id: "christ", about: "pagode", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
