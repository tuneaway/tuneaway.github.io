/* =====================================================================
   RELIRE SANS JAMAIS PLANTER : une mémoire peut être abîmée (sauvegarde modifiée à la main, très vieille version).
   On garde tout ce qui est lisible, on laisse tomber le reste. Calcul pur (tests/clean.test.ts) ; utilisé par store.ts.
   ===================================================================== */
import type {Crate, Follow, Heart, LogEntry, Owned, Past, Resume, Review, Slim, Spin, Wanted, Explore, Settings, Profile} from "./store";

type Obj = Record<string, unknown>;
export const isObj = (x: unknown): x is Obj => !!x && typeof x === "object" && !Array.isArray(x);
/** remplace le contenu d'une liste ou d'un objet sans en changer l'identité (d'autres fichiers les tiennent) */
export const fill = <X>(l: X[], v: readonly X[]) => { l.length = 0; for (const x of v) l.push(x); };
export const refill = (o: object, v: object) => { for (const k of Object.keys(o)) delete (o as Obj)[k]; Object.assign(o, v); };
const str = (x: unknown): x is string => typeof x === "string", num = (x: unknown): x is number => typeof x === "number" && isFinite(x), text = (x: unknown) => (str(x) ? x : ""), orNull = (x: unknown) => (str(x) ? x : null);
/** une date en millisecondes, entre 1970 et 2100 ; 0 = on ne sait pas */
export const time = (x: unknown) => (num(x) && x > 0 && x < 4.1e12 ? x : 0);
const rows = <T>(x: unknown, f: (o: Obj) => T | null): T[] => { const out: T[] = []; if (Array.isArray(x)) for (const o of x) { const v = isObj(o) ? f(o) : null; if (v) out.push(v); } return out; };
/** un disque : un artiste et un titre, le reste facultatif */
const disc = <T extends Slim>(o: Obj): T | null => {
  if (!str(o.a) || !str(o.t) || !o.t) return null; const x: Obj = {...o};
  for (const k of ["cover", "url", "src", "genre", "sc", "cc"]) if (x[k] != null && !str(x[k])) x[k] = null;
  for (const k of ["year", "y0"]) if (x[k] != null && !str(x[k]) && !num(x[k])) x[k] = null;
  if ("at" in x) x.at = time(x.at); return x as unknown as T;
};
export const cleanDiscs = <T extends Slim = Slim>(x: unknown) => rows<T>(x, disc);
export const cleanHearts = (x: unknown) => rows<Heart>(x, o => { const d = disc<Heart>(o), t = o.tr; return d && {...d, at: time(o.at), tr: isObj(t) && str(t.t) ? {i: time(t.i), t: t.t} : null}; });
export const cleanOwned = (x: unknown) => rows<Owned>(x, o => { const d = disc<Owned>(o); return d && {...d, ...("ed" in o ? {ed: isObj(o.ed) ? d.ed : null} : {})}; });
export const cleanWanted = (x: unknown) => rows<Wanted>(x, o => { const d = disc<Wanted>(o); if (!d) return null; const w: Wanted = {...d, target: num(o.target) && o.target > 0 ? o.target : null}; for (const k of ["ed", "last", "hit"] as const) if (k in o && !isObj(o[k])) w[k] = null; return w; });
export const cleanCrates = (x: unknown) => rows<Crate>(x, o => (str(o.id) && o.id ? {...o, id: o.id, name: text(o.name), by: text(o.by), items: cleanDiscs(o.items)} : null));
export const cleanReviews = (x: unknown) => rows<Review>(x, o => { const n = Number(o.note), by = o.by;
  return str(o.id) && str(o.a) && str(o.t) && o.t ? {...(o as unknown as Review), tr: orNull(o.tr), y: num(o.y) ? o.y : null, cover: orNull(o.cover), al: isObj(o.al) ? disc<Slim>(o.al) : null, note: isFinite(n) ? Math.max(0, Math.min(10, n)) : 0, text: text(o.text), at: time(o.at), by: isObj(by) ? {name: text(by.name), grade: text(by.grade), gi: time(by.gi), v: time(by.v)} : null} : null; });
export const cleanLog = (x: unknown) => rows<LogEntry>(x, o => (str(o.k) && time(o.t) && str(o.a) && str(o.al) ? {...(o as unknown as LogEntry), cover: orNull(o.cover), y: num(o.y) ? o.y : null, c: orNull(o.c), sc: orNull(o.sc), g: orNull(o.g)} : null));
export const cleanSpins = (x: unknown) => rows<Spin>(x, o => (str(o.k) && time(o.at) ? {k: o.k, at: time(o.at)} : null));
export const cleanFollows = (x: unknown) => rows<Follow>(x, o => (str(o.n) && o.n ? {n: o.n, am: num(o.am) ? o.am : null, at: time(o.at), ...(o.off ? {off: true} : {})} : null));
/** la lecture à reprendre : le disque, l'endroit et la suite ; rien sans disque lisible */
export const cleanResume = (x: unknown): Resume | null => {
  const o = isObj(x) ? x : {}, al = isObj(o.al) ? disc<Resume["al"]>(o.al) : null; if (!al) return null;
  const n = (v: unknown) => (num(v) ? Math.max(0, v) : 0), c = isObj(o.ctx) ? {...o.ctx} : null;
  if (c) { for (const k of ["kind", "label", "lk"]) if (k in c && !str(c[k])) delete c[k]; if (!isObj(c.lv)) delete c.lv; if (c.kind === "radio" && !(isObj(c.st) && str(c.st.sc))) delete c.kind; }
  return {al, i: n(o.i), ...(str(o.n) ? {n: o.n} : {}), t: n(o.t), ...(num(o.d) ? {d: o.d} : {}), side: n(o.side), ctx: c, queue: cleanDiscs(o.queue), at: time(o.at)};
};
/** { clé : date } */
export const cleanDates = (x: unknown): Record<string, number> => Object.fromEntries(isObj(x) ? Object.entries(x).filter((e): e is [string, number] => num(e[1])) : []);
const only = <T>(x: unknown, ok: (v: unknown) => v is T): T[] => (Array.isArray(x) ? x.filter(ok) : []);
export const cleanPast = (x: unknown): Past => { const o = isObj(x) ? x : {}; return {a: only(o.a, str), c: only(o.c, str), d: only(o.d, num), g: only(o.g, str)}; };
export const cleanExplore = (x: unknown): Explore => { const o = isObj(x) ? x : {}; return {g: cleanDates(o.g), sc: cleanDates(o.sc), c: cleanDates(o.c), fl: time(o.fl), stops: time(o.stops)}; };
export const cleanProfile = (x: unknown): Profile => { const o = isObj(x) ? x : {}; return {bio: text(o.bio), status: text(o.status), photo: orNull(o.photo)}; };
/** les réglages que tous les écrans lisent ; chaque écran contrôle les siens */
export const cleanSet = (x: unknown): Settings => { const o = isObj(x) ? x : {}; return {...o, crackle: typeof o.crackle === "boolean" ? o.crackle : true, adv: num(o.adv) ? o.adv : .35, dec: num(o.dec) ? o.dec : null, showSeen: o.showSeen === true, name: text(o.name)}; };
