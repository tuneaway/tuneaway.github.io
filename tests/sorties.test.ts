import {beforeEach, describe, expect, it, vi} from "vitest";
import type {Album} from "../src/core/types";
import {byLabel, dayOf, headline, iso, kindOf, lately, leaves, plain, said, short, since, tagOf, tidy, when, type Out, type Row, type Want} from "../src/features/sorties/agenda";
import {setLang} from "../src/i18n/i18n";

const NOW = new Date(2026, 11, 30, 10); let id = 1000;
const al = (t: string, a: string, fmt = "album"): Album => ({id: String(++id), t, a, cover: null, year: 2026, fmt} as unknown as Album);
const row = (t: string, a: string, d: string, o: Partial<Row> & {fmt?: string} = {}): Row => ({al: al(t, a, o.fmt), d, am: o.am ?? 1, n: o.n ?? 10, ...(o.clean ? {clean: true} : {})});
const W: Want[] = [{n: "Ezra Collective", am: 1}, {n: "Air", am: 2}];
const names = (L: Out[]) => L.map(x => x.al.t);

describe("sorties : trier les lignes d'Apple", () => {
  it("les éditions d'un même disque n'en font qu'un, sous son titre le plus simple", () => {
    const L = tidy([row("Dance (Deluxe)", "Ezra Collective", "2026-09-28", {n: 18}), row("Dance", "Ezra Collective", "2026-09-27", {n: 12}), row("Dance", "Ezra Collective", "2026-09-27", {n: 12, clean: true})], W);
    expect(names(L)).toEqual(["Dance"]); expect(L[0].kind).toBe("album"); expect(L[0].al.id).toBeTruthy();
  });
  it("une réédition qui arrive longtemps après est une sortie à part", () => {
    const L = tidy([row("Moon Safari", "Air", "1998-01-16", {am: 2}), row("Moon Safari (25th Anniversary Edition)", "Air", "2026-03-15", {am: 2})], W);
    expect(L.map(x => x.kind)).toEqual(["again", "album"]); expect(plain(L[0].al.t)).toBe("Moon Safari");
  });
  it("ni compilation, ni disque d'un autre où il est seulement invité, ni date bancale", () => {
    expect(tidy([row("The Best Of Air", "Air", "2026-05-01", {am: 2}), row("Atlantic Jazz Legends", "Ezra Collective", "2026-05-01"), row("Solo", "Jorja Smith", "2026-05-01", {am: 77}), row("Sans date", "Air", "2026", {am: 2})], W)).toEqual([]);
  });
  it("un nom court doit y être en entier : « Air » n'est pas « Airborne »", () => {
    expect(names(tidy([row("A", "Airborne", "2026-05-01", {am: 50}), row("B", "Air & Beck", "2026-05-02", {am: 51})], W))).toEqual(["B"]);
  });
  it("les versions d'un single ne sont pas des sorties, et il ne se confond pas avec l'album du même nom", () => {
    const L = tidy([row("Ajala", "Ezra Collective", "2026-07-01", {fmt: "single", n: 1}), row("Ajala (Live)", "Ezra Collective", "2026-08-01", {fmt: "single", n: 1}), row("Ajala (Remix)", "Ezra Collective", "2026-08-02", {fmt: "single", n: 1}), row("Ajala", "Ezra Collective", "2026-10-01")], W);
    expect(L.map(x => x.al.t + " " + x.kind)).toEqual(["Ajala album", "Ajala single"]);
  });
  it("live, EP, réédition, mix : la bonne étiquette", () => {
    const k = (t: string, fmt = "album") => kindOf({al: al(t, "x", fmt), n: 10});
    expect([k("Live at Ronnie Scott's"), k("Deliver"), k("Four", "ep"), k("Four (Remastered 2026)", "ep"), k("Beats In Space 233 [DJ Mix]"), k("Alive")]).toEqual(["live", "album", "ep", "again", "album", "album"]);
  });
});
describe("sorties : ce qu'on montre", () => {
  const many = (n: number, w: number, kind: Out["kind"], from = 0): Out[] => Array.from({length: n}, (_, i) => ({al: al(kind + w + "-" + i, "a" + w), d: iso(new Date(2026, 11, 28 - from - i)), kind, w}));
  it("personne ne remplit l'agenda à lui seul", () => {
    const L = lately([...many(9, 0, "album"), ...many(9, 1, "live"), ...many(2, 2, "album")], 20, NOW);
    expect([0, 1, 2].map(w => L.filter(x => x.w === w).length)).toEqual([3, 2, 2]);
  });
  it("un seul artiste suivi : on en montre davantage", () => { expect(lately(many(20, 0, "album"), 1, NOW)).toHaveLength(12); });
  it("rien de récent : les derniers quand même", () => {
    const old = [2019, 2016, 2011].map((y, i): Out => ({al: al("d" + y, "a"), d: y + "-05-02", kind: "album", w: i})); expect(lately(old, 3, NOW)).toHaveLength(3);
  });
  it("peu de choses : cinq ans en arrière au plus, sinon les trois derniers", () => {
    const from = (y: number): Out[] => Array.from({length: 9}, (_, i): Out => ({al: al("y" + (y - i), "a" + i), d: (y - i) + "-01-02", kind: "album", w: i}));
    expect(lately(from(2025), 9, NOW).map(x => x.d.slice(0, 4))).toEqual(["2025", "2024", "2023", "2022"]); expect(lately(from(2012), 9, NOW).map(x => x.d.slice(0, 4))).toEqual(["2012", "2011", "2010"]);
  });
  it("les singles restent à part ; deux cents au plus, comme les disques (soixante ne couvraient que deux mois de pop)", () => { const L = (n: number) => lately(Array.from({length: n}, (_, i) => many(1, i, "single", i % 20)[0]), n, NOW); expect(L(90)).toHaveLength(90); expect(L(260)).toHaveLength(200); });
  it("un vrai label, pas un inconnu qui se publie seul ni de la musique au kilomètre", () => {
    expect([["℗ 2026 Stunt Records, Sundance Music", "Fredrik Lundin & Bobo Stenson", "Full Circle"], ["℗ 2026 Heilung, under exclusive license to Season of Mist", "Heilung", "Sagas"], ["℗ 2026 10302836 Records DK", "promptgenix", "Digital Delta"], ["℗ 2026 Queen Butterfly", "Queen Butterfly", "Perfect"], ["℗ 2026 Starlight Society Records", "The Manhattan Starlight", "Christmas Cocktails"], ["", "X", "Y"]].map(([p, a, t]) => byLabel(p, a, t))).toEqual([true, true, false, false, false, false]);
  });
  it("à la une : les plus grosses sorties des deux derniers mois, une par artiste, un album neuf avant un titre seul ou un concert", () => {
    const x = (t: string, a: string, d: string, s: number, kind: Out["kind"] = "album"): Out => ({al: al(t, a), d, kind, w: 0, s});
    const L = [x("Demain", "Z", "2027-01-08", 200), x("Inconnu d'hier", "I", "2026-12-29", 5), x("Star", "S", "2026-12-04", 120), x("Star encore", "S", "2026-11-20", 90), x("Titre", "T", "2026-12-25", 130, "single"), x("Concert", "C", "2026-12-18", 130, "live"), x("Vieille star", "V", "2026-03-01", 200)];
    expect(names(headline(L, 4, NOW))).toEqual(["Star", "Concert", "Titre", "Inconnu d'hier"]); expect(names(headline(L, 5, NOW))[0]).toBe("Vieille star"); expect(headline([], 6, NOW)).toEqual([]);
  });
  it("l'agenda : ce qui arrive, puis mois par mois, puis par année", () => {
    const x = (d: string): Out => ({al: al(d, "a"), d, kind: "album", w: 0}), M = leaves([x("2027-02-05"), x("2027-01-09"), x("2026-12-18"), x("2026-12-04"), x("2026-03-01"), x("2025-06-06"), x("2025-01-06")], NOW);
    expect(M.map(m => m.name + ":" + m.L.length)).toEqual(["Bientôt:2", "Décembre:2", "Mars:1", "2025:2"]); expect(M[0].L[0].d).toBe("2027-01-09");
  });
  it("au début de l'année, les mois d'avant portent la leur", () => {
    const x = (d: string): Out => ({al: al(d, "a"), d, kind: "album", w: 0}); expect(leaves([x("2027-01-08"), x("2026-12-18")], new Date(2027, 0, 12)).map(m => m.name)).toEqual(["Janvier", "Décembre 2026"]);
  });
});
describe("sorties : les dates", () => {
  beforeEach(() => { setLang("fr", {save: false}); });
  it("jamais la veille ni le lendemain", () => { expect(since("2026-12-30", new Date(2026, 11, 30, 0, 5))).toBe(0); expect(since("2026-12-30", new Date(2026, 11, 30, 23, 55))).toBe(0); expect(since("2026-03-28", new Date(2026, 2, 30, 1))).toBe(2); expect(iso(dayOf("2026-03-29"))).toBe("2026-03-29"); });
  it("se lit comme on le dirait", () => {
    expect(["2026-12-30", "2026-12-29", "2026-12-26", "2026-12-04", "2026-10-02", "2025-06-06", "2024-01-01", "2026-12-31", "2027-01-29"].map(d => when(d, NOW).replace(/\s/g, " "))).toEqual(["Sorti aujourd'hui", "Sorti hier", "Sorti il y a 4 jours", "Sorti il y a 4 semaines", "Sorti il y a 2 mois", "Sorti il y a 1 an", "Sorti il y a 2 ans", "Sort demain", "Sort le 29 janvier"]);
    expect(short("2025-06-06", NOW)).toContain("2025"); expect(short("2026-06-06", NOW)).not.toContain("2026");
  });
});

