import {describe, it, expect, beforeEach, afterEach, vi} from "vitest";
import type {Album} from "../src/core/types";
import type {GlobeCallbacks, FocusOpts} from "../src/features/atlas/globe";
import type {Scene} from "../src/features/discovery/types";

/* --- globe simulé (pas de carte graphique dans les tests) : on garde ses rappels pour les déclencher --- */
const mockGlobe = vi.hoisted(() => ({cb: null as unknown, calls: [] as [string, unknown[]][]}));
vi.mock("../src/features/atlas/globe", () => ({
  createGlobe: (_host: HTMLElement, _scenes: unknown, cb: unknown) => {
    mockGlobe.cb = cb; mockGlobe.calls = [];
    const rec = (name: string) => (...a: unknown[]) => { mockGlobe.calls.push([name, a]); };
    return {start: rec("start"), stop: rec("stop"), flyTo: rec("flyTo"), focusCountry: rec("focusCountry"), reset: rec("reset"), zoomBy: rec("zoomBy"), redraw: rec("redraw"),
      setDim: rec("setDim"), setActive: rec("setActive"), setWorldFilter: rec("setWorldFilter"), hasGL: () => true, project: () => null, state: {lon: 0, lat: 0, k: 1, focus: null, active: null},
      focusScene: (id: string, o: FocusOpts = {}) => { mockGlobe.calls.push(["focusScene", [id, o]]); o.done?.(); },
      focusWorld: (id: string, o: FocusOpts = {}) => { mockGlobe.calls.push(["focusWorld", [id, o]]); o.done?.(); }};
  }
}));
vi.mock("../src/services/data", () => ({
  unpack: () => null, readyDisco: async () => null,appleUrl: () => "https://music.apple.com/fr/album/1", artistSongs: async () => [], STALE: "remplacée", appleCover: async () => null, appleArtistCover: async () => null, 
  resolveItem: async (it: {a: string; t: string; y: number}) => ({id: "x" + it.t, t: it.t, a: it.a, year: it.y, src: "apple", cover: null}),
  resolvedSync: () => false, loadArtist: async () => [], itunesDown: () => false, srcOf: () => "apple",
  albumTracks: async () => [{i: 0, n: 1, disc: 1, t: "Piste 1", ms: 200000, src: "https://audio.test/p.m4a", id: "t0"}],
  refreshTrack: async () => null, forgetTracks: () => {}, jsonp: async () => ({}), searchAlbumsAny: async () => [], probe: async () => [],
  /* recherche « partout » (Apple Music) simulée : Sting n'est pas dans le catalogue, il vient d'ici */
  findAny: async (q: string) => /sting/i.test(q) ? {
    artists: [{n: "Sting", am: 1520, pic: null, hits: 9}],
    albums: [{id: "11", t: "The Soul Cages", a: "Sting", cover: null, year: null, src: "apple"}],
    tracks: [{t: "Englishman in New York", a: "Sting", al: {id: "12", t: "...Nothing Like the Sun", a: "Sting", cover: null, year: null, src: "apple"}}]
  } : /^orhan$/i.test(q) ? {artists: [{n: "Orhan", am: 77, pic: null, hits: 8}, {n: "Orhan Gencebay", am: 101, pic: null, hits: 3}], albums: [], tracks: []} : {artists: [], albums: [], tracks: []}
}));
vi.mock("../src/services/liner", () => ({historyText: async () => null, credits: async () => null, mbAlbum: async () => null,
  trimText: (t: string) => t,
  genreHistory: async (_id: string, fr: string | null) => fr ? {text: "L'arabesk est un genre musical turc.", url: "https://fr.wikipedia.org/wiki/Arabesk", lang: "fr", title: fr} : null}));
/* données de test : un genre avec des artistes vérifiés (arabesk), un sans (kizomba) */
vi.mock("../src/data/mondial-artistes", () => ({WORLD_ARTISTS: new Map([["arabesk", [
  {n: "Orhan Gencebay", dz: 101, am: 101, dec: [1970, 1980]}, {n: "Müslüm Gürses", dz: 102, am: 102, dec: [1970, 1980]}]]])}));
vi.mock("../src/data/mondial-liens", () => ({WORLD_LINKS: new Map([["arabesk", {qid: "Q1", fr: "Arabesk", en: "Arabesque (Turkish music)", exact: true}]])}));

