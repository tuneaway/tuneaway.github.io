/* Ce que la recherche montre d'abord (pur : testé) : la ressemblance du nom, puis la vraie notoriété.
   Avant, « david » proposait David Arkenstone (l'alphabet) et « jazz » un bluesman de Chicago. */
import {ukey} from "../../core/util";
import {t as T} from "../../i18n/i18n";
import {FAMILIES} from "../../data/mondial";
import type {CatArtist, CatHits, SearchHit} from "../atlas/ui-atlas";

export const words = (s: string) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[^\p{L}\p{N}]+/u).filter(Boolean);
/** 5 = le nom entier · 4 = il commence par ces mots · 3 = il commence ainsi (mot pas fini) · 2 = ces mots sont dedans · 1 = un autre de ses mots commence ainsi · 0 = rien */
export function likeness(name: string, q: string): number {
  const k = ukey(q), n = ukey(name); if (!k || !n) return 0; if (n === k) return 5;
  const W = words(name); let best = n.startsWith(k) ? 3 : 0;
  for (let i = 0; i < W.length; i++) {
    let glued = ""; for (let j = i; j < W.length && glued.length < k.length; j++) glued += W[j];
    if (glued === k) return i ? Math.max(best, 2) : 4; if (i && glued.startsWith(k)) best = Math.max(best, 1);
  }
  return best;
}
/** un genre se cherche par son nom affiché ou par son nom d'origine : « fado » trouve ファド */
export const genreLike = (g: {nom: string; nom0?: string}, q: string) => Math.max(likeness(g.nom, q), g.nom0 && g.nom0 !== g.nom ? likeness(g.nom0, q) : 0);
/** à ressemblance proche, le plus connu gagne ; un nom complet passe devant presque tout */
const BONUS = [0, 0, 3, 3, 6, 11];
export const artistScore = (a: Pick<CatArtist, "n" | "f">, q: string) => a.f + BONUS[likeness(a.n, q)];
export const genreScore = (g: Pick<SearchHit, "id" | "nom" | "nom0">, q: string, pop: (id: string) => number) => { const l = genreLike(g, q); return (l ? 0 : -30) + pop(g.id) / 4.5 + BONUS[l] + (l === 5 ? 20 : 0); };
/** le mot tapé est celui d'une famille entière (« jazz », « rock », « rap ») */
const ALIAS: Record<string, string> = {rap: "hiphop", latino: "latin", latina: "latin", classique: "art", classical: "art", klassik: "art", classica: "art", clasica: "art", africa: "afro", afrika: "afro"};
export function familyFor(q: string): string | null {
  const k = ukey(q); if (k.length < 3) return null; const hit = FAMILIES.find(([id, name]) => id === k || [T(name), name].some(n => { const l = likeness(n, q); return l === 5 || l === 4 || l === 2; }));
  return hit?.[0] || ALIAS[k] || null;
}
const sorted = <X,>(L: X[], s: (x: X) => number) => L.map((x, i) => ({x, i, s: s(x)})).sort((a, b) => b.s - a.s || a.i - b.i).map(o => o.x);

export type Best = {k: "fam"; id: string; sure: true} | {k: "cty"; x: CatHits["countries"][number]; sure: true} | {k: "art"; x: CatArtist; sure: boolean} | {k: "gen"; x: SearchHit; sure: boolean};
export interface Ranked { best: Best | null; artists: CatArtist[]; genres: SearchHit[]; /** genres avant artistes */ genresFirst: boolean }
/** range les réponses du catalogue et choisit celle qu'on montre en grand ; fam = une famille est déjà choisie */
export function rank(hits: CatHits, q: string, pop: (id: string) => number, fam: string | null = null): Ranked {
  const artists = sorted(hits.artists, a => artistScore(a, q)); let genres = sorted(hits.genres, g => genreScore(g, q, pop));
  /* un genre trouvé seulement par un de ses fondateurs : la ligne de l'artiste y mène déjà, et « Ska » sous « prince » ne s'explique pas */
  if (artists.length > 3) genres = genres.filter(g => !g.who);
  const a = artists[0], g = genres[0], la = a ? likeness(a.n, q) : 0, lg = g ? genreLike(g, q) : 0, L = hits.countries.find(c => likeness(c.name, q) === 5), F = fam ? null : familyFor(q); let best: Best | null = null;
  if (lg === 5 && !(la === 5 && a.f > 17)) best = {k: "gen", x: g, sure: true};
  else if (L) best = {k: "cty", x: L, sure: true};
  else if (la === 5) best = {k: "art", x: a, sure: a.f > 11};
  else if (F) best = {k: "fam", id: F, sure: true};
  else if (g && lg > 1 && (!a || (lg === 4 && la < 4) || genreScore(g, q, pop) >= artistScore(a, q))) best = {k: "gen", x: g, sure: lg === 4};
  else if (a) best = {k: "art", x: a, sure: false};
  else if (g && lg) best = {k: "gen", x: g, sure: false};
  /* un artiste trouvé à coup sûr : ses genres et ceux qui portent ce nom, pas ceux d'une ville qui commence pareil */
  if (best?.k === "art" && best.sure) { const mine = new Set(best.x.at.map(x => x.id)); genres = genres.filter(g => genreLike(g, q) || mine.has(g.id)); }
  const genresFirst = best?.k === "fam" || best?.k === "gen" || best?.k === "cty";
  return {best, artists: best?.k === "art" ? artists.filter(x => x !== (best as {x: CatArtist}).x) : artists, genres: best?.k === "gen" ? genres.filter(x => x !== (best as {x: SearchHit}).x) : genres, genresFirst};
}
/** « Partout » a trouvé mieux que notre première réponse : le nom exact, ou une vedette quand la nôtre est peu connue */
export function webBeats<A extends {n: string; hits: number}>(best: Best | null, arts: A[], q: string): A | null {
  const star = arts.reduce<A | null>((m, a) => likeness(a.n, q) > 1 && a.hits > (m?.hits || 0) ? a : m, null), exact = arts.find(a => ukey(a.n) === ukey(q)), sure = exact && exact.hits * 2 >= (star?.hits || 0) ? exact : null;
  if (!best) return sure || exact || null; if (best.sure) return null; if (sure) return sure;
  return best.k === "art" && best.x.f < 17 && star && star.hits > 2 && ukey(star.n) !== ukey(best.x.n) ? star : null;
}
