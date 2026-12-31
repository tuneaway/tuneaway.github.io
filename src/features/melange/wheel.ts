/* Une roue à choix, comme celle d'un réveil : on la fait tourner du doigt, elle se cale toute seule. Défilement natif (celui de l'iPhone), rien n'est simulé. */
import {el} from "../../core/dom";
import {calm} from "../genres/disc";

export interface Wheel<X> { box: HTMLElement; /** pose une nouvelle liste sans que ce qui est choisi bouge ; `wait` : si la personne est en train de la tourner, seulement quand elle s'arrête */ set(list: X[], cur: X, wait?: boolean): void; /** tourne jusqu'à ce choix ; se résout quand elle s'arrête */ spin(to: X, ms?: number): Promise<void>; cur(): X }
interface Opts<X> { label: string; name(x: X): string; /** ce qui passe devant le repère, pendant que ça tourne */ pass(x: X, turn: number): void; /** elle s'est arrêtée sur un autre choix, tournée par la personne */ pick(x: X): void; /** dans le geste : l'iPhone n'ouvre le son que là */ touch?(): void }
const REST_MS = 130;

export function wheel<X>(o: Opts<X>): Wheel<X> {
  const box = el("div", "wh"); box.tabIndex = 0; box.setAttribute("role", "listbox"); box.setAttribute("aria-label", o.label);
  let list: X[] = [], cells: HTMLElement[] = [], h = 1, shown = -1, chosen: X | null = null, held = false, turning = false, later: [X[], X] | null = null, busy = 0, raf = 0, rest: ReturnType<typeof setTimeout> | undefined;
  const pos = () => box.scrollTop / h, clamp = (i: number) => Math.max(0, Math.min(list.length - 1, i));
  /* au milieu en grand, les voisins s'éloignent : seuls ceux qu'on voit sont redessinés */
  const paint = () => {
    raf = 0; if (!list.length) return; const p = pos(), i = clamp(Math.round(p));
    for (let k = clamp(Math.floor(p) - 3); k <= clamp(Math.ceil(p) + 3); k++) { const d = k - p, m = Math.min(1, Math.abs(d) / 2.4); cells[k].style.transform = `translateY(${(-d * h * .12 * m).toFixed(1)}px) scale(${(1 - .34 * m).toFixed(3)})`; cells[k].style.opacity = String(Math.max(.14, 1 - .8 * m).toFixed(2)); }
    if (i !== shown) { cells[shown]?.setAttribute("aria-selected", "false"); shown = i; cells[i].setAttribute("aria-selected", "true"); box.setAttribute("aria-activedescendant", cells[i].id); }
    o.pass(list[i], p);
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(paint); };
  const settle = () => { clearTimeout(rest); rest = setTimeout(() => { if (held || busy || !list.length) return; const x = list[clamp(Math.round(pos()))], l = later; turning = false; later = null; if (x !== chosen) { chosen = x; o.pick(x); } else if (l) put(...l); }, REST_MS); };
  box.addEventListener("scroll", () => { ask(); settle(); }, {passive: true});
  /* la fin de l'appui s'écoute sur ce qu'on a touché : retiré de la page entre-temps, il est seul à la recevoir */
  box.addEventListener("touchstart", e => { held = turning = true; busy = 0; const n = e.target!, up = () => { for (const t of ["touchend", "touchcancel"]) n.removeEventListener(t, up); held = false; o.touch?.(); settle(); }; for (const t of ["touchend", "touchcancel"]) n.addEventListener(t, up, {passive: true}); }, {passive: true});
  box.addEventListener("wheel", () => { turning = true; settle(); }, {passive: true});
  const step = (n: number) => { o.touch?.(); turning = true; settle(); box.scrollTo({top: clamp(Math.round(pos()) + n) * h, behavior: calm() ? "auto" : "smooth"}); };
  box.addEventListener("click", e => { const i = cells.indexOf((e.target as Element).closest<HTMLElement>(".wh-i")!); if (i >= 0 && i !== Math.round(pos())) step(i - Math.round(pos())); });
  box.addEventListener("keydown", e => { const n = ({ArrowDown: 1, ArrowUp: -1, PageDown: 4, PageUp: -4, Home: -99, End: 99} as Record<string, number>)[e.key]; if (!n) return; e.preventDefault(); e.stopPropagation(); step(n); });
  const uid = "wh" + Math.random().toString(36).slice(2, 7);
  const measure = () => { const n = cells[0]?.offsetHeight || 0; if (n && n !== h) { const i = Math.round(pos()); h = n; box.scrollTop = clamp(shown < 0 ? i : shown) * h; } };
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => { measure(); ask(); }) : null; ro?.observe(box);
  const put = (l: X[], cur: X) => {
      if (l.length !== list.length || l.some((x, i) => x !== list[i])) { list = l; shown = -1; cells = l.map((x, i) => { const n = o.name(x), c = el("div", "wh-i" + (n.length > 11 ? " long" : ""), n); c.id = uid + i; c.setAttribute("role", "option"); c.setAttribute("aria-selected", "false"); return c; }); box.replaceChildren(el("i", "wh-pad"), ...cells, el("i", "wh-pad")); }
      chosen = cur; h = cells[0]?.offsetHeight || h; box.scrollTop = clamp(list.indexOf(cur)) * h; paint();
  };
  return {
    box, cur: () => chosen!,
    set(l, cur, wait = false) { if (wait && turning) { later = [l, cur]; return; } turning = held = false; later = null; put(l, cur); },
    spin(to, ms = 900) {
      const from = box.scrollTop, top = clamp(list.indexOf(to)) * h, me = ++busy, t0 = performance.now(); clearTimeout(rest);
      return new Promise(done => {
        const end = () => { box.style.scrollSnapType = ""; box.scrollTop = top; if (busy === me) { busy = 0; chosen = to; } paint(); done(); };
        if (calm() || Math.abs(top - from) < 2) { end(); return; } box.style.scrollSnapType = "none";
        const go = (now: number) => { if (busy !== me) { box.style.scrollSnapType = ""; done(); return; } const u = Math.min(1, (now - t0) / ms), k = 1 - (1 - u) ** 4; box.scrollTop = from + (top - from) * k; if (u < 1) requestAnimationFrame(go); else end(); };
        requestAnimationFrame(go); setTimeout(() => { if (busy === me) end(); }, ms + 400);   // écran endormi : la roue arrive quand même
      });
    }
  };
}
