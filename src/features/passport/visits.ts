/* Les visites : un tampon par pays, dans l'ordre où on y est entré ; et la semaine, jour par jour. Calcul pur, testé. */
import type {Explore, LogEntry} from "../../core/store";

export interface Visit { code: string; /** jour de l'entrée ; null : avant que l'appli ne garde les dates */ at: number | null; /** le genre par lequel on est entré */ by: string | null }
/** six tampons par page, comme sur un vrai passeport */
export const PER = 6;
const same = (c: string) => c === "GB" ? "UK" : c;   // le Royaume-Uni a deux codes dans les données
/** une date d'avant l'appli n'en est pas une */
const when = (t: number | null) => t != null && t > 1.6e12 ? t : null;
/** landOf = le pays d'un genre (null : genre inconnu) */
export function visits(ex: Explore, log: readonly LogEntry[], old: readonly string[], landOf: (genre: string) => string | null): Visit[] {
  const V = new Map<string, Visit>(), door = new Map<string, number>();
  const see = (c: string, at: number | null, by: string | null, k = at) => {
    const code = same(c), v = V.get(code) || {code, at: null, by: null}, day = when(at); V.set(code, v);
    if (day != null && (v.at == null || day < v.at)) v.at = day;
    if (by && k != null && k < (door.get(code) ?? Infinity)) { door.set(code, k); v.by = by; }
  };
  for (const c of old) see(c, null, null);
  for (const [c, at] of Object.entries(ex.c)) see(c, at, null);
  /* le genre d'entrée : la première fiche ouverte, ou le premier disque écouté, de ce pays */
  for (const [g, at] of [...Object.entries(ex.sc), ...Object.entries(ex.g)]) { const c = landOf(g); if (c && V.has(same(c))) see(c, null, g, at); }
  for (const e of log) if (e.c) { const g = e.sc || e.g, home = g && landOf(g); see(e.c, e.t, home && same(home) === same(e.c) ? g : null); }
  return [...V.values()].sort((a, b) => (a.at ?? 0) - (b.at ?? 0) || a.code.localeCompare(b.code));
}
/** ce qui est nouveau depuis le dernier coup d'œil (rien la toute première fois) */
export const freshSince = (V: readonly Visit[], seen: number | undefined) => seen ? V.filter(v => v.at != null && v.at > seen).map(v => v.code) : [];

export interface Day { at: Date; items: LogEntry[] }
/** les sept jours d'une semaine ; chaque disque une fois par jour, le dernier écouté d'abord */
export function daysOf(from: Date, items: readonly LogEntry[]): Day[] {
  const D: Day[] = Array.from({length: 7}, (_, i) => ({at: new Date(from.getFullYear(), from.getMonth(), from.getDate() + i), items: []}));
  for (const e of [...items].sort((a, b) => b.t - a.t)) { const d = D.find(x => x.at.toDateString() === new Date(e.t).toDateString()); if (d && !d.items.some(x => x.k === e.k)) d.items.push(e); }
  return D;
}
/** la bande de lettres au bas de la page d'identité : le nom, puis les derniers pays, comme sur un vrai passeport (36 signes par ligne) */
export function machineLines(name: string, codes: readonly string[], n = 36): [string, string] {
  const plain = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9]+/g, "<").replace(/^<+|<+$/g, "");
  const pad = (s: string) => (s + "<".repeat(n)).slice(0, n); let tail = ""; for (const c of [...codes].reverse()) { const t = c + "<" + tail; if (t.length > n) break; tail = t; }
  return [pad("P<TWY" + (plain.slice(0, 16) || "<") + "<<TUNEAWAY"), pad(tail)];
}
