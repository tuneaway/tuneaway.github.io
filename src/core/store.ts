/* =====================================================================
   MÉMOIRE DE L'APPAREIL (localStorage). Rien ne part sur un serveur, aucun pistage.
   · seen    : tout ce qui t'a été proposé (anti-boucle)
   · side    : disques mis de côté (consultables hors ligne)
   · crates  : tes bacs, partageables par lien
   · own / want : vinyles possédés (« Je l'ai en vinyle ») et wishlist physique
   · log     : journal d'écoute (passeport de la semaine)
   · resume  : où reprendre la lecture
   ⚠ Les clés « ph17:… » ne changent JAMAIS : tes données doivent survivre à toutes les versions.
   ===================================================================== */
import {REFUSED} from "./memory";
import {cleanCrates, cleanDates, cleanDiscs, cleanExplore, cleanFollows, cleanHearts, cleanLog, cleanOwned, cleanPast, cleanProfile, cleanResume, cleanReviews, cleanSet, cleanSpins, cleanWanted, fill, isObj, refill} from "./clean";
import {letters, ukey} from "./util";
import {t as T} from "../i18n/i18n";
import type {Album} from "./types";

export const KEY_PREFIX = "ph17:";
const P = KEY_PREFIX;
export const ld = <T>(k: string, d: T): T => { try { const v = JSON.parse(localStorage.getItem(P + k) || "null"); return v == null ? d : v; } catch (e) { return d; } };
/* le compte en ligne (lot 4) suit les écritures pour garder sa copie à jour ; il ne bloque jamais une écriture */
let writeHook: ((k: string) => void) | null = null;
export const onWrite = (f: ((k: string) => void) | null) => { writeHook = f; };
const wrote = (k: string) => { if (writeHook) { try { writeHook(k); } catch (e) { /* */ } } };
/* ---------- mémoire du téléphone pleine (environ 5 millions de caractères, soit quelques centaines de disques écoutés) ----------
   L'app garde des copies de ce qu'elle a cherché (pistes, discographies, textes…), toutes de la forme {at: date, …}, jamais effacées.
   Sans ménage, une mémoire pleine empêchait d'enregistrer un cœur ou un avis, sans rien dire. */
/** jette le quart le plus ancien des copies ; jamais tes données (ph17:) ni ton compte (ph17auth:). false = plus rien à jeter */
export function freeCopies(): boolean {
  const old: [string, number][] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i); if (!k || /^ph17(auth)?:/.test(k)) continue;
    const m = /^\{"at":(\d+)/.exec(localStorage.getItem(k) || ""); if (m) old.push([k, +m[1]]);
  }
  old.sort((a, b) => a[1] - b[1]).slice(0, Math.ceil(old.length / 4)).forEach(([k]) => localStorage.removeItem(k));
  return old.length > 0;
}
/** écrire une donnée importante : si la mémoire est pleine, on fait de la place et on recommence */
export function putRaw(key: string, v: string): void {
  for (;;) { try { localStorage.setItem(key, v); return; } catch (e) { if (!freeCopies()) throw e; } }
}
/** remplacer plusieurs données d'un coup : toutes, ou aucune (sauvegarde importée, copie du compte). `gone` : celles qui s'en vont.
    On vide d'abord, le nouveau contenu tient souvent dans la place de l'ancien ; si elle manque quand même, tout redevient comme avant. */
export function replaceRaw(next: Record<string, unknown>, gone: readonly string[] = []): void {
  const keys = Object.keys(next), was = [...new Set([...gone, ...keys])].map(k => [k, localStorage.getItem(k)] as const);
  try { was.forEach(([k]) => localStorage.removeItem(k)); keys.forEach(k => putRaw(k, JSON.stringify(next[k]))); }
  catch (e) { keys.forEach(k => localStorage.removeItem(k)); was.forEach(([k, v]) => { if (v != null) putRaw(k, v); }); throw e; }
}
/* ---------- retrouver un disque dans une liste, même de 3 000 vinyles (import) : l'index se refait à la première question qui suit un changement ---------- */
let turn = 0;
function finder<X>(L: readonly X[], key: (x: X) => string) {
  let at = -1, n = -1; const m = new Map<string, X>();
  return (k: string): X | undefined => { if (at !== turn || n !== L.length) { at = turn; n = L.length; m.clear(); for (const x of L) { const i = key(x); if (!m.has(i)) m.set(i, x); } } return m.get(k); };
}
/* ce que tu ajoutes toi-même ne se perd jamais sans le dire : mémoire pleine, ou refusée par le navigateur */
const MINE = new Set(["heart", "side", "own", "want", "crates", "reviews", "profile", "tastes", "follow", "spins"]);
let lostHook: (() => void) | null = null, told = 0;
export const onLost = (f: () => void) => { lostHook = f; };
const lost = (k: string) => { if (!MINE.has(k) || !lostHook || Date.now() - told < 60e3) return; told = Date.now(); lostHook(); };
export const sv = (k: string, v: unknown): boolean => { turn++; const s = JSON.stringify(v); try { putRaw(P + k, s); } catch (e) { lost(k); return false; } if (REFUSED) lost(k); if (KEPT.has(k)) RAW.set(k, s); wrote(k); return true; };
const raw = <T>(key: string, d: T): T => { try { const v = JSON.parse(localStorage.getItem(key) || "null"); return v == null ? d : v; } catch (e) { return d; } };

