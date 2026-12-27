/* les extraits de 30 s cités dans le récit : un seul lecteur, à part de la platine */
import {el, btn, ICON, toast} from "../../core/dom";
import {t as T} from "../../i18n/i18n";
import {refreshTrack} from "../../services/data";
import type {Track} from "../../core/types";
import type {Listen} from "../../data/musee/types";
const freshUrl = refreshTrack as unknown as (t: Pick<Track, "id">) => Promise<string | null>;
const SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
let aud: HTMLAudioElement | null = null, off: (() => void) | null = null, hear: (on: boolean) => void = () => {};
/** un extrait se lance ou s'arrête : la musique d'ambiance s'efface puis revient */
export const onExtract = (f: (on: boolean) => void) => { hear = f; };
export function hush() { if (aud) { aud.onplay = aud.onpause = aud.onended = aud.onerror = null; aud.pause(); aud = null; } off?.(); off = null; hear(false); }
/** quiet : fait taire le reste (la platine) avant de lancer l'extrait */
export function listenBtn(l: Listen, quiet: () => void) {
  let url: Promise<string | null> | null = null, mine: HTMLAudioElement | null = null; const ask = () => (url ||= freshUrl({id: l.apple}).then(u => { if (!u) url = null; return u; }, () => { url = null; return null; }));
  const b = btn("mu-act mu-play", null), ic = el("span", "mu-ic"), tx = el("span", "mu-tx"); tx.append(el("b", "", l.title), el("i", "", `${l.artist}, ${l.year} · ${T("Extrait 30 s")}`)); b.append(ic, tx);
  const paint = () => { const on = !!mine && mine === aud && !mine.paused; b.classList.toggle("on", on); ic.innerHTML = on ? ICON.pause : ICON.play; b.setAttribute("aria-label", (on ? T("Mettre en pause") : T("Écouter")) + " : " + l.title); }; paint();
  b.addEventListener("click", async () => {
    if (mine && mine === aud) { if (mine.paused) { quiet(); hear(true); if (mine.ended) mine.currentTime = 0; void mine.play().catch(paint); } else mine.pause(); return; }
    if (b.classList.contains("wait")) return; hush(); quiet(); hear(true);
    const a = aud = new Audio(); off = () => { mine = null; b.classList.remove("wait"); paint(); }; a.setAttribute("playsinline", ""); a.src = SILENT; void a.play().catch(() => {});   // réveillé par le geste (règle de l'iPhone)
    b.classList.add("wait"); const u = await ask(); if (aud !== a) return; b.classList.remove("wait");
    if (!u) { hush(); toast(T("Extrait indisponible")); return; }
    mine = a; a.onplay = () => { hear(true); paint(); }; a.onpause = a.onended = () => { hear(false); paint(); }; a.onerror = () => { if (aud === a) { url = null; hush(); toast(T("Extrait indisponible")); } }; a.src = u; void a.play().catch(paint);
  });
  return b;
}
