import {beforeEach, describe, expect, it, vi} from "vitest";
import type {Album} from "../src/core/types";

/* chaque artiste a trois disques, de trois époques ; aucun appel réseau */
const discs = (a: {n: string; dec: number[]}) => [1978, 1994, 2016].map(y => ({id: a.n + y, t: "Disque " + y, a: a.n, year: y, src: "apple", cover: null}));
vi.mock("../src/services/data", () => ({unpack: () => null, readyDisco: async (a: {n: string; dec: number[]}) => discs(a), loadArtist: async (a: {n: string; dec: number[]}) => discs(a),
  resolveItem: async () => null, resolvedSync: () => false, itunesDown: () => false, srcOf: () => "apple", appleUrl: () => "https://music.apple.com/fr/album/1"}));
beforeEach(() => { vi.resetModules(); localStorage.clear(); });

describe("Pépites : des artistes à moins de 1 000 fans", () => {
  it("la liste : mesurée, écoutable, et répartie dans tout l'Atlas", async () => {
    const {WORLD_ARTISTS} = await import("../src/data/mondial-artistes"), all = [...WORLD_ARTISTS].flatMap(([id, L]) => L.filter(a => a.gem).map(a => ({id, ...a})));
    expect(new Set(all.map(a => a.n)).size).toBeGreaterThan(500); expect(new Set(all.map(a => a.id)).size).toBeGreaterThan(300);
    all.forEach(a => { expect(a.am, a.n).toBeTruthy(); expect(a.f, a.n).toBeLessThanOrEqual(10); });
    /* un nom connu dont Deezer a deux profils n'est jamais une pépite */
    for (const n of ["Tori Amos", "Nancy Wilson", "Zhou Xuan", "Cui Jian", "Terumasa Hino", "Yukari Tamura"]) expect(all.some(a => a.n === n), n).toBe(false);
  });
  it("le bac ne sort que des pépites, un genre à la fois, et dit combien de fans elles ont", async () => {
    const {makeMixStream} = await import("../src/features/discovery/discover"), {WORLD_ARTISTS} = await import("../src/data/mondial-artistes"), gems = new Set([...WORLD_ARTISTS.values()].flat().filter(a => a.gem).map(a => a.n));
    const st = makeMixStream({gems: true}), got: Album[] = []; for (let k = 0; k < 8; k++) got.push(...await st.next(5));
    expect(got.length).toBe(40); expect(new Set(got.map(al => al.sc)).size).toBe(40);
    got.forEach(al => { expect(gems.has(al.a), al.a).toBe(true); expect(al.why).toMatch(/ · Moins de [\d\s\u202f\u00a0]+ fans$/); });
  });
  it("avec une époque : seulement des disques de ces années-là", async () => {
    const {makeMixStream} = await import("../src/features/discovery/discover"), st = makeMixStream({gems: true, dec: 1970}), got = (await st.next(6)).concat(await st.next(6));
    expect(got.length).toBeGreaterThan(8); got.forEach(al => expect(Number(al.year)).toBe(1978));
  });
  it("fans : toujours un palier au-dessus de la mesure, jamais en dessous", async () => {
    const {fansText} = await import("../src/features/discovery/discover"), top = (f: number) => 2 ** (f + .5) - 1;
    for (let f = 0; f <= 9; f++) expect(Number(fansText(f).replace(/\D/g, "")), "f " + f).toBeGreaterThanOrEqual(Math.floor(top(f)));
  });
  it("les époques d'un genre viennent de ses vrais disques", async () => {
    const {decadesOf, sceneById} = await import("../src/features/discovery/discover");
    expect(await decadesOf(sceneById("popmusic")!)).toEqual([1970, 1990, 2010]); expect(await decadesOf(sceneById("citypop")!)).toEqual([1970, 1980]);
  });
});
