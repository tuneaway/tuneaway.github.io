/* =====================================================================
   L'ENFILADE : le haut du musée. Les grands parcours sont des toiles accrochées dans un couloir ; celle du fond est de face, sous sa lampe, les autres filent sur les murs.
   Le doigt les fait défiler (défilement natif du téléphone) ; ici on ne fait que placer les toiles. Elles gardent toutes la même hauteur, chacune sa largeur.
   ===================================================================== */
import {el} from "../../core/dom";
import {dragScroll} from "../../shared/drag";
import {calm} from "../genres/disc";

/** l'angle d'une toile sur le mur ; combien de toiles de chaque côté sur un téléphone (un écran large en demande plus) */
export const TURN = 57, SIDE = 4;
const ease = (u: number) => u * u * (3 - 2 * u), RAD = Math.PI / 180;
export interface Hung { i: number; x: number; z: number; r: number; /** 0 = de face, 1 = sur le mur */ k: number }
/** où sont les toiles quand on est à `p` (2,5 = entre la troisième et la quatrième). Chacune commence là où la précédente finit : elles ne peuvent pas se traverser (pur : testé) */
export function hang(p: number, wide: number[], h: number, side = SIDE): Hung[] {
  const at = Math.min(Math.floor(p), wide.length - 1), from = Math.max(0, at - side), to = Math.min(wide.length - 1, at + 1 + side), out: Hung[] = []; let edge = 0;
  for (let i = from; i <= to; i++) {
    const d = i - p, k = ease(Math.min(1, Math.abs(d))), r = -Math.sign(d) * k * TURN, half = wide[i] / 2 * Math.cos(r * RAD); if (i > from) edge += half + h * .05;
    out.push({i, x: edge, z: -k * h * .1, r, k}); edge += half;
  }
  const a = out.find(o => o.i === at)!, b = out.find(o => o.i === at + 1), mid = a.x + (p - at) * ((b?.x ?? a.x) - a.x); out.forEach(o => { o.x -= mid; }); return out;
}

export interface Work { id: string; name: string; /** largeur ÷ hauteur de l'image */ ratio: number; color: string }
interface Opts { label: string; list: Work[]; at: string; /** l'image d'une toile ; big = elle est de face, il la faut nette */ image(i: number, big: boolean): HTMLElement; /** une autre toile arrive de face */ pass(i: number): void; /** on s'est arrêté devant */ rest(i: number): void; open(i: number): void }
interface Node { root: HTMLElement; art: HTMLElement; shade: HTMLElement; big: boolean }

