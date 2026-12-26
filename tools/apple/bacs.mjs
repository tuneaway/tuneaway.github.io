/* =====================================================================
   LES BACS PRÉPARÉS À L'AVANCE → public/bac/<genre>.json (26/12/2026 : « tout est devenu lent »).
   Apple accepte 20 questions par minute : une par artiste, le bac se remplissait au compte-gouttes. Ici, 20 artistes par question,
   triés par le code de l'appli (albumsOf), et l'appli n'a plus rien à demander pour remplir un bac.
   node tools/apple/bacs.mjs          récolte (reprend où elle s'est arrêtée) puis écrit
   node tools/apple/bacs.mjs ecrire   écrit seulement
   node tools/apple/bacs.mjs semaine  part des fichiers en ligne et redemande tout (robot listes.yml, ~25 min) : nouveautés ajoutées ; Apple muet pour un artiste → ses disques d'avant restent
   Fichier : { numéro Apple de l'artiste (ou nom, pour les 10 scènes) : [[numéro, titre, année, pochette, pays ("" = FR), format, nom affiché ("" = le même)], …] }
   ===================================================================== */
import {createServer} from "vite";
import {readFileSync, writeFileSync, existsSync, mkdirSync, rmSync, readdirSync} from "node:fs";
import {fileURLToPath} from "node:url";
const root = fileURLToPath(new URL("../../", import.meta.url)), KEEP = root + "tools/apple/discos.json", OUT = root + "public/bac/";
const mem = new Map(); globalThis.localStorage = {getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, v), removeItem: k => mem.delete(k), key: i => [...mem.keys()][i], get length() { return mem.size; }};
const vite = await createServer({root, configFile: false, server: {middlewareMode: true, watch: null, hmr: false, ws: false}, appType: "custom", logLevel: "error", optimizeDeps: {noDiscovery: true}}), load = f => vite.ssrLoadModule("/src/" + f);
const {albumsOf, loadArtist, VARIOUS} = await load("services/data.js"), {WORLD_ARTISTS} = await load("data/mondial-artistes.ts"), {ARTISTS} = await load("data/artists.js"), {ukey} = await load("core/util.ts");
const had = existsSync(KEEP) ? JSON.parse(readFileSync(KEEP, "utf8")) : {}, wait = ms => new Promise(r => setTimeout(r, ms));
const save = () => writeFileSync(KEEP, "{\n" + Object.entries(had).map(([k, v]) => JSON.stringify(k) + ":" + JSON.stringify(v)).join(",\n") + "\n}\n");
const COVER = /^https:\/\/is\d+-ssl\.mzstatic\.com\/image\/thumb\/(.+)\/600x600bb\.jpg$/;
const pack = (L, n) => L.map(al => { const m = COVER.exec(al.cover || ""); return [+al.appleId, al.t, al.year || 0, m ? m[1] : al.cover || "", al.cc || "", al.fmt === "album" ? "" : al.fmt, al.a === n ? "" : al.a]; });
async function ask(ids, cc) {
  for (let k = 0; ; k++) { try { const r = await fetch(`https://itunes.apple.com/lookup?id=${ids.join(",")}&entity=album&limit=200&country=${cc}`, {signal: AbortSignal.timeout(40000)}); if (r.ok) return (await r.json()).results; console.log("Apple", r.status); } catch (e) { console.log("Apple", e.message); } if (k > 6) throw new Error("Apple ne répond pas"); await wait(15000 * (k + 1)); }
}
const bare = t => ukey(String(t).replace(/\s*[([].*?[)\]]/g, "")) || ukey(t);
/* les artistes des 10 scènes qui manquent encore, un par un. Apple refuse : on attend, puis on reprend le même (jamais sauté) ; 25 refus de suite = Apple bloqué, la suite une autre fois */
async function scenes() {
  const L = ARTISTS.filter(a => !had["s:" + ukey(a.n)]); let bad = 0, n = 0; console.log("scènes", L.length);
  for (const a of L) for (;;) {
    try { had["s:" + ukey(a.n)] = pack(await loadArtist(a, -9), a.n); save(); bad = 0; if (++n % 50 === 0) console.log("scènes", n, "/", L.length); break; }
    catch (e) { if (++bad > 25) { console.log("Apple bloqué, scènes faites", n, "/", L.length); return; } await wait(65000); }
  }
}
if (process.argv[2] === "semaine") {
  const names = new Map(), sc = new Map(), pick = new Map(); WORLD_ARTISTS.forEach(L => L.forEach(a => { if (a.am) names.set(a.am, a.n); })); ARTISTS.forEach(a => sc.set(ukey(a.n), a.n));
  for (const f of readdirSync(OUT)) for (const [k, v] of Object.entries(JSON.parse(readFileSync(OUT + f, "utf8")))) had[names.has(+k) ? k : "s:" + k] = v;
  const batches = async (ids, cc, each) => { for (let i = 0; i < ids.length; i += 20) { const part = ids.slice(i, i + 20), got = new Map(); let cur = null; for (const r of await ask(part, cc)) { if (r.wrapperType === "artist") { cur = []; got.set(r.artistId, cur); } else if (cur) cur.push(r); } part.forEach(id => each(id, albumsOf(got.get(id) || [], cc))); if (i % 400 === 0) console.log(cc, i, "/", ids.length); await wait(3200); } };
  /* un artiste vérifié : sa liste du jour remplace l'ancienne, sauf si elle est vide ou a fondu de moitié */
  const set = (id, L) => { const old = had[id] || [], now = pack(L, names.get(id)); if (now.length && now.length >= old.length / 2) had[id] = now; }, us = id => (had[id] || []).length && had[id].every(r => r[4] === "US");
  await batches([...names.keys()].filter(id => !us(id)), "FR", set); await batches([...names.keys()].filter(us), "US", set);
  /* les 10 scènes : le numéro de l'artiste est retrouvé par un de ses disques, puis on ajoute ce qui est nouveau */
  await scenes();
  for (const [k, n] of sc) { const r = (had["s:" + k] || []).find(r => !r[6]); if (r) pick.set(r[0], [k, r[4] || "FR", n]); }
  for (const cc of ["FR", "US", "JP"]) {
    const al = [...pick].filter(([, v]) => v[1] === cc), who = new Map();
    for (let i = 0; i < al.length; i += 100) { const r = await fetch("https://itunes.apple.com/lookup?id=" + al.slice(i, i + 100).map(x => x[0]).join(",") + "&country=" + cc, {signal: AbortSignal.timeout(40000)}); if (r.ok) for (const x of (await r.json()).results) if (x.collectionId && x.artistId && pick.has(x.collectionId)) who.set(x.artistId, pick.get(x.collectionId)); await wait(3200); }
    await batches([...who.keys()], cc, (id, L) => { const [k, , n] = who.get(id), old = had["s:" + k], ids = new Set(old.map(r => r[0])), t = new Set(old.map(r => bare(r[1]))); had["s:" + k] = old.concat(pack(L, n).filter(r => !ids.has(r[0]) && !t.has(bare(r[1])))); });
  }
} else if (process.argv[2] !== "ecrire") {
  const names = new Map(); WORLD_ARTISTS.forEach(L => L.forEach(a => { if (a.am) names.set(a.am, a.n); }));
  for (const cc of ["FR", "US"]) {
    const todo = [...names.keys()].filter(id => cc === "FR" ? !had[id] : had[id] && !had[id].length && !had["us" + id]); console.log(cc, todo.length, "artistes à demander");
    for (let i = 0; i < todo.length; i += 20) {
      const ids = todo.slice(i, i + 20), got = new Map(); let cur = null;
      for (const r of await ask(ids, cc)) { if (r.wrapperType === "artist") { cur = []; got.set(r.artistId, cur); } else if (cur) cur.push(r); }
      for (const id of ids) { had[id] = pack(albumsOf(got.get(id) || [], cc), names.get(id)); if (cc === "US") had["us" + id] = 1; }
      if (i % 200 === 0) { save(); console.log(cc, i, "/", todo.length); } await wait(3200);
    }
    save();
  }
  await scenes();
}
for (const k in had) if (Array.isArray(had[k])) had[k] = had[k].filter(r => !VARIOUS.test(r[6]));
mkdirSync(OUT, {recursive: true}); readdirSync(OUT).forEach(f => rmSync(OUT + f)); let n = 0, size = 0;
const write = (id, o) => { const s = JSON.stringify(o); if (s === "{}") return; writeFileSync(OUT + id + ".json", s); n++; size += s.length; };
/* un même genre peut avoir des artistes des deux côtés (numéro Apple, ou nom pour ceux choisis à la main) : un seul fichier */
const g = {}; WORLD_ARTISTS.forEach((L, id) => { g[id] = Object.fromEntries(L.filter(a => a.am && had[a.am]).map(a => [a.am, had[a.am]])); }); ARTISTS.forEach(a => { const v = had["s:" + ukey(a.n)]; if (v) (g[a.g] ||= {})[ukey(a.n)] = v; }); Object.entries(g).forEach(([id, o]) => write(id, o));
console.log("bacs écrits", n, (size / 1e6).toFixed(1) + " Mo");
await vite.close();
