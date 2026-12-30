import {describe, it, expect} from "vitest";
import {frame, spread} from "../src/features/atlas/route-map";
import {BOTTOM, MAP_W, TOP, proj} from "../src/features/quiz/map";

const at = (ll: [number, number]) => proj(ll)! as [number, number];
describe("carte du vol", () => {
  const trips: Record<string, [number, number][]> = {
    "New York, Lagos, Tokyo": [[-74, 40.7], [3.4, 6.5], [139.7, 35.7]], "Paris, Bruxelles, Berlin": [[2.35, 48.9], [4.35, 50.8], [13.4, 52.5]],
    "Los Angeles, Auckland, Le Cap": [[-118, 34], [174.8, -36.8], [18.4, -33.9]], "une seule ville": [[-58.4, -34.6]],
  };
  it("toutes les villes sont dans le cadre, et la carte remplit toujours la fenêtre", () => {
    for (const [name, L] of Object.entries(trips)) for (const [w, h] of [[393, 209], [320, 176], [560, 196]]) {
      const P = L.map(at), f = frame(P, w, h);
      for (const [x, y] of P) { const X = x * f.k + f.x, Y = y * f.k + f.y; expect(X, name).toBeGreaterThan(0); expect(X, name).toBeLessThan(w); expect(Y, name).toBeGreaterThan(40); expect(Y, name).toBeLessThan(h); }
      expect(f.x).toBeLessThanOrEqual(.01); expect(f.x + MAP_W * f.k).toBeGreaterThanOrEqual(w - .01);
      expect(f.y + TOP * f.k).toBeLessThanOrEqual(.01); expect(f.y + BOTTOM * f.k).toBeGreaterThanOrEqual(h - .01);
    }
  });
  it("deux villes voisines : les pochettes ne se recouvrent pas et restent dans la carte", () => {
    const Q = spread([[100, 90], [104, 96], [110, 88]], 393);
    for (const [x] of Q) { expect(x).toBeGreaterThanOrEqual(28); expect(x).toBeLessThanOrEqual(365); }
    const X = Q.map(q => q[0]).sort((a, b) => a - b); expect(X[1] - X[0]).toBeGreaterThan(48); expect(X[2] - X[1]).toBeGreaterThan(48);
  });
});
