/* =====================================================================
   SORTIES, côté Apple : une seule question donne les derniers disques de 40 artistes ; pour un genre, on lit aussi les meilleures ventes de plusieurs pays. La réponse nettoyée est gardée la journée
   (copie qu'on peut jeter : hors « ph17: ») et montrée tout de suite la fois suivante, le temps d'en redemander une.
   ===================================================================== */
import {putRaw, slim} from "../../core/store";
import type {Album} from "../../core/types";
import {ukey} from "../../core/util";
import {artistNum, bump, chartOf, NOW, ownersOf, recentOf} from "../../services/data";
import {loadArtists, popularite, SCENE_AM, SCENE_F, WORLD_ARTISTS} from "../../data/artistes";
import {WORLD} from "../../data/mondial";
import {numberOf} from "../../data/numeros";
import {sceneArtists, sceneById} from "../discovery/discover";
import {byLabel, idOf, lately, tidy, type Out, type Row, type Want} from "./agenda";
import {loves, type Love} from "./who";

/** « mine » = mes artistes ; « f:jazz » = une famille ; « g:morna » = un genre */
export type Scope = string;
export interface News { at: number; /** à qui on a demandé : la liste change, on redemande */ who: string; L: Out[] }
const KEY = "ph17so:", HALF = 432e5, CHUNK = 40, MINE = 80, FAM = 120, SINCE = 2020, EACH = 16;
const read = <T>(k: string): T | null => { try { return JSON.parse(localStorage.getItem(KEY + k) || "null") as T | null; } catch (e) { return null; } };
const write = (k: string, v: unknown) => { try { putRaw(KEY + k, JSON.stringify(v)); } catch (e) { /* mémoire pleine : on redemandera */ } };
/** les mêmes artistes, dans n'importe quel ordre (« 2: » : la liste d'avant le 31/12, sans les meilleures ventes, est redemandée) */
const sig = (W: readonly Want[]) => "2:" + W.length + ":" + W.map(w => w.am).sort((a, b) => a - b).reduce((h, x) => (h * 31 + x) >>> 0, 7).toString(36);

/** ce qu'on avait la dernière fois (jamais d'attente devant un écran vide) */
export const kept = (s: Scope): News | null => { const n = read<News>(s); return n && Array.isArray(n.L) ? n : null; };
const today = (n: News) => Date.now() - n.at < HALF && new Date(n.at).toDateString() === new Date().toDateString();

/* ---------- la file d'attente d'Apple : la liste qu'on a sous les yeux passe devant, la dernière touchée d'abord ---------- */
const fast = new Map<Scope, number>(), prioOf = (s: Scope) => fast.get(s) ?? 3; let hurry = 0;
export function rush(s: Scope) { const p = NOW - 1 - ++hurry / 1000; fast.set(s, p); bump("news:" + s, p); }

