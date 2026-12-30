/* =====================================================================
   LE NUMÉRO APPLE DES ARTISTES DES DIX SCÈNES → src/data/scenes-apple.ts (30/12/2026).
   Les dix scènes signées ne connaissent leurs artistes que par leur nom. Leur numéro est retrouvé par leurs propres disques
   (public/bac/<scène>.json) : jamais une recherche par nom, donc aucun homonyme. Il faut que le disque soit signé exactement de ce nom.
   node tools/apple/scenes.mjs      (trois ou quatre questions à Apple)
   ===================================================================== */
import {createServer} from "vite";
import {readFileSync, writeFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
const root = fileURLToPath(new URL("../../", import.meta.url)), mem = new Map(); globalThis.localStorage = {getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k), key: i => [...mem.keys()][i] ?? null, get length() { return mem.size; }};
const vite = await createServer({root, configFile: false, server: {middlewareMode: true, watch: null, hmr: false, ws: false}, appType: "custom", logLevel: "error", optimizeDeps: {noDiscovery: true}});
const {ARTISTS} = await vite.ssrLoadModule("/src/data/artists.js"), {ukey} = await vite.ssrLoadModule("/src/core/util.ts"), wait = ms => new Promise(r => setTimeout(r, ms));
const bac = new Map(), file = g => { if (!bac.has(g)) bac.set(g, JSON.parse(readFileSync(root + "public/bac/" + g + ".json", "utf8"))); return bac.get(g); };
const L = ARTISTS.map(a => ({n: a.n, ja: a.ja, g: a.g, ids: (file(a.g)[ukey(a.n)] || []).filter(r => !r[6] || ukey(r[6]) === ukey(a.n) || a.ja && ukey(r[6]) === ukey(a.ja)).map(r => r[0]).slice(0, 4)})), all = [...new Set(L.flatMap(a => a.ids))], own = new Map();
console.log(ARTISTS.length, "artistes,", L.filter(a => !a.ids.length).length, "sans disque,", all.length, "disques à demander");
for (const cc of ["FR", "JP"]) for (let left = all.filter(i => !own.has(i)), i = 0; i < left.length; i += 180) {
  const r = await fetch("https://itunes.apple.com/lookup?id=" + left.slice(i, i + 180).join(",") + "&country=" + cc, {signal: AbortSignal.timeout(40000)}); if (!r.ok) throw new Error("Apple " + r.status);
  (await r.json()).results.forEach(x => { if (x.collectionId && x.artistId) own.set(x.collectionId, {am: x.artistId, n: x.artistName}); }); await wait(4600);
}
const out = [], miss = [];
for (const a of L) { const names = [a.n, a.ja].filter(Boolean).map(ukey), votes = new Map(); a.ids.forEach(i => { const o = own.get(i); if (o && names.includes(ukey(o.n))) votes.set(o.am, (votes.get(o.am) || 0) + 1); }); const best = [...votes].sort((x, y) => y[1] - x[1])[0]; if (best) out.push(ukey(a.n) + "|" + best[0]); else miss.push(a.n + " (" + a.g + ")"); }
writeFileSync(root + "src/data/scenes-apple.ts", `/* Le numéro Apple des artistes des dix scènes (généré par tools/apple/scenes.mjs : ne pas éditer à la main). Format : artiste|numéro */
const RAW = \`${[...new Set(out)].sort().join(" ")}\`;
export const SCENE_AM = new Map<string, number>(RAW.split(" ").map(x => { const [n, am] = x.split("|"); return [n, +am] as [string, number]; }));
`);
console.log(out.length, "numéros écrits ; sans numéro :", miss.join(", ") || "aucun"); await vite.close(); process.exit(0);