/* ---------- abonnements (les écrans se redessinent quand la collection change) ---------- */
type What = "side" | "crates" | "vinyl" | /** la couleur d'une édition, ou le choix de son style : la collection n'a pas bougé */ "press" | "log" | "heart" | "review" | "follow" | "me";
/** `outside` : écrit par une autre fenêtre de Tuneaway ; à redessiner, mais c'est elle qui prévient les services en ligne */
type Sub = (what: What, outside: boolean) => void;
const subs = new Set<Sub>();
export const onChange = (fn: Sub) => { subs.add(fn); return () => subs.delete(fn); };
const emit = (what: What, outside = false) => subs.forEach(fn => { try { fn(what, outside); } catch (e) { /* un écran en erreur ne bloque pas les autres */ } });

/* ---------- la même appli ouverte deux fois (deux onglets, ou le site et sa version d'essai) ----------
   Chaque fenêtre garde ses listes en mémoire et réécrit la liste entière : la seconde effaçait ce que la première venait d'ajouter.
   Dès qu'une autre fenêtre écrit, et à chaque retour sur celle-ci, on relit ce qui a changé. */
const KEPT = new Map<string, {what: What | null; take: () => void}>(), RAW = new Map<string, string | null>();
/** une mémoire tenue à jour : `take` la lit (tout de suite, puis à chaque changement venu d'ailleurs) ; `what` : ce qu'il faut redessiner */
export function keep(k: string, what: What | null, take: () => void) { KEPT.set(k, {what, take}); RAW.set(k, localStorage.getItem(P + k)); take(); }
/** reprend ce qu'une autre fenêtre a écrit depuis la dernière fois (`k` : une seule clé) */
export function catchUp(k?: string) {
  const redo = new Set<What>();
  for (const [key, h] of KEPT) { if (k != null && key !== k) continue; const now = localStorage.getItem(P + key); if (now === RAW.get(key)) continue; RAW.set(key, now); h.take(); turn++; if (h.what) redo.add(h.what); }
  redo.forEach(w => emit(w, true));
}
if (typeof window !== "undefined") {
  window.addEventListener("storage", e => { if (e.key === null) catchUp(); else if (e.key.startsWith(P)) catchUp(e.key.slice(P.length)); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) catchUp(); });   // une fenêtre endormie n'a rien entendu
  window.addEventListener("pageshow", e => { if (e.persisted) catchUp(); });
}

/* clé stable d'un album, quelle que soit la source (Apple, Deezer, curation) */
const strip = (t: unknown) => String(t || "").replace(/\s*[([][^)\]]*(remaster|edition|édition|deluxe|version|anniversary|expanded|mono|stereo|bonus)[^)\]]*[)\]]/gi, "").replace(/\s+-\s+(single|ep)$/i, "");
export const akey = (al: Pick<Album, "a" | "t">) => ukey(al.a) + "|" + ukey(strip(al.t));

/** version allégée d'un album pour le stockage */
export type Slim = Pick<Album, "id" | "t" | "a" | "cover" | "year" | "y0" | "url" | "src" | "genre" | "sc" | "c1" | "c2" | "p"> & {cc?: string | null};
export function slim(al: Album): Slim;
export function slim(al: Album | null | undefined): Slim | null | undefined;
export function slim(al: Album | null | undefined): Slim | null | undefined {
  return al && ({id: al.id, t: al.t, a: al.a, cover: al.cover || null, year: al.year || null, y0: al.y0 || null, url: al.url || null, src: al.src || null, genre: al.genre || null, sc: al.sc || null, c1: al.c1, c2: al.c2, p: al.p, ...(al.cc ? {cc: al.cc} : {})});
}

/* ---------- réglages ---------- */
export interface Settings { /** passeport : le tampon le plus récent déjà vu */ passSeen?: number; /** morceaux : extrait Apple Music ou vidéo YouTube entière (absent : pas encore choisi) */ listen?: "apple" | "youtube"; crackle: boolean; adv: number; dec: number | null; showSeen: boolean; name: string; [k: string]: unknown }
export const SET = {} as Settings; keep("set", "me", () => refill(SET, cleanSet(ld<unknown>("set", null))));
export const saveSet = () => sv("set", SET);
/** la version d'essai (/next/) est à la même adresse que le site principal, donc partage sa mémoire : son apparence (logo, couleur) est rangée à part,
    pour que chaque version s'ouvre en orange tant qu'on n'y a rien choisi (demande de Tao, 26/12) */
export const lookKey = (k: "logo" | "accent", path = typeof location === "undefined" ? "" : location.pathname) => /\/next\//.test(path) ? k + "Next" : k;

/* ---------- anti-boucle : ce qui a déjà été proposé ---------- */
const SEEN: Record<string, number> = {}; keep("seen", null, () => refill(SEEN, cleanDates(ld<unknown>("seen", null))));
export const isSeen = (al: Pick<Album, "a" | "t">) => !!SEEN[akey(al)];
export function markSeen(al: Pick<Album, "a" | "t">) { const k = akey(al); if (!k || k === "|" || SEEN[k]) return; SEEN[k] = Date.now(); sv("seen", SEEN); }
export const seenCount = () => Object.keys(SEEN).length;
export function clearSeen() { Object.keys(SEEN).forEach(k => delete SEEN[k]); sv("seen", SEEN); }