const SHELL = `<div id="app"><main id="views"><section class="view" id="v-atlas"></section></main>
<div id="scrim"></div><div id="sheet" aria-hidden="true"><div id="sheetin"></div></div><div id="toast"></div></div>`;
async function freshAtlas() {
  vi.resetModules();
  document.body.innerHTML = SHELL;
  const atlas = await import("../src/features/atlas/ui-atlas");
  const st = await import("../src/core/store");
  const {NAV} = await import("../src/app/nav");
  const calls: {play: {al: Album; o: unknown}[]; bac: unknown[][]} = {play: [], bac: []};
  NAV.play = (al: Album, o?: unknown) => { calls.play.push({al, o}); };
  NAV.bac = (...a: unknown[]) => { calls.bac.push(a); };
  NAV.view = () => "atlas";
  const V = document.getElementById("v-atlas")!;
  atlas.mountAtlas(V);
  return {atlas, st, V, calls, cb: mockGlobe.cb as GlobeCallbacks};
}
const sheet = () => document.getElementById("sheet")!;
const text = (root: ParentNode, sel: string) => root.querySelector(sel)?.textContent || "";

beforeEach(() => { localStorage.clear(); vi.useFakeTimers(); });
afterEach(() => vi.useRealTimers());

/** faux toucher à plusieurs doigts */
function touch(type: string, on: Element, pts: [Element, number, number][]) {
  const e = new Event(type, {bubbles: true, cancelable: true});
  Object.defineProperty(e, "touches", {value: pts.map(([target, clientX, clientY]) => ({target, clientX, clientY}))});
  on.dispatchEvent(e); return e;
}

