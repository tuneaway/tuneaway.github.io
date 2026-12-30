/* NOTORIÉTÉ DES ALBUMS : pour chaque artiste vérifié de l'Atlas (numéro Apple), ses albums connus de Wikidata (CC0) et le nombre de Wikipédias qui en parlent.
   Sert à montrer d'abord les disques essentiels d'un genre. node tools/racines/notoriete.mjs → notoriete.json (reprend où il s'était arrêté)
   puis « … notoriete.mjs dz » : les artistes restés sans réponse, retrouvés cette fois par leur numéro Deezer */
import {createServer} from "vite"; import {existsSync, readFileSync, writeFileSync} from "node:fs";
const s = await createServer({configFile: false, server: {middlewareMode: true, hmr: false, ws: false}, appType: "custom", logLevel: "error", optimizeDeps: {noDiscovery: true}});
const a = await s.ssrLoadModule("/src/data/mondial-artistes.ts"), c = await s.ssrLoadModule("/src/data/artists.js"); await s.close();
const ids = new Set(); for (const L of a.WORLD_ARTISTS.values()) for (const x of L) if (x.am) ids.add(String(x.am)); const flat = v => Array.isArray(v) ? v.forEach(flat) : v && typeof v === "object" ? (v.am && ids.add(String(v.am)), Object.values(v).forEach(flat)) : 0; Object.values(c).forEach(flat);
const f = "tools/racines/notoriete.json", out = existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : {}, W = ms => new Promise(r => setTimeout(r, ms));
const DZ = process.argv[2] === "dz", dz = new Map(); if (DZ) for (const L of a.WORLD_ARTISTS.values()) for (const x of L) if (x.am && x.dz) dz.set(String(x.am), String(x.dz));
const fd = f.replace(".json", "-dz.json"), done = DZ && existsSync(fd) ? new Set(JSON.parse(readFileSync(fd, "utf8"))) : new Set();
const todo = [...ids].filter(x => DZ ? out[x] && !out[x].length && dz.has(x) && !done.has(x) : !out[x]); console.log(ids.size + " artistes, " + todo.length + " à demander");
const N = 80; let bad = 0;
for (let i = 0; i < todo.length; i += N) {
  const part = todo.slice(i, i + N), q = `SELECT ?am ?t ?n WHERE { VALUES ?am { ${part.map(x => JSON.stringify(DZ ? dz.get(x) : x)).join(" ")} } ?a wdt:${DZ ? "P2722" : "P2850"} ?am . ?d wdt:P175 ?a ; wikibase:sitelinks ?n ; wdt:P31 ?k . VALUES ?k { wd:Q482994 wd:Q208569 wd:Q169930 } FILTER(?n > 1) ?d rdfs:label ?t . FILTER(LANG(?t) IN ("en","ja")) }`;
  let j = null; for (let k = 0; k < 4 && !j; k++) { const r = await fetch("https://query.wikidata.org/sparql", {method: "POST", headers: {accept: "application/sparql-results+json", "content-type": "application/x-www-form-urlencoded", "user-agent": "genre-lineage-tool/1.0 (educational, sequential requests)"}, body: new URLSearchParams({query: q})}).catch(() => null); if (r?.ok) { j = await r.json().catch(() => null); if (j) break; } const w = +(r?.headers.get("retry-after") || 0) || 15 * (k + 1); console.log("attente " + w + " s (" + (r ? r.status : "réseau") + ")"); await W(w * 1000); }
  if (!j) { if (++bad > 3) break; continue; }
  const by = {}; for (const b of j.results.bindings) (by[b.am.value] ??= new Map()).set(b.t.value, Math.max(+b.n.value, by[b.am.value].get(b.t.value) || 0));
  for (const x of part) { const k = DZ ? dz.get(x) : x; done.add(x); out[x] = by[k] ? [...by[k]].sort((p, r) => r[1] - p[1]).slice(0, 24) : []; } writeFileSync(f, JSON.stringify(out)); if (DZ) writeFileSync(fd, JSON.stringify([...done])); process.stdout.write("."); await W(1500);
}
console.log("\n" + Object.values(out).filter(x => x.length).length + " artistes avec des albums connus");
