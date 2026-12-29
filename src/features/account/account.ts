/* =====================================================================
   COMPTE EN LIGNE (lot 4) — Supabase, e-mail + mot de passe. « Continuer sans compte » reste possible.
   · Réglages du compte (table profiles) : langue, pressage du disque, visite guidée (is_first_login, tutorial_seen).
     Changés ici → envoyés aussitôt ; connexion sur un autre appareil → appliqués (ph17:lang mis à jour).
   · Copie de tes données (table backups) : les clés « ph17: » comme « Exporter », sauf réglages et reprise de lecture.
     Le compte est le SEUL endroit de référence (Tao, 27/12) : numérotée (rev) ; si elle a changé ailleurs,
     les deux versions sont réunies toutes seules (merge.ts), sans question et sans rien perdre.
   · Session hors des clés « ph17: » (ph17auth:…) : elle ne part jamais dans un fichier exporté.
   · La bibliothèque Supabase ne se lance que si tu as un compte (ou envoies le formulaire) : sans compte, aucune requête.
   · Serveur en pause ou hors ligne : l'app marche comme avant, le compte attend.
   ===================================================================== */
import type {SupabaseClient} from "@supabase/supabase-js";
import {SUPABASE_URL, SUPABASE_KEY} from "./config";
import {putRaw, KEY_PREFIX, ONB, saveOnb, onWrite, exportData} from "../../core/store";
import {mergeData, baseOf, differs, type Base, type Data} from "./merge";
import {toast} from "../../core/dom";
import {t as T, getLang, setLang, onLang, isLang} from "../../i18n/i18n";
import {loadVinyl, saveVinyl, applyVinyl, cleanVinyl, type VinylStyle} from "../platine/vinyl-style";
import {platform, isStandalone} from "../onboarding/install";

const P = KEY_PREFIX;
export const SESSION_KEY = "ph17auth:session";
/** dernier e-mail utilisé, pour le retrouver déjà écrit à la reconnexion (jamais le mot de passe : c'est le trousseau du téléphone qui le garde) */
const EMAIL_KEY = "ph17auth:email";
export const lastEmail = () => { try { return localStorage.getItem(EMAIL_KEY) || ""; } catch (e) { return ""; } };
const keepEmail = (v: string) => { try { localStorage.setItem(EMAIL_KEY, v.trim()); } catch (e) { /* mémoire pleine ou refusée */ } };
const SYNC_KEY = "ph17auth:sync", RESTORED = "ph17auth:restored";
/** empreinte de la dernière version commune ; données pas encore envoyées d'un autre compte ouvert ici avant (rendues à sa prochaine connexion) */
const BASE_KEY = "ph17auth:base", LEFT_KEY = "ph17auth:left";
/** propres à l'appareil ou déjà dans les réglages du compte : jamais dans la copie */
const LOCAL_ONLY = new Set(["lang", "vinyl-style", "onboarding", "resume"]);
/** dans la copie, mais ne déclenchent pas d'envoi à eux seuls (mémoire anti-répétition du Bac) */
const QUIET = new Set(["seen"]);
const DEBOUNCE = 15e3, MAX_WAIT = 120e3, RECHECK = 60e3;

export const accountReady = () => !!(SUPABASE_URL && SUPABASE_KEY);
export const hasStoredSession = () => { try { return !!localStorage.getItem(SESSION_KEY); } catch (e) { return false; } };

/* ---------- client Supabase, chargé à la demande ---------- */
let cp: Promise<SupabaseClient> | null = null;
function sb(): Promise<SupabaseClient> {
  if (!cp) {
    const p = import("@supabase/supabase-js").then(m => m.createClient(SUPABASE_URL, SUPABASE_KEY, {auth: {storageKey: SESSION_KEY, persistSession: true, autoRefreshToken: true, detectSessionInUrl: false}}));
    p.catch(() => { if (cp === p) cp = null; });      // hors ligne au premier essai : on réessaiera
    cp = p;
  }
  return cp;
}

