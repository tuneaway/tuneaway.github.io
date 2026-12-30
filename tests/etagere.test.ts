import {describe, expect, it} from "vitest";
import {arrange, DAY, MONTH, planks, reasons, tally, tonight, type Rec} from "../src/features/etagere/soir";

const now = +new Date(2026, 11, 30, 20), rec = (k: string, o: Partial<Rec> = {}): Rec => ({k, al: null, at: now - 400 * DAY, last: 0, n: 0, fam: null, year: null, artist: k, ...o}), ids = (r: Rec, v: string[] = []) => reasons(r, new Set(v), now).map(x => x.id);
describe("Mon étagère : le disque de ce soir", () => {
  it("compte les sorties : le vrai vinyle et les écoutes, une par jour", () => { const m = tally([{k: "a", at: 5 * DAY}, {k: "a", at: 5 * DAY + 100}, {k: "b", at: 9 * DAY}], [{k: "a", t: 7 * DAY}]); expect(m.get("a")).toEqual({last: 7 * DAY, n: 2}); expect(m.get("b")).toEqual({last: 9 * DAY, n: 1}); expect(m.get("z")).toBeUndefined(); });
  it("ne donne que des raisons vraies", () => {
    expect(ids(rec("a"))).toEqual(["never"]); expect(ids(rec("a", {at: now - DAY}))).toEqual([]);                    // arrivé hier : « jamais posé » n'apprend rien
    expect(reasons(rec("a", {last: now - 8.2 * MONTH}), new Set(), now)).toEqual([{id: "asleep", months: 8}]); expect(ids(rec("a", {last: now - 20 * DAY}))).toEqual([]);
    expect(reasons(rec("a", {last: now - 20 * DAY, year: 1976}), new Set(), now)).toEqual([{id: "birthday", years: 50}]); expect(ids(rec("a", {last: now - 20 * DAY, year: 1977}))).toEqual([]);
    expect(ids(rec("a", {last: now - 20 * DAY, fam: "jazz"}), ["jazz"])).toEqual(["vein"]); expect(ids(rec("a", {last: now - 2 * DAY, fam: "jazz"}), ["jazz"])).toEqual([]);
  });
  it("change de disque et de raison à chaque fois, sans jamais rester sans réponse", () => {
    const L = [rec("a"), rec("b", {last: now - 9 * MONTH}), rec("c", {last: now - 20 * DAY, year: 1986}), rec("d", {last: now - 3600e3})], seen = new Set<string>(); let why = null as string | null;
    for (let i = 0; i < 3; i++) { const p = tonight(L, {seen, lastWhy: why as never, now, rnd: () => .4})!; expect(seen.has(p.r.k)).toBe(false); expect(p.why.id).not.toBe(why); expect(p.r.k).not.toBe("d"); seen.add(p.r.k); why = p.why.id; }
    seen.add("d"); expect(tonight(L, {seen, now})).toBeTruthy(); expect(tonight([], {now})).toBeNull(); expect(tonight([rec("x", {last: now - 1000})], {now})!.why.id).toBe("change");
  });
  it("range : couleur, décennie, famille, artiste, oubli ; aucun disque perdu", () => {
    const L = [rec("a", {year: 1974, fam: "jazz", artist: "The Meters", last: now - 2 * DAY}), rec("b", {year: 1979, fam: "jazz", artist: "ABBA"}), rec("c", {year: 1981, fam: "rock", artist: "Élégie", last: now - 500 * DAY}), rec("d", {artist: "坂本龍一", last: now - 100 * DAY})], col = {a: "#ff0000", b: "#0000ff", c: "#00ff00", d: "#808080"} as Record<string, string>, k = (o: Parameters<typeof arrange>[1]) => arrange(L, o, r => col[r.k], now).map(g => g.key + ":" + g.list.map(r => r.k).join(""));
    expect(k("color")).toEqual([":acbd"]); expect(k("year")).toEqual(["1970:ab", "1980:c", ":d"]); expect(k("fam")).toEqual(["jazz:ba", "rock:c", ":d"]); expect(k("artist")).toEqual(["#:d", "A:b", "E:c", "M:a"]); expect(k("asleep")).toEqual(["0:b", "1:c", "2:d", "3:a"]);
  });
  it("les planches se remplissent sans déborder, un intercalaire ne reste jamais seul au bout", () => {
    const L = Array.from({length: 57}, (_, i) => rec("r" + i, {year: 1960 + i})), P = planks(arrange(L, "year", () => "#000"), 300, () => 15, 20); expect(P.flat().filter(x => "k" in x)).toHaveLength(57);
    for (const row of P) { expect(row.reduce((s, x) => s + ("k" in x ? 15 : 20), 0)).toBeLessThanOrEqual(300); expect("k" in row[row.length - 1]).toBe(true); }
  });
});
