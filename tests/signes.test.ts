/* Des noms faits seulement de signes : « ÷ », « = », « + » (Ed Sheeran), « ? » (XXXTENTACION), « ( ) » (Sigur Rós), « !!! »… Leur clé était vide : tous ces disques n'en faisaient qu'un. */
import {describe, expect, it, vi} from "vitest";
import {enough, ukey} from "../src/core/util";
import {hit} from "../src/features/shop/rows";
import {parseList, pickAlbum} from "../src/features/shop/list-import";
import * as D from "../src/services/data";
import type {Album} from "../src/core/types";

const al = (t: string, a = "Ed Sheeran", more = {}) => ({id: a + t, a, t, cover: null, year: 2017, src: "apple", ...more} as unknown as Album);
const store = async () => { vi.resetModules(); localStorage.clear(); return import("../src/core/store"); };

describe("les noms faits de signes", () => {
  it("la clé garde les signes quand il n'y a rien d'autre, et rien ne change pour les autres noms", () => {
    expect(["÷", "=", "+", "?", "( )", "!!!", "…", "★", "🎵"].map(ukey)).toEqual(["÷", "=", "+", "?", "()", "!!!", "…", "★", "🎵"]);
    expect(["AC/DC", "P!nk", "Beyoncé", "Sunn O)))", "東京事変", "  Air  ", "Кино"].map(ukey)).toEqual(["acdc", "pnk", "beyonce", "sunno", "東京事変", "air", "кино"]);
    for (const x of ["", "   ", null, undefined, "\u200b", "\ufeff \u200e"]) expect(ukey(x), JSON.stringify(x)).toBe("");
  });
  it("« ÷ », « = » et « + » sont trois disques : en garder un n'enlève pas l'autre", async () => {
    const {toggleOwned, toggleWanted, toggleSide, owned, wanted, side, isOwned, akey} = await store();
    expect(new Set(["÷ (Deluxe)", "=", "+", "-", "x (Wembley Edition)"].map(t => akey({a: "Ed Sheeran", t}))).size).toBe(5);
    expect(akey({a: "Ed Sheeran", t: "÷ (Deluxe)"})).toBe(akey({a: "Ed Sheeran", t: "÷"}));
    toggleOwned(al("÷ (Deluxe)")); expect(isOwned(al("="))).toBe(false); toggleOwned(al("=")); expect(owned().map(x => x.t).sort()).toEqual(["=", "÷ (Deluxe)"]);
    toggleWanted(al("+")); toggleWanted(al("-")); expect(wanted().length).toBe(2); toggleSide(al("?", "XXXTENTACION")); toggleSide(al("★", "David Bowie")); expect(side().length).toBe(2);
  });
  it("un morceau « ? » n'est pas l'album entier", async () => {
    const {toggleHeart, isHeart, hearts} = await store(), a = al("?", "XXXTENTACION");
    toggleHeart(a, {i: 3, t: "?"}); expect(isHeart(a, null)).toBe(false); toggleHeart(a, null); expect(hearts().length).toBe(2);
  });
  it("suivre un groupe sans lettres, ou les artistes divers, ne casse pas les sorties", async () => {
    const S = await store(), {loves, followed} = await import("../src/features/sorties/who");
    S.setFollow("!!!", 4711, true); S.setFollow("Various Artists", 1, true);
    expect(loves().map(x => [x.n, x.am])).toEqual([["!!!", 4711]]); expect(followed("!!!")).toBe(true); expect(followed("???")).toBe(false);
  });
  it("sa page montre tous ses disques, et chaque disque est retrouvé chez Apple", () => {
    const L = ["+", "x", "÷ (Deluxe)", "÷", "=", "- (Deluxe)"].map((t, i) => al(t, "Ed Sheeran", {year: 2011 + i, fmt: "album"}));
    expect((D as unknown as {cleanDiscography(l: Album[]): Album[]}).cleanDiscography(L).map(x => x.t)).toEqual(["+", "x", "÷ (Deluxe)", "=", "- (Deluxe)"]);
    const best = (t: string, L: string[]) => (D as unknown as {bestTitle(l: string[], t: string, g: (x: string) => string): string | null}).bestTitle(L, t, x => x);
    expect(best("÷", ["=", "÷ (Deluxe)"])).toBe("÷ (Deluxe)"); expect(best("( )", ["Takk…", "( )"])).toBe("( )"); expect(best("=", ["÷", "+"])).toBe(null); expect(best("Morning Glory", ["(What's the Story) Morning Glory? [Remastered]"])).toBeTruthy();
  });
  it("un seul idéogramme ou signe suffit pour chercher, pas une seule lettre", () => {
    expect(["嵐", "÷", "?", "U2", "ab", "雨", "🎵"].filter(x => !enough(x))).toEqual([]); expect(["", " ", "a", "é", "я", "あ", "a!", null].filter(enough)).toEqual([]);
  });
  it("chercher un signe dans sa liste le trouve", () => {
    expect(hit(al("÷"), "÷")).toBe(true); expect(hit(al("Myth Takes", "!!!"), "!!!")).toBe(true); expect(hit(al("="), "÷")).toBe(false);
    expect(hit(al("Moon Safari", "Air"), "airmoon")).toBe(true); expect(hit(al("Moon Safari", "Air"), " ")).toBe(true);
  });
  it("une liste importée : « Ed Sheeran - ÷ » est sûr, « Ed Sheeran » tout seul ne devient pas un de ces disques", () => {
    expect(parseList("Ed Sheeran - ÷\n---\n* * *\n!!! - Myth Takes")).toEqual(["Ed Sheeran - ÷", "!!! - Myth Takes"]);
    const L = [al("="), al("÷ (Deluxe)"), al("Myth Takes", "!!!")];
    expect(pickAlbum("Ed Sheeran - ÷", L)).toMatchObject({sure: true, al: {t: "÷ (Deluxe)"}}); expect(pickAlbum("!!! - Myth Takes", L)).toMatchObject({sure: true, al: {a: "!!!"}});
    expect(pickAlbum("Ed Sheeran", L)).toBe(null); expect(pickAlbum("Ed Sheeran - Autumn Variations", L)).toBe(null);
  });
});
