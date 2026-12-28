/* CHANSON FRANÇAISE : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "chanson", motif: "eventail", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "cafconc", from: 1881, to: 1914, listen: [{apple: "85885302", title: "Viens poupoule", artist: "Félix Mayol", year: 1902}, {apple: "696475859", title: "Nini Peau d'Chien", artist: "Aristide Bruant", year: 1905}, {apple: "871556842", title: "Cousine", artist: "Félix Mayol", year: 1911}]},
    {id: "radio", from: 1915, to: 1945, listen: [{apple: "696521549", title: "Mon homme", artist: "Mistinguett", year: 1920}, {apple: "1043463326", title: "Parlez-moi d'amour", artist: "Lucienne Boyer", year: 1930}, {apple: "695567675", title: "Y'a d'la joie", artist: "Charles Trenet", year: 1937}]},
    {id: "rivegauche", from: 1946, to: 1958, listen: [{apple: "479525068", title: "La Vie en rose", artist: "Édith Piaf", year: 1946}, {apple: "1444874656", title: "Les feuilles mortes", artist: "Yves Montand", year: 1949}, {apple: "463812559", title: "Le gorille", artist: "Georges Brassens", year: 1952}]},
    {id: "yeye", from: 1959, to: 1968, listen: [{apple: "1440651831", title: "Ne me quitte pas", artist: "Jacques Brel", year: 1959}, {apple: "642914565", title: "Tous les garçons et les filles", artist: "Françoise Hardy", year: 1962}, {apple: "1444122232", title: "Göttingen", artist: "Barbara", year: 1964}]},
    {id: "annees70", from: 1969, to: 1980, listen: [{apple: "1443118519", title: "Ballade de Melody Nelson", artist: "Serge Gainsbourg", year: 1971}, {apple: "39281417", title: "Amoureuse", artist: "Véronique Sanson", year: 1972}, {apple: "1637527641", title: "Une sorcière comme les autres", artist: "Anne Sylvestre", year: 1975}]},
    {id: "variete", from: 1981, to: 1999, listen: [{apple: "693589921", title: "Mistral gagnant", artist: "Renaud", year: 1985}, {apple: "1572972309", title: "Caroline", artist: "MC Solaar", year: 1991}, {apple: "1443816707", title: "La nuit je mens", artist: "Alain Bashung", year: 1998}]},
    {id: "aujourdhui", from: 2000, listen: [{apple: "1440856007", title: "Papaoutai", artist: "Stromae", year: 2013}, {apple: "1434408433", title: "Balance ton quoi", artist: "Angèle", year: 2018}, {apple: "1770020887", title: "La symphonie des éclairs", artist: "Zaho de Sagazan", year: 2023}]}
  ],
  quiz: [
    {id: "insultes", about: "cafconc", kind: "image", pic: "bruant"},
    {id: "mome", about: "radio", kind: "choice"},
    {id: "deserteur", about: "rivegauche", kind: "pick", pics: ["vian", "brassens", "greco", "montand"]},
    {id: "goettingen", about: "yeye", kind: "choice"},
    {id: "myway", about: "annees70", kind: "choice"},
    {id: "quota", about: "variete", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
