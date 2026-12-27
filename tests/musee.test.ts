import {describe, it, expect, beforeEach} from "vitest";
import {ROOMS} from "../src/data/musee";
import type {Room, RoomText} from "../src/data/musee/types";
import {cleanMusee, joinMusee} from "../src/features/musee/join";
import {ASKED, markSeen, finishRoom, finishDay, museeMem, museeStreak, roomMem, roomsDone, visitOfDay, pickQuiz, shuffle, whenText} from "../src/features/musee/musee";
import {mergeData, baseOf} from "../src/features/account/merge";
import {LANGS, type Lang} from "../src/i18n/i18n";

/* Musée : le contenu (vrai pour toutes les salles, présentes et futures), la visite du jour, la mémoire et sa fusion. */
const words = (s: string) => s.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
const texts = async (r: Room) => Promise.all(LANGS.map(async ([l]) => [l, (await r.text[l]()).default] as [Lang, RoomText]));
const keys = (o: object) => Object.keys(o).sort();

describe.each(ROOMS.map(r => [r.id, r] as [string, Room]))("salle %s", (_id, r) => {
  const ids = r.works.map(w => w.id);
  it("5 à 7 œuvres, dans l'ordre du temps et des époques", () => {
    expect(ids.length).toBeGreaterThanOrEqual(5); expect(ids.length).toBeLessThanOrEqual(7); expect(new Set(ids).size).toBe(ids.length);
    const y = r.works.map(w => w.when.y), e = r.works.map(w => r.eras.indexOf(w.era)); expect(y).toEqual([...y].sort((a, b) => a - b)); expect(e).toEqual([...e].sort((a, b) => a - b)); expect(new Set(e).size).toBe(r.eras.length); expect(e).not.toContain(-1);
  });
  it("images : Wikimedia Commons, licence libre, page et date connues, ou cartel dessiné assumé", () => {
    r.works.forEach(({pic, spots}) => {
      if (pic.status === "placeholder") { expect(spots).toBeUndefined(); return; }
      expect(pic.src).toMatch(/^https:\/\/(upload|thumb)\.wikimedia\.org\/wikipedia\/commons\/[^?]+$/); expect(pic.page).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      expect(pic.licence).toMatch(/^(public domain|cc0|cc by(-sa)? \d)/i); expect(pic.w * pic.h).toBeGreaterThan(1e5); expect(pic.date.y).toBeGreaterThan(1500);
      /* deux repères ne se chevauchent pas sous le doigt (écran de 320 px : 252 px d'image) */
      (spots || []).forEach((a, i) => { expect(a.x > 4 && a.x < 96 && a.y > 4 && a.y < 96).toBe(true); spots!.slice(i + 1).forEach(b => expect(Math.hypot((a.x - b.x) * 2.52, (a.y - b.y) * 2.52 * pic.h / pic.w)).toBeGreaterThan(34)); });
    });
  });
  it("chaque œuvre se manipule : à retourner, à toucher ou à écouter", async () => { const fr = (await r.text.fr()).default; r.works.forEach(w => expect(!!(fr.works[w.id].back || w.spots || w.listen), w.id).toBe(true)); });
  it("les questions : 4 à 6 par passage, variées, chacune rattachée à une œuvre racontée", () => {
    expect(ASKED).toBeGreaterThanOrEqual(4); expect(ASKED).toBeLessThanOrEqual(6); expect(r.quiz.length).toBeGreaterThanOrEqual(ASKED);
    r.quiz.forEach(q => { expect(ids).toContain(q.about); if ("works" in q) { q.works.forEach(w => expect(ids).toContain(w)); expect(new Set(q.works).size).toBe(q.works.length); expect(q.works.length).toBeGreaterThanOrEqual(3); } if (q.kind === "pick") expect(q.works[0]).toBe(q.about); if (q.kind === "order") { const y = q.works.map(w => r.works.find(x => x.id === w)!.when.y); expect(y).toEqual([...new Set(y)].sort((a, b) => a - b)); } if (q.kind === "pick") q.works.forEach(w => expect(r.works.find(x => x.id === w)!.pic.status).toBe("ok")); });
    expect(new Set(pickQuiz(r, 0).map(q => q.kind)).size).toBeGreaterThanOrEqual(3);
    ids.forEach(id => expect(r.quiz.some(q => q.about === id), "question sur " + id).toBe(true));       // l'œuvre du jour finit toujours sur une question
  });
  it("les 6 langues disent la même chose, au même endroit, sans pavé de texte", async () => {
    const all = await texts(r), fr = all[0][1];
    all.forEach(([l, t]) => {
      expect(keys(t.works), l).toEqual([...ids].sort()); expect(keys(t.eras), l).toEqual([...r.eras].sort()); expect(keys(t.quiz), l).toEqual(r.quiz.map(q => q.id).sort());
      r.works.forEach(w => { const x = t.works[w.id], n = l === "ja" ? x.story.length / 2.6 : words(x.story); expect(n, `${l} ${w.id} : ${n}`).toBeGreaterThanOrEqual(30); expect(n, `${l} ${w.id} : ${n}`).toBeLessThanOrEqual(62);
        expect(!!x.back).toBe(!!fr.works[w.id].back); if (x.back && l !== "ja") expect(words(x.back)).toBeLessThanOrEqual(60); expect(keys(x.spots || {})).toEqual((w.spots || []).map(s => s.id).sort()); expect(x.line.length).toBeLessThan(80); expect(x.title.length).toBeLessThan(60); });
      r.quiz.forEach(q => { const x = t.quiz[q.id]; expect(x.why.length).toBeGreaterThan(20); if (q.kind === "choice" || q.kind === "image") { expect(x.options!.length).toBe(3); expect(new Set(x.options).size).toBe(3); } else expect(x.options).toBeUndefined(); if (q.kind === "order") q.works.forEach(w => expect(t.works[w].event, l + " " + w).toBeTruthy()); });
      expect(JSON.stringify(t)).not.toMatch(/—|undefined|TODO/);
    });
    /* les années citées sont les mêmes partout */
    const years = (t: RoomText) => r.works.map(w => [...new Set((t.works[w.id].story + (t.works[w.id].back || "")).match(/\b1[789]\d\d\b|1[789]\d\d(?=年)/g))].sort().join(" ")); all.forEach(([l, t]) => expect(years(t), l).toEqual(years(fr)));
  });
});

