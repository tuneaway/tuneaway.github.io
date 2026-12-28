/* SAMBA : l'ossature. Le récit est dans recit.fr.ts, les cartels dans cartels.fr.ts, les images vérifiées dans archives.ts. */
import type {Genre} from "../types";
import {ARCHIVES} from "./archives";
import {MUSIC} from "./musique";
export const GENRE: Genre = {
  id: "samba", motif: "eventail", std: 2, archives: ARCHIVES, music: MUSIC,
  chapters: [
    {id: "ciata", from: 1870, to: 1922, listen: [{apple: "393500303", title: "Pelo Telefone", artist: "Bahiano", year: 1917}, {apple: "366034572", title: "Urubu", artist: "Oito Batutas", year: 1922}, {apple: "530822794", title: "Urubu", artist: "Pixinguinha", year: 1922}]},
    {id: "estacio", from: 1923, to: 1937, listen: [{apple: "393500314", title: "Jura", artist: "Mário Reis", year: 1928}, {apple: "1463465761", title: "Com que Roupa?", artist: "Noel Rosa", year: 1930}, {apple: "1460624638", title: "Conversa de Botequim", artist: "Noel Rosa", year: 1935}]},
    {id: "radio", from: 1938, to: 1955, listen: [{apple: "602390070", title: "O Que É Que a Baiana Tem?", artist: "Carmen Miranda", year: 1939}, {apple: "393500347", title: "Aquarela do Brasil", artist: "Francisco Alves", year: 1939}, {apple: "1459382413", title: "Ai, Que Saudades da Amélia", artist: "Ataulfo Alves", year: 1942}]},
    {id: "zicartola", from: 1956, to: 1966, listen: [{apple: "712347706", title: "Se Acaso Você Chegasse", artist: "Elza Soares", year: 1960}, {apple: "1444078096", title: "O Sol Nascerá", artist: "Nara Leão", year: 1964}, {apple: "1444077767", title: "Diz Que Fui Por Aí", artist: "Nara Leão", year: 1964}]},
    {id: "voix", from: 1967, to: 1977, listen: [{apple: "567939577", title: "Casa de Bamba", artist: "Martinho da Vila", year: 1969}, {apple: "1442279486", title: "Foi Um Rio Que Passou em Minha Vida", artist: "Paulinho da Viola", year: 1970}, {apple: "1442582588", title: "O Mar Serenou", artist: "Clara Nunes", year: 1975}]},
    {id: "pagode", from: 1978, to: 1999, listen: [{apple: "496619249", title: "Vou Festejar", artist: "Beth Carvalho", year: 1978}, {apple: "1045200720", title: "SPC", artist: "Zeca Pagodinho", year: 1986}, {apple: "1044290213", title: "O Show Tem Que Continuar", artist: "Fundo de Quintal", year: 1988}]},
    {id: "aujourdhui", from: 2000, listen: [{apple: "1403584741", title: "Deixa a Vida Me Levar", artist: "Zeca Pagodinho", year: 2002}, {apple: "1628676707", title: "Burguesinha", artist: "Seu Jorge", year: 2007}, {apple: "1677842974", title: "Mulher do Fim do Mundo", artist: "Elza Soares", year: 2015}]}
  ],
  quiz: [
    {id: "cour", about: "ciata", kind: "choice"},
    {id: "ecole", about: "estacio", kind: "choice"},
    {id: "fruits", about: "radio", kind: "image", pic: "carmen"},
    {id: "laveur", about: "zicartola", kind: "choice"},
    {id: "planete", about: "voix", kind: "pick", pics: ["clara", "elza", "ivone", "martinho"]},
    {id: "christ", about: "pagode", kind: "choice"},
    {id: "ordre", about: "aujourdhui", kind: "order"}
  ],
  text: {fr: () => import("./fr")}
};
