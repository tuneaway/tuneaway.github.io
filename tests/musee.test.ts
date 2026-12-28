import {describe, it, expect, beforeEach} from "vitest";
import {CARDS} from "../src/data/musee";
import {BRIEFS} from "../src/data/musee/courts/liste";
import {worldById} from "../src/data/mondial";
import {briefName, briefs, fold} from "../src/features/musee/bref";
import type {Card, Genre, GenreText} from "../src/data/musee/types";
import {cleanMusee, joinMusee} from "../src/features/musee/join";
import {ambianceOn, markAt, markBrief, markLine, markRead, markSeen, minutesOf, museeMem, neighbours, picsOf, readCount, resumeAt, roomMem, roomsDone, saveAmbiance, sameTime, saveScore, shuffle, totalMinutes, whenText, wordsOf} from "../src/features/musee/musee";
import {gainOf, LEVEL} from "../src/features/musee/ambiance";
import {sceneById} from "../src/features/discovery/discover";
import {mergeData, baseOf} from "../src/features/account/merge";

/* Musée. Le premier bloc est vrai pour tous les genres, présents et futurs : un genre mal rempli ne peut pas être publié. */
const said = (t: GenreText, ch: string) => { const c = t.chapters[ch]; return [c.here, ...c.story.map(b => ("h" in b ? b.h : "pair" in b ? b.p : ("who" in b ? b.who + " " + b.role + " " : "note" in b ? b.note + " " : "") + b.p)), ...c.keep].join("\n"); };
describe.each(CARDS.map(c => [c.id, c] as [string, Card]))("genre %s", (_id, card) => {
  let g: Genre, fr: GenreText; beforeEach(async () => { g = await card.load(); fr = (await g.text.fr()).default; });
  it("6 à 8 chapitres, strictement dans l'ordre du temps, jusqu'à aujourd'hui", () => {
    expect(g.chapters.length).toBeGreaterThanOrEqual(6); expect(g.chapters.length).toBeLessThanOrEqual(8); expect(Object.keys(fr.chapters)).toEqual(g.chapters.map(c => c.id));
    g.chapters.forEach((c, i) => { const p = g.chapters[i - 1]; if (p) expect(c.from, c.id).toBeGreaterThan(p.to!); if (i < g.chapters.length - 1) expect(c.to!, c.id).toBeGreaterThanOrEqual(c.from); else expect(c.to).toBeUndefined(); });
  });
  it("chaque chapitre : 250 à 500 mots (scène d'ouverture comprise), des sous-titres, des encarts, au moins 3 archives, 2 lignes à retenir", () => {
    const [least, most] = g.std === 2 ? [450, 650] : [250, 500];
    g.chapters.forEach(c => { const x = fr.chapters[c.id], n = wordsOf({...x, next: undefined}) + x.here.split(/\s+/).length; expect(n, c.id).toBeGreaterThanOrEqual(least); expect(n, c.id).toBeLessThanOrEqual(most); expect(x.story.filter(b => "h" in b).length, c.id).toBeGreaterThanOrEqual(2); expect(x.story.some(b => "who" in b || "note" in b), c.id).toBe(true); expect(picsOf(x).length, c.id).toBeGreaterThanOrEqual(3); expect(x.keep).toHaveLength(2); x.keep.forEach(k => expect(k.length).toBeLessThan(170)); expect(x.title.length).toBeLessThan(60); });
    expect(JSON.stringify(fr)).not.toMatch(/—|undefined|TODO/);
  });
  it("30 à 45 archives, toutes vérifiées, libres, créditées, avec un cartel complet", () => {
    expect(g.archives.length).toBeGreaterThanOrEqual(30); expect(g.archives.length).toBeLessThanOrEqual(g.std === 2 ? 60 : 45); expect(new Set(g.archives.map(a => a.id)).size).toBe(g.archives.length); expect(Object.keys(fr.archives).sort()).toEqual(g.archives.map(a => a.id).sort());
    const src = g.archives.map(a => (a.pic.status === "ok" ? a.pic.src : a.id)); expect(new Set(src).size).toBe(src.length); const order = g.archives.map(a => g.chapters.findIndex(c => c.id === a.ch)); expect(order).not.toContain(-1); expect(order).toEqual([...order].sort((a, b) => a - b));
    g.archives.forEach(({id, pic, when, theme}) => {
      const x = fr.archives[id]; expect(x.title.length, id).toBeGreaterThan(3); expect(x.title.length, id).toBeLessThan(70); expect(x.place.length, id).toBeGreaterThan(2); expect(x.text.length, id).toBeGreaterThan(40); expect(x.text.length, id).toBeLessThan(330); expect(["portrait", "scene", "lieu", "objet"]).toContain(theme); expect(when.y).toBeGreaterThan(1000); expect(when.y).toBeLessThan(2027);
      if (pic.status === "placeholder") return; [pic.src, pic.small!].forEach(u => expect(u).toMatch(/^https:\/\/(upload|thumb)\.wikimedia\.org\/wikipedia\/commons\/[^?]+$/)); expect(pic.page).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/); expect(pic.licence).toMatch(/^(public domain|cc0|cc by(-sa)? \d)/i); expect(pic.w * pic.h).toBeGreaterThan(1e5); expect(pic.author || "").not.toMatch(/[<>]|https?:/);
    });
    g.chapters.forEach(c => expect(g.archives.filter(a => a.ch === c.id).length, c.id).toBeGreaterThanOrEqual(3));
  });
  it("chaque image du récit existe, à sa place, une seule fois", () => { g.chapters.forEach(c => { const p = picsOf(fr.chapters[c.id]); expect(new Set(p).size).toBe(p.length); p.forEach(id => expect(g.archives.find(a => a.id === id)?.ch, id).toBe(c.id)); }); });
  it("le quiz ne porte que sur ce qui a été raconté", () => {
    expect(g.quiz.length).toBeGreaterThanOrEqual(5); expect(Object.keys(fr.quiz).sort()).toEqual(g.quiz.map(q => q.id).sort()); const o = g.quiz.map(q => g.chapters.findIndex(c => c.id === q.about)); expect(o).toEqual([...o].sort((a, b) => a - b));
    g.quiz.forEach(q => { const x = fr.quiz[q.id]; expect(said(fr, q.about), q.id).toContain(x.proof); expect(x.why.length).toBeGreaterThan(20); if (q.kind === "pick") { expect(q.pics.length).toBe(4); expect(new Set(q.pics).size).toBe(4); q.pics.forEach(p => expect(g.archives.find(a => a.id === p)?.pic.status, p).toBe("ok")); } else { expect(new Set(x.options).size).toBe(x.options!.length); expect(x.options!.length).toBeGreaterThanOrEqual(3); } if (q.kind === "image") expect(g.archives.find(a => a.id === q.pic)?.pic.status).toBe("ok"); });
  });
  it("musique d'ambiance : un morceau libre par chapitre ; un enregistrement daté est vraiment de l'époque", () => {
    expect(Object.keys(g.music!)).toEqual(g.chapters.map(c => c.id));
    g.chapters.forEach(c => g.music![c.id].forEach(t => { expect(t.src, c.id).toMatch(/^https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/transcoded\/[^?]+\.mp3$/); expect(t.page).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/); expect(t.licence).toMatch(/^(public domain|cc0|fal$|cc by(-sa)? \d)/i); expect(t.by.length).toBeGreaterThan(1); expect(t.lufs).toBeLessThan(-3); expect(t.lufs).toBeGreaterThan(-40);
      if (t.year ?? t.wrote) { const y = (t.year ?? t.wrote)!; expect(y, t.title).toBeGreaterThanOrEqual(c.from); expect(y, t.title).toBeLessThanOrEqual(c.to ?? 9999); } }));
  });
  it("norme 2 : grande image, pont vers la suite, trois extraits, trois musiques, aucune archive orpheline, quatre réponses", () => {
    if (g.std !== 2) { g.chapters.forEach(c => { const x = fr.chapters[c.id]; expect(x.open || x.next, c.id).toBeUndefined(); }); return; }
    g.chapters.forEach((c, i) => { const x = fr.chapters[c.id], last = i === g.chapters.length - 1; expect(x.open, c.id).toBeTruthy(); if (last) expect(x.next).toBeUndefined(); else expect(x.next!.length, c.id).toBeGreaterThan(60);
      expect(c.listen, c.id).toHaveLength(3); const y = c.listen!.map(l => l.year); expect(y).toEqual([...y].sort()); c.listen!.filter(l => !l.late).map(l => l.year).forEach(n => { expect(n, c.id).toBeGreaterThanOrEqual(c.from); expect(n, c.id).toBeLessThanOrEqual(c.to ?? 9999); }); expect(g.music![c.id].length, c.id).toBeGreaterThanOrEqual(3);
      expect([...picsOf(x)].sort(), c.id).toEqual(g.archives.filter(a => a.ch === c.id).map(a => a.id).sort()); });
    const s = g.chapters.flatMap(c => g.music![c.id].map(t => t.src)); expect(new Set(s).size).toBe(s.length);
    const r = fr.recap!, n = [r.lead, ...r.steps.map(p => p.p), r.end].join(" ").split(/\s+/).length; expect(r.steps.map(p => p.ch)).toEqual(g.chapters.map(c => c.id)); r.steps.forEach(p => expect(g.archives.find(a => a.id === p.pic)?.ch, p.ch).toBe(p.ch)); expect(n).toBeGreaterThan(300); expect(n).toBeLessThan(600);
    expect(g.archives.every(a => a.pic.status === "ok")).toBe(true); expect(g.quiz.length).toBeLessThanOrEqual(7); g.quiz.forEach(q => { if (q.kind === "choice" || q.kind === "image") expect(fr.quiz[q.id].options, q.id).toHaveLength(4); });
  });
  it("la carte du hall dit vrai", () => { expect({chapters: card.chapters, archives: card.archives, minutes: card.minutes, from: card.from}).toEqual({chapters: g.chapters.length, archives: g.archives.length, minutes: totalMinutes(fr), from: g.chapters[0].from}); expect(card.spans).toEqual(g.chapters.map(c => (c.to === undefined ? [c.from] : [c.from, c.to]))); expect(card.cover.status).toBe("ok"); expect(g.id).toBe(card.id); });
});

