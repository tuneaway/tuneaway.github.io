/* L'étiquette « Essai » : jamais sur le vrai site. */
import {expect, it} from "vitest";
import {isTrial, MAIN} from "../src/app/version";
it("le vrai site ne porte aucune étiquette ; /next/ et l'atelier, si", () => {
  for (const p of ["/", "/index.html"]) expect(isTrial(p, false), p).toBe(false);
  for (const p of ["/next/", "/next/index.html"]) expect(isTrial(p, false), p).toBe(true);
  expect(isTrial("/vf-tuneaway/", true)).toBe(true); expect(MAIN).toBe("https://tuneaway.github.io");
});
