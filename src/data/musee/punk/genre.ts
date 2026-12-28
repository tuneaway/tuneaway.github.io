/* PUNK : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "punk", motif: "grille", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "avant", from: 1966, to: 1973, listen: [{apple: "1431071405", title: "I'm Waiting for the Man", artist: "The Velvet Underground", year: 1967}, {apple: "393789247", title: "I Wanna Be Your Dog", artist: "The Stooges", year: 1969}, {apple: "1445885125", title: "Personality Crisis", artist: "New York Dolls", year: 1973}]},
    {id: "newyork", from: 1974, to: 1975, listen: [{apple: "573990912", title: "Piss Factory", artist: "Patti Smith", year: 1974}, {apple: "1038568064", title: "Gloria", artist: "Patti Smith", year: 1975}, {apple: "1127410268", title: "Blitzkrieg Bop", artist: "Ramones", year: 1976, late: true}]},
    {id: "londres", from: 1976, to: 1977, listen: [{apple: "1439721540", title: "New Rose", artist: "The Damned", year: 1976}, {apple: "1739636658", title: "God Save the Queen", artist: "Sex Pistols", year: 1977}, {apple: "647981686", title: "White Riot", artist: "The Clash", year: 1977}]},
    {id: "eclats", from: 1978, to: 1980, listen: [{apple: "1441050375", title: "Teenage Kicks", artist: "The Undertones", year: 1978}, {apple: "684811768", title: "London Calling", artist: "The Clash", year: 1979}, {apple: "269624465", title: "California Über Alles", artist: "Dead Kennedys", year: 1979}]},
    {id: "hardcore", from: 1981, to: 1990, listen: [{apple: "117017498", title: "Rise Above", artist: "Black Flag", year: 1981}, {apple: "1302288321", title: "Banned in D.C.", artist: "Bad Brains", year: 1982}, {apple: "1664077264", title: "Porcherie", artist: "Bérurier Noir", year: 1985}]},
    {id: "radio", from: 1991, to: 2004, listen: [{apple: "540795319", title: "Rebel Girl", artist: "Bikini Kill", year: 1993}, {apple: "1160082180", title: "Basket Case", artist: "Green Day", year: 1994}, {apple: "1444118647", title: "All the Small Things", artist: "blink-182", year: 1999}]},
    {id: "aujourdhui", from: 2005, listen: [{apple: "1542276080", title: "Danny Nedelko", artist: "IDLES", year: 2018}, {apple: "1572877856", title: "Hertz", artist: "Amyl and the Sniffers", year: 2021}, {apple: "1603407113", title: "Racist, Sexist Boy", artist: "The Linda Lindas", year: 2021}]}
  ],
  quiz: [
    {id: "country", about: "newyork", kind: "choice"},
    {id: "blouson", about: "newyork", kind: "image", pic: "ramones"},
    {id: "reine", about: "londres", kind: "choice"},
    {id: "clown", about: "eclats", kind: "pick", pics: ["kennedys", "strummer", "undertones", "slits"]},
    {id: "cinq", about: "hardcore", kind: "choice"},
    {id: "livre", about: "aujourdhui", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