/* ---------- état ---------- */
export type Status = "idle" | "sync" | "ok" | "wait" | "behind" | "offline" | "error";
interface Sync { uid: string; rev: number | null; dirty: boolean; at: number; prof: boolean; /** ce téléphone porte encore les données d'un autre compte */ other?: {uid: string; dirty: boolean} }
export interface Meta { rev: number; saved_at: string; device: string | null }
type Plan = {kind: "none"} | {kind: "push"} | {kind: "sync"};
export type AuthResult = {ok: true; fresh: boolean; tutorialSeen: boolean} | {ok: false; why: string; /** l'adresse attend le code reçu par e-mail */ confirm?: boolean};
let user: {id: string; email: string} | null = null;
let S: Sync | null = null, status: Status = "idle", plan: Plan | null = null;
/** rien n'est en cours (musique, fiche, défi, saisie) : l'app peut se recharger sans gêner (branché par app.js) */
let calm = () => true;
export const bindCalm = (f: () => boolean) => { calm = f; };
let applying = false, busy = false, tutSent = false, touched = false, wired = false, detachedDone = false, hiddenAt = 0;
let pushing: Promise<void> | null = null, again = false, tmr: ReturnType<typeof setTimeout> | null = null, firstDirty = 0;
const subs = new Set<() => void>();
export const onAccount = (fn: () => void) => { subs.add(fn); return () => { subs.delete(fn); }; };
const changed = () => subs.forEach(fn => { try { fn(); } catch (e) { /* un écran en erreur ne bloque pas le compte */ } });
const set = (s: Status) => { if (status !== s) { status = s; changed(); } };
export const accountUser = () => user;
/** jeton de la session (rafraîchi si besoin) pour la Communauté publique ; null sans compte (la bibliothèque n'est pas chargée) */
export async function accessToken(): Promise<string | null> {
  if (!user || !accountReady()) return null;
  try { const c = await sb(); const {data} = await c.auth.getSession(); return data.session ? data.session.access_token : null; } catch (e) { return null; }
}
export const accountState = () => ({status, at: S ? S.at : 0});
/** recharger l'app après une récupération (remplacé dans les tests) */
export let reloadApp = () => { location.reload(); };
export const _setReload = (f: () => void) => { reloadApp = f; };

const readSync = (): Sync | null => { try { const s = JSON.parse(localStorage.getItem(SYNC_KEY) || "null"); return s && typeof s.uid === "string" ? s : null; } catch (e) { return null; } };
const writeSync = (s: Sync | null) => { try { if (s) localStorage.setItem(SYNC_KEY, JSON.stringify(s)); else localStorage.removeItem(SYNC_KEY); } catch (e) { /* */ } };

const readJSON = <T>(k: string): T | null => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
const readBase = (): Base | null => { const b = readJSON<Base>(BASE_KEY); return b && user && b.uid === user.id && b.k && typeof b.k === "object" ? b : null; };
/** pas la place de la garder : on l'enlève (la prochaine réunion gardera tout, sans retrait) */
const writeBase = (d: Data) => { try { putRaw(BASE_KEY, JSON.stringify(baseOf(user!.id, d))); } catch (e) { try { localStorage.removeItem(BASE_KEY); } catch (x) { /* */ } } };
type Left = Record<string, {base: Base | null; data: Data}>;
const readLeft = (): Left => { const l = readJSON<Left>(LEFT_KEY); return l && typeof l === "object" ? l : {}; };

