/* TROPICÁLIA & SAMBA-FUNK : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "tropicalia", motif: "eventail", archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "bahia", from: 1942, to: 1966, listen: [{apple: "1442382823", title: "O Mar", artist: "Dorival Caymmi", year: 1959}, {apple: "321631504", title: "Asa Branca", artist: "Luiz Gonzaga", year: 1947}]},
    {id: "explosion", from: 1967, to: 1968, listen: [{apple: "1444060165", title: "A Minha Menina", artist: "Os Mutantes", year: 1968}, {apple: "960299336", title: "Tropicália", artist: "Caetano Veloso", year: 1968}]},
    {id: "exil", from: 1969, to: 1972, listen: [{apple: "1444033438", title: "Baby", artist: "Gal Costa", year: 1969}, {apple: "1831607562", title: "Preta Pretinha", artist: "Novos Baianos", year: 1972}]},
    {id: "sambafunk", from: 1973, to: 1979, listen: [{apple: "1443098985", title: "Ponta de Lança Africano (Umbabarauma)", artist: "Jorge Ben", year: 1976}, {apple: "733045379", title: "Que Beleza", artist: "Tim Maia", year: 1975}]},
    {id: "heritiers", from: 1980, to: 1999, listen: [{apple: "402146842", title: "Da Lama Ao Caos", artist: "Chico Science & Nação Zumbi", year: 1994}, {apple: "1272259453", title: "Mã", artist: "Tom Zé", year: 1976}]},
    {id: "aujourdhui", from: 2000, listen: [{apple: "1677842974", title: "A Mulher do Fim do Mundo", artist: "Elza Soares", year: 2015}, {apple: "1438461835", title: "Lucro (Descomprimindo)", artist: "BaianaSystem", year: 2016}]}
  ],
  quiz: [
    {id: "guitare", about: "explosion", kind: "choice"},
    {id: "cymbale", about: "explosion", kind: "image", pic: "mutantes"},
    {id: "terre", about: "exil", kind: "choice"},
    {id: "secte", about: "sambafunk", kind: "pick", pics: ["timmaia", "benjor", "ney", "raul"]},
    {id: "barbele", about: "heritiers", kind: "choice"},
    {id: "crabe", about: "heritiers", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
