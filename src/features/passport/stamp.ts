/* =====================================================================
   LES TIMBRES DU PASSEPORT. Un timbre-poste par pays : sa silhouette, les couleurs de son drapeau, un motif et parfois un emblème qui n'appartiennent
   qu'à lui (stamp-art.ts). Le timbre du Japon est donc le même pour tout le monde. Sous l'image : le pays et le genre par lequel on y est entré ;
   dessus, le cachet de la poste avec le jour de l'entrée. Aucune image : tout est dessiné ici, à la définition de l'écran.
   `lookOf`, `twoLines`, `split`, `best` = calcul pur, testé.
   ===================================================================== */
import {DISP} from "../../shared/poster";
import {SHAPES} from "../../data/silhouettes";
import {GROUNDS, OWN, PALS, REST, type Ground, type Pal} from "./stamp-art";

export interface Look { code: string; pal: Pal; ground: Ground; emblem: string | null; /** couleur de l'emblème, choisie à la main */ tint: string | null; turn: number; dx: number; dy: number; seed: number }
/** ce qui est écrit sur un timbre, déjà dans la langue de la personne ; code = deux lettres */
export interface Words { code: string; name: string; date: string; by: string }

const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
/** un hasard qui redonne toujours la même suite */
export function dice(seed: number) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function lookOf(code0: string): Look {
  const code = code0 === "GB" ? "UK" : code0, seed = hash("timbre" + code), r = dice(seed), t = r() * 2 - 1, own = OWN[code];
  /* jamais tout à fait droit : un timbre se colle à la main */
  return {code, pal: PALS.get(code) || REST[seed % REST.length], ground: own?.[0] || GROUNDS[seed % GROUNDS.length], emblem: own?.[1] || null, tint: own?.[2] || null, turn: Math.sign(t || 1) * (1 + Math.abs(t) * 4.5), dx: r() * 2 - 1, dy: r() * 2 - 1, seed};
}
/** un nom long sur deux lignes, coupé là où les deux moitiés se valent (« RÉPUBLIQUE » / « DOMINICAINE ») */
export function twoLines(s: string, max = 12): string[] {
  if (s.length <= max) return [s]; let at = -1, gap = 1e9;
  for (let i = 1; i < s.length - 1; i++) if (s[i] === " " || s[i] === "-") { const left = s[i] === "-" ? i + 1 : i, d = Math.abs(left - (s.length - i - 1)); if (d < gap) { gap = d; at = i; } }
  return at < 0 ? [s] : [s.slice(0, s[at] === "-" ? at + 1 : at).trim(), s.slice(at + 1).trim()];
}
/** « 12 DÉC 2026 » → « 12 DÉC » et « 2026 » (l'année peut être devant, au Japon) */
export function split(d: string): [string, string] { const m = /^(.*?)[\s/.,]*(\d{4})$/.exec(d); if (m && m[1]) return [m[1].trim(), m[2]]; const y = /^(\d{4})[\s/.,]*(.+)$/.exec(d); return y ? [y[1], y[2].trim()] : [d, ""]; }

/* ---------- les couleurs ---------- */
type RGB = [number, number, number];
const rgb = (h: string): RGB => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) as RGB, css = (c: RGB, a = 1) => `rgba(${c.map(v => Math.round(v)).join(",")},${a})`;
const blend = (a: string, b: string, k: number) => { const x = rgb(a), y = rgb(b); return css([0, 1, 2].map(i => x[i] + (y[i] - x[i]) * k) as RGB); };
const lum = (h: string) => { const l = rgb(h).map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * l[0] + .7152 * l[1] + .0722 * l[2]; };
export const ratio = (a: string, b: string) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
export const PAPER = "#FBF8F0", INK = "#1D1C22";
/** la première de ces couleurs qui se détache bien du fond, sinon celle qui se détache le mieux */
export const best = (on: string, among: readonly string[], min = 2.9) => among.find(x => ratio(x, on) >= min) || [...among].sort((a, b) => ratio(b, on) - ratio(a, on))[0];
/** la palette d'un pays pas encore visité : les mêmes formes, sans couleur */
const pale = (p: Pal): Pal => p.map(h => { const v = Math.round(118 + 116 * Math.sqrt(lum(h))); return "#" + v.toString(16).padStart(2, "0").repeat(3); }) as unknown as Pal;

