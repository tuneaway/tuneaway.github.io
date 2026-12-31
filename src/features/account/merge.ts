/* =====================================================================
   UN SEUL ENDROIT : LE COMPTE (demande de Tao, 27/12/2026).
   Le téléphone n'est qu'une copie de travail. Quand le compte a changé ailleurs, on réunit les deux versions sans rien demander :
   · base = empreinte de la dernière version commune (ph17auth:base) : elle dit qui a ajouté, modifié ou RETIRÉ quoi ;
   · un ajout, d'un côté ou de l'autre, est toujours gardé ; un retrait compte s'il porte sur quelque chose que l'autre côté n'a pas modifié ;
   · sans base (première connexion de ce téléphone) : on réunit tout, rien n'est retiré ; réglage différent des deux côtés → celui du compte.
   Si ce téléphone n'apporte rien, le résultat est exactement la version du compte (sinon deux appareils se renverraient la balle).
   ===================================================================== */
import {akey, albumHash, foldPast, KEY_PREFIX as P, LOG_MAX, type LogEntry, type Past} from "../../core/store";
import {ukey} from "../../core/util";
import {joinQuiz, isObj} from "../quiz/join";
import {joinMusee} from "../musee/join";

export type Data = Record<string, unknown>;
type Rec = Record<string, unknown>;
type Marks = Record<string, string>;
export interface Base { uid: string; k: Record<string, unknown> }

const mark = (v: unknown) => v === undefined ? "" : albumHash(JSON.stringify(v));
export const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const by = (x: Rec) => akey(x as never);
/** listes : comment reconnaître un élément, ce qui ne compte pas comme une modification (vérifié tout seul par l'app), taille maximale */
const LISTS: Record<string, {id: (x: Rec) => string; skip?: string[]; max?: number}> = {
  side: {id: by, skip: ["cover"], max: 400},
  heart: {id: x => by(x) + "#" + (isObj(x.tr) ? ukey(x.tr.t as string) : ""), skip: ["cover"], max: 1000},
  own: {id: by, skip: ["cover"]},
  want: {id: by, skip: ["cover", "last", "hit"]},
  reviews: {id: x => by(x) + "#" + ukey((x.tr as string) || "")},
  revin: {id: x => String(x.id), max: 500},
  spins: {id: x => x.k + "@" + x.at, max: 3000},
  follow: {id: x => ukey(x.n as string), skip: ["am"], max: 500},
  tastes: {id: x => x.q + "@" + x.at}
};
const at = (x: Rec) => Number(x.at) || 0;
/* la couleur d'une édition s'apprend toute seule (Discogs) : ce n'est pas un geste. Sans cela, un vinyle retiré ailleurs reviendrait, et une ancienne édition écraserait la nouvelle. */
const colorless = (y: Rec): Rec => { if (!isObj(y.ed) || !("col" in y.ed)) return y; const {col: _c, ...ed} = y.ed; return {...y, ed}; };
const sig = (k: string, x: Rec) => { const y = {...x}; (LISTS[k].skip || []).forEach(s => delete y[s]); return mark(colorless(y)); };
/** …mais si un seul des deux côtés connaît la couleur de cette même édition, on la garde */
const withCol = (v: Rec, o: Rec): Rec => isObj(v.ed) && isObj(o.ed) && v.ed.id === o.ed.id && v.ed.col === undefined && o.ed.col !== undefined ? {...v, ed: {...v.ed, col: o.ed.col}} : v;
const recs = (v: unknown) => (v as unknown[]).filter(isObj);

