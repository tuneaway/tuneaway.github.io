/* =====================================================================
   SORTIES, côté calcul : les lignes d'Apple deviennent un agenda sans doublon.
   · une édition de plus (deluxe, titres bonus, version sans gros mots) ne fait pas deux disques ;
   · une version de plus d'un single (remix, instrumental, acoustique…) n'est pas une sortie ;
   · les compilations sont écartées, comme les disques des autres où l'artiste n'est qu'invité.
   ===================================================================== */
import type {Album} from "../../core/types";
import {ukey} from "../../core/util";
import {locale, t as T} from "../../i18n/i18n";

export type Kind = "album" | "ep" | "live" | "again" | "single";
/** une ligne d'Apple : le disque, sa date (aaaa-mm-jj), le numéro de son artiste, le nombre de titres */
export interface Row { al: Album; d: string; am: number; n: number; clean?: boolean; /** ses points dans les meilleures ventes */ s?: number }
export interface Out { al: Album; d: string; kind: Kind; /** à quel artiste demandé il revient (son rang) */ w: number; /** à quel point c'est une grosse sortie : les ventes, et la notoriété de l'artiste */ s?: number }
/** ce qui reconnaît un disque de l'agenda */
export const idOf = (x: Out) => String(x.al.id || "");
/** un artiste demandé à Apple */
export interface Want { n: string; am: number; /** notoriété, de 0 à 25 */ f?: number }

const DAY = 864e5, SAME = 45;
const LIVE = /\blive\b|\bunplugged\b|en concert|en vivo|en directo|dal vivo|ao vivo|ライブ/i;
const AGAIN = /remaster|anniversary|anniversaire|aniversario|deluxe|expanded|\bedition\b|édition|edición|reissue|\bmasters\b|bonus|\bversion\b|\b(?:stereo|mono|\d{4}) mix\b/i;
const BEST = /best of|greatest|\bhits\b|\bcollection\b|essential|antholog|ultimate|karaok|\btribute\b|lo mejor|sus mejores|o melhor|[eé]xitos|sucessos|meilleur|succ[eè]s|int[eé]gral|antolog|colecci[oó]n|cole[cç][aã]o|il meglio|compilation|apple music live|video album|a ?cappella|instrumentals?\b|commentary|jukebox|(?:jazz|soul|rock|blues|pop|country|reggae|swing|piano) (?:legends?|classics|masters|masterpieces|essentials)/i;
const TAKE = /remix|\bmix\b|version|versión|instrumental|a ?cappella|acoust|ac[uú]stic|sped up|slowed|extended|\bedit\b|\blive\b|karaok|\bdemo\b|reprise|\bdub\b|nightcore|orchestral|\bpiano\b/i;
/** ce qui est entre parenthèses ou après un tiret : la version, pas le titre */
const aside = (t: string) => [...t.matchAll(/[([]([^)\]]*)[)\]]/g)].map(m => m[1]).join(" ") + " " + t.split(/\s[-–]\s/).slice(1).join(" ");
/** « Soultrane (Remastered 2026) » → « Soultrane » : l'étiquette « Réédition » le dit déjà */
export const plain = (t: string) => t.replace(/\s*[([][^)\]]*[)\]]/g, "").replace(/\s*[:–-]\s[^:]*(?:anniversary|edition|remaster)[^:]*$/i, "").trim() || t;
const bare = (t: string) => ukey(plain(t)) || ukey(t);
const parts = (a: string) => a.split(/\s*(?:,|&|\+|\bfeat\.?|\bfeaturing\b|\band\b|\bet\b|\bund\b|\s[x×y]\s)\s*/i).map(ukey).filter(Boolean);
/** le nom de l'artiste est bien parmi ceux du disque (un nom court doit y être en entier : « Air » n'est pas « Airborne ») */
const has = (who: string, k: string) => { const w = ukey(who); return w === k || (k.length > 4 ? w.includes(k) : parts(who).includes(k)); };

export function kindOf(r: Pick<Row, "al" | "n">): Kind {
  const t = r.al.t, f = r.al.fmt; if (f === "single") return "single";
  return LIVE.test(t) ? "live" : AGAIN.test(aside(t)) || /anniversary|remaster/i.test(t) ? "again" : f === "ep" ? "ep" : "album";
}
/** la plus simple des éditions du même disque : pas la version expurgée, le titre sans mention, puis la plus longue */
const better = (a: Row, b: Row) => !!a.clean !== !!b.clean ? !a.clean : a.al.t.length !== b.al.t.length ? a.al.t.length < b.al.t.length : a.n > b.n;