describe("écran Atlas", () => {
  it("pincer avec un doigt sur un bouton : le globe zoome, la page non ; fiche ouverte : on n'y touche pas", async () => {
    const {atlas, V} = await freshAtlas();
    const gh = V.querySelector(".gholder")!, b = V.querySelector(".dbtn")!, k = () => atlas.atlasGlobe()!.state.k;
    expect(touch("touchstart", b, [[gh, 100, 100], [b, 100, 200]]).defaultPrevented).toBe(true);
    expect(touch("touchmove", b, [[gh, 100, 50], [b, 100, 250]]).defaultPrevented).toBe(true);
    expect(k()).toBeCloseTo(2, 3);
    touch("touchend", b, []); touch("touchmove", b, [[gh, 0, 0], [b, 0, 900]]);
    expect(k()).toBeCloseTo(2, 3);                                                      // doigts levés : plus rien
    const g = new Event("gesturestart", {bubbles: true, cancelable: true}); gh.dispatchEvent(g); expect(g.defaultPrevented).toBe(true);
    sheet().classList.add("on");
    const g2 = new Event("gesturestart", {bubbles: true, cancelable: true}); gh.dispatchEvent(g2); expect(g2.defaultPrevented).toBe(false);
  });

  it("avion : on peut retirer une escale avant d'embarquer, il en reste toujours une", async () => {
    const {V, calls} = await freshAtlas();
    [...V.querySelectorAll<HTMLButtonElement>(".dbtn")].find(b => b.textContent === "Avion")!.click();
    await vi.advanceTimersByTimeAsync(200);
    const names = () => [...sheet().querySelectorAll(".stop .kick + b")].map(b => b.textContent);
    const all = names(); expect(all.length).toBe(3);
    sheet().querySelectorAll<HTMLButtonElement>(".stop-x")[0].click();
    expect(names()).toEqual(all.slice(1)); expect(sheet().querySelector("h2")!.textContent).toBe("Deux escales, deux époques"); expect(sheet().querySelectorAll(".rm-pin").length).toBe(2);
    [...sheet().querySelectorAll<HTMLButtonElement>(".big")].find(b => b.textContent === "Embarquer")!.click();
    expect(calls.play[0].al.t).toBe(all[1]);
    expect((calls.play[0].o as {queue: Album[]}).queue.map(a => a.t)).toEqual([all[2]]);
  });

  it("s'ouvre sur le globe, la marque, les puces de décennie et le dock", async () => {
    const {V} = await freshAtlas();
    expect(V.querySelector(".gholder")).not.toBeNull();
    expect(text(V, ".brand .kick")).toMatch(/^Atlas · \d{3,4} genres$/);   // 394 + genres ajoutés le 06/12
    const chips = [...V.querySelectorAll<HTMLButtonElement>(".a-decs .dchip")].map(b => b.textContent);
    expect(chips[0]).toBe("Toutes"); expect(chips).toContain("70s"); expect(chips).toContain("80s");
    expect([...V.querySelectorAll(".dbtn span")].map(s => s.textContent)).toEqual(["Ailleurs", "Avion", "Remonter le temps", "Défi"]);
    expect(V.textContent).not.toMatch(/taxi/i);                                  // le mot « taxi » est banni
  });

  it("une puce de décennie est mémorisée et grise les scènes qui n'en ont pas", async () => {
    const {V} = await freshAtlas();
    [...V.querySelectorAll<HTMLButtonElement>(".a-decs .dchip")].find(b => b.textContent === "70s")!.click();
    expect(JSON.parse(localStorage.getItem("ph17:set")!).dec).toBe(1970);
    expect(V.querySelector(".a-decs .dchip.on")!.textContent).toBe("70s");
    const setDim = mockGlobe.calls.find(c => c[0] === "setDim")![1][0] as (sc: {id: string}) => boolean;
    expect(setDim({id: "kpop"})).toBe(true);                                      // la K-Pop n'existait pas dans les 70s : grisée
    expect(setDim({id: "reggae"})).toBe(false);
  });

  it("plus de curseur familier ↔ aventure : le dock n'a que « Ailleurs » et « Avion »", async () => {
    const {V} = await freshAtlas();
    expect(V.querySelector(".a-dock input[type=range]")).toBeNull();
    expect(V.textContent).not.toMatch(/Familier|Aventure/);
  });

  it("viseur : une scène dans l'anneau → encart, puis un extrait discret après un court instant", async () => {
    const {V, cb, atlas} = await freshAtlas();
    const CUR = await import("../src/features/discovery/curation");
    const tokyo = (CUR.SC as Map<string, never>).get("citypop")!;
    cb.onAim!(tokyo);
    expect(V.querySelector(".aimp")!.classList.contains("on")).toBe(true);
    expect(V.querySelector(".reticle")!.classList.contains("lock")).toBe(true);
    expect(text(V, ".aimp b")).toBe("City Pop");
    await vi.advanceTimersByTimeAsync(atlas.AIM_PREVIEW_MS + 50);
    expect(text(V, ".aimp .astat")).toMatch(/^♪ /);
    cb.onAim!(null);
    expect(V.querySelector(".aimp")!.classList.contains("on")).toBe(false);
  });

  it("toucher une scène ouvre sa fiche : histoire, Sélection Tuneaway par décennie, « Fermer »", async () => {
    const {cb, calls} = await freshAtlas();
    const CUR = await import("../src/features/discovery/curation");
    cb.onPick((CUR.SC as Map<string, never>).get("afrobeat")!, 0, 0);
    const s = sheet();
    expect(s.classList.contains("on")).toBe(true);
    expect(s.querySelector(".sheet-x")).not.toBeNull();
    expect(text(s, ".sc-ht h2")).toBe("Afrobeat & highlife");
    expect(s.querySelectorAll(".sc-hist p").length).toBeGreaterThan(0);
    expect(text(s, ".curator")).toMatch(/^Sélection Tuneaway/);
    expect(s.textContent).not.toMatch(/100 % humain/);
    const all = s.querySelectorAll(".grid3 .acard").length;
    expect(text(s, ".sc-decs .dchip")).toBe("Toutes · " + all);
    [...s.querySelectorAll<HTMLButtonElement>(".sc-decs .dchip")].find(b => b.textContent!.startsWith("70s"))!.click();
    expect(s.querySelectorAll(".grid3 .acard").length).toBeLessThan(all);
    [...s.querySelectorAll<HTMLButtonElement>(".sc-acts .big")].find(b => b.textContent === "Remplir le bac")!.click();
    expect(calls.bac[0]).toEqual(["afrobeat", 1970]);
    expect(mockGlobe.calls.some(c => c[0] === "focusWorld" && c[1][0] === "afrobeat")).toBe(true);
  });

  it("« Sortir un disque » depuis une scène envoie un disque de la Sélection sur la platine", async () => {
    const {cb, calls} = await freshAtlas();
    const CUR = await import("../src/features/discovery/curation");
    cb.onPick((CUR.SC as Map<string, never>).get("reggae")!, 0, 0);
    [...sheet().querySelectorAll<HTMLButtonElement>(".sc-acts .big")].find(b => b.textContent === "Sortir un disque")!.click();
    for (let i = 0; i < 400 && !calls.play.length; i++) await vi.advanceTimersByTimeAsync(20);   // machine lente (CI) : on attend sans délai fixe
    expect(calls.play.length).toBe(1);
    expect(calls.play[0].al.why).toBe("Sélection Reggae & dub");
  });

  it("« Sortir un disque » trouve toujours, même si le hasard tombe sur une source vide", async () => {
    const {cb, calls} = await freshAtlas();
    const CUR = await import("../src/features/discovery/curation");
    vi.spyOn(Math, "random").mockReturnValue(.99);      // toujours « autres disques des artistes », vides ici
    cb.onPick((CUR.SC as Map<string, never>).get("reggae")!, 0, 0);
    [...sheet().querySelectorAll<HTMLButtonElement>(".sc-acts .big")].find(b => b.textContent === "Sortir un disque")!.click();
    for (let i = 0; i < 400 && !calls.play.length; i++) await vi.advanceTimersByTimeAsync(20);
    expect(calls.play.length).toBe(1);
  });

  it("« Ailleurs » saute vers une scène lointaine et propose un disque", async () => {
    const {V} = await freshAtlas();
    [...V.querySelectorAll<HTMLButtonElement>(".dbtn")].find(b => b.textContent === "Ailleurs")!.click();
    for (let i = 0; i < 400 && !sheet()?.querySelector(".farban"); i++) await vi.advanceTimersByTimeAsync(20);
    expect(mockGlobe.calls.some(c => /^focus(Scene|World)$/.test(c[0]))).toBe(true);
    expect(sheet().querySelector(".farban")).not.toBeNull();
    expect(text(sheet(), ".farban .kick")).toMatch(/^Ailleurs · /);
  });

  it("« Ailleurs » : le globe s'arrête pile sur la ville, PUIS le genre s'affiche ; la fiche fermée, la ville revient dans le cercle", async () => {
    const {V} = await freshAtlas();
    [...V.querySelectorAll<HTMLButtonElement>(".dbtn")].find(b => b.textContent === "Ailleurs")!.click();
    const [id, o] = mockGlobe.calls.find(c => /^focus(Scene|World)$/.test(c[0]))![1] as [string, FocusOpts];
    expect(o.dy).toBeUndefined();                                               // pas de visée décalée : jamais dans l'océan
    expect(sheet().classList.contains("on")).toBe(false);
    await vi.advanceTimersByTimeAsync(3000);
    expect(sheet().classList.contains("on")).toBe(true);
    /* une autre fiche remplace la première, puis on ferme : le lieu est quand même recentré */
    const dom = await import("../src/core/dom");
    dom.openSheet(document.createElement("div")); mockGlobe.calls.length = 0; dom.closeSheet();
    const back = mockGlobe.calls.find(c => /^focus(Scene|World)$/.test(c[0]))![1] as [string, FocusOpts];
    expect(back[0]).toBe(id); expect(back[1].dy).toBeUndefined();
    expect(document.body.classList.contains("sheeted")).toBe(false);
  });

  it("pendant le trajet du globe, aucun genre ne s'affiche ; il apparaît à l'arrivée", async () => {
    const {V, cb, atlas} = await freshAtlas(), {SCENES10} = await import("../src/features/discovery/curation") as unknown as {SCENES10: Scene[]};
    const g = atlas.atlasGlobe()! as unknown as {focusScene: (id: string, o: FocusOpts) => void; focusWorld: unknown}; let arrive = () => {};
    g.focusScene = (_id, o) => { arrive = () => o.done?.(); }; g.focusWorld = g.focusScene;
    [...V.querySelectorAll<HTMLButtonElement>(".dbtn")].find(b => b.textContent === "Ailleurs")!.click();
    cb.onAim!(SCENES10[0]);
    expect(V.querySelector(".aimp")!.classList.contains("on")).toBe(false);
    arrive();
    expect(V.querySelector(".aimp")!.classList.contains("on")).toBe(true);
    expect(text(V, ".aimp b")).toBe(SCENES10[0].nom);
    cb.onTouch!(); await vi.advanceTimersByTimeAsync(3000);
    expect(sheet().classList.contains("on")).toBe(false);                       // globe repris en main : la fiche ne s'impose pas
  });

  it("« Avion » : trois escales (ville + année), puis embarquement en file d'attente", async () => {
    const {V, calls} = await freshAtlas();
    [...V.querySelectorAll<HTMLButtonElement>(".dbtn")].find(b => b.textContent === "Avion")!.click();
    for (let i = 0; i < 400 && sheet().querySelectorAll(".ticket .stop").length < 3; i++) await vi.advanceTimersByTimeAsync(20);
    const s = sheet();
    expect(s.querySelector(".sheet-x")).not.toBeNull();
    expect(s.querySelectorAll(".ticket .stop").length).toBe(3);
    expect([...s.querySelectorAll(".stop .kick")].every(k => /^.+ · \d{4}$/.test(k.textContent!))).toBe(true);
    expect(s.querySelectorAll(".rm-pin").length).toBe(3); expect(s.querySelector(".rm-way")!.getAttribute("d")).toMatch(/^M[^Q]+Q[^Q]+Q[^Q]+$/);   // la carte : trois pochettes, deux trajets
    expect(s.querySelectorAll(".stop .sq-hear").length).toBe(3);
    [...s.querySelectorAll<HTMLButtonElement>(".big")].find(b => b.textContent === "Embarquer")!.click();
    expect(calls.play.length).toBe(1);
    expect((calls.play[0].o as {queue: Album[]}).queue.length).toBe(2);
    expect((calls.play[0].o as {ctx: {label: string}}).ctx.label).toMatch(/^Vol · /);
  });
});

