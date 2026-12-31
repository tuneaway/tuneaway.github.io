/* les longues listes : les lignes arrivent en descendant, la recherche et le tri portent sur tout */
import {beforeEach, describe, expect, it, vi} from "vitest";
import type {Album} from "../src/core/types";

type IO = {cb(e: {isIntersecting: boolean}[]): void; on: Set<Element>; opt: {root: Element}};
let eyes: IO[] = [];
const watch = () => { eyes = []; vi.stubGlobal("IntersectionObserver", class { on = new Set<Element>(); constructor(public cb: IO["cb"], public opt: IO["opt"]) { eyes.push(this); } observe(e: Element) { this.on.add(e); } unobserve(e: Element) { this.on.delete(e); } disconnect() { this.on.clear(); } }); };
/** l'œil ouvert sur cette liste, et « on descend » */
const eyeIn = (sel: string) => eyes.find(e => [...e.on].some(x => x.isConnected && x.closest(sel))), down = (sel: string) => eyeIn(sel)!.cb([{isIntersecting: true}]);
const line = (n: number) => { const d = document.createElement("p"); d.textContent = String(n); return d; }, upTo = (n: number) => Array.from({length: n}, (_, i) => i);

beforeEach(() => { localStorage.clear(); vi.unstubAllGlobals(); vi.resetModules(); document.body.innerHTML = '<div id="app"><main id="views"><section class="view" id="v"></section></main><div id="toast"></div></div>'; });

describe("une longue liste se déroule", () => {
  it("la suite arrive quand la dernière ligne approche ; tout est là : plus rien à guetter", async () => {
    watch(); const {unroll} = await import("../src/shared/unroll"), box = document.createElement("div"), root = document.getElementById("v")!, L = unroll<number>(10); box.className = "b"; root.appendChild(box);
    L.draw(box, root, upTo(25), line); expect([box.children.length, eyeIn(".b")!.opt.root === root, [...eyeIn(".b")!.on][0] === box.lastElementChild]).toEqual([10, true, true]);
    eyeIn(".b")!.cb([{isIntersecting: false}]); expect(box.children.length).toBe(10);
    down(".b"); expect([box.children.length, [...eyeIn(".b")!.on][0] === box.lastElementChild]).toEqual([20, true]); down(".b"); expect([box.textContent, eyeIn(".b")]).toEqual([upTo(25).join(""), undefined]);
  });
  it("la même liste redessinée garde ce qui était déroulé ; une autre repart du début", async () => {
    watch(); const {unroll} = await import("../src/shared/unroll"), root = document.getElementById("v")!, L = unroll<number>(10), draw = (n: number, same: string) => { const b = document.createElement("div"); b.className = "b"; root.replaceChildren(b); L.draw(b, root, upTo(n), line, same); return b; };
    draw(50, "récents"); down(".b"); down(".b"); expect(draw(49, "récents").children.length).toBe(30); expect(draw(50, "artiste").children.length).toBe(10); expect(draw(3, "artiste").children.length).toBe(3); expect(draw(0, "artiste").children.length).toBe(0); expect(eyeIn(".b")).toBeUndefined();
  });
  it("un signal arrivé trop tard, après la fin, ne dessine rien", async () => {
    watch(); const {unroll} = await import("../src/shared/unroll"), root = document.getElementById("v")!, b = document.createElement("div"), L = unroll<number>(10); root.appendChild(b); L.draw(b, root, upTo(50), line); const old = eyes[0]; L.end(); old.cb([{isIntersecting: true}]); expect(b.children.length).toBe(10);
    const c = document.createElement("div"); root.appendChild(c); L.draw(c, root, upTo(50), line); old.cb([{isIntersecting: true}]); expect([b.children.length, c.children.length]).toEqual([10, 10]);
  });
  it("un navigateur qui ne sait pas guetter : tout est dessiné", async () => {
    vi.stubGlobal("IntersectionObserver", undefined); const {unroll} = await import("../src/shared/unroll"), b = document.createElement("div"); unroll<number>(10).draw(b, document.body, upTo(50), line); expect(b.children.length).toBe(50);
  });
});

const AL = (t: string, a: string, more = {}): Album => ({id: a + t, t, a, year: 1980, cover: null, ...more}) as Album;
const press = (sel: string, txt: string, box: ParentNode = document) => [...box.querySelectorAll<HTMLButtonElement>(sel)].find(b => b.textContent!.startsWith(txt))!.click();
const type = (i: HTMLInputElement, v: string) => { i.value = v; i.dispatchEvent(new Event("input", {bubbles: true})); };

