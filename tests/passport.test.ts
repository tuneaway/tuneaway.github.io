/* Passeport : qui est entré où, quand, par quel genre ; la semaine ; les tampons toujours les mêmes et lisibles sur le papier. */
import {describe, expect, it} from "vitest";
import {daysOf, freshSince, machineLines, visits} from "../src/features/passport/visits";
import {INKS, lookOf, SHAPES, split, twoLines} from "../src/features/passport/stamp";
import {byNear, type Stamp} from "../src/features/collection/progress";
import {COUNTRIES} from "../src/data/countries";
import type {Explore, LogEntry} from "../src/core/store";

const T0 = Date.UTC(2026, 11, 1, 12), D = 864e5, land = (g: string) => ({citypop: "JP", ska: "JM", grime: "UK", zouk: "FR"} as Record<string, string>)[g] || null;
const play = (k: string, t: number, c: string, g: string | null = null): LogEntry => ({k, t, a: k, al: k, cover: null, y: 1980, c, sc: g, g: null}) as LogEntry;
const EX = (o: Partial<Explore>) => ({g: {}, sc: {}, c: {}, fl: 0, stops: 0, ...o}) as Explore;

describe("visites : un tampon par pays", () => {
  it("la première fois compte, avec le genre par lequel on est entré", () => {
    const V = visits(EX({sc: {citypop: T0 + D}, g: {ska: T0 + 3 * D}, c: {JP: T0 + D, JM: T0 + 3 * D}}), [play("a", T0 + 5 * D, "JP", "citypop"), play("b", T0, "JM", "ska")], [], land);
    expect(V).toEqual([{code: "JM", at: T0, by: "ska"}, {code: "JP", at: T0 + D, by: "citypop"}]);
  });
  it("les deux codes du Royaume-Uni ne font qu'un tampon", () => {
    expect(visits(EX({c: {GB: T0, UK: T0 + D}, g: {grime: T0}}), [play("a", T0 + 2 * D, "GB")], ["GB"], land)).toEqual([{code: "UK", at: T0, by: "grime"}]);
  });
  it("un genre d'ailleurs ne devient jamais la porte d'un pays ; une date d'avant l'appli n'est pas une date", () => {
    expect(visits(EX({c: {NG: 3}}), [play("a", T0, "NG", "citypop")], [], land)).toEqual([{code: "NG", at: T0, by: null}]);
    expect(visits(EX({c: {BR: 7}}), [], [], land)[0].at).toBeNull();
  });
  it("les pays d'anciennes écoutes, sans date, passent en premier", () => {
    expect(visits(EX({c: {FR: T0}}), [], ["BR", "FR"], land).map(v => v.code)).toEqual(["BR", "FR"]);
  });
  it("rien de nouveau la toute première fois, puis seulement ce qui est arrivé depuis", () => {
    const V = visits(EX({c: {FR: T0, JP: T0 + D}}), [], [], land); expect(freshSince(V, undefined)).toEqual([]); expect(freshSince(V, T0)).toEqual(["JP"]);
  });
});

describe("la semaine", () => {
  it("sept jours, chaque disque une fois par jour, le dernier écouté d'abord", () => {
    const from = new Date(2026, 11, 28), at = (d: number, h: number) => new Date(2026, 11, 28 + d, h).getTime(), W = daysOf(from, [play("a", at(0, 9), "JP"), play("a", at(0, 10), "JP"), play("b", at(0, 11), "JP"), play("a", at(6, 23), "JP")]);
    expect(W.map(d => d.items.map(e => e.k).join(""))).toEqual(["ba", "", "", "", "", "", "a"]); expect(W[6].at.getDate()).toBe(3);
  });
});

describe("les tampons", () => {
  const codes = (COUNTRIES as unknown as {c: string}[]).map(c => c.c);
  it("un pays garde toujours le même tampon, et reste dans sa case", () => {
    for (const c of codes) { const a = lookOf(c); expect(lookOf(c)).toEqual(a); expect(SHAPES).toContain(a.shape); expect(Math.abs(a.turn)).toBeLessThanOrEqual(12); expect(Math.max(Math.abs(a.dx), Math.abs(a.dy))).toBeLessThanOrEqual(1); }
    expect(new Set(codes.map(c => lookOf(c).shape)).size).toBe(SHAPES.length);
  });
  it("chaque encre se lit sur le papier, même un peu passée", () => {
    const lin = (v: number) => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, rgb = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), Y = (c: number[]) => .2126 * lin(c[0]) + .7152 * lin(c[1]) + .0722 * lin(c[2]);
    const paper = rgb("#D5E0EA"); for (const [n, h] of Object.entries(INKS)) { const on = rgb(h).map((v, i) => v * .9 + paper[i] * .1); expect([n, (Y(paper) + .05) / (Y(on) + .05) > 4.5]).toEqual([n, true]); }
  });
  it("un long nom de pays se coupe entre deux mots ; la date se sépare de l'année", () => {
    expect(twoLines("JAPON")).toEqual(["JAPON"]); expect(twoLines("RÉPUBLIQUE DOMINICAINE")).toEqual(["RÉPUBLIQUE", "DOMINICAINE"]);
    expect(split("12 DÉC 2026")).toEqual(["12 DÉC", "2026"]);
  });
  it("la bande de la page d'identité : 36 signes, sans accent, le dernier pays au bout", () => {
    const [a, b] = machineLines("Zoé d'Été 3", ["JP", "FR"]); expect([a.length, b.length]).toEqual([36, 36]); expect(a).toMatch(/^P<TWYZOE<D<ETE<3<<TUNEAWAY<+$/); expect(b).toMatch(/^JP<FR<+$/);
    expect(machineLines("", Array.from({length: 40}, () => "US"))[1]).toHaveLength(36);
  });
});

it("succès : le plus proche d'abord, ceux qu'on a déjà à la fin", () => {
  const s = (id: string, n: number, of: number): Stamp => ({id, name: id, how: "", got: n >= of, n: Math.min(n, of), of});
  expect(byNear([s("fait", 1, 1), s("loin", 1, 10), s("presque", 9, 10)]).map(x => x.id)).toEqual(["presque", "loin", "fait"]);
});
