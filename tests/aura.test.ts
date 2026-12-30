/* La lumière du disque : quelle que soit la pochette, le texte posé dessus se lit, et le noir reste noir en bas. */
import {describe, it, expect} from "vitest";
import {bound, clarity, field, gridOf, LIGHT_MAX} from "../src/app/aura";

const lin = (v: number) => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
const lum = (r: number, g: number, b: number) => .2126 * lin(r) + .7152 * lin(g) + .0722 * lin(b);
/** contraste d'un blanc à `a` d'opacité posé sur la couleur c */
const contrast = (c: number[], a: number) => { const t = c.map(v => a * 255 + (1 - a) * v); return (lum(t[0], t[1], t[2]) + .05) / (lum(c[0], c[1], c[2]) + .05); };
const cover = (paint: (x: number, y: number) => number[]) => { const px = new Uint8ClampedArray(32 * 32 * 4); for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) px.set([...paint(x, y), 255], (y * 32 + x) * 4); return px; };
const COVERS: [string, Uint8ClampedArray][] = [
  ["blanche", cover(() => [255, 255, 255])], ["noire", cover(() => [0, 0, 0])], ["jaune vif", cover(() => [255, 240, 0])], ["cyan", cover(() => [0, 255, 255])], ["rose fluo", cover(() => [255, 0, 200])],
  ["bleu pur", cover(() => [0, 0, 255])], ["damier", cover((x, y) => (x + y) % 2 ? [255, 255, 255] : [0, 0, 0])], ["arc-en-ciel", cover((x, y) => [x * 8, y * 8, 255 - x * 8])]
];
const VIEWS = ["bac", "deck", "shop", "comm", "coll", "prof", "recap", "tq", "quiz", "musee", "alb"], W = 48, H = 104;

describe("la lumière du disque", () => {
  it.each(COVERS)("pochette %s : le texte secondaire garde 4,5:1 partout, sur tous les écrans", (_, px) => {
    const g = gridOf(px, 32, 32), out = new Uint8ClampedArray(W * H * 4);
    for (const v of VIEWS) { field(g, out, W, H, v); let worst = 99; for (let i = 0; i < out.length; i += 4) worst = Math.min(worst, contrast([out[i], out[i + 1], out[i + 2]], .72)); expect(worst, v).toBeGreaterThanOrEqual(4.5); }
  });
  it("la clarté est plafonnée, et un bleu pur ne devient pas fluo", () => {
    for (const c of [[1, 1, 1], [1, .9, 0], [0, 0, 1], [.02, .02, .02]] as [number, number, number][]) { const o = bound(c); expect(.2126 * o[0] + .7152 * o[1] + .0722 * o[2]).toBeLessThanOrEqual(LIGHT_MAX + 1e-9); expect(Math.max(...o)).toBeLessThanOrEqual(.34 + 1e-9); }
  });
  it("la clarté d'une pochette va du noir au blanc", () => { expect(clarity(COVERS[1][1])).toBe(0); expect(clarity(COVERS[0][1])).toBeCloseTo(1, 5); expect(clarity(COVERS[6][1])).toBeCloseTo(.5, 2); expect(clarity([])).toBe(0); });
  it("loin du disque, le noir est noir", () => {
    const out = new Uint8ClampedArray(W * H * 4); field(gridOf(COVERS[2][1], 32, 32), out, W, H, "deck");
    for (let x = 0; x < W; x++) { const i = ((H - 1) * W + x) * 4; expect([out[i], out[i + 1], out[i + 2]]).toEqual([0, 0, 0]); }
  });
});
