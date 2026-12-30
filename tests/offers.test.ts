import {describe, it, expect} from "vitest";
import {kinds, nextToAsk, cheapest, traits, flat, place} from "../src/features/shop/offers";
import {classify, type Edition, type Price} from "../src/services/discogs";

const E = (id: number, y: number, fmt: string, c = "Europe"): Edition => ({id, y, c, label: "L", catno: "", fmt, t: "T"});
const LIST = classify([E(1, 2001, "LP, Album, Stereo"), E(2, 2001, "LP, Album"), E(3, 2014, "LP, Album, Reissue, Repress"), E(4, 2023, "LP, Album, Reissue, Stereo"), E(5, 2024, "LP, Album, Limited Edition, Reissue"), E(6, 2025, "LP, Unofficial Release, Reissue")]);

describe("ce qu'on veut savoir avant d'acheter", () => {
  const ks = kinds(LIST);
  it("par sorte, dans l'ordre du temps ; le non officiel en dernier", () => { expect(ks.map(k => [k.id, k.list.map(v => v.id)])).toEqual([["orig", [1, 2]], ["reis", [3, 4, 6]], ["coll", [5]]]); });
  it("les prix : le mien, un par sorte, puis la sorte ouverte ; un non officiel seulement s'il ne reste rien d'autre", () => {
    const asked = new Set<number>(), order: number[] = []; for (let v; (v = nextToAsk(ks, "orig", asked, 3));) { asked.add(v.id); order.push(v.id); }
    expect(order[0]).toBe(3); expect(new Set(order.slice(0, 3)).size).toBe(3); expect(order.slice(1, 3).sort()).toEqual([1, 5]); expect(order).toHaveLength(6); expect(order[5]).toBe(6);
    const two = new Set<number>(), o2: number[] = []; for (let v; (v = nextToAsk(ks, "reis", two)) && o2.length < 4;) { two.add(v.id); o2.push(v.id); } expect(o2[0]).toBe(4); expect(o2[3]).toBe(3);   // la réédition la plus récente, puis la suivante de la sorte ouverte
  });
  it("le moins cher : jamais un pressage non officiel, jamais un disque que personne ne vend", () => {
    const known = new Map<number, Price>([[6, {low: 5, n: 9}], [3, {low: 8, n: 0}], [1, {low: 40, n: 2}], [4, {low: 21.5, n: 30}], [5, {low: null, n: 0, blocked: true}]]);
    expect(cheapest(LIST, known)!.v.id).toBe(4); expect(cheapest(ks[2].list, known)).toBeNull(); expect(cheapest(LIST, new Map())).toBeNull();
  });
  it("ce qui la distingue, un prix rond sans centimes, le pays dans la langue", () => {
    expect(traits({fmt: "LP, Album, Reissue, 180 Gram, Gatefold"})).toEqual(["180 g", "Gatefold"]); expect(traits({fmt: "LP, Album, Stereo"})).toEqual([]);
    expect(flat("89,00 €")).toBe("89 €"); expect(flat("€89.00")).toBe("€89"); expect(flat("27,50 €")).toBe("27,50 €"); expect(flat("1 200,00 €")).toBe("1 200 €");
    expect(place("Japan")).toBe("Japon"); expect(place("UK")).toBe("Royaume-Uni"); expect(place("Europe")).toBe("Europe"); expect(place("USA & Europe")).toBe("USA & Europe");
  });
});