describe("les longues listes de l'appli", () => {
  it("coups de cœur dépliés : le filtre cherche dans tous, même ceux qu'on n'a pas encore déroulés ; en retirer un ne replie rien", async () => {
    watch(); const V = document.getElementById("v")!, st = await import("../src/core/store"), ui = await import("../src/features/collection/ui-coll"), {NAV} = await import("../src/app/nav"); NAV.view = () => "coll"; ui.mountColl(V);
    for (let i = 0; i < 150; i++) st.toggleHeart(AL("Disque " + i, "Artiste " + i), {i: 0, t: "Chanson " + i}); ui.showColl("bib"); expect(V.querySelectorAll(".hrow").length).toBe(4);
    V.querySelector<HTMLButtonElement>('[data-shelf="hearts"] .lnk')!.click(); expect(V.querySelectorAll(".hrow").length).toBe(40); down(".hlist"); expect(V.querySelectorAll(".hrow").length).toBe(80);
    V.querySelector<HTMLButtonElement>('.hrow .hb[aria-label="Retirer des coups de cœur"]')!.click(); expect([st.hearts().length, V.querySelectorAll(".hrow").length]).toEqual([149, 80]);
    const q = () => V.querySelector<HTMLInputElement>(".bibtools input")!, names = () => [...V.querySelectorAll(".hrow .hmain > div > b")].map(b => b.textContent);
    type(q(), "chanson 7"); expect(names()).toEqual(["Chanson 79", "Chanson 78", "Chanson 77", "Chanson 76", "Chanson 75", "Chanson 74", "Chanson 73", "Chanson 72", "Chanson 71", "Chanson 70", "Chanson 7"]);
    type(q(), "rien de tel"); expect([names().length, V.querySelector(".es")]).toEqual([0, null]); type(q(), "artiste 3"); expect(names().length).toBe(11);   // l'artiste et le disque comptent aussi
    type(q(), ""); expect(names().length).toBe(40); press('[data-shelf="hearts"] .lnk', "Réduire", V); expect([V.querySelectorAll(".hrow").length, eyeIn(".hlist")]).toEqual([4, undefined]);
  });
  it("une playlist de 100 disques : déroulée, « Supprimer » reste sous la liste, un disque retiré ne replie rien", async () => {
    watch(); const V = document.getElementById("v")!, st = await import("../src/core/store"), ui = await import("../src/features/collection/ui-coll"), {NAV} = await import("../src/app/nav"); NAV.view = () => "coll"; ui.mountColl(V);
    st.newCrate("Longue", upTo(100).map(i => AL("Disque " + i, "X"))); ui.showColl("crates"); V.querySelector<HTMLButtonElement>(".crt")!.click(); const n = () => V.querySelectorAll(".lrow").length;
    expect(n()).toBe(40); down(".cbody"); expect([n(), V.querySelector(".cbody")!.lastElementChild!.className]).toEqual([80, "lnk crt-del"]); V.querySelector<HTMLButtonElement>('.lrow [aria-label="Retirer"]')!.click(); expect([st.crates()[0].items.length, n()]).toEqual([99, 80]);
  });
  it("Mes avis et Profil : seize cartes, puis la suite ; mon grade n'est calculé qu'une fois par liste", async () => {
    watch(); const calls = {n: 0}; vi.doMock("../src/features/collection/progress", async orig => { const m = await orig<typeof import("../src/features/collection/progress")>(); return {...m, myProgress: () => { calls.n++; return m.myProgress(); }}; });
    const V = document.getElementById("v")!, st = await import("../src/core/store"), com = await import("../src/features/community/ui-community"), {NAV} = await import("../src/app/nav"); NAV.view = () => "comm";
    for (let i = 0; i < 60; i++) st.saveReview(AL("Disque " + i, "X" + i), null, 8, "Avis " + i); com.mountCommunity(V); com.showCommunity(); press(".cm-chips button", "Mes avis", V); calls.n = 0; com.showCommunity();
    const cards = () => V.querySelectorAll(".cm-card").length; expect(cards()).toBe(16); down(".cm-feed"); down(".cm-feed"); expect(cards()).toBe(48); expect(calls.n).toBeLessThanOrEqual(2); com.showCommunity(); expect(cards()).toBe(48);
    const prof = await import("../src/features/profile/ui-profile"); NAV.view = () => "prof"; prof.mountProf(V); prof.showProf("rev"); expect(cards()).toBe(16); down(".cm-feed"); expect(cards()).toBe(32); vi.doUnmock("../src/features/collection/progress");
  });
  it("Wishlist : une alerte plus bas que l'écran garde « nouveau » quand sa ligne arrive ; la recherche la trouve", async () => {
    watch(); const V = document.getElementById("v")!, st = await import("../src/core/store"), shop = await import("../src/features/shop/ui-shop"), {unseenAlerts} = await import("../src/features/shop/alerts"), {NAV} = await import("../src/app/nav"); NAV.view = () => "shop"; shop.mountShop(V);
    const ed = (i: number) => ({id: i, y: 1980, c: "Japan", label: "Alfa", catno: "A" + i, fmt: "LP"}), hit = {kind: "price", low: 12, at: Date.now()};
    st.mergeVinyl([], upTo(90).map(i => ({...AL("Disque " + i, "Artiste " + i), at: 1000 - i, ed: ed(i + 1), ...(i === 60 ? {target: 20, hit} : {})})) as never); st.SET.shopTab = "wish"; shop.showShop(null);
    const n = () => V.querySelectorAll(".wrow").length; expect([n(), V.querySelectorAll(".wstate").length, V.querySelector(".wrow.alert")]).toEqual([40, 40, null]); down(".shbody"); expect(n()).toBe(80);
    expect([V.querySelector(".wrow.alert b")!.textContent, V.querySelector(".wchip.price")!.textContent, unseenAlerts().length]).toEqual(["Disque 60", "Sous ton prix visé · nouveau", 0]);
    expect(V.querySelector(".attr")!.previousElementSibling!.contains(V.querySelector(".wrow"))).toBe(true);   // la mention Discogs reste sous la liste
    type(V.querySelector<HTMLInputElement>(".search input")!, "artiste 88"); expect([...V.querySelectorAll(".wrow>div:not(.cov) b")].map(b => b.textContent)).toEqual(["Disque 88"]);
  });
});
