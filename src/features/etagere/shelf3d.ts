/* =====================================================================
   LE RAYON EN RELIEF : les disques debout, serrés, de trois quarts ; on voit leur tranche et leur épaisseur. Le doigt les fait défiler,
   celui du milieu pivote de face et le vinyle sort de sa pochette. Le défilement est celui du téléphone ; ici on ne fait que placer les disques.
   Treize disques au plus sont dessinés, quelle que soit la taille de la collection.
   ===================================================================== */
import {cover, el} from "../../core/dom";
import type {Album} from "../../core/types";
import {dragScroll, glide} from "../../shared/drag";
import {readTint, textOn} from "../bac/tint";
import {calm} from "../genres/disc";
import {myCover} from "../shop/rows";
import {tintOf} from "./mine";
import type {Rec} from "./soir";
import type {VinylStyle} from "../platine/vinyl-style";
import {tintDisc} from "../platine/pressing";

/** l'angle d'un disque rangé ; combien de disques de chaque côté */
export const TURN = 68, SPAN = 6;
const ease = (u: number) => u * u * (3 - 2 * u);
export interface Pose { x: number; z: number; r: number; /** 0 = de face, 1 = rangé */ k: number }
/** où se tient un disque, selon sa distance à celui de devant (pur : testé) */
export function pose(d: number, s: number): Pose {
  const a = Math.abs(d), g = Math.sign(d), k = ease(Math.min(1, a)), m = 4 * k * (1 - k);   // m : à mi-chemin, on s'écarte un peu et on pivote un peu plus tôt, pour que celui qui part et celui qui arrive ne se touchent jamais
  return {x: g * (k * s * .61 + m * s * .12 + Math.max(0, a - 1) * s * .15), z: -k * s * .40, r: -g * (k + m * .18) * TURN, k};
}
/** quel disque est sous ce point ? x = distance au milieu, en pixels (pur : testé) */
export function under(x: number, s: number): number { const a = Math.abs(x); return a < s * .47 ? 0 : Math.sign(x) * (1 + Math.max(0, Math.floor((a - s * .70) / (s * .134)))); }

export interface Shelf3D { box: HTMLElement; set(list: Rec<Album>[], at?: string | null): void; /** amène un disque devant */ to(k: string, ms?: number): Promise<void>; front(): Rec<Album> | null; /** le disque de devant joue : il tourne */ spin(on: boolean): void; /** la couleur d'une édition vient d'arriver */ tint(): void; end(): void }
interface Opts { label: string; /** la matière de ce vinyle, si son édition n'est pas noire */ press?(r: Rec<Album>): VinylStyle | null; /** un autre disque arrive devant (pendant qu'on défile) */ pass(r: Rec<Album>): void; /** on s'est arrêté dessus */ rest(r: Rec<Album>): void; tap(r: Rec<Album>): void }
interface Node { root: HTMLElement; art: HTMLElement; vinyl: HTMLElement; shade: HTMLElement; spines: HTMLElement[]; i: number }

