/* UN BILAN, PAGE PAR PAGE : le moteur de « Mes goûts » (tastes/ui-portrait.ts) et de « Ton année » (collection/ui-year.ts).
   Trois étages fixes : le fil en haut, la page au milieu (elle seule défile), ce qu'on entend et les boutons en bas.
   Une page montre un objet, en grand ; il tourne ou s'allume pendant son extrait. */
import "../features/collection/recap.css";
import "../features/racines/racines.css";
import "./story.css";
import {geoInterpolate} from "d3-geo";
import {el, btn, svgBtn, link, outArrow, ICON} from "../core/dom";
import {t as T} from "../i18n/i18n";
import {lamp} from "../app/aura";
import {appleAff} from "../features/money/money";
import {drawMap, screenCop, loadLand, shareFile, loadPic, round, type LL} from "./poster";
import {audible, clipId, clipName, hear, hearing, hush, onEnded, warm, type Src} from "./clip";

/** comment faire entendre une chose, et ce qu'on en écrit en bas (title : le titre de la page, qu'on ne répète pas ; heard : le morceau entendu, vide si on ne le sait pas) */
export interface Voice<K> { src(k: K): Src; kind(k: K): "song" | "artist" | "album"; cover(k: K): string | null | undefined; words(k: K, title: string, heard: string): {t: string; by?: string}; none: string }
/** say : la phrase est toute la page · fit : l'objet prend toute la place libre · main : le bouton de droite, à la place de « Suite » */
export interface Page<K> { kick: string; h: string; say?: true; fit?: true; snd?: K | null; draw?: (stage: HTMLElement, end: HTMLElement) => void; main?: () => HTMLButtonElement }
export interface Story<K> { /** ce nœud s'anime quand k s'entend */ spot<N extends HTMLElement>(k: K, n: N): N; /** un appui : entendre k, ou se taire */ touch(k: K): void; end(): void }

