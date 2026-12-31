/* =====================================================================
   COMMUNAUTÉ PUBLIQUE (Supabase, tables pub_* de tools/supabase/communaute.sql)
   · Lire le fil et les profils : ouvert à tous, même sans compte (clé publique seulement, sans charger la bibliothèque Supabase).
   · Publier, signaler, bloquer : avec un compte (jeton de la session, account.ts).
   · Requêtes REST directes (PostgREST / Storage) : petites, et la base fait respecter les règles (RLS) quoi que l'appli envoie.
   · Aucun pistage : rien n'est envoyé tant qu'on n'ouvre pas « Tout le monde » ou qu'on ne publie pas.
   ===================================================================== */
import {GRADES} from "../collection/progress";
import {fetchT} from "../../services/net";
import {SUPABASE_URL as U, SUPABASE_KEY as K} from "../account/config";
import {accountReady, accountUser, accessToken} from "../account/account";
import {rkey, rkeyBefore, clampNote, REVIEW_MAX, type Review} from "../../core/store";
import {t as T} from "../../i18n/i18n";

export interface PubProfile { id: string; pseudo: string; photo_v: number | null; photo_hidden: boolean; grade: string | null; grade_i: number; variety: number }
export interface PubReview {
  id: string; user_id: string; item_key: string; artist: string; title: string; track: string | null; year: number | null; cover: string | null;
  note: number; body: string; hidden: boolean; created_at: string; author: PubProfile | null;
}
export type Reason = "spam" | "offensive" | "hate" | "sexual" | "other";
export interface ModItem { kind: "review" | "profile"; target: string; author: string; pseudo: string; artist: string | null; title: string | null; track: string | null; body: string | null; hidden: boolean; reports: number; reasons: string[]; last_at: string }

export const PROF = "id,pseudo,photo_v,photo_hidden,grade,grade_i,variety";
const REV = "id,user_id,item_key,artist,title,track,year,cover,note,body,hidden,created_at,author:pub_profiles(" + PROF + ")";
export const PAGE = 20;
export const PSEUDO_MIN = 3, PSEUDO_MAX = 24;

/** une erreur lisible (why) + son code d'origine */
export class PubError extends Error {
  code: string; status: number;
  constructor(why: string, code = "", status = 0) { super(why); this.code = code; this.status = status; }
}
export const pubReady = () => accountReady();
export const myId = () => { const u = accountUser(); return u ? u.id : null; };

/** message lisible pour une erreur de la base */
export function pubWhy(code: string, status: number, msg: string): string {
  const m = msg.toLowerCase();
  if (status === 0) return T("La Communauté ne répond pas pour l'instant. Vérifie ta connexion.");
  if (code === "23505" && /pseudo/.test(m)) return T("Ce pseudo est déjà pris.");
  if (code === "23505") return T("C'est déjà fait.");
  if (code === "P0001" && /20 avis/.test(m)) return T("Limite atteinte : 20 avis publiés par jour.");
  if (code === "P0001" && /invitation/.test(m)) return T("Ce lien ne marche plus : demande-lui d'en renvoyer un.");
  if (code === "P0001" && /abonnements/.test(m)) return T("Limite atteinte : 300 abonnements.");
  if (code === "P0001" && /demandes/.test(m)) return T("Limite atteinte : 50 demandes en attente.");
  if (code === "P0001" && /signalement/.test(m)) return T("Limite atteinte : trop de signalements aujourd'hui.");
  if (code === "23514" || code === "22001") return T("Ce texte n'est pas accepté (longueur ou caractères).");
  if (status === 401 || code === "PGRST301" || /jwt/.test(m)) return T("Ta session a expiré : reconnecte-toi.");
  if (code === "42501" || status === 403) return T("Action non autorisée.");
  if (status >= 500) return T("La Communauté ne répond pas pour l'instant. Vérifie ta connexion.");
  return T("Ça n'a pas marché. Réessaie.");
}

