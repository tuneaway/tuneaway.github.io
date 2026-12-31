import {describe, expect, it} from "vitest";
import {readFileSync} from "node:fs";
import {allYears, fan, FIRST, hitsOf, LAST, near, readYear, spread, under, yearHash, type Hit} from "../src/features/temps/annees";
import {ukey} from "../src/core/util";
import {COUNTRIES} from "../src/data/countries";

describe("Remonter le temps : les données", () => {
  it("chaque année depuis 1950 a de quoi écouter, dans plusieurs pays, sans doublon", () => {
    expect([FIRST, LAST]).toEqual([1950, 2025]); expect(allYears()).toEqual(Array.from({length: 76}, (_, i) => 1950 + i)); const lands = new Set<string>();
    for (const y of allYears()) {
      const H = hitsOf(y), c = new Set(H.map(h => h.cc)); H.forEach(h => lands.add(h.cc)); expect([y, H.length >= 6]).toEqual([y, true]); expect([y, c.size >= 3]).toEqual([y, true]); expect([y, new Set(H.map(h => h.al.a + h.al.hit)).size]).toEqual([y, H.length]);
      for (const h of H) { expect([y, h.al.hit, h.al.year]).toEqual([y, h.al.hit, y]); expect(h.ll).toHaveLength(2); expect(h.al.cc2).toBe(h.cc); expect(/^https:/.test(h.al.cover || "")).toBe(true); }
    }
    expect(lands.size).toBeGreaterThan(50);
  });
  it("les disques de l'année : la bonne année, un pays connu, une ville sur Terre, un seul par artiste ; à partir de 1970, de quoi toucher partout", () => {
    const LANDS = new Set((COUNTRIES as unknown as {c: string}[]).map(c => c.c)), bad: string[] = [];
    for (const y of allYears()) {
      const f = JSON.parse(readFileSync(`public/temps/${y}.json`, "utf8")) as {at: ([number, number] | 0)[]; d: [number, string, number, string, string, string, string, string, number, number][]}, H = hitsOf(y), sung = new Set(H.map(h => ukey(h.al.a))), who = f.d.map(r => ukey(r[6]));
      if (f.at.length !== H.length) bad.push(y + " : villes des chansons"); if (new Set(who).size !== who.length || who.some(w => sung.has(w))) bad.push(y + " : artiste en double"); if (y >= 1970 && (f.d.length < 60 || new Set(f.d.map(r => r[7])).size < 15)) bad.push(y + " : trop peu");
      for (const r of f.d) if (r[2] !== y || !LANDS.has(r[7]) || Math.abs(r[8]) > 180 || Math.abs(r[9]) > 85 || !r[3] || !r[1]) bad.push(y + " : " + r[1]);
    }
    expect(bad).toEqual([]);
  });
  it("toujours les mêmes objets : le lecteur reconnaît la chanson qui joue", () => { expect(hitsOf(1987)[0]).toBe(hitsOf(1987)[0]); expect(hitsOf(1800)).toEqual([]); });
});
describe("Remonter le temps : le reste", () => {
  it("une année hors de la règle est ramenée au bord", () => { expect([near(1900), near(2300), near(1987.4), near(NaN)]).toEqual([1950, 2025, 1987, 2025]); });
  it("les pochettes trop serrées ne sont qu'un point, sauf celle qu'on entend", () => {
    const at: ([number, number] | null)[] = [[100, 100], [110, 95], [300, 100], null]; expect(spread(at, 1, 40)).toEqual(["dot", "big", "big", null]); expect(spread(at, -1, 40)).toEqual(["big", "dot", "big", null]); expect(spread(at, 3, 40)).toEqual(["big", "dot", "big", null]);
  });
  it("le doigt prend le disque le plus proche, une pochette avant un point, et rien si c'est trop loin ou derrière le globe", () => {
    const at: ([number, number] | null)[] = [[100, 100], [118, 100], [300, 100], null], k = spread(at, -1, 40); expect([under(at, k, 104, 100), under(at, k, 110, 100), under(at, k, 121, 100), under(at, k, 290, 108), under(at, k, 200, 100)]).toEqual([0, 0, 1, 2, -1]);
  });
  it("plusieurs disques dans la même ville : chacun a sa place, tout près, et deux n'ont jamais la même", () => {
    const l = Array.from({length: 24}, () => ({cc: "UK", ll: [-.1, 51.5], al: {}}) as unknown as Hit); fan(l); expect(l[0].ll).toEqual([-.1, 51.5]);
    for (const [i, a] of l.entries()) { expect(Math.abs(a.ll[1] - 51.5)).toBeLessThan(3); for (const b of l.slice(i + 1)) expect(Math.hypot((a.ll[0] - b.ll[0]) * .62, a.ll[1] - b.ll[1])).toBeGreaterThan(.4); }
  });
  it("le lien partagé se relit ; une année impossible ne donne rien", () => { expect(readYear(yearHash(1987))).toBe(1987); for (const bad of ["", "#annee=", "#annee=87", "#annee=1492", "#annee=2999", "#annee=1987x"]) expect(readYear(bad)).toBeNull(); });
});
