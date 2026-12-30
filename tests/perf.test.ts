import {describe, it, expect} from "vitest";
import {readFileSync, readdirSync} from "node:fs";
import {join} from "node:path";

/* Fluidité (60 → 120 images/s sur iPhone ProMotion) : les animations qui tournent en continu doivent rester
   sur le chemin de la carte graphique (transform, opacity) — sinon le téléphone repeint la page à chaque image. */
const files = ["src/design/style.css", ...readdirSync("src/features").flatMap(d => {
  try { return readdirSync(join("src/features", d)).filter(f => f.endsWith(".css")).map(f => join("src/features", d, f)); } catch { return []; }
})];
const css = files.map(f => readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "")).join("\n");

describe("animations fluides (carte graphique)", () => {
  it("aucune image clé n'anime une propriété qui oblige à repeindre (fond, taille, position, ombre)", () => {
    const frames = css.match(/@keyframes [\w-]+\{(?:[^{}]*\{[^}]*\})+\}/g) || [];
    expect(frames.length).toBeGreaterThan(3);
    for (const k of frames) expect(k).not.toMatch(/background|width:|height:|top:|left:|box-shadow|filter/);
  });

  it("pas de mode de fusion (mix-blend-mode) au-dessus d'un élément qui bouge", () => {
    expect(css).not.toMatch(/mix-blend-mode:(?!normal)/);
  });

  it("aucune règle « si la page contient… » (:has) ne vise ce qui est DEDANS : le navigateur revérifierait des centaines d'éléments à chaque appui", () => {
    const all = readdirSync("src/design").filter(f => f.endsWith(".css")).map(f => readFileSync(join("src/design", f), "utf8")).join("\n").replace(/\/\*[\s\S]*?\*\//g, "") + css, bad: string[] = [];
    for (const m of all.matchAll(/([^{},;]*):has\(/g)) { let i = m.index! + m[0].length, n = 1; while (n && i < all.length) { const c = all[i++]; n += c === "(" ? 1 : c === ")" ? -1 : 0; } const after = /^[^{,]*/.exec(all.slice(i))![0].replace(/:has\(.*\)/, "").trim(); if (/[\s>+~]/.test(after) || /^(html|body)\b/.test(m[1].trim())) bad.push(m[0] + "…" + after); }
    expect(bad).toEqual([]);
  });

  it("un état posé par le code ne reprend jamais le nom d'un habillage général (.big, .pill, .ghost…) : le bloc deviendrait un bouton", () => {
    const own = readFileSync("src/design/style.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, ""), names = new Set([...own.matchAll(/(?:^|[},])\s*\.([a-z][a-z-]*)\{/g)].map(m => m[1])), bad: string[] = [];
    const walk = (d: string) => readdirSync(d, {withFileTypes: true}).forEach(f => { const p = join(d, f.name); if (f.isDirectory()) walk(p); else if (/\.(ts|js)$/.test(f.name)) for (const m of readFileSync(p, "utf8").matchAll(/classList\.(?:add|toggle)\("([a-z-]+)"/g)) if (names.has(m[1]) && m[1] !== "roll" /* le compteur de la loupe : un état, son seul usage */) bad.push(p + " : " + m[1]); });
    walk("src/features"); walk("src/shared"); walk("src/app");
    expect(names.has("big")).toBe(true); expect(bad).toEqual([]);
  });

  it("le bras de la platine tourne en bloc (élément <svg>), pas à l'intérieur du dessin", () => {
    expect(css).toMatch(/\.rega>\.rg-arm\{[^}]*transform:rotate\(var\(--arm\)\)/);
    expect(css).not.toMatch(/\.rg-armg\{[^}]*transform:rotate/);
  });
});
