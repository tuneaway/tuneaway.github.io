/* L'extrait d'une réponse ou d'une page de bilan (Apple Music, 30 s) : un lecteur à part de la platine, réveillé par un appui (règle de l'iPhone). */
import {artistSongs, refreshTrack} from "../services/data";
import {safeHref} from "../core/dom";
import {P, toggle as deckToggle} from "../features/platine/player";
import type {Track} from "../core/types";

/** ce qu'on veut entendre : un morceau (« song »), sinon le premier morceau qui s'écoute d'un artiste ou d'un album.
    am = le numéro Apple ; sans lui, find le retrouve, une seule fois (key = son nom en mémoire) */
export interface Src { k: string; am?: number | null; key?: string; find?: () => Promise<number | null> }
export const audible = (a: Src) => !!(a.am || a.find);
const SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
let aud: HTMLAudioElement | null = null, tok = 0, ended: () => void = () => {};
/** prévenu quand l'extrait arrive au bout (le bouton redevient « Écouter ») */
export const onEnded = (f: () => void) => { ended = f; };
const player = () => { if (!aud) { aud = new Audio(); aud.preload = "auto"; aud.setAttribute("playsinline", ""); aud.addEventListener("ended", () => { if (aud!.src !== SILENT && aud!.currentTime > 1) ended(); }); } return aud; };
const quiet = () => { if (P.state === "playing" || P.state === "starting") deckToggle(); };

/* ---------- l'adresse de l'extrait : demandée une fois, gardée le temps de la visite ---------- */
interface Clip { url: string; t: string; am: number }
const known = new Map<string, Clip>(), asked = new Map<string, Promise<Clip | null>>(), keyOf = (a: Src) => a.k + ":" + (a.am || a.key || "");
/** celui du morceau choisi ; pour un artiste (ou le numéro d'un album) : son premier morceau qui s'écoute */
async function ask(a: Src): Promise<Clip | null> {
  const am = a.am || (a.find ? await a.find() : null); if (!am) return null;
  if (a.k === "song") { const u = await (refreshTrack({id: String(am)} as Track) as Promise<string | null>); return u ? {url: u, t: "", am} : null; }
  const x = ((await artistSongs(am)) as {src: string | null; t?: string}[]).find(s => s.src), u = safeHref(x?.src); return x && u ? {url: u, t: x.t || "", am} : null;
}
function clipOf(a: Src): Promise<Clip | null> {
  if (!audible(a)) return Promise.resolve(null); const k = keyOf(a), had = asked.get(k); if (had) return had;
  const p = ask(a).catch(() => null).then(c => { if (c) known.set(k, c); else asked.delete(k); return c; }); asked.set(k, p); return p;
}
/** la suite est prête d'avance : son extrait partira dans l'appui */
export const warm = (a?: Src | null) => { if (a) void clipOf(a); };
/** le titre du morceau entendu pour un artiste ; vide tant qu'on ne le connaît pas */
export const clipName = (a: Src) => known.get(keyOf(a))?.t || "";
/** le numéro Apple de ce qu'on entend (connu, ou retrouvé) */
export const clipId = (a: Src) => a.am || known.get(keyOf(a))?.am || null;
/** un écran qui se charge après l'appui : le lecteur est réveillé tout de suite */
export const wake = () => { quiet(); const p = player(); p.src = SILENT; p.play().catch(() => {}); };

/** à appeler dans un appui : la platine se tait, l'extrait suit dès qu'il est trouvé ; rend faux s'il n'y en a pas */
export async function hear(a: Src): Promise<boolean> {
  const my = ++tok, p = player(); quiet(); p.pause(); if (!audible(a)) return false;
  const now = known.get(keyOf(a)); if (now) { p.src = now.url; try { await p.play(); return true; } catch (e) { if (my !== tok) return true; } }
  p.src = SILENT; p.play().catch(() => {});
  for (let i = 0; i < 2; i++) {        // réseau lent : un second essai
    const c = await clipOf(a); if (my !== tok) return true; if (!c) continue;
    p.src = c.url; try { await p.play(); return true; } catch (e) { if (my !== tok) return true; }
  }
  return false;
}
export const hush = () => { tok++; aud?.pause(); };
export const hearing = () => !!aud && !aud.paused && aud.src !== SILENT;
