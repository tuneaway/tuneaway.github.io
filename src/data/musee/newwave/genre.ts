/* NEW WAVE : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "newwave", motif: "ondes", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "newyork", from: 1975, to: 1976, listen: [{apple: "1038568064", title: "Gloria", artist: "Patti Smith", year: 1975}, {apple: "724506135", title: "X Offender", artist: "Blondie", year: 1976}, {apple: "1433775174", title: "Roadrunner", artist: "The Modern Lovers", year: 1976}]},
    {id: "londres", from: 1977, to: 1978, listen: [{apple: "1452866841", title: "Watching the Detectives", artist: "Elvis Costello", year: 1977}, {apple: "20833655", title: "Psycho Killer", artist: "Talking Heads", year: 1977}, {apple: "1440883524", title: "Roxanne", artist: "The Police", year: 1978}]},
    {id: "machines", from: 1979, to: 1979, listen: [{apple: "273107013", title: "Are 'Friends' Electric?", artist: "Tubeway Army", year: 1979}, {apple: "1440817038", title: "Rock Lobster", artist: "The B-52's", year: 1979}, {apple: "275971035", title: "Transmission", artist: "Joy Division", year: 1979}]},
    {id: "blitz", from: 1980, to: 1981, listen: [{apple: "1443923518", title: "Fade to Grey", artist: "Visage", year: 1980}, {apple: "724437870", title: "Don't You Want Me", artist: "The Human League", year: 1981}, {apple: "1452842547", title: "Tainted Love", artist: "Soft Cell", year: 1981}]},
    {id: "clips", from: 1982, to: 1984, listen: [{apple: "207057617", title: "Sweet Dreams (Are Made of This)", artist: "Eurythmics", year: 1983}, {apple: "439593497", title: "Blue Monday", artist: "New Order", year: 1983}, {apple: "1446014714", title: "99 Luftballons", artist: "Nena", year: 1983}]},
    {id: "europe", from: 1985, to: 1992, listen: [{apple: "380907765", title: "Take On Me", artist: "a-ha", year: 1985}, {apple: "254263793", title: "3e sexe", artist: "Indochine", year: 1985}, {apple: "1487678799", title: "Épaule Tattoo", artist: "Étienne Daho", year: 1986}]},
    {id: "aujourdhui", from: 2001, listen: [{apple: "315844084", title: "Take Me Out", artist: "Franz Ferdinand", year: 2004}, {apple: "791124024", title: "Seasons (Waiting On You)", artist: "Future Islands", year: 2014}, {apple: "1499378607", title: "Blinding Lights", artist: "The Weeknd", year: 2019}]}
  ],
  quiz: [
    {id: "mot", about: "newyork", kind: "choice"},
    {id: "vert", about: "machines", kind: "image", pic: "kraftwerk"},
    {id: "vestiaire", about: "blitz", kind: "choice"},
    {id: "pret", about: "clips", kind: "pick", pics: ["eurythmics", "duran", "culture", "seagulls"]},
    {id: "ballons", about: "europe", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
