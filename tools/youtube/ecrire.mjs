/* brut.json (recolter.mjs, Wikidata CC0) → public/yt/00.json … ff.json : { titre : [[artistes…], liste de lecture, année], … }
   Seulement les listes « OLAK5uy_… » : les albums officiels que YouTube fabrique avec les maisons de disques (jamais une liste faite par une personne).
   Ce qui est déjà dans public/yt/ est gardé : on ajoute seulement. */
import {readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, existsSync} from "node:fs";
import {createServer} from "vite";
import {fileURLToPath} from "node:url";
const root = fileURLToPath(new URL("../../", import.meta.url)), OUT = root + "public/yt/", BRUT = root + "tools/youtube/brut.json", L = existsSync(BRUT) ? JSON.parse(readFileSync(BRUT, "utf8")) : [];
const vite = await createServer({root, configFile: false, server: {middlewareMode: true, watch: null, hmr: false, ws: false}, appType: "custom", logLevel: "error", optimizeDeps: {noDiscovery: true}});
const {artKey, bare, shard, SHARDS} = await vite.ssrLoadModule("/src/data/youtube.ts"); await vite.close();
/* + MusicBrainz (musicbrainz.mjs) */
if (existsSync(root + "tools/youtube/mb.json")) { const had = new Set(L.flatMap(x => x.p)); for (const [p, [t, a, y]] of Object.entries(JSON.parse(readFileSync(root + "tools/youtube/mb.json", "utf8")))) if (!had.has(p)) L.push({p: [p], t: [t], a, y}); }
const S = Array.from({length: SHARDS}, () => ({})); let n = 0; const VA = /various artists/i;
const seen = new Set(); if (existsSync(OUT)) for (const f of readdirSync(OUT)) for (const [t, rows] of Object.entries(JSON.parse(readFileSync(OUT + f, "utf8")))) { (S[shard(t)][t] ||= []).push(...rows); rows.forEach(r => seen.add(r[1])); } n = seen.size;
for (const x of L) { const p = x.p.find(p => /^OLAK5uy_[\w-]{33}$/.test(p)), a = [...new Set(x.a.map(artKey))].filter(Boolean); if (!p || !a.length || VA.test(x.a.join()) || seen.has(p.slice(8))) continue; seen.add(p.slice(8)); n++;
  for (const t of new Set(x.t.map(bare))) if (t) (S[shard(t)][t] ||= []).push([a, p.slice(8), x.y || 0]); }
if (!existsSync(OUT)) mkdirSync(OUT, {recursive: true}); readdirSync(OUT).forEach(f => rmSync(OUT + f));
let size = 0; S.forEach((o, i) => { const s = JSON.stringify(o); size += s.length; writeFileSync(OUT + i.toString(16).padStart(2, "0") + ".json", s); });
console.log(n, "albums entiers,", (size / 1024 | 0) + " Ko en", SHARDS, "fichiers");