/* ---------- requêtes ---------- */
interface Req { method?: string; body?: unknown; auth?: boolean; prefer?: string; headers?: Record<string, string>; raw?: BodyInit }
export async function call<X>(path: string, o: Req = {}): Promise<X> {
  if (!pubReady()) throw new PubError(T("Action non autorisée."), "off", 403);
  const h: Record<string, string> = {apikey: K, ...(o.headers || {})};
  const tok = myId() ? await accessToken() : null;
  if (o.auth && !tok) throw new PubError(T("Connecte-toi pour continuer."), "auth", 401);
  if (tok) h.Authorization = "Bearer " + tok;
  if (o.body !== undefined) h["Content-Type"] = "application/json";
  if (o.prefer) h.Prefer = o.prefer;
  let res: Response, txt: string;
  try { res = await fetchT(U + path, {method: o.method || "GET", headers: h, body: o.raw !== undefined ? o.raw : o.body !== undefined ? JSON.stringify(o.body) : undefined}); txt = await res.text(); }
  catch (e) { throw new PubError(pubWhy("", 0, ""), "net", 0); }
  let data: unknown = null; try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = null; }
  if (!res.ok) {
    const d = (data || {}) as {code?: string; message?: string; error?: string; statusCode?: string};
    const code = String(d.code || d.error || d.statusCode || ""), msg = String(d.message || d.error || "");
    throw new PubError(pubWhy(code, res.status, msg), code, res.status);
  }
  return data as X;
}
/** une demande qui rend une liste ; une réponse d'une autre forme (page de maintenance…) = la Communauté ne répond pas */
export async function rows<X>(path: string, o?: Req): Promise<X[]> {
  const r = await call<X[]>(path, o); if (!Array.isArray(r)) throw new PubError(pubWhy("", 0, ""), "net", 0); return r;
}
/** ce qu'on dit d'un échec : nos phrases, jamais le message technique du navigateur */
export const whyNot = (e: unknown): string => e instanceof PubError ? e.message : T("Ça n'a pas marché. Réessaie.");
const q = (v: string) => encodeURIComponent(v);

