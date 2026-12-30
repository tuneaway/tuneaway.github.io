/* =====================================================================
   LES TAMPONS DU PASSEPORT. Un cachet encré par pays : sa forme, son encre et son angle ne dépendent que du pays,
   donc le tampon du Japon est le même pour tout le monde. Dessus : le pays, le jour de l'entrée, le genre par lequel on est entré.
   Aucune image : tout est dessiné ici, à la définition de l'écran. `lookOf`, `twoLines` = calcul pur, testé.
   ===================================================================== */
import {DISP} from "../../shared/poster";

export type Shape = "box" | "oval" | "round" | "hexa" | "octa" | "ticket" | "arch" | "plate";
export interface Look { shape: Shape; ink: string; turn: number; dx: number; dy: number; seed: number }
/** ce qui est écrit sur un tampon, déjà dans la langue de la personne ; code = deux lettres, sur les plaques */
export interface Words { code: string; name: string; date: string; by: string }

export const SHAPES: readonly Shape[] = ["box", "oval", "round", "hexa", "octa", "ticket", "arch", "plate"];
/** encres de cachet : sombres sur le papier clair (contraste testé) */
export const INKS = {blue: "#1D3F97", navy: "#1C2C52", violet: "#4F2A8C", plum: "#7F1A58", red: "#A81F2D", brown: "#6E3A17", green: "#13603F", teal: "#0B5869", black: "#29272E"} as const;
type Ink = keyof typeof INKS;
/** les pays où l'on passe le plus : choisis à la main, pour que deux voisins de page ne se ressemblent pas */
const OWN: Record<string, readonly [Shape, Ink]> = {
  US: ["plate", "blue"], UK: ["oval", "navy"], GB: ["oval", "navy"], BR: ["hexa", "green"], DE: ["box", "black"], JP: ["round", "red"], FR: ["octa", "blue"], ES: ["ticket", "red"], MX: ["arch", "green"],
  IT: ["oval", "brown"], IN: ["arch", "plum"], AU: ["hexa", "brown"], SE: ["box", "teal"], NO: ["octa", "navy"], ID: ["ticket", "brown"], AR: ["round", "blue"], RU: ["octa", "violet"], NL: ["plate", "brown"],
  JM: ["ticket", "green"], CO: ["oval", "plum"], KR: ["box", "violet"], IE: ["round", "green"], GR: ["arch", "blue"], CA: ["octa", "red"], CN: ["box", "red"], TR: ["round", "teal"], BE: ["plate", "black"],
  PL: ["oval", "violet"], CU: ["round", "plum"], PE: ["hexa", "red"], ZA: ["plate", "green"], PT: ["arch", "teal"], NG: ["box", "green"], GH: ["hexa", "violet"], ML: ["round", "brown"], SN: ["ticket", "teal"],
  ET: ["octa", "green"], CV: ["oval", "blue"], HT: ["ticket", "violet"], EG: ["hexa", "black"], MA: ["arch", "red"], DZ: ["octa", "teal"], TT: ["oval", "red"], KE: ["plate", "red"], CD: ["round", "violet"], VE: ["box", "blue"], CL: ["plate", "plum"]
};
const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
/** un hasard qui redonne toujours la même suite */
export function dice(seed: number) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function lookOf(code: string): Look {
  const seed = hash("tampon" + code), r = dice(seed), all = Object.keys(INKS) as Ink[], [shape, ink] = OWN[code] || [SHAPES[Math.floor(r() * SHAPES.length)], all[Math.floor(r() * all.length)]];
  /* jamais tout droit : un cachet est toujours posé un peu de travers */
  const t = r() * 2 - 1; return {shape, ink: INKS[ink], turn: Math.sign(t || 1) * (2.5 + Math.abs(t) * 9.5), dx: r() * 2 - 1, dy: r() * 2 - 1, seed};
}
/** un nom long sur deux lignes, coupé là où les deux moitiés se valent (« RÉPUBLIQUE » / « DOMINICAINE ») */
export function twoLines(s: string, max = 12): string[] {
  if (s.length <= max) return [s]; let best = -1, gap = 1e9;
  for (let i = 1; i < s.length - 1; i++) if (s[i] === " " || s[i] === "-") { const left = s[i] === "-" ? i + 1 : i, d = Math.abs(left - (s.length - i - 1)); if (d < gap) { gap = d; best = i; } }
  return best < 0 ? [s] : [s.slice(0, s[best] === "-" ? best + 1 : best).trim(), s.slice(best + 1).trim()];
}

