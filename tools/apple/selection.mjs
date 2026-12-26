/* LA SÉLECTION (162 disques des 10 scènes) : numéro et pochette Apple préparés à l'avance → src/data/selection-apple.ts.
   L'avion, le défi du jour et le disque du jour n'ont donc plus rien à chercher. Une demande toutes les 3,4 s. Reprend où il s'est arrêté.
   node tools/apple/selection.mjs */
import {createServer} from "vite"; import {readFileSync, writeFileSync, existsSync} from "node:fs";
const OUT = new URL("selection.json", import.meta.url), db = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : {}, sleep = ms => new Promise(r => setTimeout(r, ms));
const v = await createServer({server: {middlewareMode: true, hmr: false, ws: false}, appType: "custom", logLevel: "error", optimizeDeps: {noDiscovery: true}});
const {SCENES10} = await v.ssrLoadModule("/src/features/discovery/curation.js"), {artistOk, bestTitle} = await v.ssrLoadModule("/src/services/data.js"), {ukey} = await v.ssrLoadModule("/src/core/util");
const items = SCENES10.flatMap(s => s.items), miss = [];
for (const it of items) {
  const k = ukey(it.a) + "|" + ukey(it.t); if (db[k]) continue;
  const want = it.q || it.a + " " + it.t, tries = it.ja ? [[want, "FR"], [it.ja + " " + it.t, "JP"], [want, "JP"]] : [[want, "FR"], [want, "US"]];
  for (const [term, cc] of tries) {
    const t0 = Date.now(), r = await fetch("https://itunes.apple.com/search?term=" + encodeURIComponent(term) + "&media=music&entity=album&limit=15&country=" + cc, {signal: AbortSignal.timeout(10000)}).catch(() => null), d = r && r.ok ? await r.json() : null;
    if (!d) console.log("panne", r && r.status, it.a);
    const hit = d && bestTitle(d.results.filter(x => x.collectionId && x.collectionName && (artistOk(x.artistName, it.a) || it.ja && artistOk(x.artistName, it.ja))), it.t, x => x.collectionName);
    if (hit) { db[k] = {id: hit.collectionId, cc, cover: String(hit.artworkUrl100 || "").replace(/^https:\/\/is\d-ssl\.mzstatic\.com\/image\/thumb\//, "").replace(/\/100x100bb\..*$/, ""), t: hit.collectionName, a: hit.artistName}; writeFileSync(OUT, JSON.stringify(db)); }
    await sleep(Math.max(0, 3400 - (Date.now() - t0))); if (hit) break;
  }
  if (!db[k]) miss.push(it.a + " - " + it.t);
}
await v.close(); console.log("FINI", Object.keys(db).length, "/", items.length, "| manquants :", miss.join(" · "));
const loose = items.map(it => [it, db[ukey(it.a) + "|" + ukey(it.t)]]).filter(([it, x]) => x && ukey(x.t) !== ukey(it.t)); console.log("titres différents :", loose.map(([it, x]) => it.a + " - " + it.t + " → " + x.a + " - " + x.t).join("\n"));
