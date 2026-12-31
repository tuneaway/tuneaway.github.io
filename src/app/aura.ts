/* =====================================================================
   LA LUMIÈRE DU DISQUE. Le fond de l'appli prend les couleurs de la pochette qu'on a devant soi, puis retombe dans le noir.
   · Chaque écran dit quel disque l'éclaire (light) ; la coque montre la lumière de l'écran ouvert (showLight).
   · On lit une miniature (32 px) de la pochette, on garde 16 couleurs, et on peint un champ très doux dans une petite toile.
   · Clarté plafonnée : le texte blanc posé dessus reste toujours lisible (testé). Aucun filtre CSS en direct : rien ne rame.
   ===================================================================== */
import {thumbOf} from "../features/bac/tint";
import type {Album} from "../core/types";

type RGB = [number, number, number];
type Grid = RGB[];                       // 4 × 4 couleurs, en lumière linéaire
const N = 4, W = 96, H = 208;

/** plafond de clarté (luminance relative) du fond : garde le texte secondaire (blanc à 72 %) au-dessus de 4,5:1 */
export const LIGHT_MAX = .08;
const lin = (v: number) => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
const srgb = (v: number) => 255 * (v <= .0031308 ? v * 12.92 : 1.055 * Math.max(0, v) ** (1 / 2.4) - .055);
const lum = (c: RGB) => .2126 * c[0] + .7152 * c[1] + .0722 * c[2];

/** 16 couleurs d'une pochette : les pixels vifs comptent plus, la saturation est poussée, la clarté est bornée */
export function gridOf(px: ArrayLike<number>, w: number, h: number): Grid {
  const out: Grid = [];
  for (let gy = 0; gy < N; gy++) for (let gx = 0; gx < N; gx++) {
    let r = 0, g = 0, b = 0, k = 0;
    for (let y = Math.floor(gy * h / N); y < (gy + 1) * h / N; y++) for (let x = Math.floor(gx * w / N); x < (gx + 1) * w / N; x++) {
      const i = (y * w + x) * 4, R = px[i], G = px[i + 1], B = px[i + 2], mx = Math.max(R, G, B), mn = Math.min(R, G, B);
      const s = mx ? (mx - mn) / mx : 0, q = .12 + s * s * 3 * Math.min(1, mx / 110);
      r += lin(R) * q; g += lin(G) * q; b += lin(B) * q; k += q;
    }
    out.push(bound([r / (k || 1), g / (k || 1), b / (k || 1)]));
  }
  return out;
}
/** couleur poussée (saturation), ramenée entre un plancher et le plafond de clarté */
export function bound(c: RGB, max = LIGHT_MAX): RGB {
  const L = lum(c); let o = c.map(v => Math.max(0, L + (v - L) * 1.6)) as RGB;
  const l = lum(o) || 1e-4, to = Math.min(max, Math.max(l, Math.min(.016, l * 5)));
  o = o.map(v => v * to / l) as RGB; const top = Math.max(...o);
  return top > .34 ? o.map(v => v * .34 / top) as RGB : o;      // un bleu ou un rouge pur ne devient pas fluo
}
/** d'où vient la lumière, écran par écran : hauteur du foyer (0 = haut), portée vers le bas, force */
const SPOT: Record<string, [y: number, reach: number, k: number]> = {bac: [.40, .92, 1], deck: [.26, .86, 1], shop: [.02, .62, .92], comm: [.30, .84, .85], coll: [.02, .60, .85], prof: [.10, .60, .95],
  recap: [.20, .88, 1], tq: [.24, .84, 1], quiz: [.30, .90, 1], poster: [.16, 1.12, 1], musee: [.26, .95, 1], page: [.46, .94, 1], alb: [.30, 1.1, 1]};

/** peint le champ dans un tableau RGBA de w × h */
export function field(g: Grid, out: Uint8ClampedArray, w: number, h: number, view = "deck") {
  const [cy, reach, k] = SPOT[view] || SPOT.deck, S = .30, gx: number[][] = [];
  for (let x = 0; x < w; x++) { const u = x / (w - 1), a = Array.from({length: N}, (_, i) => Math.exp(-(((i + .5) / N - u) ** 2) / (2 * S * S))), t = a.reduce((p, q) => p + q); gx.push(a.map(v => v / t)); }
  for (let y = 0; y < h; y++) {
    const v = y / (h - 1), m = Math.max(0, Math.min(1, (v - (cy - .34)) / .68)), a = Array.from({length: N}, (_, j) => Math.exp(-(((j + .5) / N - m) ** 2) / (2 * S * S))), t = a.reduce((p, q) => p + q);
    const row: RGB[] = Array.from({length: N}, (_, i) => { const c: RGB = [0, 0, 0]; for (let j = 0; j < N; j++) for (let z = 0; z < 3; z++) c[z] += g[j * N + i][z] * a[j] / t; return c; });
    /* la lumière tombe : pleine autour du foyer, nulle à « reach » ; un peu moins forte tout en haut quand le foyer est plus bas */
    const d = v > cy ? (v - cy) / Math.max(.01, reach - cy) : (cy - v) / Math.max(.01, cy) * .52, f = d >= 1 ? 0 : (1 - d * d) ** 2 * k;
    for (let x = 0; x < w; x++) {
      const e = 1 - .34 * (x / (w - 1) * 2 - 1) ** 2, i = (y * w + x) * 4, n = (((x * 73 + y * 151) % 97) / 97 - .5) * 1.7;   // grain d'un demi-ton : pas de marches dans le dégradé
      for (let z = 0; z < 3; z++) { let c = 0; for (let q = 0; q < N; q++) c += row[q][z] * gx[x][q]; const s = srgb(c * f * e); out[i + z] = s < .8 ? s : s + n; }
      out[i + 3] = 255;
    }
  }
}

