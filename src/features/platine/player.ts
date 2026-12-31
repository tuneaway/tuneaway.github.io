/* =====================================================================
   LECTEUR : un seul moteur, un disque entier, face A puis face B. Pas d'aléatoire.
   · Le moteur (engine.ts) joue le son SANS traitement du flux.
   · Le craquement est un son SUPERPOSÉ (Web Audio, à part), jamais mélangé au flux.
   · Sortir un disque (Bac, fiche, genre…) = la musique part À L'APPUI ; le bras la rejoint. Sur la Platine, touche lecture = le bras se pose (0,75 s), puis la musique, déjà chargée.
   · Fin de face → le disque se retourne tout seul (bras écarté, disque retourné, bras reposé, musique). Reprise exacte après fermeture. Écran verrouillé (MediaSession, ±15 s).
   ===================================================================== */
import {albumTracks, refreshTrack, forgetTracks} from "../../services/data";
import {tkey} from "../../core/util";
import {SET, saveSet, saveResume, loadResume, clearResume, logPlay, markSeen, slim} from "../../core/store";
import type {Album, Side, Track} from "../../core/types";
import {sidesOf} from "./sides";
import {createPreviewEngine, type Engine} from "./engine";
import {discKey, findVideos, playlistOf} from "../../data/youtube";
import {dial, retryNow} from "../../services/net";
import {t as T} from "../../i18n/i18n";

export {sidesOf};
/* Lancement en trois temps (durées alignées sur tokens.css : --arm-swing, --cue-drop) :
   1) le plateau tourne et le bras pivote au-dessus du sillon ; 2) le diamant descend ; 3) la musique part. */
export const ARM_SWING_MS = 420;
export const CUE_DROP_MS = 330;
export const ARM_DROP_MS = ARM_SWING_MS + CUE_DROP_MS;
/* Changement de face : le bras s'écarte (ARM_OUT_MS), le disque se retourne (--disc-flip), puis le même lancement que ci-dessus. */
export const ARM_OUT_MS = 450;
export const DISC_FLIP_MS = 1000;
/** sauvegarde régulière de la position pendant la lecture */
export const SAVE_EVERY_MS = 2000;

/* ---------- état ---------- */
export type PlayerState = "empty" | "loading" | "ready" | "starting" | "playing" | "paused" | "flip" | "end";
export interface PlayerModel {
  al: Album | null; tracks: Track[]; sides: Side[]; side: number; i: number; state: PlayerState;
  queue: Album[]; ctx: unknown; msg: string; started: boolean; pendingSeek: number | null;
}
export const P: PlayerModel = {al: null, tracks: [], sides: [], side: 0, i: -1, state: "empty", queue: [], ctx: null, msg: "", started: false, pendingSeek: null};

type Ev = "full" | "state" | "load" | "track" | "time" | "flip" | "advance" | "error" | "queue";
const subs: Partial<Record<Ev, Set<(x: any) => void>>> = {};
export const on = (ev: Ev, fn: (x: any) => void) => { (subs[ev] = subs[ev] || new Set()).add(fn); return () => subs[ev]!.delete(fn); };
const emit = (ev: Ev, x?: unknown) => (subs[ev] || []).forEach(fn => { try { fn(x); } catch (e) { console.error(e); } });
function setState(s: PlayerState, msg?: string) { P.state = s; if (msg != null) P.msg = msg; emit("state", s); media(); crackle(); }

/* ---------- moteur ---------- */
let engine: Engine = createPreviewEngine();
export const engineInfo = () => ({kind: engine.kind, full: engine.full});
/** la piste en cours passe par la vidéo : elle doit rester visible */
export const onVideo = () => !!engine.patient;
export function setEngine(e: Engine) { engine.pause(); engine = e; engine.bind(events); }

export const sideOfTrack = (i: number) => P.sides.findIndex(s => s.idx.includes(i));
export const canPlay = (t: Track | null | undefined) => engine.can ? engine.can(t) : !!(t && t.src);
const playable = (i: number) => canPlay(P.tracks[i]);
const fit = (tr: Track | null | undefined, at: number) => tr && engine.fit ? engine.fit(tr, at) : at;
export const current = (): Track | null => P.tracks[P.i] || null;
const firstPlayable = (s: number) => { const side = P.sides[s]; if (!side) return -1; const i = side.idx.find(playable); return i == null ? -1 : i; };

