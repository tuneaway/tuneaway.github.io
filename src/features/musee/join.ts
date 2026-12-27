/* mémoire du musée (ph17:musee) réunie entre deux appareils : on ne perd ni une œuvre vue, ni une salle finie, ni un jour. Pur : testé. */
import {isObj} from "../quiz/join";
export interface RoomMem { /** œuvres vues */ seen: string[]; /** où on s'est arrêté */ at?: string; /** jour où la salle a été finie */ done?: string; /** meilleur score */ best?: number; /** nombre de passages aux questions */ n?: number }
export interface Musee { rooms: Record<string, RoomMem>; days: Record<string, 1> }

const num = (x: unknown) => (typeof x === "number" && isFinite(x) && x > 0 ? Math.floor(x) : 0), str = (x: unknown) => (typeof x === "string" && x ? x : undefined);
/** ce qui est lu est toujours bien formé, même si la donnée est abîmée */
export function cleanMusee(x: unknown): Musee {
  const out: Musee = {rooms: {}, days: {}}; if (!isObj(x)) return out;
  Object.entries(isObj(x.rooms) ? x.rooms : {}).forEach(([id, r]) => {
    if (!isObj(r)) return; const at = str(r.at), done = str(r.done), best = num(r.best), n = num(r.n);
    out.rooms[id] = {seen: [...new Set((Array.isArray(r.seen) ? r.seen : []).filter((s): s is string => typeof s === "string"))], ...(at ? {at} : {}), ...(done ? {done} : {}), ...(best ? {best} : {}), ...(n ? {n} : {})};
  });
  Object.keys(isObj(x.days) ? x.days : {}).forEach(d => { if (/^\d{4}-\d\d-\d\d$/.test(d)) out.days[d] = 1; });
  return out;
}
/** kept = la version qui décide où on reprend (celle du compte) */
export function joinMusee(kept: unknown, other: unknown): Musee {
  const a = cleanMusee(kept), b = cleanMusee(other), out: Musee = {rooms: {...a.rooms}, days: {...b.days, ...a.days}};
  Object.entries(b.rooms).forEach(([id, y]) => {
    const x = a.rooms[id]; if (!x) { out.rooms[id] = y; return; }
    const more = y.seen.length > x.seen.length, at = more ? y.at || x.at : x.at || y.at, done = [x.done, y.done].filter(Boolean).sort()[0], best = Math.max(x.best || 0, y.best || 0), n = Math.max(x.n || 0, y.n || 0);
    out.rooms[id] = {seen: [...new Set([...x.seen, ...y.seen])], ...(at ? {at} : {}), ...(done ? {done} : {}), ...(best ? {best} : {}), ...(n ? {n} : {})};
  });
  return out;
}