/* ---------- clarté d'une pochette : le verre posé dessus en tient compte (app/dock.ts) ---------- */
const clear = new Map<string, number>();
/** clarté moyenne de pixels RGBA : 0 = noir, 1 = blanc */
export function clarity(px: ArrayLike<number>): number { let s = 0, n = 0; for (let i = 0; i + 3 < px.length; i += 4) { s += lum([lin(px[i]), lin(px[i + 1]), lin(px[i + 2])]); n++; } return n ? s / n : 0; }
/** clarté d'une pochette déjà lue ; sinon null, on la lit, et `then` est appelé quand la réponse est là (illisible : on la suppose plutôt claire) */
export function clarityOf(url: string, then: () => void): number | null {
  if (!url) return 0; const k = clear.get(url); if (k !== undefined) return k;
  void readGrid(url).then(() => { if (!clear.has(url)) keepClear(url, .4); then(); }); return null;
}
function keepClear(url: string, v: number) { if (clear.size > 600) clear.delete(clear.keys().next().value!); clear.set(url, v); }

/* ---------- lecture des pochettes ---------- */
const grids = new Map<string, Promise<Grid | null>>();
function readGrid(url: string): Promise<Grid | null> {
  const known = grids.get(url); if (known) return known;
  const p = new Promise<Grid | null>(res => {
    const im = new Image(); im.crossOrigin = "anonymous"; im.decoding = "async"; const to = setTimeout(() => res(null), 8000);
    im.onload = () => { clearTimeout(to); try { const c = document.createElement("canvas"); c.width = c.height = 32; const x = c.getContext("2d", {willReadFrequently: true}); if (!x) { res(null); return; } x.drawImage(im, 0, 0, 32, 32); const d = x.getImageData(0, 0, 32, 32).data; keepClear(url, clarity(d)); res(gridOf(d, 32, 32)); } catch (e) { res(null); } };
    im.onerror = () => { clearTimeout(to); res(null); };
    if (/wikimedia\.org/.test(url)) im.referrerPolicy = "no-referrer";      // comme les images du Musée : la même demande, déjà en mémoire
    im.src = thumbOf(url);
  });
  if (grids.size > 80) grids.delete(grids.keys().next().value!);
  grids.set(url, p); return p;
}
/** sans pochette lisible : une lumière neutre, froide et faible */
const NEUTRAL: Grid = Array.from({length: N * N}, (_, i) => { const k = .010 + .008 * ((i * 7) % 5) / 5; return [k * .92, k * .96, k * 1.12] as RGB; });

/* ---------- les surfaces prennent la teinte du disque ----------
   Trois couleurs pleines, de clarté fixe : seule la teinte change, le texte blanc garde donc toujours le même contraste. */
const SURF = [.013, .052, .098];
export function surfaces(g: Grid): string[] {
  /* la teinte : la couleur la plus vive de la pochette l'emporte sur la moyenne, qui finit toujours marron */
  const m: RGB = [0, 0, 0]; let k = 0;
  for (const c of g) { const mx = Math.max(...c), s = mx ? (mx - Math.min(...c)) / mx : 0, q = .02 + s ** 3 * mx; for (let z = 0; z < 3; z++) m[z] += c[z] * q; k += q; }
  const c = m.map(v => v / k) as RGB, L = lum(c) || 1e-4;
  /* à clarté égale, un bleu paraît bien plus vif qu'un rouge ou un vert (un champ de saisie devenait bleu roi) : sa part de couleur est retenue */
  const mix = Math.min(.62, 2 / Math.max(.01, Math.max(...c) / L - 1));
  return SURF.map(to => { const o = c.map(v => (v / L * mix + 1 - mix) * to) as RGB, l = lum(o); return "rgb(" + o.map(v => Math.round(srgb(Math.min(1, v * to / l)))).join(" ") + ")"; });
}
/** les surfaces de tout l'écran, ou d'une seule fiche, à la teinte de ces couleurs */
function dress(g: Grid | null, r: HTMLElement = document.documentElement) {
  if (document.documentElement.dataset.pal) return;
  if (!g) { [1, 2, 3].forEach(i => r.style.removeProperty("--fill-" + i)); return; }
  surfaces(g).forEach((c, i) => r.style.setProperty("--fill-" + (i + 1), c));
}