/* ---------- messages d'erreur lisibles ---------- */
type Err = {code?: string; status?: number; message?: string; name?: string} | null | undefined;
const isOffline = (e: Err) => { const m = String(e && e.message || "").toLowerCase(); return !e || e.name === "AuthRetryableFetchError" || e.name === "TypeError" || (!!e.status && e.status >= 500) || /fetch|network|load failed|timeout|offline/.test(m); };
export function why(e: Err): string {
  const c = String(e && e.code || ""), s = e && e.status || 0, m = String(e && e.message || "").toLowerCase();
  if (c === "invalid_credentials" || /invalid login/.test(m)) return T("E-mail ou mot de passe incorrect.");
  if (c === "user_already_exists" || c === "email_exists" || /already registered/.test(m)) return T("Un compte existe déjà avec cet e-mail : connecte-toi.");
  if (c === "weak_password" || /password should/.test(m)) return T("Mot de passe trop faible : au moins 8 caractères.");
  if (c === "email_address_invalid" || /email.*invalid|invalid.*email/.test(m)) return T("Cet e-mail ne semble pas valide.");
  if (c === "otp_expired" || /token has expired|invalid.*(token|otp)/.test(m)) return T("Ce code n'est pas le bon, ou il a expiré.");
  if (c === "email_address_not_authorized" || /sending.*email/.test(m)) return T("L'e-mail n'a pas pu partir. Réessaie plus tard.");
  if (c === "signup_disabled" || c === "email_provider_disabled") return T("Les inscriptions sont fermées pour l'instant.");
  if (c === "captcha_failed" || /captcha/.test(m)) return T("La vérification anti-robot n'a pas abouti. Réessaie.");
  if (/rate_limit/.test(c) || s === 429) return T("Trop d'essais : réessaie dans quelques minutes.");
  if (isOffline(e)) return T("Le compte ne répond pas pour l'instant. Tes données restent sur ce téléphone.");
  return T("Ça n'a pas marché. Réessaie.");
}

/* ---------- la copie : ce qui part, résumé, compression ---------- */
export function copyData(): Record<string, unknown> {
  const all = exportData().data, out: Record<string, unknown> = {};
  Object.keys(all).forEach(k => { if (!LOCAL_ONLY.has(k.slice(P.length))) out[k] = all[k]; });
  return out;
}
/** d'où vient la copie */
export const deviceCode = () => (platform() === "ios" ? "ios" : platform() === "android" ? "android" : "desktop") + (isStandalone() ? "-app" : "-web");

