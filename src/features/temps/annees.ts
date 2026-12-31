/* =====================================================================
   REMONTER LE TEMPS, les données : ce que chaque pays écoutait, année par année. Calcul pur, sans écran (tests/temps.test.ts).
   Chansons : data/annees.ts (choisies à la main ; titre retrouvé chez Apple, année contrôlée).
   ===================================================================== */
import {YEARS} from "../../data/annees";
import {COUNTRIES} from "../../data/countries";
import {songOf} from "../../shared/song";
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

/** où poser les pochettes sur le globe : une par pays, celle qu'on entend d'abord ; trop serrées, les suivantes ne sont qu'un point */
export interface Pin { cc: string; x: number; y: number; big: boolean }
export function spread(at: {cc: string; p: [number, number] | null}[], now: string, gap: number): Pin[] {
  const out: Pin[] = []; for (const {cc, p} of [...at].sort((a, b) => Number(b.cc === now) - Number(a.cc === now))) if (p) out.push({cc, x: p[0], y: p[1], big: !out.some(o => o.big && Math.hypot(o.x - p[0], o.y - p[1]) < gap)}); return out;
}

/* ---------- lien partagé : #annee=1987 ---------- */
export const yearHash = (y: number) => `#annee=${y}`;
export function readYear(hash: string): number | null { const x = /^#annee=(\d{4})$/.exec(hash || ""), y = x ? +x[1] : 0; return y >= FIRST && y <= LAST ? y : null; }