/** numéro de chaque élément ; deux éléments de même numéro dans une liste restent deux (…~1), aucun n'est avalé */
function keyed(L: Rec[], id: (x: Rec) => string): [string, Rec][] {
  const n = new Map<string, number>(); return L.map(x => { const k = albumHash(id(x)), i = n.get(k) || 0; n.set(k, i + 1); return [i ? k + "~" + i : k, x]; });
}
/** réunit deux listes ; sans rien de nouveau ici, rend celle du compte telle quelle */
function joinList(b: Marks | undefined, L: Rec[], R: Rec[], id: (x: Rec) => string, sg: (x: Rec) => string, both?: (x: Rec, y: Rec, k: string) => Rec): Rec[] {
  const l = new Map(keyed(L, id)), seen = new Set<string>(), out: Rec[] = [], extra: Rec[] = []; let changed = false;
  const was = (k: string) => b ? b[k] : undefined;
  keyed(R, id).forEach(([k, y]) => {
    const x = l.get(k); seen.add(k);
    if (!x) { if (was(k) !== undefined && was(k) === sg(y)) changed = true; else out.push(y); return; }          // retiré ici
    const sx = sg(x), sy = sg(y); let v = y;
    if (sx !== sy) v = was(k) === sx ? y : both ? both(x, y, k) : was(k) === sy || at(x) > at(y) || (b && at(x) === at(y)) ? x : y;
    v = withCol(v, v === y ? x : y); if (!same(v, y)) changed = true; out.push(v);
  });
  l.forEach((x, k) => { if (!seen.has(k) && !(was(k) !== undefined && was(k) === sg(x))) extra.push(x); });     // retiré ailleurs : on ne le remet pas
  if (!changed && !extra.length) return R;
  const all = [...extra, ...out];
  return all.some(at) ? all.sort((x, y) => at(y) - at(x)) : all;
}
/** réglages, profil : champ par champ */
function joinFields(b: Marks | undefined, L: Rec, R: Rec): Rec {
  const out: Rec = {...R};
  Object.keys({...R, ...L}).forEach(k => {
    const x = L[k], y = R[k], mx = mark(x), my = mark(y); if (mx === my) return;
    const mine = b ? (b[k] || "") !== mx : y === undefined || y === null || y === "";
    if (mine) { if (x === undefined) delete out[k]; else out[k] = x; }
  });
  return out;
}
const joinSet = (l: unknown, r: unknown) => { const R = Array.isArray(r) ? r : [], more = (Array.isArray(l) ? l : []).filter(x => !R.includes(x)); return more.length ? [...R, ...more] : R; };
const joinMap = (l: unknown, r: unknown): Rec => ({...(isObj(r) ? r : {}), ...Object.fromEntries(Object.entries(isObj(l) ? l : {}).filter(([k]) => !(isObj(r) && k in r)))});
/** playlists : le nom d'un côté, un disque ajouté de l'autre : les deux restent */
interface CrateMark { s: string; n: string; i: Marks }
const items = (c: Rec) => Array.isArray(c.items) ? recs(c.items) : [], here = () => "1";
const crateSig = (c: Rec) => mark([c.name, items(c).map(by).sort()]);
function joinCrates(b: Record<string, CrateMark> | undefined, L: Rec[], R: Rec[]) {
  const id = (x: Rec) => String(x.id);
  return joinList(b && Object.fromEntries(Object.entries(b).map(([k, v]) => [k, v.s])), L, R, id, crateSig, (x, y, k) => {
    const m = b && b[k];
    return {...y, name: m && m.n !== mark(x.name) ? x.name : y.name, items: joinList(m ? m.i : undefined, items(x), items(y), by, here)};
  });
}

/** empreinte de la version commune : de quoi savoir, la prochaine fois, ce qui a changé de chaque côté */
export function baseOf(uid: string, d: Data): Base {
  const k: Record<string, unknown> = {};
  Object.entries(d).forEach(([key, v]) => {
    const n = key.slice(P.length), list = n === "tastes" ? (isObj(v) ? v.list : null) : v;
    if (LISTS[n]) { if (Array.isArray(list)) k[n] = Object.fromEntries(keyed(recs(list), LISTS[n].id).map(([i, x]) => [i, sig(n, x)])); }
    else if (n === "crates") { if (Array.isArray(v)) k[n] = Object.fromEntries(keyed(recs(v), c => String(c.id)).map(([j, c]) => [j, {s: crateSig(c), n: mark(c.name), i: Object.fromEntries(keyed(items(c), by).map(([i]) => [i, "1"]))}])); }
    else if (n === "set" || n === "profile") { if (isObj(v)) k[n] = Object.fromEntries(Object.entries(v).map(([f, x]) => [f, mark(x)])); }
    else if (n === "quiz") k[n] = mark(isObj(v) ? v.pub : undefined);
    else if (n === "seen") k[n] = isObj(v) ? Object.keys(v).length : 0;
    else if (!["log", "past", "explore", "shopseen", "musee"].includes(n)) k[n] = mark(v);
  });
  return {uid, k};
}

