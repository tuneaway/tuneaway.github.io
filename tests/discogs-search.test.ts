import {describe, it, expect, vi, afterEach} from "vitest";

describe("recherche d'un disque chez Discogs", () => {
  afterEach(() => { vi.unstubAllGlobals(); });
  it("« (Remastered 2020) » n'est pas envoyé : le disque et ses vinyles sont trouvés", async () => {
    vi.resetModules(); localStorage.clear(); const asked: string[] = [];
    vi.stubGlobal("fetch", vi.fn(async (u: string) => {
      const p = decodeURIComponent(decodeURIComponent(String(u))); asked.push(p);
      const body = p.includes("database/search") ? {results: /remaster/i.test(p) ? [] : [{id: 77, title: "Rammstein - Herzeleid"}]} : {versions: [{id: 5, released: "1995", country: "Germany", label: "Motor Music", catno: "X1", format: "LP, Album", major_formats: ["Vinyl"], title: "Herzeleid"}], pagination: {pages: 1}};
      return new Response(JSON.stringify(body), {status: 200, headers: {"x-phono-relay": "1"}});
    }));
    const d = await import("../src/services/discogs"), r = await d.searchEditions("Rammstein", "Herzeleid (Remastered 2020)");
    expect(r.master).toBe(77); expect(r.list.map(x => x.id)).toEqual([5]); expect(asked.some(p => /remaster/i.test(p))).toBe(false);
  });
});
