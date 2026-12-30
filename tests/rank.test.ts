import {describe, it, expect} from "vitest";
import {familyFor, genreLike, likeness, rank, webBeats} from "../src/features/search/rank";
import type {CatArtist, CatHits, SearchHit} from "../src/features/atlas/ui-atlas";

const art = (n: string, f: number, ...at: string[]): CatArtist => ({n, f, at: at.map(id => ({kind: "world" as const, id, nom: id}))});
const gen = (id: string, nom: string): SearchHit => ({kind: "world", id, nom, sub: "", acc: "", fam: null});
const hits = (o: Partial<CatHits>): CatHits => ({genres: [], countries: [], artists: [], albums: [], ...o});
const pop = (id: string) => ({connu: 95, moyen: 50, rare: 5} as Record<string, number>)[id] ?? 0;

describe("recherche : le bon résultat d'abord", () => {
  it("ressemblance : nom entier, début en mots entiers, mot pas fini, mot à l'intérieur", () => {
    expect(likeness("Björk", "bjork")).toBe(5); expect(likeness("John Coltrane", "john")).toBe(4); expect(likeness("Johnny Cash", "john")).toBe(3); expect(likeness("Bob Marley & The Wailers", "marley")).toBe(2);
    expect(likeness("Nacha Pop", "po")).toBe(1); expect(likeness("Swedish House Mafia", "house mafia")).toBe(2); expect(likeness("Air", "queen")).toBe(0); expect(likeness("Queen", "")).toBe(0);
  });
  it("à nom semblable, le plus connu ; l'alphabet ne décide plus", () => {
    const R = rank(hits({artists: [art("David Arkenstone", 13), art("David Bowie", 21), art("David Coverdale", 14)]}), "david", pop); expect(R.best).toMatchObject({k: "art", x: {n: "David Bowie"}}); expect(R.artists.map(a => a.n)).toEqual(["David Coverdale", "David Arkenstone"]);
  });
  it("appli dans une autre langue : le nom d'origine du genre trouve aussi", () => {
    const fado = {...gen("moyen", "ファド"), nom0: "Fado"}; expect(rank(hits({artists: [art("Fadoul", 8)], genres: [fado]}), "fado", pop).best).toMatchObject({k: "gen", sure: true}); expect(genreLike(fado, "ファド")).toBe(5); expect(genreLike(gen("rare", "Morna"), "fado")).toBe(0);
  });
  it("une famille, un genre ou un pays nommé en entier passe avant un artiste qui porte ce mot", () => {
    expect(familyFor("jazz")).toBe("jazz"); expect(familyFor("Rock")).toBe("rock"); expect(familyFor("rap")).toBe("hiphop"); expect(familyFor("ja")).toBeNull(); expect(familyFor("queen")).toBeNull();
    expect(rank(hits({artists: [art("Jazz Gillum", 10)], genres: [gen("rare", "Jazz belge"), gen("connu", "Acid jazz")]}), "jazz", pop)).toMatchObject({best: {k: "fam", id: "jazz"}, genresFirst: true, genres: [{id: "connu"}, {id: "rare"}]});
    expect(rank(hits({artists: [art("House of Pain", 17)], genres: [gen("moyen", "House")]}), "house", pop).best).toMatchObject({k: "gen", x: {nom: "House"}});
    expect(rank(hits({artists: [art("Erkin Koray", 17)], genres: [gen("rare", "Kora de Gambie")]}), "kora", pop).best).toMatchObject({k: "gen"});
    expect(rank(hits({countries: [{c: "FR", name: "France", n: 25}], artists: [art("Hot Club De France", 12)]}), "france", pop).best).toMatchObject({k: "cty"});
  });
  it("un genre trouvé seulement par un de ses artistes ne fait pas de bruit quand la liste d'artistes est longue", () => {
    const A = ["a", "b", "c", "d"].map((x, i) => art("John " + x, 10 + i, "moyen")); expect(rank(hits({artists: A, genres: [{...gen("moyen", "Merengue"), who: true}]}), "john", pop).genres).toEqual([]); expect(rank(hits({artists: A, genres: [gen("moyen", "Merengue")]}), "john", pop).genres).toHaveLength(1);
    expect(rank(hits({artists: [art("Orhan Gencebay", 19, "moyen")], genres: [gen("moyen", "Arabesk")]}), "orhan gencebay", pop).genres).toHaveLength(1);
  });
  it("« Partout » : le nom exact gagne s'il est vraiment écouté ; sinon la vedette, seulement devant un artiste peu connu", () => {
    const weak = {k: "art" as const, x: art("Queens of the Stone Age", 20), sure: false}, small = {k: "art" as const, x: art("Niña Pastori", 16), sure: false};
    expect(webBeats(weak, [{n: "Queen", hits: 12}], "queen")!.n).toBe("Queen"); expect(webBeats(weak, [{n: "Queen Latifah", hits: 9}], "queen")).toBeNull();
    expect(webBeats(small, [{n: "NINA", hits: 1}, {n: "Nina Simone", hits: 14}], "nina")!.n).toBe("Nina Simone"); expect(webBeats({k: "fam", id: "jazz", sure: true}, [{n: "Jazz", hits: 20}], "jazz")).toBeNull();
    expect(webBeats(null, [{n: "Sting", hits: 2}], "sting")!.n).toBe("Sting"); expect(webBeats(null, [], "zzz")).toBeNull();
  });
});