function joinOne(n: string, b: unknown, l: unknown, r: unknown): unknown {
  /* une clé absente ou abîmée d'un côté n'est pas un retrait : on prend l'autre */
  if (l === undefined || l === null) { if (n !== "collpub") return r; } else if ((r === undefined || r === null) && n !== "collpub") return l;
  if (n === "tastes") return isObj(l) && isObj(r) && Array.isArray(l.list) && Array.isArray(r.list) ? {...r, list: joinOne("tastes*", b, l.list, r.list)} : isObj(r) ? r : l;
  const key = n.replace("*", "");
  if (LISTS[key] || n === "crates" || n === "log" || n === "shopseen") {
    if (!Array.isArray(l)) return r; if (!Array.isArray(r)) return l;
    if (n === "crates") return joinCrates(b as Record<string, CrateMark> | undefined, recs(l), recs(r));
    if (n === "log") { const k = (x: Rec) => x.k + "@" + x.t, had = new Set(recs(r).map(k)), more = recs(l).filter(x => !had.has(k(x))); return more.length ? [...more, ...r].sort((x: Rec, y: Rec) => Number(y.t) - Number(x.t)) : r; }
    if (n === "shopseen") { const had = new Set(recs(r).map(by)), more = recs(l).filter(x => !had.has(by(x))); return r.length < 12 && more.length ? [...r, ...more].slice(0, 12) : r; }
    const o = joinList(b as Marks | undefined, recs(l), recs(r), LISTS[key].id, x => sig(key, x)), max = LISTS[key].max; return max && o.length > max ? o.slice(0, max) : o;
  }
  if (n === "set" || n === "profile") return isObj(l) && isObj(r) ? joinFields(b as Marks | undefined, l, r) : r;
  if (n === "past") return isObj(l) && isObj(r) ? {...r, a: joinSet(l.a, r.a), c: joinSet(l.c, r.c), d: joinSet(l.d, r.d), g: joinSet(l.g, r.g)} : r;
  if (n === "explore") return isObj(l) && isObj(r) ? {...r, g: joinMap(l.g, r.g), sc: joinMap(l.sc, r.sc), c: joinMap(l.c, r.c), fl: Math.max(Number(l.fl) || 0, Number(r.fl) || 0), stops: Math.max(Number(l.stops) || 0, Number(r.stops) || 0)} : r;
  if (n === "musee") return isObj(l) && isObj(r) ? joinMusee(r, l) : isObj(r) ? r : l;
  if (n === "seen") { if (!isObj(l) || !isObj(r)) return r; const had = Number(b) || 0; return Object.keys(l).length < had ? l : Object.keys(r).length < had ? r : joinMap(l, r); }   // « tout reproposer » d'un côté : on repart de zéro
  if (n === "quiz") {
    const q: Rec = {...(joinQuiz(r, l) || (r as Rec))}, x = isObj(l) ? l.pub : undefined, y = isObj(r) ? r.pub : undefined;
    if (isObj(l) && Number(l.n) > Number(q.n || 0)) q.n = l.n;
    const pub = b !== undefined ? ((b as string) !== mark(x) ? x : y) : y ?? x;                                                       // rejoint ou quitté le classement
    if (pub) q.pub = pub; else { delete q.pub; if (isObj(q.days)) q.days = Object.fromEntries(Object.entries(q.days).map(([k, d]) => { const {sent: _s, ...rest} = d as Rec; return [k, rest]; })); }
    return q;
  }
  return b !== undefined ? (b !== mark(l) ? l : r) : r ?? l;
}

/** réunit ce téléphone (local) et le compte (remote) */
export function mergeData(base: Base | null, local: Data, remote: Data): Data {
  const out: Data = {};
  Object.keys({...remote, ...local}).forEach(k => { const v = joinOne(k.slice(P.length), base ? base.k[k.slice(P.length)] : undefined, local[k], remote[k]); if (v !== undefined) out[k] = v; });
  /* un disque possédé sort de la wishlist, comme partout dans l'app (sauf s'il était volontairement dans les deux) */
  const own = (d: Data) => new Set(Array.isArray(d[P + "own"]) ? recs(d[P + "own"]).map(by) : []), W = P + "want", mine = own(out), lo = own(local), ro = own(remote);
  if (Array.isArray(out[W])) {
    const both = (d: Data, o: Set<string>) => new Set(Array.isArray(d[W]) ? recs(d[W]).map(by).filter(k => o.has(k)) : []), a = both(local, lo), b = both(remote, ro);
    const w = recs(out[W]).filter(x => !mine.has(by(x)) || a.has(by(x)) || b.has(by(x))); if (w.length !== (out[W] as unknown[]).length) out[W] = w;
  }
  /* journal trop long : les plus vieilles écoutes gardent l'essentiel (l'XP ne baisse pas) */
  const L = out[P + "log"] as LogEntry[] | undefined;
  if (Array.isArray(L) && L.length > LOG_MAX) {
    const p = (isObj(out[P + "past"]) ? out[P + "past"] : {}) as Partial<Past>;
    out[P + "past"] = foldPast({a: p.a || [], c: p.c || [], d: p.d || [], g: p.g || []}, L.slice(LOG_MAX)); out[P + "log"] = L.slice(0, LOG_MAX);
  }
  return out;
}
/** différence qui mérite un envoi ou un rechargement (la mémoire anti-répétition du Bac, non) */
export const differs = (a: Data, b: Data) => Object.keys({...a, ...b}).some(k => k !== P + "seen" && !same(a[k], b[k]));
