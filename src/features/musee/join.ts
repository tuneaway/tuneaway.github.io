/* mémoire du musée (ph17:musee) réunie entre deux appareils : on ne perd ni un chapitre lu, ni une archive vue, ni un parcours fini. Pur : testé. */
import {isObj} from "../quiz/join";
export interface RoomMem { /** archives vues en grand */ seen: string[]; /** chapitres lus ou écoutés en entier */ chap?: string[]; /** chapitre où on s'est arrêté */ at?: string; /** où, dans ce chapitre : le numéro du bloc à l'écran */ y?: number; /** jour où le parcours a été fini */ done?: string; /** meilleur score aux questions */ best?: number; /** passages aux questions */ n?: number }
export interface Musee { rooms: Record<string, RoomMem>; days: Record<string, 1>; /** musique d'ambiance allumée */ son?: boolean }

const num = (x: unknown) => (typeof x === "number" && isFinite(x) && x > 0 ? Math.floor(x) : 0), str = (x: unknown) => (typeof x === "string" && x ? x : undefined);
const list = (x: unknown) => [...new Set((Array.isArray(x) ? x : []).filter((s): s is string => typeof s === "string"))];
/** ce qui est lu est toujours bien formé, même si la donnée est abîmée */
export function cleanMusee(x: unknown): Musee {
  const out: Musee = {rooms: {}, days: {}}; if (!isObj(x)) return out;
  Object.entries(isObj(x.rooms) ? x.rooms : {}).forEach(([id, r]) => {
    if (!isObj(r)) return; const at = str(r.at), done = str(r.done), best = num(r.best), n = num(r.n), y = num(r.y), chap = list(r.chap);
    out.rooms[id] = {seen: list(r.seen), ...(chap.length ? {chap} : {}), ...(at ? {at, ...(y ? {y} : {})} : {}), ...(done ? {done} : {}), ...(best ? {best} : {}), ...(n ? {n} : {})};
  });
  Object.keys(isObj(x.days) ? x.days : {}).forEach(d => { if (/^\d{4}-\d\d-\d\d$/.test(d)) out.days[d] = 1; });
  if (typeof x.son === "boolean") out.son = x.son;
  return out;
}
/** kept = la version qui décide où on reprend (celle du compte), sauf si l'autre est allée plus loin */
export function joinMusee(kept: unknown, other: unknown): Musee {
  const a = cleanMusee(kept), b = cleanMusee(other), out: Musee = {rooms: {...a.rooms}, days: {...b.days, ...a.days}};
  const son = a.son ?? b.son; if (son !== undefined) out.son = son;
  const far = (r: RoomMem) => (r.chap || []).length * 1000 + r.seen.length;
  Object.entries(b.rooms).forEach(([id, y]) => {
    const x = a.rooms[id]; if (!x) { out.rooms[id] = y; return; }
    const at = far(y) > far(x) ? y.at || x.at : x.at || y.at, done = [x.done, y.done].filter(Boolean).sort()[0], best = Math.max(x.best || 0, y.best || 0), n = Math.max(x.n || 0, y.n || 0), chap = [...new Set([...(x.chap || []), ...(y.chap || [])])];
    const y0 = at === x.at ? x.y : y.y;
    out.rooms[id] = {seen: [...new Set([...x.seen, ...y.seen])], ...(chap.length ? {chap} : {}), ...(at ? {at, ...(y0 ? {y: y0} : {})} : {}), ...(done ? {done} : {}), ...(best ? {best} : {}), ...(n ? {n} : {})};
  });
  return out;
}
