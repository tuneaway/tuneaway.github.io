import {describe, it, expect, beforeEach, vi} from "vitest";
/* sans compte configuré (le compte en ligne a ses propres tests : account.test.ts) */
vi.mock("../src/features/account/config", () => ({SUPABASE_URL: "", SUPABASE_KEY: ""}));
import type {Album} from "../src/core/types";

vi.mock("../src/services/data", () => ({unpack: () => null, VARIOUS: /^various/i, NOW: -9, bump: () => {}, ownersOf: async () => [], recentOf: async () => [], artistNum: async () => null, appleUrl: () => "https://music.apple.com/fr/album/1", searchAlbumsAny: async () => [], findAny: async () => ({artists: [], albums: [], tracks: []}), artistSongs: async () => [], STALE: "remplacée", appleCover: async () => null, appleArtistCover: async () => null, resolveItem: async () => null, probe: async () => [], loadArtist: async () => [], resolvedSync: () => false, srcOf: () => "apple", itunesDown: () => false}));
vi.mock("../src/features/platine/player", () => ({on: () => {}, toggle: () => {}, setCrackle: () => {}, P: {al: null}}));
vi.mock("../src/features/country/ui-country", () => ({openCountry: () => {}}));   // la page d'un pays a ses propres tests (atlas.test.ts)
vi.mock("../src/shared/ui-common", () => ({albumSheet: () => {}, typoSleeve: () => document.createElement("div")}));

const SHELL = `<div id="app"><main id="views"><section class="view" id="v-coll"></section><section class="view" id="v-prof"></section></main>
<div id="scrim"></div><div id="sheet" aria-hidden="true"><div id="sheetin"></div></div><div id="toast"></div></div>`;
async function freshColl() {
  vi.resetModules();
  document.body.innerHTML = SHELL;
  const ui = await import("../src/features/collection/ui-coll");
  const st = await import("../src/core/store");
  const pr = await import("../src/features/collection/progress");
  const {NAV} = await import("../src/app/nav");
  const calls: {go: string[]; shop: Album[]} = {go: [], shop: []};
  const prof = await import("../src/features/profile/ui-profile"); let at = "coll";
  NAV.view = () => at; NAV.refresh = () => { if (at === "prof") prof.showProf(); else ui.showColl(); }; NAV.go = (v: string) => { calls.go.push(v); }; NAV.shop = (al?: Album | null) => { calls.shop.push(al!); };
  const V = document.getElementById("v-coll")!;
  ui.mountColl(V); const VP = document.getElementById("v-prof")!; prof.mountProf(VP);
  return {ui, st, pr, V, VP, calls, prof: (t?: string) => { at = "prof"; prof.showProf(t); }};
}
const sheet = () => document.getElementById("sheet")!;
const AL = (t: string, a = "Artiste"): Album => ({id: t, t, a, year: 1980});

beforeEach(() => localStorage.clear());

