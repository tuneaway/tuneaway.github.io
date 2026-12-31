/* L'étagère à partager : les mêmes tranches, dans le même ordre, sur les mêmes planches. Rien que des couleurs et des noms, donc prête tout de suite et même sans réseau. */
import type {Album} from "../../core/types";
import {textOn} from "../bac/tint";
import {DISP, drawable, foot, loadPic, png, poster, round} from "../../shared/poster";
import {tintOf} from "./mine";
import {arrange, planks, type Order, type Rec} from "./soir";

const DIV = 24, hash = (s: string) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 9973; return h; };
/** une tranche noire sur fond noir ne se verrait pas : elle garde sa teinte, juste assez éclaircie */
function seen(c: string): string { const v = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), m = Math.max(...v); if (!(m < 72)) return c; const k = 72 - m; return "#" + v.map(x => Math.min(255, Math.round(x + k * (m ? .45 + .55 * x / m : 1))).toString(16).padStart(2, "0")).join(""); }
/** l'épaisseur et la hauteur changent un peu d'un disque à l'autre : c'est ce qui fait une vraie étagère */
export const thick = (r: Rec) => 15 + hash(r.k) % 6, tall = (r: Rec) => 128 - hash(r.k + "h") % 7;
const W = 1080, PAD = 60, TOP = 306, LOW = 190, ROW = 158, MOST = 1350 - TOP - LOW, BIG = 4.2, SMALL = 1.1;
type Row<T> = ({key: string} | Rec<T>)[];
const FACE = 124, GAP = 12, OUT = 30, used = (r: Row<unknown> | undefined) => (r || []).reduce((n, x) => n + ("k" in x ? thick(x) : DIV), 0);
/** la plus grande taille où tout tient ; une très grande collection montre ses premières planches. `face` : garde la place d'un disque posé de face au bout de la dernière planche */
export function plan<T>(L: readonly Rec<T>[], order: Order, color: (r: Rec<T>) => string, face = false, now = Date.now()): {k: number; rows: Row<T>[]} | null {
  const G = arrange(L, order, color, now); let k = BIG, rows: Row<T>[] = [];
  for (; ; k = Math.max(SMALL, k - .05)) { const wide = (W - 2 * PAD) / k; rows = planks(G, wide, thick, DIV); if (!rows.length) rows = [[]]; if (rows.length * ROW * k <= MOST && (!face || used(rows[rows.length - 1]) + GAP + FACE <= wide)) return {k, rows}; if (k <= SMALL) break; }
  return face ? null : {k, rows: rows.slice(0, Math.max(1, Math.floor(MOST / (ROW * k))))};
}
/** de face, le disque qui dépasse de sa pochette s'il a la place */
function faced(c: CanvasRenderingContext2D, pic: HTMLImageElement, right: number, base: number, k: number, free: number, dye: string) {
  const z = FACE * k, out = free >= FACE + GAP + OUT ? OUT * k : 0, x = right - out - z, y = base - z;
  if (out) {
    const r = z * .475, cx = x + z / 2 + out, cy = y + z / 2; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fillStyle = "#0B0B0D"; c.fill(); c.lineWidth = 1; for (let q = r * .42; q < r; q += 3.2 * k * .5) { c.beginPath(); c.arc(cx, cy, q, 0, 7); c.strokeStyle = "rgba(255,255,255,.055)"; c.stroke(); }
    c.beginPath(); c.arc(cx, cy, r * .34, 0, 7); c.fillStyle = dye; c.fill();
  }
  c.save(); c.shadowColor = "rgba(0,0,0,.6)"; c.shadowBlur = 34; c.shadowOffsetY = 10; round(c, x, y, z, z, 1.6 * k); c.fillStyle = "#111"; c.fill(); c.restore(); c.save(); round(c, x, y, z, z, 1.6 * k); c.clip(); c.drawImage(pic, x, y, z, z); c.restore();
}
function spine(c: CanvasRenderingContext2D, x: number, base: number, w: number, h: number, k: number, fill: string, ink: string, bold: string, rest: string) {
  const y = base - h; c.save(); c.beginPath(); c.moveTo(x, base); c.lineTo(x, y + 2 * k); c.quadraticCurveTo(x, y, x + 2 * k, y); c.lineTo(x + w - 2 * k, y); c.quadraticCurveTo(x + w, y, x + w, y + 2 * k); c.lineTo(x + w, base); c.closePath(); c.clip();
  c.fillStyle = fill; c.fillRect(x, y, w, h); const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, "rgba(255,255,255,.2)"); g.addColorStop(.14, "rgba(255,255,255,.05)"); g.addColorStop(.7, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.36)"); c.fillStyle = g; c.fillRect(x, y, w, h);
  c.beginPath(); c.rect(x, y, w, h - 6 * k); c.clip(); c.translate(x + w / 2, y + 9 * k); c.rotate(Math.PI / 2); c.textBaseline = "middle"; c.fillStyle = ink; const z = Math.min(10.4 * k, w * .62);
  c.font = `700 ${z}px ${DISP}`; c.font = `semi-condensed 760 ${z}px ${DISP}`; c.fillText(bold, 0, k * .4); const b = c.measureText(bold + (rest ? "  " : "")).width; if (rest) { c.font = `500 ${z}px ${DISP}`; c.font = `semi-condensed 500 ${z}px ${DISP}`; c.fillText(rest, b, k * .4); }
  c.restore();
}
export interface ShelfImage { title: string; kick: string; list: Rec<Album>[]; order: Order; label(o: Order, key: string): string; /** le disque du soir : sa lumière, et de face s'il reste de la place */ star?: Rec<Album> | null }
export async function shelfPNG(o: ShelfImage): Promise<Blob | null> {
  const url = o.star?.al.cover, pic = url ? await loadPic(drawable(url), 900) : null, whole = plan(o.list, o.order, tintOf)!, with1 = pic ? plan(o.list.filter(r => r.k !== o.star!.k), o.order, tintOf, true) : null;
  const face = !!with1 && with1.k >= whole.k * .66, {k, rows} = face ? with1! : whole, room = rows.length * ROW * k, H = Math.max(1080, Math.min(1350, Math.round(TOP + room + LOW)));
  const {cv, c} = await poster(W, H, o.kick, o.title, pic ? url : null); let base = TOP + (H - TOP - LOW - room) / 2;
  for (const row of rows) {
    base += ROW * k; let x = PAD; const y = base - 2 * k;
    const low = c.createLinearGradient(0, base, 0, base + 16 * k); low.addColorStop(0, "rgba(0,0,0,.42)"); low.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = low; c.fillRect(0, base, W, 16 * k);
    for (const it of row) {
      if ("k" in it) { const w = thick(it) * k, fill = seen(tintOf(it)); spine(c, x, y, w, tall(it) * k, k, fill, textOn(fill), it.al.a, it.al.t); x += w; }
      else { spine(c, x + 2 * k, y, 20 * k, 140 * k, k * 1.6, "#F2EFE9", "#111111", o.label(o.order, it.key), ""); x += DIV * k; }
    }
    if (face && row === rows[rows.length - 1]) faced(c, pic!, W - PAD, y, k, (W - PAD - x) / k, tintOf(o.star!));
    const edge = c.createLinearGradient(PAD - 30, 0, W - PAD + 30, 0); edge.addColorStop(0, "rgba(255,255,255,0)"); edge.addColorStop(.05, "rgba(255,255,255,.34)"); edge.addColorStop(.95, "rgba(255,255,255,.34)"); edge.addColorStop(1, "rgba(255,255,255,0)"); round(c, PAD - 30, y, W - 2 * PAD + 60, Math.max(3, 2 * k), 1); c.fillStyle = edge; c.fill();
  }
  c.textBaseline = "alphabetic"; await foot(c, W, H); return png(cv);
}
