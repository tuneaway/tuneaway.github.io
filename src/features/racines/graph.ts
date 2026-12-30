/* =====================================================================
   RACINES, le moteur : qui vient de qui, et par où passer pour aller d'un genre à un autre.
   Données pures, sans écran (tests/racines.test.ts). Liens : data/racines.ts (Wikipédia, CC BY-SA).
   ===================================================================== */
import {KIN, ROOTS} from "../../data/racines";
import {popularite} from "../../data/artistes";
import {familyOf, worldById} from "../../data/mondial";
import {SCENE_FAM} from "../../data/vedettes";
import {sceneById} from "../discovery/discover";
import * as CUR from "../discovery/curation";
import type {Scene} from "../discovery/types";
import {COUNTRIES as COUNTRIES_JS} from "../../data/countries";
import {countryName, getLang, LANGS} from "../../i18n/i18n";

const SC = CUR.SC as unknown as Map<string, Scene>;
const FR: Record<string, string> = Object.fromEntries((COUNTRIES_JS as unknown as {c: string; name: string}[]).map(c => [c.c, c.name]));

/** sure : les articles des deux genres le disent */
export interface Kin { id: string; sure: boolean }
const UP = new Map<string, Kin[]>(), DOWN = new Map<string, Kin[]>(), OLD = new Map<string, string[]>();
const put = <X>(m: Map<string, X[]>, k: string, x: X) => { const l = m.get(k); if (l) l.push(x); else m.set(k, [x]); };
for (const line of KIN.split("\n")) {
  const [c, list] = line.split("<");
  for (const raw of list.split(",")) {
    if (raw[0] === "_") { put(OLD, c, raw); continue; }
    const sure = raw.endsWith("*"), p = sure ? raw.slice(0, -1) : raw; put(UP, c, {id: p, sure}); put(DOWN, p, {id: c, sure});
  }
}
const NAMES = new Map(ROOTS.split("\n").map(l => { const [k, ...n] = l.split("|"); return [k, n] as const; }));

/** ce qu'on écrit d'un genre, qu'il soit signé ou de l'Atlas ; toujours dans la langue choisie */
export interface Info { id: string; nom: string; ville: string; pays: string; annees: string; color: string }
export function info(id: string): Info | null {
  const s = SC.get(id), g = s ? undefined : worldById.get(id), x = s || g; if (!x) return null;
  return {id, nom: x.nom, ville: s ? s.lieu.split(" · ")[0] : g!.ville, pays: landName(x.pays), annees: x.annees, color: familyOf(s ? SCENE_FAM[id] : g!.fam)?.[2] || x.acc};
}
/** le nom d'un pays dans la langue choisie */
export const landName = (cc: string) => countryName(cc, FR[cc] || cc);
const page = (id: string) => SC.has(id) || worldById.has(id);
/** le genre a-t-il de quoi faire écouter quelque chose ? */
export const plays = (id: string) => !!sceneById(id);
/** les plus sûrs, puis les plus connus d'abord */
const order = (l: Kin[] | undefined) => (l || []).filter(k => page(k.id)).sort((a, b) => Number(b.sure) - Number(a.sure) || popularite(b.id) - popularite(a.id));
export const parents = (id: string) => order(UP.get(id));
export const children = (id: string) => [...(DOWN.get(id) || [])].filter(k => page(k.id)).sort((a, b) => popularite(b.id) - popularite(a.id));
/** origines qui n'ont pas de fiche dans l'Atlas (chants de travail, musique classique…), dans la langue choisie */
export const older = (id: string): string[] => { const i = Math.max(0, LANGS.findIndex(l => l[0] === getLang())); return (OLD.get(id) || []).map(k => NAMES.get(k)?.[i] || "").filter(Boolean); };
export const linked = (id: string) => UP.has(id) || DOWN.has(id);
export const allLinked = () => [...new Set([...UP.keys(), ...DOWN.keys()])].filter(page);
const degree = (id: string) => (UP.get(id)?.length || 0) + (DOWN.get(id)?.length || 0);

/* ---------- aller d'un genre à un autre ----------
   Le chemin le plus parlant, pas seulement le plus court : on préfère les liens sûrs, les genres qui s'écoutent, et on évite de passer
   par les très grands carrefours (la pop relie tout à tout) ou de monter et descendre sans cesse. */
