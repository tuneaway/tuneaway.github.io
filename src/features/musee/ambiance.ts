/* =====================================================================
   LA MUSIQUE D'AMBIANCE DU MUSÉE : des enregistrements libres (domaine public ou Creative Commons, hébergés par Wikimedia Commons), jamais des extraits Apple.
   Très bas, en boucle, avec un fondu d'une époque à l'autre. Éteinte tant qu'on ne l'a pas demandée ; le choix est retenu sur l'appareil.
   Le volume passe par Web Audio : sur iPhone, audio.volume ne se règle pas. Deux lecteurs réveillés par un geste, réutilisés ensuite (règle de l'iPhone).
   ===================================================================== */
import type {Tune} from "../../data/musee/types";
import {ambianceOn, saveAmbiance} from "./musee";

/** niveau visé, en LUFS : une vingtaine de décibels sous un disque du commerce */
export const LEVEL = -34, IN_S = 2.4, OUT_S = 1.1;
/** norme 2 : chaque morceau joue 30 secondes, puis le suivant arrive tout seul, 1 → 2 → 3 → 1 (demande de Tao, 28/12/2026 : ne jamais avoir à remonter). Au tour suivant, il reprend là où il s'était arrêté. AHEAD = le suivant est préparé avant la fin, pour qu'il n'y ait pas de blanc. */
export const TURN = 30, AHEAD = 12;
/** le gain qui ramène un morceau à ce niveau : un vieux 78 tours et un morceau récent s'entendent pareil */
export const gainOf = (t: Pick<Tune, "lufs">) => Math.min(1, Math.pow(10, (LEVEL - t.lufs) / 20));

const SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
interface Deck { a: HTMLAudioElement; g: GainNode | null; tok: number; t: Tune | null; /** préparé d'avance */ pre: Tune | null; /** la seconde où ce tour a commencé */ at: number; stop?: ReturnType<typeof setTimeout> }
let ctx: AudioContext | null = null, decks: Deck[] = [], cur = 0, key = "", list: Tune[] = [], n = 0, bad = 0, on = false, awake = false, turns = false; const pos = new Map<string, number>();
const held = new Set<string>(), subs = new Set<() => void>();
const say = () => subs.forEach(f => f());
/** prévient à chaque changement (bouton, titre) ; rend la fonction pour arrêter */
export const onAmbiance = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
/** off : éteinte · hold : elle attend que l'extrait ou la platine se taise · ko : aucun morceau n'a répondu */
export const ambiance = (): {state: "off" | "on" | "hold" | "ko"; tune: Tune | null; i: number; count: number} => ({state: !on ? "off" : list.length && bad >= list.length ? "ko" : held.size ? "hold" : "on", tune: list[n] || null, i: n, count: list.length});
/** le morceau d'avant ou d'après, en boucle */
export function step(d: 1 | -1) { if (list.length < 2) return; n = (n + d + list.length) % list.length; bad = 0; pos.delete(list[n].src); decks.forEach(d => { d.pre = null; }); if (on) wake(); start(); }