/* ---------- mis de côté ---------- */
type Kept = Slim & {at?: number};
const SIDE: Kept[] = []; keep("side", "side", () => fill(SIDE, cleanDiscs<Kept>(ld<unknown>("side", null))));
/* reprise des favoris des toutes premières versions (vb6 / vb7) */
const legacy = () => [...cleanDiscs(raw<unknown>("vb6:fav", null)), ...cleanDiscs(raw<unknown>("vb7:wish", null))] as Album[];
if (!localStorage.getItem(P + "side")) { const seen = new Set<string>(); fill(SIDE, legacy().filter(al => !seen.has(akey(al)) && seen.add(akey(al))).map(al => slim(al)).slice(0, 300)); sv("side", SIDE); }
export const side = () => SIDE;
const inSide = finder(SIDE, akey);
export const isSide = (al?: Album | null) => !!al && !!inSide(akey(al));
export function toggleSide(al: Album) {
  const k = akey(al), i = SIDE.findIndex(x => akey(x) === k);
  if (i >= 0) SIDE.splice(i, 1); else { SIDE.unshift({...slim(al), at: Date.now()}); warmCover(al.cover); }
  SIDE.splice(400); sv("side", SIDE); emit("side"); return i < 0;
}
/** pochette mise en cache par le service worker pour la consultation hors ligne */
export function warmCover(u?: string | null) { if (u && /^https:/.test(u)) { try { fetch(u, {mode: "no-cors"}).catch(() => {}); } catch (e) { /* hors ligne */ } } }

/* ---------- coups de cœur (un morceau précis d'un album, depuis la platine) ---------- */
/** morceau aimé : son numéro dans l'album (pour le relancer) et son titre */
export interface HeartTrack { i: number; t: string }
export type Heart = Slim & {tr: HeartTrack | null; at: number};
const HEARTS: Heart[] = []; keep("heart", "heart", () => fill(HEARTS, cleanHearts(ld<unknown>("heart", null))));
const hkey = (al: Pick<Album, "a" | "t">, tr?: HeartTrack | null) => akey(al) + "#" + (tr ? ukey(tr.t) : "");
export const hearts = () => HEARTS;
const inHearts = finder(HEARTS, x => hkey(x, x.tr));
export const isHeart = (al?: Album | null, tr?: HeartTrack | null) => !!al && !!inHearts(hkey(al, tr));
/** ajoute / retire un coup de cœur ; renvoie true s'il vient d'être ajouté */
export function toggleHeart(al: Album, tr: HeartTrack | null) {
  const k = hkey(al, tr), i = HEARTS.findIndex(x => hkey(x, x.tr) === k);
  if (i >= 0) HEARTS.splice(i, 1); else { HEARTS.unshift({...slim(al), tr: tr ? {i: tr.i, t: tr.t} : null, at: Date.now()}); warmCover(al.cover); }
  HEARTS.splice(1000); sv("heart", HEARTS); emit("heart"); return i < 0;
}


