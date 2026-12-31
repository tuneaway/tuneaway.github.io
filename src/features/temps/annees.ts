/* =====================================================================
   REMONTER LE TEMPS, les données : ce que chaque pays écoutait, année par année. Calcul pur, sans écran (tests/temps.test.ts).
   Chansons : data/annees.ts (choisies à la main ; titre retrouvé chez Apple, année contrôlée).
   ===================================================================== */
import {YEARS} from "../../data/annees";
import {COUNTRIES} from "../../data/countries";
import {songOf} from "../../shared/song";
import {unpack} from "../../services/data";
import {fetchT} from "../../services/net";
import type {Album} from "../../core/types";

export interface Hit { /** pays (code) */ cc: string; ll: [number, number]; al: Album }
const RAW = new Map<number, string[]>(), MADE = new Map<number, Hit[]>(), LL = new Map((COUNTRIES as unknown as {c: string; ll: [number, number]}[]).map(c => [c.c, c.ll]));
for (const block of YEARS.split(/\n(?=>)/)) { const [y, ...l] = block.slice(1).split("\n"); RAW.set(+y, l.filter(Boolean)); }   // seul le « > » d'un début de ligne compte : un titre peut en contenir un
export const FIRST = Math.min(...RAW.keys()), LAST = Math.max(...RAW.keys());
export const allYears = () => [...RAW.keys()].sort((a, b) => a - b);
export const near = (y: number) => Math.max(FIRST, Math.min(LAST, Math.round(y) || LAST));
/** les chansons d'une année ; toujours les mêmes objets, pour que le lecteur les reconnaisse */
export function hitsOf(y: number): Hit[] {
  const had = MADE.get(y); if (had) return had; const l: Hit[] = [];
  for (const r of RAW.get(y) || []) { const i = r.indexOf("|"), cc = r.slice(0, i), al = songOf(r.slice(i + 1)), ll = LL.get(cc); if (al && ll) l.push({cc, ll, al: {...al, cc2: cc}}); }
  MADE.set(y, l); return l;
}

/* Les disques de l'année partout sur le globe (public/temps/<année>.json, fabriqué par tools/temps/5-disques.mjs) : lus quand on arrive sur l'année, chacun dans la ville de l'artiste.
   at = la ville des chansons choisies à la main (0 = le milieu du pays) ; d = [numéro Apple, disque, année, pochette, boutique, format, artiste, pays, lon, lat] */
type Row = [number, string, number, string, string, string, string, string, number, number]; interface YearFile { at: ([number, number] | 0)[]; d: Row[] }
const FULL = new Map<number, Hit[]>(), BUSY = new Map<number, Promise<Hit[]>>();
/** tout ce qu'on a de l'année pour l'instant : les chansons, puis les disques s'ils sont déjà arrivés */
export const ofYear = (y: number): Hit[] => FULL.get(y) || hitsOf(y);
/** va chercher les disques de l'année ; hors ligne, il reste les chansons */
export function fillYear(y: number): Promise<Hit[]> {
  const had = FULL.get(y); if (had) return Promise.resolve(had); let p = BUSY.get(y);   // demandée deux fois en même temps : une seule réponse, les mêmes objets
  if (!p) { p = askYear(y).finally(() => BUSY.delete(y)); BUSY.set(y, p); } return p;
}
async function askYear(y: number): Promise<Hit[]> {
  try {
    const r = await fetchT("temps/" + y + ".json", {}, 8000); if (!r.ok) return hitsOf(y); const f = await r.json() as YearFile, l = hitsOf(y).map((h, i) => ({...h, ll: f.at[i] || h.ll}));
    for (const x of f.d) { const al = unpack(x.slice(0, 7), x[6]) as Album | null; if (al) l.push({cc: x[7], ll: [x[8], x[9]], al: {...al, cc2: x[7]}}); }
    fan(l); FULL.set(y, l); return l;
  } catch (e) { return hitsOf(y); }
}
/** plusieurs disques au même endroit : ils s'ouvrent en spirale autour de la ville, à une place qui ne change jamais (en s'approchant, on les a tous) */
export function fan(l: Hit[], step = .36): void {
  const towns: {ll: [number, number]; n: number}[] = [];
  for (const h of l) { const o = towns.find(o => Math.hypot(o.ll[0] - h.ll[0], o.ll[1] - h.ll[1]) < .6); if (!o) { towns.push({ll: h.ll, n: 0}); continue; } const n = ++o.n, r = step * Math.sqrt(n) * 1.5, a = n * 2.39996; h.ll = [o.ll[0] + r * Math.cos(a) / Math.cos(o.ll[1] * Math.PI / 180), o.ll[1] + r * Math.sin(a)]; }
}

/** les pochettes à l'écran, dans l'ordre d'importance, celle qu'on entend d'abord ; trop serrées, les suivantes ne sont qu'un point (null = derrière le globe) */
export function spread(at: ([number, number] | null)[], now: number, gap: number): ("big" | "dot" | null)[] {
  const out: ("big" | "dot" | null)[] = at.map(() => null), big: [number, number][] = [];
  for (const i of now >= 0 ? [now, ...at.keys()] : at.keys()) { const p = at[i]; if (!p || out[i]) continue; if (big.some(o => Math.hypot(o[0] - p[0], o[1] - p[1]) < gap)) out[i] = "dot"; else { out[i] = "big"; big.push(p); } } return out;
}
/** le disque sous le doigt : le plus proche, à portée ; une pochette passe avant un point */
export function under(at: ([number, number] | null)[], kind: ("big" | "dot" | null)[], x: number, y: number, reach = 26): number {
  let best = -1, d = reach; at.forEach((p, i) => { if (!p || !kind[i]) return; const e = Math.hypot(p[0] - x, p[1] - y) - (kind[i] === "big" ? 9 : 0); if (e < d) { d = e; best = i; } }); return best;
}

/* ---------- lien partagé : #annee=1987 ---------- */
export const yearHash = (y: number) => `#annee=${y}`;
export function readYear(hash: string): number | null { const x = /^#annee=(\d{4})$/.exec(hash || ""), y = x ? +x[1] : 0; return y >= FIRST && y <= LAST ? y : null; }
