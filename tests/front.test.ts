/* Un seul écran répond à la fois, et le clavier retrouve sa place (chasse aux bugs du 31/12 : derrière une fiche, la touche Tab se promenait dans la page cachée). */
import {beforeEach, describe, expect, it, vi} from "vitest";
import {covered, front, onFront} from "../src/core/front";
import {btn, closeSheet, el, openSheet} from "../src/core/dom";
import {openLayer} from "../src/shared/layer";

const $ = (id: string) => document.getElementById(id)!, on = () => document.activeElement as HTMLElement, quiet = () => [...$("app").children].filter(n => (n as HTMLElement).inert || (n.id !== "sheet" && n.getAttribute("aria-hidden") === "true")).map(n => n.id || n.className);
const tab = (n: HTMLElement, shift = false) => { document.dispatchEvent(new KeyboardEvent("keydown", {key: "Tab", shiftKey: shift})); n.focus(); };          // la touche Tab, puis l'élément où le navigateur l'emmène
const page = (h: string, ...kids: HTMLElement[]) => { const r = el("div"); r.append(el("h2", "", h), ...kids); return r; };
let fine = true;
beforeEach(() => {
  fine = true; vi.stubGlobal("matchMedia", (q: string) => ({matches: /pointer/.test(q) && fine}));
  document.body.innerHTML = '<div id="app"><main id="views"><button id="disc">Disque</button><input id="q"></main><nav id="tabs"><button>Shop</button></nav><div id="scrim"></div><div id="sheet" role="dialog" aria-hidden="true" tabindex="-1"><div id="sheetin"></div></div><div id="toast"></div></div>';
});

describe("le cadre du clavier", () => {
  it("il ne se montre que si l'on se déplace au clavier ; un appui, une lettre ou Échap ne l'allument pas", async () => {
    const keys = () => document.documentElement.classList.contains("keys"), key = (k: string) => document.dispatchEvent(new KeyboardEvent("keydown", {key: k})), touch = () => document.dispatchEvent(new Event("pointerdown", {bubbles: true}));
    touch(); expect(keys()).toBe(false); key("a"); key("Escape"); key("Enter"); expect(keys()).toBe(false);
    key("Tab"); expect(keys()).toBe(true); touch(); expect(keys()).toBe(false); key("ArrowRight"); expect(keys()).toBe(true); touch();
    /* aucune règle de l'appli ne dessine ce cadre sans la classe : Safari en mettrait un autour de tout ce qu'un script choisit après un simple appui */
    const fs = await import("node:fs"), css = fs.readFileSync("src/design/style.css", "utf8"); expect(css).toContain(":focus-visible{outline:none}"); expect(css).toMatch(/:where\(\.keys\) :focus-visible\{outline:2\.5px solid/);
  });
});

describe("ce qui est devant", () => {
  it("une fiche : elle prend le curseur et porte un nom, la page derrière se tait, puis on retrouve son bouton", () => {
    $("disc").focus(); openSheet(page("Moon Safari", btn("a", "Écouter")));
    expect($("sheet").contains(on())).toBe(true); expect($("sheet").getAttribute("aria-label")).toBe("Moon Safari");
    expect(quiet()).toEqual(["views", "tabs"]);                                   // le voile (il referme) et les messages restent libres
    closeSheet(); expect(quiet()).toEqual([]); expect(on().id).toBe("disc");
  });
  it("une fiche en remplace une autre : on revient quand même au premier bouton", () => {
    const more = btn("more", "Artiste"); $("disc").focus(); openSheet(page("Disque", more)); more.focus(); openSheet(page("Artiste"));
    expect($("sheet").contains(on())).toBe(true); closeSheet(); expect(on().id).toBe("disc");
  });
  it("une fiche par-dessus un plein écran : elle seule répond, puis le plein écran, puis la page", () => {
    $("disc").focus(); const l = openLayer("mx", "Mélangeur"), b = btn("in", "Fiche"); l.w.appendChild(b); b.focus(); expect(covered()).toBe(true);
    openSheet(page("Disque")); expect(quiet()).toEqual(["views", "tabs", "layer mx"]); expect($("sheet").inert).toBe(false);
    closeSheet(); expect(l.w.inert).toBe(false); expect(on()).toBe(b); expect(quiet()).toEqual(["views", "tabs", "sheet"]);
    l.close(); expect(quiet()).toEqual([]); expect(on().id).toBe("disc"); expect(covered()).toBe(false);
  });
  it("la touche Tab fait le tour de la fiche au lieu de se promener dans la page cachée", () => {
    const a = btn("a", "Écouter"), z = btn("z", "Garder"), off = btn("off", "Éteint"); off.disabled = true; openSheet(page("Disque", a, z, off));
    tab($("disc")); expect(on()).toBe(a); tab($("tabs").querySelector("button")!, true); expect(on()).toBe(z); tab(a); expect(on()).toBe(a);
    closeSheet(); tab($("disc")); expect(on().id).toBe("disc");                     // refermée : plus rien ne le retient
  });
  it("un écran ouvert depuis une fiche qui part ensuite : on revient au bouton d'avant la fiche", () => {
    const b = btn("go", "Musée"); $("disc").focus(); openSheet(page("Genre", b)); b.focus(); const l = openLayer("mu", "Musée");
    closeSheet(); expect(quiet()).toEqual(["views", "tabs", "sheet"]); expect(l.w.contains(on())).toBe(true); l.close(); expect(on().id).toBe("disc");
  });
  it("sur un téléphone, on ne rend pas la place à un champ : le clavier remonterait tout seul", () => {
    fine = false; $("q").focus(); openSheet(page("Disque")); closeSheet(); expect(on().id).not.toBe("q");
    fine = true; $("q").focus(); openSheet(page("Disque")); closeSheet(); expect(on().id).toBe("q");
  });
  it("le tuto d'installation, posé hors de l'appli, passe devant la fiche ; elle répond de nouveau après", () => {
    const b = btn("tuto", "Voir le tuto"); openSheet(page("Installer", b)); b.focus(); const g = el("div", "guide"); document.body.appendChild(g); const off = front(g);
    expect($("sheet").inert).toBe(true); expect(on()).toBe(g); off(); g.remove(); expect($("sheet").inert).toBe(false); expect(on()).toBe(b); closeSheet();
  });
  it("un écran disparu sans prévenir ne bloque pas l'appli", () => {
    const x = el("section", "perdu"); $("app").appendChild(x); front(x); x.remove(); openSheet(page("Disque")); closeSheet(); expect(quiet()).toEqual([]); expect(covered()).toBe(false);
  });
  it("prévient à chaque changement (le globe s'endort derrière un plein écran, pas derrière une fiche)", () => {
    const seen: boolean[] = []; onFront(() => seen.push(covered())); openSheet(page("Pays")); closeSheet(); const l = openLayer("mx", "Mélangeur"); l.close(); expect(seen).toEqual([false, false, true, false]);
  });
});
