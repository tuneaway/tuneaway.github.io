/* Un écran se redessine tout seul (le disque suivant, une autre fenêtre, une alerte) : jamais sous les doigts de quelqu'un qui écrit. */
import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";
import {LEAVE_MS, whenQuiet} from "../src/shared/quiet";
import {daysAgo} from "../src/core/util";
import {tally} from "../src/features/etagere/soir";

let view: HTMLElement, n = 0; const draw = () => { n++; };
beforeEach(() => { vi.useFakeTimers(); document.body.innerHTML = `<section id="v"><input id="a"><input id="b"><button id="x">×</button></section><input id="dehors">`; view = document.getElementById("v")!; n = 0; });
afterEach(() => vi.useRealTimers());
const $ = (id: string) => document.getElementById(id)!;

describe("redessiner sans couper la parole", () => {
  it("personne n'écrit : tout de suite", () => { whenQuiet(view, draw); expect(n).toBe(1); $("dehors").focus(); whenQuiet(view, draw); expect(n).toBe(2); $("x").focus(); whenQuiet(view, draw); expect(n).toBe(3); });
  it("quelqu'un écrit : on attend qu'il quitte le champ, et que son appui ait abouti ; dix changements = un seul dessin", () => {
    $("a").focus(); for (let i = 0; i < 10; i++) whenQuiet(view, draw); vi.advanceTimersByTime(60e3); expect(n).toBe(0);
    $("a").blur(); vi.advanceTimersByTime(LEAVE_MS - 10); expect(n).toBe(0); vi.advanceTimersByTime(20); expect(n).toBe(1);
    $("a").focus(); whenQuiet(view, draw); $("a").blur(); vi.advanceTimersByTime(LEAVE_MS + 10); expect(n).toBe(2);   // et ça remarche la fois d'après
  });
  it("il passe d'un champ à l'autre : on attend encore", () => { $("a").focus(); whenQuiet(view, draw); $("b").focus(); vi.advanceTimersByTime(5e3); expect(n).toBe(0); $("b").blur(); vi.advanceTimersByTime(LEAVE_MS + 10); expect(n).toBe(1); });
  it("il touche un bouton de l'écran sans quitter le champ (iPhone) : c'est lui qui agit, l'écran répond", () => {
    $("a").focus(); $("x").addEventListener("click", () => whenQuiet(view, draw)); $("x").click(); expect(document.activeElement).toBe($("a")); expect(n).toBe(1); vi.advanceTimersByTime(5); whenQuiet(view, draw); expect(n).toBe(1);
  });
  it("l'écran a été redessiné entre-temps : pas une fois de plus", () => { const a = $("a"); a.focus(); whenQuiet(view, draw); view.innerHTML = ""; a.dispatchEvent(new Event("blur")); vi.advanceTimersByTime(LEAVE_MS + 10); expect(n).toBe(0); });
});

describe("les jours sont ceux du calendrier", () => {
  const at = (d: number, h: number, m = 0) => +new Date(2026, 11, d, h, m);
  it("ce matin reste « aujourd'hui » le soir ; hier soir est « hier » dès minuit passé", () => {
    expect(daysAgo(at(30, 8), at(30, 21))).toBe(0); expect(daysAgo(at(30, 0, 1), at(30, 23, 59))).toBe(0);
    expect(daysAgo(at(29, 23, 50), at(30, 0, 5))).toBe(1); expect(daysAgo(at(29, 1), at(30, 23))).toBe(1); expect(daysAgo(at(28, 23), at(30, 1))).toBe(2);
    expect(daysAgo(+new Date(2026, 11, 31, 22), +new Date(2027, 0, 1, 7))).toBe(1);                                           // changement d'année
    expect(daysAgo(+new Date(2026, 2, 28, 12), +new Date(2026, 2, 30, 12))).toBe(2); expect(daysAgo(+new Date(2026, 9, 24, 12), +new Date(2026, 9, 26, 12))).toBe(2);   // changements d'heure
  });
  it("un vinyle posé deux fois le même jour : une sortie, même autour d'une heure du matin", () => {
    expect(tally([{k: "a", at: at(30, 0, 20)}, {k: "a", at: at(30, 14)}], []).get("a")!.n).toBe(1); expect(tally([{k: "a", at: at(29, 23, 50)}, {k: "a", at: at(30, 0, 20)}], []).get("a")!.n).toBe(2);
  });
});
