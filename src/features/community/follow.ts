/* =====================================================================
   SUIVRE des gens + CLASSEMENT du défi du jour entre amis (tables pub_follows et pub_quiz, tools/supabase/amis.sql).
   · Un score ne part que si la personne a rejoint le classement (quizMem().pub = son compte) ; il n'est visible que par ceux qui la suivent.
   · Tables absentes → friendsReady() = false : aucun bouton n'apparaît, rien ne casse.
   ===================================================================== */
import {call, myId, PubError, PROF, type PubProfile} from "./public";
import {addGames, quizMem, setQuizPub, dayKey, daySig, picksOf} from "../quiz/quiz";
import {t as T} from "../../i18n/i18n";

const q = (v: string) => encodeURIComponent(v);
const ready = new Map<string, boolean>(); let code: {uid: string; code: string} | null = null, mine: {uid: string; ids: Set<string>} | null = null;
let reqs: {uid: string; got: string[]; sent: Set<string>} | null = null;
export const _resetFollow = () => { ready.clear(); code = null; mine = null; reqs = null; };

/** une table existe ? (demandé une fois ; pas de réseau = on redemandera) */
export async function tableReady(table: string, col: string): Promise<boolean> {
  const k = ready.get(table); if (k !== undefined) return k;
  let ok: boolean;
  try { await call("/rest/v1/" + table + "?select=" + col + "&limit=1"); ok = true; }
  catch (e) { const x = e as PubError; if (x.status === 0 || x.status >= 500) return false; ok = x.code === "42501"; }   // 42501 = la table existe, mais il faut un compte
  ready.set(table, ok); return ok;
}
export const friendsReady = () => tableReady("pub_follows", "followed");
export const inviteReady = () => tableReady("pub_invites", "user_id");

/* ---------- ami par lien : « #ami=<compte>.<code> » (tools/supabase/amis-collection.sql) ---------- */
export interface Invite { id: string; code: string }
const PEND = "ph17auth:ami", RE = /#ami=([0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12})\.([0-9a-f]{32})(?![0-9a-z])/i;
export function readInviteLink(txt: string): Invite | null { const m = RE.exec(txt || ""); return m ? {id: m[1].toLowerCase(), code: m[2].toLowerCase()} : null; }
/** mon lien (le code est tiré par la base, une fois) */
export async function myInvite(): Promise<string> {
  const uid = myId(); if (!uid) throw new PubError(T("Connecte-toi pour continuer."), "auth", 401);
  if (!code || code.uid !== uid) {
    const get = async () => (await call<{code: string}[]>("/rest/v1/pub_invites?select=code&limit=1", {auth: true}) || [])[0];
    let r = await get();
    if (!r) { try { await call("/rest/v1/pub_invites", {method: "POST", auth: true, body: {user_id: uid}, prefer: "return=minimal"}); } catch (e) { if ((e as PubError).code !== "23505") throw e; } r = await get(); }
    if (!r) throw new PubError(T("Ça n'a pas marché. Réessaie.")); code = {uid, code: r.code};
  }
  return location.origin + location.pathname.replace(/[^/]*$/, "") + "#ami=" + uid + "." + code.code;
}
/** accepter : la base relie les deux */
export async function acceptInvite(i: Invite): Promise<void> {
  await call("/rest/v1/rpc/pub_add_friend", {method: "POST", auth: true, body: {p_id: i.id, p_code: i.code}}); (await following()).add(i.id);
}
/** invitation acceptée avant d'avoir un compte : gardée 7 jours sur le téléphone, reprise une fois connecté */
export const keepInvite = (i: Invite | null) => { try { if (i) localStorage.setItem(PEND, JSON.stringify({...i, at: Date.now()})); else localStorage.removeItem(PEND); } catch (e) { /* plein */ } };
export function pendingInvite(): Invite | null {
  try { const p = JSON.parse(localStorage.getItem(PEND) || "null"); if (p && Date.now() - p.at < 7 * 864e5) return readInviteLink("#ami=" + p.id + "." + p.code); } catch (e) { /* */ }
  return null;
}

