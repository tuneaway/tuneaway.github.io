/* =====================================================================
   COLLECTION VISIBLE PAR LES AUTRES (table pub_collections, tools/supabase/amis-collection.sql).
   · Cachée tant que la personne ne choisit pas de la montrer ; cacher = la copie en ligne est EFFACÉE.
   · On choisit rayon par rayon : vinyles, coups de cœur, mis de côté. Jamais les prix, les notes d'édition ni la wishlist.
   · Lue avec un compte ; tout ce qui arrive est borné et vérifié (textes affichés en textContent).
   ===================================================================== */
import {akey, owned, wanted, hearts, side, ld, sv, type Heart} from "../../core/store";
import {ukey} from "../../core/util";
import {myProgress} from "../collection/progress";
import {call, myId, okCover, PubError} from "./public";
import {tableReady} from "./follow";
import type {Album} from "../../core/types";
import {t as T} from "../../i18n/i18n";

export type ShelfId = "v" | "h" | "s";
export interface Show { v: boolean; h: boolean; s: boolean }
export interface SharedItem { al: Album; tr: string | null }
export interface SharedColl { xp: number; pays: number; n: Record<ShelfId, number>; shelves: Record<ShelfId, SharedItem[] | null> }
const KEY = "collpub", MAX: Record<ShelfId, number> = {v: 200, h: 150, s: 100}, IDS: ShelfId[] = ["v", "h", "s"];
const q = encodeURIComponent, cut = (s: unknown, n: number) => String(s == null ? "" : s).slice(0, n);

export const collReady = () => tableReady("pub_collections", "user_id");
/** ce que JE montre (null = cachée) ; lié au compte : un autre compte sur ce téléphone ne montre rien */
export function myShow(): Show | null { const m = ld<{uid?: string; show?: Show} | null>(KEY, null), id = myId(); return m && m.show && id && m.uid === id ? m.show : null; }

type Row = [string, string, number, string, string, string, string?];
const row = (x: Pick<Album, "a" | "t" | "cover" | "year" | "y0" | "id"> & {cc?: string | null}, tr?: string | null): Row => {
  const r: Row = [cut(x.a, 80), cut(x.t, 120), Number(x.y0 || x.year) || 0, okCover(x.cover) || "", /^(dz)?\d{1,18}$/.test(String(x.id || "")) ? String(x.id) : "", /^[A-Z]{2}$/.test(x.cc || "") ? String(x.cc) : ""];
  if (tr) r.push(cut(tr, 120)); return r;
};
/** ce qui part en ligne (rien d'autre) */
export function buildColl(show: Show) {
  const g = myProgress(), all: Record<ShelfId, Row[]> = {v: owned().map(x => row(x)), h: hearts().map((x: Heart) => row(x, x.tr && x.tr.t)), s: side().map(x => row(x))};
  const d: Record<string, unknown> = {xp: g.xp, p: g.a.countries, n: Object.fromEntries(IDS.filter(k => show[k]).map(k => [k, all[k].length]))};
  IDS.forEach(k => { if (show[k]) d[k] = all[k].slice(0, MAX[k]); });
  return d;
}
/** ce qui arrive de la base : jamais cru sur parole */
export function readColl(d: unknown): SharedColl | null {
  if (!d || typeof d !== "object" || Array.isArray(d)) return null;
  const o = d as Record<string, unknown>, num = (v: unknown, m: number) => Math.max(0, Math.min(m, Math.round(Number(v)) || 0)), n = (o.n || {}) as Record<string, unknown>;
  const list = (k: ShelfId): SharedItem[] | null => !Array.isArray(o[k]) ? null : (o[k] as unknown[]).slice(0, MAX[k]).filter((r): r is unknown[] => Array.isArray(r) && !!r[0] && !!r[1]).map(r => {
    const id = /^(dz)?\d{1,18}$/.test(String(r[4])) ? String(r[4]) : undefined, y = num(r[2], 2100);
    return {al: {id, a: cut(r[0], 80), t: cut(r[1], 120), year: y || null, cover: okCover(r[3] as string), cc: /^[A-Z]{2}$/.test(String(r[5])) ? String(r[5]) : null} as unknown as Album, tr: r[6] ? cut(r[6], 120) : null};
  });
  const shelves = {v: list("v"), h: list("h"), s: list("s")};
  return {xp: num(o.xp, 1e7), pays: num(o.p, 300), shelves, n: Object.fromEntries(IDS.map(k => [k, Math.max(num(n[k], 1e5), (shelves[k] || []).length)])) as Record<ShelfId, number>};
}

/** ce que sa collection a à voir avec la mienne, compté sur ce téléphone : ses vinyles que je cherche, les disques qu'on a tous les deux, puis les siens par des artistes que j'ai aussi */
export function between(C: SharedColl): {want: SharedItem[]; both: SharedItem[]; near: SharedItem[]} {
  const L = [...owned(), ...hearts(), ...side()], W = new Set(wanted().map(akey)), mine = new Set(L.map(akey)), by = new Set(L.map(x => ukey(x.a)).filter(Boolean)), seen = new Set<string>(), out = {want: [] as SharedItem[], both: [] as SharedItem[], near: [] as SharedItem[]};
  IDS.forEach(k => (C.shelves[k] || []).forEach(it => {
    const id = akey(it.al); if (seen.has(id)) return; seen.add(id);
    if (mine.has(id)) out.both.push(it); else if (k === "v" && W.has(id)) out.want.push(it); else if (by.has(ukey(it.al.a))) out.near.push(it);
  }));
  return out;
}
/** la collection de quelqu'un ; null = cachée */
export async function collOf(uid: string): Promise<SharedColl | null> {
  const r = await call<{data: unknown}[]>("/rest/v1/pub_collections?select=data&user_id=eq." + q(uid) + "&limit=1", {auth: true});
  return r && r[0] ? readColl(r[0].data) : null;
}
let last = "";
/** envoie ma collection si je la montre et si elle a changé */
export async function syncColl(): Promise<void> {
  const uid = myId(), show = myShow(); if (!uid || !show) return;
  const data = buildColl(show), j = uid + JSON.stringify(data); if (j === last) return;
  await call("/rest/v1/pub_collections", {method: "POST", auth: true, body: {user_id: uid, data}, prefer: "resolution=merge-duplicates,return=minimal"}); last = j;
}
/** montrer (rayons choisis) ou cacher (null) : la copie en ligne d'abord, le réglage ensuite */
export async function setShow(show: Show | null): Promise<void> {
  const uid = myId(); if (!uid) throw new PubError(T("Connecte-toi pour continuer."), "auth", 401);
  if (show && !(show.v || show.h || show.s)) show = null;
  const was = ld(KEY, null);
  if (show) { sv(KEY, {uid, show}); try { await syncColl(); } catch (e) { sv(KEY, was); throw e; } }
  else { await call("/rest/v1/pub_collections?user_id=eq." + q(uid), {method: "DELETE", auth: true}); last = ""; sv(KEY, null); }
}
/** un disque ajouté ou retiré : la copie suit, sans se presser */
let tm: ReturnType<typeof setTimeout> | undefined;
export function collChanged() { if (!myShow()) return; clearTimeout(tm); tm = setTimeout(() => { void syncColl().catch(() => {}); }, 6000); }