/* ---------- déverrouillage audio (iOS : le son doit naître d'un geste) + craquement superposé ---------- */
let actx: AudioContext | null = null, crG: GainNode | null = null, crP: StereoPannerNode | null = null, skate = 2;
export function unlock() {
  engine.unlock(); retryNow();
  if (!actx) {
    try {
      const AC = window.AudioContext || (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
      actx = new AC();
      const len = actx.sampleRate * 4, buf = actx.createBuffer(1, len, actx.sampleRate), d = buf.getChannelData(0);
      let lp = 0; for (let i = 0; i < len; i++) { lp = lp * .55 + (Math.random() * 2 - 1) * .45; d[i] = lp * .012 + (Math.random() < .00022 ? (Math.random() * 2 - 1) * .22 : 0); }
      const s = actx.createBufferSource(); s.buffer = buf; s.loop = true; crG = actx.createGain(); crG.gain.value = 0; s.connect(crG); if (actx.createStereoPanner) { crP = actx.createStereoPanner(); crG.connect(crP).connect(actx.destination); } else crG.connect(actx.destination); s.start();
    } catch (e) { actx = null; }
  } else if (actx.state !== "running") actx.resume().catch(() => {});
}
/* iPhone : le son se débloque quand le doigt se RELÈVE (« touchend », « click »), pas quand il se pose. Chaque appui réveille les lecteurs qui ne le sont pas encore. */
if (typeof document !== "undefined") {
  document.addEventListener("pointerdown", unlock, {once: true, capture: true});
  for (const type of ["touchend", "click", "keydown"]) document.addEventListener(type, () => { engine.unlock(); if (refused) { const go = refused; refused = null; go(); woke = Date.now(); } }, {capture: true, passive: true});
}
/** le téléphone a refusé de lancer le son : le prochain appui, où qu'il soit, le lance */
let refused: (() => void) | null = null, woke = 0;
/** anti-skate (0 à 3, bien réglé sur 2) : mal réglé, le craquement superposé monte d'un côté. La musique, elle, ne bouge pas. */
export const CRACKLE = {level: [.2, .12, .07, .2], side: [.8, .45, 0, -.8]};
export function setSkate(n: number) { skate = n; crackle(); }
function crackle() {
  if (!actx || !crG) return;
  crG.gain.setTargetAtTime(P.state === "playing" && SET.crackle && !engine.patient ? CRACKLE.level[skate] : 0, actx.currentTime, .4); crP?.pan.setTargetAtTime(CRACKLE.side[skate], actx.currentTime, .2);
}
export function setCrackle(v: boolean) { SET.crackle = !!v; crackle(); }

/* ---------- radio et minuteur (radio.ts) ---------- */
/** radio : un morceau par disque, puis le suivant (jamais de face à retourner) */
/** le morceau qui présente le mieux l'artiste : un des huit premiers, au hasard */
function showcase(tr: Track[]) {
  const top = tr.map((_t, i) => i).filter(playable).slice(0, 8);
  return top[Math.floor(Math.random() * top.length)];
}
const kindOf = () => (P.ctx as {kind?: string} | null)?.kind;
export const isRadio = () => kindOf() === "radio";
/** une suite de disques, un morceau chacun, avec une fin (Mélangeur, Remonter le temps) */
export const isTrail = () => kindOf() === "trail";
/** ajoute des disques à la suite ; replace = repart d'une file vide */
export function enqueue(list: Album[], replace = false) { if (replace) P.queue = []; P.queue.push(...list); emit("queue"); save(); }
let sleepT = 0, duds = 0;
export const sleepAt = () => sleepT;
export const setSleep = (at: number) => { sleepT = at; };

/* ---------- charger un disque ---------- */
export interface LoadOpts { queue?: Album[]; ctx?: unknown; autoplay?: boolean; /** la musique part tout de suite, sans attendre le bras (disque qu'on vient de sortir) */ now?: boolean; /** écouté hors de la Platine : l'extrait, même si « En entier » est choisi (une vidéo ne joue jamais cachée) */ aside?: boolean; at?: {i: number; t?: number; n?: string} }
let loadTok = 0, aside = false;
export const wantsFull = () => SET.listen === "youtube" && !aside;
/** « lecture » touchée pendant que le disque charge : la musique partira dès qu'il est prêt (avant, l'appui était perdu) */
let wanted = false;
/* ---------- réseau coupé ----------
   Rien n'est perdu : le disque reste posé, la position est gardée. Au retour du réseau, la musique repart si c'est lui qui l'a arrêtée ;
   sinon (ou si l'iPhone refuse), la touche lecture recharge tout. */
const offline = () => typeof navigator !== "undefined" && navigator.onLine === false;
const CUT = () => offline() ? T("Plus de réseau. Touche lecture quand il revient.") : T("Apple Music ne répond pas pour l'instant. Touche lecture dans un moment.");
/** la musique a été arrêtée par le réseau à cet instant (0 : non) ; au-delà de RESUME_MS, elle ne repart plus toute seule */
let cutAt = 0, missed: LoadOpts["at"], reloads = 0, backT: ReturnType<typeof setTimeout> | undefined;
export const RESUME_MS = 5 * 60000, BACK_MS = 800, RELOAD_MS = 3000;
/** recharge le disque posé, dont les pistes n'ont pas pu arriver ; play = la musique part dès qu'il est prêt */
function reload(play: boolean) { const al = P.al; if (!al) return; void load(al, {at: missed, aside}); if (play) { wanted = true; setState("loading", ""); } }
function backOnline() {
  if (!P.al || offline()) return;
  const play = cutAt > 0 && Date.now() - cutAt < RESUME_MS; cutAt = 0;
  if (!P.tracks.length) { if (P.state !== "loading") reload(play); return; }
  if (P.state === "paused" && play) { startTrack(P.i, P.pendingSeek); return; }
  /* en pause depuis avant la coupure : le son préparé est peut-être mort, on le rechargera à la reprise */
  if (P.state === "paused" && engine.isLoaded(current()) && !needsReload) { P.pendingSeek = engine.t || null; needsReload = true; return; }
  /* le disque tourne : le son avance-t-il vraiment ? */
  if (P.state === "playing") { const t = engine.t, i = P.i; backT = setTimeout(() => { if (P.state === "playing" && P.i === i && Math.abs(engine.t - t) < .05) startTrack(i, t); }, 1500); }
}
if (typeof window !== "undefined") window.addEventListener("online", () => { clearTimeout(backT); reloads = 0; backT = setTimeout(backOnline, BACK_MS); });
export const playWanted = () => wanted;
/** le disque de devant dans le Bac : ses pistes, puis le son de la première, arrivent d'avance */
export function warmDisc(al: Album) {
  const c = (typeof navigator !== "undefined" && (navigator as Navigator & {connection?: {saveData?: boolean}}).connection) || null;
  if (offline() || wantsFull()) return Promise.resolve(); dial();
  return albumTracks(al, -5).then((tr: Track[]) => { const t = tr[sidesOf(tr)[0]?.idx.find(i => tr[i].src) ?? -1]; if (t && !c?.saveData && P.al !== al) engine.warm?.(t); }).catch(() => {});
}
export async function load(al: Album, opts: LoadOpts = {}) {
  const start: LoadOpts["at"] = opts.at || (al.hit ? {i: -1, n: al.hit} : undefined);   // un disque choisi pour UN morceau commence par lui
  const tok = ++loadTok; wanted = false; refused = null; aside = !!opts.aside; cutAt = 0; missed = start; clearTimeout(backT); engine.pause(); clearTimeout(startT); turning = chained = waiting = false; flipEnd = outEnd = 0;
  P.al = al; P.tracks = []; P.sides = []; P.side = 0; P.i = -1; P.started = false; P.pendingSeek = null;
  if (opts.queue) P.queue = opts.queue.slice(); if (opts.ctx !== undefined) P.ctx = opts.ctx;
  setState("loading", ""); emit("load", al); if (!offline()) dial();
  let tr: Track[] = [], down = false;
  try { tr = await albumTracks(al); } catch (e) { down = true; }
  if (tok !== loadTok) return false;
  P.tracks = tr; P.sides = sidesOf(tr);
  /* radio : un disque muet ne bloque pas la suite (4 d'affilée au plus : au-delà, c'est le réseau) */
  if ((isRadio() || isTrail()) && !(down && offline()) && !tr.some(t => t.src) && duds++ < 4 && advance()) return false;
  duds = 0;
  if (down) {
    /* une panne, pas un disque introuvable : on le dit, et on réessaie (3 fois au plus si le téléphone se croit en ligne) */
    const play = !!opts.autoplay || wanted; if (play) cutAt = Date.now();
    setState("ready", CUT()); emit("load", al); if (play) emit("error", CUT());
    if (!offline() && reloads < 3) { reloads++; backT = setTimeout(() => { if (P.al === al && !P.tracks.length && P.state === "ready") backOnline(); }, RELOAD_MS); }
    return false;
  }
  reloads = 0;
  if (!tr.length) { setState("ready", T("Liste des pistes introuvable pour ce disque.")); emit("load", al); return false; }
  if (wantsFull()) { setState("loading", ""); await lookFull(al, tr); if (tok !== loadTok) return false; } else void peekFull(al);
  if (!tr.some(canPlay)) { setState("ready", T("Pas d'extrait pour ce disque.")); emit("load", al); return false; }
  /* disque enregistré du temps de Deezer : l'ordre des pistes peut avoir changé, le morceau est retrouvé par son titre */
  const n = start?.n, exact = n && P.tracks[start.i]?.t !== n ? P.tracks.findIndex(t => t.t === n) : -1, same = exact >= 0 ? exact : n && P.tracks[start.i]?.t !== n ? P.tracks.findIndex(t => tkey(t.t) === tkey(n)) : -1;
  const at = start && same >= 0 ? {...start, i: same} : start;
  if (at && P.tracks[at.i]) { P.i = at.i; P.side = Math.max(0, sideOfTrack(at.i)); P.pendingSeek = fit(P.tracks[at.i], at.t || 0); P.started = !opts.autoplay; }
  else if (isRadio()) { P.i = showcase(tr); P.side = Math.max(0, sideOfTrack(P.i)); }
  else { P.side = 0; P.i = firstPlayable(0); }
  face = P.side;
  if (P.i >= 0) { engine.cue?.(P.tracks[P.i], P.pendingSeek || 0); if (!opts.autoplay && !P.pendingSeek) engine.warm?.(P.tracks[P.i]); }
  setState(at ? "paused" : "ready", ""); emit("load", al); emit("track", current());
  /* un disque en remplace un autre : les mêmes gestes qu'au premier lancement (le bras vient se poser, PUIS le son).
     Platine pas sous les yeux ou téléphone verrouillé : tout de suite (l'iPhone endort les minuteries d'une page cachée) */
  if (opts.autoplay && (!watched() || (opts.now && !engine.patient))) drop(true); else if (opts.autoplay || wanted) { drop(); chained = !!opts.autoplay; }
  return true;
}

/* lancer le disque : 1) le plateau tourne, 2) le bras se pose, 3) la musique part.
   Le son est déverrouillé tout de suite (geste de l'utilisateur), la lecture suit l'animation du bras. */
let startT: ReturnType<typeof setTimeout> | undefined;
/** lancement enchaîné (pas demandé à l'instant par un appui) : si l'écran s'éteint pendant les gestes du bras, le son part aussitôt */
let chained = false;
export function drop(auto?: boolean) {
  chained = waiting = false;
  if (!P.al || !P.tracks.length) return;
  unlock();
  if (P.i < 0 || !playable(P.i)) P.i = firstPlayable(P.side);
  if (P.i < 0) { const s = P.sides.findIndex((_x, k) => firstPlayable(k) >= 0); if (s < 0) return; P.side = s; P.i = firstPlayable(s); }
  if (auto || !watched()) { startTrack(P.i, P.pendingSeek); return; }                     // platine pas sous les yeux : pas de gestes à attendre
  if (face !== P.side || flipEnd > Date.now()) { turning = true; setState("flip", TURN()); turnDisc(left()); return; }   // arrêté pendant que le disque se retournait : il finit d'abord
  setState("starting", ""); landAt = Date.now() + ARM_DROP_MS; land();
}
/** le bras descend : la musique part quand il touche le disque, au morceau choisi à cet instant-là */
let landAt = 0;
function land() {
  clearTimeout(startT); const al = P.al, tr = P.tracks[P.i]; engine.cue?.(tr, fit(tr, P.pendingSeek || 0));
  if (engine.patient && watched()) engine.early?.();   // la vidéo part à l'instant de l'appui, son coupé, pendant que le bras se pose
  startT = setTimeout(() => { if (P.al === al && P.state === "starting") startTrack(P.i, P.pendingSeek); }, Math.max(0, landAt - Date.now()));
}
function startTrack(i: number, at: number | null) {
  const tr = P.tracks[i]; if (!tr) return;
  clearTimeout(startT); turning = chained = waiting = false; at = fit(tr, at || 0);
  P.i = i; face = P.side = Math.max(0, sideOfTrack(i)); flipEnd = 0; P.pendingSeek = at || null; confirmSeek = null; needsReload = false; cutAt = 0;
  engine.load(tr, at || 0);
  if (engine.patient) { if (watched()) awaitVideo(); else { setState("paused", ""); } emit("track", tr); save(); return; }
  watch(); const p = engine.play(); if (p && p.catch) p.catch((err: {name?: string}) => { if (err && err.name === "NotAllowedError" && current() === tr) { setState("paused", T("Touche lecture pour lancer le son.")); refused = () => { if (P.state === "paused" && current() === tr) toggle(); }; } });
  begun(); setState("playing", ""); emit("track", tr); save();
}
/** le disque compte dans le journal dès son vrai départ */
function begun() { if (!P.started && P.al) { P.started = true; logPlay(P.al, {y: P.al.y0 || P.al.year, c: P.al.cc2 || null, sc: P.al.sc || null, g: P.al.genre || null}); markSeen(P.al); } }

/* ---------- vidéo YouTube ----------
   Elle part quand elle veut (pub, réseau, appui demandé par l'iPhone) : le disque tourne, mais « lecture » n'est annoncée qu'à son vrai départ. */
export const VIDEO_HINT_MS = 5000;
let waiting = false, stuck = false, hintT: ReturnType<typeof setTimeout> | undefined;
function awaitVideo() {
  waiting = true; stuck = false; clearTimeout(hintT); const tr = current();
  setState("starting", ""); void engine.play();
  hintT = setTimeout(() => { if (waiting && current() === tr && P.state === "starting") { stuck = true; setState("starting", T("Pub YouTube en cours ? Sinon, touche lecture.")); } }, VIDEO_HINT_MS);
}
/** rien n'est parti : la touche lecture relance au lieu de mettre en pause */
export const videoStuck = () => waiting && stuck && P.state === "starting";
/** la vidéo joue vraiment : lancée par nos boutons, ou par un appui dans la vidéo */
function videoOn() {
  if (!engine.patient) return; if (!watched()) { hideVideo(); engine.pause(); return; }   // partie trop tard, alors qu'on a quitté la Platine
  if (P.state === "playing") return; waiting = false; clearTimeout(hintT); clearTimeout(startT); turning = chained = false; begun(); setState("playing", ""); save(); }
/** la vidéo va être cachée (autre onglet, fiche, téléphone verrouillé) : pause, jamais de lecture cachée ; vrai = elle jouait */
export function hideVideo(): boolean {
  if (!engine.patient || (P.state !== "playing" && P.state !== "starting" && P.state !== "flip")) return false;
  clearTimeout(startT); waiting = turning = chained = false; engine.pause(); setState("paused", ""); save(); return true;
}
/* ---------- ce disque est-il en entier sur YouTube ? ---------- */
/** list = il est dans la liste officielle ; yes = ses vidéos sont trouvées ; no = pas disponible ; find = on cherche ; down = YouTube ne répond pas */
export type FullState = "list" | "yes" | "no" | "find" | "down" | undefined;
const fulls = new Map<string, FullState>();
export const fullState = (al: Album | null = P.al): FullState => al ? fulls.get(discKey(al)) : undefined;
const setFull = (al: Album, s: FullState) => { fulls.set(discKey(al), s); if (P.al === al) emit("full", al); };
/** sans rien demander à YouTube : le disque est-il dans notre liste ? */
async function peekFull(al: Album) { if (fullState(al) === "yes" || fullState(al) === "no") return; try { const l = await playlistOf(al); if (fullState(al) !== "yes") setFull(al, l ? "list" : "no"); } catch (e) { /* hors ligne : on ne sait pas */ } }
/** pose les vidéos sur les pistes ; faux = aucune */
async function lookFull(al: Album, tr: Track[]): Promise<boolean> {
  if (tr.some(t => t.yt)) return true;
  if (fullState(al) !== "yes") setFull(al, "find");
  try {
    const v = await findVideos(al, tr.map(t => t.t), l => engine.videosIn ? engine.videosIn(l) : Promise.resolve([]));
    tr.forEach((t, i) => { t.yt = v[i] || null; }); const has = v.some(Boolean); setFull(al, has ? "yes" : "no"); return has;
  } catch (e) { setFull(al, "down"); return false; }
}
/** « En entier » touché : la musique part tout de suite, en vidéo si le disque est sur YouTube, sinon en extrait, et on le dit */
export async function playFull() {
  unlock(); aside = false; if (SET.listen !== "youtube") { SET.listen = "youtube"; saveSet(); }
  const al = P.al; if (!al) return; if (P.state === "loading" || !P.tracks.length) { if (!wanted) toggle(); return; }
  if (fullState(al) === "find") return;
  const tr = P.tracks, tok = loadTok, had = tr.some(t => t.yt), live = () => P.state === "playing" || P.state === "starting" || P.state === "flip", heard = live() && had && engine.patient;
  if (heard) return;
  const ok = had || await lookFull(al, tr); if (tok !== loadTok || SET.listen !== "youtube") return;
  if (!ok) { emit("error", fullState(al) === "down" ? T("YouTube ne répond pas.") : T("Pas disponible sur YouTube")); if (!live()) { if (P.state === "end") P.pendingSeek = null; toggle(); } return; }
  if (P.i < 0 || !tr[P.i].yt) { const i = tr.findIndex(t => t.yt); P.i = i; P.side = Math.max(0, sideOfTrack(i)); }
  if (P.state === "flip") { emit("load", al); return; }
  const was = live(); clearTimeout(startT); engine.pause(); waiting = chained = false; confirmSeek = null; needsReload = false; P.pendingSeek = null; engine.cue?.(tr[P.i], 0);
  emit("load", al); if (was) startTrack(P.i, 0); else drop();
}
/** extrait Apple Music ou morceau entier YouTube : tout de suite, sur le même morceau */
export function setListen(v: "apple" | "youtube") {
  if (SET.listen === v) return; SET.listen = v; saveSet();
  if (v === "youtube" && P.al && P.tracks.length && !P.tracks.some(t => t.yt)) { const al = P.al, tok = loadTok; void lookFull(al, P.tracks).then(ok => { if (ok && tok === loadTok && SET.listen === "youtube") switchTo(); }); return; }
  switchTo();
}
function switchTo() {
  const tr = current(); if (!P.al || !tr) { emit("load", P.al); return; }
  const was = P.state === "playing" || P.state === "starting";
  if (P.state === "flip") { emit("load", P.al); return; }
  clearTimeout(startT); engine.pause(); waiting = chained = false; confirmSeek = null; needsReload = false; P.pendingSeek = null; engine.cue?.(tr, 0);
  if (!was && P.state !== "end") { setState(P.started ? "paused" : "ready", ""); }
  emit("load", P.al); if (was) startTrack(P.i, 0);
}

/* ---------- garde-fou : jamais de disque qui tourne sans son ----------
   Si le son n'a pas démarré après STALL_MS : on relance le chargement une fois ; toujours rien → pause + message,
   la position est gardée et la touche lecture recharge la piste. */
export const STALL_MS = 3500;
let stallT: ReturnType<typeof setTimeout> | undefined, watchTok = 0, heard = false, needsReload = false;
function watch() { clearTimeout(stallT); if (engine.patient) return; heard = false; const tok = ++watchTok; stallT = setTimeout(() => stalled(tok, 1), STALL_MS); }
function stalled(tok: number, attempt: number) {
  if (tok !== watchTok || heard || P.state !== "playing") return;
  if (attempt === 1 && !offline()) { if (P.pendingSeek == null && confirmSeek == null && engine.t > 0) confirmSeek = engine.t; const p = engine.retry(); if (p && p.catch) p.catch(() => {}); stallT = setTimeout(() => stalled(tok, 2), STALL_MS); return; }
  cutOff();
}
const position0 = () => P.pendingSeek ?? confirmSeek ?? (engine.t > 0 ? engine.t : null);
/** le réseau a arrêté la musique : pause au même endroit, avec la raison */
function cutOff() {
  const keep = position0(), m = offline() ? CUT() : T("Le son ne démarre pas (réseau ?). Touche lecture pour réessayer.");
  clearTimeout(stallT); engine.pause(); needsReload = true; P.pendingSeek = keep; confirmSeek = null; cutAt = Date.now(); badRow = 0;
  setState("paused", m); emit("error", m); save();
}
/** un bouton lecture / pause : l'appui qui vient de relancer un son refusé ne le coupe pas aussitôt (un doigt levé fait « touchend » PUIS « click ») */
export function tapPlay() { const same = Date.now() - woke < 600; woke = 0; if (!same) toggle(); }
export function toggle() {
  if (!P.al) return;
  cutAt = 0;
  if (P.state !== "loading" && !P.tracks.length) { unlock(); reloads = 0; reload(true); return; }     // les pistes n'ont pas pu arriver : on les redemande
  if (P.state === "loading") { wanted = !wanted; if (wanted) unlock(); setState("loading", ""); return; }
  if (videoStuck()) { awaitVideo(); return; }
  if (waiting && P.state === "starting") { waiting = false; clearTimeout(hintT); engine.pause(); setState("paused", ""); return; }
  if (P.state === "starting" || P.state === "flip") { if (engine.patient) engine.pause(); clearTimeout(startT); turning = chained = false; setState("ready", ""); return; }
  if (P.state === "playing") { engine.pause(); setState("paused"); save(); return; }
  if (P.state === "end") { face = P.side = 0; P.i = firstPlayable(0); drop(); return; }
  if (P.state === "ready") { drop(); return; }
  if (P.state === "paused" && !P.started) { drop(); return; }
  unlock();
  if (engine.patient && engine.isLoaded(P.tracks[P.i]) && P.pendingSeek != null) { awaitVideo(); return; }
  if (engine.isLoaded(P.tracks[P.i]) && !needsReload) { watch(); const p = engine.play(); if (p && p.catch) p.catch(() => {}); setState("playing", ""); }
  else startTrack(P.i < 0 ? firstPlayable(P.side) : P.i, P.pendingSeek);
}
export function playTrack(i: number) { if (!playable(i)) return; unlock(); go(i); }
/** passer à une piste. Le son ne part jamais avant le bras (appuis rapides, 29/12) : disque qui se retourne ou bras qui descend,
    elle est seulement choisie et le bras s'y posera ; bras au repos, il fait d'abord son geste. */
function go(i: number) {
  const dropping = P.state === "starting" && !waiting;
  if (!watched() || !(dropping || P.state === "flip" || P.state === "ready" || P.state === "end" || (P.state === "paused" && !P.started))) { startTrack(i, 0); return; }
  P.i = i; P.pendingSeek = 0; emit("track", current()); save();
  if (dropping) land(); else if (P.state !== "flip") { face = P.side = Math.max(0, sideOfTrack(i)); drop(); }
}
export function next() {
  if (isTrail()) { unlock(); if (!advance()) { engine.pause(); setState("end", T("Fin du disque")); clearResume(); } return; }
  if (isRadio()) {
    unlock(); if (advance()) return;
    /* le disque suivant n'est pas encore trouvé (premier démarrage, réseau lent) : un autre morceau du même disque, jamais de silence */
    const more = P.tracks.map((_t, i) => i).filter(i => i !== P.i && playable(i)); if (more.length) { emit("queue"); startTrack(more[Math.floor(Math.random() * more.length)], 0); return; }
    engine.pause(); setState("end", T("Je cherche l'artiste suivant…")); return;
  }
  const side = P.sides[P.side]; if (!side) return;
  const k = side.idx.indexOf(P.i), rest = side.idx.slice(k + 1).filter(playable);
  if (rest.length) { go(rest[0]); return; }
  if (P.state !== "flip") endOfSide();
}
export function prev() {
  if (P.state !== "flip" && P.state !== "starting" && engine.t > 4) { engine.seek(0); return; }
  const side = P.sides[P.side]; if (!side) return;
  const k = side.idx.indexOf(P.i), before = side.idx.slice(0, Math.max(0, k)).filter(playable);
  if (before.length) go(before[before.length - 1]); else if (P.state !== "flip" && P.state !== "starting") engine.seek(0);
}
function endOfSide() {
  engine.pause();
  const nx = P.sides.findIndex((_s, k) => k > P.side && firstPlayable(k) >= 0);
  if (nx >= 0) { turnTo(nx); return; }
  /* fin du disque */
  if (advance()) return;
  setState("end", T("Fin du disque")); clearResume();
}
/** disque suivant de la file (escale de l'avion, bac) ; false s'il n'y en a plus */
function advance() { const nx = P.queue.shift(); if (!nx) return false; emit("advance", nx); void load(nx, {autoplay: true, aside: aside && !watched()}); return true; }   // écouté sur place : la suite aussi (une vidéo ne joue jamais cachée)
/** passer tout de suite au disque suivant, sans finir celui-ci (« Escale suivante ») */
export function skipDisc() { if (!P.queue.length) return; unlock(); advance(); }
/* ---------- changer de face, sans rien toucher ----------
   Le bras se lève et s'écarte → le disque se retourne → le bras se place, descend, la musique part.
   Platine pas à l'écran (téléphone verrouillé, autre onglet de l'app) : on enchaîne tout de suite, sinon ce serait un silence inexpliqué
   (et l'iPhone endort les minuteries d'une page cachée : la face B ne partirait jamais). */
let turning = false;
/** la face posée dessus en ce moment ; fin du retournement et de l'écart du bras en cours. Des appuis rapides n'interrompent pas un geste : il finit, puis le suivant part. */
let face = 0, flipEnd = 0, outEnd = 0;
const TURN = () => T("Je retourne le disque · face {0}", {0: P.sides[P.side].l}), left = () => Math.max(0, flipEnd - Date.now(), outEnd - Date.now());
function turnDisc(wait: number) {
  clearTimeout(startT); const al = P.al;
  startT = setTimeout(() => {
    if (P.al !== al || P.state !== "flip") return;
    if (face === P.side) { flipEnd = outEnd = 0; drop(); return; }
    face = P.side; flipEnd = Date.now() + DISC_FLIP_MS; emit("flip", face); turnDisc(DISC_FLIP_MS);
  }, wait);
}
/** choisir une face, disque à l'arrêt : il est posé de ce côté, rien ne part */
export function pickSide(s: number) { const i = firstPlayable(s); if (i < 0 || P.state !== "ready") return; clearTimeout(startT); face = P.side = s; flipEnd = outEnd = 0; P.i = i; P.pendingSeek = null; emit("track", current()); save(); }
/** la platine est-elle sous les yeux ? (réglé par ui-deck.ts) */
export const stage = {seen: () => true};
const watched = () => !(typeof document !== "undefined" && document.hidden) && stage.seen();
function turnTo(s: number) {
  const armOver = P.state === "playing" || P.state === "paused" || P.state === "starting";
  clearTimeout(startT); engine.pause();
  P.side = s; P.i = firstPlayable(s);
  if (!watched()) { startTrack(P.i, 0); return; }
  P.pendingSeek = 0; turning = true; if (armOver) outEnd = Date.now() + ARM_OUT_MS;
  setState("flip", TURN()); emit("track", current()); save(); turnDisc(left());
}
export function goSide(s: number) { if (s === P.side && (P.state === "playing" || P.state === "starting" || P.state === "flip")) return; if (firstPlayable(s) < 0) return; unlock(); turnTo(s); }
/** se placer dans le morceau (0 = début, 1 = fin) : tout de suite s'il est chargé, sinon il partira de là */
export function seekFrac(f: number) {
  if (!P.al || !P.tracks.length || P.state === "loading" || P.state === "flip") return;
  if (P.i < 0) { P.i = firstPlayable(P.side); if (P.i < 0) return; emit("track", current()); }
  const d = engine.d || 30, t = Math.max(0, Math.min(f * d, d - .5));
  if ((P.state === "playing" || P.state === "paused") && engine.isLoaded(current()) && !needsReload && P.pendingSeek == null) { confirmSeek = null; engine.seek(t); }
  else { P.pendingSeek = t; if (P.state === "end") { needsReload = true; setState("paused", ""); } }
  save(); emit("time", {...time(), t});
}
export function skip(sec: number) { engine.seek(engine.t + sec); }
/** position affichée : tant que la piste n'est pas rechargée (app rouverte, en pause), c'est la position mémorisée */
export const time = () => (P.pendingSeek != null && (!engine.isLoaded(current()) || P.state !== "playing")) ? {t: P.pendingSeek, d: engine.d} : {t: engine.t, d: engine.d};

/* ---------- événements du moteur ---------- */
/** pistes muettes d'affilée : à la deuxième, c'est le réseau, pas le disque (sinon il défilait jusqu'au bout, sans un son) */
let badRow = 0;
let errTries = 0, lastPos = 0, confirmSeek: number | null = null;
const events = {
  ended() {
    if (P.state !== "playing") return;
    if (sleepT && Date.now() >= sleepT) { sleepT = 0; needsReload = true; P.pendingSeek = null; setState("paused", T("Minuteur terminé. Bonne nuit !")); save(); return; }
    next();
  },
  meta() {
    if (!P.pendingSeek) return;
    /* normalement déjà au bon endroit (position donnée au chargement) ; sinon on y va */
    if (engine.t < P.pendingSeek - 1.5) engine.seek(P.pendingSeek);
    confirmSeek = P.pendingSeek; P.pendingSeek = null;
  },
  paused() { if (P.state === "playing") { setState("paused"); save(); } },
  resumed() { if (engine.patient) { videoOn(); return; } if (P.state === "paused" || P.state === "ready") setState("playing"); },
  playing() {
    errTries = 0; badRow = 0; heard = true; clearTimeout(stallT);
    /* iOS ignore parfois un déplacement demandé trop tôt : on vérifie au vrai départ du son */
    if (confirmSeek != null) { if (engine.t < confirmSeek - 1.5) engine.seek(confirmSeek); confirmSeek = null; }
  },
  blocked() { if (P.state !== "starting" && P.state !== "playing") return; waiting = false; clearTimeout(hintT); setState("paused", T("Touche lecture pour lancer le son.")); },
  swapped(was: boolean) {
    waiting = false; clearTimeout(hintT); P.pendingSeek = null; confirmSeek = null;
    if (was) { begun(); setState("playing", ""); watch(); } emit("track", current()); emit("error", T("Vidéo indisponible : extrait Apple Music."));
  },
  /* en pleine lecture, le son n'arrive plus : même garde-fou qu'au départ */
  waiting() { if (P.state === "playing" && heard) watch(); },
  async error() {
    const al = P.al, tr = current(); if (!al || !tr) return;
    const keep = position0(), hold = () => { needsReload = true; P.pendingSeek = keep; };   // en pause : on rechargera à la reprise, sans relancer le son
    if (offline()) { errTries = 0; if (P.state === "playing") cutOff(); else hold(); return; }
    if (errTries < 1) {
      errTries++; const u = await refreshTrack(tr);
      if (current() !== tr) { errTries = 0; return; }        // autre disque ou autre piste entre-temps
      if (u) { tr.src = u; if (P.state === "playing") startTrack(P.i, keep); else hold(); return; }
      if (!offline()) forgetTracks(al);
    }
    errTries = 0; if (P.state !== "playing") { hold(); return; }
    if (offline() || ++badRow > 1) { cutOff(); return; }
    emit("error", T("Extrait indisponible")); next();
  },
  time() {
    emit("time", time());
    const now = Date.now(); if (now - lastPos >= SAVE_EVERY_MS) { lastPos = now; save(); position(); }
  }
};
engine.bind(events);
/* fermeture / passage en arrière-plan : on mémorise la position exacte */
if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => { if (!document.hidden) return; if (hideVideo()) return; if (turning) startTrack(P.i, 0); else if (chained && P.state === "starting") startTrack(P.i, P.pendingSeek); else save(); });
if (typeof window !== "undefined") window.addEventListener("pagehide", () => save());

