/* =====================================================================
   LA BARRE FLOTTANTE : la lentille suit l'onglet choisi ; on peut aussi la prendre au doigt et la faire glisser jusqu'à un onglet.
   En descendant dans une page, la barre s'amincit (les noms s'effacent) ; elle revient dès qu'on remonte.
   Le verre réagit : une pochette claire passe dessous, la barre s'assombrit ; sur du sombre, elle reste claire et colorée.
   ===================================================================== */
import {clarityOf} from "./aura";

const tabs = () => document.getElementById("tabs");
const list = () => [...document.querySelectorAll<HTMLButtonElement>("#tabs button")];

/** place la lentille sous l'onglet v */
export function dockAt(v: string) { const i = list().findIndex(b => b.dataset.v === v); tabs()?.style.setProperty("--i", String(Math.max(0, i))); wide(); }

/* ---------- le verre réagit à ce qui passe dessous ---------- */
type Box = {left: number; top: number; right: number; bottom: number};
/** lumière sous la barre, de 0 (noir) à 1 (tout blanc) : chaque image compte pour la surface qu'elle occupe dessous */
export function glare(bar: Box, imgs: (Box & {l: number})[]): number {
  const all = (bar.right - bar.left) * (bar.bottom - bar.top); let s = 0;
  for (const i of imgs) { const w = Math.min(bar.right, i.right) - Math.max(bar.left, i.left), h = Math.min(bar.bottom, i.bottom) - Math.max(bar.top, i.top); if (w > 0 && h > 0) s += w * h * i.l; }
  return all > 0 ? Math.min(1, s / all) : 0;
}
/** de combien la barre s'assombrit : rien sur du sombre, tout dès quatre dixièmes de blanc */
export const dimFor = (g: number) => Math.max(0, Math.min(1, (g - .05) / .34));
/** ce qui peut éblouir : les images, et les boutons pleins (accent ou blanc) */
const BRIGHT = "img,.big.cop,.pill.cop,.lang.on,.dchip.on";
let later: ReturnType<typeof setTimeout> | undefined;
function sense() {
  later = undefined; const d = document.getElementById("dock"), v = document.querySelector<HTMLElement>(".view.on"); if (!d || !v) return;
  const b = d.getBoundingClientRect(), l: (Box & {l: number})[] = []; if (!b.height) return;
  v.querySelectorAll<HTMLElement>(BRIGHT).forEach(e => {
    const r = e.getBoundingClientRect(); if (!r.width || r.bottom <= b.top || r.top >= b.bottom || r.right <= b.left || r.left >= b.right) return;
    l.push({left: r.left, top: r.top, right: r.right, bottom: r.bottom, l: e instanceof HTMLImageElement ? clarityOf(e.currentSrc || e.src, feel) || 0 : .8});
  });
  d.style.setProperty("--dim", dimFor(glare(b, l)).toFixed(2));
}
/** à appeler quand quelque chose a bougé sous la barre (au plus un coup d'œil tous les 130 ms) */
export function feel() { if (later === undefined) later = setTimeout(sense, 130); }

/* ---------- amincie en descendant ---------- */
let y0 = 0, run = 0;
export function wide() { run = 0; document.body.classList.remove("slim"); }
/** suit le défilement d'un écran : dir > 0 = on descend */
export function onScroll(s: HTMLElement) {
  const y = Math.max(0, s.scrollTop), d = y - y0; y0 = y; const b = document.body.classList;
  b.toggle("scrolled", y > 6); feel();
  if (!d) return; run = Math.sign(d) === Math.sign(run) ? run + d : d;
  if (y < 60 || run < -26) b.remove("slim"); else if (run > 44 && s.scrollHeight - s.clientHeight > 260) b.add("slim");
}
/** écran affiché : on repart de sa position à lui */
export function dockView(s: HTMLElement | null) { y0 = s ? s.scrollTop : 0; run = 0; document.body.classList.toggle("scrolled", y0 > 6); feel(); }

export function initDock(go: (v: string) => void) {
  const t = tabs(), views = document.getElementById("views"); if (!t || !views) return;
  views.addEventListener("scroll", e => { const s = e.target as HTMLElement; if (s.classList?.contains("view") && s.classList.contains("on")) onScroll(s); }, {capture: true, passive: true});
  views.addEventListener("load", e => { if ((e.target as HTMLElement).tagName === "IMG") feel(); }, true);      // une pochette arrive après coup
  addEventListener("resize", feel);
  /* glisser la lentille : au-delà de 9 px, elle quitte sa place et suit le doigt ; au lâcher, elle choisit l'onglet le plus proche */
  let x0 = 0, pid = -1, on = false, i = 0;
  const at = (x: number) => { const r = t.getBoundingClientRect(), n = list().length, w = (r.width - 10) / n; return (x - r.left - 5) / w - .5; };
  const near = (k: number) => list().forEach((b, j) => b.classList.toggle("near", j === k));
  const drop = () => { on = false; pid = -1; t.classList.remove("hold"); near(-1); };
  t.addEventListener("pointerdown", e => { if (pid !== -1 || e.button) return; pid = e.pointerId; x0 = e.clientX; on = false; });
  t.addEventListener("pointermove", e => {
    if (e.pointerId !== pid) return;
    if (!on) { if (Math.abs(e.clientX - x0) < 9) return; on = true; t.classList.add("hold"); try { t.setPointerCapture(pid); } catch (x) { /* */ } }
    const n = list().length - 1; let f = at(e.clientX); f = f < 0 ? f * .25 : f > n ? n + (f - n) * .25 : f;     // au bord, elle résiste
    t.style.setProperty("--i", f.toFixed(3)); const k = Math.max(0, Math.min(n, Math.round(f))); if (k !== i) { i = k; near(k); try { navigator.vibrate?.(4); } catch (x) { /* */ } }
  });
  const end = (ok: boolean) => { if (pid === -1) return; const was = on; drop(); if (!was) return; const l = list(), b = l[i], cur = l.find(x => x.classList.contains("on")); if (ok && b && b !== cur) go(b.dataset.v!); else if (cur) dockAt(cur.dataset.v!); swallow = Date.now(); };
  let swallow = 0;
  t.addEventListener("pointerup", e => { if (e.pointerId === pid) end(true); });
  t.addEventListener("pointercancel", e => { if (e.pointerId === pid) end(false); });
  t.addEventListener("click", e => { if (Date.now() - swallow < 60) { e.stopPropagation(); e.preventDefault(); } }, true);
  /* clavier du téléphone ouvert : la barre lui laisse la place */
  const v = window.visualViewport; let full = v ? v.height : 0;
  v?.addEventListener("resize", () => { const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName || ""); if (!typing) full = v.height; document.body.classList.toggle("typing", typing && v.scale < 1.02 && full - v.height > 160); });
}
