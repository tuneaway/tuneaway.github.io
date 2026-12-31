/* LES NOMS DES ÉLÉMENTS : chaque écran a sa feuille, chargée quand on l'ouvre. Si deux écrans donnent le même nom à deux choses différentes,
   ouvrir l'un abîme l'autre. Vu le 31/12 : la ligne des minutes de la Platine et « Remonter le temps » s'appelaient toutes les deux « tm »
   (le bouton « retour » restait coincé sur la Platine) ; « Mes vinyles » et la pochette du mini-lecteur, « mv ». */
import {readFileSync, readdirSync, statSync} from "node:fs";
import {join, sep} from "node:path";
import {describe, expect, it} from "vitest";
import {LAYERS} from "../src/app/back";

const walk = (d: string): string[] => readdirSync(d).flatMap(n => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk("src"), css = files.filter(f => f.endsWith(".css")), short = (f: string) => f.split(sep).slice(-2).join("/");
/** pour chaque feuille : les noms qu'elle habille partout (.x{…}), et ceux qu'elle habille à l'intérieur d'autre chose (.y .x{…}) */
const everywhere = new Map<string, Set<string>>(), inside = new Map<string, Set<string>>();
const add = (M: Map<string, Set<string>>, c: string, f: string) => { if (!M.has(c)) M.set(c, new Set()); M.get(c)!.add(short(f)); };
for (const f of css) for (const m of readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/(^|[{};])\s*([^{};@]+)\{/g)) for (const sel of m[2].split(/,(?![^(]*\))/)) {
  const s = sel.trim(), names = [...s.matchAll(/\.([\w-]+)/g)].map(x => x[1]);
  if (/^\.[\w-]+$/.test(s)) add(everywhere, names[0], f); else names.slice(/^\.[\w-]+(\s|>|\+|~)/.test(s) || /^\.[\w-]+\./.test(s) ? 1 : 0).forEach(c => add(inside, c, f));
}
/** de vraies pièces communes : même nom, même chose, réglée un peu autrement chez l'autre */
const COMMON = new Set(`a-decs a-dock a-top atlas bac-title daybadge imp-go write ac-hear acard as-reviews avatar co-ways crow dgsattr eg-acts eg-seg gholder gs-back gs-dot gs-in gs-res gs-row gs-sec gs-wait gs-web gs-websec hb hlist hmain hrow inst-steps
  legal ln-top lplay lrow lw musee pfield pp pstats quiz ra-body ra-cov ra-d ra-foot ra-g ra-gap ra-h ra-line ra-play ra-short ra-top ra-tx rc-img rc-map rega rg-base rg-disc rg-label rg-sheen scene shelf shelf-all sq-hear tq tq-bars ttlab ttth wg-arts`.split(/\s+/));

describe("les noms des éléments", () => {
  it("deux écrans ne donnent pas le même nom à deux choses différentes", () => {
    const twice = [...everywhere].flatMap(([c, A]) => COMMON.has(c) ? [] : [...A].filter(f => f.startsWith("features") || !/^(design|shared)\//.test(f)).flatMap(f => [...(inside.get(c) || [])].filter(g => g !== f).map(g => `.${c} : ${f} et ${g}`)));
    expect(twice).toEqual([]);
  });
  it("un nom de plein écran n'existe que dans son écran", () => {
    /* « retour » et Échap cherchent ces noms : employés ailleurs, ils retiendraient la personne sur une page ordinaire */
    const ts = files.filter(f => f.endsWith(".ts") && !f.includes(sep + "data" + sep) && !f.includes(sep + "i18n" + sep));
    const names = [...LAYERS.matchAll(/\.([\w-]+)(?=,|$)/g)].map(m => m[1]).filter(n => n !== "on"); expect(names).toContain("rtm");
    for (const n of names) { const where = ts.filter(f => new RegExp(`el\\("[a-z]+", "${n}[" ]`).test(readFileSync(f, "utf8"))).map(short); expect([n, where.length <= 1 ? "" : where.join(" ")]).toEqual([n, ""]); }
  });
});