describe("progression : XP, grades, variété, tampons", () => {
  it("l'XP vient de l'activité réelle, chaque chose ne compte qu'une fois", async () => {
    const {pr} = await freshColl();
    const log = [
      {k: "a|x", t: 1, a: "A", al: "X", cover: null, y: 1983, c: "JP", sc: "citypop", g: null},
      {k: "a|x", t: 2, a: "A", al: "X", cover: null, y: 1983, c: "JP", sc: "citypop", g: null},       // même disque réécouté
      {k: "b|y", t: 3, a: "B", al: "Y", cover: null, y: 1975, c: "NG", sc: "afrobeat", g: null}];
    const a = pr.activity({log, explore: {g: {gnawa: 1}, sc: {citypop: 1}, c: {MA: 1, JP: 1}, fl: 2, stops: 6}, vinyls: 1, crates: 1, reviews: 0, kept: 2, hearts: 1});
    expect(a).toMatchObject({albums: 2, countries: 3, decades: 2, genres: 3, flights: 2, vinyls: 1});
    expect(pr.xpOf(a)).toBe(2 * 10 + 3 * 25 + 2 * 15 + 3 * 20 + 15 + 2 * 20 + 10 + 2 * 3 + 3);
    expect(pr.gradeOf(0).name).toBe("Débutant");
    expect(pr.gradeOf(100).name).toBe("Curieux");
    expect(pr.gradeOf(100000)).toMatchObject({name: "Immortel", next: null, pct: 1, tier: 6});
    const g = pr.gradeOf(175); expect(g.next).toBe("Auditeur"); expect(g.need).toBe(75); expect(g.pct).toBeCloseTo(.5);
  });

  it("30 grades jusqu'à 100 000 XP : paliers toujours plus grands, noms uniques, couleurs acceptées par la base (0 à 6)", async () => {
    const {pr} = await freshColl(), xp = pr.GRADES.map(x => x[1]), steps = xp.slice(1).map((x, i) => x - xp[i]);
    expect([xp.length, xp[0], xp.at(-1), new Set(pr.GRADES.map(x => x[0])).size]).toEqual([30, 0, 100000, 30]);
    steps.forEach((s, i) => { if (i) expect(s).toBeGreaterThan(steps[i - 1]); });
    expect(pr.GRADES.every(x => x[0].length <= 30)).toBe(true);                                       // colonne « grade » de la base
    const tiers = pr.GRADES.map((_x, i) => pr.tierOf(i)); expect([tiers[0], tiers.at(-1), new Set(tiers).size]).toEqual([0, 6, 7]);
  });

  it("au-delà de 1 500 écoutes, les anciennes comptent toujours : l'XP ne baisse jamais en écoutant", async () => {
    const log = Array.from({length: 1500}, (_, i) => ({k: "a|" + i, t: 1.7e12 - i, a: "A", al: "" + i, cover: null, y: 1990, c: "FR", sc: null, g: null}));
    Object.assign(log[1499], {y: 1964, c: "BR", sc: "bossa"});                                        // la plus ancienne, seule de son pays
    localStorage.setItem("ph17:log", JSON.stringify(log));
    const {pr, st} = await freshColl(), before = pr.myProgress();
    st.logPlay({t: "Neuf", a: "Z"} as never, {y: 1990, c: "FR"});
    const now = pr.myProgress();
    expect(st.log().length).toBe(1500); expect(now.a).toMatchObject({albums: 1501, countries: before.a.countries, decades: before.a.decades, genres: before.a.genres});
    st.logPlay({t: "1499", a: "a"} as never, {y: 1964, c: "BR"});                                     // réécouté : ne compte pas deux fois
    expect(pr.myProgress().a.albums).toBe(1501);
  });

  it("variété (0 à 100) et tampons gagnés par des actions réelles", async () => {
    const {pr} = await freshColl();
    const empty = pr.activity({log: [], explore: {g: {}, sc: {}, c: {}, fl: 0, stops: 0}, vinyls: 0, crates: 0, reviews: 0, kept: 0, hearts: 0});
    expect(pr.variety(empty)).toBe(0);
    expect(pr.stamps(empty).every(s => !s.got)).toBe(true);
    const many = pr.activity({log: [], explore: {g: {}, sc: {}, c: Object.fromEntries(Array.from({length: 12}, (_, i) => ["C" + i, 1])), fl: 1, stops: 3}, vinyls: 0, crates: 3, reviews: 0, kept: 0, hearts: 0});
    const got = pr.stamps(many).filter(s => s.got).map(s => s.id);
    expect(got).toEqual(expect.arrayContaining(["pilot", "globe", "curator"]));
    expect(got).not.toContain("world");
    expect(pr.variety(many)).toBeGreaterThan(0);
  });
});

/** ouvre une page des Réglages depuis le Profil */
const page = (prof: (t?: string) => void, p: string) => { prof("set"); const S = document.querySelector<HTMLElement>(".layer.stg")!; S.querySelector<HTMLButtonElement>(`[data-p="${p}"]`)!.click(); return S; };