describe("Atlas mondial : 394 genres à leur ville d'origine + genres ajoutés (06/12)", () => {
  it("données propres : pas de doublon avec les scènes signées, coordonnées et familles valides", async () => {
    const {WORLD, FAMILIES} = await import("../src/data/mondial");
    expect(WORLD.length).toBeGreaterThan(394);
    expect(WORLD.filter(g => g.origine).length).toBe(394);                     // les 394 d'origine gardent leur histoire écrite
    WORLD.forEach(g => expect(g.pays, g.id).toMatch(/^[A-Z]{2}$/));             // jamais de genre sans pays sur le globe
    const ids = WORLD.map(g => g.id); expect(new Set(ids).size).toBe(ids.length);
    ["citypop", "afrobeat", "reggae", "usjazz"].forEach(id => expect(ids).not.toContain(id));
    expect(WORLD.some(g => g.nom === "Scène locale")).toBe(false);              // plus d'entrées vides générées
    const fams = new Set(FAMILIES.map(f => f[0]));
    WORLD.forEach(g => { expect(fams.has(g.fam)).toBe(true); expect(Math.abs(g.ll[0])).toBeLessThanOrEqual(180); expect(Math.abs(g.ll[1])).toBeLessThanOrEqual(90); });
  });

  it("recherche : par nom, ville, pays ou artiste fondateur, sans accents ni majuscules", async () => {
    const {atlas} = await freshAtlas();
    expect(atlas.searchGenres("arabesk")[0].nom).toBe("Arabesk");
    expect(atlas.searchGenres("CITY POP")[0]).toMatchObject({kind: "scene", id: "citypop"});
    expect(atlas.searchGenres("barcelone").some(h => h.nom === "Rumba catalane")).toBe(true);
    expect(atlas.searchGenres("orhan gencebay").some(h => h.nom === "Arabesk")).toBe(true);
    expect(atlas.searchGenres("kizomba", "rock")).toEqual([]);                  // filtre de famille
    const W = (await import("../src/data/mondial")).WORLD;
    expect(atlas.searchGenres("").length).toBe(W.length + 10);                  // « Toutes familles » : TOUS les genres (+ les 10 scènes), sans plafond
  });

  it("recherche multi-entités (catalogue) : artistes, albums de la Sélection, pays, genres — sans accents, majuscules ni espaces en trop", async () => {
    const {atlas} = await freshAtlas();
    const h = atlas.searchCatalog("  ORHAN   gencebay ");
    expect(h.artists[0]).toMatchObject({n: "Orhan Gencebay", at: [{kind: "world", id: "arabesk"}]});
    expect(h.genres.some(g => g.nom === "Arabesk")).toBe(true);                    // le genre dont il est fondateur
    const y = atlas.searchCatalog("tatsuro");
    expect(y.artists.find(a => a.n === "Tatsuro Yamashita")!.at[0]).toMatchObject({kind: "scene", id: "citypop"});
    const fy = atlas.searchCatalog("for you");
    expect(fy.albums.some(x => x.it.t === "For You" && x.scene === "citypop")).toBe(true);
    const tr = atlas.searchCatalog("turquie");
    expect(tr.countries[0]).toMatchObject({c: "TR", name: "Turquie"});
    expect(atlas.genresIn("TR").some(g => g.nom === "Arabesk")).toBe(true);
    expect(atlas.searchCatalog("s")).toMatchObject({artists: [], albums: [], countries: []});   // une lettre : genres seulement
  });

  it("« Sting » : la recherche ne s'arrête pas aux genres — rubrique Artistes (Apple Music), puis sa fiche avec ses albums", async () => {
    const {V} = await freshAtlas();
    (V.querySelector(".a-find") as HTMLButtonElement).click();
    const s = sheet(), inp = s.querySelector<HTMLInputElement>(".gs-in")!;
    expect(inp.placeholder).toBe("Artiste, titre, genre, pays…");
    inp.value = "Sting"; inp.dispatchEvent(new Event("input"));
    await vi.advanceTimersByTimeAsync(650);
    const web = s.querySelector(".gs-web")!;
    expect([...web.querySelectorAll(".gs-sec")].map(x => x.textContent)).toEqual(["Partout · en écoute sur Apple Music", "Titres", "Albums"]);
    expect(web.querySelector(".gs-row.trk")!.textContent).toContain("Englishman in New York");
    expect(text(s, ".sq-best .sq-top b")).toBe("Sting");                       // le meilleur résultat, en grand, tout en haut
    s.querySelector<HTMLElement>(".sq-best .sq-top")!.click();
    expect(text(sheet(), ".art-page h2")).toBe("Sting");
  });

  it("un artiste du catalogue ouvre SA page (plus le lieu de son genre) ; un pays ouvre la sienne, avec tous ses genres", async () => {
    const {V} = await freshAtlas();
    (V.querySelector(".a-find") as HTMLButtonElement).click();
    let inp = sheet().querySelector<HTMLInputElement>(".gs-in")!;
    inp.value = "turquie"; inp.dispatchEvent(new Event("input"));
    sheet().querySelector<HTMLElement>(".sq-best .sq-top.cty")!.click();
    expect(text(sheet(), ".cy h2")).toBe("Turquie");
    sheet().querySelector<HTMLButtonElement>(".cy .shelf-all")!.click(); const names = [...sheet().querySelectorAll(".cy .acard .am b")].map(b => b.textContent);
    expect(names).toContain("Arabesk"); expect(new Set(names).size).toBe(names.length);
    expect(text(sheet(), ".cy .kick span")).toBe(names.length + " genres");
    expect(sheet().querySelector(".cy-p.not")).not.toBeNull();                                                // jamais visité : pas de tampon
    (V.querySelector(".a-find") as HTMLButtonElement).click();
    inp = sheet().querySelector<HTMLInputElement>(".gs-in")!;
    inp.value = "müslüm"; inp.dispatchEvent(new Event("input"));
    sheet().querySelector<HTMLElement>(".sq-top.art")!.click();
    await vi.advanceTimersByTimeAsync(750);
    expect(text(sheet(), ".art-page h2")).toBe("Müslüm Gürses");
    expect([...sheet().querySelectorAll(".art-g .dchip")].some(b => b.textContent === "Arabesk")).toBe(true);   // son genre reste à un geste
    expect(mockGlobe.calls.some(c => /^focus(Scene|World)$/.test(c[0]))).toBe(false);                          // le globe ne bouge pas
  });

  it("« jazz » : la famille entière en grand, puis ses genres avant les artistes ; la toucher ouvre toute la famille", async () => {
    const {V} = await freshAtlas(); (V.querySelector(".a-find") as HTMLButtonElement).click(); const inp = sheet().querySelector<HTMLInputElement>(".gs-in")!;
    inp.value = "jazz"; inp.dispatchEvent(new Event("input")); const card = sheet().querySelector<HTMLElement>(".sq-best .sq-fam")!; expect(text(card, "b")).toBe("Jazz & improvisation");
    expect(sheet().querySelector(".gs-res .gs-sec")!.textContent).toBe("Genres"); card.click();
    expect(sheet().querySelector(".sq-band .sq-x")).not.toBeNull(); expect(inp.value).toBe(""); expect(sheet().querySelectorAll(".sq-list .gs-row.gen").length).toBeGreaterThan(20);
  });

  it("« Partout » connaît le nom exact : il prend la première place, l'autre redescend dans la liste", async () => {
    const {V} = await freshAtlas(); (V.querySelector(".a-find") as HTMLButtonElement).click(); const inp = sheet().querySelector<HTMLInputElement>(".gs-in")!, big = () => text(sheet(), ".sq-best .sq-top b");
    inp.value = "orhan"; inp.dispatchEvent(new Event("input")); expect(big()).toBe("Orhan Gencebay"); expect(sheet().querySelectorAll(".sq-top").length).toBe(1);
    await vi.advanceTimersByTimeAsync(650); expect(big()).toBe("Orhan"); expect(sheet().querySelectorAll(".sq-top").length).toBe(1);
    expect([...sheet().querySelectorAll(".gs-res .gs-row.art b")].map(b => b.textContent)).toEqual(["Orhan Gencebay"]);
  });

  it("la loupe ouvre la recherche ; choisir un genre fait voler le globe puis ouvre sa fiche", async () => {
    const {V} = await freshAtlas();
    (V.querySelector(".a-find") as HTMLButtonElement).click();
    const s = sheet();
    expect(s.querySelector(".gs-in")).not.toBeNull();
    const inp = s.querySelector<HTMLInputElement>(".gs-in")!;
    inp.value = "kizomba"; inp.dispatchEvent(new Event("input"));
    const row = s.querySelector<HTMLElement>(".sq-top.gen")!; expect(text(row, "b")).toBe("Kizomba");
    row.click();
    expect(mockGlobe.calls.some(c => c[0] === "focusWorld" && c[1][0] === "kizomba")).toBe(true);
    expect(sheet().classList.contains("on")).toBe(false);                       // on voit d'abord le lieu dans le cercle
    await vi.advanceTimersByTimeAsync(750);
    expect(text(sheet(), ".sc-ht h2")).toBe("Kizomba");
    expect(text(sheet(), ".sc-ht .kick")).toMatch(/^Luanda · /);
    expect(sheet().querySelector(".sheet-x")).not.toBeNull();
  });

  it("genre SANS artiste vérifié : juste la fiche (origine, ADN, voisins), aucun artiste ni bac", async () => {
    const {cb} = await freshAtlas();
    const {worldById} = await import("../src/data/mondial");
    cb.onPickWorld!(worldById.get("kizomba")!, 0, 0);
    const s = sheet();
    expect(text(s, ".sc-ht h2")).toBe("Kizomba");
    expect(s.querySelector(".sc-hist p")).not.toBeNull();
    expect(s.querySelectorAll(".wg-art").length).toBe(0);
    expect(s.querySelector(".sc-acts")).toBeNull();                             // ni « Sortir un disque », ni « Remplir le bac »
    expect(s.querySelector(".wg-wiki")).toBeNull();                             // pas de page Wikipédia sûre ici
    expect(s.querySelectorAll(".wg-near .wg-nb").length).toBe(6);              // genres voisins
  });

  it("genre AVEC artistes vérifiés : Wikipédia cité, artistes, bac strict ; les voisins ouvrent leur fiche", async () => {
    const {cb, calls} = await freshAtlas();
    const {worldById} = await import("../src/data/mondial");
    cb.onPickWorld!(worldById.get("arabesk")!, 0, 0);
    const s = sheet();
    expect(text(s, ".sc-ht h2")).toBe("Arabesk");
    await vi.advanceTimersByTimeAsync(20);
    expect(text(s, ".wg-wiki p")).toMatch(/genre musical turc/);
    expect(text(s, ".wg-src")).toMatch(/Wikipédia · Arabesk/); expect(text(s, ".wg-src")).toMatch(/CC BY-SA/);
    expect([...s.querySelectorAll(".wg-art")].map(b => b.textContent)).toEqual(["Tous", "Orhan Gencebay", "Müslüm Gürses"]);
    expect(text(s, ".curator")).toMatch(/2 artistes vérifiés/);
    expect(s.textContent).not.toMatch(/Sélection Tuneaway/);                       // réservé aux 10 scènes signées
    [...s.querySelectorAll<HTMLButtonElement>(".sc-acts .big")].find(b => b.textContent === "Remplir le bac")!.click();
    expect(calls.bac[0]).toEqual(["arabesk", null]);
  });

  it("voisins : les plus proches sur la carte, même famille d'abord, jamais lui-même", async () => {
    const {atlas} = await freshAtlas();
    const {worldById} = await import("../src/data/mondial");
    const g = worldById.get("enka")!, nb = atlas.worldNeighbours(g);
    expect(nb.length).toBe(6); expect(nb.some(x => x.id === "enka")).toBe(false);
    expect(nb[0].fam).toBe(g.fam);
  });

  it("filtre de famille mémorisé (ph17:set) ; la décennie estompe les genres pas encore nés", async () => {
    const {V} = await freshAtlas();
    (V.querySelector(".a-find") as HTMLButtonElement).click();
    [...sheet().querySelectorAll<HTMLButtonElement>(".gs-fams .sq-div")].find(b => b.textContent!.startsWith("Électronique"))!.click();
    expect(JSON.parse(localStorage.getItem("ph17:set")!).fam).toBe("electro");
    const last = mockGlobe.calls.filter(c => c[0] === "setWorldFilter").at(-1)![1] as [(g: {fam: string}) => boolean, (g: {debut: number | null}) => boolean];
    expect(last[0]({fam: "rock"})).toBe(true);                                 // autre famille : masquée
    expect(last[0]({fam: "electro"})).toBe(false);
    const {activeIn} = await import("../src/data/mondial");
    expect(activeIn({debut: 1995} as never, 1970)).toBe(false);                // pas encore né dans les 70s
    expect(activeIn({debut: 1965} as never, 1970)).toBe(true);
  });

  it("« Remonter le temps » resté ouvert se referme quand on ouvre un genre, une scène ou un pays", async () => {
    const {atlas, V} = await freshAtlas(), on = () => !!V.querySelector(".rtm");
    for (const go of [() => atlas.openWorld("arabesk"), () => atlas.openScene("citypop"), () => atlas.showCountry("TR")]) { atlas.openYear(1987); await vi.dynamicImportSettled(); await vi.advanceTimersByTimeAsync(50); expect(on()).toBe(true); go(); await vi.advanceTimersByTimeAsync(600); expect(on()).toBe(false); }
  });
  it("viseur sur un genre mondial : encart avec origine et « Ouvrir »", async () => {
    const {V, cb} = await freshAtlas();
    const {worldById} = await import("../src/data/mondial");
    cb.onAimWorld!(worldById.get("rumbacat")!);
    expect(V.querySelector(".aimp")!.classList.contains("on")).toBe(true);
    expect(text(V, ".aimp b")).toBe("Rumba catalane");
    (V.querySelector(".aimp .pill") as HTMLButtonElement).click();
    expect(text(sheet(), ".sc-ht h2")).toBe("Rumba catalane");
  });
});

