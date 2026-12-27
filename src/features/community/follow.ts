/* =====================================================================
   SUIVRE des gens + CLASSEMENT du défi du jour entre amis (tables pub_follows et pub_quiz, tools/supabase/amis.sql).
   · Un score ne part que si la personne a rejoint le classement (quizMem().pub = son compte) ; il n'est visible que par ceux qui la suivent.
   · Tables absentes → friendsReady() = false : aucun bouton n'apparaît, rien ne casse.
   ===================================================================== */
import {call, myId, PubError, PROF, type PubProfile} from "./public";
import {quizMem, setQuizPub, dayKey, daySig, picksOf} from "../quiz/quiz";
import {t as T} from "../../i18n/i18n";

const q = (v: string) => encodeURIComponent(v);
let ready: boolean | null = null, mine: {uid: string; ids: Set<string>} | null = null;
export const _resetFollow = () => { ready = null; mine = null; };

/** les tables existent ? (demandé une fois ; pas de réseau = on redemandera) */
export async function friendsReady(): Promise<boolean> {
  if (ready !== null) return ready;
  try { await call("/rest/v1/pub_follows?select=followed&limit=1"); ready = true; }
  catch (e) { const x = e as PubError; if (x.status === 0 || x.status >= 500) return false; ready = x.code === "42501"; }   // 42501 = la table existe, mais il faut un compte
  return ready;
}

/* ---------- suivre ---------- */
export async function following(force = false): Promise<Set<string>> {
  const uid = myId(); if (!uid) return new Set();
  if (!force && mine && mine.uid === uid) return mine.ids;
  const rows = await call<{followed: string}[]>("/rest/v1/pub_follows?select=followed&order=created_at.desc&limit=300", {auth: true});
  mine = {uid, ids: new Set((rows || []).map(r => r.followed))}; return mine.ids;
}
export async function setFollow(id: string, on: boolean): Promise<void> {
  const uid = myId(); if (!uid) throw new PubError(T("Connecte-toi pour continuer."), "auth", 401);
  const ids = await following();
  if (on) { try { await call("/rest/v1/pub_follows", {method: "POST", auth: true, body: {follower: uid, followed: id}, prefer: "return=minimal"}); } catch (e) { if ((e as PubError).code !== "23505") throw e; } ids.add(id); }
  else { await call("/rest/v1/pub_follows?follower=eq." + q(uid) + "&followed=eq." + q(id), {method: "DELETE", auth: true}); ids.delete(id); }
}
/** cherche un pseudo (n'importe où dans le nom) ; les signes spéciaux de la base sont retirés */
export async function findPeople(txt: string): Promise<PubProfile[]> {
  const s = txt.replace(/[%_*\\,()"]/g, " ").trim().slice(0, 24); if (s.length < 2) return [];
  const me = myId();
  return (await call<PubProfile[]>("/rest/v1/pub_profiles?select=" + PROF + "&pseudo=ilike." + q("*" + s + "*") + "&order=pseudo.asc&limit=12") || []).filter(p => p.id !== me);
}

/* ---------- le classement du jour ---------- */
export const joined = () => { const id = myId(); return !!id && quizMem().pub === id; };
export interface Score { user_id: string; day: string; rounds: number[]; picks: number[]; sig: string }
export interface BoardRow { p: PubProfile; s: Score | null; total: number; me: boolean }

/** envoie mon défi d'aujourd'hui (une seule fois : la base refuse le deuxième) */
export async function sendToday(day = dayKey()): Promise<void> {
  const uid = myId(), g = quizMem().days[day]; if (!uid || !joined() || !g || g.sent === uid) return;
  try { await call("/rest/v1/pub_quiz", {method: "POST", auth: true, body: {user_id: uid, day, rounds: g.r, picks: picksOf(day), sig: daySig(day)}, prefer: "return=minimal"}); }
  catch (e) { if ((e as PubError).code !== "23505") throw e; }
  g.sent = uid; setQuizPub(uid);
}
export async function join(): Promise<void> { const id = myId(); if (!id) return; setQuizPub(id); await sendToday(); }
/** quitter : mes scores en ligne sont effacés */
export async function leave(): Promise<void> {
  const uid = myId(); if (!uid) return;
  await call("/rest/v1/pub_quiz?user_id=eq." + q(uid), {method: "DELETE", auth: true});
  Object.values(quizMem().days).forEach(d => { delete d.sent; }); setQuizPub(null);
}
/** du meilleur score au moins bon ; ceux qui n'ont pas joué à la fin */
export const rank = (rows: BoardRow[]) => rows.sort((a, b) => Number(!!b.s) - Number(!!a.s) || b.total - a.total || Number(b.me) - Number(a.me) || a.p.pseudo.localeCompare(b.p.pseudo));
export async function board(day = dayKey()): Promise<BoardRow[]> {
  const uid = myId(); if (!uid) return [];
  const ids = [uid, ...await following(true)], list = "in.(" + ids.join(",") + ")";
  const [ps, ss] = await Promise.all([
    call<PubProfile[]>("/rest/v1/pub_profiles?select=" + PROF + "&id=" + list, {auth: true}),
    call<Score[]>("/rest/v1/pub_quiz?select=user_id,day,rounds,picks,sig&day=eq." + day + "&user_id=" + list, {auth: true})]);
  const by = new Map((ss || []).map(s => [s.user_id, s]));
  return rank((ps || []).map(p => { const s = by.get(p.id) || null; return {p, s, total: s ? s.rounds.reduce((a, b) => a + b, 0) : 0, me: p.id === uid}; }));
}
