/* REMONTER LE TEMPS, étape 3 : verifiees.json → src/data/annees.ts. node tools/temps/3-ecrire.mjs   (au plus 14 chansons par année, 4 par pays) */
import {existsSync, readFileSync, writeFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
const at = p => fileURLToPath(new URL(p, import.meta.url)), L = JSON.parse(readFileSync(at("verifiees.json"), "utf8")), MAX = 14, SAME = 4, clean = s => String(s).replace(/[|\n`\\]/g, " ").trim();
const no = existsSync(at("retires.txt")) ? new Set(readFileSync(at("retires.txt"), "utf8").split("\n").map(l => l.trim()).filter(Boolean)) : new Set(), by = new Map(); let n = 0;
for (const x of L) { if (no.has(`${x.y} ${x.a} – ${x.t}`)) continue; const l = by.get(x.y) || []; by.set(x.y, l); if (l.length < MAX && l.filter(o => o.cc === x.cc).length < SAME) l.push(x); }
const out = [...by].sort((a, b) => a[0] - b[0]).map(([y, l]) => { n += l.length; return [">" + y, ...l.map(x => [x.cc === "GB" ? "UK" : x.cc, x.r[0], clean(x.r[1]), x.y, x.r[3], x.r[4], clean(x.r[5]), clean(x.r[6])].join("|"))].join("\n"); });
writeFileSync(at("../../src/data/annees.ts"), `/* =====================================================================
   REMONTER LE TEMPS : ce que chaque pays écoutait, année par année (fichier généré par tools/temps/3-ecrire.mjs : ne pas éditer à la main).
   Choisies à la main dans tools/temps/annees.txt ; titre retrouvé chez Apple, année contrôlée avec Apple, Wikidata ou MusicBrainz.
   >année puis une ligne par chanson : pays|numéro Apple|disque|année|pochette|boutique|artiste|morceau
   ===================================================================== */
export const YEARS = \`${out.join("\n")}\`;
`);
const thin = [...by].filter(([, l]) => l.length < 7).map(([y, l]) => y + ":" + l.length); console.log("années", by.size, "chansons", n, "| maigres (< 7) :", thin.join(" "), "| pays différents", new Set([...by.values()].flat().map(x => x.cc)).size);