/* ---------- le dessin, dans un repère de 160 × 124 dont le centre est (0, 0) ---------- */
export const BOX_W = 160, BOX_H = 124;
type C = CanvasRenderingContext2D;
type Wide = "extra-condensed" | "condensed" | "semi-condensed" | "normal" | "semi-expanded" | "expanded";
const font = (c: C, z: number, w: number, wide: Wide) => { c.font = `${w} ${z}px ${DISP}`; if (wide !== "normal") c.font = `${wide} ${w} ${z}px ${DISP}`; };
/** une ligne centrée en x, qui rapetisse jusqu'à tenir */
function line(c: C, s: string, x: number, y: number, max: number, z: number, w = 700, wide: Wide = "normal", left = false) {
  if (!s) return 0; font(c, z, w, wide); let n = c.measureText(s).width; if (n > max) { z = Math.max(5, Math.floor(z * max / n * 2) / 2); font(c, z, w, wide); n = c.measureText(s).width; }   // la largeur suit la taille : une seule mesure de plus, au lieu d'une par demi-pixel
  while (z > 5 && n > max) { z -= .5; font(c, z, w, wide); n = c.measureText(s).width; }
  c.textAlign = left ? "left" : "center"; c.textBaseline = "alphabetic"; c.fillText(s, x, y); return n;
}
/** le nom : une ligne, ou deux quand il est long ; y = pied de la dernière ligne */
function title(c: C, s: string, x: number, y: number, max: number, z: number, left = false) {
  const L = twoLines(s); if (L.length === 1) { line(c, s, x, y, max, z, 800, "semi-condensed", left); return; }
  const k = z * .62; line(c, L[0], x, y - k * .96, max, k, 800, "semi-condensed", left); line(c, L[1], x, y, max, k, 800, "semi-condensed", left);
}
/** un texte le long d'un cercle ; `under` = en bas, lu de gauche à droite */
function around(c: C, s: string, r: number, mid: number, room: number, z: number, w: number, under = false) {
  if (!s) return; c.textAlign = "center"; c.textBaseline = "alphabetic"; let sp = z * .10; const len = () => [...s].reduce((t, ch) => t + c.measureText(ch).width + sp, -sp);
  font(c, z, w, "normal"); if (len() / r > room) { sp = z * .06; const k = room * r / len(); if (k < 1) z = Math.max(5, Math.floor(z * k * 5) / 5); sp = z * .06; font(c, z, w, "normal"); } while (z > 5 && len() / r > room) { z -= .4; sp = z * .06; font(c, z, w, "normal"); }
  let a = mid - (under ? -1 : 1) * len() / r / 2;
  for (const ch of s) { const k = c.measureText(ch).width, h = k / 2 / r; a += under ? -h : h; c.save(); c.rotate(a); c.translate(0, under ? r : -r); c.fillText(ch, 0, 0); c.restore(); a += under ? -(h + sp / r) : h + sp / r; }
}
/** le petit disque, à la place de l'avion ou du bateau des vrais cachets */
function record(c: C, x: number, y: number, r: number) { c.beginPath(); c.arc(x, y, r, 0, 7); c.arc(x, y, r * .2, 0, 7, true); c.fill("evenodd"); c.save(); c.globalCompositeOperation = "destination-out"; c.lineWidth = r * .1; for (const k of [.46, .72]) { c.beginPath(); c.arc(x, y, r * k, -2.2, .7); c.stroke(); } c.restore(); }
const rule = (c: C, x: number, y: number, w: number, k = 1.1) => c.fillRect(x - w / 2, y - k / 2, w, k);
function poly(c: C, P: readonly (readonly [number, number])[]) { c.beginPath(); P.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); }
const stroke = (c: C, w: number) => { c.lineWidth = w; c.lineJoin = "miter"; c.stroke(); };
function rounded(c: C, x: number, y: number, w: number, h: number, r: number) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

