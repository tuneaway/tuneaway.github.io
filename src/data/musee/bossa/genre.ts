/* BOSSA NOVA : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "bossa", motif: "ondes", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "samba", from: 1917, to: 1945, listen: [{apple: "393500303", title: "Pelo Telefone", artist: "Bahiano", year: 1917}, {apple: "602390070", title: "O Que É Que a Baiana Tem?", artist: "Carmen Miranda", year: 1939}, {apple: "393500347", title: "Aquarela do Brasil", artist: "Francisco Alves", year: 1939}]},
    {id: "chambre", from: 1946, to: 1959, listen: [{apple: "528978035", title: "Copacabana", artist: "Dick Farney", year: 1946}, {apple: "1607460721", title: "Chega de Saudade", artist: "João Gilberto", year: 1959}, {apple: "1443225019", title: "Manhã de Carnaval", artist: "Luiz Bonfá", year: 1959}]},
    {id: "ipanema", from: 1960, to: 1966, listen: [{apple: "581177110", title: "Desafinado", artist: "Stan Getz", year: 1962}, {apple: "1422656474", title: "The Girl from Ipanema", artist: "Stan Getz & João Gilberto", year: 1964}, {apple: "1443278251", title: "Mas Que Nada", artist: "Sérgio Mendes & Brasil '66", year: 1966}]},
    {id: "dictature", from: 1967, to: 1979, listen: [{apple: "1442845504", title: "Construção", artist: "Chico Buarque", year: 1971}, {apple: "1438430509", title: "Águas de Março", artist: "Elis Regina & Antônio Carlos Jobim", year: 1974}, {apple: "1413452455", title: "Como Nossos Pais", artist: "Elis Regina", year: 1976}]},
    {id: "retour", from: 1980, to: 1999, listen: [{apple: "713879367", title: "Feminina", artist: "Joyce", year: 1980}, {apple: "1442275333", title: "Faz Parte do Meu Show", artist: "Cazuza", year: 1988}, {apple: "1512217883", title: "Bem Que Se Quis", artist: "Marisa Monte", year: 1989}]},
    {id: "aujourdhui", from: 2000, listen: [{apple: "1443332741", title: "Samba da Bênção", artist: "Bebel Gilberto", year: 2000}, {apple: "1525278726", title: "Love Will Tear Us Apart", artist: "Nouvelle Vague", year: 2004}, {apple: "1682357121", title: "From The Start", artist: "Laufey", year: 2023}]}
  ],
  quiz: [
    {id: "telephone", about: "samba", kind: "choice"},
    {id: "bains", about: "chambre", kind: "choice"},
    {id: "cachet", about: "ipanema", kind: "image", pic: "astrud"},
    {id: "cache", about: "dictature", kind: "choice"},
    {id: "aeroport", about: "retour", kind: "choice"},
    {id: "bowie", about: "aujourdhui", kind: "pick", pics: ["seujorge", "mendes2", "liniker", "bebel"]},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
