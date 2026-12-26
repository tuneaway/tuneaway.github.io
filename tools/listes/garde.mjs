/* Garde-fou du robot listes.yml : node garde.mjs AVANT APRÈS (dossiers « public ») → refuse si une liste a rétréci */
import {readdirSync, readFileSync} from "node:fs";
const [a, b] = process.argv.slice(2), count = d => { let f = 0, n = 0; for (const x of readdirSync(d)) { f++; for (const v of Object.values(JSON.parse(readFileSync(d + "/" + x, "utf8")))) n += v.length; } return [f, n]; };
let ok = true; for (const k of ["bac", "yt"]) { const [f0, n0] = count(a + "/" + k), [f1, n1] = count(b + "/" + k); console.log(k, "fichiers", f0, "→", f1, "· disques", n0, "→", n1); if (f1 < f0 * .99 || n1 < n0 * .97) { console.log("REFUS : la liste", k, "a rétréci"); ok = false; } }
process.exit(ok ? 0 : 1);
