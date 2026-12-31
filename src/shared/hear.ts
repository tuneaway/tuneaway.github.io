/* Écouter SANS quitter l'écran (29/12) : le son part ici, le mini-lecteur apparaît en bas, la platine ne s'ouvre que si on y va.
   Un bouton « .hear » suit le lecteur : pause quand c'est lui qu'on entend, un nouvel appui met en pause ou reprend. */
import {ICON} from "../core/dom";
import {NAV, type PlayOpts} from "../app/nav";
import {P, on, tapPlay} from "../features/platine/player";
import type {Album} from "../core/types";
import {t as T} from "../i18n/i18n";

export interface Heard { al: Album; ctx?: unknown; at?: PlayOpts["at"]; /** les disques d'après */ queue?: Album[] }
let key = "", disc: Album | null = null, busy = false;
const mine = (k: string) => k === key && !!disc && P.al === disc;
const WHO = new WeakMap<HTMLElement, {k: string; ic: HTMLElement; name: string}>();
function paint(b: HTMLElement) {
  const w = WHO.get(b); if (!w) return; const live = mine(w.k) && ["loading", "starting", "playing", "flip"].includes(P.state);
  w.ic.innerHTML = live ? ICON.pause : ICON.play; b.classList.toggle("live", live); b.setAttribute("aria-label", (live ? T("Mettre en pause") : T("Écouter")) + " : " + w.name);
}
const paintAll = () => document.querySelectorAll<HTMLElement>(".hear").forEach(paint);
let wired = false;
/** fait entendre ce disque tout de suite (dans un appui), et le bouton qui porte la même clé le suit */
export function hearNow(k: string, h: Heard) { NAV.listen(h.al, {ctx: h.ctx, at: h.at, queue: h.queue}); key = k; disc = h.al; paintAll(); }
/** la suite est passée à un autre disque, qui a son propre bouton (les morceaux d'une liste) */
export function hearIs(k: string, al: Album) { key = k; disc = al; paintAll(); }
/** ce bouton fait entendre un disque sur place ; k = ce qu'il fait entendre (deux boutons du même avis ont le même), ic = où dessiner lecture / pause */
export function hear(b: HTMLElement, k: string, name: string, get: () => Heard | null | Promise<Heard | null>, ic: HTMLElement = b) {
  if (!wired) { wired = true; on("state", paintAll); on("load", paintAll); on("advance", (al: Album) => { if (disc && P.al === disc) disc = al; }); }
  b.classList.add("hear"); WHO.set(b, {k, ic, name}); paint(b);
  b.addEventListener("click", async e => {
    e.stopPropagation();
    if (mine(k) && P.state !== "ready" && P.state !== "end") { if (P.state !== "loading") tapPlay(); return; }
    if (busy) return; busy = true; b.classList.add("wait");
    try { const h = await get(); if (h) hearNow(k, h); }
    finally { busy = false; b.classList.remove("wait"); }
  });
  return b;
}
