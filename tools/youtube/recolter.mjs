/* Albums qui ont une liste de lecture YouTube dans Wikidata (P4300, données CC0) → brut.json.
   Une demande pour la liste, puis les noms par paquets, une demande à la fois (règles de Wikimedia). */
import {writeFileSync} from "node:fs";
const UA = "MusicApp/1.0 (open data lookup)", out = new Map(), wait = ms => new Promise(r => setTimeout(r, ms));
async function sparql(q) {
  for (let k = 0; k < 5; k++) { let r; try { r = await fetch("https://query.wikidata.org/sparql", {method: "POST", headers: {"User-Agent": UA, Accept: "application/sparql-results+json", "Content-Type": "application/x-www-form-urlencoded"}, body: "query=" + encodeURIComponent(q)}); if (r.ok) return (await r.json()).results.bindings; } catch (e) { /* coupure */ }
    console.log("attente", r && r.status); await wait(1000 * (Number(r && r.headers.get("retry-after")) || 8)); }
  throw new Error("Wikidata ne répond pas");
}
const add = (l, s) => { if (s && !l.includes(s)) l.push(s); }, v = (b, k) => b[k] && b[k].value, qid = b => v(b, "a").split("/").pop();
for (const b of await sparql("SELECT ?a ?p ?am WHERE { ?a wdt:P4300 ?p; wdt:P175 [] OPTIONAL { ?a wdt:P2281 ?am } }")) { const id = qid(b), x = out.get(id) || {q: id, p: [], am: [], t: [], a: [], y: null}; add(x.p, v(b, "p")); add(x.am, v(b, "am")); out.set(id, x); }
console.log("albums", out.size);
const ids = [...out.keys()];
for (let i = 0; i < ids.length; i += 900) {
  const V = "VALUES ?a { " + ids.slice(i, i + 900).map(x => "wd:" + x).join(" ") + " }";
  for (const b of await sparql(`SELECT ?a ?k ?n WHERE { ${V} { ?a rdfs:label ?n BIND("t" AS ?k) } UNION { ?a wdt:P175/rdfs:label ?n BIND("a" AS ?k) } FILTER(lang(?n) IN ("en","fr","mul","ja","es","pt","de")) }`)) add(out.get(qid(b))[v(b, "k")], v(b, "n"));
  for (const b of await sparql(`SELECT ?a (MIN(YEAR(?d)) AS ?y) WHERE { ${V} ?a wdt:P577 ?d } GROUP BY ?a`)) out.get(qid(b)).y = Number(v(b, "y")) || null;
  await wait(400);
}
writeFileSync(new URL("brut.json", import.meta.url), "[\n" + [...out.values()].map(x => JSON.stringify(x)).join(",\n") + "\n]\n");
