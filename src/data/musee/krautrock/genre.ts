/* KRAUTROCK & MOTORIK : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "krautrock", motif: "grille", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "zero", from: 1945, to: 1967, listen: [{apple: "807628298", title: "Gesang der Jünglinge", artist: "Karlheinz Stockhausen", year: 1956}, {apple: "182460439", title: "Heimweh", artist: "Freddy Quinn", year: 1956}, {apple: "1790512838", title: "Monk Time", artist: "The Monks", year: 1966}]},
    {id: "communes", from: 1968, to: 1970, listen: [{apple: "711667938", title: "Yoo Doo Right", artist: "Can", year: 1969}, {apple: "1675513894", title: "Archangels Thunderbird", artist: "Amon Düül II", year: 1970}, {apple: "1485047445", title: "Genesis", artist: "Tangerine Dream", year: 1970}]},
    {id: "motorik", from: 1971, to: 1973, listen: [{apple: "1676029798", title: "Hallogallo", artist: "Neu!", year: 1972}, {apple: "711468775", title: "Vitamin C", artist: "Can", year: 1972}, {apple: "1443279360", title: "It's a Rainy Day, Sunshine Girl", artist: "Faust", year: 1972}]},
    {id: "autobahn", from: 1974, to: 1976, listen: [{apple: "726155181", title: "Autobahn", artist: "Kraftwerk", year: 1974}, {apple: "714678452", title: "Phaedra", artist: "Tangerine Dream", year: 1974}, {apple: "1321982822", title: "Hero", artist: "Neu!", year: 1975}]},
    {id: "berlin", from: 1977, to: 1989, listen: [{apple: "1347895846", title: "A New Career in a New Town", artist: "David Bowie", year: 1977}, {apple: "726145033", title: "Trans-Europe Express", artist: "Kraftwerk", year: 1977}, {apple: "1585987801", title: "E2-E4", artist: "Manuel Göttsching", year: 1984}]},
    {id: "aujourdhui", from: 1990, listen: [{apple: "1231426998", title: "Jenny Ondioline", artist: "Stereolab", year: 1993}, {apple: "1585215896", title: "We Carry On", artist: "Portishead", year: 2008}, {apple: "1790738071", title: "Allé Sauvage", artist: "Beak>", year: 2018}]}
  ],
  quiz: [
    {id: "briques", about: "zero", kind: "image", pic: "gravats"},
    {id: "embauche", about: "motorik", kind: "choice"},
    {id: "monotone", about: "motorik", kind: "pick", pics: ["liebezeit", "rother", "faust", "damo"]},
    {id: "fahren", about: "autobahn", kind: "choice"},
    {id: "echecs", about: "berlin", kind: "choice"},
    {id: "cartes", about: "berlin", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