const DRAW: Record<Shape, (c: C, w: Words) => void> = {
  /** le tampon des douanes : pays en haut, disque dans le coin, date au milieu */
  box(c, w) {
    rounded(c, -74, -50, 148, 100, 10); stroke(c, 3); rounded(c, -69, -45, 138, 90, 6); stroke(c, .9);
    title(c, w.name, -60, -16.5, 92, 24, true); record(c, 52, -28, 11); rule(c, 0, -9.5, 126, 1.2);
    line(c, w.date, 0, 15, 118, 23, 760, "semi-expanded"); rule(c, 0, 22.5, 126, 1.2); line(c, w.by, 0, 37, 122, 11.5, 640);
  },
  oval(c, w) {
    c.beginPath(); c.ellipse(0, 0, 77, 53, 0, 0, 7); stroke(c, 2.8); c.beginPath(); c.ellipse(0, 0, 70.5, 46.5, 0, 0, 7); stroke(c, 1);
    title(c, w.name, 0, -15.5, 98, 21); rule(c, 0, -9, 133, 1.1); line(c, w.date, 0, 9.5, 118, 19.5, 760, "semi-expanded"); rule(c, 0, 16.5, 131, 1.1); line(c, w.by, 0, 30, 92, 11, 640);
  },
  /** un disque vu de dessus : le pays tourne sur les sillons, la date est sur l'étiquette */
  round(c, w) {
    for (const [r, k] of [[59, 2.8], [54.6, .8], [38.5, 1.5]] as const) { c.beginPath(); c.arc(0, 0, r, 0, 7); stroke(c, k); }
    const L = w.name, up = L.length > 16 ? 9.4 : 12; around(c, L, 42.8, 0, 3.5, up, 800); around(c, w.by, 51.2, 0, 2.35, 9.4, 660, true);
    const [d, y] = split(w.date); line(c, d, 0, y ? 0 : 6, 62, 18.5, 780); if (y) line(c, y, 0, 19, 58, 18.5, 780, "semi-expanded");
  },
  hexa(c, w) {
    const P = (a: number, b: number, t: number) => [[-a, 0], [-a + t, -b], [a - t, -b], [a, 0], [a - t, b], [-a + t, b]] as const;
    poly(c, P(79, 50, 27)); stroke(c, 2.8); poly(c, P(72, 45, 24)); stroke(c, 1);
    title(c, w.name, 0, -14.5, 94, 21); c.fillRect(-66, -8.5, 132, 22); c.save(); c.globalCompositeOperation = "destination-out"; line(c, w.date, 0, 9, 112, 18, 780, "semi-expanded"); c.restore(); line(c, w.by, 0, 30, 92, 11.5, 640);
  },
  octa(c, w) {
    const P = (a: number, b: number, t: number) => [[-a + t, -b], [a - t, -b], [a, -b + t], [a, b - t], [a - t, b], [-a + t, b], [-a, b - t], [-a, -b + t]] as const;
    poly(c, P(72, 53, 19)); stroke(c, 3.2); title(c, w.name, 0, -20, 114, 23); line(c, w.date, 0, 7, 120, 23, 760, "semi-expanded");
    rule(c, -42, 23, 34, 1.1); rule(c, 42, 23, 34, 1.1); record(c, 0, 23, 8.5); line(c, w.by, 0, 45, 104, 11, 640);
  },
  /** quatre coins mordus, comme un billet de concert */
  ticket(c, w) {
    const T = (a: number, b: number, r: number) => { c.beginPath(); c.moveTo(-a + r, -b); c.lineTo(a - r, -b); c.arc(a, -b, r, Math.PI, Math.PI / 2, true); c.lineTo(a, b - r); c.arc(a, b, r, -Math.PI / 2, Math.PI, true); c.lineTo(-a + r, b); c.arc(-a, b, r, 0, -Math.PI / 2, true); c.lineTo(-a, -b + r); c.arc(-a, -b, r, Math.PI / 2, 0, true); c.closePath(); };
    T(77, 47, 13); stroke(c, 2.8); T(71, 41, 13); c.setLineDash([3, 2.6]); stroke(c, 1); c.setLineDash([]);
    title(c, w.name, 0, -12, 112, 23); line(c, w.date, 0, 12, 118, 20, 760, "semi-expanded"); line(c, w.by, 0, 30, 112, 11.5, 640);
  },
  /** une porte de ville : on entre par là */
  arch(c, w) {
    const A = (a: number, top: number, foot: number) => { c.beginPath(); c.moveTo(-a, foot); c.lineTo(-a, top + a); c.arc(0, top + a, a, Math.PI, 0); c.lineTo(a, foot); c.closePath(); };
    A(60, -60, 58); stroke(c, 2.8); A(55, -55, 53); stroke(c, .9); around(c, w.name, 41, 0, 2.75, 12.5, 800);
    record(c, 0, -17, 14); line(c, w.date, 0, 23, 98, 19, 760, "semi-expanded"); rule(c, 0, 31, 110, 1.1); line(c, w.by, 0, 44, 98, 11, 640);
  },
  /** plaque : les deux lettres du pays en réserve sur un aplat d'encre */
  plate(c, w) {
    rounded(c, -78, -39, 156, 78, 7); stroke(c, 2.8); c.beginPath(); c.rect(-78, -39, 47, 78); c.fill();
    c.save(); c.globalCompositeOperation = "destination-out"; line(c, w.code, -54.5, 3, 37, 27, 800, "semi-condensed"); c.beginPath(); c.arc(-54.5, 20, 7.5, 0, 7); c.fill(); c.restore(); record(c, -54.5, 20, 6.4);
    title(c, w.name, -23, -12, 92, 21, true); line(c, w.date, -23, 10, 94, 18.5, 760, "semi-expanded", true); line(c, w.by, -23, 28, 94, 11.5, 640, "normal", true);
  }
};
/** « 12 DÉC 2026 » → « 12 DÉC » et « 2026 » (l'année peut être devant, au Japon) */
export function split(d: string): [string, string] { const m = /^(.*?)[\s/.,]*(\d{4})$/.exec(d); if (m && m[1]) return [m[1].trim(), m[2]]; const y = /^(\d{4})[\s/.,]*(.+)$/.exec(d); return y ? [y[1], y[2].trim()] : [d, ""]; }

