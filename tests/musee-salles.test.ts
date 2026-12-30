/* Le hall du Musée (30/12) : les trois rangements et l'étagère. Chaque histoire a sa place, une seule fois, dans chacun des trois. */
import {describe, expect, it} from "vitest";
import {CARDS} from "../src/data/musee";
import {BRIEFS} from "../src/data/musee/courts/liste";
import {byFame, ERES, ereOf, famColor, pieceName, pieces, rooms, shelves, yearOf, type Sort} from "../src/features/musee/salles";
import {plan} from "../src/features/musee/etagere";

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

describe("musée : l'étagère", () => {
  it("les casiers restent dans l'ordre, sur autant de planches qu'on veut", () => {
    for (const k of [1, 2, 3]) { const w = [69, 18, 22, 26, 29, 29, 18, 11], S = shelves(w, k); expect(S.flat()).toEqual(w.map((_, i) => i)); expect(S.length).toBe(k); S.forEach(r => expect(r.length).toBeGreaterThan(0)); }
    expect(shelves([5, 5], 3).flat()).toEqual([0, 1]);
  });
  it("rien ne dépasse, rien ne se chevauche, une étiquette a toujours sa place", () => {
    for (const s of SORTS) for (const W of [280, 353, 390, 740, 1040]) {
      const load = rooms(s).map(r => r.list.reduce((n, p) => n + (p.long ? 2.3 : 1), 0)), tags = rooms(s).map(r => r.tag.length * 7 + 3);
      const rows = plan(load, tags, W, W > 680 ? 2 : 3); expect(rows.flat().map(b => b.i)).toEqual(load.map((_, i) => i));
      rows.forEach(row => { row.forEach((b, j) => { expect(b.w, `${s} ${W}`).toBeGreaterThanOrEqual(tags[b.i]); expect(b.unit).toBeGreaterThan(1.4); if (j) expect(b.x).toBeGreaterThan(row[j - 1].x + row[j - 1].w); }); const last = row[row.length - 1]; expect(last.x + last.w, `${s} ${W}`).toBeLessThanOrEqual(W + .6); });
    }
  });
  it("sur un téléphone, chaque planche va presque d'un bord à l'autre", () => {
    for (const s of SORTS) { const load = rooms(s).map(r => r.list.reduce((n, p) => n + (p.long ? 2.3 : 1), 0)), tags = rooms(s).map(r => r.tag.length * 7 + 3); plan(load, tags, 353, 3).forEach(row => { const last = row[row.length - 1]; expect(last.x + last.w, s).toBeGreaterThan(353 * .9); }); }
  });
});
