/* ANATOLIAN ROCK : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "anatolia", motif: "eventail", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "ashik", from: 1923, to: 1960, listen: [{apple: "883599545", title: "Uska Dara", artist: "Eartha Kitt", year: 1953}, {apple: "1095350148", title: "Uzun İnce Bir Yoldayım", artist: "Aşık Veysel", year: 1955}, {apple: "1668045121", title: "Neden Garip Garip Ötersin Bülbül", artist: "Neşet Ertaş", year: 1957}]},
    {id: "concours", from: 1961, to: 1967, listen: [{apple: "1350570286", title: "Burçak Tarlası", artist: "Tülay German", year: 1964}, {apple: "1160814864", title: "Emrah", artist: "Cem Karaca", year: 1967}, {apple: "1076673349", title: "Anma Arkadaş", artist: "Erkin Koray", year: 1967}]},
    {id: "anadolupop", from: 1968, to: 1973, listen: [{apple: "321529374", title: "Dağlar Dağlar", artist: "Barış Manço", year: 1970}, {apple: "665880471", title: "Ağrı Dağı Efsanesi", artist: "Moğollar", year: 1971}, {apple: "1076672708", title: "Mesafeler", artist: "Erkin Koray", year: 1973}]},
    {id: "tension", from: 1974, to: 1979, listen: [{apple: "1701826019", title: "Cemalim", artist: "Erkin Koray", year: 1974}, {apple: "655396036", title: "Tamirci Çırağı", artist: "Cem Karaca", year: 1975}, {apple: "1394858195", title: "Yaz Gazeteci Yaz", artist: "Selda", year: 1976}]},
    {id: "silence", from: 1980, to: 1999, listen: [{apple: "585138511", title: "Dönence", artist: "Barış Manço", year: 1981}, {apple: "1834674045", title: "Firuze", artist: "Sezen Aksu", year: 1982}, {apple: "499332705", title: "Şımarık", artist: "Tarkan", year: 1997}]},
    {id: "aujourdhui", from: 2000, listen: [{apple: "393042971", title: "Bir Sana Bir De Bana", artist: "BaBa ZuLa", year: 2005}, {apple: "1355691877", title: "Goca Dünya", artist: "Altın Gün", year: 2018}, {apple: "1434049621", title: "İstikrarlı Hayal Hakikattir", artist: "Gaye Su Akyol", year: 2018}]}
  ],
  quiz: [
    {id: "pied", about: "ashik", kind: "image", pic: "veysel"},
    {id: "journal", about: "concours", kind: "choice"},
    {id: "scie", about: "anadolupop", kind: "choice"},
    {id: "chemise", about: "tension", kind: "choice"},
    {id: "exil", about: "silence", kind: "pick", pics: ["cem2", "tele", "sezen", "evren"]},
    {id: "annonce", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
