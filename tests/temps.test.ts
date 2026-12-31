import {describe, expect, it} from "vitest";
import {allYears, FIRST, hitsOf, LAST, near, readYear, spread, yearHash} from "../src/features/temps/annees";

describe("Remonter le temps : les données", () => {
  it("chaque année depuis 1950 a de quoi écouter, dans plusieurs pays, sans doublon", () => {
    expect([FIRST, LAST]).toEqual([1950, 2025]); expect(allYears()).toEqual(Array.from({length: 76}, (_, i) => 1950 + i)); const lands = new Set<string>();
    for (const y of allYears()) {
      const H = hitsOf(y), c = new Set(H.map(h => h.cc)); H.forEach(h => lands.add(h.cc)); expect([y, H.length >= 6]).toEqual([y, true]); expect([y, c.size >= 3]).toEqual([y, true]); expect([y, new Set(H.map(h => h.al.a + h.al.hit)).size]).toEqual([y, H.length]);
      for (const h of H) { expect([y, h.al.hit, h.al.year]).toEqual([y, h.al.hit, y]); expect(h.ll).toHaveLength(2); expect(h.al.cc2).toBe(h.cc); expect(/^https:/.test(h.al.cover || "")).toBe(true); }
    }
    expect(lands.size).toBeGreaterThan(50);
  });
  it("toujours les mêmes objets : le lecteur reconnaît la chanson qui joue", () => { expect(hitsOf(1987)[0]).toBe(hitsOf(1987)[0]); expect(hitsOf(1800)).toEqual([]); });
});
describe("Remonter le temps : le reste", () => {
  it("une année hors de la règle est ramenée au bord", () => { expect([near(1900), near(2300), near(1987.4), near(NaN)]).toEqual([1950, 2025, 1987, 2025]); });
  it("les pochettes trop serrées ne sont qu'un point, sauf celle qu'on entend", () => {
    const P = spread([{cc: "FR", p: [100, 100]}, {cc: "BE", p: [110, 95]}, {cc: "JP", p: [300, 100]}, {cc: "AU", p: null}], "BE", 40), o = Object.fromEntries(P.map(p => [p.cc, p.big]));
    expect(o).toEqual({BE: true, FR: false, JP: true});
  });
  it("le lien partagé se relit ; une année impossible ne donne rien", () => { expect(readYear(yearHash(1987))).toBe(1987); for (const bad of ["", "#annee=", "#annee=87", "#annee=1492", "#annee=2999", "#annee=1987x"]) expect(readYear(bad)).toBeNull(); });
});
