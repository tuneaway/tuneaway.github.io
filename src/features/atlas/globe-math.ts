/* =====================================================================
   GLOBE · calculs purs (testés) : caméra, zoom, placement des étiquettes de scènes.
   ===================================================================== */
import {geoCentroid, geoDistance} from "d3-geo";

export const K_MIN = .8, K_MAX = 40;
/* NIVEAUX DE DÉTAIL : vue globale = les scènes signées ; au zoom, les genres mondiaux apparaissent en fondu,
   puis leurs noms (seulement dans la zone visible, sans chevauchement, au plus WORLD_LABELS_MAX). */
export const K_WORLD_IN = 1.35, K_WORLD_FULL = 1.9, K_WORLD_LABELS = 2.4, WORLD_LABELS_MAX = 24;
/** opacité des points de genres mondiaux selon le zoom (0 en vue globale → 1) */
export const worldAlpha = (k: number) => Math.max(0, Math.min(1, (k - K_WORLD_IN) / (K_WORLD_FULL - K_WORLD_IN)));
/** rayon (px) d'un point de genre : nettement plus gros que les lumières des villes (≈1 px), grandit un peu avec le zoom */
export const worldDotR = (k: number, active = false) => 2.9 + 0.7 * Math.max(0, Math.min(1, (k - K_WORLD_FULL) / 2.1)) + (active ? 1.3 : 0);
/** zoom au-delà duquel on charge les contours détaillés (50m) */
export const K_HI = 3.2;
/** courbe d'animation de caméra (rapide puis douce) */
export const ease = (t: number) => 1 - Math.pow(1 - t, 4);
export const clampK = (k: number) => Math.max(K_MIN, Math.min(K_MAX, k));
export const clampLat = (lat: number) => Math.max(-75, Math.min(75, lat));
/** plus court chemin en longitude (on ne fait jamais le tour par l'autre côté) */
export const lonDelta = (from: number, to: number) => ((to - from + 540) % 360) - 180;
/** fondu de la Terre photo vers la carte vectorielle quand on zoome fort (0 → 1) */
export const vectorFade = (k: number) => Math.max(0, Math.min(1, (k - 4.5) / 3.5));
/** latitude visée pour qu'une scène apparaisse `dy` px au-dessus du centre (place pour la fiche qui monte) */
export function focusLat(lat: number, dy: number | undefined, radiusAtK: number) {
  const dLat = dy ? Math.asin(Math.min(.9, dy / radiusAtK)) * 57.2958 : 0;
  return Math.max(-70, lat - dLat);
}

/* ---------- les noms des genres : chacun a SA place autour de son point, choisie une fois, et n'en bouge plus (demande de Tao, 31/12) ----------
   nom (ligne 1) + « ville · années » (ligne 2). Pas la place ici, à ce zoom ? Le nom s'efface ; il ne tourne jamais autour du point. */
export type Box = [number, number, number, number];
export const overlaps = (a: number[], b: number[]) => !(a[2] < b[0] || a[0] > b[2] || a[3] < b[1] || a[1] > b[3]);
/** les places possibles, la plus naturelle d'abord : à droite, à gauche, puis en biais */
const SIDES: [right: boolean, dy: number][] = [[true, -13], [false, -13], [true, 8], [true, -34], [false, 8], [false, -34]];
export const onRight = (side: number) => SIDES[side][0];
/** le cadre d'un nom de tw × th px, posé à sa place autour du point p */
export function labelBox(p: readonly number[], side: number, tw: number, th: number): Box { const [r, dy] = SIDES[side], x = p[0] + (r ? 9 : -9 - tw), y = p[1] + dy; return [x - 2, y - 2, x + tw + 2, y + th + 2]; }
/** ce qu'il faut pour choisir une place : où, et la taille du texte */
export interface Spot { ll: [number, number]; tw: number; th: number }
/**
 * La place de chaque nom, les plus importants d'abord : celle qui gêne le moins ses voisins, aux zooms où on les lit (px par degré ; le plus serré compte le plus).
 * Calcul sur la carte et non sur l'écran : il ne dépend ni de la vue, ni du doigt.
 */