/** le cachet encré, centré, sur un fond transparent ; k = largeur voulue de l'appui, en pixels d'écran */
export function drawStamp(cv: HTMLCanvasElement, w: Words, look: Look, width: number, dpr: number, color = look.ink): boolean {
  const c = cv.getContext("2d"); if (!c) return false; if (!w.date) w = {...w, date: w.by || "Tuneaway", by: ""}; const W = Math.round(width * dpr), H = Math.round(width * BOX_H / BOX_W * dpr); cv.width = W; cv.height = H;
  c.save(); c.translate(W / 2, H / 2); c.scale(W / BOX_W, W / BOX_W); c.fillStyle = c.strokeStyle = color; DRAW[look.shape](c, w); c.restore();
  wear(c, W, H, look.seed, dpr); return true;
}
/** l'encre n'est jamais régulière : un bord moins appuyé, des manques, un grain */
function wear(c: C, W: number, H: number, seed: number, dpr: number) {
  const r = dice(seed ^ 0x51ED), a = r() * 6.283, x = W / 2 + Math.cos(a) * W * .46, y = H / 2 + Math.sin(a) * H * .5; c.save(); c.globalCompositeOperation = "destination-out";
  const g = c.createRadialGradient(x, y, 0, x, y, W * .62); g.addColorStop(0, "rgba(0,0,0,.52)"); g.addColorStop(.5, "rgba(0,0,0,.2)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = "#000"; const n = Math.round(W * H / (dpr * dpr) / 13);
  for (let i = 0; i < n; i++) { const px = r() * W, py = r() * H, k = r(), near = 1 - Math.min(1, Math.hypot(px - x, py - y) / (W * .9)); c.globalAlpha = .12 + near * .5 * r(); const z = (.35 + k * k * .85) * dpr; c.fillRect(px, py, z, z * (.6 + r() * .8)); }
  c.restore();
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