/* ---------- avis (Communauté) : notes sur 10 + courte chronique, partagés par lien (aucun serveur) ---------- */
/** auteur d'un avis reçu : pseudo, grade et variété calculés sur SON téléphone (non vérifiables) */
export interface ReviewBy { name: string; grade: string; gi: number; v: number }
/** un avis sur un album (tr = null) ou sur un morceau ; by = null → c'est le mien */
export interface Review { id: string; a: string; t: string; tr: string | null; y: number | null; cover: string | null; al: Slim | null; note: number; text: string; at: number; by: ReviewBy | null; pub?: boolean }
export const REVIEW_MAX = 600;
const REVIEWS: Review[] = [], RECEIVED: Review[] = [];
keep("reviews", "review", () => fill(REVIEWS, cleanReviews(ld<unknown>("reviews", null)))); keep("revin", "review", () => fill(RECEIVED, cleanReviews(ld<unknown>("revin", null))));
/** clé d'un avis : disque (artiste + titre) + morceau ; sert aussi d'identifiant dans la Communauté publique */
export const rkey = (x: Pick<Review, "a" | "t" | "tr">) => akey(x) + "#" + ukey(x.tr || "");
/** la clé d'avant le 31/12/2026, vide pour un nom fait seulement de signes : des avis publiés la portent encore (public.ts) */
export const rkeyBefore = (x: Pick<Review, "a" | "t" | "tr">) => letters(x.a) + "|" + letters(strip(x.t)) + "#" + letters(x.tr);
/** note ramenée entre 0 et 10, au demi-point */
export const clampNote = (n: unknown) => { const v = Math.round(Number(n) * 2) / 2; return isFinite(v) ? Math.max(0, Math.min(10, v)) : 0; };
export const myReviews = () => REVIEWS;
export const receivedReviews = () => RECEIVED;
/** mon avis sur ce disque / ce morceau (s'il existe) */
export const myReviewOf = (al: Pick<Album, "a" | "t">, tr: string | null = null) => { const k = rkey({a: al.a, t: al.t, tr}); return REVIEWS.find(x => rkey(x) === k) || null; };
/** tous les avis (miens + reçus) sur un album, morceaux compris */
export const reviewsFor = (al: Pick<Album, "a" | "t">) => { const k = akey(al); return REVIEWS.concat(RECEIVED).filter(x => akey(x) === k).sort((x, y) => y.at - x.at); };
/** publie (ou met à jour) mon avis ; un seul avis par disque / par morceau */
export function saveReview(al: Album, tr: string | null, note: number, text: string): Review {
  const old = myReviewOf(al, tr);
  const r: Review = {id: old ? old.id : "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), a: al.a, t: al.t, tr: tr || null, y: Number(al.y0 || al.year) || null,
    cover: al.cover || null, al: slim(al), note: clampNote(note), text: String(text || "").trim().slice(0, REVIEW_MAX), at: Date.now(), by: null};
  if (old && old.pub) r.pub = true;
  if (old) REVIEWS.splice(REVIEWS.indexOf(old), 1);
  REVIEWS.unshift(r); sv("reviews", REVIEWS); emit("review"); return r;
}
/** publié (ou non) dans la Communauté publique */
export function setReviewPub(id: string, on: boolean) { const r = REVIEWS.find(x => x.id === id); if (r && !!r.pub !== on) { if (on) r.pub = true; else delete r.pub; sv("reviews", REVIEWS); emit("review"); } }
export function deleteReview(id: string) { const i = REVIEWS.findIndex(x => x.id === id); if (i >= 0) { REVIEWS.splice(i, 1); sv("reviews", REVIEWS); emit("review"); } }
/** ajoute un avis reçu par lien à mon fil (false s'il y était déjà) */
export function addReceived(r: Review): boolean {
  if (RECEIVED.some(x => x.id === r.id) || REVIEWS.some(x => x.id === r.id)) return false;
  RECEIVED.unshift(r); sv("revin", RECEIVED.slice(0, 500)); emit("review"); return true;
}
export function removeReceived(id: string) { const i = RECEIVED.findIndex(x => x.id === id); if (i >= 0) { RECEIVED.splice(i, 1); sv("revin", RECEIVED); emit("review"); } }
/** lien de partage d'un avis : tout est dans l'adresse (pas de photo, pour garder un lien court) */
export function reviewLink(r: Review, by: ReviewBy) {
  const d = {i: r.id, n: r.note, x: r.text, a: r.a, t: r.t, r: r.tr, y: r.y, b: {n: by.name, g: by.grade, k: by.gi, v: by.v}};
  return location.origin + location.pathname.replace(/[^/]*$/, "") + "#avis=" + b64u(JSON.stringify(d));
}
/** lit un lien d'avis (null si absent ou abîmé) ; tout est borné et nettoyé */
export function readReviewLink(hash: string | null | undefined): Review | null {
  const m = /#avis=([A-Za-z0-9_-]+)/.exec(hash || ""); if (!m) return null;
  try {
    const d = JSON.parse(ub64u(m[1])); if (!d || typeof d.a !== "string" || typeof d.t !== "string" || !d.a || !d.t) return null;
    const s = (v: unknown, n: number) => String(v == null ? "" : v).slice(0, n), b = d.b || {};
    return {id: s(d.i, 40) || "x" + Date.now().toString(36), a: s(d.a, 80), t: s(d.t, 120), tr: d.r ? s(d.r, 120) : null, y: +d.y || null, cover: null, al: null,
      note: clampNote(d.n), text: s(d.x, REVIEW_MAX), at: Date.now(), by: {name: s(b.n, 30) || T("Anonyme"), grade: s(b.g, 30) || "Débutant", gi: Math.max(0, Math.min(6, Math.round(+b.k || 0))), v: Math.max(0, Math.min(100, Math.round(+b.v || 0)))}};
  } catch (e) { return null; }
}

/* ---------- bacs ---------- */
export interface Crate { id: string; name: string; by: string; items: Slim[] }
const CR: Crate[] = [];
/* une playlist ouverte à l'écran reste le même objet : on y range son nouveau contenu */
keep("crates", "crates", () => { const had = new Map(CR.map(c => [c.id, c])); fill(CR, cleanCrates(ld<unknown>("crates", null)).map(c => { const h = had.get(c.id); return h ? Object.assign(h, c) : c; })); });
if (localStorage.getItem(P + "crates") === null) { fill(CR, cleanCrates(raw<unknown>("vb7:crates", null)).map(c => ({...c, items: c.items.map(x => slim(x as Album))}))); sv("crates", CR); }
export const crates = () => CR;
export function saveCrates() { sv("crates", CR); emit("crates"); }
export function newCrate(name: string, items: Album[] = [], by = "") { const c: Crate = {id: "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name: String(name).slice(0, 40), by: String(by || "").slice(0, 30), items: items.map(x => slim(x))}; CR.unshift(c); saveCrates(); return c; }
export function toggleInCrate(c: Crate, al: Album) { const k = akey(al), i = c.items.findIndex(x => akey(x) === k); if (i >= 0) c.items.splice(i, 1); else c.items.unshift(slim(al)); saveCrates(); return i < 0; }

/* lien de partage d'un bac : tout est dans l'adresse, aucun serveur */
export const b64u = (s: string) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
export const ub64u = (s: string) => decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))));
export interface SharedCrate { name: string; by: string; items: {a: string; t: string; y0: number | null; year: number | null}[] }
export function crateLink(c: Pick<Crate, "name" | "by" | "items">) {
  const data = {n: c.name, b: SET.name || c.by || "", i: c.items.slice(0, 40).map(x => [x.a, x.t, x.year || x.y0 || 0])};
  return location.origin + location.pathname.replace(/[^/]*$/, "") + "#bac=" + b64u(JSON.stringify(data));
}
export function readCrateLink(hash: string | null | undefined): SharedCrate | null {
  const m = /#bac=([A-Za-z0-9_-]+)/.exec(hash || ""); if (!m) return null;
  try { const d = JSON.parse(ub64u(m[1])); if (!d || !Array.isArray(d.i)) return null;
    return {name: String(d.n || T("Playlist partagée")).slice(0, 40), by: String(d.b || "").slice(0, 30), items: (d.i as unknown[]).slice(0, 40).filter((x): x is unknown[] => Array.isArray(x) && !!x[0] && !!x[1]).map(x => ({a: String(x[0]).slice(0, 80), t: String(x[1]).slice(0, 80), y0: +(x[2] as number) || null, year: +(x[2] as number) || null}))};
  } catch (e) { return null; }
}