const J = ROOMS[0], D = "2026-12-27";
describe("visite du jour et mémoire", () => {
  beforeEach(() => { localStorage.clear(); });
  it("commence à la première œuvre, reprend où on s'est arrêté", () => {
    expect(visitOfDay(ROOMS, museeMem(), D)).toMatchObject({kind: "room", at: 0, fresh: true, done: false});
    markSeen("jazz", "congo"); markSeen("jazz", "bolden"); expect(visitOfDay(ROOMS, museeMem(), D)).toMatchObject({kind: "room", at: 1, fresh: false});
    markSeen("jazz", "parker", false); expect(visitOfDay(ROOMS, museeMem(), D)).toMatchObject({at: 1}); expect(roomMem(museeMem(), "jazz").seen).toEqual(["congo", "bolden", "parker"]);
  });
  it("salle finie : une seule première fois, meilleur score gardé, jour compté", () => {
    expect(finishRoom("jazz", 3, D)).toBe(true); expect(finishRoom("jazz", 2, D)).toBe(false); expect(museeMem().rooms.jazz).toMatchObject({done: D, best: 3, n: 2}); expect(roomsDone()).toBe(1);
    finishDay("2026-12-26"); expect(museeStreak(museeMem(), new Date(2026, 11, 27))).toBe(2);
    expect(visitOfDay([J], museeMem(), D)).toMatchObject({kind: "work", done: true});
  });
  it("ensuite, une œuvre par jour : toutes passent, avec une question sur elle", () => {
    finishRoom("jazz", 5, "2026-12-01"); const m = museeMem(), n = J.works.length, day = (i: number) => new Date(Date.UTC(2027, 0, 1 + i)).toISOString().slice(0, 10), start = [...Array(n).keys()].find(i => Math.round(Date.UTC(2027, 0, 1 + i) / 864e5) % n === 0)!;
    const v = Array.from({length: n}, (_, i) => visitOfDay([J], m, day(start + i))); expect(new Set(v.map(x => x.at)).size).toBe(n); v.forEach(x => { expect(x.kind).toBe("work"); if (x.kind === "work") expect(x.q.about).toBe(J.works[x.at].id); });
  });
  it("les passages suivants posent d'autres questions, sans doublon", () => { for (let p = 0; p < 12; p++) expect(new Set(pickQuiz(J, p).map(q => q.id)).size).toBe(ASKED); expect(pickQuiz(J, 1).map(q => q.id)).not.toEqual(pickQuiz(J, 0).map(q => q.id)); });
  it("mélange stable, dates lisibles", () => { expect(shuffle([1, 2, 3, 4], 7)).toEqual(shuffle([1, 2, 3, 4], 7)); expect([...shuffle([1, 2, 3, 4], 9)].sort()).toEqual([1, 2, 3, 4]); expect(whenText({y: 1900, to: 1906, circa: true}, y => "vers " + y)).toBe("vers 1900-1906"); });
  it("une mémoire abîmée ne casse rien", () => { [null, 3, [], {rooms: 4}, {rooms: {jazz: null, x: {seen: [1, "a", "a"], best: "z"}}, days: {hier: 1}}].forEach(x => expect(() => visitOfDay(ROOMS, cleanMusee(x), D)).not.toThrow()); expect(cleanMusee({rooms: {x: {seen: [1, "a", "a"], best: "z"}}, days: {hier: 1}})).toEqual({rooms: {x: {seen: ["a"]}}, days: {}}); });
});

describe("deux appareils", () => {
  const a = {rooms: {jazz: {seen: ["congo", "bolden"], at: "bolden"}}, days: {"2026-12-25": 1}}, b = {rooms: {jazz: {seen: ["congo"], done: "2026-12-26", best: 4, n: 1}}, days: {"2026-12-26": 1}};
  it("réunis sans rien perdre, dans les deux sens", () => {
    [joinMusee(a, b), joinMusee(b, a)].forEach(m => { expect(m.rooms.jazz).toMatchObject({done: "2026-12-26", best: 4, n: 1}); expect([...m.rooms.jazz.seen].sort()).toEqual(["bolden", "congo"]); expect(Object.keys(m.days).length).toBe(2); });
    expect(joinMusee(a, a)).toEqual(a);
  });
  it("la fusion du compte passe par cette règle", () => { const base = baseOf("u", {}), out = mergeData(base, {"ph17:musee": a}, {"ph17:musee": b}); expect(out["ph17:musee"]).toEqual(joinMusee(b, a)); expect(mergeData(base, {"ph17:musee": a}, {})["ph17:musee"]).toEqual(a); });
});