const G = {id: "jazz", chapters: ["a", "b", "c"].map((id, i) => ({id, from: 1900 + i * 10}))}, D = "2026-12-27";
describe("mémoire", () => {
  beforeEach(() => { localStorage.clear(); });
  it("reprend au bon chapitre", () => {
    expect(resumeAt(G)).toEqual({i: 0, fresh: true, all: false}); markAt("jazz", "a"); expect(resumeAt(G).i).toBe(0); markRead(G, "a", D); expect(resumeAt(G)).toEqual({i: 1, fresh: false, all: false}); markAt("jazz", "c"); expect(resumeAt(G).i).toBe(2);
    markRead(G, "c", D); expect(resumeAt(G)).toEqual({i: 1, fresh: false, all: false}); expect(readCount(museeMem(), [])("jazz")).toBe(2);
  });
  it("parcours fini : compté une seule fois, meilleur score gardé", () => { expect(["a", "b", "c", "c"].map(c => markRead(G, c, D))).toEqual([false, false, true, false]); expect(roomsDone()).toBe(1); expect(resumeAt(G).all).toBe(true); saveScore("jazz", 5); saveScore("jazz", 2); expect(museeMem().rooms.jazz).toMatchObject({done: D, best: 5, n: 2}); });
  it("un parcours fini avec l'ancienne version reste fini", () => { localStorage.setItem("ph17:musee", JSON.stringify({rooms: {jazz: {seen: ["congo"], at: "congo", done: "2026-12-26", best: 3}}, days: {"2026-12-26": 1}})); expect(resumeAt(G)).toEqual({i: 0, fresh: true, all: false}); expect(["a", "b", "c"].map(c => markRead(G, c, D))).toEqual([false, false, false]); expect(museeMem().rooms.jazz).toMatchObject({done: "2026-12-26", best: 3, seen: ["congo"]}); expect(Object.keys(museeMem().days)).toEqual(["2026-12-26"]); });
  it("musique d'ambiance : éteinte par défaut, retenue, et le volume est le même pour tous", () => { expect(ambianceOn()).toBe(false); saveAmbiance(true); expect(ambianceOn()).toBe(true); markSeen("jazz", "x"); expect(ambianceOn()).toBe(true); saveAmbiance(false); expect(ambianceOn()).toBe(false); [-10, -14, -23].forEach(l => expect(l + 20 * Math.log10(gainOf({lufs: l}))).toBeCloseTo(LEVEL)); expect(gainOf({lufs: -60})).toBe(1); expect(joinMusee({son: true}, {son: false}).son).toBe(true); expect(joinMusee({}, {son: true}).son).toBe(true); expect("son" in joinMusee({}, {})).toBe(false); });
  it("on reprend à la ligne exacte, dans le bon chapitre seulement", () => { markAt("jazz", "a"); markLine("jazz", "a", 7); expect(roomMem(museeMem(), "jazz")).toMatchObject({at: "a", y: 7}); markLine("jazz", "b", 9); expect(roomMem(museeMem(), "jazz").y).toBe(7); markAt("jazz", "a"); expect(roomMem(museeMem(), "jazz").y).toBe(7); markAt("jazz", "b"); expect(roomMem(museeMem(), "jazz").y).toBeUndefined(); expect(joinMusee({rooms: {jazz: {seen: [], at: "a", y: 4}}}, {rooms: {jazz: {seen: [], chap: ["a"], at: "b", y: 9}}}).rooms.jazz).toMatchObject({at: "b", y: 9}); });
  it("chaque genre du musée a son bac", () => { CARDS.forEach(c => (c.bac === null ? expect(sceneById(c.id), c.id).toBeNull() : expect(sceneById(c.bac || c.id)?.id, c.id).toBe(c.bac || c.id))); });
  it("« Au même moment » : trois genres au plus, d'autres coins du monde d'abord, et toujours au moins un", () => { CARDS.forEach(c => c.spans.forEach((_, i) => { const n = neighbours(c.id, i, CARDS), z = n.map(x => x.c.zone); expect(n.length).toBeLessThanOrEqual(3); expect(n.some(x => x.c.id === c.id)).toBe(false); if (new Set(z).size < z.length) expect(z.length).toBe(3); })); expect(neighbours("jazz", 6, CARDS).length).toBe(3); expect(new Set(CARDS.map(c => c.id)).size).toBe(CARDS.length); });
  it("« Au même moment » : l'époque la plus proche, sinon rien", () => { const o = [{from: 1976, to: 1982}, {from: 1983, to: 1987}, {from: 1988}]; expect(sameTime({from: 1979, to: 1985}, o, 2026)).toBe(0); expect(sameTime({from: 1983, to: 1986}, o, 2026)).toBe(1); expect(sameTime({from: 1900, to: 1917}, o, 2026)).toBe(-1); expect(sameTime({from: 1990, to: 1992}, o, 2026)).toBe(-1); expect(sameTime({from: 2000}, o, 2026)).toBe(2); });
  it("archives vues", () => { markSeen("jazz", "x"); markSeen("jazz", "x"); expect(roomMem(museeMem(), "jazz").seen).toEqual(["x"]); });
  it("mélange stable, dates lisibles, minutes honnêtes", () => { expect(shuffle([1, 2, 3, 4], 7)).toEqual(shuffle([1, 2, 3, 4], 7)); expect([...shuffle([1, 2, 3, 4], 9)].sort()).toEqual([1, 2, 3, 4]); expect(whenText({y: 1900, to: 1906, circa: true}, y => "vers " + y)).toBe("vers 1900-1906"); expect([minutesOf(20), minutesOf(330)]).toEqual([1, 2]); });
  it("une mémoire abîmée ne casse rien", () => { [null, 3, [], {rooms: 4}, {rooms: {jazz: null, x: {seen: [1], chap: 7}}, rate: 9}].forEach(x => { localStorage.setItem("ph17:musee", JSON.stringify(x)); expect(() => resumeAt(G)).not.toThrow(); }); expect(cleanMusee({rooms: {x: {seen: [1, "a", "a"], chap: ["b", 2], best: "z"}}, days: {hier: 1}, rate: 9})).toEqual({rooms: {x: {seen: ["a"], chap: ["b"]}}, days: {}}); });
});