/* ---------- vinyles : possédés + wishlist physique ---------- */
/** édition précise d'un vinyle (pressage Discogs) */
export interface VinylEdition { id: number; y: number | null; c: string; label: string; catno: string; fmt: string; tags?: string[];
  /** la couleur du disque, telle que Discogs l'écrit (« Orange Translucent ») ; "" = Discogs n'en dit rien ; absent = pas encore demandé */
  col?: string; /** sur la platine, la personne préfère son propre style de disque pour celui-ci */ plain?: boolean }
export type Owned = Slim & {ed?: VinylEdition | null; at?: number};
/** dernier prix Discogs observé pour l'édition recherchée (low = plus bas prix, n = exemplaires en vente) */
export interface WantSeen { low: number | null; n: number; at: number; under?: boolean }
/** alerte déclenchée : sous le prix visé, ou remis en vente ; seen = déjà vue par l'utilisateur */
export interface WantHit { kind: "price" | "restock"; low: number | null; at: number; seen: boolean }
export type Wanted = Slim & {target: number | null; ed?: VinylEdition | null; at?: number;
  /** prévenir si l'édition est remise en vente */
  restock?: boolean; last?: WantSeen | null; hit?: WantHit | null};
/** édition enregistrée (les anciennes versions pouvaient stocker autre chose : on ne garde que les éditions valides) */
export const editionOf = (it?: {ed?: unknown} | null): VinylEdition | null => { const e = it && it.ed as VinylEdition | null; return e && typeof e === "object" && typeof e.id === "number" ? e : null; };
const OW: Owned[] = [], WA: Wanted[] = [];
keep("own", "vinyl", () => fill(OW, cleanOwned(ld<unknown>("own", null)))); keep("want", "vinyl", () => fill(WA, cleanWanted(ld<unknown>("want", null))));
if (localStorage.getItem(P + "own") === null) { fill(OW, cleanDiscs(raw<unknown>("vb8:own", null)).map(x => slim(x as Album))); sv("own", OW); }
if (localStorage.getItem(P + "want") === null) { fill(WA, cleanWanted(raw<unknown>("vb8:pw", null)).map(x => ({...slim(x as Album), target: x.target}))); sv("want", WA); }
export const owned = () => OW;
export const wanted = () => WA;
const inOwned = finder(OW, akey), inWanted = finder(WA, akey);
export const ownedEntry = (al?: Pick<Album, "a" | "t"> | null) => al ? inOwned(akey(al)) || null : null;
export const wantedEntry = (al?: Pick<Album, "a" | "t"> | null) => al ? inWanted(akey(al)) || null : null;
export const isOwned = (al?: Album | null) => !!ownedEntry(al);
export const isWanted = (al?: Album | null) => !!wantedEntry(al);
export function toggleOwned(al: Album, edition?: VinylEdition | null) {
  const k = akey(al), i = OW.findIndex(x => akey(x) === k);
  if (i >= 0) OW.splice(i, 1); else { OW.unshift({...slim(al), ed: edition || null, at: Date.now()}); const j = WA.findIndex(x => akey(x) === k); if (j >= 0) WA.splice(j, 1); }
  sv("own", OW); sv("want", WA); emit("vinyl"); return i < 0;
}
export function toggleWanted(al: Album) {
  const k = akey(al), i = WA.findIndex(x => akey(x) === k);
  if (i >= 0) WA.splice(i, 1); else WA.unshift({...slim(al), target: null, at: Date.now()});
  sv("want", WA); emit("vinyl"); return i < 0;
}
/** « Je l'ai — cette édition » : ajoute le disque (et le sort de la wishlist) ou change son édition */
export function setOwnedEdition(al: Album, ed: VinylEdition) {
  const it = ownedEntry(al);
  if (it) it.ed = ed;
  else { OW.unshift({...slim(al), ed, at: Date.now()}); const j = WA.findIndex(x => akey(x) === akey(al)); if (j >= 0) WA.splice(j, 1); }
  sv("own", OW); sv("want", WA); emit("vinyl");
}
/** « Wishlist — cette édition » : ajoute le disque à la wishlist ou change l'édition recherchée */
export function setWantedEdition(al: Album, ed: VinylEdition) {
  const it = wantedEntry(al);
  if (it) it.ed = ed; else WA.unshift({...slim(al), target: null, ed, at: Date.now()});
  sv("want", WA); emit("vinyl");
}
/** import (Discogs) : ajoute ce qui manque, ne supprime jamais rien ; complète l'édition si elle n'était pas précisée.
 *  Un disque possédé sort de la wishlist (comme « Je l'ai ») ; un disque déjà possédé n'entre pas dans la wishlist. */
