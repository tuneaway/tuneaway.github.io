/* LE MÉLANGEUR, étape 3 : melanges.txt + morceaux trouvés chez Apple → src/data/melanges.ts. node tools/melange/3-ecrire.mjs
   Un mélange part dans l'appli s'il a au moins MIN morceaux ; un même disque n'y est qu'une fois ; les plus parlants (premiers de la liste) d'abord. */
import {existsSync, readFileSync, writeFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {fits, ukey} from "../apple/morceaux.mjs";
import {readYears, yearOf} from "../apple/premiere-annee.mjs";
import {PAIRS} from "./1-apple.mjs";
const at = p => fileURLToPath(new URL(p, import.meta.url)), had = JSON.parse(readFileSync(at("../apple/morceaux.json"), "utf8")), MIN = 4, MAX = 8, no = existsSync(at("retires.txt")) ? new Set(readFileSync(at("retires.txt"), "utf8").split("\n").map(l => l.trim()).filter(Boolean)) : new Set();
const clean = s => String(s).replace(/[|\n`\\]/g, " ").trim(), out = [], thin = []; let n = 0;
for (const p of PAIRS) {
  const seen = new Set(), L = []; for (const s of p.songs) { const r = had[ukey(s.a) + "|" + ukey(s.t)]; if (!r || !fits(r, s) || no.has(`${p.pair} ${s.a} – ${s.t}`) || seen.has(r[0]) || L.length >= MAX) continue; seen.add(r[0]); L.push([r[0], clean(r[1]), yearOf(s, r), r[3], r[4], clean(r[5]), clean(r[6])].join("|")); }
  if (L.length < MIN) { thin.push(p.pair + " " + L.length); continue; } n += L.length; out.push(">" + p.pair + "|" + p.genre, ...L);
}
writeFileSync(at("../../src/data/melanges.ts"), `/* =====================================================================
   LE MÉLANGEUR : de vrais morceaux qui mêlent deux genres (fichier généré par tools/melange/3-ecrire.mjs : ne pas éditer à la main).
   Choisis à la main dans tools/melange/melanges.txt, chaque titre retrouvé chez Apple, sur son disque.
   >genre+genre|nom du mélange (un genre de l'Atlas, ou « =nom ») puis une ligne par morceau : numéro Apple|disque|année|pochette|pays|artiste|morceau
   ===================================================================== */
export const MIXES = \`${out.join("\n")}\`;
`);
/* une année relue qui ne vise aucun morceau = une faute de frappe : elle ne servirait à rien, en silence */
const KNOWN = new Set(PAIRS.flatMap(p => p.songs.map(s => ukey(s.a) + "|" + ukey(s.t)))), lost = readYears().filter(k => !KNOWN.has(k)); if (lost.length) console.log("ANNÉES RELUES SANS MORCEAU", lost.join(" ; "));
console.log("mélanges écrits", out.filter(l => l[0] === ">").length, "morceaux", n, "| trop maigres", thin.length, thin.join(", "));
