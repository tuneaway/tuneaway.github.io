/* =====================================================================
   LES FILS : chaque genre est un disque, et le même fil passe de l'un à l'autre comme la courroie d'une platine.
   Il quitte un sillon au bord d'un disque, file tout droit, puis s'enroule dans le sillon du suivant.
   Géométrie pure, sans écran (tests/racines.test.ts) ; le dessin est en bas.
   ===================================================================== */
export interface Disc { x: number; y: number; r: number }
/** a = force du trait à cet endroit (0 à 1) */
export interface Pt { x: number; y: number; a: number }
export type Side = -1 | 1;

/** la tangente commune à deux disques ; side : par la gauche (-1) ou la droite (1) du premier ; cross : elle change de côté en route */
export function tangent(p: Disc, c: Disc, side: Side, cross = false) {
  const dx = c.x - p.x, dy = c.y - p.y, d = Math.hypot(dx, dy) || 1, r2 = cross ? -c.r : c.r, dir = Math.atan2(dy, dx), k = Math.acos(Math.max(-1, Math.min(1, (p.r - r2) / d)));
  const n1 = dir + k, n2 = dir - k, n = (Math.cos(n1) < Math.cos(n2)) === (side < 0) ? n1 : n2;
  return {from: n, to: cross ? n + Math.PI : n, a: {x: p.x + p.r * Math.cos(n), y: p.y + p.r * Math.sin(n)}, b: {x: c.x + r2 * Math.cos(n), y: c.y + r2 * Math.sin(n)}};
}
/** un fil entier : il sort du sillon de p (en apparaissant), descend, et s'enroule dans celui de c (en s'effaçant) ; w1, w2 = combien il s'enroule (radians) */
export function thread(p: Disc, c: Disc, side: Side, w1: number, w2: number, cross = false): Pt[] {
  const t = tangent(p, c, side, cross), out: Pt[] = [], s2 = cross ? -side as Side : side, n1 = Math.max(4, Math.ceil(p.r * w1 / 5)), n2 = Math.max(4, Math.ceil(c.r * w2 / 5));
  for (let i = 0; i < n1; i++) { const u = i / n1, g = t.from - side * w1 * (1 - u); out.push({x: p.x + p.r * Math.cos(g), y: p.y + p.r * Math.sin(g), a: u ** 1.4}); }
  const len = Math.hypot(t.b.x - t.a.x, t.b.y - t.a.y), m = Math.max(1, Math.ceil(len / 9));
  for (let i = 0; i <= m; i++) { const u = i / m; out.push({x: t.a.x + (t.b.x - t.a.x) * u, y: t.a.y + (t.b.y - t.a.y) * u, a: 1}); }
  for (let i = 1; i <= n2; i++) { const u = i / n2, g = t.to + s2 * w2 * u; out.push({x: c.x + c.r * Math.cos(g), y: c.y + c.r * Math.sin(g), a: (1 - u) ** 1.2}); }
  return out;
}
/** à chacun son sillon : le disque le plus à gauche (ou à droite) prend le plus grand, ainsi les fils ne se croisent pas. `lo`, `hi` = la bande noire, entre la pochette et le bord. */
export function grooves(xs: number[], cx: number, lo: number, hi: number, shift = 0): {side: Side; r: number}[] {
  const L = xs.map((x, i) => ({x, i})).filter(o => o.x < cx - .5).sort((a, b) => a.x - b.x), R = xs.map((x, i) => ({x, i})).filter(o => o.x >= cx - .5).sort((a, b) => b.x - a.x), out: {side: Side; r: number}[] = [];
  if (R.length > L.length + 1) { const m = R.pop()!; L.push(m); }                                   // celui du milieu va du côté le moins chargé
  const place = (l: typeof L, side: Side) => l.forEach((o, k) => { const n = Math.max(3, l.length); out[o.i] = {side, r: hi - (hi - lo) * (k + .25 + shift * .5) / n}; });
  place(L, -1); place(R, 1); return out;
}

/** un seul sillon pour toute une suite de disques posés en quinconce : il entre par le haut de chacun, en fait le demi-tour, et file vers le suivant.
    legs[i] = le point où commence l'étape i ; mix = où l'on en est entre la couleur d'une étape et celle de la suivante */
