/* Ajoute à chaque artiste vérifié sa notoriété : un seul caractère (base 36) = log2 du nombre de fans Deezer, arrondi ; suivi de « * » si c'est une PÉPITE :
   moins de 1 000 fans, un numéro Apple (on peut l'écouter), et moins de 8 Wikipédias qui en parlent (langues.json, compté dans Wikidata) : un nom connu dont Deezer
   a deux profils n'en est jamais une, et sans ce deuxième compte on ne dit rien.
   Lit tools/mondial/popularite-cache.json (déjà récolté par popularite.mjs : aucune requête ici) et réécrit la 5e case de src/data/mondial-artistes.ts.
   À relancer après verifier-artistes.mjs puis popularite.mjs :  node tools/mondial/notoriete.mjs */
import {readFileSync, writeFileSync} from "node:fs"; import {fileURLToPath} from "node:url"; import path from "node:path";
const ICI = path.dirname(fileURLToPath(import.meta.url)), F = path.join(ICI, "../../src/data/mondial-artistes.ts"), fans = JSON.parse(readFileSync(path.join(ICI, "popularite-cache.json"), "utf8")).fans;
const src = readFileSync(F, "utf8"), [avant, reste] = src.split("const RAW = `\n"), fin = reste.indexOf("\n`;"), lignes = reste.slice(0, fin).split("\n"); let sans = 0, n = 0;
const niveau = f => Math.round(Math.log2(f + 1)).toString(36), cle = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, "");
const langues = JSON.parse(readFileSync(path.join(ICI, "langues.json"), "utf8")), plus = new Map(); let pepites = 0;
/* le même nom à deux endroits : son profil le plus suivi compte pour les deux */
for (const l of lignes) for (const a of l.slice(l.indexOf("|") + 1).split(";")) { const c = a.split(","), k = cle(c[0]); plus.set(k, Math.max(plus.get(k) ?? 0, fans[c[1]] ?? 1e9)); }
const pepite = c => { const k = cle(c[0]), ok = !!c[2] && plus.get(k) < 1000 && langues[k] < 8; if (ok) pepites++; return ok ? "*" : ""; };
const neuf = lignes.map(l => { const i = l.indexOf("|"); return l.slice(0, i + 1) + l.slice(i + 1).split(";").map(a => { const c = a.split(","), v = fans[c[1]]; n++; if (v == null) sans++; return [c[0], c[1], c[2] || "", c[3] || "", v == null ? "" : niveau(v) + pepite(c)].join(","); }).join(";"); });
writeFileSync(F, avant + "const RAW = `\n" + neuf.join("\n") + reste.slice(fin)); console.log(n + " places, " + sans + " sans mesure, " + pepites + " pépites");
