/* =====================================================================
   LES SALLES DU MUSÉE : qui va où (aucun affichage). Chaque histoire a une époque (celle où la musique est née), un courant et une région.
   L'étagère (etagere.ts) et le hall (hall.ts) ne connaissent que ce fichier : on peut ranger les mêmes histoires de trois façons.
   ===================================================================== */
import {t as T, tk} from "../../i18n/i18n";
import {CARDS, ZONES} from "../../data/musee";
import {FAMILIES, worldById} from "../../data/mondial";
import {SCENE_FAM} from "../../data/vedettes";
import {popularite} from "../../data/artistes";
import type {Brief, Card, Zone} from "../../data/musee/types";
import {briefName, briefs} from "./bref";

export type Sort = "ere" | "fam" | "zone";
export interface Piece { id: string; long: Card | null; bref: Brief | null; born: number; ere: number; fam: string; zone: Zone }
export interface Room { id: string; /** titre de la salle */ name: string; /** étiquette du casier, courte */ tag: string; list: Piece[] }

/** les époques : celle où commence chaque salle (la première, tout ce qui précède le disque) */
export const ERES = [0, 1900, 1930, 1950, 1960, 1970, 1980, 1990, 2000];
/* Les grands parcours remontent souvent aux racines (la K-pop commence en 1926, le zouk en 1902) : ici, l'année où la musique elle-même est née. */
export const BORN: Record<string, number> = {
  jazz: 1900, hiphop: 1973, frenchtouch: 1995, disco: 1970, blues: 1903, salsa: 1967, rock: 1951, metal: 1970, soul: 1954, rapfr: 1982, chanson: 1881, rai: 1930, reggae: 1968, samba: 1917,
  electro: 1948, punk: 1974, funk: 1967, country: 1922, afrobeat: 1968, zouk: 1979, bossa: 1958, chicagohouse: 1984, flamenco: 1842, jpop: 1988, bollywood: 1931, fado: 1820, kpop: 1992, gospel: 1930,
  argentina: 1880, reggaeton: 1993, italia: 1880, rumbacongo: 1950, mali: 1235, newwave: 1976, citypop: 1975, detroittechno: 1985, cumbia: 1940, grunge: 1986, ukgarage: 1994, afrobeats: 2008,
  nordic: 1974, amapiano: 2012, jjazz: 1920, tropicalia: 1967, krautrock: 1968, anatolia: 1961, ethiopiques: 1969, iceland: 874, shibuya: 1988, outback: 1956,
  /* histoires courtes dont la date écrite ne suffit pas */ bhangra: 1970, mento: 1930, cuarteto: 1943
};
/* le courant vient de l'Atlas ; ici, ceux que l'Atlas ne connaît pas ou qu'un musée range autrement */
export const FAM: Record<string, string> = {
  rock: "rock", electro: "electro", levenslied: "pop", cumbia: "latin", ska: "latin", rocksteady: "latin", dancehall: "latin", mento: "latin", kizomba: "afro", joik: "roots", seashanty: "roots",
  frevo: "latin", cuarteto: "latin", riotgrrrl: "rock", skiffle: "rock", rai: "afro", afrobeats: "afro", bongoflava: "afro", mali: "afro", tropicalia: "latin", argentina: "latin", iceland: "pop"
};
/** « depuis la fin des années 1970 » → 1970 ; « depuis des siècles », « XIXe siècle » → 0 ; « début du XXe siècle » → 1900 */
export function yearOf(when: string): number {
  if (/^(depuis|surtout|la poésie|le didgeridoo).*(siècles|mille ans|longtemps|temps|colonie|esclavage|Antiquité)/.test(when)) return 0;
  const y = when.match(/\b(1\d{3}|20\d\d)\b/), age = when.match(/\b([XVI]+)e siècle/);
  if (age && age[1] !== "XX" && !(y && when.indexOf(y[0]) < age.index!)) return 0;
  return y ? +y[1] : age ? 1900 : 0;
}
export const ereOf = (y: number) => ERES.reduce((k, from, i) => (y >= from ? i : k), 0);
const famOf = (id: string, bac?: string | null) => FAM[id] || worldById.get(bac || id)?.fam || SCENE_FAM[bac || id] || "roots";
const piece = (id: string, zone: Zone, born: number, fam: string, long: Card | null, bref: Brief | null): Piece => ({id, zone, born, ere: ereOf(born), fam, long, bref});
let all: Piece[] | null = null;
export const pieces = (): Piece[] => all || (all = [
  ...CARDS.map(c => piece(c.id, c.zone, BORN[c.id] ?? c.from, famOf(c.id, c.bac), c, null)),
  ...briefs().map(b => piece(b.id, b.zone, BORN[b.id] ?? yearOf(b.when), famOf(b.id), null, b))
]);
/** dans une salle, les parcours les plus connus d'abord (ordre d'affichage seulement ; l'étagère, elle, suit les couleurs et les dates) */
const KNOWN = ["rock", "hiphop", "electro", "soul", "reggaeton", "jazz", "reggae", "kpop", "metal", "country", "bollywood", "blues", "disco", "punk", "funk", "salsa", "grunge", "newwave", "jpop", "samba", "bossa", "chicagohouse", "frenchtouch", "afrobeats", "detroittechno", "flamenco", "chanson", "rapfr", "gospel", "rai", "cumbia", "fado", "zouk", "argentina", "italia", "nordic", "citypop", "ukgarage", "amapiano", "afrobeat", "krautrock", "rumbacongo", "tropicalia", "mali", "outback", "ethiopiques", "iceland", "shibuya", "jjazz", "anatolia"];
export const byFame = (a: Piece, b: Piece) => (a.long ? KNOWN.indexOf(a.id) - KNOWN.indexOf(b.id) : popularite(b.id) - popularite(a.id)) || a.born - b.born;
export const pieceName = (p: Piece) => (p.long ? T(p.long.name) : briefName(p.bref!));
export const famColor = (fam: string) => FAMILIES.find(f => f[0] === fam)?.[2] || "#B98A5E";

