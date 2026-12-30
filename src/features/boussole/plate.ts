/* =====================================================================
   LA BOUSSOLE, le plan : où chaque genre se pose sur le disque.
   Direction = son pays (le tour du monde, comme sur une carte : Europe en haut, Asie à droite, Afrique en bas, Amériques à gauche).
   Distance au centre = combien de pas de parenté le séparent de tes genres. Calcul pur, sans écran (tests/boussole.test.ts).
   ===================================================================== */
import {COUNTRIES as COUNTRIES_JS, REGIONS} from "../../data/countries";
import {popularite} from "../../data/artistes";
import {worldById} from "../../data/mondial";
import * as CUR from "../discovery/curation";
import type {Scene} from "../discovery/types";
import {allLinked, around, info} from "../racines/graph";
import {faceOf} from "../racines/faces";
import {tk} from "../../i18n/i18n";

const SC = CUR.SC as unknown as Map<string, Scene>, LAND = new Map((COUNTRIES_JS as unknown as {c: string; r: string; ll: [number, number]}[]).map(c => [c.c, c]));
export const countryOf = (id: string) => SC.get(id)?.pays || worldById.get(id)?.pays || "";
/** un point du disque = un genre qui a un disque à faire entendre tout de suite */
const plays = (id: string) => !!faceOf(id);
/** x, y : -1 à 1, le bord du disque = 1 ; d = distance de parenté ; steps = nombre de pas ; prev = par où on arrive */
export interface Dot { id: string; x: number; y: number; d: number; steps: number; src: string; prev: string | null; color: string; pop: number; cc: string }
export interface Sector { cc: string; region: string; from: number; to: number; n: number }
export interface Plate { dots: Dot[]; byId: Map<string, Dot>; sectors: Sector[] }
/** le disque : la pochette du milieu, puis les sillons ; au-delà de RIM, le tour où sont gravés les pays */
export const HOLE = .27, RIM = .865;
const TAU = Math.PI * 2, [EU, AF, ME, AS, NA, SA, OC] = REGIONS as string[], TOUR = [EU, ME, AS, OC, AF, SA, NA];
/** la place d'un pays dans le tour, à l'intérieur de sa région */
const place = (cc: string): number => { const l = LAND.get(cc); if (!l) return 0; const [x, y] = l.ll; return l.r === AF ? -x : l.r === NA || l.r === SA ? y : x; };
/** le tour du disque, partagé entre les pays : large quand il y a beaucoup de genres, jamais au point d'écraser les autres */
export function sectors(ids: string[]): Sector[] {
  const n = new Map<string, number>(); ids.forEach(id => { const c = countryOf(id); if (LAND.has(c)) n.set(c, (n.get(c) || 0) + 1); });
  const l = [...n].map(([cc, k]) => ({cc, n: k, region: LAND.get(cc)!.r, w: Math.max(1.3, k ** .78)})).sort((a, b) => TOUR.indexOf(a.region) - TOUR.indexOf(b.region) || place(a.cc) - place(b.cc));
  const all = l.reduce((s, x) => s + x.w, 0), eu = l.filter(x => x.region === EU).reduce((s, x) => s + x.w, 0); let a = -eu / all / 2 * TAU;     // l'Europe à cheval sur le haut
  return l.map(x => { const from = a; a += x.w / all * TAU; return {cc: x.cc, region: x.region, n: x.n, from, to: a}; });
}
/** pose tous les genres qui s'écoutent, vus depuis `home` */
export function layout(home: string[]): Plate {
  const near = around(home, 99), ids = allLinked().filter(id => plays(id) && near.has(id) && LAND.has(countryOf(id))), tour = sectors(ids), by = new Map(tour.map(s => [s.cc, s])), dots: Dot[] = [];
  /* une étape sans disque n'a pas de point : le trait passe à la suivante */
  const back = (id: string) => { let p = near.get(id)?.prev || null; for (let n = 0; p && n < 30 && !plays(p); n++) p = near.get(p)?.prev || null; return p; };
  const steps = (id: string) => { let n = 0; for (let p = near.get(id)?.prev; p && n < 30; p = near.get(p)?.prev) n++; return n; };
  const line = ids.map(id => ({id, d: near.get(id)!.d, pop: popularite(id)})).sort((a, b) => a.d - b.d || b.pop - a.pop), far = line[line.length - 1]?.d || 1, turn = new Map<string, number>();
  const rad = new Map(line.map((g, i) => [g.id, HOLE + .035 + (RIM - .045 - HOLE - .035) * (.3 * (g.d / far) + .7 * Math.sqrt(i / Math.max(1, line.length - 1)))]));
  /* les plus connus choisissent leur place d'abord : chacun prend, dans son pays, l'endroit le plus dégagé */
  for (const g of [...line].sort((a, b) => b.pop - a.pop)) {
    const s = by.get(countryOf(g.id))!, r = rad.get(g.id)!, k0 = turn.get(s.cc) || 0; turn.set(s.cc, k0 + 1); let best = {x: 0, y: 0, m: -1}; const w = s.to - s.from, pad = Math.min(w * .12, .03);
    for (let k = 0; k < 12; k++) { const a = s.from + pad + (w - 2 * pad) * ((.5 + (k0 * 12 + k) * .61803) % 1), q = r + ((k % 3) - 1) * .014, x = Math.sin(a) * q, y = -Math.cos(a) * q; let m = 9; for (const o of dots) { const e = (o.x - x) ** 2 + (o.y - y) ** 2; if (e < m) m = e; } if (m > best.m) best = {x, y, m}; }
    const z = near.get(g.id)!; dots.push({id: g.id, x: best.x, y: best.y, d: g.d, steps: steps(g.id), src: z.src, prev: back(g.id), color: info(g.id)!.color, pop: g.pop, cc: s.cc});
  }
  return {dots, byId: new Map(dots.map(d => [d.id, d])), sectors: tour};
}
/** les genres sous le doigt, le plus proche d'abord ; à distance égale, le plus connu */
export const nearest = (p: Plate, x: number, y: number, n = 6): Dot[] => p.dots.map(d => ({d, m: Math.hypot(d.x - x, d.y - y) - d.pop * .00012})).sort((a, b) => a.m - b.m).slice(0, n).map(e => e.d);
/** le trajet, du centre jusqu'au genre : les genres par où passe la parenté (les étapes sans disque n'ont pas de point) */
export function path(p: Plate, id: string): Dot[] { const out: Dot[] = []; for (let d = p.byId.get(id), k = 0; d && k < 30; k++) { out.unshift(d); d = d.prev ? p.byId.get(d.prev) : undefined; } return out; }
/** les régions telles qu'on les écrit (à passer dans T) */
export const REGION_NAMES = [tk("Europe"), tk("Afrique"), tk("Moyen-Orient"), tk("Asie"), tk("Amérique du Nord"), tk("Amérique du Sud"), tk("Océanie")];
/** ce qu'on grave sur le tour : les pays assez larges, puis le nom de la région là où aucun pays n'est assez large */
export function engraved(tour: Sector[], min = .17): {cc?: string; region?: string; at: number; w: number}[] {
  const out: {cc?: string; region?: string; at: number; w: number}[] = []; let run: Sector[] = [];
  const flush = () => { const w = run.length ? run[run.length - 1].to - run[0].from : 0; if (w > .3) out.push({region: run[0].region, at: run[0].from + w / 2, w}); run = []; };
  for (const s of tour) { const w = s.to - s.from; if (w >= min) { flush(); out.push({cc: s.cc, at: s.from + w / 2, w}); continue; } if (run.length && run[0].region !== s.region) flush(); run.push(s); } flush();
  return out;
}
/** d'où l'on part : les genres qu'on écoute le plus, les récents comptant davantage */
export function homeOf(log: readonly {sc?: string | null; t: number}[], liked: (string | null | undefined)[] = [], now = Date.now()): string[] {
  const w = new Map<string, number>(), add = (id: string | null | undefined, k: number) => { if (id && plays(id) && info(id)) w.set(id, (w.get(id) || 0) + k); };
  log.slice(0, 400).forEach(e => add(e.sc, 1 / (1 + Math.max(0, now - e.t) / 26e8))); liked.forEach(id => add(id, 1.6));
  const ok = new Set(allLinked()); return [...w].filter(([id]) => ok.has(id)).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([id]) => id);
}