/* ---------- le dessin, dans un repère de 160 × 124 dont le centre est (0, 0) ---------- */
export const BOX_W = 160, BOX_H = 124;
type C = CanvasRenderingContext2D;
type Wide = "extra-condensed" | "condensed" | "semi-condensed" | "normal" | "semi-expanded" | "expanded";
const font = (c: C, z: number, w: number, wide: Wide) => { c.font = `${w} ${z}px ${DISP}`; if (wide !== "normal") c.font = `${wide} ${w} ${z}px ${DISP}`; };
/** une ligne qui rapetisse jusqu'à tenir */
function line(c: C, s: string, x: number, y: number, max: number, z: number, w = 700, wide: Wide = "normal", left = false) {
  if (!s) return; font(c, z, w, wide); let n = c.measureText(s).width; if (n > max) { z = Math.max(5, Math.floor(z * max / n * 2) / 2); font(c, z, w, wide); n = c.measureText(s).width; }   // la largeur suit la taille : une seule mesure de plus, au lieu d'une par demi-pixel
  while (z > 5 && n > max) { z -= .5; font(c, z, w, wide); n = c.measureText(s).width; }
  c.textAlign = left ? "left" : "center"; c.textBaseline = "alphabetic"; c.fillText(s, x, y);
}
const X = 74, Y = 57, PIC = {x: -68, y: -51, w: 136, h: 75};
/** le bord dentelé : de petites morsures rondes, régulières */
function perforated(c: C) {
  const r = 2.35, n = 21, m = 16, sx = 2 * X / n, sy = 2 * Y / m; c.beginPath(); c.moveTo(-X, -Y);
  for (let i = 0; i < n; i++) { const x = -X + sx * (i + .5); c.lineTo(x - r, -Y); c.arc(x, -Y, r, Math.PI, 0, true); } c.lineTo(X, -Y);
  for (let i = 0; i < m; i++) { const y = -Y + sy * (i + .5); c.lineTo(X, y - r); c.arc(X, y, r, -Math.PI / 2, Math.PI / 2, true); } c.lineTo(X, Y);
  for (let i = n - 1; i >= 0; i--) { const x = -X + sx * (i + .5); c.lineTo(x + r, Y); c.arc(x, Y, r, 0, Math.PI, true); } c.lineTo(-X, Y);
  for (let i = m - 1; i >= 0; i--) { const y = -Y + sy * (i + .5); c.lineTo(-X, y + r); c.arc(-X, y, r, Math.PI / 2, -Math.PI / 2, true); } c.closePath();
}
const G: Record<Ground, (c: C, on: string, hot: string) => void> = {
  rays(c, on) { c.fillStyle = on; for (let i = 0; i < 22; i += 2) { const a = i / 22 * Math.PI * 2 + .12, b = a + Math.PI / 11; c.beginPath(); c.moveTo(8, 6); c.lineTo(8 + Math.cos(a) * 160, 6 + Math.sin(a) * 160); c.lineTo(8 + Math.cos(b) * 160, 6 + Math.sin(b) * 160); c.fill(); } },
  bands(c, on, hot) { c.fillStyle = on; for (let y = PIC.y; y < 24; y += 15) c.fillRect(PIC.x, y, PIC.w, 7.500); c.fillStyle = hot; c.fillRect(PIC.x, 14, PIC.w, 3); },
  slant(c, on) { c.fillStyle = on; for (let x = -150; x < 90; x += 19) { c.beginPath(); c.moveTo(x, 24); c.lineTo(x + 75, -51); c.lineTo(x + 84.500, -51); c.lineTo(x + 9.500, 24); c.fill(); } },
  waves(c, on) { c.strokeStyle = on; c.lineWidth = 1.7; for (let r = 0; r < 8; r++) for (let i = -5; i < 6; i++) { const x = i * 17 + (r % 2) * 8.500, y = 26 - r * 8.500; for (const k of [8.500, 5.400, 2.300]) { c.beginPath(); c.arc(x, y, k, Math.PI, 0); c.stroke(); } } },
  hills(c, on, hot) { c.fillStyle = hot; c.globalAlpha = .9; c.beginPath(); c.arc(42, -26, 13, 0, 7); c.fill(); c.globalAlpha = 1; c.fillStyle = on; for (const [h, p, k] of [[-6, 0, .55], [6, 2.1, 1]] as const) { c.globalAlpha = k; c.beginPath(); c.moveTo(-70, 26); for (let x = -70; x <= 70; x += 4) c.lineTo(x, h + Math.sin(x * .052 + p) * 9 + Math.sin(x * .13 + p) * 3); c.lineTo(70, 26); c.fill(); } c.globalAlpha = 1; },
  dots(c, on) { c.fillStyle = on; for (let y = 0; y < 9; y++) for (let x = 0; x < 17; x++) { c.beginPath(); c.arc(-66 + x * 8.400 + (y % 2) * 4.200, -48 + y * 8.600, .7 + y * .36, 0, 7); c.fill(); } },
  tiles(c, on, hot) { for (let y = 0; y < 5; y++) for (let x = 0; x < 9; x++) { const u = -60 + x * 15.500, v = -44 + y * 15.500; c.fillStyle = on; c.beginPath(); c.moveTo(u, v - 7.200); c.lineTo(u + 7.200, v); c.lineTo(u, v + 7.200); c.lineTo(u - 7.200, v); c.fill(); c.fillStyle = hot; c.beginPath(); c.arc(u + 7.750, v + 7.750, 1.500, 0, 7); c.fill(); } },
  grooves(c, on) { c.strokeStyle = on; c.lineWidth = 2.1; for (let r = 7; r < 110; r += 6.400) { c.beginPath(); c.arc(8, -12, r, 0, 7); c.stroke(); } },
  zigzag(c, on, hot) { for (let r = 0; r < 7; r++) { c.strokeStyle = r % 3 === 2 ? hot : on; c.lineWidth = 3; c.beginPath(); for (let i = 0; i <= 18; i++) { const x = -72 + i * 8, y = -46 + r * 11 + (i % 2 ? 6 : 0); if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); } },
  arcades(c, on) { c.fillStyle = on; for (let r = 0; r < 3; r++) for (let i = -4; i < 5; i++) { const x = i * 17.500 + 4, y = -26 + r * 25; c.beginPath(); c.moveTo(x - 6, y); c.lineTo(x - 6, y - 10); c.arc(x, y - 10, 6, Math.PI, 0); c.lineTo(x + 6, y); c.fill(); } },
  weave(c, on, hot) { const s = 11.200; for (let y = 0; y < 7; y++) for (let x = 0; x < 13; x++) { const u = PIC.x + x * s - 4, v = PIC.y + y * s; c.fillStyle = (x + y) % 5 === 0 ? hot : on; if ((x + y) % 2) for (let k = 0; k < 3; k++) c.fillRect(u + 1, v + 1.400 + k * 3.400, s - 2, 1.700); else for (let k = 0; k < 3; k++) c.fillRect(u + 1.400 + k * 3.400, v + 1, 1.700, s - 2); } },
  drops(c, on, hot) { for (let y = 0; y < 5; y++) for (let x = 0; x < 9; x++) { const u = -62 + x * 16 + (y % 2) * 8, v = -42 + y * 15; c.save(); c.translate(u, v); c.rotate((x + y) % 2 ? .7 : -.7); c.fillStyle = (x + 2 * y) % 5 ? on : hot; c.beginPath(); c.moveTo(0, -7); c.quadraticCurveTo(5.500, 0, 0, 7); c.quadraticCurveTo(-5.500, 0, 0, -7); c.fill(); c.restore(); } }
};
const LAND = new Map<string, {w: number; h: number; d: string}>(); for (const l of SHAPES.split("\n")) { const [c, w, h, d] = l.split("|"); LAND.set(c, {w: +w, h: +h, d}); }
export const hasShape = (code: string) => LAND.has(code);
/** le soleil d'Argentine ou des Philippines ; l'Atomium : plus simples à calculer qu'à écrire */
function emblemPath(e: string): Path2D {
  if (e !== "sun" && e !== "atom") return new Path2D(e); const p = new Path2D();
  if (e === "sun") { for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2, r = i % 2 ? 11.500 : i % 4 ? 16.500 : 19.500; if (i) p.lineTo(20 + Math.cos(a) * r, 20 + Math.sin(a) * r); else p.moveTo(20 + r, 20); } p.closePath(); p.moveTo(28, 20); p.arc(20, 20, 8, 0, 7); return p; }
  const B: [number, number][] = [[20, 4], [7, 10], [33, 10], [7, 27], [33, 27], [20, 34], [20, 19]]; for (const [x, y] of B) { p.moveTo(x + 4.300, y); p.arc(x, y, 4.300, 0, 7); }
  for (const [a, b] of [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [0, 6], [6, 5], [1, 6], [2, 6], [3, 6], [4, 6]]) { const [x, y] = B[a], [u, v] = B[b], l = Math.hypot(u - x, v - y), nx = (v - y) / l * .8, ny = -(u - x) / l * .8; p.moveTo(x + nx, y + ny); p.lineTo(u + nx, v + ny); p.lineTo(u - nx, v - ny); p.lineTo(x - nx, y - ny); p.closePath(); } return p;
}

