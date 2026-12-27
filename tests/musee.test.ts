import {describe, it, expect, beforeEach} from "vitest";
import {CARDS} from "../src/data/musee";
import type {Card, Genre, GenreText} from "../src/data/musee/types";
import {cleanMusee, joinMusee} from "../src/features/musee/join";
import {markAt, markRead, markSeen, minutesOf, museeMem, picsOf, readCount, resumeAt, roomMem, roomsDone, saveRate, saveScore, shuffle, totalMinutes, whenText, wordsOf} from "../src/features/musee/musee";
import {lineAt, linesOf, partAt, sentences, speakable} from "../src/features/musee/oral";
import {bestVoice} from "../src/features/musee/voix";
import {mergeData, baseOf} from "../src/features/account/merge";

/* Musée. Le premier bloc est vrai pour tous les genres, présents et futurs : un genre mal rempli ne peut pas être publié. */
const said = (t: GenreText, ch: string) => { const c = t.chapters[ch]; return [c.here, ...c.story.map(b => ("h" in b ? b.h : ("who" in b ? b.who + " " + b.role + " " : "note" in b ? b.note + " " : "") + b.p)), ...c.keep].join("\n"); };
describe.each(CARDS.map(c => [c.id, c] as [string, Card]))("genre %s", (_id, card) => {
  let g: Genre, fr: GenreText; beforeEach(async () => { g = await card.load(); fr = (await g.text.fr()).default; });
  it("6 à 8 chapitres, strictement dans l'ordre du temps, jusqu'à aujourd'hui", () => {
    expect(g.chapters.length).toBeGreaterThanOrEqual(6); expect(g.chapters.length).toBeLessThanOrEqual(8); expect(Object.keys(fr.chapters)).toEqual(g.chapters.map(c => c.id));
    g.chapters.forEach((c, i) => { const p = g.chapters[i - 1]; if (p) expect(c.from, c.id).toBeGreaterThan(p.to!); if (i < g.chapters.length - 1) expect(c.to!, c.id).toBeGreaterThanOrEqual(c.from); else expect(c.to).toBeUndefined(); });
  });
  it("chaque chapitre : 250 à 500 mots, des sous-titres, des encarts, au moins 3 archives, 2 lignes à retenir", () => {
    g.chapters.forEach(c => { const x = fr.chapters[c.id], n = wordsOf(x); expect(n, c.id).toBeGreaterThanOrEqual(250); expect(n, c.id).toBeLessThanOrEqual(500); expect(x.story.filter(b => "h" in b).length, c.id).toBeGreaterThanOrEqual(2); expect(x.story.some(b => "who" in b || "note" in b), c.id).toBe(true); expect(picsOf(x).length, c.id).toBeGreaterThanOrEqual(3); expect(x.keep).toHaveLength(2); x.keep.forEach(k => expect(k.length).toBeLessThan(170)); expect(x.title.length).toBeLessThan(60); });
    expect(JSON.stringify(fr)).not.toMatch(/—|undefined|TODO/);
  });
  it("30 à 45 archives, toutes vérifiées, libres, créditées, avec un cartel complet", () => {
    expect(g.archives.length).toBeGreaterThanOrEqual(30); expect(g.archives.length).toBeLessThanOrEqual(45); expect(new Set(g.archives.map(a => a.id)).size).toBe(g.archives.length); expect(Object.keys(fr.archives).sort()).toEqual(g.archives.map(a => a.id).sort());
    const src = g.archives.map(a => (a.pic.status === "ok" ? a.pic.src : a.id)); expect(new Set(src).size).toBe(src.length); const order = g.archives.map(a => g.chapters.findIndex(c => c.id === a.ch)); expect(order).not.toContain(-1); expect(order).toEqual([...order].sort((a, b) => a - b));
    g.archives.forEach(({id, pic, when, theme}) => {
      const x = fr.archives[id]; expect(x.title.length, id).toBeGreaterThan(3); expect(x.title.length, id).toBeLessThan(70); expect(x.place.length, id).toBeGreaterThan(2); expect(x.text.length, id).toBeGreaterThan(40); expect(x.text.length, id).toBeLessThan(330); expect(["portrait", "scene", "lieu", "objet"]).toContain(theme); expect(when.y).toBeGreaterThan(1500); expect(when.y).toBeLessThan(2027);
      if (pic.status === "placeholder") return; [pic.src, pic.small!].forEach(u => expect(u).toMatch(/^https:\/\/(upload|thumb)\.wikimedia\.org\/wikipedia\/commons\/[^?]+$/)); expect(pic.page).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/); expect(pic.licence).toMatch(/^(public domain|cc0|cc by(-sa)? \d)/i); expect(pic.w * pic.h).toBeGreaterThan(1e5); expect(pic.author || "").not.toMatch(/[<>]|https?:/);
    });
    g.chapters.forEach(c => expect(g.archives.filter(a => a.ch === c.id).length, c.id).toBeGreaterThanOrEqual(3));
  });
  it("chaque image du récit existe, à sa place, une seule fois", () => { g.chapters.forEach(c => { const p = picsOf(fr.chapters[c.id]); expect(new Set(p).size).toBe(p.length); p.forEach(id => expect(g.archives.find(a => a.id === id)?.ch, id).toBe(c.id)); }); });
  it("le quiz ne porte que sur ce qui a été raconté", () => {
    expect(g.quiz.length).toBeGreaterThanOrEqual(5); expect(Object.keys(fr.quiz).sort()).toEqual(g.quiz.map(q => q.id).sort()); const o = g.quiz.map(q => g.chapters.findIndex(c => c.id === q.about)); expect(o).toEqual([...o].sort((a, b) => a - b));
    g.quiz.forEach(q => { const x = fr.quiz[q.id]; expect(said(fr, q.about), q.id).toContain(x.proof); expect(x.why.length).toBeGreaterThan(20); if (q.kind === "pick") { expect(q.pics.length).toBe(4); expect(new Set(q.pics).size).toBe(4); q.pics.forEach(p => expect(g.archives.find(a => a.id === p)?.pic.status, p).toBe("ok")); } else { expect(new Set(x.options).size).toBe(x.options!.length); expect(x.options!.length).toBeGreaterThanOrEqual(3); } if (q.kind === "image") expect(g.archives.find(a => a.id === q.pic)?.pic.status).toBe("ok"); });
  });
  it("la carte du hall dit vrai", () => { expect({chapters: card.chapters, archives: card.archives, minutes: card.minutes, from: card.from}).toEqual({chapters: g.chapters.length, archives: g.archives.length, minutes: totalMinutes(fr), from: g.chapters[0].from}); expect(card.cover.status).toBe("ok"); expect(g.id).toBe(card.id); });
  it("l'audioguide : chaque phrase est courte, dicible, et accompagnée d'une archive", () => { g.chapters.forEach(c => linesOf(fr.chapters[c.id], "Chapitre 1 sur 7. Titre.", "Ce qu'il faut retenir.", fr.say).forEach(l => { expect(l.pic).toBeTruthy(); expect(l.say.length, l.say).toBeLessThan(260); expect(l.say).not.toMatch(/[«»()/·\u00a0]/); expect(l.text.length).toBeGreaterThan(1); })); });
});

