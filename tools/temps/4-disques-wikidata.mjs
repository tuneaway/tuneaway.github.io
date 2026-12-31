/* REMONTER LE TEMPS, étape 4 : de quoi couvrir le globe de disques, année par année, sans rien inventer (demande de Tao, 31/12 : « pouvoir cliquer partout »).
   Pour chaque artiste vérifié de l'Atlas (numéro Apple), Wikidata (CC0) dit d'où il vient (pays, ville où le groupe s'est formé, sinon ville de naissance)
   et la première sortie de ses albums. node tools/temps/4-disques-wikidata.mjs → origines.json et parutions.json (reprend où il s'était arrêté) */
import {createServer} from "vite"; import {existsSync, readFileSync, writeFileSync} from "node:fs"; import {fileURLToPath} from "node:url";
const at = p => fileURLToPath(new URL(p, import.meta.url)), json = p => existsSync(at(p)) ? JSON.parse(readFileSync(at(p), "utf8")) : {}, W = ms => new Promise(r => setTimeout(r, ms));
const s = await createServer({configFile: false, server: {middlewareMode: true, hmr: false, ws: false}, appType: "custom", logLevel: "error", optimizeDeps: {noDiscovery: true}});
const {WORLD_ARTISTS} = await s.ssrLoadModule("/src/data/mondial-artistes.ts"), {SCENE_AM} = await s.ssrLoadModule("/src/data/scenes-apple.ts"); await s.close();
const ids = [...new Set([...[...WORLD_ARTISTS.values()].flat().map(a => a.am), ...SCENE_AM.values()].filter(Boolean).map(String))], N = 70;
async function sparql(q) {
  for (let k = 0; k < 5; k++) {
    const r = await fetch("https://query.wikidata.org/sparql", {method: "POST", headers: {accept: "application/sparql-results+json", "content-type": "application/x-www-form-urlencoded", "user-agent": "genre-lineage-tool/1.0 (educational, sequential requests)"}, body: new URLSearchParams({query: q})}).catch(() => null);
    if (r?.ok) { const j = await r.json().catch(() => null); if (j) return j.results.bindings; } await W((+(r?.headers.get("retry-after") || 0) || 12 * (k + 1)) * 1000);
  }
  return null;
}
const HOME = l => `SELECT ?am ?iso ?fc ?fi ?bc ?bi WHERE { VALUES ?am { ${l} } ?a wdt:P2850 ?am . OPTIONAL { ?a wdt:P495|wdt:P27 ?c . ?c wdt:P297 ?iso } OPTIONAL { ?a wdt:P740 ?f . ?f wdt:P625 ?fc . OPTIONAL { ?f wdt:P17/wdt:P297 ?fi } } OPTIONAL { ?a wdt:P19 ?b . ?b wdt:P625 ?bc . OPTIONAL { ?b wdt:P17/wdt:P297 ?bi } } }`;
const DISCS = l => `SELECT ?am ?d ?n (MIN(YEAR(?when)) AS ?y) (GROUP_CONCAT(DISTINCT ?t; separator="¦") AS ?ts) WHERE { VALUES ?am { ${l} } ?a wdt:P2850 ?am . ?d wdt:P175 ?a ; wdt:P577 ?when ; wikibase:sitelinks ?n ; wdt:P31 ?k . VALUES ?k { wd:Q482994 wd:Q208569 wd:Q169930 } FILTER(?n > 0) { ?d wdt:P1476 ?t } UNION { ?d rdfs:label ?t . FILTER(LANG(?t) IN ("en","fr","ja","es","pt")) } } GROUP BY ?am ?d ?n`;
const pt = v => { const m = /Point\(([-\d.]+) ([-\d.]+)\)/.exec(v || ""); return m ? [+(+m[1]).toFixed(2), +(+m[2]).toFixed(2)] : null; };
async function run(file, make, read) {
  const out = json(file), todo = ids.filter(x => !(x in out)); console.log(file, ids.length, "artistes,", todo.length, "à demander"); let bad = 0;
  for (let i = 0; i < todo.length; i += N) {
    const part = todo.slice(i, i + N), rows = await sparql(make(part.map(x => JSON.stringify(x)).join(" "))); if (!rows) { if (++bad > 4) break; continue; }
    const by = {}; for (const b of rows) (by[b.am.value] ??= []).push(Object.fromEntries(Object.entries(b).map(([k, v]) => [k, v.value]))); for (const x of part) out[x] = read(by[x] || []); writeFileSync(at(file), JSON.stringify(out)); process.stdout.write("."); await W(900);
  }
  console.log("\n" + file, Object.values(out).filter(x => x && (x.length || x.c)).length, "avec une réponse");
}
const HOMES = L => { const c = [...new Set(L.map(r => r.iso).filter(Boolean))], f = L.find(r => r.fc && (!r.fi || !c.length || c.includes(r.fi))), b = L.find(r => r.bc && r.bi && (c.length ? c.includes(r.bi) : true)); return {c, ll: pt(f?.fc || b?.bc), at: f?.fi || b?.bi || null}; };
await Promise.all([run("origines.json", HOME, HOMES), run("parutions.json", DISCS, L => L.map(r => [+r.y, +r.n, ...r.ts.split("¦")]).sort((a, b) => b[1] - a[1]))]);
process.exit(0);