/** le timbre, centré, sur un fond transparent ; k = largeur voulue, en pixels d'écran ; `off` : pays pas encore visité, tout en gris */
export function drawStamp(cv: HTMLCanvasElement, w: Words, look: Look, width: number, dpr: number, off = false): boolean {
  const c = cv.getContext("2d"); if (!c || typeof Path2D === "undefined") return false; const W = Math.round(width * dpr), H = Math.round(width * BOX_H / BOX_W * dpr); cv.width = W; cv.height = H;
  const [bg, land, hot] = off ? pale(look.pal) : look.pal, on = blend(bg, land, .15), warm = blend(bg, hot, .5);
  c.save(); c.translate(W / 2, H / 2); c.scale(W / BOX_W, W / BOX_W);
  /* le papier, dentelé, un peu décollé de la page */
  c.save(); c.shadowColor = "rgba(30,24,40,.34)"; c.shadowBlur = 4 * W / BOX_W; c.shadowOffsetY = 1.4 * W / BOX_W; perforated(c); c.fillStyle = off ? "#EDEBE6" : PAPER; c.fill(); c.restore();
  /* l'image */
  c.save(); c.beginPath(); c.rect(PIC.x, PIC.y, PIC.w, PIC.h); c.clip(); c.fillStyle = bg; c.fillRect(PIC.x, PIC.y, PIC.w, PIC.h); G[look.ground](c, on, warm);
  const L = LAND.get(look.code), solo = !look.emblem, room = solo ? {w: 112, h: 65, x: 0} : {w: 78, h: 64, x: 24};
  if (L) { const k = Math.min(room.w / L.w, room.h / L.h), p = new Path2D(L.d); c.save(); c.translate(room.x - L.w * k / 2, -13.500 - L.h * k / 2); c.scale(k, k); c.save(); c.translate(2.200 / k, 2.200 / k); c.fillStyle = hot; c.fill(p); c.restore(); c.fillStyle = land; c.fill(p); c.restore(); }
  if (look.emblem) { const z = 56 / 40, p = emblemPath(look.emblem), ink = !off && look.tint || best(bg, [PAPER, land, hot, INK]); c.save(); c.translate(-62, -41.500); c.scale(z, z); c.save(); c.lineJoin = "round"; c.lineWidth = 3.200; c.strokeStyle = bg; c.stroke(p); c.restore(); c.fillStyle = ink; c.fill(p, "evenodd"); c.restore(); }
  c.restore();
  /* sous l'image : le pays, puis le genre d'entrée */
  c.fillStyle = off ? "#5D5A68" : INK; const two = twoLines(w.name, 13), max = w.date ? 88 : 130;
  if (two.length === 1) line(c, two[0], -67, w.by ? 40 : 45, max, 17, 800, "semi-condensed", true); else { line(c, two[0], -67, w.by ? 33 : 37, max, 10.500, 800, "semi-condensed", true); line(c, two[1], -67, w.by ? 42.500 : 47, max, 10.500, 800, "semi-condensed", true); }
  c.globalAlpha = .78; line(c, w.by, -67, 52.200, max, 8.800, 640, "normal", true); c.globalAlpha = 1;
  if (w.date) postmark(c, w.date, look.seed); c.restore(); return true;
}
/** le cachet de la poste : le jour au milieu, « TUNEAWAY » autour, et les vagues qui annulent le timbre */
function postmark(c: C, date: string, seed: number) {
  const r = dice(seed ^ 0x51ED), [d, y] = split(date), R = 23; c.save(); c.translate(46.500, 22 + (r() - .5) * 4); c.rotate((r() - .5) * .42); c.fillStyle = "rgba(251,248,240,.86)"; c.beginPath(); c.arc(0, 0, R - 1, 0, 7); c.fill();
  c.strokeStyle = c.fillStyle = "#1D1C22"; c.lineWidth = 1.5; c.beginPath(); c.arc(0, 0, R, 0, 7); c.stroke(); c.lineWidth = .8; c.beginPath(); c.arc(0, 0, R - 6.600, 0, 7); c.stroke();
  font(c, 5.200, 760, "normal"); c.textAlign = "center"; c.textBaseline = "alphabetic"; const s = "TUNEAWAY", step = .255; [...s].forEach((ch, i) => { c.save(); c.rotate((i - (s.length - 1) / 2) * step); c.fillText(ch, 0, -(R - 5.100)); c.restore(); });
  line(c, d, 0, y ? 1 : 3.500, 29, 11, 800, "semi-condensed"); if (y) line(c, y, 0, 10.500, 26, 9.500, 700, "semi-condensed");
  c.lineWidth = 1.150; c.globalAlpha = .82; for (let i = 0; i < 4; i++) { c.beginPath(); for (let x = 0; x <= 26; x += 1) { const u = -R - 27 + x, v = -21 + i * 5 + Math.sin(x * .48) * 1.600; if (x) c.lineTo(u, v); else c.moveTo(u, v); } c.stroke(); } c.restore();
}

