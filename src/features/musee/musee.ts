/* =====================================================================
   MUSÉE : la logique (aucun affichage). Hall → salle (5 à 7 œuvres) → questions. Écran : ui-musee.ts · salles : src/data/musee.
   Visite du jour : la première salle pas finie ; quand elles le sont toutes, une œuvre et une question par jour.
   ===================================================================== */
import {ld, sv} from "../../core/store";
import {hashStr, rng} from "../../core/util";
import {dayKey, streak} from "../quiz/quiz";
import {cleanMusee, type Musee, type RoomMem} from "./join";
import type {Room, Question, When} from "../../data/musee/types";

export const ASKED = 5;
export const museeMem = (): Musee => cleanMusee(ld<unknown>("musee", null));
export const roomMem = (m: Musee, id: string): RoomMem => m.rooms[id] || {seen: []};
const edit = (id: string, fn: (r: RoomMem, m: Musee) => void) => { const m = museeMem(), r = roomMem(m, id); fn(r, m); m.rooms[id] = r; sv("musee", m); return m; };

/** une œuvre vient d'être regardée */
export const markSeen = (room: string, work: string, keepPlace = true) => edit(room, r => { if (!r.seen.includes(work)) r.seen.push(work); if (keepPlace) r.at = work; });
/** les questions de la salle sont finies ; rend true la première fois */
export function finishRoom(room: string, score: number, day = dayKey()): boolean {
  let first = false; edit(room, (r, m) => { first = !r.done; r.done = r.done || day; r.best = Math.max(r.best || 0, score); r.n = (r.n || 0) + 1; delete r.at; m.days[day] = 1; }); return first;
}
/** la question du jour est faite */
export const finishDay = (day = dayKey()) => { const m = museeMem(); m.days[day] = 1; sv("musee", m); };
export const museeStreak = (m = museeMem(), now = new Date()) => streak(now, m.days);
export const roomsDone = (m = museeMem()) => Object.values(m.rooms).filter(r => r.done).length;

export type Visit = {kind: "room"; room: Room; at: number; fresh: boolean; done: boolean} | {kind: "work"; room: Room; at: number; q: Question; done: boolean};
export function visitOfDay(rooms: Room[], m: Musee, day = dayKey()): Visit {
  const done = !!m.days[day], todo = rooms.find(r => !roomMem(m, r.id).done);
  if (todo && !(done && rooms.some(r => roomMem(m, r.id).done === day))) { const mem = roomMem(m, todo.id), i = todo.works.findIndex(w => w.id === mem.at); return {kind: "room", room: todo, at: Math.max(0, i), fresh: !mem.seen.length, done}; }
  /* une œuvre par jour, toutes salles finies confondues : l'ordre change à chaque tour, aucune ne revient avant que les autres soient passées */
  const all = rooms.filter(r => roomMem(m, r.id).done).flatMap(room => room.works.map((w, at) => ({room, at, id: w.id})));
  const n = Math.round(Date.UTC(+day.slice(0, 4), +day.slice(5, 7) - 1, +day.slice(8, 10)) / 864e5), x = shuffle(all, Math.floor(n / all.length))[n % all.length];
  const qs = x.room.quiz.filter(q => q.about === x.id); return {kind: "work", room: x.room, at: x.at, q: qs[hashStr(day) % qs.length], done};
}
/** mélange stable (même graine = même ordre) */
export function shuffle<T>(list: readonly T[], seed: number): T[] { const r = rng(seed + 1), a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
/** les questions d'un passage : les 5 premières d'abord, puis on avance dans la liste pour varier */
export const pickQuiz = (room: Room, pass: number): Question[] => { const q = room.quiz, k = Math.min(ASKED, q.length); return Array.from({length: k}, (_, i) => q[(pass * k + i) % q.length]); };
/** « 1886 », « vers 1900-1906 » : circa est la phrase traduite */
export const whenText = (w: When, circa: (y: string) => string) => { const y = w.to ? w.y + "-" + w.to : String(w.y); return w.circa ? circa(y) : y; };