describe("la voix", () => {
  it("coupe en phrases sans casser les noms ni les nombres", () => { expect(sentences("Il s'appelle J. Dilla. En 1959, tout change. « Quoi ? » Rien.")).toEqual(["Il s'appelle J. Dilla.", "En 1959, tout change.", "« Quoi ? »", "Rien."]); });
  it("prépare le texte pour l'oreille", () => { expect(speakable("Le « roi » (1900-1907), DJ", {DJ: "dijé"})).toBe("Le roi, 1900 à 1907, dijé"); });
  it("suit un enregistrement à la phrase près", () => { const l = ["aaaa", "bb", "cccccc"].map((t, i) => ({say: t, text: t, block: i})); expect([0, .34, .6].map(p => lineAt(l, p))).toEqual([0, 1, 2]); expect(partAt(l, 2)).toBe(.5); expect(lineAt(l, 1)).toBe(2); expect(lineAt([], 0)).toBe(0); });
  it("choisit une voix française naturelle, jamais une autre langue", () => { const v = (name: string, lang: string) => ({name, lang, default: false}) as SpeechSynthesisVoice; expect(bestVoice([v("Samantha", "en-US"), v("Jacques", "fr-FR"), v("Thomas", "fr-FR"), v("Audrey (améliorée)", "fr-FR")], "fr-FR")!.name).toContain("Audrey"); expect(bestVoice([v("Samantha", "en-US")], "fr-FR")).toBeNull(); expect(bestVoice([v("Amélie", "fr_CA")], "fr-FR")!.name).toBe("Amélie"); });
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
  it("archives vues et vitesse", () => { markSeen("jazz", "x"); markSeen("jazz", "x"); expect(roomMem(museeMem(), "jazz").seen).toEqual(["x"]); saveRate(1.5); expect(museeMem().rate).toBe(1.5); saveRate(1); expect(museeMem().rate).toBeUndefined(); });
  it("mélange stable, dates lisibles, minutes honnêtes", () => { expect(shuffle([1, 2, 3, 4], 7)).toEqual(shuffle([1, 2, 3, 4], 7)); expect([...shuffle([1, 2, 3, 4], 9)].sort()).toEqual([1, 2, 3, 4]); expect(whenText({y: 1900, to: 1906, circa: true}, y => "vers " + y)).toBe("vers 1900-1906"); expect([minutesOf(20), minutesOf(330)]).toEqual([1, 2]); });
  it("une mémoire abîmée ne casse rien", () => { [null, 3, [], {rooms: 4}, {rooms: {jazz: null, x: {seen: [1], chap: 7}}, rate: 9}].forEach(x => { localStorage.setItem("ph17:musee", JSON.stringify(x)); expect(() => resumeAt(G)).not.toThrow(); }); expect(cleanMusee({rooms: {x: {seen: [1, "a", "a"], chap: ["b", 2], best: "z"}}, days: {hier: 1}, rate: 9})).toEqual({rooms: {x: {seen: ["a"], chap: ["b"]}}, days: {}}); });
});

