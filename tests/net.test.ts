import {describe, it, expect, vi, afterEach} from "vitest";
import {fetchT, READ_MS} from "../src/services/net";

/** réseau qui ne répond jamais, mais obéit à l'abandon (comme un vrai navigateur) */
const mute = (_u: unknown, o?: RequestInit) => new Promise<Response>((_ok, ko) => o?.signal?.addEventListener("abort", () => ko(new DOMException("trop long", "TimeoutError"))));
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); vi.useRealTimers(); vi.resetModules(); });
const short = () => { const real = AbortSignal.timeout; vi.spyOn(AbortSignal, "timeout").mockImplementation(() => real.call(AbortSignal, 20)); };

describe("réseau muet : on n'attend jamais sans fin", () => {
  it("lecture abandonnée après la limite ; un envoi a plus de temps", async () => {
    const asked: number[] = [], real = AbortSignal.timeout;
    vi.spyOn(AbortSignal, "timeout").mockImplementation(ms => { asked.push(ms); return real.call(AbortSignal, 20); });
    vi.stubGlobal("fetch", mute);
    await expect(fetchT("https://x.test/")).rejects.toThrow("trop long");
    await expect(fetchT("https://x.test/", {method: "POST"})).rejects.toThrow("trop long");
    expect(asked[0]).toBe(READ_MS); expect(asked[1]).toBeGreaterThan(READ_MS);
  });

  it("Discogs : une demande restée sans réponse ne bloque pas les suivantes", async () => {
    short(); const {dGet} = await import("../src/services/discogs");
    let up = false;
    vi.stubGlobal("fetch", (u: string, o?: RequestInit) => up ? Promise.resolve(new Response('{"ok":1}', {status: 200, headers: {"x-phono-relay": "1"}})) : /discogs\.com/.test(u) ? Promise.resolve(new Response("", {status: 401})) : mute(u, o));
    await expect(dGet("masters/1")).rejects.toThrow("silent");                      // sans le relais, le refus de Discogs n'est pas une réponse
    up = true; await expect(dGet("masters/2")).resolves.toEqual({ok: 1});
  }, 9000);
});

describe("un service ne répond plus : on le laisse tranquille un moment", () => {
  it("15 s, puis 30 s, 1 min, 2 min au plus ; un geste lève la pause, une réponse ou le retour du réseau remet tout à zéro", async () => {
    vi.useFakeTimers(); const {rests, retryNow} = await import("../src/services/net"), r = rests.apple, span = () => { r.fail(); let s = 0; while (r.on()) { vi.advanceTimersByTime(1000); s++; } return s; };
    expect([span(), span(), span(), span(), span()]).toEqual([15, 30, 60, 120, 120]);
    r.fail(); r.fail(); retryNow(); expect(r.on()).toBe(false); r.ok(); expect([span(), span()]).toEqual([15, 30]);
    r.fail(); rests.discogs.fail(); window.dispatchEvent(new Event("online")); expect([r.on(), rests.discogs.on()]).toEqual([false, false]); expect(span()).toBe(15);
  });
  it("Discogs muet : pas de troisième essai, ceux qui attendaient derrière le savent aussitôt, l'appli n'insiste pas d'elle-même ; un geste redemande vraiment", async () => {
    short(); const asked: string[] = []; vi.stubGlobal("fetch", (u: string, o?: RequestInit) => { asked.push(u); return mute(u, o); });
    const {dGet} = await import("../src/services/discogs"), all = await Promise.allSettled([dGet("masters/1"), dGet("masters/2"), dGet("marketplace/stats/3", {calm: true})]);
    expect(all.map(x => x.status === "rejected" && x.reason.message)).toEqual(["discogs silent", "discogs silent", "discogs silent"]); expect(asked).toHaveLength(2);   // le relais, puis Discogs : une seule fois pour tous
    await expect(dGet("marketplace/stats/4", {calm: true})).rejects.toThrow("silent"); expect(asked).toHaveLength(2);
    await expect(dGet("masters/5")).rejects.toThrow("silent"); expect(asked).toHaveLength(4);
  });
  it("une demande de fond sans réponse n'annule pas celles que la personne attend derrière", async () => {
    vi.useFakeTimers(); vi.stubGlobal("fetch", (u: string) => /stats/.test(u) ? new Promise((_, no) => setTimeout(() => no(new DOMException("x", "TimeoutError")), 9000)) : Promise.resolve(new Response('{"ok":1}', {status: 200, headers: {"x-phono-relay": "1"}})));
    const {dGet} = await import("../src/services/discogs"); const bg = dGet("marketplace/stats/1", {calm: true}).catch((e: Error) => e.message); await vi.advanceTimersByTimeAsync(10);
    const mine = Promise.allSettled(Array.from({length: 9}, (_, i) => dGet("masters/" + i))); await vi.advanceTimersByTimeAsync(60000); expect((await mine).every(x => x.status === "fulfilled")).toBe(true); expect(await bg).toBe("discogs silent"); vi.useRealTimers();
  });
  it("« introuvable » est une réponse : l'appli continue de demander le reste", async () => {
    const asked: string[] = []; vi.stubGlobal("fetch", async (u: string) => { asked.push(u); return new Response("{}", {status: 404, headers: {"x-phono-relay": "1"}}); });
    const {dGet} = await import("../src/services/discogs"), L = [1, 2, 3].map(i => dGet("masters/" + i).catch((e: Error) => e.message)); expect(await Promise.all(L)).toEqual(["discogs 404", "discogs 404", "discogs 404"]);
    const {rests} = await import("../src/services/net"); expect(rests.discogs.on()).toBe(false); expect(asked).toHaveLength(3);
  });
  it("une demande que personne n'attend, restée sans réponse, ne retient pas celle que la personne regarde", async () => {
    vi.stubGlobal("fetch", (u: string, o?: RequestInit) => /stats/.test(u) ? mute(u, o) : Promise.resolve(new Response('{"ok":1}', {status: 200, headers: {"x-phono-relay": "1"}})));
    const {dGet} = await import("../src/services/discogs"); void dGet("marketplace/stats/1", {calm: true}).catch(() => {}); await new Promise(r => setTimeout(r, 10));
    const t = performance.now(); await expect(dGet("masters/1")).resolves.toEqual({ok: 1}); expect(performance.now() - t).toBeLessThan(1000);
  });
});