/** adresse de la photo publique (null si pas de photo ou photo masquée après signalements) */
export function avatarUrl(p: Pick<PubProfile, "id" | "photo_v" | "photo_hidden"> | null): string | null {
  if (!p || !p.photo_v || p.photo_hidden || !/^[0-9a-f-]{36}$/i.test(p.id)) return null;
  return U + "/storage/v1/object/public/avatars/" + p.id + ".jpg?v=" + p.photo_v;
}
/** clé d'un avis dans la base (la même que sur le téléphone, bornée) */
export const itemKey = (r: Pick<Review, "a" | "t" | "tr">) => rkey(r).slice(0, 320);
/** la clé qu'a pu recevoir un avis publié avant le 31/12/2026, si elle est différente : « ÷ », « + » et « = » partageaient la même, donc le nom, le titre et le morceau les départagent */
const former = (r: Pick<Review, "a" | "t" | "tr">) => { const k = rkeyBefore(r).slice(0, 320); return k === itemKey(r) ? null : {item_key: k, artist: cut(r.a, 80) || "?", title: cut(r.t, 120) || "?", track: cut(r.tr, 120) || null}; };
/** cet avis public est-il celui-ci, du téléphone ? */
export const isSame = (r: Pick<Review, "a" | "t" | "tr">, p: PubReview) => { const f = former(r); return p.item_key === itemKey(r) || (!!f && p.item_key === f.item_key && p.artist === f.artist && p.title === f.title && (p.track || null) === f.track); };
/** pochette acceptée par la base (Apple / Deezer en https) ; sinon rien */
export const okCover = (c: string | null | undefined) => typeof c === "string" && c.length <= 400 && /^https:\/\/([a-z0-9-]+\.)*(mzstatic\.com|dzcdn\.net)\/[^\s"'<>\\]+$/.test(c) ? c : null;
const cut = (s: unknown, n: number) => String(s == null ? "" : s).trim().slice(0, n);

/** ce qui part dans la base pour un avis du téléphone (tout est borné comme dans communaute.sql) */
export function rowOf(r: Review) {
  const y = Number(r.y);
  return {artist: cut(r.a, 80) || "?", title: cut(r.t, 120) || "?", track: r.tr ? cut(r.tr, 120) || null : null, year: y >= 1900 && y <= 2100 ? Math.round(y) : null,
    cover: okCover(r.cover || (r.al && (r.al as {cover?: string}).cover)), note: clampNote(r.note), body: cut(r.text, REVIEW_MAX)};
}
/** un avis public → la forme des avis du téléphone (pour l'écouter, l'ajouter en coup de cœur, ouvrir le Shop) */
export function asReview(p: PubReview): Review {
  const a = p.author;
  return {id: "p" + p.id, a: p.artist, t: p.title, tr: p.track, y: p.year, cover: p.cover, al: null, note: Number(p.note), text: p.body, at: Date.parse(p.created_at) || Date.now(),
    by: {name: a ? a.pseudo : T("Anonyme"), grade: (a && a.grade) || "Débutant", gi: a ? a.grade_i : 0, v: a ? a.variety : 0}};
}

/* ---------- lire (ouvert à tous) ---------- */
/** le fil « Tout le monde », du plus récent au plus ancien ; before = date du dernier avis affiché (page suivante) */
export function feed(before?: string, only?: string[]): Promise<PubReview[]> {
  const me = myId();
  let p = "/rest/v1/pub_reviews?select=" + REV + "&order=created_at.desc&limit=" + PAGE;
  /* masqué après signalements : seul son auteur le voit encore (la base le cache aux autres) */
  p += me ? "&or=" + q("(hidden.eq.false,user_id.eq." + me + ")") : "&hidden=eq.false";
  if (only) p += "&user_id=in.(" + only.join(",") + ")";
  if (before) p += "&created_at=lt." + q(before);
  return rows<PubReview>(p);
}
export async function getProfile(id: string): Promise<PubProfile | null> {
  return (await rows<PubProfile>("/rest/v1/pub_profiles?select=" + PROF + "&id=eq." + q(id) + "&limit=1"))[0] || null;
}
export function reviewsOf(id: string): Promise<PubReview[]> {
  const mine = id === myId();
  return rows<PubReview>("/rest/v1/pub_reviews?select=" + REV + "&user_id=eq." + q(id) + (mine ? "" : "&hidden=eq.false") + "&order=created_at.desc&limit=60");
}

/* ---------- mon profil public ---------- */
let mine: {uid: string; p: PubProfile | null} | null = null;
/** mon profil public (null si je n'ai encore rien publié) ; gardé en mémoire */
export async function myProfile(force = false): Promise<PubProfile | null> {
  const id = myId(); if (!id) return null;
  if (!force && mine && mine.uid === id) return mine.p;
  const p = await getProfile(id); mine = {uid: id, p}; return p;
}
export const knownProfile = () => { const id = myId(); return mine && mine.uid === id ? mine.p : null; };
/** pseudo valable ? (même règle que la base) ; rend le message d'erreur ou "" */
export function pseudoError(s: string): string {
  const v = s.trim();
  if (v.length < PSEUDO_MIN || v.length > PSEUDO_MAX) return T("Ton pseudo : de {0} à {1} caractères.", {0: PSEUDO_MIN, 1: PSEUDO_MAX});
  if (/[\u0000-\u001f\u007f<>"\\]/.test(v)) return T("Ton pseudo contient un caractère interdit.");
  return "";
}
/** UN SEUL pseudo : celui du profil (Collection) est celui que tout le monde voit. Rend le pseudo à garder sur le téléphone.
    Libre et valable → envoyé ; vide, refusé ou déjà pris → celui déjà en ligne reste, des deux côtés. */
export async function matchName(local: string): Promise<string> {
  const p = await myProfile(), v = local.trim(); if (!p || p.pseudo === v) return local;
  if (!v || pseudoError(v)) return p.pseudo;
  try { return (await saveMyProfile({pseudo: v})).pseudo; } catch (e) { const x = e as PubError; if (x.code === "23505" || x.code === "23514") return p.pseudo; throw e; }
}
/** crée ou met à jour mon profil public (pseudo, grade, variété) */
export async function saveMyProfile(x: {pseudo?: string; grade?: string; grade_i?: number; variety?: number; photo_v?: number | null}): Promise<PubProfile> {
  const id = myId(); if (!id) throw new PubError(T("Connecte-toi pour continuer."), "auth", 401);
  const body: Record<string, unknown> = {};
  if (x.pseudo !== undefined) body.pseudo = x.pseudo.trim();
  if (x.grade !== undefined) body.grade = cut(x.grade, 30);
  if (x.grade_i !== undefined) body.grade_i = Math.max(0, Math.min(6, Math.round(x.grade_i)));
  if (x.variety !== undefined) body.variety = Math.max(0, Math.min(100, Math.round(x.variety)));
  if (x.photo_v !== undefined) body.photo_v = x.photo_v;
  const had = await myProfile();
  const got = had
    ? await rows<PubProfile>("/rest/v1/pub_profiles?id=eq." + q(id) + "&select=" + PROF, {method: "PATCH", body, auth: true, prefer: "return=representation"})
    : await rows<PubProfile>("/rest/v1/pub_profiles?select=" + PROF, {method: "POST", body: {id, ...body}, auth: true, prefer: "return=representation"});
  const p = got[0]; if (!p) throw new PubError(pubWhy("", 500, ""), "", 500);
  mine = {uid: id, p}; return p;
}
/** mon grade a monté : mes avis déjà publiés doivent montrer le nouveau. Jamais vers le bas (un téléphone neuf, pas encore resynchronisé, effacerait un vrai grade). */
export async function syncGrade(by: {grade: string; gi: number; v: number}): Promise<boolean> {
  if (!myId()) return false; const p = await myProfile(); if (!p) return false;
  const rank = (g: string | null) => GRADES.findIndex(x => x[0] === g), now = rank(by.grade), old = rank(p.grade);
  if (now < old || (now === old && by.v <= p.variety)) return false;
  await saveMyProfile({grade: by.grade, grade_i: by.gi, variety: Math.max(by.v, p.variety)}); return true;
}
const dataBlob = (d: string) => { const m = /^data:([^;]+);base64,(.*)$/.exec(d); if (!m) throw new PubError(T("Cette image n'a pas pu être lue"), "img"); const b = atob(m[2]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new Blob([u], {type: m[1]}); };
/** envoie ma photo (petite image JPEG carrée) ; null = la retirer */
export async function setMyPhoto(jpeg: string | null): Promise<PubProfile> {
  const id = myId(); if (!id) throw new PubError(T("Connecte-toi pour continuer."), "auth", 401);
  const path = "/storage/v1/object/avatars/" + id + ".jpg";
  if (jpeg) {
    const blob = dataBlob(jpeg);
    if (blob.size > 300 * 1024) throw new PubError(T("Photo trop lourde (300 Ko au plus)."), "big");
    await call(path, {method: "POST", auth: true, raw: blob, headers: {"Content-Type": "image/jpeg", "x-upsert": "true", "cache-control": "3600"}});
    /* l'heure comme numéro de version : toujours nouveau, même après avoir retiré puis remis une photo (sinon l'ancienne image, gardée une heure par le téléphone, restait affichée) */
    const v = Math.max(Math.floor(Date.now() / 1000), ((knownProfile() || {photo_v: 0}).photo_v || 0) + 1);
    return saveMyProfile({photo_v: v});
  }
  try { await call(path, {method: "DELETE", auth: true}); } catch (e) { /* déjà absente */ }
  return saveMyProfile({photo_v: null});
}

/* La photo du téléphone et celle de la Communauté doivent rester la même, même si l'envoi a échoué (réseau, appli fermée trop vite, pas connecté).
   « ph17auth:photo » (jamais exporté) = la dernière photo du téléphone réglée avec la Communauté, ou « todo » si un envoi reste à finir. */
const SENT = "ph17auth:photo";
const tagOf = (id: string, d: string | null) => { let h = 5381; const s = d || ""; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return id + ":" + s.length + ":" + h; };
const noted = () => { try { return localStorage.getItem(SENT) || ""; } catch (e) { return ""; } };
const note = (v: string) => { try { localStorage.setItem(SENT, v); } catch (e) { /* mémoire pleine : on recomparera */ } };
/** la photo du téléphone est réglée (envoyée, ou volontairement pas montrée) */
export const photoSettled = (local: string | null) => { const id = myId(); if (id) note(tagOf(id, local)); };
/** photo changée à l'instant : à envoyer, maintenant ou à la prochaine visite de la Communauté */
export const photoTodo = () => { const id = myId(); if (id) note("todo:" + id); };
let matching = false;
/** compare et renvoie la photo si besoin ; vrai = la photo publique vient de changer */
export async function matchPhoto(local: string | null): Promise<boolean> {
  const id = myId(); if (!id || matching) return false;
  const was = noted(), todo = was === "todo:" + id; if (was === tagOf(id, local)) return false;
  matching = true;
  try {
    const p = await myProfile(true); if (!p) return false;
    /* jamais retirée toute seule (téléphone neuf sans photo), ni montrée à qui n'en montrait pas */
    const send = todo || (!!local && !!p.photo_v);
    if (send) await setMyPhoto(local);
    photoSettled(local); return send;
  } finally { matching = false; }
}

/* ---------- publier mes avis ---------- */
/** où trouver un avis du téléphone parmi les miens en ligne : sa clé, puis l'ancienne s'il en a une */
const places = (id: string, r: Pick<Review, "a" | "t" | "tr">) => {
  const at = "user_id=eq." + q(id) + "&item_key=eq.", f = former(r), L = [at + q(itemKey(r))];
  if (f) L.push(at + q(f.item_key) + "&artist=eq." + q(f.artist) + "&title=eq." + q(f.title) + "&track=" + (f.track ? "eq." + q(f.track) : "is.null")); return L;
};
/** publie (ou met à jour) un avis du téléphone ; le profil public doit exister */
export async function publish(r: Review, by?: {grade: string; gi: number; v: number}): Promise<PubReview> {
  const id = myId(); if (!id) throw new PubError(T("Connecte-toi pour continuer."), "auth", 401);
  if (by) { try { await saveMyProfile({grade: by.grade, grade_i: by.gi, variety: by.v}); } catch (e) { /* le grade attendra */ } }
  const key = itemKey(r), row = rowOf(r);
  let old: {id: string}[] = []; for (const w of places(id, r)) if (!old[0]) old = await rows<{id: string}>("/rest/v1/pub_reviews?select=id&" + w + "&limit=1", {auth: true});
  const got = old[0]
    ? await rows<PubReview>("/rest/v1/pub_reviews?id=eq." + q(old[0].id) + "&select=" + REV, {method: "PATCH", body: row, auth: true, prefer: "return=representation"})
    : await rows<PubReview>("/rest/v1/pub_reviews?select=" + REV, {method: "POST", body: {...row, user_id: id, item_key: key}, auth: true, prefer: "return=representation"});
  const p = got[0]; if (!p) throw new PubError(pubWhy("", 500, ""), "", 500);
  return p;
}
/** retire de la Communauté (l'avis reste sur le téléphone) */
export async function unpublish(r: Pick<Review, "a" | "t" | "tr">): Promise<void> {
  const id = myId(); if (!id) throw new PubError(T("Connecte-toi pour continuer."), "auth", 401);
  for (const w of places(id, r)) await call("/rest/v1/pub_reviews?" + w, {method: "DELETE", auth: true});
}
export async function unpublishId(rid: string): Promise<void> {
  const id = myId(); if (!id) throw new PubError(T("Connecte-toi pour continuer."), "auth", 401);
  await call("/rest/v1/pub_reviews?user_id=eq." + q(id) + "&id=eq." + q(rid), {method: "DELETE", auth: true});
}

/* ---------- signaler, bloquer ---------- */
export async function report(target: {review?: string; profile?: string}, reason: Reason): Promise<void> {
  const body = target.review ? {review_id: target.review, reason} : {profile_id: target.profile, reason};
  try { await call("/rest/v1/pub_reports", {method: "POST", body, auth: true, prefer: "return=minimal"}); }
  catch (e) { if ((e as PubError).code !== "23505") throw e; }        // déjà signalé par moi : rien à refaire
}
export async function block(uid: string): Promise<void> {
  try { await call("/rest/v1/pub_blocks", {method: "POST", body: {blocked: uid}, auth: true, prefer: "return=minimal"}); }
  catch (e) { if ((e as PubError).code !== "23505") throw e; }
}
export const unblock = (uid: string) => call<void>("/rest/v1/pub_blocks?blocked=eq." + q(uid), {method: "DELETE", auth: true});
export async function myBlocks(): Promise<PubProfile[]> {
  const r = await rows<{blocked: string; p: PubProfile | null}>("/rest/v1/pub_blocks?select=blocked,p:pub_profiles(" + PROF + ")&order=created_at.desc", {auth: true});
  return r.map(x => x.p || {id: x.blocked, pseudo: "?", photo_v: null, photo_hidden: false, grade: null, grade_i: 0, variety: 0});
}

/* ---------- modération (Tao) ---------- */
let admin: {uid: string; on: boolean} | null = null;
export async function isAdmin(): Promise<boolean> {
  const id = myId(); if (!id) return false;
  if (admin && admin.uid === id) return admin.on;
  try { admin = {uid: id, on: (await rows("/rest/v1/pub_admins?select=user_id", {auth: true})).length > 0}; }
  catch (e) { return false; }
  return admin.on;
}
export const modQueue = () => rows<ModItem>("/rest/v1/rpc/mod_queue", {method: "POST", body: {}, auth: true});
export const modSetHidden = (kind: "review" | "profile", target: string, hide: boolean) => call<void>("/rest/v1/rpc/mod_set_hidden", {method: "POST", body: {kind, target, hide}, auth: true});
export const modDelete = (target: string) => call<void>("/rest/v1/rpc/mod_delete_review", {method: "POST", body: {target}, auth: true});

/** pour les tests */
export function _resetPublic() { mine = null; admin = null; }

/* ---------- cœurs sur les avis (« j'ai aimé ton avis » ; table pub_likes, tools/supabase/coeurs.sql) ----------
   Les cartes affichées en même temps sont regroupées en UNE requête. Si la table n'existe pas encore : pas de cœur, rien ne casse. */
export interface Likes { n: number; mine: boolean }
const LK = new Map<string, Likes>();
let batch: {ids: string[]; done: Promise<void>} | null = null, likesOff = false;
export const clearLikes = () => { LK.clear(); likesOff = false; };
export function likesOf(id: string): Promise<Likes | null> {
  const c = LK.get(id); if (c) return Promise.resolve(c);
  if (likesOff || !/^[0-9a-f-]{36}$/i.test(id)) return Promise.resolve(null);
  if (!batch) { const b: {ids: string[]; done: Promise<void>} = {ids: [], done: Promise.resolve()}; b.done = Promise.resolve().then(() => fetchLikes(b)); batch = b; }
  const b = batch; if (!b.ids.includes(id)) b.ids.push(id);
  return b.done.then(() => LK.get(id) || null);
}
async function fetchLikes(b: {ids: string[]}) {
  if (batch === b) batch = null;
  try {
    const all = await rows<{review_id: string; user_id: string}>("/rest/v1/pub_likes?select=review_id,user_id&review_id=in.(" + b.ids.join(",") + ")");
    const me = myId();
    b.ids.forEach(i => LK.set(i, {n: 0, mine: false}));
    all.forEach(r => { const x = LK.get(r.review_id); if (!x) return; x.n++; if (me && r.user_id === me) x.mine = true; });
  } catch (e) { if (e instanceof PubError && e.status !== 0) likesOff = true; }
}
/** donner (on = vrai) ou retirer son cœur ; renvoie le nouvel état */
export async function setLike(id: string, on: boolean): Promise<Likes> {
  const me = myId(); if (!me) throw new PubError(T("Connecte-toi pour continuer."), "auth", 401);
  const cur = LK.get(id) || {n: 0, mine: false};
  if (on && !cur.mine) await call("/rest/v1/pub_likes", {method: "POST", auth: true, body: {review_id: id, user_id: me}, prefer: "return=minimal"});
  if (!on && cur.mine) await call("/rest/v1/pub_likes?review_id=eq." + q(id) + "&user_id=eq." + q(me), {method: "DELETE", auth: true});
  const next = {n: Math.max(0, cur.n + (on === cur.mine ? 0 : on ? 1 : -1)), mine: on};
  LK.set(id, next); return next;
}