export interface Step { id: string; /** par rapport à l'étape d'avant : « up » = elle vient de celle-ci, « down » = elle a donné celle-ci */ via: "up" | "down" | null }
const toll = (id: string) => (plays(id) ? 0 : 2.5) + (degree(id) > 50 ? 1.1 : degree(id) > 25 ? .5 : 0);
type Dir = "up" | "down" | null;
interface Node { id: string; dir: Dir; d: number; from: Node | null }
/** les distances depuis plusieurs genres de départ, ou jusqu'à `to` ; le plus proche d'abord */
function walk(from: string[], to: string | null, max: number): Map<string, Node> {
  const best = new Map<string, number>(), done = new Map<string, Node>(), open: Node[] = [];
  const push = (n: Node) => { const k = n.id + (n.dir || ""); if ((best.get(k) ?? Infinity) <= n.d) return; best.set(k, n.d); let lo = 0, hi = open.length; while (lo < hi) { const m = (lo + hi) >> 1; if (open[m].d > n.d) lo = m + 1; else hi = m; } open.splice(lo, 0, n); };
  from.forEach(id => push({id, dir: null, d: 0, from: null}));
  while (open.length) {
    const n = open.pop()!; if (n.d > max) break; if (best.get(n.id + (n.dir || ""))! < n.d) continue;
    if (!done.has(n.id)) done.set(n.id, n); if (n.id === to) break;
    const go = (k: Kin, dir: "up" | "down") => { if (page(k.id)) push({id: k.id, dir, d: n.d + 1 + (k.sure ? 0 : .35) + (n.dir === "down" && dir === "up" ? 2.4 : n.dir === "up" && dir === "down" ? .5 : 0) + (k.id === to ? 0 : toll(k.id)), from: n}); };
    UP.get(n.id)?.forEach(k => go(k, "up")); DOWN.get(n.id)?.forEach(k => go(k, "down"));
  }
  return done;
}
export function route(a: string, b: string): Step[] | null {
  if (a === b || !linked(a) || !linked(b)) return null;
  let n: Node | null = walk([a], b, Infinity).get(b) || null; if (!n) return null;
  const out: Step[] = []; for (; n; n = n.from) out.unshift({id: n.id, via: n.dir}); return out;
}
/** l'ancêtre dont on raconte le mieux la descendance : trois à six pas en remontant, un genre sans parent si possible, connu et qui s'écoute */
export function origin(id: string): string | null {
  let best: string | null = null, top = -Infinity; const seen = new Map([[id, 0]]), next = [id];
  for (const x of next) { const d = seen.get(x)!; if (d) { const s = (plays(x) ? 40 : -60) + (UP.has(x) ? 0 : 60) + popularite(x) * .5 + (d < 2 ? -80 : d <= 5 ? d * 8 : 0); if (s > top) { top = s; best = x; } } if (d < 6) for (const k of UP.get(x) || []) if (page(k.id) && !seen.has(k.id)) { seen.set(k.id, d + 1); next.push(k.id); } }
  return best;
}
/** tout ce qu'on atteint depuis ces genres, avec la distance et le genre de départ le plus proche */
export function around(from: string[], max = 9): Map<string, {d: number; src: string; prev: string | null; via: Dir}> {
  const out = new Map<string, {d: number; src: string; prev: string | null; via: Dir}>();
  for (const [id, n] of walk(from.filter(linked), null, max)) { let s = n; while (s.from) s = s.from; out.set(id, {d: n.d, src: s.id, prev: n.from?.id || null, via: n.dir}); }
  return out;
}
/** deux genres connus et éloignés, reliés par quatre à sept disques ; `rnd` pour les tests */
export function surprise(rnd: () => number = Math.random): [string, string] {
  const pool = allLinked().filter(id => plays(id)).sort((a, b) => popularite(b) - popularite(a)).slice(0, 220), pick = () => pool[Math.floor(rnd() * pool.length)];
  for (let k = 0; k < 60; k++) { const a = pick(), b = pick(), r = route(a, b); if (r && r.length >= 4 && r.length <= 7 && r.every(s => plays(s.id))) return [a, b]; }
  return ["bossa", "techno"];
}