export function shelf3d(o: Opts): Shelf3D {
  const box = el("div", "e3"), stage = el("div", "e3-stage"), rail = el("div", "e3-rail"), ink = el("div", "e3-ink"); rail.appendChild(ink); box.append(el("i", "e3-floor"), stage, rail);
  rail.tabIndex = 0; rail.setAttribute("role", "slider"); rail.setAttribute("aria-label", o.label); rail.setAttribute("aria-valuemin", "1");
  let list: Rec<Album>[] = [], step = 1, s = 200, now = -1, raf = 0, dead = false, held = false, moves = 0, still: ReturnType<typeof setTimeout> | undefined; const pool: Node[] = [], arts = new Map<string, HTMLElement>(), sharp = new Set<string>();
  const last = () => list.length - 1, pos = () => Math.max(0, Math.min(last(), rail.scrollLeft / step));
  /* une boîte de carton : devant, deux tranches, le dessus ; le vinyle est derrière la pochette */
  const make = (): Node => {
    const root = el("div", "e3-d"), art = el("div", "e3-f"), vinyl = el("i", "e3-v"), shade = el("i", "e3-sh"), spines = [el("i", "e3-l"), el("i", "e3-r")]; vinyl.appendChild(el("i")); root.append(vinyl, art, ...spines, el("i", "e3-t"), shade); stage.appendChild(root); return {root, art, vinyl, shade, spines, i: -1};
  };
  const dye = (n: Node, c: string) => { n.root.style.setProperty("--c", c); n.root.style.setProperty("--t", textOn(c)); };
  const press = (n: Node) => { const s = o.press?.(list[n.i]) || null, k = s ? JSON.stringify(s) : ""; if ((n.vinyl.dataset.k || "") === k) return; n.vinyl.dataset.k = k; n.vinyl.classList.toggle("ink", !!s); n.vinyl.replaceChildren(); if (s) tintDisc(n.vinyl, s); n.vinyl.appendChild(el("i")); };
  const dress = (n: Node, i: number) => {
    n.i = i; const r = list[i]; let a = arts.get(r.k); if (!a) { a = myCover(r.al); arts.set(r.k, a); } n.art.replaceChildren(a); dye(n, tintOf(r)); void readTint(r.al).then(c => { if (c && n.i === i && list[i] === r) dye(n, c); });
    press(n); n.spines.forEach(x => { x.replaceChildren(el("b", "", r.al.a), document.createTextNode(r.al.t)); });
  };
  /** arrivé devant, la pochette devient nette */
  const sharpen = (r: Rec<Album>) => { if (sharp.has(r.k) || !r.al.cover) return; sharp.add(r.k); const big = cover(r.al, true), im = big.querySelector("img"); if (!im) return; im.loading = "eager"; im.addEventListener("load", () => { if (dead) return; const old = arts.get(r.k); arts.set(r.k, big); old?.replaceWith(big); }, {once: true}); };
  const paint = () => {
    raf = 0; if (dead || !list.length || !box.clientWidth) return; const p = pos(), mid = Math.round(p), from = Math.max(0, mid - SPAN), to = Math.min(last(), mid + SPAN), free = pool.filter(n => n.i < from || n.i > to);
    for (let i = from; i <= to; i++) {
      let n = pool.find(x => x.i === i); if (!n) { n = free.pop() || (() => { const x = make(); pool.push(x); return x; })(); dress(n, i); }
      const d = i - p, q = pose(d, s), out = Math.max(0, 1 - Math.abs(d) * 2.4); n.root.hidden = false; n.root.style.transform = `translate3d(${q.x.toFixed(1)}px,0,${q.z.toFixed(1)}px) rotateY(${q.r.toFixed(2)}deg)`; n.root.style.zIndex = String(60 - Math.abs(i - mid));
      n.shade.style.opacity = (q.k * (.16 + Math.min(.44, Math.max(0, Math.abs(d) - 1) * .09))).toFixed(3); n.vinyl.style.transform = `translate3d(${(ease(out) * s * .14).toFixed(1)}px,0,-1px)`; n.vinyl.style.visibility = out ? "" : "hidden"; n.root.classList.toggle("front", i === mid);
    }
    free.forEach(n => { n.root.hidden = true; });
    if (mid !== now) { now = mid; const r = list[mid]; rail.setAttribute("aria-valuenow", String(mid + 1)); rail.setAttribute("aria-valuetext", r.al.t + ", " + r.al.a); if (held) try { navigator.vibrate?.(4); } catch (e) { /* iPhone */ } o.pass(r); }
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(paint); }, settled = () => { clearTimeout(still); still = setTimeout(() => { still = undefined; if (dead || held || !list[now]) return; sharpen(list[now]); o.rest(list[now]); }, 170); };
  rail.addEventListener("scroll", () => { ask(); settled(); }, {passive: true});
  /* la fin de l'appui s'écoute sur ce qu'on a touché : si le rayon est refait entre-temps, il est seul à la recevoir */
  rail.addEventListener("touchstart", e => { held = true; moves++; const n = e.target!, up = () => { for (const t of ["touchend", "touchcancel"]) n.removeEventListener(t, up); held = false; settled(); }; for (const t of ["touchend", "touchcancel"]) n.addEventListener(t, up, {passive: true}); }, {passive: true});
  const go = (i: number, smooth = true) => { moves++; rail.scrollTo({left: Math.max(0, Math.min(last(), i)) * step, behavior: smooth && !calm() ? "smooth" : "auto"}); };
  rail.addEventListener("click", e => { const b = rail.getBoundingClientRect(), k = under((e.clientX - b.left - b.width / 2) / (b.width / rail.offsetWidth || 1), s); if (!k) { const r = list[Math.round(pos())]; if (r) o.tap(r); } else go(Math.round(pos()) + k); });
  rail.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); const r = list[now]; if (r) o.tap(r); return; } const n = ({ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 6, PageDown: -6, Home: -9999, End: 9999} as Record<string, number>)[e.key]; if (!n) return; e.preventDefault(); e.stopPropagation(); go(Math.round(pos()) + n); });
  dragScroll(rail, {start: () => { held = true; moves++; }, end: () => { held = false; go(Math.round(pos())); settled(); }});
  const measure = () => { if (dead || !box.clientWidth || !list.length) return; const i = Math.max(0, now < 0 ? 0 : now); step = (ink.firstElementChild as HTMLElement | null)?.offsetWidth || step; s = parseFloat(getComputedStyle(stage).height) || s; rail.scrollLeft = i * step; ask(); settled(); };   // sans défilement (un seul disque), personne d'autre ne dirait qu'on est arrêté dessus
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null; ro?.observe(box);
  return {
    box, front: () => list[now] || null, spin(on) { box.classList.toggle("playing", on); }, tint() { pool.forEach(n => { if (n.i >= 0 && list[n.i]) press(n); }); },
    set(l, at) {
      /* refait pendant qu'on le fait défiler (un prix arrive, un cœur part) : on reste sur le disque qu'on regarde */
      const seen = (held || still) && list[now] ? l.findIndex(r => r.k === list[now].k) : -1, had = seen >= 0 ? seen : l.findIndex(r => r.k === at); list = l; const i = had >= 0 ? had : Math.min(3, Math.floor(l.length / 2));   // jamais tout au bout : on voit des disques des deux côtés
      rail.setAttribute("aria-valuemax", String(l.length)); ink.replaceChildren(...l.map(() => el("i"))); pool.forEach(n => { n.i = -1; n.root.hidden = true; }); now = -1; box.classList.toggle("alone", l.length < 2);
      if (!box.clientWidth) { now = i; return; } step = (ink.firstElementChild as HTMLElement | null)?.offsetWidth || step; s = parseFloat(getComputedStyle(stage).height) || s; rail.scrollLeft = i * step; paint(); settled();
    },
    async to(k, ms = 1500) { const i = list.findIndex(r => r.k === k); if (i < 0) return; const me = ++moves; await glide(rail, i * step, calm() ? 0 : ms, () => !dead && me === moves); if (!dead) { cancelAnimationFrame(raf); paint(); } },   // sans animation, le disque de devant est déjà le bon quand on répond
    end() { dead = true; cancelAnimationFrame(raf); clearTimeout(still); ro?.disconnect(); }
  };
}
