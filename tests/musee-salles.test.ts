/* Le hall du Musée (30/12) : les trois rangements, et l'enfilade des grands parcours. Chaque histoire a sa place, une seule fois, dans chacun des trois. */
import {describe, expect, it} from "vitest";
import {CARDS} from "../src/data/musee";
import {BRIEFS} from "../src/data/musee/courts/liste";
import {byFame, ERES, ereOf, famColor, pieceName, pieces, rooms, yearOf, type Sort} from "../src/features/musee/salles";
import {hang, SIDE, TURN} from "../src/features/musee/enfilade";

const SORTS: Sort[] = ["ere", "fam", "zone"];
describe("musée : les trois rangements", () => {
  it("les 240 histoires sont toutes là : les grands parcours et les histoires courtes", () => {
    const all = pieces(); expect(all.length).toBe(CARDS.length + BRIEFS.length); expect(new Set(all.map(p => p.id)).size).toBe(all.length);
    expect(all.filter(p => p.long).length).toBe(CARDS.length); expect(all.filter(p => p.bref).length).toBe(BRIEFS.length); all.forEach(p => expect(!!p.long !== !!p.bref, p.id).toBe(true));
  });
  it.each(SORTS)("rangement « %s » : chaque histoire une seule fois, aucune salle vide, une étiquette courte", s => {
    const R = rooms(s), ids = R.flatMap(r => r.list.map(p => p.id)); expect(ids.length).toBe(pieces().length); expect(new Set(ids).size).toBe(ids.length); expect(new Set(R.map(r => r.id)).size).toBe(R.length);
    R.forEach(r => { expect(r.list.length, r.name).toBeGreaterThan(0); expect(r.tag.length, r.tag).toBeLessThanOrEqual(14); expect(r.name).toBeTruthy(); });
  });
  it("les époques sont dans l'ordre et chaque histoire est dans la sienne", () => {
    const R = rooms("ere"); expect(R.map(r => +r.id)).toEqual([...R.map(r => +r.id)].sort((a, b) => a - b)); R.forEach(r => r.list.forEach(p => expect(ERES[ereOf(p.born)], p.id).toBe(+r.id)));
  });
  it("les dates écrites en toutes lettres sont comprises", () => {
    expect(yearOf("années 1970")).toBe(1970); expect(yearOf("depuis 1993")).toBe(1993); expect(yearOf("vers 1920")).toBe(1920); expect(yearOf("depuis le XIXe siècle")).toBeLessThan(1900); expect(yearOf("début du XXe siècle")).toBeGreaterThanOrEqual(1900); expect(yearOf("début du XXe siècle")).toBeLessThan(1930);
    pieces().forEach(p => { expect(Number.isFinite(p.born), p.id).toBe(true); if (p.born) expect(p.born, p.id).toBeGreaterThan(500); expect(p.born, p.id).toBeLessThan(2027); });
  });
  it("chaque histoire a un nom, un courant et sa couleur", () => { pieces().forEach(p => { expect(pieceName(p), p.id).toBeTruthy(); expect(famColor(p.fam), p.id + " " + p.fam).toMatch(/^#[0-9a-f]{6}$/i); }); });
  it("dans une salle, un parcours connu passe avant un parcours rare, et aucun n'est oublié du classement", () => {
    const L = pieces().filter(p => p.long).sort(byFame).map(p => p.id); expect(L[0]).toBe("rock"); expect(L.indexOf("jazz")).toBeLessThan(L.indexOf("jjazz")); const P = pieces().filter(p => p.long), rock = P.find(p => p.id === "rock")!; P.forEach(p => { if (p !== rock) expect(byFame(rock, p), p.id).toBeLessThan(0); }); P.forEach(a => P.forEach(b => { if (a !== b) expect(byFame(a, b), a.id + " / " + b.id).not.toBe(0); }));
  });
});

describe("musée : l'enfilade", () => {
  const H = 300, W = CARDS.map((_, i) => [222, 300, 240, 268][i % 4]), half = (o: {i: number; r: number}) => W[o.i] / 2 * Math.cos(o.r * Math.PI / 180);
  it("arrêté devant une toile, elle est de face, au milieu, et les autres sont sur les murs", () => {
    for (const p of [0, 7, CARDS.length - 1]) { const L = hang(p, W, H), f = L.find(o => o.i === p)!; expect([Math.abs(f.x), Math.abs(f.r), Math.abs(f.z), f.k]).toEqual([0, 0, 0, 0]); L.forEach(o => { if (o.i !== p) expect(o.r).toBeCloseTo(o.i < p ? TURN : -TURN); }); }
  });
  it("à aucun moment deux toiles ne se traversent", () => {
    for (let p = 0; p <= CARDS.length - 1; p += .05) { const L = hang(p, W, H); for (let j = 1; j < L.length; j++) expect(L[j].x - half(L[j])).toBeGreaterThan(L[j - 1].x + half(L[j - 1])); }
  });
  it("le défilement est continu : aucune toile ne saute", () => {
    for (let p = 0; p < CARDS.length - 1.01; p += .01) { const b = new Map(hang(p + .01, W, H).map(o => [o.i, o])); hang(p, W, H).forEach(o => { const n = b.get(o.i); if (n) { expect(Math.abs(n.x - o.x)).toBeLessThan(9); expect(Math.abs(n.r - o.r)).toBeLessThan(2); } }); }
  });
  it("quelques toiles seulement sont dessinées, même au milieu du couloir", () => { expect(hang(20.4, W, H).length).toBe(2 * SIDE + 2); expect(hang(0, W, H).length).toBe(SIDE + 2); });
});
