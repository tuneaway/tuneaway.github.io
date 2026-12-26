/* numeros.json → 3e colonne (numéro Apple) de src/data/mondial-artistes.ts. Ne touche jamais un numéro déjà présent. node tools/apple/ecrire.mjs */
import {readFileSync, writeFileSync} from "node:fs";
const F = new URL("../../src/data/mondial-artistes.ts", import.meta.url), db = JSON.parse(readFileSync(new URL("numeros.json", import.meta.url), "utf8"));
const raw = readFileSync(F, "utf8"), i0 = raw.indexOf("RAW = `") + 7, i1 = raw.indexOf("`", i0);
let add = 0, tot = 0, all = 0, vides = [];
const body = raw.slice(i0, i1).split("\n").map(l => {
  const i = l.indexOf("|"); if (i < 0) return l; let ok = 0;
  const out = l.slice(i + 1).split(";").map(x => { const p = x.split(","); if (!p[0] || !p[1]) return x; all++; if (!p[2]) { const r = db[p[1]]; if (r && r.am && /^\d+$/.test(r.am)) { p[2] = r.am; add++; } } if (p[2]) { tot++; ok++; } return p.join(","); });
  if (!ok) vides.push(l.slice(0, i)); return l.slice(0, i + 1) + out.join(";");
}).join("\n");
writeFileSync(F, raw.slice(0, i0) + body + raw.slice(i1));
console.log("ajoutés", add, "· avec numéro", tot, "/", all, "· genres sans aucun", vides.length);
