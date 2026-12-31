/* La barre flottante et les libellés : ils s'adaptent sans jamais rien couper ni cacher. */
import {describe, it, expect, beforeEach} from "vitest";
import {dimFor, dockAt, dockView, glare, onScroll} from "../src/app/dock";
import {fit} from "../src/shared/fit";
import {setLens} from "../src/app/lens";
import {readFileSync} from "node:fs";

const page = (scrollHeight = 3000) => { const d = document.createElement("div"); Object.defineProperty(d, "scrollHeight", {value: scrollHeight}); Object.defineProperty(d, "clientHeight", {value: 800}); return d; };
const slide = (s: HTMLElement, ...ys: number[]) => ys.forEach(y => { s.scrollTop = y; onScroll(s); });
const slim = () => document.body.classList.contains("slim");

describe("la barre flottante", () => {
  beforeEach(() => { document.body.className = ""; document.body.innerHTML = '<nav id="tabs"><button data-v="atlas"></button><button data-v="bac"></button><button data-v="deck"></button></nav>'; });
  it("s'amincit quand on descend, revient dès qu'on remonte", () => {
    const s = page(); dockView(s); slide(s, 40, 90, 140); expect(slim()).toBe(true);
    slide(s, 130, 105); expect(slim()).toBe(false);
  });
  it("revient toujours tout en haut, et ne bouge pas sur une page courte", () => {
    const s = page(); dockView(s); slide(s, 100, 200); expect(slim()).toBe(true); slide(s, 30); expect(slim()).toBe(false);
    const court = page(900); dockView(court); slide(court, 40, 100); expect(slim()).toBe(false);
  });
  it("place la lentille sous l'onglet et rouvre la barre en changeant d'écran", () => {
    document.body.classList.add("slim"); dockAt("deck"); expect(document.getElementById("tabs")!.style.getPropertyValue("--i")).toBe("2"); expect(slim()).toBe(false);
  });
});

describe("le verre réagit à ce qui passe dessous", () => {
  const bar = {left: 12, top: 700, right: 381, bottom: 820}, all = {...bar};
  it("rien ou du noir dessous : la barre reste claire", () => { expect(glare(bar, [])).toBe(0); expect(dimFor(glare(bar, [{...all, l: .02}]))).toBe(0); });
  it("du blanc sur un tiers de la barre suffit à l'assombrir presque entièrement", () => { const g = glare(bar, [{...all, right: 12 + 123, l: 1}]); expect(g).toBeCloseTo(1 / 3, 2); expect(dimFor(g)).toBeGreaterThan(.8); });
  it("une image à côté ou plus haut ne compte pas", () => { expect(glare(bar, [{left: 12, top: 300, right: 200, bottom: 699, l: 1}, {left: 400, top: 700, right: 500, bottom: 820, l: 1}])).toBe(0); });
  it("ne dépasse jamais 1, même quand des images se recouvrent", () => { expect(glare(bar, [{...all, l: 1}, {...all, l: 1}])).toBe(1); expect(dimFor(1)).toBe(1); });
});

describe("un libellé n'est jamais coupé", () => {
  /** bouton de 100 px : le texte demande `need` px, moins à chaque cran */
  const make = (need: number[]) => { const b = document.createElement("button"), s = document.createElement("span"); s.textContent = "Un très long libellé " + need.join(); b.append(s); document.body.append(b);
    Object.defineProperty(s, "clientWidth", {value: 100}); Object.defineProperty(s, "scrollWidth", {get: () => need[["fit1", "fit2", "fit3"].filter(c => b.classList.contains(c)).length]}); return {b, s}; };
  it("ne touche à rien quand tout tient", () => { const {b, s} = make([90, 80, 70, 60]); fit(s); expect(b.className).toBe(""); });
  it("se resserre d'un cran à la fois, et s'arrête dès que ça tient", () => {
    const a = make([120, 98, 90, 80]); fit(a.s); expect(a.b.className).toBe("fit1");
    const c = make([150, 130, 110, 95]); fit(c.s); expect(c.b.className).toBe("fit1 fit2 fit3");
  });
  it("un voisin arrive après coup et prend de la place : on resserre, une fois, sans tourner en rond", () => {
    const need = [80, 70, 60, 50], {b, s} = make(need); fit(s); expect(b.className).toBe("");
    need.splice(0, 4, 140, 120, 90, 80); fit(s); expect(b.className).toBe("fit1 fit2"); fit(s); fit(s); expect(b.className).toBe("fit1 fit2");
  });
  it("un texte posé directement dans le bouton, sans <span>, se resserre aussi (« Créer un compte » sur un petit téléphone)", () => {
    const old = Range.prototype.getBoundingClientRect, need = [130, 95, 80, 70], b = document.createElement("button"); b.className = "big cop"; b.textContent = "Créer un compte"; b.style.padding = "0 12px"; document.body.append(b);
    Object.defineProperty(b, "clientWidth", {value: 130}); Object.defineProperty(b, "scrollWidth", {value: 130}); b.getBoundingClientRect = () => ({width: 130}) as DOMRect;
    const step = () => ["fit1", "fit2", "fit3"].filter(c => b.classList.contains(c)).length; Range.prototype.getBoundingClientRect = () => ({width: need[step()]}) as DOMRect;
    try { fit(b); expect(b.className).toBe("big cop fit1"); b.textContent = "OK"; need.fill(20); fit(b); expect(b.className).toBe("big cop"); } finally { Range.prototype.getBoundingClientRect = old; }
  });
});

describe("les rangées de choix qui défilent", () => {
  const bar = (scroll: number, n = 9) => {
    const s = document.createElement("div"); s.className = "seg"; for (let i = 0; i < n; i++) { const b = document.createElement("button"); if (!i) b.className = "on"; Object.defineProperty(b, "offsetWidth", {value: 70}); Object.defineProperty(b, "offsetLeft", {value: i * 70}); s.appendChild(b); }
    Object.defineProperty(s, "clientWidth", {value: 300}); Object.defineProperty(s, "scrollWidth", {value: scroll}); document.body.appendChild(s); return s;
  };
  const edge = (s: HTMLElement) => [s.style.getPropertyValue("--fl"), s.style.getPropertyValue("--fr")];
  it("tout tient : aucun fondu", () => { const s = bar(300); setLens(s); expect(s.classList.contains("roll")).toBe(false); });
  it("le fondu dit de quel côté il en reste, et se referme au bout", () => {
    const s = bar(630); setLens(s); expect(edge(s)).toEqual(["0px", "30px"]);
    s.scrollLeft = 120; s.dispatchEvent(new Event("scroll")); expect(edge(s)).toEqual(["30px", "30px"]);
    s.scrollLeft = 330; s.dispatchEvent(new Event("scroll")); expect(edge(s)).toEqual(["30px", "0px"]);
  });
  it("au-delà de cinq choix, les mots gardent leur taille : la rangée défile", () => { const s = bar(630); setLens(s); expect(s.className).not.toMatch(/fit\d/); const c = bar(630, 4); setLens(c); expect(c.classList.contains("fit3")).toBe(true); });
});

describe("pièges de mise en page déjà rencontrés", () => {
  const css = (f: string) => readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  it("les pistes de la platine ne donnent pas leur mise en page aux titres trouvés par la recherche", () => { expect(css("src/features/platine/deck.css")).not.toMatch(/(^|[^\w-])(?<!li)\.trk(?![\w-])/m); });
  it("la photo d'un artiste va jusqu'au bord de la fiche", () => { expect(css("src/features/artist/artist.css")).toMatch(/\.art-page\{[^}]*display:flow-root/); });
});