/* ---------- à qui demander ---------- */
/** le numéro Apple de chaque artiste aimé : déjà connu, celui de la liste vérifiée de l'Atlas, ou celui d'un de ses disques. Les autres (later) se cherchent par leur nom exact, quatre au plus, une fois la première réponse affichée ; introuvable : on n'insiste pas avant un mois. */
async function numbers(L: Love[], tag: string): Promise<{W: Want[]; later: () => Promise<Want[]>}> {
  const m = (read<{m: Record<string, number>}>("am") || {m: {}}).m || {}, now = Math.floor(Date.now() / 864e5), left = L.filter(x => !(x.am = x.am || (m[ukey(x.n)] > 0 ? m[ukey(x.n)] : null))), save = () => write("am", {m});
  if (left.length) {
    await loadArtists(); left.forEach(x => { x.am = numberOf(x.n); });
    const ask = left.filter(x => !x.am && x.ids.length); if (ask.length) (await ownersOf(ask.map(x => x.ids[0]), prioOf("mine"), tag).catch(() => []) as {id: string; am: number}[]).forEach(o => ask.filter(x => x.ids[0] === o.id).forEach(x => { x.am = o.am; }));
    left.forEach(x => { if (x.am) m[ukey(x.n)] = x.am; }); save();
  }
  const want = (x: Love): Want => ({n: x.n, am: x.am!}), tired = (k: string) => m[k] < 0 && now + m[k] < 30, lost = L.filter(x => !x.am && !tired(ukey(x.n))).slice(0, 4);
  return {W: L.filter(x => x.am).map(want), later: async () => { for (const x of lost) { try { x.am = await artistNum(x.n); m[ukey(x.n)] = x.am || -now; } catch (e) { return lost.filter(y => y.am).map(want); } } if (lost.length) save(); return lost.filter(x => x.am).map(want); }};
}
const plays = (a: {dec: number[]}) => a.dec.some(d => d >= SINCE);
/** les artistes vérifiés d'un genre qui jouent encore, puis ceux dont on ne connaît pas les années */
const activeOf = (genre: string) => { const L = (WORLD_ARTISTS.get(genre) || []).filter(a => a.am); return [...L.filter(plays), ...L.filter(a => !a.dec.length)]; };
/** y a-t-il de quoi remplir l'agenda de ce genre ? */
export const hasNews = (genre: string) => !!activeOf(genre).length || !!sceneById(genre)?.items.length;
const ofGenre = (genre: string): Want[] => { const sc = sceneById(genre), L = !sc || sc.arts ? activeOf(genre) : sceneArtists(sc).sort((a, b) => b.tier - a.tier).map(a => ({n: a.n, am: numberOf(a.n)})), out = new Map<number, Want>(); L.forEach(a => { if (a.am && out.size < CHUNK && !out.has(a.am)) out.set(a.am, {n: a.n, am: a.am}); }); return [...out.values()]; };
/** une famille : la moitié pour ses artistes les plus connus, l'autre pour chacun de ses genres à son tour, les plus connus d'abord */
function ofFamily(fam: string): Want[] {
  const G = WORLD.filter(g => g.fam === fam).map(g => ({p: popularite(g.id), A: (WORLD_ARTISTS.get(g.id) || []).filter(a => a.am && plays(a)), old: (WORLD_ARTISTS.get(g.id) || []).filter(a => a.am && !plays(a))})).sort((a, b) => b.p - a.p), out = new Map<number, Want>(), put = (a?: {n: string; am: number | null; f: number}) => { if (a?.am && out.size < FAM) out.set(a.am, {n: a.n, am: a.am, f: a.f}); };
  G.flatMap(x => x.A).sort((a, b) => b.f - a.f).slice(0, FAM / 2).forEach(put); for (let i = 0; i < 12 && out.size < FAM; i++) for (const {A} of G) put(A[i]);
  G.flatMap(x => x.old).sort((a, b) => b.f - a.f).forEach(put);                                 // peu d'artistes en activité (le jazz) : les grands anciens, dont on sort encore des concerts et des rééditions
  return [...out.values()];
}
/** notoriété de chaque artiste vérifié : numéro Apple → 0 à 25 */
const fame = () => { const M = new Map<number, number>(); SCENE_AM.forEach((am, k) => M.set(+am, SCENE_F.get(k) || 0)); WORLD_ARTISTS.forEach(L => L.forEach(a => { if (a.am) M.set(a.am, Math.max(a.f, M.get(a.am) || 0)); })); return M; };

/* ---------- les meilleures ventes : ce qui compte en ce moment, avec les dates d'aujourd'hui ---------- */
/** les genres d'Apple qui font une de nos familles, et les pays où on regarde */
const FEEDS: Record<string, [string, number[]]> = {jazz: ["fr us gb de jp", [11]], soul: ["fr us gb de", [15]], hiphop: ["fr us gb de", [18]], rock: ["fr us gb de", [21, 20]], electro: ["fr us gb de", [7, 17]], pop: ["fr us gb", [14, 51]], latin: ["fr us es mx", [12]], afro: ["fr us gb be", [1203]], roots: ["fr us gb", [10, 6, 24]], art: ["fr us gb de", [5]]}, FRPOP = 50000064, EVERY = ["fr", "us", "gb"];
type Line = Row & {/** rang */ r: number; /** genre d'Apple */ g: number; /** « ℗ 2026 … » */ p: string}; const charts = new Map<string, {at: number; p: Promise<Line[]>}>();
const chart = (cc: string, g: number) => { const k = cc + g, had = charts.get(k); if (had && Date.now() - had.at < HALF) return had.p; const p = chartOf(cc, g).catch(() => chartOf(cc, g)) as Promise<Line[]>; charts.set(k, {at: Date.now(), p}); p.catch(() => charts.delete(k)); return p; };
/** les sorties de l'année parmi les meilleures ventes d'une famille. Pour ne laisser entrer ni remplissage ni inconnu d'un jour, un disque compte s'il est d'un artiste vérifié, s'il se vend parmi tous les genres, ou si un vrai label l'a sorti. */
async function sold(fam: string, F: Map<number, number>): Promise<{L: Row[]; /** classements restés sans réponse */ miss: number}> {
  const [lands, ids] = FEEDS[fam] || ["", []], own = [...(lands ? lands.split(" ") : []).flatMap(c => ids.map(g => [c, g] as [string, number])), ...(fam === "pop" ? [["fr", FRPOP] as [string, number]] : [])]; if (!own.length) return {L: [], miss: 0}; let miss = 0;
  const get = async (L: [string, number][]) => (await Promise.all(L.map(async ([c, g]) => (await chart(c, g).catch(() => { miss++; return []; })).map(x => ({x, c})))) ).flat(), [mine, all] = await Promise.all([get(own), get(EVERY.map(c => [c, 0]))]), key = (x: Line) => x.am + "|" + ukey(x.al.t), from = new Date(); from.setFullYear(from.getFullYear() - 1); const since = from.toISOString().slice(0, 10), here = new Set([...ids, ...(fam === "pop" ? [FRPOP] : [])]);
  if (!mine.length && !all.length) throw new Error("apple"); const M = new Map<string, {row: Line; lands: Set<string>; s: number; top: number}>();
  for (const [L, every] of [[mine, false], [all, true]] as const) for (const {x, c} of L) {
    if (x.d < since) continue; const k = key(x), had = M.get(k); if (!had && every && !here.has(x.g)) continue; const o = had || {row: x, lands: new Set<string>(), s: 0, top: 0}; if (!had) M.set(k, o);
    if (every) o.top = Math.max(o.top, 90 - x.r * .6); else { o.lands.add(c); o.s = Math.max(o.s, 50 - x.r * .5); }
  }
  return {miss, L: [...M.values()].filter(o => F.has(o.row.am) || o.top || byLabel(o.row.p, o.row.al.a, o.row.al.t)).map(({row: {al, d, am, n}, ...o}) => ({al, d, am, n, s: o.s + o.top + 12 * (o.lands.size - 1)}))};
}
const nobody = async (): Promise<Want[]> => [];
const wanted = async (s: Scope) => { if (s === "mine") return numbers(loves().slice(0, MINE), "news:mine"); await loadArtists(); return {W: s.startsWith("g:") ? ofGenre(s.slice(2)) : ofFamily(s.slice(2)), later: nobody}; };

