/* L'image du passeport à partager : une page de papier posée dans la pièce, les tampons dessus, les pochettes dessous s'il reste de la place. */
import {clip, drawable, foot, INK, loadPic, png, poster, round, text} from "../../shared/poster";
import {BOX_H, BOX_W, drawPaper, drawStamp, lookOf, type Words} from "./stamp";
import type {Visit} from "./visits";

export interface PassImage { title: string; kick: string; by?: string | null; stamps: Visit[]; words: (v: Visit) => Words; line: string; covers: string[] }
export async function passportPNG(o: PassImage): Promise<Blob | null> {
  const W = 1080, H = 1350, {cv, c} = await poster(W, H, o.kick, o.title, o.by), n = o.stamps.length, cols = n > 4 || n === 3 ? 3 : 2, rows = Math.max(1, Math.ceil(n / cols)), px = 60, py = 300, pw = W - 2 * px;
  const cw = (pw - 60) / cols, sw = Math.min(cw * .96, 372), ch = sw * BOX_H / BOX_W + 34, ph = Math.round(rows * ch + 56);
  if (n) {
    /* le papier, avec l'ombre de la page */
    c.save(); c.shadowColor = "rgba(0,0,0,.55)"; c.shadowBlur = 60; c.shadowOffsetY = 26; round(c, px, py, pw, ph, 30); c.fillStyle = "#DFDDE8"; c.fill(); c.restore();
    const sheet = document.createElement("canvas"); sheet.width = pw; sheet.height = ph; const s = sheet.getContext("2d"); if (s) { drawPaper(s, pw, ph, 2.2); c.save(); round(c, px, py, pw, ph, 30); c.clip(); c.drawImage(sheet, px, py); c.restore(); }
    o.stamps.forEach((v, i) => {
      const row = Math.floor(i / cols), here = Math.min(cols, n - row * cols), look = lookOf(v.code), ink = document.createElement("canvas"); if (!drawStamp(ink, o.words(v), look, sw, 1)) return;
      const x = px + pw / 2 + (i % cols - (here - 1) / 2) * cw + look.dx * 9, y = py + 28 + ch * (row + .5) + look.dy * 10; c.save(); c.translate(x, y); c.rotate(look.turn * Math.PI / 180); c.globalAlpha = .92; c.drawImage(ink, -ink.width / 2, -ink.height / 2); c.restore();
    });
  }
  let y = n ? py + ph + 70 : py + 40; text(c, o.line, 80, y, 660, 38, INK, {max: W - 160}); y += 34;
  /* les pochettes, tant qu'il reste de la place au-dessus de la signature */
  const z = 218, room = H - 176 - y, pics = room >= z ? (await Promise.all(o.covers.slice(0, 8).map(u => loadPic(drawable(u))))).filter(p => !!p) : [], lines = room >= 2 * z + 16 && pics.length > 4 ? 2 : 1;
  pics.slice(0, 4 * lines).forEach((p, i) => { const x = 80 + i % 4 * (z + 16), t = y + Math.floor(i / 4) * (z + 16); c.save(); round(c, x, t, z, z, 14); c.clip(); c.drawImage(p, x, t, z, z); c.restore(); });
  if (!n && !pics.length) clip(c, "Tuneaway", 80, y + 40, 600, 34, INK, W - 160);
  await foot(c, W, H); return png(cv);
}
