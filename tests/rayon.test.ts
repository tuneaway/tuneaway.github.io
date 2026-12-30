import {describe, it, expect} from "vitest";
import {readFileSync} from "node:fs";
import {FACES} from "../src/data/faces";
import {ON_VINYL} from "../src/data/faces-vinyle";
import {dayShelf} from "../src/features/shop/rayon";
import {VEDETTES} from "../src/data/vedettes";

describe("rayon du jour (Shop)", () => {
  const year = Array.from({length: 366}, (_, i) => dayShelf(new Date(2027, 0, 1 + i, 12)));
  it("toute l'année : six disques, six pays, six artistes, chacun avec sa pochette et son année", () => {
    for (const L of year) {
      expect(L).toHaveLength(6); expect(new Set(L.map(a => a.cc2)).size).toBe(6); expect(new Set(L.map(a => a.a.toLowerCase())).size).toBe(6);
      for (const a of L) { expect(a.cover).toMatch(/^https:\/\//); expect(a.year).toBeGreaterThan(1900); }
    }
  });
  it("le grand disque vient d'un genre que tout le monde connaît", () => { for (const L of year) expect(VEDETTES).toContain(L[0].sc); });
  it("seulement des disques qui existent en vinyle, vérifiés un par un (sinon : node tools/shop/vinyles.mjs)", () => {
    const seen = JSON.parse(readFileSync("tools/shop/vinyles.json", "utf8")) as Record<string, number>;
    const face = new Map(FACES.split("\n").map(l => l.split("|")).map(p => [p[0], p[2] + " | " + p[3]]));
    const ids = ON_VINYL.split(" "); expect(ids.length).toBeGreaterThan(300);
    expect(ids.filter(id => seen[face.get(id) || ""] !== 1)).toEqual([]);
    const ok = new Set(ids); for (const L of year) for (const a of L) expect(ok.has(a.sc!)).toBe(true);
  });
  it("le même toute la journée, un autre le lendemain", () => {
    const k = (d: Date) => dayShelf(d).map(a => a.sc).join();
    expect(k(new Date(2027, 2, 3, 0, 5))).toBe(k(new Date(2027, 2, 3, 23, 50)));
    let same = 0; for (let i = 1; i < year.length; i++) if (year[i].map(a => a.sc).join() === year[i - 1].map(a => a.sc).join()) same++; expect(same).toBe(0);
  });
});