const b64 = (u: Uint8Array) => { let s = ""; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000)); return btoa(s); };
const unb64 = (s: string) => { const b = atob(s), u = new Uint8Array(new ArrayBuffer(b.length)); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
/** compressée si le navigateur sait le faire (une copie fait ~5 à 10 fois moins lourd), sinon texte brut */
export async function pack(json: string): Promise<{format: "json" | "gzip"; data: string}> {
  try {
    if (typeof CompressionStream === "function") {
      const z = await new Response(new Blob([json]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer();
      return {format: "gzip", data: b64(new Uint8Array(z))};
    }
  } catch (e) { /* pas de compression ici : texte brut */ }
  return {format: "json", data: json};
}
export async function unpack(format: string, data: string): Promise<string> {
  if (format !== "gzip") return data;
  return new Response(new Blob([unb64(data)]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
}

/* ---------- réglages du compte (profiles) ---------- */
interface Row { lang?: string | null; vinyl_style?: unknown; tutorial_seen?: boolean; is_first_login?: boolean }
const tutDone = () => ONB.tour != null;
const localProfile = (): Row => ({lang: getLang(), vinyl_style: loadVinyl(), tutorial_seen: tutDone(), is_first_login: !tutDone()});
const sameVinyl = (a: VinylStyle, b: VinylStyle) => a.finish === b.finish && a.primaryColor === b.primaryColor && a.secondaryColor === b.secondaryColor && a.opacity === b.opacity;

async function pushProfile(p: Row): Promise<boolean> {
  if (!user || !S) return false;
  try {
    const c = await sb();
    const {error} = await c.from("profiles").upsert({id: user.id, ...p, updated_at: new Date().toISOString()});
    if (error) throw error;
    if (p.tutorial_seen) tutSent = true;
    if (S && S.prof) { S.prof = false; writeSync(S); }
    return true;
  } catch (e) { if (S) { S.prof = true; writeSync(S); } return false; }
}
/** connexion : les réglages du compte s'appliquent ici (langue, pressage, visite déjà vue) ; rend « visite déjà vue » */
async function pullProfile(): Promise<boolean> {
  const c = await sb();
  const {data, error} = await c.from("profiles").select("lang,vinyl_style,tutorial_seen").eq("id", user!.id).maybeSingle();
  if (error) throw error;
  if (!data) { await pushProfile(localProfile()); return tutDone(); }
  const r = data as Row, fix: Row = {};
  applying = true;
  try {
    if (isLang(r.lang)) await setLang(r.lang, r.lang === getLang() ? {quiet: true} : {}); else fix.lang = getLang();
    if (r.vinyl_style && typeof r.vinyl_style === "object") { const v = cleanVinyl(r.vinyl_style); if (!sameVinyl(v, loadVinyl())) { saveVinyl(v); applyVinyl(v); } }
    else fix.vinyl_style = loadVinyl();
    if (r.tutorial_seen) { tutSent = true; if (!tutDone()) saveOnb({tour: "done"}); }
    else if (tutDone()) { fix.tutorial_seen = true; fix.is_first_login = false; }
  } finally { applying = false; }
  if (Object.keys(fix).length) await pushProfile(fix);
  return tutDone();
}

/* ---------- la copie (backups) ---------- */
async function fetchMeta(): Promise<Meta | null> {
  const c = await sb();
  const {data, error} = await c.from("backups").select("rev,saved_at,device").eq("id", user!.id).maybeSingle();
  if (error) throw error;
  return (data as Meta | null) || null;
}
async function planCopy(): Promise<Plan> {
  const meta = await fetchMeta(), s = S!;
  if (!meta) return Object.keys(copyData()).length ? {kind: "push"} : {kind: "none"};
  if (s.rev === meta.rev && !s.other) { if (!s.dirty && !readBase()) writeBase(copyData()); return s.dirty ? {kind: "push"} : {kind: "none"}; }
  return {kind: "sync"};
}
async function download(): Promise<{data: Record<string, unknown>; meta: Meta} | null> {
  const c = await sb();
  const {data, error} = await c.from("backups").select("rev,saved_at,device,format,data").eq("id", user!.id).maybeSingle();
  if (error) throw error;
  if (!data) return null;
  const row = data as Meta & {format: string; data: string};
  const obj = JSON.parse(await unpack(row.format, row.data));
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) throw new Error("copie illisible");
  return {data: obj as Record<string, unknown>, meta: {rev: row.rev, saved_at: row.saved_at, device: row.device}};
}
/** met ce téléphone à la version du compte (réglages de l'appareil et reprise de lecture gardés), puis recharge l'app */
function applyCopy(d: Data, meta: Meta, dirty: boolean) {
  const mine = (k: string) => k.startsWith(P) && !LOCAL_ONLY.has(k.slice(P.length));
  const before: [string, string][] = [];
  for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && mine(k)) before.push([k, localStorage.getItem(k) || ""]); }
  try {
    before.forEach(([k]) => { if (!(k in d)) localStorage.removeItem(k); });
    Object.keys(d).forEach(k => { if (mine(k)) putRaw(k, JSON.stringify(d[k])); });
  } catch (e) {
    /* plus de place sur le téléphone : on remet tout comme avant */
    Object.keys(d).forEach(k => { if (mine(k)) localStorage.removeItem(k); });
    before.forEach(([k, v]) => { try { localStorage.setItem(k, v); } catch (x) { /* */ } });
    throw e;
  }
  settled(meta.rev, dirty);
  try { sessionStorage.setItem(RESTORED, "1"); const v = document.querySelector("#views .view.on")?.id.slice(2); if (v) sessionStorage.setItem("ph17auth:vue", v); } catch (e) { /* */ }
  reloadApp();
}
const settled = (rev: number, dirty: boolean) => { S = {uid: S!.uid, rev, dirty, at: Date.now(), prof: S!.prof}; writeSync(S); };
/** écrit dans le compte, seulement s'il en est toujours à la version « base » ; null = un autre appareil est passé avant */
async function send(data: Data, base: number | null): Promise<number | null> {
  const c = await sb(), row = {saved_at: new Date().toISOString(), device: deviceCode(), ...await pack(JSON.stringify(data))};
  const {data: got, error} = base == null
    ? await c.from("backups").insert({id: user!.id, rev: 1, ...row}).select("rev").maybeSingle()
    : await c.from("backups").update({rev: base + 1, ...row}).eq("id", user!.id).eq("rev", base).select("rev").maybeSingle();
  if (error && error.code !== "23505") throw error;
  return got ? (got as {rev: number}).rev : null;
}
/** Le compte a changé ailleurs : ce que ce téléphone apporte y est ajouté, puis ce téléphone prend la version du compte. Jamais de question.
    auto = tout de suite ; calm = seulement si rien n'est en cours (sinon au prochain retour dans l'app) ; quiet = le compte est à jour, ce téléphone attend */
async function unite(mode: Mode): Promise<"reload" | "done"> {
  set("sync");
  for (let n = 0; n < 4; n++) {
    const got = await download();
    if (!got) { S!.rev = null; writeSync(S); await pushCopy(); return "done"; }
    const here = copyData(), other = S!.other, left = readLeft(), mine = left[user!.id];
    let all = other ? got.data : mergeData(readBase(), here, got.data);
    if (mine) all = mergeData(mine.base, mine.data, all);                               // ce qui n'avait pas pu partir la dernière fois
    let rev = got.meta.rev;
    if (differs(all, got.data)) { const r = await send(all, rev); if (r == null) continue; rev = r; }
    if (mine) { delete left[user!.id]; keepLeft(left); }
    /* données d'un autre compte ouvert ici avant : jamais mélangées ; ce qu'il n'avait pas envoyé est mis à l'abri pour lui */
    if (other && other.dirty) { const b = readJSON<Base>(BASE_KEY); keepLeft({...left, [other.uid]: {base: b && b.uid === other.uid ? b : null, data: here}}, true); }
    /* pendant l'envoi, on a pu ajouter un disque ici : il compte aussi */
    const now = copyData(), end = differs(now, here) ? mergeData(baseOf(user!.id, here), now, all) : all, more = differs(end, all);
    if (!differs(end, now)) { writeBase({...all, [P + "seen"]: now[P + "seen"]}); settled(rev, more); set("ok"); changed(); return "done"; }
    if (mode === "auto" || (mode === "calm" && calm())) { writeBase(all); applyCopy(end, {...got.meta, rev}, more); return "reload"; }
    if (!other) { S!.dirty = more; writeSync(S); }
    set("behind"); return "done";
  }
  set("wait"); return "done";
}
/** must = si la place manque, on s'arrête là : rien n'est remplacé */
function keepLeft(l: Left, must = false) { try { if (Object.keys(l).length) putRaw(LEFT_KEY, JSON.stringify(l)); else localStorage.removeItem(LEFT_KEY); } catch (e) { if (must) throw e; } }
/** envoie les changements au compte ; s'il a bougé entre-temps, les deux sont réunis */
async function pushCopy(quiet = false): Promise<void> {
  if (pushing) { again = true; return pushing; }
  const run = async () => {
    if (!user || !S) return;
    const data = copyData();
    if (!Object.keys(data).length) { S.dirty = false; writeSync(S); set("ok"); return; }
    set("sync");
    try {
      const rev = await send(data, S.rev);
      if (rev == null) {
        if (await fetchMeta()) { pushing = null; await unite(quiet ? "quiet" : "calm"); return; }
        S.rev = null; writeSync(S); again = true; return;   // la copie a disparu : on la recrée au prochain envoi
      }
      writeBase(data); settled(rev, differs(copyData(), data)); if (S.dirty) again = true;
      set("ok"); changed();
    } catch (e) { set(isOffline(e as Err) ? "offline" : "error"); }
  };
  pushing = run().finally(() => { pushing = null; if (again) { again = false; if (S && S.dirty) schedule(); } });
  return pushing;
}

/* ---------- suivi des changements (écritures « ph17: », langue) ---------- */
function schedule() {
  const now = Date.now(); if (!firstDirty) firstDirty = now;
  if (tmr) clearTimeout(tmr);
  tmr = setTimeout(flush, Math.max(0, Math.min(DEBOUNCE, firstDirty + MAX_WAIT - now)));
}
function flush() {
  if (tmr) { clearTimeout(tmr); tmr = null; }
  firstDirty = 0;
  if (user && S && S.dirty) void pushCopy();
}
function onKey(k: string) {
  if (applying) return;
  const data = !LOCAL_ONLY.has(k) && !QUIET.has(k);
  if (!user || !S) {                                       // déconnecté : on retient seulement « ce téléphone a changé »
    if (data && !detachedDone && accountReady()) { detachedDone = true; const s = readSync(); if (s && !s.dirty) { s.dirty = true; writeSync(s); } }
    return;
  }
  if (k === "vinyl-style") { void pushProfile({vinyl_style: loadVinyl()}); return; }
  if (k === "onboarding") { if (tutDone() && !tutSent) void pushProfile({tutorial_seen: true, is_first_login: false}); return; }
  if (!data) return;
  if (!S.dirty) { S.dirty = true; writeSync(S); }
  if (status === "ok" || status === "idle") set("wait");
  schedule();
}
function wire() {
  if (wired) return; wired = true;
  onWrite(onKey);
  onLang(l => { if (user && S && !applying) void pushProfile({lang: l}); });
  if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") { hiddenAt = Date.now(); flush(); }
    else if (user && hiddenAt && Date.now() - hiddenAt > RECHECK) { hiddenAt = 0; void refresh("calm"); }
  });
  if (typeof window !== "undefined") window.addEventListener("online", () => { if (user && status !== "offline") void refresh("calm"); else if (hasStoredSession()) void initAccount(); });
}