/* ---------- reprise : exactement là où tu t'étais arrêté (au dixième de seconde), en pause ---------- */
function save() {
  if (!P.al || P.i < 0) return;
  /* position pas encore rejointe (app rouverte sans relancer, ou extrait en cours de chargement) :
     on garde la position mémorisée au lieu d'écrire 0:00 */
  const t = P.pendingSeek != null ? P.pendingSeek : (confirmSeek != null && engine.t < confirmSeek - 1.5 ? confirmSeek : engine.t);
  const d = P.pendingSeek == null && engine.isLoaded(current()) ? Math.round(engine.d * 10) / 10 : undefined;   // durée connue seulement si la piste est chargée
  saveResume({al: {...slim(P.al), dzId: P.al.dzId || null, appleId: P.al.appleId || null, cc: P.al.cc || null}, i: P.i, n: current()?.t, t: Math.round(t * 10) / 10, d, side: P.side, ctx: P.ctx || null, queue: P.queue.map(x => slim(x))});
}
export async function restore() {
  const r = loadResume(); if (!r || !r.al) return false;
  /* arrêté à la toute fin d'une piste : on la reprend au début plutôt que de la voir finir aussitôt */
  const t = r.d && (r.t || 0) >= r.d - 1 ? 0 : Math.max(0, r.t || 0);
  return load(r.al as Album, {at: {i: r.i, t, n: r.n}, ctx: r.ctx || null, queue: (r.queue || []) as Album[]});
}