/* ---------- ce qui éclaire chaque écran ---------- */
type Source = string | null;
const src: Record<string, Source> = {}; let now = "", shown = "", wait: ReturnType<typeof setTimeout> | undefined, last = 0;
/** l'écran `view` est éclairé par ce disque (ou cette image) ; null = lumière neutre */
export function light(view: string, by: Pick<Album, "cover"> | string | null | undefined) {
  const u = (typeof by === "string" ? by : by && by.cover) || null; if (src[view] === u && view in src) return; src[view] = u; if (view === now) ask();
}
/** écran ouvert */
export function showLight(view: string) { if (view === now) return; now = view; if (view === "atlas") { dress(null); shown = ""; } ask(true); }
/** l'écran est éclairé par la pochette la plus proche du regard pendant qu'on fait défiler ; renvoie de quoi regarder tout de suite */
export function followLight(view: string, box: HTMLElement, sel: string): () => void {
  let t: ReturnType<typeof setTimeout> | undefined;
  const look = () => {
    t = undefined; if (now !== view) return; const eye = innerHeight * .4; let best: HTMLImageElement | null = null, far = Infinity;
    /* mesurer une carte que le navigateur a mise de côté (content-visibility) l'oblige à la dessiner : on s'en tient à celles qu'on voit, s'il les connaît déjà */
    const all = [...box.querySelectorAll<HTMLImageElement>(sel)], seen = all.filter(im => im.checkVisibility?.({contentVisibilityAuto: true}) !== false);
    (seen.length ? seen : all).forEach(im => { const r = im.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - eye); if (r.height && d < far) { far = d; best = im; } });
    light(view, best && far < innerHeight ? (best as HTMLImageElement).src : null);
  };
  box.addEventListener("scroll", () => { if (!t) t = setTimeout(look, 90); }, {passive: true});
  return () => { clearTimeout(t); t = setTimeout(look, 0); };
}
/** ce qui éclaire un écran qui n'a pas dit son disque : celui de la platine */
const sourceOf = (v: string) => (v in src ? src[v] : null) || src.deck || null;
function ask(quick = false) {
  clearTimeout(wait); if (now === "atlas") return;
  const gap = Date.now() - last; wait = setTimeout(paint, quick ? 0 : Math.max(90, 420 - gap));     // on feuillette vite : une seule peinture, une fois le geste posé
}
async function paint() {
  const box = document.getElementById("aura"); if (!box || now === "atlas") return;
  const view = now, u = sourceOf(view), key = view + "|" + (u || ""); if (key === shown) return;
  const g = (u && await readGrid(u)) || NEUTRAL; if (view !== now || u !== sourceOf(view)) return;
  dress(g === NEUTRAL ? null : g); if (lay(box, g, view)) { shown = key; last = Date.now(); }
}
/** peint la toile cachée, puis fond l'une dans l'autre */
function lay(box: HTMLElement, g: Grid, view: string) {
  const all = [...box.querySelectorAll("canvas")], next = all.find(c => !c.classList.contains("on")) || all[0], x = next?.getContext?.("2d"); if (!next || !x) return false;
  if (next.width !== W) { next.width = W; next.height = H; }
  const im = x.createImageData(W, H); field(g, im.data, W, H, view); x.putImageData(im, 0, 0);
  all.forEach(c => c.classList.toggle("on", c === next)); return true;
}
/** la même lumière, peinte sur une image à partager (shared/poster.ts) */
export async function paintLight(c: CanvasRenderingContext2D, w: number, h: number, by?: string | null) {
  const g = (by && await readGrid(by)) || NEUTRAL, t = document.createElement("canvas"), x = t.getContext("2d"); if (!x) return; t.width = W; t.height = H;
  const im = x.createImageData(W, H); field(g, im.data, W, H, "poster"); x.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = "high"; c.drawImage(t, 0, 0, w, h);
}
/** une lampe à part, pour ce qui recouvre l'écran (bilan, Mes goûts, Défi, fiche d'un disque) : posée sous le contenu de `box`, elle prend la couleur de l'image donnée */
export function lamp(box: HTMLElement, view: string): (by?: string | null) => void {
  const d = document.createElement("div"); d.className = "roomlight"; d.setAttribute("aria-hidden", "true"); d.append(document.createElement("canvas"), document.createElement("canvas")); box.prepend(d);
  let want: string | null = null;
  return by => { const u = by || ""; if (want === u) return; want = u; void (u ? readGrid(u) : Promise.resolve(null)).then(g => { if (want === u && d.isConnected) { dress(g, box); lay(d, g || NEUTRAL, view); } }); };
}