/** le plus récent d'abord ; le même jour, l'artiste qu'on aime le plus */
const recent = (a: Out, b: Out) => a.d < b.d ? 1 : a.d > b.d ? -1 : a.w - b.w || a.al.t.localeCompare(b.al.t);
export function tidy(rows: readonly Row[], want: readonly Want[]): Out[] {
  const ids = new Map(want.map((w, i) => [w.am, i])), names = want.map(w => ukey(w.n)), M = new Map<string, {first: Row; best: Row; kind: Kind; w: number; s: number}[]>();
  [...rows].sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0).forEach(r => {
    if (!/^\d{4}-\d\d-\d\d$/.test(r.d) || BEST.test(r.al.t)) return; const w = ids.get(r.am) ?? names.findIndex(k => !!k && has(r.al.a, k)); if (w < 0) return;
    const kind = kindOf(r); if (kind === "single" && TAKE.test(aside(r.al.t))) return;
    const k = (parts(r.al.a)[0] || "") + "|" + bare(r.al.t) + (kind === "single" ? "|s" : ""), L = M.get(k) || [], g = L.find(x => kind === "single" || +dayOf(r.d) - +dayOf(x.first.d) <= SAME * DAY);
    if (!g) { L.push({first: r, best: r, kind, w, s: r.s || 0}); M.set(k, L); } else { g.s = Math.max(g.s, r.s || 0); if (better(r, g.best)) { g.best = r; g.kind = kind; } }
  });
  return [...M.values()].flat().map(g => ({al: g.best.al, d: g.kind === "single" ? g.first.d : g.best.d, kind: g.kind, w: g.w, s: Math.round(g.s + 3 * (want[g.w].f || 0))})).sort(recent);
}
const FILL = /christmas|xmas|no[eë]l\b|navidad|weihnacht|\bhz\b|frequenc|meditat|affirmation|sleep|relax|lounge|karaok|tribute|\bcovers?\b|playlist|background|\bcaf[eé]\b/i;
/** un vrai label l'a sorti (« ℗ 2026 Stunt Records ») ? Un inconnu qui se publie tout seul, ou de la musique d'ambiance faite à la chaîne, ne prend pas la place d'un disque. */
export function byLabel(rights: string, artist: string, title: string): boolean {
  if (FILL.test(artist + " " + title)) return false; if (/\brecords dk\b/i.test(rights)) return false; if (/licen[cs]|exclusiv|distribut|\brelease|a division/i.test(rights)) return true;
  const p = ukey(rights.replace(/[℗©]|\([cp]\)|\b\d{4}\b/gi, " ")), a = parts(artist)[0] || ukey(artist); return !!p && !p.includes(a) && !ukey(artist).includes(p);
}
/** « À la une » : les plus grosses sorties du moment, une par artiste. On regarde les deux derniers mois ; s'il s'est passé peu de choses, on remonte. Un disque neuf passe devant une réédition, un concert, un titre seul ou une émission mixée. */
const WEIGHT: Record<Kind, number> = {album: 1, ep: .85, again: .7, live: .6, single: .45};
export function headline(L: readonly Out[], n = 6, now = new Date()): Out[] {
  const past = L.filter(x => since(x.d, now) >= 0), big = (x: Out) => (x.s || 0) * (/\bdj mix\b/i.test(x.al.t) ? .3 : WEIGHT[x.kind]);
  for (const [days, least] of [[60, n], [120, n], [240, n], [366, 3], [1e6, 0]]) {
    const who = new Set<string>(), X = past.filter(x => since(x.d, now) <= days).sort((a, b) => big(b) - big(a) || recent(a, b)).filter(x => { const k = parts(x.al.a)[0] || String(x.w); return !who.has(k) && !!who.add(k); });
    if (X.length >= least) return X.slice(0, n);
  }
  return [];
}
/** personne ne remplit l'agenda à lui seul : trois disques par artiste, dont deux rééditions ou concerts (plus quand on ne suit que quelques artistes) */
function shared(L: readonly Out[], artists: number): Out[] {
  const all = Math.max(3, Math.ceil(12 / Math.max(1, artists))), old = Math.max(2, Math.ceil(all / 2)), n = new Map<string, number>(), take = (k: string, most: number) => { const v = n.get(k) || 0; if (v >= most) return false; n.set(k, v + 1); return true; };
  return L.filter(x => { const extra = x.kind === "live" || x.kind === "again"; return !(extra && (n.get("o" + x.w) || 0) >= old) && take((x.kind === "single" ? "s" : "a") + x.w, all) && (!extra || take("o" + x.w, old)); });
}
/** les derniers mois ; quand il s'est peu passé de choses, on remonte plus loin (cinq ans au plus) ; et toujours les trois derniers disques, plutôt qu'une page vide */
export function lately(all: readonly Out[], artists: number, now = new Date(), months = 18, min = 12, max = 200): Out[] {
  const L = shared(all, artists), ago = (m: number) => iso(new Date(now.getFullYear(), now.getMonth() - m, now.getDate()));
  const one = (single: boolean) => { const A = L.filter(x => (x.kind === "single") === single), upTo = (d: string) => A.filter(x => x.d >= d).length; return A.slice(0, Math.min(max, Math.max(upTo(ago(months)), Math.min(min, upTo(ago(60))), single ? 0 : 3))); };
  return [...one(false), ...one(true)].sort(recent);
}

