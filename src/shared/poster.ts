/* Images à partager (wishlist, passeport, année, goûts) : la même pièce sombre que l'appli, éclairée par un disque de la personne, et la même police. */
import {geoMercator, geoPath, geoInterpolate} from "d3-geo";
import {feature} from "topojson-client";
import {paintLight} from "../app/aura";
export const INK = "#FFFFFF", MUT = "rgba(255,255,255,.68)", FAINT = "rgba(255,255,255,.18)", FILL = "rgba(255,255,255,.13)", BG = "#000000";
export const DISP = '"Mona Sans Variable",-apple-system,"Helvetica Neue",Arial,sans-serif';
/** l'orange officiel : une image qui sort de l'appli garde les couleurs de Tuneaway, même si la personne en a choisi une autre */
export const COP = "#FF6B1F";
/** à l'écran, en revanche, le trajet prend la couleur choisie */
export const screenCop = () => getComputedStyle(document.documentElement).getPropertyValue("--cop2").trim() || COP;
export type LL = [number, number];
let land: Promise<GeoJSON.FeatureCollection> | null = null;
export const loadLand = () => (land = land || fetch("geo/countries-110m.json").then(r => r.json()).then(t => { const f = feature(t, t.objects.countries) as unknown as GeoJSON.FeatureCollection; f.features = f.features.filter(x => Number(x.id) !== 10); return f; }).catch(e => { land = null; throw e; }));