/* ---------- demander ---------- */
const run = new Map<Scope, Promise<News>>(), ears = new Map<Scope, Set<(n: News) => void>>(), sofar = new Map<Scope, News>();
/** la liste du jour ; part = ce qui est déjà arrivé (les réponses viennent l'une après l'autre) */
export function news(s: Scope, part?: (n: News) => void, force = false): Promise<News> {
  if (part) (ears.get(s) || ears.set(s, new Set()).get(s)!).add(part);
  const had = run.get(s); if (had) { const n = sofar.get(s); if (part && n) queueMicrotask(() => part(n)); return had; }   // la rangée qui demande n'est pas encore posée à l'écran
  const p = (async () => {
    const {W, later} = await wanted(s), old = kept(s), fam = s.startsWith("f:") ? s.slice(2) : ""; let who = sig(W); if (old && old.who === who && today(old) && !force) return old;
    await loadArtists(); const F = fame(), rows: Row[] = []; let bad = 0, sent = 0, hits: Row[] = [];
    /* à qui revient chaque disque : ceux qu'on a demandés (les siens : le plus aimé pèse un peu plus), puis les artistes des meilleures ventes */
    const list = (): News => { const A: Want[] = W.map((w, i) => ({...w, f: (F.get(w.am) || 0) + (s === "mine" ? Math.max(0, 8 - i / 4) : 0)})), have = new Set(W.map(w => w.am)); hits.forEach(h => { if (!have.has(h.am)) { have.add(h.am); A.push({n: h.al.a, am: h.am, f: F.get(h.am) || 0}); } }); return {at: Date.now(), who, L: lately(tidy([...rows, ...hits], A), A.length, new Date(), s === "mine" ? 18 : 12).map(x => ({...x, al: slim(x.al) as unknown as Album}))}; }, tell = () => { const n = list(); sofar.set(s, n); ears.get(s)?.forEach(f => f(n)); };
    const ask = async (A: Want[]) => { const cut: Want[][] = []; for (let i = 0; i < A.length; i += CHUNK) cut.push(A.slice(i, i + CHUNK)); sent += cut.length; await Promise.all(cut.map(async c => { try { rows.push(...await recentOf(c.map(w => w.am), EACH, prioOf(s), "news:" + s) as Row[]); if (rows.length) tell(); } catch (e) { bad++; } })); };
    await Promise.all([ask(W), fam ? sold(fam, F).then(({L, miss}) => { hits = L; bad += miss; if (L.length) tell(); }).catch(() => { bad++; }) : null]); if (sent && bad >= sent && !rows.length && !hits.length) throw new Error("apple");
    const more = await later(); if (more.length) { W.push(...more); who = sig(W); await ask(more); }
    const n = list(); if (!bad) write(s, n); return n;                                        // une réponse manque : montrée, mais pas gardée
  })().finally(() => { run.delete(s); ears.delete(s); sofar.delete(s); }); run.set(s, p); return p;
}

/* ---------- ce qui est nouveau depuis la dernière visite ---------- */
export const unseen = (L: readonly Out[]) => { const v = read<{ids: string[]}>("vu"); return v ? L.filter(x => x.kind !== "single" && !v.ids.includes(idOf(x))).slice(0, 40) : []; };
export const markSeen = (L: readonly Out[]) => write("vu", {ids: L.map(idOf)});
