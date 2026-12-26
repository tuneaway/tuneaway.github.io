/* Écoute en entier avec YouTube : le bon moteur pour chaque morceau, le repli sur l'extrait, la liste des vidéos */
import {describe, it, expect, vi, beforeEach, afterEach} from "vitest";
import {createDualEngine} from "../src/features/platine/youtube";
import {readFileSync, readdirSync} from "node:fs";
import {matchVideos, pickRow, shard, SHARDS, type Row} from "../src/data/youtube";
import type {Engine, EngineEvents} from "../src/features/platine/engine";
import type {Track} from "../src/core/types";

const tr = (o: Partial<Track> = {}): Track => ({i: 0, n: 1, disc: 1, t: "Doralice", ms: 168000, src: "https://audio/a.m4a", id: "1", yt: "hU3IUUIZxEg", ...o});
function fake(kind: string, full: boolean) {
  let ev: EngineEvents | null = null;
  const e = {kind, full, loaded: null as Track | null, at: 0, calls: [] as string[], t: 0, d: 30,
    load(x: Track, at = 0) { this.loaded = x; this.at = at; this.calls.push("load"); }, play() { this.calls.push("play"); return undefined; }, retry() { this.calls.push("retry"); return undefined; }, pause() { this.calls.push("pause"); }, seek() {},
    isLoaded(x?: Track | null) { return !!x && this.loaded === x; }, unlock() {}, bind(x: EngineEvents) { ev = x; }, fire(n: keyof EngineEvents) { (ev?.[n] as (() => void) | undefined)?.(); }};
  return e as typeof e & Engine;
}
let a: ReturnType<typeof fake>, y: ReturnType<typeof fake>, yes: boolean, d: Engine, ev: Record<string, ReturnType<typeof vi.fn>>;
beforeEach(() => {
  a = fake("preview", false); y = fake("youtube", true); yes = true; d = createDualEngine(a, y, () => yes);
  ev = Object.fromEntries(["ended", "meta", "paused", "resumed", "playing", "waiting", "time", "error", "swapped"].map(k => [k, vi.fn()]));
  d.bind(ev as unknown as EngineEvents);
});

describe("deux moteurs", () => {
  it("vidéo choisie : YouTube, sinon l'extrait", () => {
    d.load(tr()); expect(d.kind).toBe("youtube"); expect(d.patient).toBe(true); expect(a.calls).not.toContain("load");
    d.load(tr({yt: null})); expect(d.kind).toBe("preview"); expect(y.calls).toContain("pause");      // jamais deux sons à la fois
    yes = false; d.load(tr()); expect(d.kind).toBe("preview");
  });
  it("les nouvelles du moteur au repos sont ignorées", () => {
    d.load(tr()); a.fire("ended"); expect(ev.ended).not.toHaveBeenCalled(); y.fire("ended"); expect(ev.ended).toHaveBeenCalledTimes(1);
  });
  it("vidéo indisponible : l'extrait du même morceau prend la suite, et la vidéo n'est plus redemandée", () => {
    const t = tr(); d.load(t); d.play(); y.fire("error");
    expect(d.kind).toBe("preview"); expect(a.loaded).toBe(t); expect(a.calls).toContain("play"); expect(ev.swapped).toHaveBeenCalledWith(true); expect(ev.error).not.toHaveBeenCalled();
    d.load(t); expect(d.kind).toBe("preview");
  });
  it("vidéo indisponible pendant une pause : rien ne démarre", () => { d.load(tr()); y.fire("error"); expect(ev.swapped).toHaveBeenCalledWith(false); expect(a.calls).not.toContain("play"); });
  it("ni vidéo ni extrait : erreur", () => { d.load(tr({src: null})); d.play(); y.fire("error"); expect(ev.error).toHaveBeenCalled(); });
  it("une position de la vidéo n'existe pas dans un extrait de 30 s", () => {
    expect(d.fit!(tr(), 120)).toBe(120); yes = false; expect(d.fit!(tr(), 120)).toBe(0); expect(d.fit!(tr(), 12)).toBe(12);
  });
  it("un morceau sans extrait reste écoutable en vidéo", () => { expect(d.can!(tr({src: null}))).toBe(true); yes = false; expect(d.can!(tr({src: null}))).toBe(false); });
});