/* ---------- les dates ---------- */
/** à midi : jamais la veille à cause d'un fuseau ou d'un changement d'heure */
export const dayOf = (d: string) => { const [y, m, j] = d.split("-").map(Number); return new Date(y, (m || 1) - 1, j || 1, 12); };
const two = (n: number) => String(n).padStart(2, "0");
export const iso = (x: Date) => x.getFullYear() + "-" + two(x.getMonth() + 1) + "-" + two(x.getDate());
/** jours écoulés depuis la sortie (négatif : pas encore sorti) */
export const since = (d: string, now = new Date()) => Math.round((+dayOf(iso(now)) - +dayOf(d)) / DAY);
const up = (s: string) => s.charAt(0).toLocaleUpperCase(locale()) + s.slice(1);
const dated = (d: string, now: Date) => dayOf(d).toLocaleDateString(locale(), {day: "numeric", month: "long", ...(dayOf(d).getFullYear() === now.getFullYear() || since(d, now) < 0 && since(d, now) > -330 ? {} : {year: "numeric"})});
/** « Sorti il y a 4 jours », « Sort le 29 janvier » */
export function when(d: string, now = new Date()): string {
  const n = since(d, now); if (n === -1) return T("Sort demain"); if (n < 0) return T("Sort le {0}", {0: dated(d, now)});
  if (!n) return T("Sorti aujourd'hui"); if (n === 1) return T("Sorti hier");
  const f = new Intl.RelativeTimeFormat(locale(), {numeric: "always"}), [v, u] = n < 14 ? [n, "day"] : n < 56 ? [Math.round(n / 7), "week"] : n < 365 ? [Math.floor(n / 30.4), "month"] : [Math.floor(n / 365.2), "year"];
  return up(T("Sorti {0}", {0: f.format(-v, u as Intl.RelativeTimeFormatUnit)}));
}
/** la date courte d'une étiquette : « 16 oct. », avec l'année si ce n'est pas celle-ci */
export const short = (d: string, now = new Date()) => dayOf(d).toLocaleDateString(locale(), {day: "numeric", month: "short", ...(dayOf(d).getFullYear() === now.getFullYear() ? {} : {year: "numeric"})});
export interface Leaf { key: string; name: string; soon?: boolean; L: Out[] }
/** l'agenda : ce qui arrive (le plus proche d'abord), puis mois par mois sur un an, puis par année */
export function leaves(L: readonly Out[], now = new Date()): Leaf[] {
  const soon = L.filter(x => since(x.d, now) < 0).sort((a, b) => a.d < b.d ? -1 : 1), out: Leaf[] = soon.length ? [{key: "soon", name: T("Bientôt"), soon: true, L: soon}] : [], from = iso(new Date(now.getFullYear(), now.getMonth() - 11, 1));
  L.filter(x => since(x.d, now) >= 0).forEach(x => {
    const month = x.d >= from, key = x.d.slice(0, month ? 7 : 4), last = out[out.length - 1]; if (last && last.key === key) { last.L.push(x); return; }
    const a = dayOf(x.d); out.push({key, name: month ? up(a.toLocaleDateString(locale(), {month: "long", ...(a.getFullYear() === now.getFullYear() ? {} : {year: "numeric"})})) : a.toLocaleDateString(locale(), {year: "numeric"}), L: [x]});
  });
  return out;
}

/* ---------- ce qu'un collectionneur cherche : du neuf, une réédition, un remaster, ou ce qui arrive ---------- */
export type Tag = "new" | "again" | "remaster" | "live";
export const tagOf = (x: Out): Tag => x.kind === "live" ? "live" : /remaster/i.test(x.al.t) ? "remaster" : x.kind === "again" ? "again" : "new";
/** la date telle qu'on la dit : « aujourd'hui », « hier », « vendredi », « dans 5 jours », sinon « 4 déc. » */
export function said(d: string, now = new Date()): string {
  const n = since(d, now); if (Math.abs(n) <= 1) return up(new Intl.RelativeTimeFormat(locale(), {numeric: "auto"}).format(-n, "day"));
  if (n > 1 && n < 7) return up(dayOf(d).toLocaleDateString(locale(), {weekday: "long"})); if (n < 0 && n > -31) return up(new Intl.RelativeTimeFormat(locale(), {numeric: "always"}).format(-n, "day")); return short(d, now);
}