/* ---------- suivre ---------- */
export async function following(force = false): Promise<Set<string>> {
  const uid = myId(); if (!uid) return new Set();
  if (!force && mine && mine.uid === uid) return mine.ids;
  const rows = await call<{followed: string}[]>("/rest/v1/pub_follows?select=followed&order=created_at.desc&limit=300", {auth: true});
  mine = {uid, ids: new Set((rows || []).map(r => r.followed))}; return mine.ids;
}
/** combien d'amis, et les derniers visages (gardés le temps de la visite) */
let faces: {key: string; L: PubProfile[]} | null = null;
export async function friendFaces(n = 3): Promise<{n: number; L: PubProfile[]}> {
  const all = [...await following()], ids = all.slice(0, n), key = ids.join(); if (!all.length) return {n: 0, L: []};
  if (!faces || faces.key !== key) faces = {key, L: await call<PubProfile[]>("/rest/v1/pub_profiles?select=" + PROF + "&id=in.(" + key + ")") || []};
  const by = new Map(faces.L.map(p => [p.id, p])); return {n: all.length, L: ids.map(i => by.get(i)).filter((p): p is PubProfile => !!p)};
}
export async function setFollow(id: string, on: boolean): Promise<void> {
  const uid = myId(); if (!uid) throw new PubError(T("Connecte-toi pour continuer."), "auth", 401);
  const ids = await following();
  if (on) { try { await call("/rest/v1/pub_follows", {method: "POST", auth: true, body: {follower: uid, followed: id}, prefer: "return=minimal"}); } catch (e) { if ((e as PubError).code !== "23505") throw e; } ids.add(id); }
  else {
    /* retirer un ami coupe les deux sens (plus personne ne voit l'autre) et change mon lien d'invitation */
    if (await inviteReady()) { await call("/rest/v1/rpc/pub_remove_friend", {method: "POST", auth: true, body: {p_id: id}}); code = null; }
    else await call("/rest/v1/pub_follows?follower=eq." + q(uid) + "&followed=eq." + q(id), {method: "DELETE", auth: true});
    ids.delete(id);
  }
}
/* ---------- demandes d'ami (tools/supabase/amis-demandes.sql) : table absente → on garde « Suivre » ---------- */
export const requestsReady = () => tableReady("pub_requests", "asker");
/** got = reçues (à accepter ou refuser), sent = envoyées */
export async function friendRequests(force = false): Promise<{got: string[]; sent: Set<string>}> {
  const uid = myId(); if (!uid || !await requestsReady()) return {got: [], sent: new Set()};
  if (!force && reqs && reqs.uid === uid) return reqs;
  const rows = await call<{asker: string; asked: string}[]>("/rest/v1/pub_requests?select=asker,asked&order=created_at.desc&limit=100", {auth: true}) || [];
  reqs = {uid, got: rows.filter(r => r.asked === uid).map(r => r.asker), sent: new Set(rows.filter(r => r.asker === uid).map(r => r.asked))}; return reqs;
}
const linked = async (id: string) => { (await following()).add(id); if (reqs) { reqs.got = reqs.got.filter(i => i !== id); reqs.sent.delete(id); } };
/** vrai = amis tout de suite (l'autre m'avait déjà demandé) ; faux = demande envoyée */
export async function askFriend(id: string): Promise<boolean> {
  const r = await call<string>("/rest/v1/rpc/pub_ask_friend", {method: "POST", auth: true, body: {p_id: id}});
  if (r === "friends") { await linked(id); return true; }
  (await friendRequests()).sent.add(id); return false;
}
export async function acceptFriend(id: string): Promise<void> { await call("/rest/v1/rpc/pub_accept_friend", {method: "POST", auth: true, body: {p_id: id}}); await linked(id); }
/** refuser une demande reçue, ou annuler la mienne */
export async function dropRequest(id: string, sent: boolean): Promise<void> {
  const uid = myId(); if (!uid) return; const [a, b] = sent ? [uid, id] : [id, uid];
  await call("/rest/v1/pub_requests?asker=eq." + q(a) + "&asked=eq." + q(b), {method: "DELETE", auth: true});
  if (reqs) { if (sent) reqs.sent.delete(id); else reqs.got = reqs.got.filter(i => i !== id); }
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
  const by = new Map((ss || []).map(s => [s.user_id, s])), mine = by.get(uid), g = quizMem().days[day];
  /* joué ici mais absent en ligne (envoi perdu) : il repart, et il s'affiche tout de suite */
  if (!mine && g && joined()) { delete g.sent; void sendToday(day).catch(() => { /* repartira à la prochaine ouverture */ }); by.set(uid, {user_id: uid, day, rounds: g.r, picks: picksOf(day), sig: daySig(day)}); }
  /* joué sur un autre appareil : le défi est fait ici aussi */
  if (mine && !quizMem().days[day] && mine.sig === daySig(day)) addGames({days: {[day]: {s: mine.rounds.reduce((a, b) => a + b, 0), r: mine.rounds, i: mine.picks, sent: uid}}});
  return rank((ps || []).map(p => { const s = by.get(p.id) || null; return {p, s, total: s ? s.rounds.reduce((a, b) => a + b, 0) : 0, me: p.id === uid}; }));
}
