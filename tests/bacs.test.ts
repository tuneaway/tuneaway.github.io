/* Bacs préparés à l'avance (public/bac/) : l'appli ne demande plus rien à Apple pour remplir un bac */
import {describe, it, expect, vi, beforeEach, afterEach} from "vitest";
import {readFileSync, readdirSync, existsSync} from "node:fs";
import {WORLD_ARTISTS} from "../src/data/artistes";
import {ARTISTS} from "../src/data/artists";
import {ukey} from "../src/core/util";
import type {Album} from "../src/core/types";

const [genre, arts] = [...WORLD_ARTISTS].find(([, L]) => L.some(a => a.am))!, art = arts.find(a => a.am)!;
type Data = {loadArtist(a: object): Promise<Album[]>; albumsOf(l: object[], cc: string): Album[]};
const load = async () => { vi.resetModules(); return await import("../src/services/data") as unknown as Data; };
beforeEach(() => localStorage.clear()); afterEach(() => vi.unstubAllGlobals());
const row = (id: number, t: string, cc = "", who = "") => [id, t, 1980, "Music/v4/aa/cover.jpg", cc, "", who];

describe("Apple sur iPhone", () => {
  it("jamais « media=music » : Apple renvoie alors l'iPhone vers son application (musics://) et toutes les recherches échouent", () => { expect(readFileSync("src/services/data.js", "utf8")).not.toMatch(/media=music|["&?]media=/); });
});
describe("bac préparé", () => {
  it("les disques viennent du fichier du genre, sans rien demander à Apple ; un seul téléchargement par genre", async () => {
    const f = vi.fn(async (u: string) => { if (u !== "bac/" + genre + ".json") throw new Error("demande inattendue : " + u); return {ok: true, status: 200, json: async () => ({[art.am!]: [row(123, "Un"), row(456, "Deux", "US", "Un duo")]})}; }); vi.stubGlobal("fetch", f);
    const d = await load(), a = {n: art.n, am: art.am, dec: []}, L = await d.loadArtist(a); await d.loadArtist(a);
    expect(L.map(x => [x.id, x.t, x.a, x.year, x.src])).toEqual([["123", "Un", art.n, 1980, "apple"], ["456", "Deux", "Un duo", 1980, "apple"]]); expect(L[0].cover).toBe("https://is1-ssl.mzstatic.com/image/thumb/Music/v4/aa/cover.jpg/600x600bb.jpg"); expect(L[1].cc).toBe("US");
    expect(L[0].url).toBe("https://music.apple.com/fr/album/123"); expect(f).toHaveBeenCalledTimes(1);
  });
  it("fichier absent ou réseau coupé : on demande à Apple, comme avant", async () => {
    const asked: string[] = []; vi.stubGlobal("fetch", vi.fn(async (u: string) => { asked.push(u); if (u.startsWith("bac/")) return {ok: false, status: 404}; return {ok: true, status: 200, json: async () => ({results: [{wrapperType: "collection", collectionType: "Album", collectionId: 9, collectionName: "Trois", artistName: art.n, trackCount: 10, releaseDate: "1981-01-01"}]})}; }));
    const L = await (await load()).loadArtist({n: art.n, am: art.am, dec: []}); expect(L.map(x => x.t)).toEqual(["Trois"]); expect(asked.some(u => u.includes("itunes.apple.com/lookup"))).toBe(true);
  });
  it("un album sorti depuis la préparation apparaît quand même sur la page de l'artiste", async () => {
    vi.stubGlobal("fetch", vi.fn(async (u: string) => u.startsWith("bac/") ? {ok: true, status: 200, json: async () => ({[art.am!]: [row(123, "Un")]})} : {ok: true, status: 200, json: async () => ({results: [123, 777].map(id => ({wrapperType: "collection", collectionType: "Album", collectionId: id, collectionName: id === 123 ? "Un" : "Tout neuf", artistName: art.n, trackCount: 10, releaseDate: "2026-12-20"}))})}));
    const d = await load() as Data & {freshArtist(a: object, h: Album[]): Promise<Album[]>}, a = {n: art.n, am: art.am, dec: []}, had = await d.loadArtist(a); expect((await d.freshArtist(a, had)).map(x => x.t)).toEqual(["Un", "Tout neuf"]);
  });
  it("artiste sans disque dans la liste : le bac passe au suivant sans rien demander à Apple", async () => {
    const n = (ARTISTS as {n: string}[])[0].n, f = vi.fn(async (u: string) => { if (!u.startsWith("bac/")) throw new Error("demande inattendue : " + u); return {ok: true, status: 200, json: async () => ({[ukey(n)]: []})}; }); vi.stubGlobal("fetch", f);
    const d = await load() as Data & {loadArtist(a: object, p: number): Promise<Album[]>}; expect(await d.loadArtist({n, dec: []}, -2)).toEqual([]); expect(f).toHaveBeenCalledTimes(1);
  });
  it("recherche : Apple refuse (403) → les disques préparés, pas une page vide ; et la recherche suivante redemande à Apple", async () => {
    let apple = 0, ok = false; vi.stubGlobal("fetch", vi.fn(async (u: string) => { if (u.startsWith("bac/")) return {ok: true, status: 200, json: async () => ({[art.am!]: [row(123, "Un"), row(456, "Deux")]})}; apple++; return ok ? {ok: true, status: 200, json: async () => ({results: []})} : {ok: false, status: 403}; }));
    vi.spyOn(document.head, "appendChild").mockImplementation(((s: HTMLScriptElement) => { setTimeout(() => s.onerror && (s.onerror as () => void)(), 0); return s; }) as never);
    const d = await load() as Data & {findAny(q: string, n?: number, only?: string, tag?: string): Promise<{albums: Album[]}>};
    expect(art.n.length).toBeGreaterThan(2); expect((await d.findAny(art.n)).albums.map(x => x.t)).toEqual(["Un", "Deux"]); expect((await d.findAny(art.n + " deux", 6, "album")).albums.map(x => x.t)).toEqual(["Deux"]);
    const n = apple; ok = true; expect((await d.findAny(art.n)).albums).toEqual([]); expect(apple).toBeGreaterThan(n); vi.restoreAllMocks();
  }, 15000);
  it("les disques « Multi-interprètes » ne sont pas ceux de l'artiste", async () => {
    const r = (collectionId: number, collectionName: string, artistName: string) => ({wrapperType: "collection", collectionType: "Album", collectionId, collectionName, artistName, trackCount: 12, releaseDate: "1990-01-01"});
    expect((await load()).albumsOf([r(1, "Mélange", "Multi-interprètes"), r(2, "Mix", "Various Artists"), r(3, "Seul", "Anri")], "FR").map(x => x.t)).toEqual(["Seul"]);
  });
  it("fichiers en ligne : un vrai genre par fichier, seulement ses artistes, des disques bien formés", () => {
    const d = "public/bac/"; expect(existsSync(d)).toBe(true); const f = readdirSync(d); expect(f.length).toBeGreaterThan(700); const sc = new Map<string, Set<string>>(); (ARTISTS as {n: string; g: string}[]).forEach(a => sc.set(a.g, (sc.get(a.g) || new Set()).add(ukey(a.n))));
    for (const x of f) { const id = x.replace(".json", ""), o = JSON.parse(readFileSync(d + x, "utf8")) as Record<string, unknown[][]>, ok = new Set((WORLD_ARTISTS.get(id) || []).map(a => String(a.am)));
      sc.get(id)?.forEach(k => ok.add(k)); if (!ok.size) throw new Error("genre inconnu " + id);
      for (const k in o) { if (!ok.has(k)) throw new Error(id + " : artiste " + k); for (const r of o[k]) if (!(Number(r[0]) > 0) || !r[1] || /^(multi-interpr|various)/i.test(String(r[6]))) throw new Error(id + " : " + JSON.stringify(r)); } }
    const hh = Object.keys(JSON.parse(readFileSync(d + "hiphop.json", "utf8"))); expect(hh.some(k => /^\d+$/.test(k)) && hh.some(k => !/^\d+$/.test(k))).toBe(true);
  });
});
