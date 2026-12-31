import {describe, it, expect} from "vitest";
import {mergeData, baseOf, differs, type Data} from "../src/features/account/merge";

/* le compte, seul endroit : réunir deux appareils sans question et sans perte */
const D = (n: string, at = 0, more = {}) => ({id: n, a: "Artiste " + n, t: "Disque " + n, cover: null, ...(at ? {at} : {}), ...more});
const titles = (d: Data, k: string) => (d["ph17:" + k] as {t: string}[]).map(x => x.t.replace("Disque ", "")).sort().join("");
const m = (b: Data | null, l: Data, r: Data) => mergeData(b ? baseOf("u", b) : null, l, r);

describe("réunir le téléphone et le compte", () => {
  it("ajouts des deux côtés gardés, retraits respectés, retrait contre modification : gardé", () => {
    const b = {"ph17:own": [D("A", 1), D("B", 2), D("C", 3)]};
    const l = {"ph17:own": [D("L", 9), D("B", 2), D("C", 3)]}, r = {"ph17:own": [D("R", 8), D("A", 1), D("B", 2)]};   // ici : A retiré, L ajouté ; ailleurs : C retiré, R ajouté
    expect(titles(m(b, l, r), "own")).toBe("BLR");
    expect(titles(m(b, l, {"ph17:own": [D("A", 1, {ed: {id: 7}}), D("B", 2), D("C", 3)]}), "own")).toBe("ABCL");
  });
  it("sans version commune : on réunit tout, rien n'est retiré ; un réglage différent suit le compte", () => {
    const o = m(null, {"ph17:heart": [D("A", 1)], "ph17:set": {name: "Tel", crackle: false}}, {"ph17:heart": [D("B", 2)], "ph17:set": {name: "Compte", adv: .3}});
    expect(titles(o, "heart")).toBe("AB"); expect(o["ph17:set"]).toEqual({name: "Compte", adv: .3, crackle: false});
  });
  it("réglages et profil : chaque changement compte, champ par champ", () => {
    const b = {"ph17:set": {name: "Tao", crackle: true}, "ph17:profile": {bio: "", photo: "p1"}};
    const o = m(b, {"ph17:set": {name: "Tao75", crackle: true}, "ph17:profile": {bio: "", photo: "p2"}}, {"ph17:set": {name: "Tao", crackle: false}, "ph17:profile": {bio: "Salut", photo: "p1"}});
    expect(o["ph17:set"]).toEqual({name: "Tao75", crackle: false}); expect(o["ph17:profile"]).toEqual({bio: "Salut", photo: "p2"});
  });
  it("playlist : renommée ici, disque ajouté ailleurs, disque retiré ici : tout compte", () => {
    const c = (name: string, items: object[]) => ({"ph17:crates": [{id: "c1", name, by: "", items}]});
    const o = m(c("Rai", [D("A"), D("B")]), c("Raï", [D("B")]), c("Rai", [D("N"), D("A"), D("B")]))["ph17:crates"] as {name: string; items: {t: string}[]}[];
    expect(o).toHaveLength(1); expect(o[0].name).toBe("Raï"); expect(o[0].items.map(x => x.t)).toEqual(["Disque N", "Disque B"]);
  });
  it("wishlist : « Je l'ai » d'un côté la vide ; un prix revérifié tout seul ne fait pas revenir un disque retiré", () => {
    const b = {"ph17:own": [], "ph17:want": [D("A", 1), D("B", 2)]};
    const o = m(b, {"ph17:own": [D("A", 5)], "ph17:want": [D("B", 2, {last: {low: 9, n: 1, at: 6}})]}, {"ph17:own": [], "ph17:want": [D("A", 1, {target: 20})]});
    expect(titles(o, "own")).toBe("A"); expect(titles(o, "want")).toBe("");
  });
  it("couleur d'édition apprise toute seule : ni retour d'un vinyle retiré, ni ancienne édition par-dessus la nouvelle, et la couleur n'est pas perdue", () => {
    const e = (id: number, more = {}) => ({"ph17:own": [D("A", 1, {ed: {id, ...more}}), D("B", 2)]}), b = e(7);
    expect(titles(m(b, {"ph17:own": [D("B", 2)]}, e(7, {col: "Red"})), "own")).toBe("B"); expect(titles(m(b, e(7, {col: "Red"}), {"ph17:own": [D("B", 2)]}), "own")).toBe("B");
    const ed = (d: Data) => (d["ph17:own"] as {id: string; ed: unknown}[]).find(x => x.id === "A")!.ed;
    expect(ed(m(b, e(7, {col: "Red"}), e(9)))).toEqual({id: 9}); expect(ed(m(b, e(9), e(7, {col: "Red"})))).toEqual({id: 9});
    expect(ed(m(b, e(7, {col: "Red"}), e(7)))).toEqual({id: 7, col: "Red"}); expect(ed(m(b, e(7), e(7, {col: "Red"})))).toEqual({id: 7, col: "Red"});
    expect(ed(m(b, e(7, {plain: true}), e(7, {col: "Red"})))).toEqual({id: 7, plain: true, col: "Red"});   // garder son propre style, lui, est un choix
  });
  it("écoutes, exploration, goûts, propositions : réunis ; journal trop long : l'essentiel reste", () => {
    const e = (k: string, t: number) => ({k, t, a: k, al: k, cover: null, y: 1975, c: "BR", sc: null, g: "samba"});
    const o = m(null, {"ph17:log": [e("x", 5), e("y", 3)], "ph17:explore": {g: {samba: 1}, sc: {}, c: {}, fl: 3, stops: 1}, "ph17:tastes": {list: [{q: "q1", at: 1}]}, "ph17:seen": {a: 1}},
      {"ph17:log": [e("z", 4), e("y", 3)], "ph17:explore": {g: {rai: 1}, sc: {}, c: {}, fl: 2, stops: 6}, "ph17:tastes": {list: [{q: "q2", at: 2}]}, "ph17:seen": {b: 1}});
    expect((o["ph17:log"] as {k: string}[]).map(x => x.k)).toEqual(["x", "z", "y"]); expect(o["ph17:explore"]).toEqual({g: {rai: 1, samba: 1}, sc: {}, c: {}, fl: 3, stops: 6});
    expect((o["ph17:tastes"] as {list: {q: string}[]}).list.map(x => x.q)).toEqual(["q2", "q1"]); expect(o["ph17:seen"]).toEqual({b: 1, a: 1});
    const big = m(null, {"ph17:log": Array.from({length: 1000}, (_, i) => e("l" + i, 2000 + i))}, {"ph17:log": Array.from({length: 1000}, (_, i) => e("r" + i, i))});
    expect(big["ph17:log"]).toHaveLength(1500); expect((big["ph17:past"] as {a: string[]}).a).toHaveLength(500);
  });
  it("classement quitté ici : il le reste, et les marques d'envoi partent avec", () => {
    const q = (pub?: string, sent?: string) => ({"ph17:quiz": {days: {d: {s: 1, r: [1], ...(sent ? {sent} : {})}}, best: {sel: 0, world: 0}, n: 1, ...(pub ? {pub} : {})}});
    const o = m(q("u", "u"), q(), q("u", "u"))["ph17:quiz"] as {pub?: string; days: Record<string, object>}; expect(o.pub).toBeUndefined(); expect(o.days.d).not.toHaveProperty("sent");
    expect((m(q(), q(), q("u", "u"))["ph17:quiz"] as {pub?: string}).pub).toBe("u");
  });
  it("une donnée absente ou abîmée d'un côté n'efface rien", () => {
    const b = {"ph17:own": [D("A", 1)]}; expect(titles(m(b, {}, b), "own")).toBe("A"); expect(titles(m(b, b, {}), "own")).toBe("A"); expect(titles(m(b, {"ph17:own": "cassé"}, b), "own")).toBe("A");
  });
  it("deux playlists de même numéro : aucune n'est avalée", () => {
    const c = (...n: string[]) => ({"ph17:crates": n.map(name => ({id: "pareil", name, by: "", items: []}))}), o = m(c("A", "B"), {"ph17:crates": [{id: "neuve", name: "C", by: "", items: []}, ...c("A", "B")["ph17:crates"]]}, c("A", "B"));
    expect((o["ph17:crates"] as {name: string}[]).map(x => x.name)).toEqual(["C", "A", "B"]);
  });
  it("rien de nouveau ici : exactement la version du compte (deux appareils ne se renvoient pas la balle)", () => {
    const b = {"ph17:side": [D("A"), D("B")], "ph17:crates": [{id: "1", name: "x", by: "", items: [D("A")]}], "ph17:log": [{k: "a", t: 1}], "ph17:quiz": {days: {}, best: {sel: 1, world: 0}, n: 2}, "ph17:set": {name: "T"}};
    const r = {...b, "ph17:side": [D("Z"), D("B"), D("A")], "ph17:set": {crackle: true, name: "T"}}; const o = m(b, b, r); Object.keys(r).forEach(k => expect(JSON.stringify(o[k])).toBe(JSON.stringify((r as Data)[k])));
  });
});