/* ---------- écran verrouillé / Centre de contrôle ---------- */
const ms = typeof navigator !== "undefined" && "mediaSession" in navigator ? navigator.mediaSession : null;
if (ms) {
  const h = (a: MediaSessionAction, f: MediaSessionActionHandler) => { try { ms.setActionHandler(a, f); } catch (e) { /* non géré */ } };
  h("play", () => toggle()); h("pause", () => { if (P.state === "playing" || P.state === "flip") toggle(); });
  h("nexttrack", () => next()); h("previoustrack", () => prev());
  h("seekbackward", d => skip(-((d && d.seekOffset) || 15))); h("seekforward", d => skip((d && d.seekOffset) || 15));
  h("seekto", d => { if (d && d.seekTime != null) engine.seek(d.seekTime); });
}
let metaKey = "";
function media() {
  if (!ms) return;
  try { ms.playbackState = P.state === "playing" || P.state === "flip" ? "playing" : (P.al ? "paused" : "none"); } catch (e) { /* */ }
  const tr = current(); if (!P.al || !tr) return;
  const k = (P.al.id || P.al.a + "|" + P.al.t) + ":" + tr.i; if (k === metaKey) return; metaKey = k;
  try {
    const art = P.al.cover ? [{src: P.al.cover.replace(/\/\d+x\d+bb\./, "/600x600bb."), sizes: "600x600", type: "image/jpeg"}] : [];
    ms.metadata = new MediaMetadata({title: tr.t, artist: tr.a || P.al.a, album: P.al.t + " · " + T("Face {0}", {0: P.sides[P.side] ? P.sides[P.side].l : "A"}), artwork: art});
  } catch (e) { /* */ }
}
function position() { if (!ms || !ms.setPositionState) return; try { const {t, d} = time(); if (d > 0 && t <= d) ms.setPositionState({duration: d, position: t, playbackRate: 1}); } catch (e) { /* */ } }