export function mergeVinyl(own: Owned[], want: Wanted[]): {own: number; want: number} {
  let o = 0, w = 0;
  const have = new Map(OW.map(x => [akey(x), x])), wish = new Map(WA.map(x => [akey(x), x]));
  own.forEach(it => {
    const k = akey(it), cur = have.get(k);
    if (cur) { const e = editionOf(cur); if (!e && it.ed) cur.ed = it.ed; else if (e && it.ed && e.id === it.ed.id && e.col === undefined) e.col = it.ed.col; }
    else { OW.push(it); have.set(k, it); o++; }
    wish.delete(k);
  });
  want.forEach(it => {
    const k = akey(it), cur = wish.get(k); if (have.has(k)) return;
    if (cur) { if (!editionOf(cur) && it.ed) cur.ed = it.ed; }
    else { wish.set(k, it); w++; }
  });
  const newest = (a: {at?: number}, b: {at?: number}) => (b.at || 0) - (a.at || 0); OW.sort(newest); fill(WA, [...wish.values()].sort(newest));
  sv("own", OW); sv("want", WA); emit("vinyl");
  return {own: o, want: w};
}
/** complète une édition qu'on possède ou qu'on cherche : sa couleur, ou le choix de garder son propre style sur la platine */
export function patchEdition(id: number, patch: Pick<VinylEdition, "col" | "plain">) {
  let hit = false; for (const [L, k] of [[OW, "own"], [WA, "want"]] as [Slim[], string][]) { let n = 0; L.forEach(it => { const e = editionOf(it as Owned); if (e && e.id === id) { Object.assign(e, patch); n++; } }); if (n) { sv(k, L); hit = true; } }
  if (hit) emit("press");   // pas « vinyl » : la couleur arrive pendant qu'on regarde, aucune page ne doit se redessiner sous le doigt, et rien n'est à renvoyer à Discogs
}
/** pochette retrouvée pour un disque qui n'en avait pas d'affichable (scan, Discogs) : gardée, sans rien changer d'autre */
export function setCover(al: Pick<Album, "a" | "t">, cover: string) { const o = ownedEntry(al), w = wantedEntry(al); if (o) { o.cover = cover; sv("own", OW); } if (w) { w.cover = cover; sv("want", WA); } }
/** met à jour les infos d'alerte d'un disque de la wishlist (prévenir si remis en vente, dernier prix vu, alerte) */
export function patchWanted(al: Pick<Album, "a" | "t">, patch: Partial<Pick<Wanted, "restock" | "last" | "hit">>, quiet = false) {
  const it = wantedEntry(al); if (!it) return;
  Object.assign(it, patch); sv("want", WA); if (!quiet) emit("vinyl");
}
export function setTarget(al: Album, v: number) {
  const it = wantedEntry(al); if (!it) return;
  it.target = v > 0 ? v : null;
  if (it.last) delete it.last.under;              // nouveau prix visé : on réévalue à la prochaine vérification
  if (it.hit && it.hit.kind === "price") it.hit = null;
  sv("want", WA); emit("vinyl");
}

/* ---------- fiches vinyle ouvertes dans le Shop (les 12 dernières) ---------- */
let VIEWED: Slim[] = []; keep("shopseen", null, () => { VIEWED = cleanDiscs(ld<unknown>("shopseen", null)); });
export const viewed = () => VIEWED;
export function markViewed(al: Album) { const k = akey(al); if (!k || k === "|" || (VIEWED[0] && akey(VIEWED[0]) === k)) return; VIEWED = [slim(al), ...VIEWED.filter(x => akey(x) !== k)].slice(0, 12); sv("shopseen", VIEWED); }

/* ---------- journal d'écoute (passeport hebdomadaire) ---------- */
export interface LogEntry { k: string; t: number; a: string; al: string; cover: string | null; y: number | null; c: string | null; sc: string | null; g: string | null; /** identifiant et source du disque, pour le relancer sans le rechercher (absents des vieilles entrées) */ id?: string; src?: string | null }
/* ---------- le vrai vinyle posé chez soi (Mes vinyles) : les plus récents d'abord ---------- */
export interface Spin { k: string; at: number }
const SPINS: Spin[] = [], dayAt = (t: number) => new Date(t).toDateString();
keep("spins", "vinyl", () => fill(SPINS, cleanSpins(ld<unknown>("spins", null))));
export const spins = (): readonly Spin[] => SPINS;
export const spunToday = (al: Pick<Album, "a" | "t">, now = Date.now()) => { const k = akey(al); return SPINS.some(s => s.k === k && dayAt(s.at) === dayAt(now)); };
/** note qu'on vient de le poser ; un second appui le même jour l'annule. Rend vrai s'il est noté. */
export function toggleSpin(al: Pick<Album, "a" | "t">, now = Date.now()) {
  const k = akey(al), i = SPINS.findIndex(s => s.k === k && dayAt(s.at) === dayAt(now)); if (i >= 0) SPINS.splice(i, 1); else { SPINS.unshift({k, at: now}); if (SPINS.length > 3000) SPINS.length = 3000; }
  sv("spins", SPINS); emit("vinyl"); return i < 0;
}
/* ---------- artistes suivis (Sorties) : choisi sur leur page ; off = on ne veut plus de ses sorties, même si on l'aime ---------- */
export interface Follow { n: string; /** son numéro chez Apple */ am: number | null; at: number; off?: boolean }
let FOLLOW: Follow[] = []; keep("follow", "follow", () => { FOLLOW = cleanFollows(ld<unknown>("follow", null)); });
export const follows = (): readonly Follow[] => FOLLOW;
export const followOf = (n: string) => FOLLOW.find(f => ukey(f.n) === ukey(n));
export function setFollow(n: string, am: number | null, on: boolean, now = Date.now()) {
  FOLLOW = [{n: n.slice(0, 80), am: am || null, at: now, ...(on ? {} : {off: true})}, ...FOLLOW.filter(f => ukey(f.n) !== ukey(n))].slice(0, 500); sv("follow", FOLLOW); emit("follow");
}
export interface PlayInfo { y?: number | null; c?: string | null; sc?: string | null; g?: string | null }
let LOG: LogEntry[] = []; keep("log", "log", () => { LOG = cleanLog(ld<unknown>("log", null)); });
/** le journal garde les 1 500 dernières écoutes ; des plus anciennes, on garde l'essentiel (sinon l'XP baisserait en écoutant) :
    a = disques (empreinte courte), c = pays, d = décennies, g = genres et scènes */
