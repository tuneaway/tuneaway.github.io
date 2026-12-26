/* Mode découverte : un même artiste sous deux écritures */
import {describe, it, expect} from "vitest";
import {knownArtist, sceneArtists} from "../src/features/discovery/discover";
import {SC as SCENES} from "../src/features/discovery/curation";
import type {Scene} from "../src/features/discovery/types";

describe("mode découverte", () => {
  it("un artiste japonais est reconnu sous ses deux noms ; un inconnu ne l'est pas", () => {
    const list = ([...SCENES.values()] as unknown as Scene[]).flatMap(sceneArtists).filter(a => a.ja); expect(list.length).toBeGreaterThan(5);
    const a = list[0]; expect(knownArtist(a.ja!)?.n).toBe(knownArtist(a.n)?.n);
    expect(knownArtist("Personne de ce nom")).toBeUndefined();
  });
});
