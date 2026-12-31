/* =====================================================================
   LA MACHINE À REMONTER LE TEMPS, étape 1 : les chansons les plus connues de chaque année, dans le monde (Wikidata, CC0).
   node tools/temps/1-wikidata.mjs [première] [dernière]   → tools/temps/chansons-brutes.json (reprend où il s'est arrêté)
   Notoriété = nombre de Wikipédias qui ont un article sur la chanson. Une demande par année, deux à la fois au plus, aucune donnée personnelle envoyée.
   ===================================================================== */
import {existsSync, readFileSync, writeFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
const OUT = fileURLToPath(new URL("chansons-brutes.json", import.meta.url)), had = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : {};
const [a = 1940, z = new Date().getFullYear()] = process.argv.slice(2).map(Number), wait = ms => new Promise(r => setTimeout(r, ms));
/* single, chanson, morceau chanté, piste, composition */
const KINDS = ["Q134556", "Q7366", "Q55850593", "Q7302866", "Q105543609"].map(q => "wd:" + q).join(" ");
const ask = y => `SELECT ?s ?t ?p ?pn ?am ?cc ?n ?d WHERE {
  ?s wdt:P577 ?d . FILTER(?d >= "${y}-01-01T00:00:00Z"^^xsd:dateTime && ?d < "${y + 1}-01-01T00:00:00Z"^^xsd:dateTime)
  ?s wikibase:sitelinks ?n . FILTER(?n >= ${y < 1955 || y > 2023 ? 4 : 6})
  VALUES ?k { ${KINDS} } ?s wdt:P31 ?k .
  ?s wdt:P175 ?p . ?s rdfs:label ?t . FILTER(LANG(?t) = "en") ?p rdfs:label ?pn . FILTER(LANG(?pn) = "en")
  OPTIONAL { ?p wdt:P2850 ?am } OPTIONAL { { ?p wdt:P495 ?c } UNION { ?p wdt:P27 ?c } ?c wdt:P297 ?cc }
}`;
async function year(y) {
  for (let k = 0; k < 4; k++) {
    try {
      const r = await fetch("https://query.wikidata.org/sparql?format=json&query=" + encodeURIComponent(ask(y)), {headers: {"User-Agent": "music-discovery-data-build/1.0 (static dataset; one-off)", Accept: "application/sparql-results+json"}, signal: AbortSignal.timeout(70000)});
      if (r.status === 429 || r.status >= 500) { await wait(8000 * (k + 1)); continue; }
      const M = new Map(), q = u => u.split("/").pop();
      for (const b of (await r.json()).results.bindings) {
        const id = q(b.s.value), x = M.get(id) || {id, t: b.t.value, n: +b.n.value, d: b.d.value.slice(0, 10), p: {}}; M.set(id, x); if (b.d.value.slice(0, 10) < x.d) x.d = b.d.value.slice(0, 10);
        const pid = q(b.p.value), p = x.p[pid] = x.p[pid] || {n: b.pn.value, am: [], cc: []}; if (b.am && !p.am.includes(b.am.value)) p.am.push(b.am.value); if (b.cc && !p.cc.includes(b.cc.value)) p.cc.push(b.cc.value);
      }
      return [...M.values()].sort((u, v) => v.n - u.n);
    } catch (e) { console.log(y, e.message); await wait(5000 * (k + 1)); }
  }
  return null;
}
const todo = []; for (let y = a; y <= z; y++) if (!had[y]) todo.push(y); let i = 0;
await Promise.all([0, 1].map(async () => { while (i < todo.length) { const y = todo[i++], L = await year(y); if (L) { had[y] = L; writeFileSync(OUT, JSON.stringify(had)); console.log(y, L.length, L.slice(0, 5).map(x => `${x.t} (${Object.values(x.p).map(p => p.n + " " + p.cc.join("/")).join(", ")}) ${x.n}`).join(" | ").slice(0, 330)); } else console.log(y, "RATÉ"); await wait(1200); } }));
