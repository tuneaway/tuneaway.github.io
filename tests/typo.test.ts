import {describe, it, expect} from "vitest";
import {tidy, tidyText} from "../src/shared/typo";

const NB = "\u00a0";
describe("ponctuation jamais seule au bord d'une ligne", () => {
  it("rend insécables l'espace devant : ; ? ! » et celui après «", () => {
    expect(tidyText("touche le cœur à gauche de « Précédent » : le morceau arrive ici.")).toBe(`touche le cœur à gauche de «${NB}Précédent${NB}»${NB}: le morceau arrive ici.`);
    expect(tidyText("Déjà un compte ? Se connecter")).toBe(`Déjà un compte${NB}? Se connecter`);
  });
  it("garde ensemble le verbe et son pronom", () => {
    expect(tidyText("Comment veux-tu écouter ?")).toBe(`Comment veux-\u2060tu écouter${NB}?`); expect(tidyText("Connecte-toi")).toBe("Connecte-\u2060toi"); expect(tidyText(tidyText("veux-tu"))).toBe(tidyText("veux-tu"));
  });
  it("laisse le reste exactement comme il est", () => {
    for (const s of ["12:30", "Blur : 13".replace(" :", ":"), "https://exemple.fr/?a=1", "Curieux · 1971", "What's Going On?", "a :b", "Hip-hop", "Add-ons", "peut-être", "Franco-Ontarien"]) expect(tidyText(s)).toBe(s);
  });
  it("passe sur tout ce qui arrive, sauf un texte en cours d'écriture", () => {
    const d = document.createElement("div"); d.innerHTML = "<p>Vide ? <b>Non !</b></p><textarea>Vide ?</textarea>"; tidy(d);
    expect(d.querySelector("p")!.textContent).toBe(`Vide${NB}? Non${NB}!`); expect(d.querySelector("textarea")!.textContent).toBe("Vide ?");
  });
});