describe("deux appareils", () => {
  const a = {rooms: {jazz: {seen: ["congo", "bolden"], chap: ["racines", "nord"], at: "nord"}}, days: {"2026-12-25": 1}}, b = {rooms: {jazz: {seen: ["congo"], chap: ["racines", "orleans"], done: "2026-12-26", best: 4, n: 1}}, days: {"2026-12-26": 1}};
  it("réunis sans rien perdre, dans les deux sens", () => { [joinMusee(a, b), joinMusee(b, a)].forEach(m => { expect(m.rooms.jazz).toMatchObject({done: "2026-12-26", best: 4, n: 1}); expect([...m.rooms.jazz.seen].sort()).toEqual(["bolden", "congo"]); expect([...m.rooms.jazz.chap!].sort()).toEqual(["nord", "orleans", "racines"]); expect(Object.keys(m.days).length).toBe(2); }); expect(joinMusee(a, a)).toEqual(a); });
  it("la fusion du compte passe par cette règle", () => { const base = baseOf("u", {}), out = mergeData(base, {"ph17:musee": a}, {"ph17:musee": b}); expect(out["ph17:musee"]).toEqual(joinMusee(b, a)); expect(mergeData(base, {"ph17:musee": a}, {})["ph17:musee"]).toEqual(a); });
});