describe("écran Collection", () => {
  it("profil : pseudo, statut, bio enregistrés (le pseudo signe aussi les bacs) ; grade et XP affichés", async () => {
    const {prof, st, VP} = await freshColl();
    prof();
    expect(VP.querySelector(".pcard .gbadge")!.textContent).toBe("Débutant"); expect(VP.querySelector("h1")!.textContent).toBe("Profil");
    (VP.querySelector(".prank") as HTMLButtonElement).click();                                         // « Infos » : tous les grades, en haut de la fiche
    expect([...sheet().querySelectorAll(".glist .gbadge")].map(b => b.textContent)).toEqual(["Débutant", "Curieux", "Auditeur", "Amateur", "Habitué", "Passionné", "Explorateur", "Connaisseur", "Chineur", "Mélomane", "Collectionneur", "Spécialiste", "Grand collectionneur", "Expert", "Grand expert", "Virtuose", "Maître", "Grand maître", "Champion", "Disque d'argent", "Disque d'or", "Disque de platine", "Disque de diamant", "Star", "Superstar", "Icône", "Idole", "Légende", "Légende vivante", "Immortel"]);
    expect(sheet().querySelector(".grow.on i")!.textContent).toBe("Ton grade");
    expect(sheet().querySelector(".glist")!.compareDocumentPosition(sheet().querySelector(".xprules")!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    /* « Comment gagner de l'XP » : un appui, à la place de la liste */
    const tabs = [...sheet().querySelectorAll<HTMLButtonElement>(".xpsh .seg button")]; tabs[1].click(); expect(sheet().querySelector(".glist")!.parentElement!.hidden).toBe(true); expect(sheet().querySelector(".xprules")!.parentElement!.hidden).toBe(false);
    (VP.querySelector(".pacts .pill") as HTMLButtonElement).click();
    const [nm, stt] = [...sheet().querySelectorAll<HTMLInputElement>(".pfield input")];
    const bio = sheet().querySelector<HTMLTextAreaElement>(".pfield textarea")!;
    nm.value = "Tao"; stt.value = "En train de digger la City Pop"; bio.value = "Vinyles et voyages";
    [...sheet().querySelectorAll<HTMLButtonElement>(".big")].find(b => b.textContent === "Enregistrer")!.click();
    expect(st.SET.name).toBe("Tao");
    expect(JSON.parse(localStorage.getItem("ph17:profile")!)).toMatchObject({status: "En train de digger la City Pop", bio: "Vinyles et voyages"});
    expect(VP.querySelector("h1")!.textContent).toBe("Tao"); expect(VP.querySelector(".pstatus")!.textContent).toBe("En train de digger la City Pop");
    expect(VP.querySelector(".pbio")!.textContent).toBe("Vinyles et voyages");
  });

  it("photo de profil : l'aperçu du réglage la montre en entier dans sa case (aucune bande vide sur les côtés)", async () => {
    const fs = await import("node:fs"), path = await import("node:path");
    const css = fs.readFileSync(path.resolve("src/features/collection/coll.css"), "utf8");
    const img = css.match(/\.avatar img\{([^}]*)\}/)![1];
    /* l'image est posée sur toute la case, quelle que soit la taille de la case (56 px dans le profil, grande dans le réglage) */
    expect(img).toMatch(/position:absolute/); expect(img).toMatch(/inset:0/); expect(img).toMatch(/object-fit:cover/);
    expect(css.match(/\.avatar\{([^}]*)\}/)![1]).toMatch(/position:relative/);
  });

  it("bibliothèque : coups de cœur, mis de côté, mes vinyles (édition) ; l'onglet est mémorisé", async () => {
    let {ui, st, V, calls} = await freshColl();
    st.toggleHeart(AL("For You", "Tatsuro Yamashita"), {i: 0, t: "Sparkle"});
    st.toggleSide(AL("Timely!!", "Anri"));
    st.setOwnedEdition(AL("Discovery", "Daft Punk"), {id: 5, y: 2014, c: "Europe", label: "Parlophone", catno: "V2940", fmt: "LP"});
    ui.showColl("bib");
    /* les vinyles d'abord, une seule fois ; puis des sections l'une sous l'autre, chacune avec son compteur */
    const secs = [...V.querySelectorAll<HTMLElement>(".bibsec")].map(s => s.querySelector("h2")!.textContent + " " + s.querySelector("span")!.textContent);
    expect(secs).toEqual(["Mes vinyles 1", "Coups de cœur 1", "Mis de côté 1"]);
    expect(V.querySelector(".bibchips")).toBeNull();
    expect(V.querySelector(".hlist .hmain > div > b")!.textContent).toBe("Sparkle");
    expect(V.querySelector(".grid3 .am b")!.textContent).toBe("Timely!!");
    expect([...V.querySelectorAll(".mvy-tx > *")].map(x => x.textContent)).toEqual(["Discovery", "Daft Punk · 1980", "2014 · Europe · Parlophone · V2940"]);   // le disque de devant et son édition
    expect(V.querySelectorAll(".lrow").length).toBe(0);                                  // la liste n'est plus répétée sous le rayon
    (V.querySelector(".mvy-tx") as HTMLButtonElement).click(); expect(calls.shop[0].t).toBe("Discovery");
    [...V.querySelectorAll<HTMLButtonElement>(".seg.coll button")].find(b => b.textContent!.startsWith("Playlists"))!.click();
    ({ui, V} = await freshColl()); ui.showColl();
    expect(V.querySelector(".seg.coll button.on")!.textContent).toMatch(/^Playlists/);   // mémorisé (ph17:set)
  });

  it("bibliothèque : une longue section montre ses premiers disques, « Tout voir » la déplie sur place", async () => {
    const {ui, st, V} = await freshColl();
    for (let k = 0; k < 9; k++) st.toggleSide(AL("Disque " + k, "Artiste " + k));
    ui.showColl("bib");
    expect(V.querySelectorAll(".grid3 .acard").length).toBe(6);
    const more = [...V.querySelectorAll<HTMLButtonElement>(".bibsec .lnk")].find(b => b.textContent === "Tout voir")!;
    more.click();
    expect(V.querySelectorAll(".grid3 .acard").length).toBe(9);
    expect([...V.querySelectorAll<HTMLButtonElement>(".bibsec .lnk")].some(b => b.textContent === "Réduire")).toBe(true);
  });

  it("bibliothèque dépliée : trier par artiste ou par année, filtrer sans tenir compte des accents", async () => {
    const {ui, st, V} = await freshColl();
    for (let k = 0; k < 8; k++) st.toggleSide({...AL("Disque " + k, String.fromCharCode(72 - k) + "élodie"), year: 1970 + k});
    ui.showColl("bib"); [...V.querySelectorAll<HTMLButtonElement>(".bibsec .lnk")].find(b => b.textContent === "Tout voir" || b.textContent === "Réduire")!;
    if (!V.querySelector(".bibtools")) [...V.querySelectorAll<HTMLButtonElement>(".bibsec .lnk")].find(b => b.textContent === "Tout voir")!.click();
    const names = () => [...V.querySelectorAll<HTMLElement>(".grid3 .acard")].filter(x => !x.hidden).map(x => x.querySelector("b")!.textContent);
    const tog = (t: string) => [...V.querySelectorAll<HTMLButtonElement>(".bibtools .tog")].find(b => b.textContent === t)!.click();
    expect(names()[0]).toBe("Disque 7"); tog("Année"); expect(names()[0]).toBe("Disque 0"); tog("Artiste"); expect(names()[0]).toBe("Disque 7");
    const inp = V.querySelector<HTMLInputElement>(".bibtools input")!; inp.value = "helodie"; inp.dispatchEvent(new Event("input")); expect(names()).toEqual(["Disque 0"]);
    tog("Récents"); expect([V.querySelector<HTMLInputElement>(".bibtools input")!.value, ...names()]).toEqual(["helodie", "Disque 0"]);   // un autre tri, un disque retiré : le filtre reste
    st.toggleSide(AL("Disque 3", "Eélodie")); expect(names()).toEqual(["Disque 0"]);
    [...V.querySelectorAll<HTMLButtonElement>(".bibsec .lnk")].find(b => b.textContent === "Réduire")!.click(); [...V.querySelectorAll<HTMLButtonElement>(".bibsec .lnk")].find(b => b.textContent === "Tout voir")!.click(); expect([V.querySelector<HTMLInputElement>(".bibtools input")!.value, names().length]).toEqual(["", 7]);   // repliée puis dépliée : on repart de tout
  });

  it("nouvelle playlist : le disque change pendant qu'on tape son nom, le champ et le texte ne bougent pas", async () => {
    vi.useFakeTimers(); const {ui, st, V} = await freshColl(); ui.showColl("crates"); const inp = V.querySelector<HTMLInputElement>(".inrow input")!; inp.focus(); inp.value = "Dimanche mat"; inp.dispatchEvent(new Event("input"));
    st.logPlay(AL("Zombie", "Fela Kuti"), {}); expect([inp.isConnected, document.activeElement === inp]).toEqual([true, true]);
    inp.blur(); vi.advanceTimersByTime(500); const again = V.querySelector<HTMLInputElement>(".inrow input")!; expect([again === inp, again.value]).toEqual([false, "Dimanche mat"]);   // champ quitté sans créer : l'écran se met à jour, le texte reste
    again.value = "Dimanche matin"; again.closest("form")!.dispatchEvent(new Event("submit", {cancelable: true})); expect([st.crates()[0].name, V.querySelector<HTMLInputElement>(".inrow input")!.value]).toEqual(["Dimanche matin", ""]); vi.useRealTimers();
  });

  it("bibliothèque vide : un seul état vide qui explique comment la remplir", async () => {
    const {ui, V} = await freshColl();
    ui.showColl("bib");
    expect(V.querySelectorAll(".cbody .es").length).toBe(1);
    expect(V.querySelector(".cbody .es b")!.textContent).toBe("Ta bibliothèque est vide");
  });

  it("passeport : pays visités et genres découverts dans l'Atlas, tampons (obtenus / à gagner)", async () => {
    const {prof, st, VP} = await freshColl();
    st.markExplore({sc: "citypop", c: "JP"}); st.markExplore({g: "gnawa", c: "MA"}); st.markFlight(3);
    prof("pass");
    const day = new Date().toLocaleDateString("fr-FR", {day: "numeric", month: "long", year: "numeric"}), names = () => [...VP.querySelectorAll(".pb-s")].map(s => s.getAttribute("aria-label"));
    expect(names()).toEqual([`Japon, ${day}, City Pop`, `Maroc, ${day}, Gnawa`]);                        // le jour, et le genre par lequel on est entré
    expect([...VP.querySelectorAll(".pi-n dd")].slice(0, 2).map(x => x.textContent)).toEqual(["2", "2"]);
    expect([...VP.querySelectorAll(".pg-row b")].map(s => s.textContent).sort()).toEqual(["City Pop", "Gnawa"]);
    const wins = () => [...VP.querySelectorAll(".win")], more = VP.querySelector<HTMLButtonElement>(".wins-all")!; expect(wins().length).toBe(3); more.click();
    expect(wins().filter(w => w.classList.contains("got")).map(w => w.querySelector("b")!.textContent)).toEqual(["Pilote"]);
    expect(wins().filter(w => !w.classList.contains("got")).every(w => /^\d+\/\d+$/.test(w.querySelector("em")!.textContent!))).toBe(true);
    expect(JSON.parse(localStorage.getItem("ph17:explore")!)).toMatchObject({fl: 1, stops: 3});
    const i18n = await import("../src/i18n/i18n"); await i18n.setLang("en", {save: false, quiet: true}); prof("pass");   // le livret aussi change de langue
    expect(names()[0]).toMatch(/^Japan, .*City Pop$/); expect(VP.querySelector(".win.got b")!.textContent).toBe("Pilot"); more.click(); await i18n.setLang("fr", {save: false, quiet: true});
  });

  it("réglages : finition de la platine = matériau + couleur, avec aperçu ; « Noyer » seulement en bois ; appliquée tout de suite", async () => {
    const {prof, st} = await freshColl();
    document.body.insertAdjacentHTML("beforeend", '<div class="rega" id="deckrega"></div>');   // la platine déjà affichée
    const VP = page(prof, "platine");
    const rows = () => [...VP.querySelectorAll(".ttfinish:not(.vyset) .ttthemes")];
    const names = (r: Element) => [...r.querySelectorAll(".ttth span")].map(s => s.textContent);
    expect(VP.querySelector(".ttprev .rega")).not.toBeNull();                                   // aperçu de la platine
    expect([...VP.querySelectorAll(".ttfinish:not(.vyset) .ttlab")].map(p => p.textContent)).toEqual(["Modèle", "Matériau", "Couleur"]);
    expect(names(rows()[0])).toEqual(["Mat", "Laqué", "Bois", "Aluminium", "Acrylique"]);
    expect(names(rows()[1])).toEqual(["Noir", "Graphite", "Blanc", "Argent", "Rouge", "Bleu nuit", "Vert forêt"]);   // pas de noyer hors bois
    expect(rows()[0].querySelector(".ttth.on span")!.textContent).toBe("Aluminium");
    [...rows()[0].querySelectorAll<HTMLButtonElement>(".ttth")].find(b => b.textContent === "Bois")!.click();
    expect(st.SET.ttFins).toEqual({ref: {mat: "bois", color: "noyer"}});                   // le bois arrive en noyer naturel
    expect(names(rows()[1])[0]).toBe("Noyer");
    expect(VP.querySelector(".ttnote")!.textContent).toMatch(/teinture/);
    const deck = document.getElementById("deckrega")!;
    expect(deck.dataset.mat).toBe("bois"); expect(deck.dataset.color).toBe("noyer");           // appliqué tout de suite
    [...rows()[1].querySelectorAll<HTMLButtonElement>(".ttth")].find(b => b.textContent === "Bleu nuit")!.click();
    expect(st.SET.ttFins).toEqual({ref: {mat: "bois", color: "bleu"}}); expect(deck.dataset.color).toBe("bleu");
    expect(VP.querySelector(".ttprev .rega")!.getAttribute("data-mat")).toBe("bois");
    [...rows()[0].querySelectorAll<HTMLButtonElement>(".ttth")].find(b => b.textContent === "Aluminium")!.click();
    expect(st.SET.ttFins).toEqual({ref: {mat: "alu", color: "bleu"}});                    // la couleur suit le matériau
    expect(deck.style.getPropertyValue("--tt-plinth")).toBe("rgb(46,66,106)");                 // aluminium anodisé bleu
  });

  it("réglages : le disque en grand sous la platine, puis Style et Couleur ; changé tout de suite et gardé ; suit le tiroir de la Platine", async () => {
    const {prof} = await freshColl();
    const vs = await import("../src/features/platine/vinyl-style");
    const VP = page(prof, "platine");
    const box = VP.querySelector<HTMLElement>(".vyset")!, lab = () => [...box.querySelectorAll(".ttlab")].map(p => p.textContent);
    const tap = (name: string) => [...box.querySelectorAll<HTMLButtonElement>(".ttth")].find(b => b.textContent === name)!.click();
    expect(box.querySelector(".vyprev .rg-disc .rg-label")).not.toBeNull();
    expect(VP.querySelector(".ttprev")!.compareDocumentPosition(box) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();   // juste en dessous de la platine
    expect(lab()).toEqual(["Style"]);                                                            // noir : pas de couleur à choisir
    expect(box.querySelectorAll(".ttthemes")[0].children.length).toBe(vs.FINISHES.length);
    expect(box.querySelector<HTMLElement>(".vyp-ctl")!.hidden).toBe(true);
    tap("Bicolore");
    expect(document.documentElement.dataset.vy).toBe("split");
    expect(lab()).toEqual(["Style", "Couleur"]);
    tap("Cobalt et blanc");
    expect(JSON.parse(localStorage.getItem("ph17:vinyl-style")!)).toMatchObject({finish: "split", primaryColor: "#1D46A8"});
    expect(box.querySelectorAll(".ttth.on").length).toBe(2);
    vs.saveVinyl(vs.withFinish(vs.VINYL_DEFAULT, "opaque"));                                     // changé depuis la Platine
    expect(box.querySelector(".ttth.on")!.textContent).toBe("Opaque");
    tap("Noir");
    expect(document.documentElement.dataset.vy).toBeUndefined();
  });

  it("réglages : un sommaire qui dit la valeur choisie, une page par sujet, le retour revient d'un pas", async () => {
    vi.stubGlobal("matchMedia", (q: string) => ({matches: false, media: q, addEventListener() {}, removeEventListener() {}}));   // un téléphone
    const {VP, prof} = await freshColl(); prof();
    expect([...VP.querySelectorAll(".seg button")].map(b => b.textContent)).toEqual(["Passeport", "Avis"]);
    VP.querySelector<HTMLButtonElement>(".pr-set")!.click();
    const S = document.querySelector<HTMLElement>(".layer.stg")!, page = () => S.dataset.p, names = () => [...S.querySelectorAll(".stg-row b")].map(b => b.textContent);
    expect(names()).toEqual(["Langue", "Écoute", "Découverte", "Sauvegarde", "Prise en main", "Sources & mentions", "Légal"]);
    expect([...S.querySelectorAll(".stg-tile b")].map(b => b.textContent)).toEqual(["Platine et disque", "Couleur", "Logo", "Texte"]);
    expect(S.querySelector('[data-p="langue"] i')!.textContent).toBe("Français");
    S.querySelector<HTMLButtonElement>('[data-p="texte"]')!.click(); expect(page()).toBe("texte");
    [...S.querySelectorAll<HTMLButtonElement>(".tsz")].at(-1)!.click(); expect(document.documentElement.dataset.text).toBe("xl");
    S.querySelector<HTMLButtonElement>(".stg-back .ib")!.click(); expect(page()).toBe("");
    expect(S.querySelector('[data-p="texte"] i')!.textContent).toBe("Très grand");      // le sommaire suit
    S.querySelector<HTMLButtonElement>('[data-p="langue"]')!.click();
    document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape", cancelable: true})); expect(page()).toBe("");   // Échap = un pas en arrière
    document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape", cancelable: true})); expect(document.querySelector(".stg")).toBeNull();
    delete document.documentElement.dataset.text;
    /* ordinateur : le sommaire reste à gauche, la page à droite ; un réglage changé se lit aussitôt dans le sommaire */
    vi.stubGlobal("matchMedia", (q: string) => ({matches: q.includes("min-width"), media: q, addEventListener() {}, removeEventListener() {}}));
    prof("set"); const W = document.querySelector<HTMLElement>(".layer.stg")!; expect(W.dataset.p).not.toBe(""); expect(W.querySelector(".stg-r h1")).not.toBeNull();
    W.querySelector<HTMLButtonElement>('[data-p="texte"]')!.click(); expect(document.activeElement).toBe(W.querySelector('.stg-l [data-p="texte"]'));
    W.querySelectorAll<HTMLButtonElement>(".tsz")[1].click(); await new Promise(r => setTimeout(r, 5)); expect(W.querySelector('.stg-l [data-p="texte"] i')!.textContent).toBe("Grand");
    document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape", cancelable: true})); expect(document.querySelector(".stg")).toBeNull();
    delete document.documentElement.dataset.text; vi.unstubAllGlobals();
  });

  it("réglages › Prise en main : tuto d'installation, relancer la visite guidée", async () => {
    const {prof, calls} = await freshColl();
    prof("set"); const S = document.querySelector<HTMLElement>(".layer.stg")!; S.querySelector<HTMLButtonElement>('[data-p="aide"]')!.click();
    const rows = [...S.querySelectorAll(".stg-body .srow")];
    const inst = rows.find(r => r.querySelector("b")!.textContent === "Installer l'app sur l'ordinateur")!;   // les tests tournent « sur ordinateur »
    inst.querySelector<HTMLButtonElement>("button")!.click();
    expect(document.getElementById("sheetin")!.textContent).toContain("Installer Tuneaway");
    expect(document.querySelectorAll("#sheetin .inst-brand")).toHaveLength(4);   // d'abord « Quel navigateur utilises-tu ? »
    document.querySelector<HTMLButtonElement>("#sheetin .inst-brand")!.click();
    expect(document.querySelectorAll("#sheetin .inst-steps li")).toHaveLength(3);
    const tour = await import("../src/features/onboarding/tour");
    rows.find(r => r.querySelector("b")!.textContent === "Relancer la visite guidée")!.querySelector<HTMLButtonElement>("button")!.click();
    expect(tour.tourOn()).toBe(true);
    expect(calls.go).toContain("atlas");                                    // la visite commence sur l'Atlas
    tour.stopTour();
    expect(document.querySelector(".tour")).toBeNull();
  });
});

describe("sauvegarde : exporter / importer", () => {
  it("exporte toutes les clés ph17: (et seulement elles) ; réimporte à l'identique", async () => {
    const {st} = await freshColl();
    st.toggleSide(AL("Timely!!", "Anri")); st.saveProfile({name: "Tao", bio: "Bio"});
    localStorage.setItem("ph17ad2:cache", "[]");                                        // un cache : pas exporté
    const b = st.exportData();
    expect(b.kind).toBe("phono-sauvegarde");
    expect(Object.keys(b.data)).toEqual(expect.arrayContaining(["ph17:side", "ph17:set", "ph17:profile"]));
    expect(Object.keys(b.data).some(k => !k.startsWith("ph17:"))).toBe(false);
    localStorage.clear();
    expect(st.importData(JSON.parse(JSON.stringify(b)))).toBe(Object.keys(b.data).length);
    expect(JSON.parse(localStorage.getItem("ph17:side")!)[0].t).toBe("Timely!!");
    expect(st.checkBackup({kind: "autre"})).toMatchObject({ok: false});
    expect(() => st.importData({hello: 1})).toThrow(/pas une sauvegarde Tuneaway/);
  });
});