/* ---------- connexion ---------- */
async function begin(u: {id: string; email?: string | null}, fresh: boolean): Promise<boolean> {
  user = {id: u.id, email: u.email || ""};
  const old = readSync();
  /* un autre compte était ouvert ici : ses données ne sont pas à celui-ci */
  const had = !old || old.uid === u.id ? null : old.other || (old.rev != null ? {uid: old.uid, dirty: old.dirty} : null), other = had && had.uid !== u.id ? had : null;
  S = old && old.uid === u.id ? old : {uid: u.id, rev: null, dirty: false, at: 0, prof: false, ...(other ? {other} : {})};
  writeSync(S); detachedDone = true; tutSent = false; plan = null;
  set("sync"); changed();
  let seen = tutDone();
  try {
    if (fresh) await pushProfile(localProfile());
    else if (S.prof) await pushProfile(localProfile());
    else seen = await pullProfile();
    plan = await planCopy();
  } catch (e) { set(isOffline(e as Err) ? "offline" : "error"); }
  return seen;
}
/** meta : version des conditions acceptées et date (gardées dans le compte, preuve de l'acceptation) */
export async function signUp(email: string, password: string, meta?: Record<string, string>, captchaToken?: string | null): Promise<AuthResult> {
  try {
    wire();
    const c = await sb();
    const {data, error} = await c.auth.signUp({email: email.trim(), password, options: {...(meta ? {data: meta} : {}), ...(captchaToken ? {captchaToken} : {})}});
    if (error) return {ok: false, why: why(error)};
    /* confirmation allumée : Supabase ne dit pas « déjà inscrit », il rend un compte sans identité */
    if (!data.session && data.user && data.user.identities && !data.user.identities.length) return {ok: false, why: why({code: "user_already_exists"})};
    if (!data.session || !data.user) return {ok: false, confirm: true, why: ""};
    keepEmail(email);
    return {ok: true, fresh: true, tutorialSeen: await begin(data.user, true)};
  } catch (e) { return {ok: false, why: why(e as Err)}; }
}
/* ---------- vérification de l'adresse et mot de passe oublié : un code reçu par e-mail ----------
   Un code et pas un lien : sur iPhone, un lien ouvrirait Safari au lieu de l'app installée. */