/** carte du monde plate avec le trajet d'un disque à l'autre ; hauteur utile ≈ 0,57 × largeur */
export function drawMap(c: CanvasRenderingContext2D, world: GeoJSON.FeatureCollection | null, x: number, y: number, w: number, route: LL[], k = 1, cop = COP) {
  const p = geoMercator().scale(w / (2 * Math.PI)).rotate([-11, 0]).translate([x + w / 2, 0]), off = y - p([11, 80])![1]; p.translate([x + w / 2, off]); const path = geoPath(p, c);
  if (world) { c.beginPath(); world.features.forEach(f => path(f)); c.fillStyle = "rgba(255,255,255,.14)"; c.fill(); c.strokeStyle = "rgba(255,255,255,.24)"; c.lineWidth = .4 * k; c.stroke(); }
  c.strokeStyle = cop; c.globalAlpha = .85; c.lineWidth = 1.1 * k; c.lineCap = c.lineJoin = "round"; c.beginPath();
  for (let i = 1; i < route.length; i++) { const it = geoInterpolate(route[i - 1], route[i]); let last = NaN; for (let j = 0; j <= 24; j++) { const q = p(it(j / 24))!; if (j && Math.abs(q[0] - last) < w / 2) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); last = q[0]; } }
  c.stroke(); c.globalAlpha = 1; c.fillStyle = cop;
  new Set(route.map(r => r.join())).forEach(s => { const q = p(s.split(",").map(Number) as LL)!; c.beginPath(); c.arc(q[0], q[1], 3.2 * k, 0, 7); c.fill(); });
}
/** une affiche : la lumière du disque `by`, un titre franc, dessous de qui ou de quand il s'agit. La police est attendue avant de dessiner. */
export async function poster(w: number, h: number, kick: string, title: string, by?: string | null) {
  try { await document.fonts.load(`760 80px ${DISP}`); } catch (e) { /* police du téléphone */ }
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const c = cv.getContext("2d")!;
  c.fillStyle = BG; c.fillRect(0, 0, w, h); await paintLight(c, w, h, by).catch(() => {}); c.textBaseline = "alphabetic";
  text(c, title, 74, 186, 790, 118, INK, {max: w - 148, wide: true}); text(c, kick, 80, 246, 500, 36, MUT, {max: w - 160});
  return {cv, c};
}
/** en bas : le logo officiel, le nom, l'adresse */
export async function foot(c: CanvasRenderingContext2D, w: number, h: number) {
  const y = h - 128, im = await loadPic("apple-touch-icon.png", 4000); let x = 80;
  if (im) { c.save(); round(c, 80, y, 64, 64, 16); c.clip(); c.drawImage(im, 80, y, 64, 64); c.restore(); x = 164; }
  text(c, "Tuneaway", x, y + 45, 730, 38, INK, {wide: true}); text(c, "tuneaway.github.io", w - 80, y + 44, 500, 30, MUT, {right: true});
}
/** un rectangle aux coins arrondis, prêt à remplir ou à découper */
export function round(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
/** plus c'est grand, plus c'est serré. `wide` : la coupe large de la police (ignorée par un téléphone qui ne sait pas la dessiner) */
function face(c: CanvasRenderingContext2D, weight: number, size: number, font = DISP, wide = false) {
  c.font = `${weight} ${size}px ${font}`; if (wide) c.font = `semi-expanded ${weight} ${size}px ${font}`;
  (c as CanvasRenderingContext2D & {letterSpacing?: string}).letterSpacing = (size * (size > 90 ? -.055 : size > 44 ? -.04 : size > 33 ? -.022 : -.008)).toFixed(2) + "px";
}
/** texte ajusté : la taille baisse jusqu'à tenir dans max ; right : x est le bord droit */
export function text(c: CanvasRenderingContext2D, s: string, x: number, y: number, weight: number, size: number, color: string, o: {font?: string; max?: number; wide?: boolean; right?: boolean} = {}) {
  let z = size; face(c, weight, z, o.font, o.wide); while (o.max && z > 20 && c.measureText(s).width > o.max) { z -= 2; face(c, weight, z, o.font, o.wide); }
  const w = c.measureText(s).width; c.fillStyle = color; c.fillText(s, o.right ? x - w : x, y); return w;
}
/** texte coupé avec « … » pour tenir dans max, à taille fixe */
export function clip(c: CanvasRenderingContext2D, s: string, x: number, y: number, weight: number, size: number, color: string, max: number, font = DISP) {
  face(c, weight, size, font); c.fillStyle = color; let z = s; while (z && c.measureText(z === s ? z : z + "…").width > max) z = z.slice(0, -1).trimEnd(); c.fillText(z === s ? z : z + "…", x, y);
}
/** la même pochette, dans une taille que l'app ne demande nulle part ailleurs : la copie gardée par le téléphone pour l'affichage
 *  ne peut pas être dessinée dans une image (Apple et Deezer l'autorisent, mais seulement si on le demande au chargement) */
export const drawable = (u?: string | null, z = 480) => !u ? null : /mzstatic\.com\//.test(u) ? u.replace(/\/\d+x\d+bb\./, `/${z}x${z}bb.`) : /dzcdn\.net\//.test(u) ? u.replace(/\/\d+x\d+-/, `/${z}x${z}-`) : /^https:\/\/coverartarchive\.org\//.test(u) ? u : null;
/** une pochette prête à dessiner ; null si elle n'arrive pas (réseau, refus).
 *  Téléchargée d'abord, puis affichée depuis le téléphone : Safari refuse parfois d'enregistrer un dessin fait avec une image venue d'un autre site,
 *  même autorisée, quand elle est passée par le service worker. */
export async function loadPic(u: string | null, ms = 7000): Promise<HTMLImageElement | null> {
  if (!u) return null; const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms); let url = "";
  try {
    const r = await fetch(u, {mode: "cors", credentials: "omit", referrerPolicy: "no-referrer", signal: ac.signal}); if (!r.ok) return null;
    url = URL.createObjectURL(await r.blob()); const im = new Image();
    await new Promise<void>((ok, ko) => { im.onload = () => ok(); im.onerror = () => ko(new Error("image")); im.src = url; }); return im;
  } catch (e) { return null; } finally { clearTimeout(t); if (url) setTimeout(() => URL.revokeObjectURL(url), 60000); }
}
/** avec des photos : JPEG, dix fois plus léger qu'un PNG (envoi, messageries) */
export const jpg = (cv: HTMLCanvasElement) => new Promise<Blob | null>(res => cv.toBlob(res, "image/jpeg", .92));
export const png = (cv: HTMLCanvasElement) => new Promise<Blob | null>(res => cv.toBlob(res, "image/png"));
/** partage un fichier. Une image part SEULE : avec un texte à côté, l'iPhone ne montre plus l'image et plusieurs applis n'envoient que le texte (feuille de partage du téléphone) ; sinon le télécharge */
export async function shareFile(blob: Blob, name: string, type: string, txt: string) {
  const file = new File([blob], name, {type});
  try { if (navigator.canShare && navigator.canShare({files: [file]})) { await navigator.share(/^image\//.test(type) ? {files: [file]} : {files: [file], text: txt}); return; } } catch (e) { if ((e as DOMException)?.name === "AbortError") return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}
