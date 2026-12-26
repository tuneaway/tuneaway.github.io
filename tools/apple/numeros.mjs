/* NUMÉROS APPLE des artistes de l'Atlas (26/12/2026 : Apple remplace Deezer dans l'appli).
   Deux sources sûres, jamais un homonyme :
   1) Wikidata : la fiche qui porte le numéro déjà vérifié de l'artiste porte aussi son numéro Apple (P2850) ;
   2) recherche Apple (France) : même nom EXACT et au moins un titre d'album commun avec la discographie déjà vérifiée.
   Reprend où il s'est arrêté (numeros.json). Une demande Apple toutes les 3,4 s.
   Noms d'origine (崔健 pour Cui Jian) : ceux de la même fiche Wikidata (noms.json, étape « noms »).
   node tools/apple/numeros.mjs wikidata | noms | apple | etat */
import {readFileSync, writeFileSync, existsSync, renameSync} from "node:fs";
const D = new URL("./", import.meta.url), OUT = new URL("numeros.json", D), mode = process.argv[2] || "apple";
const raw = readFileSync(new URL("../../src/data/mondial-artistes.ts", D), "utf8"), b = raw.slice(raw.indexOf("RAW = `") + 7);
const A = new Map();
for (const l of b.slice(0, b.indexOf("`")).trim().split("\n")) { const i = l.indexOf("|"); if (i < 0) continue; l.slice(i + 1).split(";").forEach((x, r) => { const p = x.split(","); if (!p[0] || !p[1]) return; const o = A.get(p[1]); if (!o) A.set(p[1], {n: p[0], dz: p[1], am: p[2] || null, r}); else { o.am = o.am || p[2] || null; o.r = Math.min(o.r, r); } }); }
const LIGNES = b.slice(0, b.indexOf("`")).trim().split("\n").map(l => l.slice(l.indexOf("|") + 1).split(";").map(x => x.split(",")).filter(p => p[1]));
const db = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : {};
const save = () => { const t = new URL("numeros.tmp", D); writeFileSync(t, JSON.stringify(db)); renameSync(t, OUT); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
export const key = s => String(s || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const tkey = s => key(String(s || "").replace(/\s*[([].*?[)\]]/g, "").replace(/\s+-\s+(single|ep)$/i, ""));
const NF = new URL("noms.json", D), NAMES = existsSync(NF) ? JSON.parse(readFileSync(NF, "utf8")) : {};
if (mode === "apple") for (const k of Object.keys(db)) if (!db[k].am && !db[k].v2) delete db[k];     // refaits avec les noms d'origine
const todo = [...A.values()].filter(a => !a.am && !db[a.dz]).sort((x, y) => x.r - y.r);
/* étape « apple » : toujours le genre qui a le moins d'artistes trouvés, puis son artiste suivant (recalculé à chaque demande) */
const has = p => (A.get(p[1]) || {}).am || (db[p[1]] || {}).am;
const compte = L => new Set(L.filter(has).map(p => p[1])).size;
function* moinsServis() { for (;;) { let best = null, c0 = 1e9; for (const L of LIGNES) { const c = compte(L); if (c >= c0) continue; const p = L.find(p => !has(p) && !db[p[1]]); if (p) { best = p; c0 = c; } } if (!best) return; yield A.get(best[1]); } }
const etat = () => { const h = [0, 0, 0, 0]; for (const L of LIGNES) h[Math.min(3, compte(L))]++; return "genres à 0/1/2/3+ artistes : " + h.join(" / ") + " · encore possibles sous 3 : " + LIGNES.filter(L => compte(L) < 3 && L.some(p => !has(p) && !db[p[1]])).length; };
if (mode === "etat") { console.log(etat()); process.exit(0); }
console.log(mode, "artistes", A.size, "déjà", Object.keys(db).length, "à faire", todo.length);
if (mode === "wikidata") {
  for (let i = 0; i < todo.length; i += 300) {
    const part = todo.slice(i, i + 300), q = `SELECT ?d ?a WHERE { VALUES ?d { ${part.map(a => `"${a.dz}"`).join(" ")} } ?x wdt:P2722 ?d ; wdt:P2850 ?a . }`;
    const r = await fetch("https://query.wikidata.org/sparql", {method: "POST", headers: {"Content-Type": "application/x-www-form-urlencoded", Accept: "application/sparql-results+json", "User-Agent": "music-atlas-tool/1.0"}, body: "query=" + encodeURIComponent(q), signal: AbortSignal.timeout(50000)});
    if (!r.ok) { console.log("wikidata", r.status); await sleep(20000); i -= 300; continue; }
    for (const x of (await r.json()).results.bindings) if (/^\d+$/.test(x.a.value) && !db[x.d.value]) db[x.d.value] = {am: x.a.value, s: "w"};
    save(); await sleep(1500);
  }
  console.log("trouvés", Object.values(db).filter(x => x.am).length);
} else if (mode === "noms") {
  const L = [...A.values()].filter(a => !a.am && !NAMES[a.dz]);
  for (let i = 0; i < L.length; i += 200) {
    const part = L.slice(i, i + 200), q = `SELECT ?d (GROUP_CONCAT(DISTINCT STR(?n); separator="|") AS ?ns) WHERE { VALUES ?d { ${part.map(a => `"${a.dz}"`).join(" ")} } ?x wdt:P2722 ?d . { ?x rdfs:label ?n } UNION { ?x skos:altLabel ?n } } GROUP BY ?d`;
    const r = await fetch("https://query.wikidata.org/sparql", {method: "POST", headers: {"Content-Type": "application/x-www-form-urlencoded", Accept: "application/sparql-results+json", "User-Agent": "music-atlas-tool/1.0"}, body: "query=" + encodeURIComponent(q), signal: AbortSignal.timeout(50000)}).catch(() => null);
    if (!r || !r.ok) { console.log("wikidata", r && r.status); await sleep(15000); i -= 200; continue; }
    for (const x of (await r.json()).results.bindings) NAMES[x.d.value] = [...new Set(x.ns.value.split("|").map(key).filter(k => k.length > 1))];
    part.forEach(a => { NAMES[a.dz] = NAMES[a.dz] || []; }); writeFileSync(NF, JSON.stringify(NAMES)); await sleep(700);
  }
  console.log("noms", Object.values(NAMES).filter(x => x.length).length, "/", L.length);
} else {
  let n = 0, bad = 0; const get = async (u, ms = 10000) => { const r = await fetch(u, {signal: AbortSignal.timeout(ms)}); if (!r.ok) throw new Error("http " + r.status); return r.json(); };
  for (const a of moinsServis()) {
    const t0 = Date.now();
    try {
      const [z, s] = await Promise.all([get(`https://api.deezer.com/artist/${a.dz}/albums?limit=100`), get("https://itunes.apple.com/search?term=" + encodeURIComponent(a.n) + "&media=music&entity=album&attribute=artistTerm&limit=60&country=FR")]);
      if (z.error && z.error.code !== 800) throw new Error("dz " + z.error.code);
      const T = new Set((z.data || []).map(x => tkey(x.title)).filter(k => k.length > 1)), C = new Map();
      const OK = new Set([key(a.n), ...(NAMES[a.dz] || [])]); for (const r of s.results || []) if (r.artistId && OK.has(key(r.artistName))) { const o = C.get(r.artistId) || {c: 0, n: 0}; o.n++; if (T.has(tkey(r.collectionName)) && tkey(r.collectionName) !== key(a.n)) o.c += 2; else if (T.has(tkey(r.collectionName))) o.c++; C.set(r.artistId, o); }
      const best = [...C].sort((x, y) => y[1].c - x[1].c)[0];
      /* un seul artiste porte l'un des noms officiels, écrit dans une autre écriture : ses titres d'albums y sont aussi, donc rarement comparables */
      const native = best && C.size === 1 && (s.results || []).some(r => r.artistId === best[0] && /[^\u0000-\u024f\u1e00-\u1eff]/.test(r.artistName));
      db[a.dz] = best && (best[1].c >= 2 || native) ? {am: String(best[0]), s: best[1].c >= 2 ? "a" : "n", c: best[1].c} : {am: null, v2: 1, s: C.size ? "nom seul" : "absent"}; bad = 0; n++;
      if (n % 20 === 0) save(); if (n % 100 === 0) console.log(etat(), "·", n, "/", todo.length, "trouvés", Object.values(db).filter(x => x.am).length);
    } catch (e) { bad++; if (bad % 5 === 1) console.log("panne", e.message); await sleep(Math.min(300000, 15000 * bad)); if (bad > 25) break; }
    await sleep(Math.max(0, 3400 - (Date.now() - t0)));
  }
  save(); console.log("FINI", n, "trouvés", Object.values(db).filter(x => x.am).length, "sur", Object.keys(db).length);
}