export function chooseSides(L: readonly Spot[], scales: readonly number[], fixed: readonly (Spot & {side: number})[] = []): number[] {
  const all: (Spot & {side: number})[] = [...fixed, ...L.map(s => ({...s, side: -1}))], far = Math.max(...all.map(s => s.tw), 0) * 2 + 40;
  for (let i = fixed.length; i < all.length; i++) {
    const me = all[i], cost = SIDES.map(() => 0);
    all.forEach((o, j) => { if (j === i) return; const dLat = me.ll[1] - o.ll[1], dLon = lonDelta(me.ll[0], o.ll[0]) * Math.cos((me.ll[1] + o.ll[1]) / 2 / 57.2958);
      scales.forEach((s, n) => { const q = [dLon * s, dLat * s]; if (Math.abs(q[0]) > far || Math.abs(q[1]) > 90) return;
        const theirs = o.side < 0 ? null : labelBox(q, o.side, o.tw, o.th), dot = [q[0] - 4, q[1] - 4, q[0] + 4, q[1] + 4];
        SIDES.forEach((_, k) => { const b = labelBox([0, 0], k, me.tw, me.th); cost[k] += (n + 1) * ((theirs && overlaps(b, theirs) ? 3 : 0) + (overlaps(b, dot) ? 1 : 0)); }); }); });
    me.side = cost.indexOf(Math.min(...cost));
  }
  return all.slice(fixed.length).map(s => s.side);
}
/** un nom à l'écran : son cadre à cette image (null : point caché ou estompé), et s'il se montre */
export interface Tag { _box?: Box | null; _on?: boolean }
/**
 * Lesquels se montrent : entiers dans l'écran (110 px en haut pour l'en-tête, 150 en bas pour le dock) et sans se toucher.
 * Un nom déjà là passe avant les autres et se laisse frôler (3 px) : rien ne clignote quand la carte glisse.
 */
export function showTags(L: readonly Tag[], screen: {w: number; h: number}, placed: Box[], max = Infinity, lead: readonly unknown[] = []) {
  let n = 0; const one = L.filter(t => lead.includes(t)), was = L.filter(t => t._on && !one.includes(t)), rest = L.filter(t => !t._on && !one.includes(t));
  for (const [group, slack] of [[one, 3], [was, 3], [rest, 0]] as const) for (const t of group) {
    const b = t._box; t._on = false; if (!b || n >= max || b[0] < 6 || b[2] > screen.w - 6 || b[1] < 110 || b[3] > screen.h - 150) continue;
    if (placed.some(o => overlaps([b[0] + slack, b[1] + slack, b[2] - slack, b[3] - slack], o))) continue; t._on = true; placed.push(b); n++;
  }
}
/** ligne 2 d'une étiquette de scène : « Tokyo · 1975–1989 » */
export const sceneSub = (sc: {lieu: string; annees: string}) => sc.lieu.split(" · ")[0] + " · " + sc.annees.replace(/\s/g, "");

/* ---------- tracés visibles (fluidité) ----------
   Les frontières et les côtes sont indexées une fois au chargement : chaque morceau (≤ 48 points) garde son cercle
   englobant sur le globe. À chaque image, on ne dessine que les morceaux qui peuvent toucher l'écran — le rendu est
   identique (rien de visible n'est retiré), mais au zoom on passe de ~62 000 segments à quelques milliers. */
export interface Line { coords: GeoJSON.Position[]; c: [number, number]; r: number }
export const LINE_CHUNK = 48;
export function indexLines(ml: GeoJSON.MultiLineString, chunk = LINE_CHUNK): Line[] {
  const parts: GeoJSON.Position[][] = [];
  for (const cs of ml.coordinates) { if (cs.length <= chunk) { parts.push(cs); continue; } for (let i = 0; i < cs.length - 1; i += chunk - 1) parts.push(cs.slice(i, i + chunk)); }
  return parts.map(cs => {
    let c = geoCentroid({type: "LineString", coordinates: cs}) as [number, number];
    if (!isFinite(c[0]) || !isFinite(c[1])) c = [cs[0][0], cs[0][1]];
    let r = 0; for (const q of cs) r = Math.max(r, geoDistance(c, q as [number, number]));
    return {coords: cs, c, r};
  });
}
/** angle (radians, depuis le centre de la vue) au-delà duquel rien n'est à l'écran : l'hémisphère, ou moins quand on zoome */
export function viewAngle(scale: number, w: number, h: number, cy: number) {
  const d = Math.hypot(w / 2, Math.max(cy, h - cy));
  return d >= scale ? Math.PI / 2 : Math.asin(d / scale);
}
/** les morceaux qui peuvent apparaître dans la vue (marge de sécurité de 0,03 rad) */
export function linesInView(lines: Line[], center: [number, number], angle: number): GeoJSON.MultiLineString {
  const out: GeoJSON.Position[][] = [];
  for (const l of lines) if (geoDistance(center, l.c) - l.r < angle + .03) out.push(l.coords);
  return {type: "MultiLineString", coordinates: out};
}