/* Les histoires courtes : chaque genre existe dans l'Atlas, n'a pas déjà son grand parcours, et chaque image est libre et créditée */
describe("histoires courtes", () => {
  const load = {A: () => import("../src/data/musee/courts/a"), E: () => import("../src/data/musee/courts/e"), F: () => import("../src/data/musee/courts/f"), S: () => import("../src/data/musee/courts/s")};
  it("toutes complètes", async () => {
    expect(BRIEFS.length).toBeGreaterThanOrEqual(190); expect(new Set(BRIEFS.map(b => b.id)).size).toBe(BRIEFS.length); let n = 0;
    for (const z of ["A", "E", "F", "S"] as const) {
      const {TEXTS} = await load[z](); expect(Object.keys(TEXTS)).toEqual(BRIEFS.filter(b => b.zone === z).map(b => b.id)); n += Object.keys(TEXTS).length;
      Object.entries(TEXTS).forEach(([id, t]) => {
        expect(t.story.length, id).toBe(3); const words = [...t.story, ...t.more].join(" ").split(/\s+/).length; expect(words, id).toBeGreaterThan(170); expect(words, id).toBeLessThan(400);
        expect(t.heads.length, id).toBe(3); expect(t.more.length, id).toBe(3); t.heads.forEach(h => { expect(h.length, id).toBeGreaterThan(2); expect(h.length, id).toBeLessThan(35); }); expect(t.dates.length, id).toBeGreaterThan(1); expect(t.dates.length, id).toBeLessThan(4); t.dates.forEach(([y, p]) => { expect(y.length, id).toBeGreaterThan(3); expect(p.length, id).toBeGreaterThan(8); });
        expect(t.listen.length, id).toBe(3); expect(new Set(t.listen.map(l => l.apple)).size, id).toBe(3); t.listen.forEach(l => { expect(l.apple, id).toMatch(/^\d+$/); expect(l.title.length * l.artist.length, id).toBeGreaterThan(0); if (l.year) expect(l.year, id).toBeGreaterThan(1900); }); expect(t.keep.length, id).toBeGreaterThan(25); expect(t.wiki.length, id).toBeGreaterThan(1); expect(JSON.stringify(t), id).not.toMatch(/—|undefined|TODO/);
        expect(t.pics.length, id).toBeGreaterThan(0); expect(t.pics.length, id).toBeLessThanOrEqual(3); expect(new Set(t.pics.map(p => p.text)).size, id).toBe(t.pics.length);
        t.pics.forEach(({text, pic}) => { expect(text.length, id).toBeGreaterThan(5); if (pic.status !== "ok") throw new Error(id); [pic.src, pic.small!].forEach(u => expect(u).toMatch(/^https:\/\/(upload|thumb)\.wikimedia\.org\/wikipedia\/commons\/[^?]+$/)); expect(pic.page).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/); expect(pic.licence).toMatch(/^(Public domain|CC0|CC BY(-SA)? \d)/i); expect(pic.author || "").not.toMatch(/@/); });
      });
    } expect(n).toBe(BRIEFS.length);
  });
  it("trois musiques d'ambiance libres chacune, hébergées par Wikimedia", async () => {
    const {MUSIC} = await import("../src/data/musee/courts/musique"); expect(Object.keys(MUSIC)).toEqual(BRIEFS.map(b => b.id));
    Object.entries(MUSIC).forEach(([id, l]) => { expect(l.length, id).toBe(3); expect(new Set(l.map(x => x.src)).size, id).toBe(3); l.forEach(x => { expect(x.src, id).toMatch(/^https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/transcoded\/[^?]+\.mp3$/); expect(x.licence, id).toMatch(/^(Public domain|CC0|FAL|CC BY(-SA)? \d)/i); expect(x.lufs, id).toBeLessThan(0); if (x.year && !/^CC/.test(x.licence)) expect(x.year, id).toBeLessThanOrEqual(1926); }); });
  });
  it("un genre de l'Atlas, sans doublon avec les grands parcours", () => { BRIEFS.forEach(b => { expect(worldById.get(b.id)?.nom, b.id).toBeTruthy(); expect(CARDS.some(c => c.id === b.id || c.bac === b.id), b.id).toBe(false); expect(b.title.length, b.id).toBeLessThan(60); expect(briefName(b).length).toBeGreaterThan(1); }); expect(briefs().length).toBe(BRIEFS.length); });
  it("recherche sans accents ; lue = retenue", () => { expect(fold("Forró & Séga")).toBe("forro sega"); localStorage.clear(); markBrief("ska"); expect(readCount(museeMem(), [])("ska")).toBe(1); expect(roomsDone()).toBe(0); });
});
