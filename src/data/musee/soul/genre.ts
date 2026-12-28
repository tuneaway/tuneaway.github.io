/* SOUL / R&B : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "soul", motif: "eventail", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "gospel", from: 1948, to: 1958, listen: [{apple: "887238799", title: "I Got a Woman", artist: "Ray Charles", year: 1954}, {apple: "530570863", title: "Please, Please, Please", artist: "James Brown", year: 1956}, {apple: "1088172910", title: "You Send Me", artist: "Sam Cooke", year: 1957}]},
    {id: "motown", from: 1959, to: 1966, listen: [{apple: "1442157646", title: "Where Did Our Love Go", artist: "The Supremes", year: 1964}, {apple: "1470355848", title: "My Girl", artist: "The Temptations", year: 1964}, {apple: "1442267432", title: "Dancing in the Street", artist: "Martha Reeves & The Vandellas", year: 1964}]},
    {id: "stax", from: 1967, to: 1969, listen: [{apple: "878000348", title: "Respect", artist: "Aretha Franklin", year: 1967}, {apple: "265640785", title: "Soul Man", artist: "Sam & Dave", year: 1967}, {apple: "995809798", title: "(Sittin' On) The Dock of the Bay", artist: "Otis Redding", year: 1968}]},
    {id: "conscience", from: 1970, to: 1979, listen: [{apple: "1538081594", title: "What's Going On", artist: "Marvin Gaye", year: 1971}, {apple: "976362823", title: "Let's Stay Together", artist: "Al Green", year: 1971}, {apple: "1440808985", title: "Superstition", artist: "Stevie Wonder", year: 1972}]},
    {id: "pop", from: 1980, to: 1991, listen: [{apple: "269573364", title: "Billie Jean", artist: "Michael Jackson", year: 1982}, {apple: "993867446", title: "What's Love Got to Do with It", artist: "Tina Turner", year: 1984}, {apple: "1784790781", title: "How Will I Know", artist: "Whitney Houston", year: 1985}]},
    {id: "neo", from: 1992, to: 2007, listen: [{apple: "1276760748", title: "Doo Wop (That Thing)", artist: "Lauryn Hill", year: 1998}, {apple: "1440841917", title: "Untitled (How Does It Feel)", artist: "D'Angelo", year: 2000}, {apple: "1440856228", title: "Back to Black", artist: "Amy Winehouse", year: 2006}]},
    {id: "aujourdhui", from: 2008, listen: [{apple: "403037877", title: "Rolling in the Deep", artist: "Adele", year: 2010}, {apple: "1079234234", title: "Coming Home", artist: "Leon Bridges", year: 2015}, {apple: "1440832486", title: "Cold Little Heart", artist: "Michael Kiwanuka", year: 2016}]}
  ],
  quiz: [
    {id: "scandale", about: "gospel", kind: "choice"},
    {id: "usine", about: "motown", kind: "choice"},
    {id: "respect", about: "stax", kind: "choice"},
    {id: "patron", about: "conscience", kind: "pick", pics: ["marvin", "stevie", "green", "withers"]},
    {id: "thriller", about: "pop", kind: "choice"},
    {id: "retard", about: "neo", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