let mailP: Promise<boolean> | null = null;
/** Supabase envoie-t-il des e-mails ? (réglage public « Confirm email ») : tant que non, rien n'est proposé qui en dépende */
export const mailOn = (): Promise<boolean> => mailP ||= fetch(SUPABASE_URL + "/auth/v1/settings", {headers: {apikey: SUPABASE_KEY}})
  .then(r => r.ok ? r.json() : Promise.reject(new Error("settings"))).then(j => j.mailer_autoconfirm === false).catch(() => { mailP = null; return false; });
/** newPass : mot de passe oublié (le code le remplace) ; sinon : première vérification de l'adresse */
export async function useCode(email: string, code: string, newPass?: string): Promise<AuthResult> {
  try {
    wire();
    const c = await sb();
    const {data, error} = await c.auth.verifyOtp({email: email.trim(), token: code.replace(/\D/g, ""), type: newPass ? "recovery" : "signup"});
    if (error) return {ok: false, why: why(error)};
    if (!data.session || !data.user) return {ok: false, why: why(null)};
    if (newPass) { const u = await c.auth.updateUser({password: newPass}); if (u.error && u.error.code !== "same_password") { await c.auth.signOut({scope: "local"}); return {ok: false, why: why(u.error)}; } }
    keepEmail(email);
    return {ok: true, fresh: !newPass, tutorialSeen: await begin(data.user, !newPass)};
  } catch (e) { return {ok: false, why: why(e as Err)}; }
}
/** envoie (ou renvoie) le code ; rend le message d'erreur, ou "" si c'est parti */
export async function sendCode(email: string, forgot: boolean, captchaToken?: string | null): Promise<string> {
  try {
    const c = await sb(), o = captchaToken ? {captchaToken} : {};
    const {error} = forgot ? await c.auth.resetPasswordForEmail(email.trim(), o) : await c.auth.resend({type: "signup", email: email.trim(), options: o});
    return error ? why(error) : "";
  } catch (e) { return why(e as Err); }
}
export async function signIn(email: string, password: string, captchaToken?: string | null): Promise<AuthResult> {
  try {
    wire();
    const c = await sb();
    const {data, error} = await c.auth.signInWithPassword({email: email.trim(), password, ...(captchaToken ? {options: {captchaToken}} : {})});
    if (error && error.code === "email_not_confirmed") return {ok: false, confirm: true, why: ""};
    if (error) return {ok: false, why: why(error)};
    if (!data.session || !data.user) return {ok: false, why: why(null)};
    keepEmail(email);
    return {ok: true, fresh: false, tutorialSeen: await begin(data.user, false)};
  } catch (e) { return {ok: false, why: why(e as Err)}; }
}
/** termine ce que la connexion a préparé : envoyer, ou réunir avec le compte (l'app se recharge si ce téléphone change) */
export type Mode = "auto" | "calm" | "quiet";
export async function settle(mode: Mode = "auto"): Promise<"reload" | "done"> {
  const p = plan; plan = null;
  if (!p || !user || !S) return "done";
  try {
    if (p.kind === "push") { await pushCopy(); return "done"; }
    if (p.kind === "none") { S.at = Date.now(); writeSync(S); set("ok"); changed(); return "done"; }
    return await unite(mode);
  } catch (e) { set(isOffline(e as Err) ? "offline" : "error"); return "done"; }
}
/** « Synchroniser » ou retour dans l'app : réglages du compte, puis la copie */
export async function refresh(mode: Mode = "calm") {
  if (!user || !S || busy) return;
  busy = true;
  try {
    if (S.prof) await pushProfile(localProfile()); else await pullProfile();
    plan = await planCopy();
    await settle(mode);
  } catch (e) { set(isOffline(e as Err) ? "offline" : "error"); }
  finally { busy = false; }
}
/** au démarrage : seulement si une session existe (sinon rien ne part vers Supabase) ; quiet = un lien reçu s'ouvre, on ne le recouvre pas */
export async function initAccount(o: {quiet?: boolean} = {}): Promise<void> {
  if (!accountReady()) return;
  wire();
  try { if (sessionStorage.getItem(RESTORED)) { sessionStorage.removeItem(RESTORED); setTimeout(() => toast(T("Collection mise à jour depuis ton compte")), 900); } } catch (e) { /* */ }
  if (!hasStoredSession() || (user && status !== "offline")) return;
  if (!touched) addEventListener("pointerdown", () => { touched = true; }, {once: true, capture: true});
  try {
    const c = await sb();
    const {data, error} = await c.auth.getSession();
    if (error || !data.session) {
      if (error && isOffline(error as Err)) { offlineUser(); set("offline"); }   // hors ligne : la session reste, on réessaiera
      return;
    }
    c.auth.onAuthStateChange(ev => { if (ev === "SIGNED_OUT" && user) reset(false); });
    await begin(data.session.user, false);
    await settle(o.quiet ? "quiet" : touched ? "calm" : "auto");
  } catch (e) { offlineUser(); set("offline"); }
}
/** hors ligne au démarrage : on montre quand même ton e-mail (lu dans la session gardée) */
function offlineUser() {
  if (user) return;
  try {
    const s = JSON.parse(localStorage.getItem(SESSION_KEY) || "null"), u = s && s.user;
    if (u && typeof u.id === "string") { user = {id: u.id, email: u.email || ""}; const old = readSync(); S = old && old.uid === u.id ? old : {uid: u.id, rev: null, dirty: false, at: 0, prof: false}; changed(); }
  } catch (e) { /* */ }
}
function reset(forget: boolean) {
  if (tmr) { clearTimeout(tmr); tmr = null; }
  user = null; S = null; plan = null; firstDirty = 0; detachedDone = false; tutSent = false; status = "idle";
  if (forget) { writeSync(null); try { localStorage.removeItem(BASE_KEY); } catch (e) { /* */ } }
  changed();
}
/** se déconnecter : tes données restent sur ce téléphone */
export async function signOut(): Promise<void> {
  if (S && S.dirty) { try { await pushCopy(true); } catch (e) { /* */ } }
  try { const c = await sb(); await c.auth.signOut({scope: "local"}); } catch (e) { /* hors ligne : on oublie quand même la session ici */ }
  try { localStorage.removeItem(SESSION_KEY); } catch (e) { /* */ }
  reset(false);
}
/** supprimer le compte : e-mail, réglages et copie effacés du serveur ; ce téléphone garde tout */
export async function deleteAccount(): Promise<{ok: true} | {ok: false; why: string}> {
  try {
    const c = await sb();
    /* photo de profil publique (Communauté) : le fichier n'est pas effacé par la base, on l'enlève d'abord */
    if (user) { try { await c.storage.from("avatars").remove([user.id + ".jpg"]); } catch (e) { /* pas de photo */ } }
    const {error} = await c.rpc("delete_my_account");
    if (error) return {ok: false, why: why(error)};
    try { await c.auth.signOut({scope: "local"}); } catch (e) { /* le compte n'existe plus */ }
    try { localStorage.removeItem(SESSION_KEY); localStorage.removeItem(EMAIL_KEY); } catch (e) { /* */ }
    reset(true);
    return {ok: true};
  } catch (e) { return {ok: false, why: why(e as Err)}; }
}
/** pour les tests : remettre à zéro */
export function _resetAccount() { reset(true); cp = null; pushing = null; again = false; busy = false; applying = false; calm = () => true; touched = false; hiddenAt = 0; }
