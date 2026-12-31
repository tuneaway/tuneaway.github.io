/* =====================================================================
   MON ÉTAGÈRE, la tête : quand chaque disque est sorti pour la dernière fois, comment on les range, et lequel poser ce soir.
   Calcul pur (tests/etagere.test.ts). Rien n'est deviné : une raison n'est donnée que si les dates la prouvent.
   ===================================================================== */
import {midnight} from "../../core/util";

export const DAY = 864e5, MONTH = 30.44 * DAY;
export interface Rec<T = unknown> { k: string; al: T; /** arrivé sur l'étagère */ at: number; /** posé pour la dernière fois (0 : jamais) */ last: number; n: number; /** famille de genre */ fam: string | null; year: number | null; artist: string }
export type Why = {id: "never"} | {id: "asleep"; months: number} | {id: "birthday"; years: number} | {id: "vein"} | {id: "change"};
export interface Pick<T = unknown> { r: Rec<T>; why: Why }

/** sorties de chaque disque : ce qu'on a noté soi-même et ce qu'on a écouté dans l'appli ; deux écoutes le même jour = une sortie */
export function tally(spins: readonly {k: string; at: number}[], log: readonly {k: string; t: number}[]): Map<string, {last: number; n: number}> {
  const out = new Map<string, {last: number; n: number}>(), days = new Set<string>(), add = (k: string, t: number) => { let w = out.get(k); if (!w) out.set(k, w = {last: 0, n: 0}); const d = k + "@" + midnight(t); if (!days.has(d)) { days.add(d); w.n++; } if (t > w.last) w.last = t; };
  spins.forEach(s => add(s.k, s.at)); log.forEach(e => add(e.k, e.t)); return out;
}
/** toutes les raisons vraies de sortir ce disque aujourd'hui, la plus parlante d'abord */
export function reasons(r: Rec, vein: ReadonlySet<string>, now: number): Why[] {
  const out: Why[] = [], age = r.year ? new Date(now).getFullYear() - r.year : 0;
  if (!r.last && now - r.at > 3 * DAY) out.push({id: "never"});
  if (r.last && now - r.last > 2 * MONTH) out.push({id: "asleep", months: Math.floor((now - r.last) / MONTH)});
  if (age >= 10 && age % 10 === 0) out.push({id: "birthday", years: age});
  if (r.fam && vein.has(r.fam) && now - r.last > 5 * DAY) out.push({id: "vein"});
  return out;
}
/** le disque de ce soir : jamais deux fois le même d'affilée, et une raison différente de la précédente quand c'est possible */
export function tonight<T>(L: readonly Rec<T>[], o: {vein?: ReadonlySet<string>; seen?: ReadonlySet<string>; lastWhy?: Why["id"] | null; now?: number; rnd?: () => number} = {}): Pick<T> | null {
  const now = o.now ?? Date.now(), rnd = o.rnd || Math.random, vein = o.vein || new Set<string>(); let pool = L.filter(r => !o.seen?.has(r.k)); if (!pool.length) pool = [...L]; if (!pool.length) return null;
  const fresh = pool.filter(r => now - r.last > 12 * 36e5); if (fresh.length) pool = fresh;                      // déjà posé aujourd'hui : pas deux fois
  const all: Pick<T>[] = pool.flatMap(r => reasons(r, vein, now).map(why => ({r, why}))), by = new Map<Why["id"], Pick<T>[]>(); all.forEach(p => { const l = by.get(p.why.id); if (l) l.push(p); else by.set(p.why.id, [p]); });
  let ids = [...by.keys()].filter(i => i !== o.lastWhy); if (!ids.length) ids = [...by.keys()]; if (!ids.length) return {r: pool[Math.floor(rnd() * pool.length)], why: {id: "change"}};
  const l = by.get(ids[Math.floor(rnd() * ids.length)])!; if (l[0].why.id === "asleep") { l.sort((a, b) => a.r.last - b.r.last); return l[Math.floor(rnd() * Math.min(l.length, Math.max(3, l.length / 3)))]; }   // les plus oubliés d'abord
  return l[Math.floor(rnd() * l.length)];
}
export type Order = "color" | "year" | "fam" | "artist" | "asleep";
export interface Group<T = unknown> { key: string; list: Rec<T>[] }
const hueOf = (c: string): [number, number, number] => { const m = /^#(..)(..)(..)$/.exec(c); if (!m) return [0, 0, .5]; const [r, g, b] = m.slice(1).map(x => parseInt(x, 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; return [d ? (mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 : 0, mx ? d / mx : 0, mx]; };
/** range l'étagère ; les intercalaires portent la clé du groupe (décennie, famille, lettre, oubli) */
export function arrange<T>(L: readonly Rec<T>[], order: Order, color: (r: Rec<T>) => string, now = Date.now()): Group<T>[] {
  const g = new Map<string, Rec<T>[]>(), put = (k: string, r: Rec<T>) => { const l = g.get(k); if (l) l.push(r); else g.set(k, [r]); }, az = (a: Rec, b: Rec) => a.artist.localeCompare(b.artist, undefined, {sensitivity: "base"}) || (a.year || 0) - (b.year || 0);
  if (order === "color") { const H = new Map(L.map(r => [r.k, hueOf(color(r))])), grey = (r: Rec) => H.get(r.k)![1] < .16; return [{key: "", list: [...L].sort((a, b) => { const x = H.get(a.k)!, y = H.get(b.k)!, p = +grey(a) - +grey(b); return p || (grey(a) ? y[2] - x[2] : x[0] - y[0] || y[2] - x[2]); })}]; }
  if (order === "year") { [...L].sort((a, b) => (a.year || 9999) - (b.year || 9999) || az(a, b)).forEach(r => put(r.year ? String(Math.floor(r.year / 10) * 10) : "", r)); return [...g].map(([key, list]) => ({key, list})); }
  if (order === "fam") { [...L].sort(az).forEach(r => put(r.fam || "", r)); return [...g].map(([key, list]) => ({key, list})).sort((a, b) => +!a.key - +!b.key || b.list.length - a.list.length); }
  if (order === "artist") { [...L].sort(az).forEach(r => { const c = r.artist.normalize("NFD").replace(/^(the|les|la|le|los|el)\s+/i, "").charAt(0).toUpperCase(); put(/[A-Z]/.test(c) ? c : "#", r); }); return [...g].map(([key, list]) => ({key, list})).sort((a, b) => a.key < b.key ? -1 : 1); }
  const step = (r: Rec) => !r.last ? "0" : now - r.last > 365 * DAY ? "1" : now - r.last > 3 * MONTH ? "2" : "3"; [...L].sort((a, b) => a.last - b.last || a.at - b.at).forEach(r => put(step(r), r)); return [...g].map(([key, list]) => ({key, list}));
}
/** partage les groupes en planches pleines : ce qui ne tient pas passe à la planche du dessous ; `w` = largeur d'une tranche, `div` = d'un intercalaire */
export function planks<T>(G: readonly Group<T>[], W: number, w: (r: Rec<T>) => number, div: number): ({key: string} | Rec<T>)[][] {
  const out: ({key: string} | Rec<T>)[][] = [[]]; let x = 0; const push = (o: {key: string} | Rec<T>, k: number) => { if (x + k > W && out[out.length - 1].length) { out.push([]); x = 0; } out[out.length - 1].push(o); x += k; };
  for (const g of G) { if (g.key && x + div + (g.list[0] ? w(g.list[0]) : 0) > W) x = W; if (G.length > 1 || g.key) push({key: g.key}, div); g.list.forEach(r => push(r, w(r))); } return out;
}
