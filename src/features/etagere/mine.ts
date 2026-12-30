/** Ce qu'il y a sur l'étagère : les vinyles qu'on possède ; à défaut (ou en plus), les disques mis de côté et ceux des coups de cœur. */
import {akey, hearts, log, owned, side, spins, type LogEntry} from "../../core/store";
import type {Album} from "../../core/types";
import {fallbackTint, knownTint} from "../bac/tint";
import {familyOf, worldById} from "../../data/mondial";
import {SCENE_FAM} from "../../data/vedettes";
import {DAY, tally, type Rec} from "./soir";

export const famAt = (sc?: string | null) => sc ? worldById.get(sc)?.fam || SCENE_FAM[sc] || null : null;
export const famName = (f: string) => familyOf(f)?.[1] || "";
export const tintOf = (r: Rec<Album>) => knownTint(r.al) || fallbackTint(r.al);
/** ce qu'on écoute en ce moment : les deux familles les plus jouées du mois, si elles reviennent vraiment */
export function veinOf(L: readonly LogEntry[], now = Date.now()): Set<string> { const n = new Map<string, number>(); L.forEach(e => { const f = now - e.t < 30 * DAY ? famAt(e.sc) : null; if (f) n.set(f, (n.get(f) || 0) + 1); }); return new Set([...n].filter(x => x[1] >= 3).sort((a, b) => b[1] - a[1]).slice(0, 2).map(x => x[0])); }

/** l'année n'est sûre que pour un disque d'origine : une réédition porte souvent la sienne */
const REISSUE = /remaster|deluxe|edition|édition|anniversary|expanded|reissue|live|best of|greatest|anthology|collection|essential/i;
export const sureYear = (al: Pick<Album, "t" | "year" | "y0">) => al.y0 || (REISSUE.test(al.t) ? null : al.year) || null;

export function shelfOf(): {own: Rec<Album>[]; all: Rec<Album>[]} {
  const when = tally(spins(), log());
  const rec = (x: Pick<Album, "a" | "t"> & {at?: number; sc?: string | null; year?: number | null; y0?: number | null}): Rec<Album> => { const k = akey(x), w = when.get(k); return {k, al: x as unknown as Album, at: x.at || 0, last: w?.last || 0, n: w?.n || 0, fam: famAt(x.sc), year: x.y0 || x.year || null, artist: x.a}; };
  const own = owned().map(rec), seen = new Set(own.map(r => r.k)), more: Rec<Album>[] = [], put = (x: Parameters<typeof rec>[0]) => { const r = rec(x); if (!seen.has(r.k)) { seen.add(r.k); more.push(r); } };
  side().forEach(x => put(x as never)); hearts().forEach(h => put(h as never)); return {own, all: [...own, ...more]};
}