export function serpentine(l: Disc[]): {pts: Pt[]; mix: number[]; legs: number[]} {
  const pts: Pt[] = [], mix: number[] = [], legs: number[] = [], T = Math.PI * 2; let into = 0;
  l.forEach((d, i) => {
    const nx = l[i + 1], pv = l[i - 1], dir = (nx ? nx.x > d.x : pv ? pv.x > d.x : true) ? -1 : 1, t = nx ? tangent(d, nx, dir as Side, true) : null; legs.push(pts.length);
    const from = pv ? into : t!.from - dir * 2.7, turn = t ? (((t.from - from) * dir) % T + T) % T : 2.7, n = Math.max(4, Math.ceil(d.r * turn / 5));
    for (let k = 0; k <= n; k++) { const u = k / n, g = from + dir * turn * u; pts.push({x: d.x + d.r * Math.cos(g), y: d.y + d.r * Math.sin(g), a: !pv ? u ** 1.3 : !nx ? (1 - u) ** 1.2 : 1}); mix.push(i); }
    if (!t) return; const m = Math.max(2, Math.ceil(Math.hypot(t.b.x - t.a.x, t.b.y - t.a.y) / 8));
    for (let k = 1; k < m; k++) { const u = k / m; pts.push({x: t.a.x + (t.b.x - t.a.x) * u, y: t.a.y + (t.b.y - t.a.y) * u, a: 1}); mix.push(i + u); } into = t.to;
  });
  legs.push(pts.length - 1); return {pts, mix, legs};
}
/** entre deux couleurs « #rrggbb » */
export function blend(a: string, b: string, u: number): string {
  const p = (s: string) => { const m = /^#?([0-9a-f]{6})$/i.exec(s.trim()); const n = m ? parseInt(m[1], 16) : 0x999999; return [n >> 16, n >> 8 & 255, n & 255]; }, A = p(a), B = p(b);
  return "rgb(" + A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(" ") + ")";
}

export interface Strand { pts: Pt[]; color: string; sure: boolean; /** 1 = son disque est en entier dans l'écran, moins s'il est à moitié sorti */ near: number; /** décalage de sa lumière, pour qu'elles ne partent pas toutes ensemble */ at: number }
/** un trait continu, dont la force change par petites marches (des bouts dessinés un à un feraient des perles) ; `to` = jusqu'à quel point */
function trace(x: CanvasRenderingContext2D, pts: Pt[], to: number, look: (i: number) => [color: string, alpha: number]) {
  const n = Math.min(pts.length - 1, Math.ceil(to)); let was = "", open = false;
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[i + 1], [c, k] = look(i), al = Math.round((a.a + b.a) / 2 * k * 16) / 16, key = al ? c + al : "", f = Math.min(1, to - i);
    if (key !== was) { if (open) x.stroke(); open = !!key; was = key; if (key) { x.beginPath(); x.strokeStyle = c; x.globalAlpha = al; x.moveTo(a.x, a.y); } }
    if (key) x.lineTo(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f);
  }
  if (open) x.stroke();
}
/** dessine ; grow = quelle longueur est déjà tissée (0 à 1) ; beat = l'heure de la lumière qui court (null : à l'arrêt) */
export function weave(x: CanvasRenderingContext2D, list: Strand[], grow: number, beat: number | null) {
  x.lineCap = "butt"; x.lineJoin = "round";
  for (const s of list) {
    const n = s.pts.length - 1; x.lineWidth = s.sure ? 2.1 : 1.4; trace(x, s.pts, grow * n, () => [s.color, (s.sure ? .95 : .62) * s.near]);
    if (beat == null) continue; const run = ((beat + s.at) % 1) * (n + 24) - 12; x.lineWidth = 2.4; trace(x, s.pts, grow * n, i => { const d = Math.abs(i - run); return ["#fff", d < 9 ? (1 - d / 9) ** 1.6 * .9 * s.near : 0]; });
  }
  x.globalAlpha = 1;
}
/** le sillon d'une suite : allumé jusqu'au point `to` (tout entier si on n'écoute pas), avec sa tête de lecture */
export function weaveOne(x: CanvasRenderingContext2D, pts: Pt[], cols: string[], grow: number, to: number | null) {
  x.lineCap = "butt"; x.lineJoin = "round"; x.lineWidth = 2.4; trace(x, pts, grow * (pts.length - 1), i => [cols[i], to == null || i <= to ? 1 : .3]);
  if (to != null && to < pts.length - 1) { const i = Math.floor(to), u = to - i, a = pts[i], b = pts[i + 1], px = a.x + (b.x - a.x) * u, py = a.y + (b.y - a.y) * u; x.fillStyle = "#fff"; x.globalAlpha = .28; x.beginPath(); x.arc(px, py, 8, 0, 7); x.fill(); x.globalAlpha = 1; x.beginPath(); x.arc(px, py, 3.6, 0, 7); x.fill(); }
  x.globalAlpha = 1;
}
/** prépare une toile à la taille de sa boîte */
export function canvasFor(c: HTMLCanvasElement): CanvasRenderingContext2D | null {
  const w = c.clientWidth, h = c.clientHeight, k = Math.min(2, window.devicePixelRatio || 1); if (!w || !h) return null;
  if (c.width !== Math.round(w * k) || c.height !== Math.round(h * k)) { c.width = Math.round(w * k); c.height = Math.round(h * k); }
  const x = c.getContext("2d"); if (!x) return null; x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, w, h); return x;
}
