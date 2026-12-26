/* Écoute en entier avec YouTube : le bon moteur pour chaque morceau, le repli sur l'extrait, la liste des vidéos */
import {describe, it, expect, vi, beforeEach} from "vitest";
import {createDualEngine} from "../src/features/platine/youtube";
import {FULL_ALBUMS, fullOn, hasFull, videoOf} from "../src/data/youtube";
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

describe("liste des albums entiers", () => {
  it("seulement dans la version d'essai, pas sur le site principal", () => {
    expect(fullOn({hostname: "tuneaway.github.io", pathname: "/next/"})).toBe(true); expect(fullOn({hostname: "tuneaway.github.io", pathname: "/"})).toBe(false); expect(fullOn(null)).toBe(false);
  });
  it("numéros de vidéo bien formés, sans doublon", () => { for (const x of FULL_ALBUMS) { const v = Object.values(x.v); expect(new Set(v).size).toBe(v.length); v.forEach(id => expect(id).toMatch(/^[\w-]{11}$/)); } });
  it("retrouve les 8 morceaux avec les titres d'Apple", () => {
    vi.stubGlobal("location", {hostname: "tuneaway.github.io", pathname: "/next/"});
    const al = {a: "Stan Getz & João Gilberto", t: "Getz/Gilberto"}; expect(hasFull(al)).toBe(true);
    for (const t of ["The Girl from Ipanema", "Doralice", "Para Machuchar Meu Coração", "Desafinado", "Corcovado (Quiet Nights of Quiet Stars)", "Só Danço Samba (feat. Antônio Carlos Jobim)", "O Grande Amor (feat. Antônio Carlos Jobim)", "Vivo Sónhando"]) expect(videoOf(al, t), t).toMatch(/^[\w-]{11}$/);
    expect(videoOf(al, "Wave")).toBeNull(); expect(hasFull({a: "Stan Getz", t: "Focus"})).toBe(false);
    vi.stubGlobal("location", {hostname: "tuneaway.github.io", pathname: "/"}); expect(hasFull(al)).toBe(false); expect(videoOf(al, "Doralice")).toBeNull(); vi.unstubAllGlobals();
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