/* ---------- tous les genres à égalité ---------- */
describe("sorties : à qui demander", () => {
  it("chaque genre qui a des artistes vérifiés a son agenda : années connues ou non, scènes signées comprises", async () => {
    const {hasNews} = await import("../src/features/sorties/news"); expect(["synthpop", "morna", "fado", "citypop", "usjazz", "ethiopiques"].filter(g => !hasNews(g))).toEqual([]); expect(hasNews("ukgarage")).toBe(false); expect(hasNews("nulle-part")).toBe(false);
  });
  it("le numéro d'un artiste, sans rien demander ; deux artistes du même nom : aucun des deux", async () => {
    vi.resetModules(); vi.doMock("../src/data/artistes", () => ({SCENE_AM: new Map([["milesdavis", 44984], ["air", 1]]), WORLD_ARTISTS: new Map([["a", [{n: "Air", am: 2, dec: []}, {n: "Nas", am: 9, dec: []}, {n: "Sans numéro", am: null, dec: []}]], ["b", [{n: "Nas", am: 9, dec: []}]]])}));
    const {numberOf} = await import("../src/data/numeros"), got = ["Miles Davis", "Nas", "Air", "Sans numéro", "Personne"].map(numberOf); vi.doUnmock("../src/data/artistes"); expect(got).toEqual([44984, 9, null, null, null]);
  });
});