describe("n'importe quel disque : est-il en entier sur YouTube ?", () => {
  const L = "nHf1zK6E2xxHzz8TgKWwelvJ90zzXs1234567", files = (o: Record<string, unknown>) => vi.stubGlobal("fetch", vi.fn(async (u: string) => {
    if (/^yt\//.test(u)) return {ok: true, status: 200, json: async () => o};
    const id = decodeURIComponent(u).split("v=")[1], t: Record<string, string> = {aaaaaaaaaaa: "Doralice", bbbbbbbbbbb: "Desafinado (Remastered)", ccccccccccc: ""}; return t[id] ? {ok: true, status: 200, json: async () => ({title: t[id]})} : {ok: false, status: 401, json: async () => ({})};
  }));
  beforeEach(() => { localStorage.clear(); vi.resetModules(); }); afterEach(() => vi.unstubAllGlobals());
  it("l'artiste doit être exactement le bon, l'année départage deux disques du même nom", () => {
    const rows: Row[] = [[["daftpunk"], "D", 2001], [["mrchildren"], "M", 1994], [["daftpunk"], "D2", 2020]];
    expect(pickRow(rows, {a: "Daft Punk", y0: 2001})).toBe("OLAK5uy_D"); expect(pickRow(rows, {a: "Mr. Children"})).toBe("OLAK5uy_M"); expect(pickRow(rows, {a: "Daft"})).toBeNull(); expect(pickRow(undefined, {a: "Daft Punk"})).toBeNull();
    expect(pickRow([[["stangetz", "joaogilberto"], "G", 1964]], {a: "Stan Getz & João Gilberto"})).toBe("OLAK5uy_G"); expect(pickRow([[["beatles"], "B", 0]], {a: "The Beatles"})).toBe("OLAK5uy_B");
  });
  it("morceaux retrouvés par leur titre, même dans un autre ordre ou avec des bonus", () => {
    const v = [{id: "1", t: "Bonus"}, {id: "2", t: "So What"}, {id: "3", t: "Blue in Green (Remastered 2009)"}, {id: "4", t: "All Blues"}];
    expect(matchVideos(["So What", "Blue In Green", "All Blues (feat. X)", "Autre"], v)).toEqual(["2", "3", "4", null]); expect(matchVideos(["X", "Y", "Z"], v)).toEqual([null, null, null]);
    expect(matchVideos(["Un", "Deux", "Trois"], [{id: "a", t: "Un"}, {id: "b", t: "二"}, {id: "c", t: "Trois"}])).toEqual(["a", "b", "c"]);
  });
  it("trouvé : une vidéo par morceau, celle qui est interdite ailleurs est laissée ; gardé pour la fois suivante", async () => {
    files({getzgilberto: [[["stangetz"], L, 1964]]}); let m = await import("../src/data/youtube"); const list = vi.fn(async () => ["aaaaaaaaaaa", "bbbbbbbbbbb", "ccccccccccc"]), al = {a: "Stan Getz & João Gilberto", t: "Getz/Gilberto"};
    expect(await m.findVideos(al, ["Doralice", "Desafinado", "Corcovado"], list)).toEqual(["aaaaaaaaaaa", "bbbbbbbbbbb", null]); expect(list).toHaveBeenCalledWith("OLAK5uy_" + L);
    vi.resetModules(); m = await import("../src/data/youtube"); await m.findVideos(al, ["Doralice", "Desafinado", "Corcovado"], list); expect(list).toHaveBeenCalledTimes(1);
  });
  it("pas dans la liste : rien n'est demandé à YouTube ; panne : une erreur, jamais retenue", async () => {
    files({}); const m = await import("../src/data/youtube"), list = vi.fn(async () => { throw new Error("youtube"); });
    expect(await m.findVideos({a: "Stan Getz", t: "Focus"}, ["I'm Late"], list)).toEqual([null]); expect(list).not.toHaveBeenCalled();
    vi.resetModules(); files({focus: [[["stangetz"], L, 1961]]}); const n = await import("../src/data/youtube"); await expect(n.findVideos({a: "Stan Getz", t: "Focus"}, ["I'm Late"], list)).rejects.toThrow(); expect(Object.keys(localStorage).filter(k => k.startsWith("ytf:"))).toEqual([]);
  });
  it("fichiers en ligne : 256, seulement des listes officielles, chaque titre dans le bon fichier", () => {
    const d = "public/yt/", f = readdirSync(d); expect(f.length).toBe(SHARDS); let n = 0;
    f.forEach(x => { const o = JSON.parse(readFileSync(d + x, "utf8")) as Record<string, Row[]>; for (const t in o) { n++; if (shard(t) !== parseInt(x, 16) || o[t].some(r => !/^[\w-]{33}$/.test(r[1]) || !r[0].length)) throw new Error(x + " " + t); } }); expect(n).toBeGreaterThan(5000);
  });
});

describe("la vidéo part à l'instant de l'appui (iPhone)", () => {
  const make = async () => {
    const log: string[] = []; let on: {onReady(): void; onStateChange(e: {data: number}): void; onAutoplayBlocked(): void} | null = null; const v = {t: 0};
    (window as unknown as {YT: unknown}).YT = {Player: class { constructor(_n: unknown, o: {events: typeof on}) { on = o.events; queueMicrotask(() => on!.onReady()); }
      loadVideoById(o: {startSeconds: number}) { log.push("load " + o.startSeconds); } cueVideoById() { log.push("cue"); } playVideo() { log.push("play"); } pauseVideo() { log.push("pause"); } seekTo(t: number) { log.push("seek " + t); v.t = t; }
      mute() { log.push("mute"); } unMute() { log.push("unMute"); } getCurrentTime() { return v.t; } getDuration() { return 168; } }};
    vi.resetModules(); const e = (await import("../src/features/platine/youtube")).createYoutubeEngine(), ev = Object.fromEntries(["ended", "meta", "paused", "resumed", "playing", "waiting", "time", "error", "blocked"].map(k => [k, vi.fn()])); e.bind(ev as unknown as EngineEvents);
    const x = tr(); e.load(x, 0); await new Promise(r => setTimeout(r, 5)); return {e, ev, log, x, v, state: (s: number) => on!.onStateChange({data: s}), refuse: () => on!.onAutoplayBlocked()};
  };
  it("son coupé pendant que le bras se pose, puis remise au début avec le son", async () => {
    const {e, ev, log, x, v, state} = await make(); expect(log).toEqual(["cue"]); log.length = 0;
    e.load(x, 0); e.early!(); expect(log).toEqual(["mute", "play"]);                       // tout de suite, sans attendre
    state(1); v.t = 1.9; expect(ev.playing).not.toHaveBeenCalled(); expect(e.t).toBe(0);
    log.length = 0; e.load(x, 0); void e.play(); expect(log).toEqual(["seek 0", "unMute"]); expect(ev.playing).toHaveBeenCalledTimes(1); e.pause();
  });
  it("annulé avant la fin du geste : la vidéo s'arrête, rien n'est annoncé", async () => { const {e, ev, log, state} = await make(); e.early!(); state(1); log.length = 0; e.pause(); expect(log).toEqual(["pause"]); expect(ev.playing).not.toHaveBeenCalled(); });
  it("refusée par le téléphone : on le dit", async () => { const {e, ev, refuse} = await make(); void e.play(); refuse(); expect(ev.blocked).toHaveBeenCalled(); });
});