describe("deux appareils", () => {
  const a = {rooms: {jazz: {seen: ["congo", "bolden"], chap: ["racines", "nord"], at: "nord"}}, days: {"2026-12-25": 1}, rate: 1.25}, b = {rooms: {jazz: {seen: ["congo"], chap: ["racines", "orleans"], done: "2026-12-26", best: 4, n: 1}}, days: {"2026-12-26": 1}};
  it("réunis sans rien perdre, dans les deux sens", () => { [joinMusee(a, b), joinMusee(b, a)].forEach(m => { expect(m.rooms.jazz).toMatchObject({done: "2026-12-26", best: 4, n: 1}); expect([...m.rooms.jazz.seen].sort()).toEqual(["bolden", "congo"]); expect([...m.rooms.jazz.chap!].sort()).toEqual(["nord", "orleans", "racines"]); expect(Object.keys(m.days).length).toBe(2); expect(m.rate).toBe(1.25); }); expect(joinMusee(a, a)).toEqual(a); });
  it("la fusion du compte passe par cette règle", () => { const base = baseOf("u", {}), out = mergeData(base, {"ph17:musee": a}, {"ph17:musee": b}); expect(out["ph17:musee"]).toEqual(joinMusee(b, a)); expect(mergeData(base, {"ph17:musee": a}, {})["ph17:musee"]).toEqual(a); });
});
