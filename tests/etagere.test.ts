import {describe, expect, it} from "vitest";
import {plan, thick} from "../src/features/etagere/image";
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
describe("Mon étagère : l'image à partager", () => {
  const L = (n: number) => Array.from({length: n}, (_x, i) => rec("d" + i, {year: 1960 + i % 60, fam: "jazz"})), room = 1080 - 120, width = (r: ({key: string} | Rec)[]) => r.reduce((s, x) => s + ("k" in x ? thick(x) : 24), 0);
  it("tout tient, en grand quand il y a peu de disques, et aucun ne se perd", () => {
    let last = 99; for (const n of [1, 5, 18, 60, 150]) for (const o of ["color", "year"] as const) { const p = plan(L(n), o, () => "#888888", false, now)!; expect(p.rows.length * 158 * p.k).toBeLessThanOrEqual(1350 - 306 - 190); p.rows.forEach(r => expect(width(r) * p.k).toBeLessThanOrEqual(room + .5)); expect(p.rows.flat().filter(x => "k" in x)).toHaveLength(n); if (o === "color") { expect(p.k).toBeLessThanOrEqual(last); last = p.k; } }
  });
  it("une collection énorme garde des planches entières ; le disque de face a toujours sa place au bout", () => {
    const p = plan(L(900), "color", () => "#888888", false, now)!; expect(p.rows.length * 158 * p.k).toBeLessThanOrEqual(1350 - 306 - 190);
    for (const n of [0, 4, 17, 59]) { const f = plan(L(n), "color", () => "#888888", true, now)!; expect((width(f.rows.at(-1)!) + 136) * f.k).toBeLessThanOrEqual(room + .5); }
  });
});
describe("Mes vinyles : le rayon en relief", () => {
  it("de face au milieu, rangés de trois quarts sur les côtés, symétriques et jamais plus loin que prévu", async () => {
    const {pose, TURN} = await import("../src/features/etagere/shelf3d"); expect(pose(0, 200)).toEqual({x: 0, z: -0, r: -0, k: 0});
    for (const d of [.3, 1, 2, 5]) { const a = pose(d, 200), b = pose(-d, 200); expect(a.x).toBeCloseTo(-b.x); expect(a.r).toBeCloseTo(-b.r); expect(Math.abs(a.r)).toBeLessThanOrEqual(TURN); }
    /* et aucun n'en traverse un autre : pendant tout le passage de l'un à l'autre, il reste de l'air entre les pochettes (11 px d'épaisseur, vinyle sorti compris) */
    const W = 11, corners = (d: number, s: number) => { const q = pose(d, s), t = q.r * Math.PI / 180, c = Math.cos(t), n = Math.sin(t), u = Math.max(0, 1 - Math.abs(d) * 2.4), R = Math.max(s / 2, s * .475 + u * u * (3 - 2 * u) * s * .14); return [[-s / 2, -W / 2], [R, -W / 2], [R, W / 2], [-s / 2, W / 2]].map(([x, z]) => [q.x + x * c + z * n, q.z - x * n + z * c]); };
    const air = (A: number[][], B: number[][]) => { let best = -1e9; for (const P of [A, B]) P.forEach((a, i) => { const b = P[(i + 1) % 4], nx = b[1] - a[1], nz = a[0] - b[0], l = Math.hypot(nx, nz), on = (Q: number[][]) => Q.map(p => (p[0] * nx + p[1] * nz) / l), x = on(A), y = on(B); best = Math.max(best, Math.min(...y) - Math.max(...x), Math.min(...x) - Math.max(...y)); }); return best; };
    for (const s of [120, 200, 290]) for (let u = 0; u <= 1; u += .02) { const L = [-3, -2, -1, 0, 1, 2, 3, 4].map(i => corners(i - u, s)); for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) expect(air(L[i], L[j])).toBeGreaterThan(1.5); }
    let last = -1; for (let d = 0; d <= 6; d += .1) { const x = pose(d, 200).x; expect(x).toBeGreaterThan(last); last = x; }                  // aucun disque n'en double un autre
  });
  it("on touche bien le disque qu'on voit", async () => {
    const {under} = await import("../src/features/etagere/shelf3d"); expect([0, 90, -90].map(x => under(x, 200))).toEqual([0, 0, 0]); expect([110, 150, -120].map(x => under(x, 200))).toEqual([1, 1, -1]); expect(under(185, 200)).toBe(2); expect(under(-215, 200)).toBe(-3);
  });
});