describe("deux appareils au hasard, 300 parties", () => {
  it("après synchronisation : identiques, aucun ajout perdu, aucun retrait annulé", () => {
    let seed = 7; const rnd = (n: number) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
    const KEYS = ["side", "heart", "own", "crates"];
    for (let game = 0; game < 300; game++) {
      let n = 0, clock = 1; const start: Data = Object.fromEntries(KEYS.map(k => ["ph17:" + k, []])); let server: Data = JSON.parse(JSON.stringify(start)), rev = 1;
      const dev = [0, 1].map(() => ({d: JSON.parse(JSON.stringify(start)) as Data, base: baseOf("u", start), rev: 1})), alive = new Map<string, boolean>();
      const sync = (i: number) => { const x = dev[i], all = x.rev === rev ? x.d : mergeData(x.base, x.d, server); if (differs(all, server)) { server = JSON.parse(JSON.stringify(all)); rev++; } x.d = JSON.parse(JSON.stringify(server)); x.base = baseOf("u", server); x.rev = rev; };
      for (let step = 0; step < 25; step++) {
        const i = rnd(2), k = KEYS[rnd(4)], L = dev[i].d["ph17:" + k] as {id: string}[], act = rnd(5);
        if (act < 3) { const id = k + n++; L.unshift(k === "crates" ? {id, name: id, by: "", items: []} as never : D(id, clock++)); alive.set(id, true); }
        else if (act === 3 && L.length) { const [g] = L.splice(rnd(L.length), 1); alive.set(g.id, false); }
        else sync(i);
      }
      sync(0); sync(1); sync(0); const before = rev; sync(1); sync(0); expect(rev).toBe(before);
      expect(JSON.stringify(dev[0].d)).toBe(JSON.stringify(dev[1].d));
      const got = KEYS.flatMap(k => (dev[0].d["ph17:" + k] as {id: string}[]).map(x => x.id)).sort(), want = [...alive].filter(([, v]) => v).map(([id]) => id).sort(); expect(got).toEqual(want);
    }
  });
});
