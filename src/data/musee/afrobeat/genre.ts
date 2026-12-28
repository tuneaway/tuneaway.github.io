/* AFROBEAT : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "afrobeat", motif: "ondes", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "highlife", from: 1920, to: 1959, listen: [{apple: "202093201", title: "All For You", artist: "E.T. Mensah & The Tempos", year: 1952}, {apple: "953680295", title: "Day by Day", artist: "E.T. Mensah & The Tempos", year: 1955}, {apple: "953680349", title: "Ghana Freedom", artist: "E.T. Mensah & The Tempos", year: 1957}]},
    {id: "lagos", from: 1960, to: 1968, listen: [{apple: "903546080", title: "Highlife Time", artist: "Fela Ransome-Kuti and His Koola Lobitos", year: 1965}, {apple: "1007045392", title: "Pata Pata", artist: "Miriam Makeba", year: 1967}, {apple: "1443896179", title: "Grazing in the Grass", artist: "Hugh Masekela", year: 1968}]},
    {id: "kalakuta", from: 1969, to: 1976, listen: [{apple: "1526109762", title: "Soul Makossa", artist: "Manu Dibango", year: 1972}, {apple: "739004068", title: "Water No Get Enemy", artist: "Fela Kuti", year: 1975}, {apple: "559710302", title: "Zombie", artist: "Fela Kuti", year: 1976}]},
    {id: "combat", from: 1977, to: 1997, listen: [{apple: "550743475", title: "Sorrow Tears and Blood", artist: "Fela Kuti", year: 1977}, {apple: "1631642983", title: "Ja Funmi", artist: "King Sunny Adé", year: 1982}, {apple: "561856385", title: "Beasts of No Nation", artist: "Fela Kuti", year: 1989}]},
    {id: "monde", from: 1998, to: 2010, listen: [{apple: "1565283940", title: "Beng Beng Beng", artist: "Femi Kuti", year: 1998}, {apple: "1446921293", title: "Many Things", artist: "Seun Kuti", year: 2008}, {apple: "1716598290", title: "Secret Agent", artist: "Tony Allen", year: 2009}]},
    {id: "aujourdhui", from: 2011, listen: [{apple: "1561771400", title: "Abusey Junction", artist: "Kokoroko", year: 2018}, {apple: "1319361672", title: "Black Times", artist: "Seun Kuti", year: 2018}, {apple: "1783201379", title: "Victory Dance", artist: "Ezra Collective", year: 2022}]}
  ],
  quiz: [
    {id: "fenetre", about: "highlife", kind: "choice"},
    {id: "medecine", about: "lagos", kind: "choice"},
    {id: "sandra", about: "kalakuta", kind: "image", pic: "fela"},
    {id: "zombie", about: "combat", kind: "choice"},
    {id: "quatre", about: "monde", kind: "pick", pics: ["rocket", "femi", "seun", "kidjo"]},
    {id: "pluriel", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
