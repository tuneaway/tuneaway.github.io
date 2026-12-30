/** Les planches : chaque disque vu par la tranche, de la couleur de sa pochette. Un appui, ou le doigt qui glisse, tire un disque. */
import {btn, el} from "../../core/dom";
import type {Album} from "../../core/types";
import {readTint, textOn} from "../bac/tint";
import {calm} from "../racines/disc";
import {arrange, planks, type Order, type Rec} from "./soir";
import {tintOf} from "./mine";

export const DIV = 24; const READ = 8, hash = (s: string) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 9973; return h; };
/** une tranche noire sur fond noir ne se verrait pas : elle garde sa teinte, juste assez éclaircie */
export function seen(c: string): string { const v = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), m = Math.max(...v); if (!(m < 72)) return c; const k = 72 - m; return "#" + v.map(x => Math.min(255, Math.round(x + k * (m ? .45 + .55 * x / m : 1))).toString(16).padStart(2, "0")).join(""); }
/** l'épaisseur et la hauteur changent un peu d'un disque à l'autre : c'est ce qui fait une vraie étagère */
export const thick = (r: Rec) => 15 + hash(r.k) % 6, tall = (r: Rec) => 128 - hash(r.k + "h") % 7;
export interface Planks { box: HTMLElement; set(L: Rec<Album>[], order: Order, fly?: boolean): void; hold(k: string | null, show?: boolean): void; end(): void }
export function planksOf(o: {label(order: Order, key: string): string; pick?(r: Rec<Album>): void; out?(r: Rec<Album>): boolean; lines?: number}): Planks {
  const box = el("div", "eg-shelf" + (o.pick ? "" : " still")); let at = new Map<string, HTMLElement>(), recs = new Map<string, Rec<Album>>(), list: Rec<Album>[] = [], order: Order = "color", W = 0, held: string | null = null, turn = 0, dead = false;
  const dye = (n: HTMLElement, c0: string) => { const c = seen(c0); n.style.setProperty("--c", c); n.style.setProperty("--t", textOn(c)); };
  const spine = (r: Rec<Album>) => {
    const n = o.pick ? btn("eg-s", null) : el("i", "eg-s"), w = thick(r); n.style.cssText = `--w:${w}px;--h:${tall(r)}px`; dye(n, tintOf(r)); n.append(el("b", "", r.al.a), " " + r.al.t);
    if (o.pick) { n.dataset.k = r.k; n.setAttribute("aria-label", r.al.t + ", " + r.al.a); } if (o.out?.(r)) n.classList.add("out"); if (r.k === held) n.classList.add("on"); at.set(r.k, n); return n;
  };
  const draw = (fly: boolean) => {
    W = box.clientWidth; if (!W) return; const was = fly && !calm() ? new Map([...at].map(([k, n]) => [k, n.getBoundingClientRect()])) : null, pad = parseFloat(getComputedStyle(box).getPropertyValue("--pad")) || 0; at = new Map(); recs = new Map(list.map(r => [r.k, r]));
    let rows = planks(arrange(list, order, tintOf), W - pad * 2, thick, DIV); if (o.lines) rows = rows.slice(0, o.lines);
    box.replaceChildren(...rows.map(row => { const p = el("div", "eg-row"); row.forEach(x => p.appendChild("k" in x ? spine(x) : el("i", "eg-div", o.label(order, x.key)))); return p; }));
    if (!was) return; const vh = innerHeight; at.forEach((n, k) => { const a = was.get(k), b = n.getBoundingClientRect(); if (!a || !n.animate || a.bottom < 0 && b.bottom < 0 || a.top > vh && b.top > vh) return; const dx = a.left - b.left, dy = a.top - b.top; if (!dx && !dy) return;
      n.animate([{transform: `translate(${dx}px,${dy}px)`}, {transform: "translate(0,0)"}], {duration: 560, delay: Math.max(0, b.left / W * 130), easing: "cubic-bezier(.3,.9,.3,1)", fill: "backwards", composite: "add"}); });
  };
  /* la couleur de chaque pochette : lue une fois, gardée ; quand toutes sont là, l'étagère se range pour de bon */
  const tints = async () => { const me = ++turn, L = [...at.keys()].map(k => recs.get(k)!); let i = 0, news = false; await Promise.all(Array.from({length: READ}, async () => { while (i < L.length) { const r = L[i++], was = tintOf(r), c = await readTint(r.al); if (dead || me !== turn) return; if (c && c !== was) { news = true; const n = at.get(r.k); if (n) dye(n, c); } } })); if (news && !dead && me === turn && order === "color") draw(true); };
  const hold = (k: string | null, show = false) => { if (held) at.get(held)?.classList.remove("on"); held = k; const n = k ? at.get(k) : null; n?.classList.add("on"); if (n && show) { const s = n.closest<HTMLElement>(".eg-body"), r = n.getBoundingClientRect(); if (s && (r.top < 90 || r.bottom > innerHeight - 110)) s.scrollBy({top: r.top - innerHeight * .45, behavior: calm() ? "auto" : "smooth"}); } };
  if (o.pick) {
    /* le doigt : glisser sur les tranches les tire une à une ; un geste vertical reste celui de la page (touch-action) */
    const pick = (n: Element | null | undefined) => { const k = n?.closest<HTMLElement>(".eg-s")?.dataset.k; if (!k || k === held) return; hold(k); o.pick!(recs.get(k)!); try { navigator.vibrate?.(3); } catch { /* iPhone */ } };
    let down: {x: number; y: number; id: number} | null = null, slid = false; const lift = () => { down = null; };
    box.addEventListener("pointerdown", e => { if (!e.isPrimary || e.button) return; down = {x: e.clientX, y: e.clientY, id: e.pointerId}; slid = false; });
    box.addEventListener("pointermove", e => { if (!down || e.pointerId !== down.id) return; if (!slid) { if (Math.hypot(e.clientX - down.x, e.clientY - down.y) < 8) return; slid = true; try { box.setPointerCapture(e.pointerId); } catch { /* déjà relâché */ } }
      const row = document.elementFromPoint(e.clientX, e.clientY)?.closest(".eg-row"); if (row) pick([...row.querySelectorAll(".eg-s")].find(n => { const r = n.getBoundingClientRect(); return e.clientX >= r.left && e.clientX < r.right; })); });
    ["pointerup", "pointercancel"].forEach(x => box.addEventListener(x, lift));
    box.addEventListener("click", e => { if (slid) { slid = false; return; } const n = (e.target as Element).closest<HTMLElement>(".eg-s"); if (n && n.dataset.k === held) { o.pick!(recs.get(held!)!); return; } pick(n); });
  }
  const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => { if (box.clientWidth && Math.abs(box.clientWidth - W) > .5) { draw(false); void tints(); } }); ro?.observe(box);
  return {box, set(L, ord, fly = false) { list = L; order = ord; draw(fly); void tints(); }, hold, end() { dead = true; ro?.disconnect(); }};
}
