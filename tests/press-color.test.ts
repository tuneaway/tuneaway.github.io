import {beforeEach, describe, expect, it} from "vitest";
import {pressName, pressStyle} from "../src/features/platine/press-color";
import {discText} from "../src/services/discogs";
import {editionOf, mergeVinyl, owned, patchEdition, setOwnedEdition, type Owned, type VinylEdition} from "../src/core/store";

const f = (s: string) => pressStyle(s)?.finish ?? null;
describe("La couleur d'une édition", () => {
  it("lit ce que Discogs écrit pour Cowboy Bebop (relevé le 31/12)", () => {
    const seen: [string, string | null, string][] = [["Red", "opaque", "Rouge"], ["Orange Translucent", "crystal", "Orange translucide"], ["Marbled White", "marble", "Blanc marbré"], ["White", "opaque", "Blanc"], ["Clear", "crystal", "Transparent"],
      ["Clear With Red Streaks", "splatter", "Transparent, éclats rouge"], ["Splattered Translucent Red", "splatter", "Rouge translucide, éclaboussé"], ["Translucent Clear w/ Black / Pink / Blue Splatter", "splatter", "Transparent, éclats noir, rose et bleu"],
      ["Red Translucent Marble + Purple Translucent Marble", "marble", "Rouge translucide marbré + violet translucide marbré"], ["Yellow Translucent Marble + Blue-Black Translucent Marble", "marble", "Jaune translucide marbré + bleu et noir translucide marbré"]];
    for (const [txt, finish, name] of seen) { expect([txt, f(txt)]).toEqual([txt, finish]); expect(pressName(txt)).toBe(name); }
  });
  it("les teintes suivent les mots, dans l'ordre", () => {
    expect(pressStyle("Red")).toMatchObject({primaryColor: "#C4202E", opacity: 1}); expect(pressStyle("Red/Blue Split")).toMatchObject({finish: "split", primaryColor: "#C4202E", secondaryColor: "#1D4FB4"}); expect(pressStyle("Sky Blue")).toMatchObject({primaryColor: "#7DB9DE"});
    expect(pressStyle("Clear w/ Red Splatter")).toMatchObject({primaryColor: "#DCE5EB", secondaryColor: "#C4202E"}); expect(pressStyle("Translucent Red with Black Splatter")).toMatchObject({primaryColor: "#C4202E", secondaryColor: "#141416", opacity: .7}); expect(f("Smoke")).toBe("smoke");
  });
  it("n'invente rien : noir, 180 g, étiquette, pochette, mots inconnus", () => {
    for (const x of ["", undefined, "Black", "180 Gram", "180g, Gatefold", "White Label", "Blue Sleeve", "Black Friday, RSD", "Gold Foil Numbered", "Red Obi", "Stereo", "Credit Card Edition", "Orangerie"]) { expect([x, f(x as string)]).toEqual([x, null]); expect(pressName(x as string)).toBe(""); }
    expect(pressName("Red, White Labels")).toBe("Rouge"); expect(f("180g, Black, White Sleeve")).toBeNull();
  });
  it("le texte des formats : un disque par couleur, sans le reste du coffret", () => {
    expect(discText([{name: "Vinyl", text: "Red"}, {name: "Vinyl", text: "Red"}, {name: "All Media", text: "Blue"}])).toBe("Red"); expect(discText([{name: "Vinyl", text: "Red"}, {name: "Vinyl", text: "Blue"}])).toBe("Red + Blue"); expect(discText([{name: "Vinyl"}])).toBe(""); expect(discText(undefined)).toBe("");
  });
});
describe("L'édition garde sa couleur", () => {
  const al = {t: "Cowboy Bebop", a: "The Seatbelts"} as never, ed: VinylEdition = {id: 24443294, y: 2022, c: "Europe", label: "Milan", catno: "X", fmt: "Vinyl"};
  beforeEach(() => setOwnedEdition(al, {...ed}));
  it("apprise plus tard, elle s'ajoute sans rien changer d'autre", () => {
    patchEdition(24443294, {col: "Orange Translucent"}); expect(editionOf(owned()[0])).toEqual({...ed, col: "Orange Translucent"}); patchEdition(1, {col: "Red"}); expect(editionOf(owned()[0])!.col).toBe("Orange Translucent");
  });
  it("un import Discogs complète la couleur de la même édition, jamais d'une autre", () => {
    const got = (id: number, col: string) => ({t: "Cowboy Bebop", a: "The Seatbelts", ed: {...ed, id, col}}) as unknown as Owned; mergeVinyl([got(5, "Red")], []); expect(editionOf(owned()[0])!.col).toBeUndefined(); mergeVinyl([got(24443294, "Orange Translucent")], []); expect(editionOf(owned()[0])!.col).toBe("Orange Translucent");
  });
});
