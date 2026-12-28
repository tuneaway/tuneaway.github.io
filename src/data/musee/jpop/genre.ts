/* J-POP : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "jpop", motif: "eventail", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "racines", from: 1914, to: 1945, listen: [{apple: "1708556765", title: "Tokyo Koshinkyoku", artist: "Chiyako Sato", year: 1929}, {apple: "1699523166", title: "Sake wa Namida ka Tameiki ka", artist: "Ichiro Fujiyama", year: 1931}, {apple: "1695535055", title: "Wakare no Blues", artist: "Noriko Awaya", year: 1937}]},
    {id: "kayo", from: 1946, to: 1969, listen: [{apple: "1667196116", title: "Tokyo Boogie-Woogie", artist: "Shizuko Kasagi", year: 1947}, {apple: "474114713", title: "Ringo Oiwake", artist: "Hibari Misora", year: 1952}, {apple: "622714188", title: "Ue o Muite Aruko", artist: "Kyu Sakamoto", year: 1961}]},
    {id: "idoles", from: 1970, to: 1977, listen: [{apple: "1675259277", title: "Kaze o Atsumete", artist: "Happy End", year: 1971}, {apple: "1436009093", title: "Hikoki-gumo", artist: "Yumi Arai", year: 1973}, {apple: "207008794", title: "UFO", artist: "Pink Lady", year: 1977}]},
    {id: "machines", from: 1978, to: 1987, listen: [{apple: "1291843647", title: "Rydeen", artist: "Yellow Magic Orchestra", year: 1979}, {apple: "1526178289", title: "Akai Sweet Pea", artist: "Seiko Matsuda", year: 1982}, {apple: "1541673399", title: "Plastic Love", artist: "Mariya Takeuchi", year: 1984}]},
    {id: "naissance", from: 1988, to: 1995, listen: [{apple: "290884855", title: "Kurenai", artist: "X Japan", year: 1989}, {apple: "76095814", title: "Makenaide", artist: "Zard", year: 1993}, {apple: "1374883461", title: "Innocent World", artist: "Mr. Children", year: 1994}]},
    {id: "million", from: 1996, to: 2004, listen: [{apple: "75073758", title: "Departures", artist: "Globe", year: 1996}, {apple: "1445055008", title: "First Love", artist: "Hikaru Utada", year: 1999}, {apple: "209705489", title: "Love Machine", artist: "Morning Musume", year: 1999}]},
    {id: "akiba", from: 2005, to: 2015, listen: [{apple: "1444899739", title: "Polyrhythm", artist: "Perfume", year: 2007}, {apple: "1542299296", title: "Heavy Rotation", artist: "AKB48", year: 2010}, {apple: "1830273490", title: "Gimme Chocolate!!", artist: "Babymetal", year: 2014}]},
    {id: "aujourdhui", from: 2016, listen: [{apple: "1537460612", title: "Lemon", artist: "Kenshi Yonezu", year: 2018}, {apple: "1535123742", title: "Usseewa", artist: "Ado", year: 2020}, {apple: "1688334537", title: "Idol", artist: "Yoasobi", year: 2023}]}
  ],
  quiz: [
    {id: "katioucha", about: "racines", kind: "choice"},
    {id: "boeuf", about: "kayo", kind: "choice"},
    {id: "grandir", about: "idoles", kind: "choice"},
    {id: "machine", about: "machines", kind: "image", pic: "ymo"},
    {id: "mot", about: "naissance", kind: "choice"},
    {id: "record", about: "million", kind: "pick", pics: ["utada", "ayu", "amuro", "sheena"]},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
