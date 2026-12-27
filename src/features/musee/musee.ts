/* =====================================================================
   MUSÉE : la logique (aucun affichage). Hall des genres → un genre → parcours raconté (livre ou audioguide), promenade libre, questions en bonus.
   Écrans : ui-musee.ts (hall, genre), livre.ts, casque.ts, galerie.ts, questions.ts · contenu : src/data/musee.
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

/** une archive vient d'être regardée en grand */
export const markSeen = (genre: string, archive: string) => edit(genre, r => { if (!r.seen.includes(archive)) r.seen.push(archive); });
/** on ouvre un chapitre : c'est là qu'on reprendra */
export const markAt = (genre: string, chapter: string) => edit(genre, r => { r.at = chapter; });
/** chapitre lu ou écouté jusqu'au bout ; rend true quand c'est le dernier qui manquait, la première fois */
export function markRead(g: Pick<Genre, "id" | "chapters">, chapter: string, day = dayKey()): boolean {
  let first = false; edit(g.id, r => {
    const c = r.chap = r.chap || []; if (!c.includes(chapter)) c.push(chapter);
    if (!r.done && g.chapters.every(x => c.includes(x.id))) { r.done = day; first = true; }
  }); return first;
}
export const saveScore = (genre: string, score: number) => edit(genre, r => { r.best = Math.max(r.best || 0, score); r.n = (r.n || 0) + 1; });
export const saveRate = (rate: number) => { const m = museeMem(); if (rate === 1) delete m.rate; else m.rate = rate; save(m); };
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
export const wordsOf = (c: ChapterText) => c.story.map(b => ("h" in b ? b.h : b.p)).join(" ").split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
/** minutes pour lire ou écouter (la voix dit environ 165 mots par minute) */
export const minutesOf = (words: number) => Math.max(1, Math.round(words / 165));
export const totalMinutes = (t: GenreText) => minutesOf(Object.values(t.chapters).reduce((n, c) => n + wordsOf(c), 0));
/** les archives d'un chapitre, dans l'ordre du récit */
export const picsOf = (c: ChapterText) => c.story.map(b => (b as Extract<Block, {pic?: string}>).pic).filter((x): x is string => !!x);
export type {Card};
