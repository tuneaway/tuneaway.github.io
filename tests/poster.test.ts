import {describe, it, expect} from "vitest";
import {drawable} from "../src/shared/poster";
import {wishGrid} from "../src/features/shop/ui-shop";
describe("image de la wishlist", () => {
  it("pochettes Apple et Deezer demandées dans une taille à part (la copie d'affichage ne se dessine pas)", () => {
    expect(drawable("https://is1-ssl.mzstatic.com/image/thumb/a/b.jpg/600x600bb.jpg")).toBe("https://is1-ssl.mzstatic.com/image/thumb/a/b.jpg/480x480bb.jpg");
    expect(drawable("https://cdn-images.dzcdn.net/images/cover/abc/1000x1000-000000-80-0-0.jpg")).toBe("https://cdn-images.dzcdn.net/images/cover/abc/480x480-000000-80-0-0.jpg");
    expect(drawable("https://i.discogs.com/x.jpg")).toBe(null); expect(drawable(null)).toBe(null);
  });
  it("1, 2 ou 3 pochettes par ligne, toujours dans l'image", () => {
    expect([1, 2, 3, 4, 5, 9, 40].map(n => wishGrid(n).cols)).toEqual([1, 2, 3, 2, 3, 3, 3]);
    for (let n = 1; n < 30; n++) { const g = wishGrid(n); expect(2 * g.M + g.cols * g.size + (g.cols - 1) * g.gap).toBeLessThanOrEqual(g.W); expect(g.H).toBeGreaterThan(g.size + 400); }
  });
  it("pochette retrouvée : gardée sur le bon disque, le reste (prix visé, édition) ne bouge pas", async () => {
    const st = await import("../src/core/store"), al = {id: "dg1", t: "Kind Of Blue", a: "Miles Davis", cover: null}; st.toggleWanted(al); st.toggleWanted({id: "2", t: "Autre", a: "X", cover: null}); st.setTarget(al, 25); st.setCover(al, "https://cdn-images.dzcdn.net/a.jpg");
    const w = JSON.parse(localStorage.getItem("ph17:want")!) as {t: string; cover: string | null; target: number}[]; expect(w.find(x => x.t === "Kind Of Blue")).toMatchObject({cover: "https://cdn-images.dzcdn.net/a.jpg", target: 25}); expect(w.find(x => x.t === "Autre")!.cover).toBe(null);
  });
});
