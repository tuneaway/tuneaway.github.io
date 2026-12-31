/* =====================================================================
   SORTIES, côté Apple : une seule question donne les derniers disques de 40 artistes. La réponse nettoyée est gardée la journée
   (copie qu'on peut jeter : hors « ph17: ») et montrée tout de suite la fois suivante, le temps d'en redemander une.
   ===================================================================== */
import {putRaw, slim} from "../../core/store";
import type {Album} from "../../core/types";
import {ukey} from "../../core/util";
import {artistNum, bump, NOW, ownersOf, recentOf} from "../../services/data";
import {loadArtists, popularite, WORLD_ARTISTS} from "../../data/artistes";
import {WORLD} from "../../data/mondial";
import {numberOf} from "../../data/numeros";
import {sceneArtists, sceneById} from "../discovery/discover";
import {idOf, lately, tidy, type Out, type Row, type Want} from "./agenda";
import {loves, type Love} from "./who";

/** « mine » = mes artistes ; « f:jazz » = une famille ; « g:morna » = un genre */
export type Scope = string;
export interface News { at: number; /** à qui on a demandé : la liste change, on redemande */ who: string; L: Out[] }
const KEY = "ph17so:", HALF = 432e5, CHUNK = 40, MINE = 80, FAM = 40, TOPS = 14, SINCE = 2020;
const read = <T>(k: string): T | null => { try { return JSON.parse(localStorage.getItem(KEY + k) || "null") as T | null; } catch (e) { return null; } };
const write = (k: string, v: unknown) => { try { putRaw(KEY + k, JSON.stringify(v)); } catch (e) { /* mémoire pleine : on redemandera */ } };
/** les mêmes artistes, dans n'importe quel ordre */
const sig = (W: readonly Want[]) => W.length + ":" + W.map(w => w.am).sort((a, b) => a - b).reduce((h, x) => (h * 31 + x) >>> 0, 7).toString(36);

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
/** une famille : ses genres les plus connus, un artiste de chacun à son tour */
function ofFamily(fam: string): Want[] {
  const G = WORLD.filter(g => g.fam === fam).map(g => ({p: popularite(g.id), A: (WORLD_ARTISTS.get(g.id) || []).filter(a => a.am && plays(a))})).filter(x => x.A.length).sort((a, b) => b.p - a.p).slice(0, TOPS), out = new Map<number, Want>();
  for (let i = 0; i < 12 && out.size < FAM; i++) for (const {A} of G) { const a = A[i]; if (a && out.size < FAM) out.set(a.am!, {n: a.n, am: a.am!}); }
  return [...out.values()];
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
    const {W, later} = await wanted(s), old = kept(s); let who = sig(W); if (old && old.who === who && today(old) && !force) return old;
    const rows: Row[] = []; let bad = 0, sent = 0;
    const list = (): News => ({at: Date.now(), who, L: lately(tidy(rows, W), W.length, new Date(), s === "mine" ? 18 : 6).map(x => ({...x, al: slim(x.al) as unknown as Album}))});
    const ask = async (A: Want[]) => { const cut: Want[][] = []; for (let i = 0; i < A.length; i += CHUNK) cut.push(A.slice(i, i + CHUNK)); sent += cut.length; await Promise.all(cut.map(async c => { try { rows.push(...await recentOf(c.map(w => w.am), s === "mine" ? 10 : 6, prioOf(s), "news:" + s) as Row[]); if (rows.length) { const n = list(); sofar.set(s, n); ears.get(s)?.forEach(f => f(n)); } } catch (e) { bad++; } })); };
    await ask(W); if (sent && bad === sent) throw new Error("apple");
    const more = await later(); if (more.length) { W.push(...more); who = sig(W); await ask(more); }
    const n = list(); if (!bad) write(s, n); return n;                                        // une réponse manque : montrée, mais pas gardée
  })().finally(() => { run.delete(s); ears.delete(s); sofar.delete(s); }); run.set(s, p); return p;
}

/* ---------- ce qui est nouveau depuis la dernière visite ---------- */
export const unseen = (L: readonly Out[]) => { const v = read<{ids: string[]}>("vu"); return v ? L.filter(x => x.kind !== "single" && !v.ids.includes(idOf(x))).slice(0, 40) : []; };
export const markSeen = (L: readonly Out[]) => write("vu", {ids: L.map(idOf)});
