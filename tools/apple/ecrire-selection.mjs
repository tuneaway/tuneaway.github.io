/* selection.json → src/data/selection-apple.ts (à relancer après selection.mjs).
   MAIN = trouvés à la main le 26/12/2026 (titre écrit autrement chez Apple) ; FAUX = mauvaises correspondances relues et écartées
   (homonyme, simple au lieu de l'album, remix, compilation). node tools/apple/ecrire-selection.mjs */
import {createServer} from "vite"; import {readFileSync, writeFileSync} from "node:fs";
const IN = new URL("selection.json", import.meta.url), db = JSON.parse(readFileSync(IN, "utf8"));
const MAIN = {"Junior Murvin|Police and Thieves": 1443279502, "Justice|†": 259751732, "Sérgio Mendes & Brasil '66|Herb Alpert Presents Sergio Mendes & Brasil '66": 1440847098, "Ebo Taylor|Love and Death": 391504410, "Getatchew Mekurya|Éthiopiques, Vol. 14: Negus of Ethiopian Sax": 78952714};
const FAUX = ["Toshiki Kadomatsu|After 5 Clash", "Selda Bağcan|Selda", "King Sunny Adé|Juju Music"];
const v = await createServer({server: {middlewareMode: true, hmr: false, ws: false}, appType: "custom", logLevel: "error", optimizeDeps: {noDiscovery: true}});
const {SCENES10} = await v.ssrLoadModule("/src/features/discovery/curation.js"), {ukey} = await v.ssrLoadModule("/src/core/util"); await v.close();
const k = s => { const i = s.indexOf("|"); return ukey(s.slice(0, i)) + "|" + ukey(s.slice(i + 1)); }, items = SCENES10.flatMap(s => s.items), all = new Set(items.map(it => k(it.a + "|" + it.t)));
for (const s of [...Object.keys(MAIN), ...FAUX]) if (!all.has(k(s))) throw new Error("pas dans la Sélection : " + s);
FAUX.forEach(s => delete db[k(s)]);
const want = Object.entries(MAIN).filter(([s, id]) => (db[k(s)] || {}).id !== id);
if (want.length) { const d = await (await fetch("https://itunes.apple.com/lookup?country=FR&id=" + want.map(x => x[1]).join(","))).json(); for (const [s, id] of want) { const r = d.results.find(x => x.collectionId === id); if (!r) throw new Error("introuvable : " + s); db[k(s)] = {id, cc: "FR", cover: r.artworkUrl100.replace(/^https:\/\/is\d-ssl\.mzstatic\.com\/image\/thumb\//, "").replace(/\/100x100bb\..*$/, ""), t: r.collectionName, a: r.artistName}; } }
writeFileSync(IN, JSON.stringify(db));
const L = [...all].map(x => { const r = db[x]; return x + (r ? `|${r.id}|${r.cc}|${r.cover}` : ""); });
writeFileSync(new URL("../../src/data/selection-apple.ts", import.meta.url), `/* =====================================================================
   LA SÉLECTION CHEZ APPLE : numéro et pochette préparés à l'avance (généré par tools/apple/ecrire-selection.mjs : ne pas éditer à la main).
   L'avion, le défi du jour et le disque du jour n'ont donc rien à chercher. null = pas chez Apple (relevé le 26/12/2026) : rien n'est demandé.
   Format : artiste|titre|numéro|catalogue|pochette
   ===================================================================== */
const RAW = \`
${L.join("\n")}
\`;
export interface AppleRecord { id: number; cc: string; cover: string }
export const SELECTION_APPLE: Map<string, AppleRecord | null> = new Map(RAW.trim().split("\\n").map(l => { const [a, t, id, cc, p] = l.split("|"); return [a + "|" + t, id ? {id: +id, cc, cover: "https://is1-ssl.mzstatic.com/image/thumb/" + p + "/600x600bb.jpg"} : null]; }));
`);
console.log(L.length, "disques,", L.filter(x => x.split("|").length > 2).length, "chez Apple ; doublon de clé vide :", L.filter(x => /^\||\|\|/.test(x)));
