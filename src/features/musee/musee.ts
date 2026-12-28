/* =====================================================================
   MUSÉE : la logique (aucun affichage). Hall des genres → un genre → parcours raconté (livre, musique d'ambiance au choix), promenade libre, questions en bonus.
   Écrans : ui-musee.ts (hall, genre), galerie.ts, questions.ts · contenu : src/data/musee.
   ===================================================================== */
import {ld, sv} from "../../core/store";
import {rng} from "../../core/util";
import {dayKey} from "../quiz/quiz";
import {cleanMusee, type Musee, type RoomMem} from "./join";
import type {Block, Card, ChapterText, Genre, GenreText, When} from "../../data/musee/types";

export const museeMem = (): Musee => cleanMusee(ld<unknown>("musee", null));
export const roomMem = (m: Musee, id: string): RoomMem => m.rooms[id] || {seen: []};
const save = (m: Musee) => { sv("musee", m); return m; };
const edit = (id: string, fn: (r: RoomMem) => void) => { const m = museeMem(), r = roomMem(m, id); fn(r); m.rooms[id] = r; return save(m); };

/** la musique d'ambiance : éteinte tant qu'on ne l'a pas demandée */
export const ambianceOn = () => museeMem().son === true;
export const saveAmbiance = (v: boolean) => { const m = museeMem(); m.son = v; save(m); };
/** une archive vient d'être regardée en grand */
export const markSeen = (genre: string, archive: string) => edit(genre, r => { if (!r.seen.includes(archive)) r.seen.push(archive); });
/** on ouvre un chapitre : c'est là qu'on reprendra */
export const markAt = (genre: string, chapter: string) => edit(genre, r => { if (r.at !== chapter) delete r.y; r.at = chapter; });
/** la ligne où on s'arrête dans ce chapitre (numéro du bloc) */
export const markLine = (genre: string, chapter: string, y: number) => { if (roomMem(museeMem(), genre).y !== y) edit(genre, r => { if (r.at === chapter) { if (y > 0) r.y = y; else delete r.y; } }); };
/** chapitre lu jusqu'au bout ; rend true quand c'est le dernier qui manquait, la première fois */
export function markRead(g: Pick<Genre, "id" | "chapters">, chapter: string, day = dayKey()): boolean {
  let first = false; edit(g.id, r => {
    const c = r.chap = r.chap || []; if (!c.includes(chapter)) c.push(chapter);
    if (!r.done && g.chapters.every(x => c.includes(x.id))) { r.done = day; first = true; }
  }); return first;
}
/** une histoire courte vient d'être lue jusqu'au bout */
export const markBrief = (id: string) => edit(id, r => { r.chap = ["bref"]; });
export const saveScore = (genre: string, score: number) => edit(genre, r => { r.best = Math.max(r.best || 0, score); r.n = (r.n || 0) + 1; });
export const roomsDone = (m = museeMem()) => Object.values(m.rooms).filter(r => r.done).length;

/** les chapitres lus d'un genre, sans compter ceux qui n'existent plus */
export const readCount = (m: Musee, ids: string[]) => (id: string) => { const c = roomMem(m, id).chap || []; return ids.length ? ids.filter(x => c.includes(x)).length : c.length; };
/** où reprendre : le chapitre en cours s'il n'est pas fini, sinon le premier pas encore lu, sinon le premier */
export function resumeAt(g: Pick<Genre, "id" | "chapters">, m = museeMem()): {i: number; fresh: boolean; all: boolean} {
  const r = roomMem(m, g.id), c = r.chap || [], at = g.chapters.findIndex(x => x.id === r.at && !c.includes(x.id)), next = g.chapters.findIndex(x => !c.includes(x.id));
  return {i: at >= 0 ? at : Math.max(0, next), fresh: !c.length && at <= 0, all: next < 0};
}

/** mélange stable (même graine = même ordre) */
export function shuffle<T>(list: readonly T[], seed: number): T[] { const r = rng(seed + 1), a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
/** « 1886 », « vers 1900-1906 » : circa est la phrase traduite */
export const whenText = (w: When, circa: (y: string) => string) => { const y = w.to ? w.y + "-" + w.to : String(w.y); return w.circa ? circa(y) : y; };

/** mots d'un chapitre, tels qu'ils sont lus */
export const wordsOf = (c: ChapterText) => [...c.story.map(b => ("h" in b ? b.h : b.p)), c.next || ""].join(" ").split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
/** minutes de lecture (environ 165 mots par minute, en regardant les images) */
export const minutesOf = (words: number) => Math.max(1, Math.round(words / 165));
export const totalMinutes = (t: GenreText) => minutesOf(Object.values(t.chapters).reduce((n, c) => n + wordsOf(c), 0));
/** les archives d'un chapitre, dans l'ordre du récit */
export const picsOf = (c: ChapterText) => [c.open, ...c.story.flatMap(b => ("pair" in b ? b.pair : [(b as Extract<Block, {pic?: string}>).pic]))].filter((x): x is string => !!x);
export type {Card};
/** « Au même moment » : au plus `max` genres dont un chapitre raconte la même époque, un par coin du monde d'abord ; d'un chapitre à l'autre, on ne montre pas toujours les mêmes */
export const neighbours = (id: string, i: number, cards: Pick<Card, "id" | "zone" | "spans">[], max = 3) => {
  const k = cards.findIndex(c => c.id === id), me = cards[k], era = ([from, to]: Card["spans"][number]) => ({from, to}); if (!me) return [];
  const turn = [...cards.slice(k + 1), ...cards.slice(0, k)], from = (i * 5) % Math.max(1, turn.length), fit = [...turn.slice(from), ...turn.slice(0, from)].map(c => ({c: c as Card, n: sameTime(era(me.spans[i]), c.spans.map(era))})).filter(x => x.n >= 0), out: typeof fit = [];
  for (const x of fit) if (out.length < max && x.c.zone !== me.zone && !out.some(o => o.c.zone === x.c.zone)) out.push(x);
  for (const x of fit) if (out.length < max && !out.includes(x)) out.push(x); return out;
};
/** le chapitre d'un autre genre qui raconte la même époque (part commune des deux périodes), ou -1. Un chapitre très long ne « colle » à rien : on ne le propose pas partout. */
export const sameTime = (here: {from: number; to?: number}, others: {from: number; to?: number}[], now = new Date().getFullYear()) => {
  const end = (c: {to?: number}) => (c.to ?? now) + 1; let best = -1, top = .15;
  others.forEach((o, i) => { const both = Math.min(end(here), end(o)) - Math.max(here.from, o.from), all = Math.max(end(here), end(o)) - Math.min(here.from, o.from); if (both > 0 && both / all > top) { top = both / all; best = i; } }); return best;
};
