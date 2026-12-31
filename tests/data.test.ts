import {describe, it, expect, beforeEach, afterEach, vi} from "vitest";

beforeEach(() => { localStorage.clear(); vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

type Disco = {cleanDiscography(l: object[]): {t: string; year: number | null}[]; loadArtist(a: object, prio?: number): Promise<{t: string; year: number | null; cc?: string; src?: string}[]>};
async function data() { vi.resetModules(); return await import("../src/services/data") as unknown as Disco; }

describe("identité exacte des artistes (plus d'homonymes)", () => {
  it("« Omega Tribe » n'attrape plus « Omega » (hard rock), « Happy End » plus « Happy Mondays »", async () => {
    vi.resetModules();
    const {nameOk} = await import("../src/services/data") as unknown as {nameOk(f: string, a: {n: string; ja?: string | null}): boolean};
    expect(nameOk("Omega", {n: "Omega Tribe"})).toBe(false);
    expect(nameOk("Happy Mondays", {n: "Happy End"})).toBe(false);
    expect(nameOk("Omega Tribe", {n: "Omega Tribe"})).toBe(true);
    expect(nameOk("山下達郎", {n: "Tatsuro Yamashita", ja: "山下達郎"})).toBe(true);          // nom japonais exact : oui
    expect(nameOk("山下久美子", {n: "Tatsuro Yamashita", ja: "山下達郎"})).toBe(false);        // autre nom japonais : non (avant : accepté d'office)
    expect(nameOk("Kiyotaka Sugiyama & Omega Tribe", {n: "Kiyotaka Sugiyama"})).toBe(true);  // premier crédité
    expect(nameOk("Various Artists", {n: "Anri"})).toBe(false);
  });
});

describe("discographie complète d'un artiste", () => {
  it("garde albums et EP, écarte singles, compilations, best-of et doublons remastérisés", async () => {
    const {cleanDiscography} = await data();
    const out = cleanDiscography([
      {t: "For You", a: "X", year: 1982, fmt: "album"},
      {t: "For You (2020 Remaster)", a: "X", year: 2020, fmt: "album"},
      {t: "Greatest Hits", a: "X", year: 1990, fmt: "album"},
      {t: "Sparkle", a: "X", year: 1982, fmt: "single"},
      {t: "Spacy", a: "X", year: 1977, fmt: "album"},
      {t: "Ride on Time EP", a: "X", year: 1980, fmt: "ep"}
    ]);
    expect(out.map(x => x.t)).toEqual(["Spacy", "Ride on Time EP", "For You"]);   // du plus ancien au plus récent
  });

  it("reconnaît aussi les compilations en espagnol, portugais, français et italien", async () => {
    const {cleanDiscography} = await data();
    const out = cleanDiscography(["15 Grandes Éxitos de Carlos Gardel", "80 Años Sin Gardel", "The Great Carlos Gardel, Vol. 6", "O Melhor de Cartola",
      "Le meilleur de Barbara", "Intégrale", "Il meglio di Mina", "Su Obra Integral, Vol. 1", "Le Créateur Du Tango Argentin - 20 Succès", "Inigualable"].map((t, i) => ({t, a: "X", year: 1950 + i, fmt: "album"})));
    expect(out.map(x => x.t)).toEqual(["Inigualable"]);
  });

  it("artiste à identité vérifiée (identifiant Apple) : sa discographie directement, AUCUNE recherche par nom (pas d'homonyme)", async () => {
    const calls: string[] = [];
    vi.stubGlobal("fetch", vi.fn(async (url: string) => {
      calls.push(url);
      if (url.includes("lookup?id=77")) return new Response(JSON.stringify({results: [{wrapperType: "artist", artistId: 77},
        {wrapperType: "collection", collectionType: "Album", collectionId: 5, collectionName: "Rainbow Kiss", artistName: "Eve", artworkUrl100: "https://is1-ssl.mzstatic.com/x/100x100bb.jpg", releaseDate: "1984-01-01", trackCount: 10}]}));
      return new Response("{}", {status: 404});
    }));
    const {loadArtist} = await data();
    const p = loadArtist({n: "Eve", ja: null, dec: [1980], c: "JP", tier: 2, m: [], am: 77, dz: 9});
    await vi.runAllTimersAsync();
    const list = await p;
    expect(list.map(x => x.t)).toEqual(["Rainbow Kiss"]);
    expect(calls.some(u => u.includes("/search?"))).toBe(false);
    expect(localStorage.getItem("ph17ad2:Eve#77")).not.toBeNull();             // cache à part : jamais mélangé à un homonyme « Eve »
  });

  it("Apple : trouve l'artiste puis TOUTE sa discographie (et pas seulement 40 morceaux)", async () => {
    const calls: string[] = [];
    const albums = Array.from({length: 25}, (_, i) => ({wrapperType: "collection", collectionType: "Album", collectionId: 100 + i, collectionName: "Album " + (i + 1), artistName: "Tatsuro Yamashita", artworkUrl100: "https://is1-ssl.mzstatic.com/x/100x100bb.jpg", releaseDate: (1976 + i) + "-01-01", trackCount: 10}));
    vi.stubGlobal("fetch", vi.fn(async (url: string) => {
      calls.push(url);
      if (url.includes("entity=musicArtist")) return new Response(JSON.stringify({results: [{artistId: 7, artistName: "山下達郎"}, {artistId: 8, artistName: "Tatsuro Yamashita"}]}));
      if (url.includes("lookup?id=")) return new Response(JSON.stringify({results: [
        {wrapperType: "artist", artistId: 8},
        ...albums,
        {wrapperType: "collection", collectionType: "Compilation", collectionId: 1, collectionName: "Opus: All Time Best", artistName: "Tatsuro Yamashita"},
        {wrapperType: "collection", collectionType: "Album", collectionId: 2, collectionName: "City Pop Hits", artistName: "Various Artists"}]}));
      return new Response("{}", {status: 404});
    }));
    const {loadArtist} = await data();
    const p = loadArtist({n: "Tatsuro Yamashita", ja: "山下達郎", dec: [1970], c: "JP", tier: 3, m: []});
    await vi.runAllTimersAsync();
    const list = await p;
    expect(list.length).toBe(25);                                        // toute la discographie
    expect(list.every(al => al.cc === "JP" && al.src === "apple")).toBe(true);
    expect(calls.some(u => u.includes("lookup?id=7") || u.includes("lookup?id=8"))).toBe(true);
    expect(localStorage.getItem("ph17ad2:Tatsuro Yamashita")).not.toBeNull();   // mis en cache 7 jours
  });
});

/** un faux Apple : « reply » répond à chaque demande (undefined = réseau coupé, un nombre = refus) ; la dernière tentative passe par une balise script */
const apple = (reply: (u: string) => unknown) => {
  const seen: {u: string; at: number}[] = [];
  vi.stubGlobal("fetch", vi.fn(async (u: string) => { seen.push({u: decodeURIComponent(String(u)), at: Date.now()}); const d = reply(decodeURIComponent(String(u))); if (d === undefined) throw new TypeError("réseau"); return typeof d === "number" ? new Response("", {status: d}) : new Response(JSON.stringify(d)); }));
  vi.spyOn(document.head, "appendChild").mockImplementation(((n: HTMLScriptElement) => { if (n.tagName === "SCRIPT") { seen.push({u: n.src, at: Date.now()}); queueMicrotask(() => n.onerror!(new Event("error"))); } return n; }) as never);
  return seen;
};
afterEach(() => vi.restoreAllMocks());
const go = async <T,>(p: Promise<T>) => { p.catch(() => {}); await vi.runAllTimersAsync(); return p; };
const svc = async () => await data() as unknown as Record<string, (...a: unknown[]) => Promise<any>> & {itunesDown(): boolean; PER_MINUTE: number};
const IT = {a: "Artiste Test", t: "Disque Test", y: 1983, sc: "citypop"}, HIT = {results: [{collectionId: 7, collectionName: "Disque Test", artistName: "Artiste Test", artworkUrl100: "https://is1-ssl.mzstatic.com/x/100x100bb.jpg", collectionViewUrl: "https://music.apple.com/fr/album/7"}]};
const song = (id: number, src: string | null = "https://audio-ssl.itunes.apple.com/" + id + ".m4a") => ({wrapperType: "track", kind: "song", trackId: id, trackNumber: id, trackName: "Titre " + id, artistName: "Artiste Test", artistId: 1, collectionId: 7, collectionName: "Disque Test", previewUrl: src, trackViewUrl: "https://music.apple.com/fr/album/7?i=" + id, artworkUrl100: "https://is1-ssl.mzstatic.com/x/100x100bb.jpg"});

describe("Apple seul : jamais Deezer, jamais plus de 20 demandes par minute", () => {
  it("rafale de 60 recherches : au plus 20 sur n'importe quelle minute, et les demandes devant l'écran passent d'abord", async () => {
    const seen = apple(() => ({results: []})), D = await svc();
    const back = Array.from({length: 30}, (_, k) => D.searchAlbumsAny("fond " + k)), t0 = Date.now(); await go(Promise.all(back));
    for (const a of seen) expect(seen.filter(b => b.at >= a.at && b.at < a.at + 60000).length).toBeLessThanOrEqual(D.PER_MINUTE);
    expect(Date.now() - t0).toBeGreaterThan(90000); expect(seen.every(x => x.u.startsWith("https://itunes.apple.com/"))).toBe(true);
  });
  it("catalogue français d'abord", async () => { const seen = apple(() => HIT), D = await svc(); await go(D.resolveItem(IT)); expect(seen).toHaveLength(1); expect(seen[0].u).toContain("country=FR"); });
  it("la même recherche n'est faite qu'une fois ; une recherche tapée remplace la précédente", async () => {
    const seen = apple(() => ({results: [song(1), song(2)]})), D = await svc();
    const a = await go(D.findAny("artiste test")), b = await go(D.findAny("Artiste Test ")); expect(seen).toHaveLength(1); expect(b).toBe(a);
    expect([a.artists.map((x: {n: string}) => x.n), a.albums.map((x: {t: string}) => x.t), a.tracks.length]).toEqual([["Artiste Test"], ["Disque Test"], 2]);
    const L = Array.from({length: 9}, (_, k) => D.findAny("mot" + k)); L.forEach(p => p.catch(() => {})); await vi.runAllTimersAsync();
    const st = await Promise.allSettled(L); expect(st.at(-1)!.status).toBe("fulfilled"); expect(st.some(x => x.status === "rejected")).toBe(true);
  });
  it("disque enregistré avec Deezer : même identifiant, pistes retrouvées chez Apple par titre et artiste", async () => {
    const seen = apple(u => u.includes("lookup?id=7") ? {results: [{wrapperType: "collection"}, song(2), song(1)]} : HIT), D = await svc();
    const al = {id: "dz123", t: "Disque Test", a: "Artiste Test"}, tr = await go(D.albumTracks(al));
    expect(tr.map((t: {t: string}) => t.t)).toEqual(["Titre 1", "Titre 2"]); expect(tr[0].src).toMatch(/itunes\.apple\.com/); expect(tr[0].url).toContain("music.apple.com"); expect(al.id).toBe("dz123"); expect(seen.some(x => /deezer/.test(x.u))).toBe(false);
  });
  it("deux disques sans numéro (vinyles scannés) : chacun joue sa musique, jamais celle de l'autre", async () => {
    const named = (t: string, id: number) => ({results: [{...song(id), collectionId: id, collectionName: t, trackName: "Piste de " + t}]}), seen = apple(u => /Deux/.test(u) ? named("Deux", 2) : /Un/.test(u) ? named("Un", 1) : /lookup\?id=1&/.test(u) ? named("Un", 1) : /lookup\?id=2&/.test(u) ? named("Deux", 2) : {results: []});
    const D = await svc(), of = async (t: string) => (await go(D.albumTracks({t, a: "Artiste Test"}))).map((x: {t: string}) => x.t); expect([await of("Un"), await of("Deux"), await of("Un")]).toEqual([["Piste de Un"], ["Piste de Deux"], ["Piste de Un"]]); expect(seen.length).toBeGreaterThan(1);
    const miles = await go(D.albumTracks({t: "Kind of Blue", a: "Miles Davis"})); expect(miles).toEqual([]);   // un nom en « M » n'est pas un numéro d'essai (« m1 ») : jamais huit pistes inventées
  });
  it("aucun extrait nulle part : la liste des pistes reste, sans source (l'écran dit « Pas d'extrait »)", async () => {
    apple(u => u.includes("lookup") ? {results: [song(1, null)]} : {results: []}); const D = await svc(), tr = await go(D.albumTracks({id: "7", t: "Disque Test", a: "Artiste Test"})); expect(tr.map((t: {src: unknown}) => t.src)).toEqual([null]);
  });
});

describe("Apple en panne : jamais retenu comme « introuvable »", () => {
  const kept = () => Object.keys(localStorage).filter(k => k.startsWith("ph17f:"));
  it("réseau coupé ou refus : rien n'est gardé, le disque revient dès que ça remarche", async () => {
    let bad: unknown = undefined; apple(() => bad); const D = await svc();
    for (bad of [undefined, 403]) { expect(await go(D.resolveItem(IT))).toBeNull(); expect(kept()).toEqual([]); }
    bad = HIT; await vi.advanceTimersByTimeAsync(130000); expect((await go(D.resolveItem(IT))).t).toBe("Disque Test");
  });
  it("un refus isolé : redemandé une fois, sans rien dire", async () => { let n = 0; apple(() => ++n === 1 ? 403 : HIT); const D = await svc(); expect((await go(D.resolveItem(IT))).t).toBe("Disque Test"); expect(n).toBe(2); });
  it("vraiment introuvable : gardé (on ne redemande pas sans cesse)", async () => { apple(() => ({results: []})); const D = await svc(); expect(await go(D.resolveItem(IT))).toBeNull(); expect(kept()).toHaveLength(1); });
  it("pas d'acharnement : après un échec, silence de 15 secondes puis on redemande", async () => {
    const seen = apple(() => undefined), D = await svc(); const p = D.searchAlbumsAny("x y"); p.catch(() => {}); await vi.advanceTimersByTimeAsync(6000); await expect(p).rejects.toBeTruthy();
    const n = seen.length; expect(D.itunesDown()).toBe(true); await expect(D.searchAlbumsAny("z z")).rejects.toBeTruthy(); expect(seen).toHaveLength(n);
    await vi.advanceTimersByTimeAsync(16000); expect(D.itunesDown()).toBe(false);
  });
  it("les sorties (grosse question) : deux silences de 9 s et on le dit ; un refus, lui, est redemandé ; une réponse lente mais commencée est attendue", async () => {
    let n = 0, slow = false; const D = await svc(), over = async (ms: number) => { let end = 0; const t = Date.now(); const p = D.recentOf([1], 5).then(r => { end = Date.now() - t; return r.length; }, () => { end = Date.now() - t; return "raté"; }); await vi.advanceTimersByTimeAsync(ms); return [await Promise.race([p, "encore"]), Math.round(end / 1000)]; };
    vi.stubGlobal("fetch", (_u: string, o: RequestInit) => { n++; return slow ? Promise.resolve({ok: true, json: () => new Promise(r => setTimeout(() => r({results: []}), 11000))}) : new Promise((_ok, ko) => o.signal!.addEventListener("abort", () => ko(new DOMException("trop long", "AbortError")))); });
    expect(await over(25000)).toEqual(["raté", 19]); expect(n).toBe(2);
    await vi.advanceTimersByTimeAsync(20000); slow = true; expect(await over(25000)).toEqual([0, 11]);
    const seen = apple(() => 403); expect((await over(25000))[0]).toBe("raté"); expect(seen).toHaveLength(3);
  });
  it("pendant la pause, un geste redemande vraiment : « Réessayer », et les morceaux d'un artiste qu'on ouvre", async () => {
    let bad: unknown = undefined; const seen = apple(() => bad), D = await svc(), {retryNow} = await import("../src/services/net"), soon = async (f: () => Promise<unknown>) => { let r: unknown = "rien en 14 s"; f().then(x => { r = x; }, () => { r = "raté"; }); for (let i = 0; i < 56 && r === "rien en 14 s"; i++) await vi.advanceTimersByTimeAsync(250); return r; };
    expect(await soon(() => D.recentOf([1], 5))).toBe("raté"); const n = seen.length; bad = {results: []};
    expect(await soon(() => D.recentOf([2], 5))).toBe("raté"); expect(seen).toHaveLength(n); expect(D.itunesDown()).toBe(true);   // demandé par l'appli : elle attend
    expect(await soon(() => D.artistSongs(9))).toEqual([]); expect(seen).toHaveLength(n + 1); expect(D.itunesDown()).toBe(false);
    bad = undefined; expect(await soon(() => D.recentOf([3], 5))).toBe("raté"); const m = seen.length; bad = {results: []}; expect(D.itunesDown()).toBe(true);
    retryNow(); expect(await soon(() => D.recentOf([4], 5))).toEqual([]); expect(seen).toHaveLength(m + 1);
  });
  it("ouverte hors ligne : pas noté comme une panne d'Apple", async () => {
    const D = await svc(), net = vi.spyOn(navigator, "onLine", "get").mockReturnValue(false); expect(D.itunesDown()).toBe(true); net.mockRestore(); expect(D.itunesDown()).toBe(false);
  });
});
describe("pochette que la recherche ne montre pas : albums de l'artiste chez Apple", () => {
  const net = (names: Record<string, string>) => vi.stubGlobal("fetch", async (u: string) => {
    const ids = Object.keys(names), body = u.includes("list=search") ? {query: {search: ids.map(title => ({title}))}}
      : u.includes("wbgetentities") ? {entities: Object.fromEntries(ids.map((q, i) => [q, {labels: {en: {value: names[q]}}, claims: {P2850: [{mainsnak: {datavalue: {value: String(100 + i)}}}]}}]))}
      : {results: [{wrapperType: "artist"}, {collectionName: "Esperanto (Live)", artworkUrl100: "https://is1-ssl.mzstatic.com/live/100x100bb.jpg"}, {collectionName: "Autre", artworkUrl100: "https://is1-ssl.mzstatic.com/autre/100x100bb.jpg"}]};
    return new Response(JSON.stringify(body), {status: 200});
  });
  const find = async (a: string, t: string) => (await data() as unknown as {appleArtistCover(a: string, t: string): Promise<string | null>}).appleArtistCover(a, t);
  it("trouvée par l'artiste, même quand la recherche d'Apple refuse", async () => { net({Q1: "Ryuichi Sakamoto"}); expect(await find("Ryuichi Sakamoto", "Esperanto")).toBe("https://is1-ssl.mzstatic.com/live/600x600bb.jpg"); });
  it("jamais celle d'un autre artiste, ni d'un autre disque", async () => { net({Q2: "Billie Piper"}); expect(await find("Piper", "Esperanto")).toBe(null); net({Q1: "Ryuichi Sakamoto"}); expect(await find("Ryuichi Sakamoto", "Neo Geo")).toBe(null); });
});
