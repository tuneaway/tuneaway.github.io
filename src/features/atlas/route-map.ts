/* =====================================================================
   LA CARTE D'UN VOL (30/12) : la carte à plat du Défi, une pochette au-dessus de chaque ville, un trait d'une escale à l'autre.
   L'avion fait le trajet une fois, quand l'itinéraire arrive. Le globe n'est pas touché.
   ===================================================================== */
import {geoPath} from "d3-geo";
import {BOTTOM, MAP_W, TOP, loadFeats, proj, svg} from "../quiz/map";
import {ICON, cover, el} from "../../core/dom";
import type {Album} from "../../core/types";

export interface Leg { ll: [number, number]; y: number | string; al: Album }
type Pt = [number, number];
/** côté d'une pochette sur la carte, et hauteur de sa tige */
const PIN = 48, STEM = 11;

/** cadrage : toutes les villes, avec la place des pochettes au-dessus ; jamais plus loin que le monde, jamais plus près qu'un continent (k = pixels par unité de carte) */
export function frame(pts: Pt[], w: number, h: number) {
  const far = Math.max(w / MAP_W, h / (BOTTOM - TOP)), X = pts.map(p => p[0]), Y = pts.map(p => p[1]);
  const x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y);
  const k = Math.max(far, Math.min(far * 3, (w - PIN * 1.8) / (x1 - x0 || 1), (h - PIN * 2.5) / (y1 - y0 || 1)));
  const keep = (mid: number, size: number, a: number, b: number) => Math.max(a + size / 2, Math.min(b - size / 2, mid));
  return {k, x: w / 2 - keep((x0 + x1) / 2, w / k, 0, MAP_W) * k, y: h / 2 - keep((y0 + y1) / 2 - PIN * .7 / k, h / k, TOP, BOTTOM) * k};
}
/** deux villes voisines : leurs pochettes s'écartent au lieu de se recouvrir, sans sortir de la carte */
export function spread(pts: Pt[], w: number, gap = PIN + 8): Pt[] {
  const Q = pts.map(p => [...p] as Pt), edge = (x: number) => Math.max(gap / 2, Math.min(w - gap / 2, x));
  for (let n = 0; n < 40; n++) {
    Q.forEach((a, i) => Q.slice(0, i).forEach(b => {
      const dx = a[0] - b[0]; if (Math.abs(dx) >= gap || Math.abs(a[1] - b[1]) >= gap) return;
      const s = (gap - Math.abs(dx)) / 2 * (dx < 0 ? -1 : 1); a[0] += s; b[0] -= s;
    }));
    Q.forEach(q => { q[0] = edge(q[0]); });
  }
  return Q;
}

export function routeMap() {
  const box = el("div", "rm"), s = svg("svg", {"aria-hidden": "true"}), world = svg("g", {class: "rm-world"}), land = svg("path", {}), way = svg("path", {class: "rm-way", pathLength: "1"}), stems = svg("path", {class: "rm-stem"}), dots = svg("g", {class: "rm-dots"});
  const pins = el("div", "rm-pins"), fly = el("i", "rm-fly"); fly.innerHTML = ICON.plane;
  world.appendChild(land); s.append(world, way, stems, dots); box.append(s, pins);
  void loadFeats().then(L => { const p = geoPath(proj); land.setAttribute("d", L.filter(f => Number(f.id) !== 10).map(f => p(f as never) || "").join("")); }, () => { /* sans la carte : les pochettes et le trait suffisent */ });
  let legs: Leg[] = [], seen = "";
  const draw = (moving: boolean) => {
    const w = box.clientWidth || 350, h = box.clientHeight || 236, P = legs.map(l => proj(l.ll)! as Pt), f = frame(P.length ? P : [[MAP_W / 2, -60]], w, h), k = P.length ? f.k : Math.max(w / MAP_W, h / (BOTTOM - TOP));
    s.setAttribute("viewBox", `0 0 ${w} ${h}`); world.style.transform = `translate(${f.x}px,${f.y}px) scale(${k})`;
    if (!P.length) return;
    const at = P.map(([x, y]) => [x * f.k + f.x, y * f.k + f.y] as Pt), up = spread(at, w), n = (v: number) => v.toFixed(1);
    const d = at.map(([x, y], i) => { if (!i) return `M${n(x)} ${n(y)}`; const [a, b] = at[i - 1]; return `Q${n((a + x) / 2)} ${n((b + y) / 2 - Math.max(16, Math.hypot(x - a, y - b) * .3))} ${n(x)} ${n(y)}`; }).join("");
    way.setAttribute("d", d); stems.setAttribute("d", at.map(([x, y], i) => `M${n(x)} ${n(y)}L${n(up[i][0])} ${n(y - STEM - 2)}`).join(""));
    dots.textContent = ""; at.forEach(([x, y]) => dots.appendChild(svg("circle", {cx: n(x), cy: n(y), r: "4.5"})));
    pins.textContent = ""; box.classList.toggle("still", !moving);
    legs.forEach((l, i) => { const c = el("div", "rm-pin"); c.style.left = n(up[i][0]) + "px"; c.style.top = n(at[i][1] - STEM) + "px"; c.style.setProperty("--d", (legs.length > 1 ? .1 + i / (legs.length - 1) * 1.15 : 0) + "s"); c.append(cover(l.al), el("b", "", String(l.y))); pins.appendChild(c); });
    if (moving && at.length > 1) { fly.style.setProperty("offset-path", `path("${d}")`); pins.appendChild(fly); }
  };
  if (typeof ResizeObserver === "function") new ResizeObserver(() => { const n = box.clientWidth + "x" + box.clientHeight; if (n !== seen && box.clientWidth) { const first = !seen; seen = n; draw(first && legs.length > 0); } }).observe(box);
  draw(false);
  /** l'itinéraire ; moving : l'avion fait le trajet (pas quand on retire une escale) */
  return {el: box, set(L: Leg[], moving: boolean) { legs = L.slice(); draw(moving); }};
}