/* ---------- le papier : fond irisé et rosace, comme sur un vrai passeport ; la rosace est un sillon ---------- */
export function drawPaper(c: C, W: number, H: number, u = W / 353) {
  const g = c.createLinearGradient(0, 0, W * .55, H); g.addColorStop(0, "#D5E0EA"); g.addColorStop(.34, "#DFDDE8"); g.addColorStop(.62, "#EBDDE0"); g.addColorStop(1, "#E9E4D3"); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.lineWidth = .55 * u; const cx = W * .5, cy = H * .52, R = Math.hypot(W, H) * .5;
  for (let k = 0; k < 46; k++) {
    const r0 = 20 * u + k * 6.4 * u; if (r0 > R + 12 * u) break; const amp = Math.min(1, (k + 1) / 9) * (3.2 + 3.2 * Math.sin(k * .42)) * u, n = 18, ph = k * .165; c.beginPath();
    for (let i = 0; i <= 300; i++) { const t = i / 300 * Math.PI * 2, r = r0 + amp * Math.sin(n * t + ph) + amp * .5 * Math.sin(2 * n * t - ph * 1.7), x = cx + r * Math.cos(t), y = cy + r * Math.sin(t); if (i) c.lineTo(x, y); else c.moveTo(x, y); }
    c.strokeStyle = k % 3 === 0 ? "rgba(176,58,92,.17)" : k % 3 === 1 ? "rgba(38,88,150,.17)" : "rgba(30,110,96,.13)"; c.stroke();
  }
  c.beginPath(); c.arc(cx, cy, 8 * u, 0, 7); c.strokeStyle = "rgba(38,88,150,.24)"; c.stroke(); c.restore();
}