describe("globe : calculs de caméra et d'étiquettes", () => {
  it("niveaux de détail : genres mondiaux invisibles en vue globale, en fondu au zoom", async () => {
    const m = await import("../src/features/atlas/globe-math");
    expect(m.worldAlpha(1)).toBe(0); expect(m.worldAlpha(m.K_WORLD_FULL)).toBe(1);
    expect(m.worldAlpha(1.6)).toBeGreaterThan(0); expect(m.worldAlpha(1.6)).toBeLessThan(1);
  });
  it("les points de genres restent nettement plus gros que les lumières des villes", async () => {
    const m = await import("../src/features/atlas/globe-math");
    expect(m.worldDotR(m.K_WORLD_FULL)).toBeGreaterThanOrEqual(2.9);
    expect(m.worldDotR(8)).toBeCloseTo(3.6);
    expect(m.worldDotR(3, true)).toBeGreaterThan(m.worldDotR(3) + 1);
  });
  it("prend toujours le plus court chemin en longitude, borne le zoom et la latitude", async () => {
    const m = await import("../src/features/atlas/globe-math");
    expect(m.lonDelta(170, -170)).toBe(20); expect(m.lonDelta(-170, 170)).toBe(-20); expect(m.lonDelta(0, 90)).toBe(90);
    expect(m.clampK(0.1)).toBe(m.K_MIN); expect(m.clampK(99)).toBe(m.K_MAX); expect(m.clampLat(89)).toBe(75);
    expect(m.vectorFade(1)).toBe(0); expect(m.vectorFade(8)).toBe(1);
    expect(m.ease(0)).toBe(0); expect(m.ease(1)).toBe(1);
  });
  it("centre une scène un peu au-dessus du milieu pour laisser la place à la fiche", async () => {
    const m = await import("../src/features/atlas/globe-math");
    expect(m.focusLat(35, undefined, 500)).toBe(35);
    expect(m.focusLat(35, 200, 500)).toBeLessThan(35);
    expect(m.focusLat(-60, 400, 450)).toBe(-70);
  });
  it("les noms qui se montrent ne se touchent pas, et restent hors des zones de l'en-tête et du dock", async () => {
    const m = await import("../src/features/atlas/globe-math"), screen = {w: 390, h: 800}, tag = (x: number, y: number, side = 0) => ({_box: m.labelBox([x, y], side, 80, 26), _on: false}), show = (...L: ReturnType<typeof tag>[]) => { m.showTags(L, screen, []); return L.map(t => t._on); };
    expect(show(tag(200, 400), tag(205, 402))).toEqual([true, false]);        // la même place : le premier de la liste
    expect(show(tag(200, 400, 0), tag(205, 402, 1))).toEqual([true, true]);   // chacun son côté
    expect(show(tag(200, 60))).toEqual([false]);                              // sous l'en-tête
    expect(show(tag(200, 760))).toEqual([false]);                             // derrière le dock
    expect(show(tag(350, 400))).toEqual([false]);                             // coupé par le bord
    const a = tag(200, 400), b = tag(205, 402); b._on = true; m.showTags([a, b], screen, []); expect([a._on, b._on]).toEqual([false, true]);   // celui qu'on lisait déjà reste
    m.showTags([a, b], screen, [], 9, [a]); expect([a._on, b._on]).toEqual([true, false]);   // le genre visé passe devant
    expect(m.sceneSub({lieu: "Tokyo · Shibuya", annees: "1989 – 2001"})).toBe("Tokyo · 1989–2001");
  });
  it("un nom de genre a une place et n'en bouge plus : le même côté du point, où que soit la carte et quel que soit le zoom", async () => {
    const m = await import("../src/features/atlas/globe-math"), {globeLists} = await import("../src/features/atlas/ui-atlas"), {big, small} = globeLists();
    const spot = (g: {nom: string; ll: [number, number]}) => ({ll: g.ll, tw: Math.max(g.nom.length * 8, 90), th: 24}), sides = m.chooseSides(small.map(spot), [8.4, 14.5, 29], big.map(g => ({...spot(g), side: 0})));
    expect(sides).toHaveLength(small.length); expect(sides.every(s => s >= 0 && s < 6)).toBe(true); expect(sides).toEqual(m.chooseSides(small.map(spot), [8.4, 14.5, 29], big.map(g => ({...spot(g), side: 0}))));
    for (const side of new Set(sides)) { const at = (x: number, y: number) => { const b = m.labelBox([x, y], side, 90, 24); return b.map((v, i) => v - (i % 2 ? y : x)); }; expect(at(10, 700)).toEqual(at(-250, 33)); }
    /* deux villes voisines ne s'écrivent pas l'une sur l'autre quand on est tout près */
    const near = m.chooseSides([{ll: [2.35, 48.85], tw: 90, th: 24}, {ll: [2.4, 48.86], tw: 90, th: 24}], [30]); expect(near[0]).not.toBe(near[1]);
  });
});