export const LOG_MAX = 1500;
export interface Past { a: string[]; c: string[]; d: number[]; g: string[] }
let PAST: Past = {a: [], c: [], d: [], g: []}; keep("past", "log", () => { PAST = cleanPast(ld<unknown>("past", null)); });
export const past = () => PAST;
export function albumHash(k: string) { let h = 5381, g = 52711; for (let i = 0; i < k.length; i++) { const c = k.charCodeAt(i); h = (h * 33 ^ c) >>> 0; g = (g * 31 + c) >>> 0; } return h.toString(36) + (g % 1296).toString(36); }
export function foldPast(p: Past, gone: readonly LogEntry[]): Past {
  const a = new Set(p.a), c = new Set(p.c), d = new Set(p.d), g = new Set(p.g);
  gone.forEach(e => { a.add(albumHash(e.k)); if (e.c) c.add(e.c); if (e.y) d.add(Math.floor(e.y / 10) * 10); const x = e.sc || e.g; if (x) g.add(x); });
  return {a: [...a], c: [...c], d: [...d], g: [...g]};
}
export function logPlay(al: Album, info: PlayInfo) {
  const k = akey(al), now = Date.now();
  if (LOG.length && LOG[0].k === k && now - LOG[0].t < 3 * 3600e3) return;   // même disque, même session : une seule entrée
  LOG.unshift({k, t: now, a: al.a, al: al.t, cover: al.cover || null, y: info.y || null, c: info.c || null, sc: info.sc || null, g: info.g || null, ...(al.id ? {id: String(al.id), src: al.src || null} : {})});
  if (LOG.length > LOG_MAX) { PAST = foldPast(PAST, LOG.slice(LOG_MAX)); LOG = LOG.slice(0, LOG_MAX); sv("past", PAST); }
  sv("log", LOG); emit("log");
}
export const log = () => LOG;
/** les derniers disques différents */
export function recent(n: number, L: readonly LogEntry[] = log()) { const seen = new Set<string>(), out: LogEntry[] = []; for (const e of L) { if (seen.has(e.k)) continue; seen.add(e.k); out.push(e); if (out.length === n) break; } return out; }
/** l'XP a changé ailleurs que dans le journal (défi) : redessine les écrans concernés */
export const notifyLog = () => emit("log");
export function weekBounds(d = new Date()): [Date, Date] {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()), dow = (x.getDay() + 6) % 7;
  const at = (n: number) => new Date(x.getFullYear(), x.getMonth(), x.getDate() + n);   // par dates : une semaine de changement d'heure n'a pas 7 × 24 h
  return [at(-dow), at(7 - dow)];
}
export function weekStats(d = new Date()) {
  const [a, b] = weekBounds(d), inW = LOG.filter(e => e.t >= +a && e.t < +b), before = LOG.filter(e => e.t < +a);
  const uniq = <T>(f: (e: LogEntry) => T | null | undefined) => [...new Set(inW.map(f).filter((x): x is T => !!x))];
  const known = new Set(before.flatMap(e => [e.sc, e.g].filter(Boolean)));
  const genres = uniq(e => e.sc || e.g), fresh = genres.filter(g => !known.has(g));
  return {from: a, to: new Date(+b - 1), n: inW.length, countries: uniq(e => e.c), decades: uniq(e => e.y ? Math.floor(e.y / 10) * 10 : null).sort(), genres, fresh, items: inW};
}

/* ---------- exploration de l'Atlas (pour le passeport et l'XP) ---------- */
/** genres mondiaux et scènes ouverts (avec la date), pays visités, vols en mode Avion */
export interface Explore { g: Record<string, number>; sc: Record<string, number>; c: Record<string, number>; fl: number; stops: number }
const EXP = {} as Explore; keep("explore", "log", () => refill(EXP, cleanExplore(ld<unknown>("explore", null))));
export const explore = () => EXP;
/** une fiche de genre (g) ou de scène (sc) ouverte dans l'Atlas, avec son pays */
export function markExplore(o: {g?: string; sc?: string; c?: string | null}) {
  const now = Date.now(); let changed = false;
  if (o.g && !EXP.g[o.g]) { EXP.g[o.g] = now; changed = true; }
  if (o.sc && !EXP.sc[o.sc]) { EXP.sc[o.sc] = now; changed = true; }
  if (o.c && !EXP.c[o.c]) { EXP.c[o.c] = now; changed = true; }
  if (changed) { sv("explore", EXP); emit("log"); }
}
/** un vol en mode Avion (n escales) */
export function markFlight(n: number) { EXP.fl++; EXP.stops += n; sv("explore", EXP); emit("log"); }

