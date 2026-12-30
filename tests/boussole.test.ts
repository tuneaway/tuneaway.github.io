import {describe, expect, it} from "vitest";
import {engraved, HOLE, homeOf, layout, nearest, path, RIM, sectors} from "../src/features/boussole/plate";
import {around} from "../src/features/racines/graph";
import {faceOf} from "../src/features/racines/faces";

const p = layout(["soul"]), TAU = Math.PI * 2, angle = (x: number, y: number) => Math.atan2(x, -y);
describe("la Boussole : le plan du disque", () => {
  it("pose chaque genre une seule fois, dans les sillons, et seulement s'il s'écoute", () => {
    expect(p.dots.length).toBeGreaterThan(450); expect(new Set(p.dots.map(d => d.id)).size).toBe(p.dots.length);
    for (const d of p.dots) { const r = Math.hypot(d.x, d.y); expect(r).toBeGreaterThan(HOLE); expect(r).toBeLessThan(RIM); expect(faceOf(d.id), d.id).toBeTruthy(); }
  });
  it("le tour du monde se referme, sans trou ni chevauchement, et chaque genre est du côté de son pays", () => {
    const s = p.sectors; expect(s[s.length - 1].to - s[0].from).toBeCloseTo(TAU, 6); for (let i = 1; i < s.length; i++) expect(s[i].from).toBeCloseTo(s[i - 1].to, 9);
    for (const d of p.dots) { const z = s.find(x => x.cc === d.cc)!; let a = angle(d.x, d.y); while (a < z.from - 1e-6) a += TAU; expect(a).toBeLessThanOrEqual(z.to + 1e-6); }
  });
  it("plus on s'éloigne du centre, plus la parenté est lointaine", () => {
    const l = [...p.dots].sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y)), k = Math.floor(l.length / 4), mean = (x: typeof l) => x.reduce((s, d) => s + d.d, 0) / x.length;
    expect(mean(l.slice(0, k))).toBeLessThan(mean(l.slice(k, 2 * k))); expect(mean(l.slice(2 * k, 3 * k))).toBeLessThan(mean(l.slice(-k)));
  });
  it("le trait part d'un genre de départ et arrive au bon endroit, même quand une étape n'a pas de disque", () => {
    const near = around(["soul"], 99); for (const d of p.dots) { const w = path(p, d.id); expect(w[w.length - 1].id).toBe(d.id); expect(w[0].id).toBe("soul"); expect(w.length - 1).toBeLessThanOrEqual(d.steps); expect(near.get(d.id)!.src).toBe("soul"); }
  });
  it("le doigt trouve toujours quelque chose, le plus proche d'abord", () => { for (const [x, y] of [[0, 0], [.9, 0], [-.5, .5], [.1, -.8]]) { const n = nearest(p, x, y, 6); expect(n).toHaveLength(6); expect(Math.hypot(n[0].x - x, n[0].y - y)).toBeLessThan(.36); } });
  it("le tour nomme les grands pays, puis les régions, sans jamais se marcher dessus", () => {
    const g = engraved(sectors(p.dots.map(d => d.id))); expect(g.some(x => x.cc === "US")).toBe(true); expect(g.some(x => x.cc === "UK")).toBe(true); expect(g.some(x => x.region === "Afrique")).toBe(true);
    for (let i = 1; i < g.length; i++) expect(g[i].at - g[i].w / 2).toBeGreaterThanOrEqual(g[i - 1].at + g[i - 1].w / 2 - 1e-9);
  });
  it("part de ce qu'on écoute : le plus écouté et le plus récent d'abord, quatre genres au plus, rien d'inconnu", () => {
    const now = 2e12, d = 864e5, log = [{sc: "techno", t: now - d}, {sc: "techno", t: now - 2 * d}, {sc: "soul", t: now - 400 * d}, {sc: "soul", t: now - 400 * d}, {sc: "nimporte", t: now}, {sc: null, t: now}, {sc: "disco", t: now}, {sc: "funk", t: now - d}, {sc: "blues", t: now - d}];
    const h = homeOf(log, [], now); expect(h[0]).toBe("techno"); expect(h).toHaveLength(4); expect(h).not.toContain("nimporte"); expect(homeOf([], ["reggae"], now)).toEqual(["reggae"]); expect(homeOf([], [], now)).toEqual([]);
  });
});