/** à appeler dans le geste (toucher) : prépare le son et réveille les deux lecteurs */
function wake() {
  if (!ctx) { const AC = window.AudioContext || (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext; try { ctx = AC ? new AC() : null; } catch { ctx = null; } }
  if (ctx && ctx.state !== "running") void ctx.resume().catch(() => {});
  if (awake) return; awake = true;
  try { const v = navigator as Navigator & {audioSession?: {type: string}}; if (v.audioSession) v.audioSession.type = "playback"; } catch { /* non géré */ }
  decks = [0, 1].map(() => {
    const a = new Audio(); a.crossOrigin = "anonymous"; a.preload = "auto"; a.setAttribute("playsinline", ""); let g: GainNode | null = null;
    if (ctx) try { g = ctx.createGain(); g.gain.value = 0; ctx.createMediaElementSource(a).connect(g).connect(ctx.destination); } catch { g = null; }
    const d: Deck = {a, g, tok: 0, t: null, pre: null, at: 0}; a.src = SILENT; void a.play().catch(() => {});
    a.addEventListener("loadedmetadata", () => { const t = d.pre || d.t, p = t ? pos.get(t.src) || 0 : 0; d.at = p && p + TURN <= a.duration ? p : 0; if (d.at) a.currentTime = d.at; });
    a.addEventListener("timeupdate", () => {
      if (!turns || list.length < 2 || !d.t || d !== decks[cur] || a.paused) return; if (a.currentTime < d.at - 1) d.at = a.currentTime; const s = a.currentTime - d.at, next = list[(n + 1) % list.length], o = decks[1 - cur];
      if (s >= TURN) { pos.set(d.t.src, a.currentTime); n = (n + 1) % list.length; start(); }
      else if (s >= TURN - AHEAD && o.pre !== next && o.a.paused) { o.t = null; o.pre = next; o.a.src = next.src; o.a.load(); }
    });
    a.addEventListener("ended", () => { if (d.t && d === decks[cur]) { pos.delete(d.t.src); n = (n + 1) % list.length; start(); } });
    a.addEventListener("error", () => { d.pre = null; if (!d.t || d !== decks[cur]) return; d.t = null; bad++; if (bad < list.length) { n = (n + 1) % list.length; start(); } else say(); });
    return d;
  });
}
const ramp = (d: Deck, to: number, s: number) => {
  if (!d.g || !ctx) { d.a.volume = Math.max(0, Math.min(1, to)); return; }
  const p = d.g.gain, now = ctx.currentTime, v = p.value; p.cancelScheduledValues(now); p.setValueAtTime(v, now); p.linearRampToValueAtTime(to, now + s);
};
/** baisse, puis se tait */
const fade = (d: Deck, s = OUT_S) => { if (!d) return; clearTimeout(d.stop); ramp(d, 0, s); d.stop = setTimeout(() => d.a.pause(), s * 1000 + 60); };
const play = (d: Deck, t: Tune) => { clearTimeout(d.stop); ramp(d, gainOf(t), IN_S); void d.a.play().then(() => { bad = 0; }).catch(() => {}); };
function start() {
  if (!on || held.size || document.hidden || !awake || !list.length) { say(); return; }
  const t = list[n], d = decks[cur];
  if (d.t === t) { if (d.a.ended) d.a.currentTime = 0; play(d, t); say(); return; }
  fade(d); cur = 1 - cur; const e = decks[cur]; const ready = e.pre === t; e.t = t; e.pre = null; if (e.g) ramp(e, 0, .01); if (!ready) { e.at = 0; e.a.src = t.src; } play(e, t); say();
}

/** l'époque qu'on est en train de lire. La même : la musique continue. Une autre : fondu. À appeler dans un geste la première fois. turn : 30 secondes par morceau, puis le suivant. */
export function scene(k: string, tunes: Tune[] | undefined, turn = false) {
  on = ambianceOn(); if (on) wake(); if (k === key) { start(); return; }
  key = k; list = tunes || []; n = 0; bad = 0; turns = turn; pos.clear(); decks.forEach(d => { d.pre = null; }); if (!list.length) decks.forEach(d => fade(d)); start();
}
export function setAmbiance(v: boolean) { on = v; saveAmbiance(v); if (v) { bad = 0; wake(); start(); } else { decks.forEach(d => fade(d, .35)); say(); } }
/** se tait tant que l'extrait de 30 s, la platine… jouent, puis revient */
export function hold(why: string, v: boolean) { if (v === held.has(why)) return; if (v) { held.add(why); decks.forEach(d => fade(d, .35)); say(); } else { held.delete(why); start(); } }
/** on quitte la lecture */
export function silence() { if (!key) return; key = ""; list = []; decks.forEach(d => fade(d)); }
if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => { if (!awake || !key) return; if (document.hidden) decks.forEach(d => { clearTimeout(d.stop); d.a.pause(); }); else { if (ctx && ctx.state !== "running") void ctx.resume().catch(() => {}); start(); } });
