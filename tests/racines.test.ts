import {beforeAll, describe, expect, it} from "vitest";
import {KIN, ROOTS} from "../src/data/racines";
import {FACES} from "../src/data/faces";
import {allLinked, around, children, info, linked, older, parents, plays, route, surprise} from "../src/features/racines/graph";
import {coverAt, faceOf} from "../src/features/racines/faces";
import {sceneById} from "../src/features/discovery/discover";
import {setLang} from "../src/i18n/i18n";

const rows = KIN.split("\n").map(l => l.split("<") as [string, string]);
describe("Racines : les liens", () => {
  it("chaque genre cité existe dans l'Atlas, une seule fois, jamais son propre parent", () => {
    const ids = rows.map(r => r[0]); expect(new Set(ids).size).toBe(ids.length);
    for (const [c, list] of rows) {
      expect(info(c), c).toBeTruthy(); const l = list.split(",").map(x => x.replace("*", "")); expect(new Set(l).size, c).toBe(l.length);
      for (const p of l) { expect(p, c).not.toBe(c); if (p[0] !== "_") expect(info(p), c + " < " + p).toBeTruthy(); }
    }
  });
  it("deux genres ne sont jamais parents l'un de l'autre", () => {
    const up = new Map(rows.map(([c, l]) => [c, new Set(l.split(",").map(x => x.replace("*", "")))]));
    for (const [c, l] of up) for (const p of l) expect(up.get(p)?.has(c) || false, c + " <> " + p).toBe(false);
  });
  it("chaque origine sans page a son nom dans les six langues", () => {
    const names = new Map(ROOTS.split("\n").map(l => { const [k, ...n] = l.split("|"); return [k, n]; }));
    for (const [, n] of names) { expect(n).toHaveLength(6); n.forEach(x => expect(x.trim().length).toBeGreaterThan(0)); }
    for (const [c, l] of rows) for (const p of l.split(",")) if (p[0] === "_") expect(names.has(p), c + " < " + p).toBe(true);
  });
  it("parents et enfants se répondent", () => {
    for (const id of ["hiphop", "usjazz", "reggae", "funk", "techno"]) for (const p of parents(id)) expect(children(p.id).some(k => k.id === id), id + " < " + p.id).toBe(true);
    expect(parents("hiphop").map(k => k.id)).toContain("funk"); expect(children("funk").map(k => k.id)).toContain("hiphop");
  });
  it("les origines suivent la langue", async () => {
    const id = rows.find(r => r[1].includes("_"))![0], fr = older(id); expect(fr.length).toBeGreaterThan(0); await setLang("ja", {save: false}); expect(older(id)).not.toEqual(fr); await setLang("fr", {save: false});
  });
});
describe("Racines : la face d'un genre", () => {
  it("un vrai disque par ligne : numéro Apple, artiste, titre, pochette", () => {
    const seen = new Set<string>(), twice: string[] = [];
    for (const l of FACES.split("\n")) {
      const [id, num, a, t, y, cover] = l.split("|"); expect(sceneById(id), id).toBeTruthy(); expect(num, l).toMatch(/^\d+$/); expect(a && t && cover, l).toBeTruthy(); if (y) expect(+y).toBeGreaterThan(1900);
      if (seen.has(num)) twice.push(num); seen.add(num);
      const al = faceOf(id)!; expect(al, id).toBeTruthy(); expect(al.cover, id).toMatch(/^https:\/\/is1-ssl\.mzstatic\.com\/image\/thumb\/.+\/\d+x\d+bb\./); expect(al.sc).toBe(id); expect(al.a).toBe(a.slice(0, 80));
    }
    expect(twice).toEqual([]);
  });
  it("toujours le même objet, et la pochette à la taille demandée", () => { expect(faceOf("usjazz")).toBe(faceOf("usjazz")); expect(faceOf("usjazz")!.t).toBe("Kind of Blue"); expect(coverAt(faceOf("usjazz"), 316)).toContain("/316x316bb."); expect(faceOf("inconnu")).toBeNull(); });
});
describe("Racines : relier deux genres", () => {
  const ok = (a: string, b: string) => { const r = route(a, b)!; expect(r, a + " → " + b).toBeTruthy(); expect(r[0]).toEqual({id: a, via: null}); expect(r[r.length - 1].id).toBe(b);
    for (let i = 1; i < r.length; i++) { const [p, c] = r[i].via === "down" ? [r[i - 1].id, r[i].id] : [r[i].id, r[i - 1].id]; expect(parents(c).some(k => k.id === p), p + " > " + c).toBe(true); }
    expect(new Set(r.map(s => s.id)).size).toBe(r.length); return r; };
  it("chaque étape est un vrai lien, dans le bon sens", () => { ok("blues", "techno"); ok("reggae", "dubstep"); ok("samba", "hiphop"); ok("techno", "blues"); ok("usjazz", "kpop"); });
  it("le chemin ne passe pas par un genre muet quand un autre existe", () => { for (const s of ok("blues", "dubstep").slice(1, -1)) expect(plays(s.id), s.id).toBe(true); });
  it("rien entre un genre et lui-même, ni sans lien", () => { expect(route("blues", "blues")).toBeNull(); expect(linked("inconnu")).toBe(false); expect(route("blues", "inconnu")).toBeNull(); });
  it("la surprise relie quatre à sept genres qui s'écoutent", () => { let s = 7; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; for (let i = 0; i < 25; i++) { const [a, b] = surprise(rnd), r = route(a, b)!; expect(r.length).toBeGreaterThanOrEqual(4); expect(r.length).toBeLessThanOrEqual(7); r.forEach(x => expect(plays(x.id)).toBe(true)); } });
  it("autour d'un genre : le plus proche d'abord, avec d'où il vient", () => { const m = around(["reggae"]); expect(m.get("reggae")!.d).toBe(0); expect([...m.values()].every((v, i, l) => !i || v.d >= l[i - 1].d)).toBe(true); expect(m.size).toBeGreaterThan(200); expect(m.get("ska")!.src).toBe("reggae"); });
  it("presque tout l'Atlas relié se rejoint", () => { const all = allLinked(), m = around(["blues"], Infinity); expect(m.size / all.length).toBeGreaterThan(.8); });
});
beforeAll(async () => { await setLang("fr", {save: false}); });