/** nombre d'avis écrits (onglet Communauté, à venir : clé ph17:reviews) */
export const reviewCount = () => REVIEWS.length;

/* ---------- profil (sur cet appareil) ---------- */
/** photo = petite image (256 px) gardée sur le téléphone ; le pseudo est aussi la signature des bacs partagés (SET.name) */
export interface Profile { bio: string; status: string; photo: string | null }
const PROFILE = {} as Profile; keep("profile", "me", () => refill(PROFILE, cleanProfile(ld<unknown>("profile", null))));
export const profile = () => PROFILE;
export function saveProfile(p: Partial<Profile> & {name?: string}) {
  if (p.name !== undefined) { SET.name = String(p.name).trim().slice(0, 30); saveSet(); }
  if (p.bio !== undefined) PROFILE.bio = String(p.bio).slice(0, 160);
  if (p.status !== undefined) PROFILE.status = String(p.status).slice(0, 60);
  if (p.photo !== undefined) PROFILE.photo = p.photo;
  return sv("profile", PROFILE);
}

/* ---------- premier lancement : écran d'accueil, installation, visite guidée (clé ph17:onboarding) ---------- */
export interface Onboarding { seen: boolean; at: number; install: "later" | "tuto" | null; tour: "done" | "skipped" | "left" | null }
export const ONB = {} as Onboarding; keep("onboarding", null, () => { const o = ld<unknown>("onboarding", null); refill(ONB, {seen: false, at: 0, install: null, tour: null, ...(isObj(o) ? o : {})}); });
export function saveOnb(p: Partial<Onboarding>) { Object.assign(ONB, p); return sv("onboarding", ONB); }
/** ce téléphone a-t-il déjà des disques à toi ? (sur iPhone, l'app installée démarre avec sa propre mémoire : on prévient) */
export const hasUserData = () => HEARTS.length + SIDE.length + OW.length + WA.length + CR.length + REVIEWS.length + LOG.length > 0;

/* ---------- sauvegarde : exporter / importer toutes tes données (clés « ph17: » seulement) ---------- */
export const BACKUP_KIND = "phono-sauvegarde";
export function exportData() {
  const data: Record<string, unknown> = {};
  for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!k || !k.startsWith(P)) continue; try { data[k] = JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { data[k] = localStorage.getItem(k); } }
  return {kind: BACKUP_KIND, v: 1, at: new Date().toISOString(), data};
}
const LISTS = ["heart", "side", "own", "want", "crates", "reviews", "revin", "log", "spins", "follow"];
/** vérifie une sauvegarde (rien n'est écrit) : nombre de clés valides, ou une erreur lisible */
export function checkBackup(x: unknown): {ok: true; keys: string[]} | {ok: false; why: string} {
  const b = x as {kind?: string; data?: Record<string, unknown>};
  if (!b || typeof b !== "object" || b.kind !== BACKUP_KIND || !b.data || typeof b.data !== "object") return {ok: false, why: T("Ce fichier n'est pas une sauvegarde Tuneaway.")};
  const keys = Object.keys(b.data).filter(k => k.startsWith(P));
  if (!keys.length) return {ok: false, why: T("La sauvegarde est vide.")};
  /* une liste qui n'en est plus une : le fichier est abîmé, on ne remplace rien */
  if (LISTS.some(k => b.data![P + k] != null && !Array.isArray(b.data![P + k]))) return {ok: false, why: T("Ce fichier est abîmé : rien n'a été remplacé.")};
  return {ok: true, keys};
}
/** remplace tes données par celles de la sauvegarde (clés ph17: seulement), ou ne touche à rien ; l'app se recharge ensuite */
export function importData(x: unknown): number {
  const c = checkBackup(x); if (!c.ok) throw new Error(c.why);
  const data = (x as {data: Record<string, unknown>}).data;
  try { replaceRaw(Object.fromEntries(c.keys.map(k => [k, data[k]]))); } catch (e) { throw new Error(T("Pas assez de place sur cet appareil : rien n'a été remplacé."), {cause: e}); }
  catchUp(); wrote("*");   // jusqu'au rechargement, rien ne doit réécrire les anciennes listes
  return c.keys.length;
}

/* ---------- reprise de lecture ---------- */
/** t = position (s) ; d = durée de la piste (s), absente dans les reprises écrites par la v18 */
export interface Resume { al: Slim & {dzId?: unknown; appleId?: unknown}; i: number; n?: string; t: number; d?: number; side: number; ctx: unknown; queue: Slim[]; at?: number }
export const RESUME_DAYS = 45;
export const loadResume = (): Resume | null => { const r = cleanResume(ld<unknown>("resume", null)); return r && Date.now() - (r.at || 0) < RESUME_DAYS * 864e5 ? r : null; };
export const saveResume = (r: Resume) => sv("resume", {...r, at: Date.now()});
export const clearResume = () => { try { localStorage.removeItem(P + "resume"); } catch (e) { /* */ } };