/* ---------- qui on suit, et la demande à Apple ---------- */
describe("sorties : ses artistes", () => {
  const H = (a: string, i: number) => ({t: "Disque " + i, a, id: String(900 + i), cover: null, year: 2000, at: i, tr: {t: "x", i: 0}});
  beforeEach(() => { vi.resetModules(); localStorage.clear(); });
  const answer = (over: Record<string, unknown[]> = {}) => {
    const asked: string[] = []; vi.stubGlobal("fetch", vi.fn(async (u: string) => {
      const q = decodeURIComponent(String(u)); asked.push(q); const ids = (/id=([\d,]+)/.exec(q)?.[1] || "").split(",");
      const C = (cid: number, am: number, n: string, t: string, d: string) => ({wrapperType: "collection", collectionType: "Album", collectionId: cid, artistId: am, artistName: n, collectionName: t, releaseDate: d + "T08:00:00Z", trackCount: 11, artworkUrl100: "https://is1-ssl.mzstatic.com/image/thumb/x/100x100bb.jpg", collectionViewUrl: "https://music.apple.com/fr/album/" + cid});
      const results = q.includes("entity=album") ? over.recent || ids.map((am, i) => C(5000 + i, +am, "Artiste " + am, "Neuf " + am, "2026-12-" + String(10 + i))) : over.owners || ids.map(i => C(+i, 70 + (+i % 10), "Inconnu " + i, "Disque", "2000-01-01"));
      return {ok: true, json: async () => ({resultCount: results.length, results})};
    })); return asked;
  };
  it("cœurs, vinyles, envies et disques gardés comptent ; trois écoutes aussi ; jamais « Multi-interprètes »", async () => {
    localStorage.setItem("ph17:heart", JSON.stringify([H("Zebra Trio", 1), H("Various Artists", 2)])); localStorage.setItem("ph17:log", JSON.stringify([1, 2, 3].map(t => ({k: "a|b", t, a: "Réécouté", al: "b", id: "7001"})).concat({k: "c|d", t: 4, a: "Une fois", al: "d", id: "7002"})));
    const {loves, followed} = await import("../src/features/sorties/who"); expect(loves().map(x => x.n)).toEqual(["Zebra Trio", "Réécouté"]); expect(loves()[0].ids).toEqual(["901"]); expect(followed("zebra trio")).toBe(true); expect(followed("Une fois")).toBe(false);
  });
  it("« Suivre » ajoute, « Suivi » retire, même un artiste aimé ; la sauvegarde le garde", async () => {
    localStorage.setItem("ph17:heart", JSON.stringify([H("Zebra Trio", 1)])); const {setFollow} = await import("../src/core/store"), {loves, followed} = await import("../src/features/sorties/who");
    setFollow("Nubya", 42, true); expect(loves()[0]).toMatchObject({n: "Nubya", am: 42}); setFollow("Zebra Trio", null, false); expect(followed("Zebra Trio")).toBe(false); expect(loves().map(x => x.n)).toEqual(["Nubya"]);
    expect(JSON.parse(localStorage.getItem("ph17:follow")!)).toHaveLength(2); setFollow("ZEBRA trio", null, true); expect(JSON.parse(localStorage.getItem("ph17:follow")!)).toHaveLength(2);
  });
  it("une question pour savoir qui, une pour leurs disques ; gardé pour la journée, et rien de plus la fois suivante", async () => {
    const asked = answer(); localStorage.setItem("ph17:heart", JSON.stringify([H("Zebra Trio", 1), H("Yak Yak", 2)])); const {news, kept} = await import("../src/features/sorties/news"), n = await news("mine");
    expect(asked).toHaveLength(2); expect(asked[1]).toContain("sort=recent"); expect(n.L.map(x => x.al.t)).toEqual(["Neuf 72", "Neuf 71"]); expect(kept("mine")!.L).toHaveLength(2); await news("mine"); expect(asked).toHaveLength(2);
  });
  it("l'accueil du Shop quitté puis rouvert pendant l'attente : la nouvelle rangée montre tout de suite ce qui est déjà arrivé", async () => {
    answer(); let end!: (n: null) => void; const D = await import("../src/services/data"); vi.spyOn(D, "artistNum").mockImplementation((() => new Promise(r => { end = r; })) as never);   // un artiste inconnu : sa recherche passe après, et traîne
    localStorage.setItem("ph17:heart", JSON.stringify([H("Zebra Trio", 1), {...H("Tout à fait inconnu", 2), id: ""}])); const {newsStrip} = await import("../src/features/sorties/strip"), put = () => { const s = newsStrip("pop", () => {}); document.body.replaceChildren(s); return s; }, shown = (s: HTMLElement) => vi.waitFor(() => expect(s.querySelectorAll(".so-card")).toHaveLength(1));
    await shown(put()); await vi.waitFor(() => expect(end).toBeTypeOf("function")); await shown(put()); end(null); document.body.replaceChildren();
  });
  it("Apple en panne : l'erreur est dite, rien n'est gardé", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new Error("réseau"); })); const D = await import("../src/services/data"); vi.spyOn(D, "recentOf").mockRejectedValue(new Error("apple")); vi.spyOn(D, "ownersOf").mockResolvedValue([{id: "901", am: 5}]);
    localStorage.setItem("ph17:heart", JSON.stringify([H("Zebra Trio", 1)])); const {news, kept} = await import("../src/features/sorties/news"); await expect(news("mine")).rejects.toThrow(); expect(kept("mine")).toBeNull();
  });
  it("ce qui est arrivé depuis la dernière visite", async () => {
    const {unseen, markSeen} = await import("../src/features/sorties/news"), x = (i: string): Out => ({al: {id: i} as Album, d: "2026-12-01", kind: "album", w: 0}); expect(unseen([x("1")])).toEqual([]); markSeen([x("1")]); expect(unseen([x("2"), x("1")]).map(y => y.al.id)).toEqual(["2"]);
  });
});
describe("sorties : ce qu'un collectionneur cherche", () => {
  const out = (t: string, d: string, kind: Out["kind"] = "album"): Out => ({al: al(t, "x"), d, kind, w: 0});
  it("neuf, réédition, remaster, live : la bonne étiquette", () => { expect([out("A", "2026-12-01"), out("A (Remastered 2026)", "2026-12-01", "again"), out("A (Deluxe Edition)", "2026-12-01", "again"), out("A (Live)", "2026-12-01", "live"), out("A", "2026-12-01", "ep")].map(tagOf)).toEqual(["new", "remaster", "again", "live", "new"]); });
  it("la date telle qu'on la dit", () => {
    expect([said("2026-12-30", NOW), said("2026-12-29", NOW), said("2026-12-31", NOW), said("2026-12-25", NOW), said("2027-01-09", NOW)]).toEqual(["Aujourd’hui", "Hier", "Demain", "Vendredi", "Dans 10 jours"]);
    expect(said("2026-10-16", NOW)).toMatch(/16 oct/); expect(said("2027-03-05", NOW)).toMatch(/5 mars/);
  });
});