const FAM_TAGS: Record<string, string> = {jazz: tk("Jazz"), soul: tk("Soul"), hiphop: tk("Hip-hop"), rock: tk("Rock"), electro: tk("Électro"), pop: tk("Pop"), latin: tk("Latine"), afro: tk("Afrique"), roots: tk("Folk"), art: tk("Savante")};
/** les salles, dans l'ordre : au fil du temps, par courant, ou par région. Dedans : par courant puis par date, pour que les couleurs se suivent sur l'étagère. */
export function rooms(sort: Sort, list = pieces()): Room[] {
  const F = FAMILIES.map(f => f[0]), order = (a: Piece, b: Piece) => (sort === "fam" ? 0 : F.indexOf(a.fam) - F.indexOf(b.fam)) || a.born - b.born || pieceName(a).localeCompare(pieceName(b)), sorted = [...list].sort(order);
  const pick = (id: string, name: string, tag: string, has: (p: Piece) => boolean): Room => ({id, name, tag, list: sorted.filter(has)});
  const R = sort === "ere" ? ERES.map((from, i) => { const to = ERES[i + 1]; return pick(String(from), !from ? T("Avant 1900") : to ? `${from} – ${to - 1}` : T("Depuis {0}", {0: from}), from ? String(from) : T("Avant 1900"), p => p.ere === i); })
    : sort === "fam" ? FAMILIES.map(([id, name]) => pick(id, T(name), T(FAM_TAGS[id]), p => p.fam === id))
    : (Object.keys(ZONES) as Zone[]).map(z => pick(z, T(ZONES[z]), T(ZONES[z]), p => p.zone === z));
  return R.filter(r => r.list.length);
}

/** coupe une suite de casiers en `k` étagères sans changer l'ordre : la plus chargée l'est le moins possible, puis les autres s'équilibrent */
export function shelves(w: number[], k: number): number[][] {
  const n = w.length; k = Math.min(k, n); let best: number[][] = [], top = Infinity, even = Infinity;
  const cut = (at: number, left: number, rows: number[][], sums: number[]) => {
    if (Math.max(0, ...sums) > top) return;
    if (!left) { const s = Math.max(...sums), sq = sums.reduce((t, x) => t + x * x, 0); if (s < top || sq < even) { top = s; even = sq; best = rows; } return; }
    let s = 0; for (let i = at; i <= n - left; i++) { s += w[i]; if (left === 1 && i < n - 1) continue; cut(i + 1, left - 1, [...rows, Array.from({length: i - at + 1}, (_, x) => at + x)], [...sums, s]); }
  }; cut(0, k, [], []); return best;
}