/* ---------- les objets ---------- */
/** un vinyle avec cette image au centre */
export function vinyl(cover?: string | null): HTMLElement {
  const d = el("i", "ra-d"); d.setAttribute("aria-hidden", "true"); d.style.setProperty("--a", "var(--cop)");
  if (cover) { const im = new Image(); im.alt = ""; im.decoding = "async"; im.referrerPolicy = "no-referrer"; im.onload = () => im.classList.add("ok"); im.onerror = () => im.remove(); im.src = cover.replace(/\/\d+x\d+bb\./, "/600x600bb."); d.appendChild(im); }
  return d;
}
/** le disque à moitié sorti de sa pochette ; sans pochette, le disque seul, plus grand */
export function record(d: HTMLElement, sleeve?: HTMLElement | null) { const r = el("div", "pt-rec" + (sleeve ? "" : " bare")); r.appendChild(d); if (sleeve) r.appendChild(sleeve); return r; }
/** le même en petit, à toucher pour l'entendre */
export function tile(pic: HTMLElement, name: string, sub: string, go: () => void) { const b = btn("pt-tile", null, go); b.append(pic, el("b", "", name), el("span", "", sub)); return b; }
export function grid(L: HTMLElement[], cls = "") { const g = el("div", "pt-grid" + (cls && " " + cls)); g.append(...L); return g; }
/** les pochettes jetées en tas : décalage (en largeurs de pochette) et angle ; la première est sur le dessus */
export const PILE: [number, number, number][] = [[0, .06, -4], [-.54, -.36, 9], [.52, -.42, -8], [-.58, .48, -12], [.56, .52, 10], [.02, -.72, 4], [-.04, .84, -6], [-1.02, .06, 6], [1.02, .04, -5]];
export function pile(pics: HTMLElement[]) {
  const L = pics.slice(0, PILE.length), box = el("div", "pt-pile"); box.dataset.n = String(L.length < 5 ? 1 : L.length < 7 ? 2 : 3);
  L.forEach((c, k) => { const [x, y, r] = PILE[k]; c.style.cssText = `--x:${x * 100}%;--y:${y * 100}%;--r:${r}deg;--d:${(L.length - 1 - k) * 70}ms;z-index:${20 - k}`; box.appendChild(c); }); return box;
}
/** des chiffres en grand, côte à côte ; un zéro n'est pas écrit */
export function figures(L: [number | string, string][]) { const d = el("div", "pt-figs"); L.forEach(([n, l]) => { if (!n) return; const x = el("div"); x.append(el("b", "", String(n)), el("span", "", l)); d.appendChild(x); }); return d; }
export const line = (s: string) => el("p", "pt-line", s);
/** la carte, aussi grande que la place libre ; trip : le trajet se dessine sous les yeux, étape par étape */
export function map(route: LL[], trip = false) {
  const box = el("div", "pt-map"), land = el("canvas", "rc-map"), way = el("canvas", "rc-map"); box.append(land, way); const cop = screenCop();
  const size = () => { const W = Math.round(Math.min(box.clientWidth || 393, (box.clientHeight || 224) / .57)), k = Math.min(3, devicePixelRatio || 1); [land, way].forEach(cv => { cv.style.width = W + "px"; cv.width = W * k; cv.height = Math.round(W * .57) * k; }); return k; };
  const over = (L: LL[], k: number) => { const c = way.getContext("2d"); if (!c) return; c.clearRect(0, 0, way.width, way.height); drawMap(c, null, 0, 0, way.width, L, k, cop); };
  const go = (l: GeoJSON.FeatureCollection | null) => {
    if (!box.isConnected) return; const k = size(), c = land.getContext("2d"); if (c) drawMap(c, l, 0, 0, land.width, [], k, cop);
    const n = route.length - 1; if (!trip || n < 1 || matchMedia("(prefers-reduced-motion: reduce)").matches) { over(route, k); return; }
    const ms = Math.min(2600, 900 + n * 160), t0 = performance.now(), ease = (x: number) => (x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2);
    const step = (now: number) => { if (!box.isConnected) return; const p = ease(Math.min(1, Math.max(0, now - t0) / ms)) * n, i = Math.min(n - 1, Math.floor(p)); over([...route.slice(0, i + 1), geoInterpolate(route[i], route[i + 1])(p - i) as LL], k); if (now - t0 < ms) requestAnimationFrame(step); else over(route, k); };
    requestAnimationFrame(step);
  };
  requestAnimationFrame(() => void loadLand().then(go, () => go(null))); return box;
}
/** la dernière page : l'image entière, et « Partager » à la place de « Suite » */
export function sharePage<K>(h: string, file: string, msg: string, make: () => Promise<Blob | null>): Page<K> {
  let blob: Blob | null = null, go: HTMLButtonElement | null = null;
  return {kick: "", h, fit: true, draw: stage => {
    const im = new Image(); im.className = "rc-img"; im.alt = h; im.onload = () => { im.classList.add("in"); URL.revokeObjectURL(im.src); }; stage.appendChild(im);
    const show = (b: Blob | null) => { blob = b; if (!b || !im.isConnected) return; im.src = URL.createObjectURL(b); if (go) go.disabled = false; };
    if (blob) show(blob); else void make().then(show);
  }, main: () => { go = btn("big cop pt-share", null, async () => { if (blob) await shareFile(blob, file, "image/jpeg", msg); }) as HTMLButtonElement; go.innerHTML = ICON.share + "<span></span>"; go.querySelector("span")!.textContent = T("Partager l'image"); go.disabled = !blob; return go; }};
}
/** le même tas, sur une affiche : pochettes carrées, ou disques ronds */
export async function drawPile(c: CanvasRenderingContext2D, L: {url: string | null; round?: boolean}[], X: number, Y: number, S: number): Promise<number> {
  const some = L.filter(x => x.url).slice(0, PILE.length), pics = await Promise.all(some.map(x => loadPic(x.url))), kept = some.map((x, k) => ({...x, im: pics[k]})).filter(x => x.im);
  kept.map((x, k) => ({...x, at: PILE[k]})).reverse().forEach(({im, round: disc, at: [dx, dy, r]}) => {
    c.save(); c.translate(X + dx * S, Y + dy * S); c.rotate(r * Math.PI / 180); c.shadowColor = "rgba(0,0,0,.6)"; c.shadowBlur = 58; c.shadowOffsetY = 24; c.fillStyle = "#0b0b0d"; const h = S / 2;
    if (!disc) { round(c, -h, -h, S, S, 26); c.fill(); c.shadowColor = "transparent"; c.clip(); c.drawImage(im!, -h, -h, S, S); }
    else {
      const q = h * 1.04; c.beginPath(); c.arc(0, 0, q, 0, 7); c.fill(); c.shadowColor = "transparent"; c.lineWidth = 1.2; c.strokeStyle = "rgba(255,255,255,.1)"; for (let k = q * .75; k < q * .985; k += 5) { c.beginPath(); c.arc(0, 0, k, 0, 7); c.stroke(); }
      c.save(); c.beginPath(); c.arc(0, 0, q * .72, 0, 7); c.clip(); c.drawImage(im!, -q * .72, -q * .72, q * 1.44, q * 1.44); c.restore(); c.beginPath(); c.arc(0, 0, q * .032, 0, 7); c.fillStyle = "#000"; c.fill();
    }
    c.restore();
  });
  return kept.length;
}