export function enfilade({list, ...o}: Opts) {
  const box = el("div", "mu-enf"), stage = el("div", "mu-enf-s"), rail = el("div", "mu-enf-r"), ink = el("div", "mu-enf-i"), nodes = new Map<number, Node>(), last = list.length - 1; ink.append(...list.map(() => el("i"))); rail.appendChild(ink); box.append(stage, rail);
  rail.tabIndex = 0; rail.setAttribute("role", "slider"); rail.setAttribute("aria-label", o.label); rail.setAttribute("aria-valuemin", "1"); rail.setAttribute("aria-valuemax", String(list.length));
  let now = Math.max(0, list.findIndex(w => w.id === o.at)), wide: number[] = [], h = 0, side = SIDE, step = 1, raf = 0, dead = false, held = false, still: ReturnType<typeof setTimeout> | undefined, shown: Hung[] = [];
  const pos = () => Math.max(0, Math.min(last, rail.scrollLeft / step));
  /** la toile : l'image, l'épaisseur du châssis à gauche et à droite, l'ombre du mur, son reflet au sol */
  const make = (i: number): Node => {
    const root = el("div", "mu-toile"), art = el("div", "mu-toile-f"), shade = el("i", "mu-toile-o"); root.style.setProperty("--f", list[i].color); root.style.width = wide[i] + "px"; art.appendChild(o.image(i, false)); root.append(art, el("i", "mu-toile-g"), el("i", "mu-toile-d"), shade); stage.appendChild(root);
    const n = {root, art, shade, big: false}; nodes.set(i, n); return n;
  };
  const paint = () => {
    raf = 0; if (dead || !h) return; const p = pos(), mid = Math.round(p); shown = hang(p, wide, h, side); nodes.forEach((n, i) => { if (!shown.some(s => s.i === i)) { n.root.hidden = true; n.root.classList.remove("front"); } });
    shown.forEach(s => { const n = nodes.get(s.i) || make(s.i); n.root.hidden = false; n.root.style.transform = `translate3d(${(s.x - wide[s.i] / 2).toFixed(1)}px,0,${s.z.toFixed(1)}px) rotateY(${s.r.toFixed(2)}deg)`; n.shade.style.opacity = (s.k * .34).toFixed(3); n.root.classList.toggle("front", s.i === mid); });
    if (mid !== now) { now = mid; say(); if (held) try { navigator.vibrate?.(4); } catch { /* iPhone */ } o.pass(mid); }
  };
  const say = () => { rail.setAttribute("aria-valuenow", String(now + 1)); rail.setAttribute("aria-valuetext", list[now].name); }, ask = () => { if (!raf) raf = requestAnimationFrame(paint); };
  /** arrivé devant une toile, son image devient nette */
  const sharpen = (n: Node, i: number) => { if (n.big) return; n.big = true; const im = o.image(i, true); im.classList.add("net"); n.art.appendChild(im); };
  const settled = () => { clearTimeout(still); still = setTimeout(() => { const n = nodes.get(now); if (dead || held || !n) return; sharpen(n, now); o.rest(now); }, 170); };
  const go = (i: number) => rail.scrollTo({left: Math.max(0, Math.min(last, i)) * step, behavior: calm() ? "auto" : "smooth"});
  rail.addEventListener("scroll", () => { ask(); settled(); }, {passive: true});
  rail.addEventListener("touchstart", () => { held = true; }, {passive: true}); for (const t of ["touchend", "touchcancel"]) rail.addEventListener(t, () => { held = false; settled(); }, {passive: true});
  /* on touche une toile sur le mur : on va devant ; celle de face : on entre */
  rail.addEventListener("click", e => {
    const hit = shown.map(s => ({i: s.i, b: nodes.get(s.i)!.root.getBoundingClientRect()})).filter(x => e.clientX >= x.b.left - 6 && e.clientX <= x.b.right + 6).sort((a, b) => Math.abs(a.i - now) - Math.abs(b.i - now))[0]; if (!hit) return; if (hit.i === now) o.open(now); else go(hit.i);
  });
  rail.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); o.open(now); return; } const n = ({ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 5, PageDown: -5, Home: -999, End: 999} as Record<string, number>)[e.key]; if (!n) return; e.preventDefault(); e.stopPropagation(); go(Math.round(pos()) + n); });
  dragScroll(rail, {start: () => { held = true; }, end: () => { held = false; go(Math.round(pos())); settled(); }});
  const measure = () => {
    const y = stage.clientHeight; if (dead || !y) return; h = y; side = Math.max(SIDE, Math.min(10, Math.ceil(box.clientWidth / 2 / (h * .58)))); wide = list.map(w => Math.round(h * Math.max(.74, Math.min(1, w.ratio)))); nodes.forEach((n, i) => { n.root.style.width = wide[i] + "px"; });
    step = parseFloat(getComputedStyle(ink.firstElementChild!).width) || step;   // la vraie largeur, avec ses décimales : arrondie, la cinquantième toile arrêterait de travers
    rail.scrollLeft = now * step; paint(); settled();
  };
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null; ro?.observe(box); say();
  return {box, measure, end() { dead = true; cancelAnimationFrame(raf); clearTimeout(still); ro?.disconnect(); }};
}