/* ---------- les titres ---------- */
/** des mots sur toute la page : plus c'est court, plus c'est grand, et le mot le plus long tient toujours */
function words(s: string): HTMLElement {
  const h = el("h1", "pt-say", s), long = /[\u3040-\u30ff\u4e00-\u9fff]/.test(s) ? 4 : Math.max(...s.split(/\s+/).map(w => w.length));
  h.style.setProperty("--w", String(Math.max(4, long))); h.dataset.z = String(s.length < 16 ? 1 : s.length < 40 ? 2 : s.length < 90 ? 3 : 4); return h;
}
/** court, il tient sur une ligne ; long, il se resserre */
function title(s: string, slim: boolean): HTMLElement { const h = el("h1", s.length > 26 ? "long" : slim ? "slim" : s.length < 14 ? "one" : "", s.replace(/-/g, "-\u2060").replace(/\u202f/g, "\u00a0")); h.style.setProperty("--w", String(Math.max(6, s.length))); return h; }

/* ---------- le livre ---------- */
let layer: HTMLElement | null = null;
export function openStory<K extends object>(name: string, V: Voice<K>, /** les pages sans son prennent la lumière de ces pochettes */ lit: (string | null | undefined)[], make: (s: Story<K>) => Page<K>[]) {
  if (layer) return;
  const w = el("section", "recap"); w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", name);
  (document.getElementById("app") || document.body).appendChild(w); layer = w;
  const under = ["views", "mini", "tabs"].map(id => document.getElementById(id)).concat([...document.querySelectorAll<HTMLElement>(".tq")]).filter((n): n is HTMLElement => !!n && !n.inert); under.forEach(n => { n.inert = true; });
  const top = el("header", "rc-top"), segs = el("div", "qz-bar"), body = el("div", "rc-body"), dock = el("div", "pt-dock"), nav = el("div", "rc-nav"), glow = lamp(w, "recap"), spots = new Map<K, HTMLElement>(), some = lit.filter(c => !!c);
  let i = 0, cur: K | null = null;

  /* ce qu'on entend : le nom, la source, le bouton (toujours au même endroit) */
  const drawDock = () => {
    dock.textContent = ""; dock.hidden = !cur; if (!cur) return; const c = V.src(cur), am = clipId(c), {t, by} = V.words(cur, P[i].h, clipName(c)), d = el("div");
    d.appendChild(el("b", "", t)); if (by && by !== t) d.appendChild(el("span", "pt-by", by));
    if (audible(c)) { const s = el("span", "pt-src"); s.append(T("Extrait 30 s")); if (am) { const l = link("", T("Écouter sur Apple Music"), appleAff(`https://music.apple.com/fr/${V.kind(cur)}/${am}`)); l.append(outArrow()); s.append(" · ", l); } d.appendChild(s); }
    dock.appendChild(d); if (audible(c)) dock.appendChild(svgBtn("pt-pp", ICON.pause, T("Mettre en pause"), () => { if (cur) touch(cur); }));
  };
  /** le bouton et l'objet disent la même chose que le son */
  const mark = (on: boolean) => {
    w.classList.toggle("live", on && !!cur && audible(V.src(cur))); spots.forEach((n, k) => n.classList.toggle("on", k === cur)); const b = dock.querySelector<HTMLElement>(".pt-pp"); if (!b) return;
    b.innerHTML = on ? ICON.pause : ICON.play; b.setAttribute("aria-label", on ? T("Mettre en pause") : T("Écouter l'extrait"));
  };
  const play = (k: K) => {
    const c = V.src(k), was = clipName(c) + clipId(c); cur = k; drawDock(); glow(V.cover(k)); mark(audible(c)); if (!audible(c)) { hush(); return; }
    void hear(c).then(ok => { if (cur !== k || layer !== w) return; if (!ok) { mark(false); const s = dock.querySelector(".pt-src"); if (s) s.textContent = V.none; } else if (clipName(c) + clipId(c) !== was) { drawDock(); mark(hearing()); } });
  };
  const touch = (k: K) => { if (cur === k && hearing()) { hush(); mark(false); } else play(k); };

  const key = (e: KeyboardEvent) => { if (e.key === "Escape") { e.stopImmediatePropagation(); end(); } else if (e.key === "ArrowRight") turn(1); else if (e.key === "ArrowLeft") turn(-1); };
  const end = () => { hush(); w.remove(); layer = null; under.forEach(n => { n.inert = false; }); document.removeEventListener("keydown", key, true); };
  const P = make({spot: (k, n) => { spots.set(k, n); return n; }, touch, end}); P.forEach(() => segs.appendChild(el("i"))); onEnded(() => { if (layer === w) mark(false); });
  top.append(segs, svgBtn("ib", ICON.x, T("Fermer"), end)); w.append(top, body, dock, nav);

  const show = (back = false) => {
    [...segs.children].forEach((x, k) => { x.className = k < i ? "ok" : k === i ? "on" : ""; }); const p = P[i]; spots.clear();
    const pg = el("div", "rc-page pt-page" + (back ? " back" : "")), stage = el("div", "pt-stage"), low = el("div", "pt-end");
    if (p.kick) pg.appendChild(el("div", "kick", p.kick)); if (p.say) stage.appendChild(words(p.h)); else pg.appendChild(title(p.h, !!p.main));
    pg.append(stage, low); body.replaceChildren(pg); body.scrollTop = 0; let room = stage; if (p.fit) { room = el("div", "pt-fit"); stage.classList.add("fit"); stage.appendChild(room); } p.draw?.(room, low); low.hidden = !low.childNodes.length;
    if (p.snd) play(p.snd); else { cur = null; hush(); drawDock(); mark(false); glow(some[i % Math.max(1, some.length)]); }        // toujours dans l'appui « Suite » : l'iPhone accepte le son
    const n = P[i + 1]?.snd; if (n) warm(V.src(n));
    nav.textContent = ""; if (i) nav.appendChild(btn("big ghost", T("Retour"), () => turn(-1))); nav.appendChild(p.main ? p.main() : btn("big cop", T("Suite"), () => turn(1)));
  };
  const turn = (d: number) => { if (!P[i + d]) return; i += d; show(d < 0); };
  /* toucher la page : à droite on avance, à gauche on revient (les boutons du bas font la même chose) */
  body.addEventListener("click", e => { if ((e.target as Element).closest("button,a")) return; const r = body.getBoundingClientRect(); turn((e.clientX - r.left) / r.width < .3 ? -1 : 1); });
  document.addEventListener("keydown", key, true); show();
}
