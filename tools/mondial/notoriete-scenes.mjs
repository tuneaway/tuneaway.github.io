/* Notoriété des artistes des dix scènes signées : même mesure que les autres (log2 des fans Deezer, base 36), reprise de l'Atlas quand l'artiste y est déjà,
   écrite en 3e case de src/data/scenes-apple.ts. Nom exact seulement ; un doute = pas de mesure (l'app prend alors une valeur moyenne).
   node tools/mondial/notoriete-scenes.mjs   (réponses gardées dans popularite-cache.json, clé « scenes ») */
import {readFileSync, writeFileSync} from "node:fs"; import {fileURLToPath} from "node:url"; import path from "node:path";
const ICI = path.dirname(fileURLToPath(import.meta.url)), R = path.join(ICI, "../.."), C = path.join(ICI, "popularite-cache.json"), F = path.join(R, "src/data/scenes-apple.ts"), cache = JSON.parse(readFileSync(C, "utf8")); cache.scenes ||= {};
const ukey = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, "");
const LISTE = Object.values(JSON.parse(readFileSync(path.join(ICI, "scenes-noms.json"), "utf8"))).flat();   // genre signé → ses artistes, sortis de curation.ts
const monde = new Map(); for (const l of readFileSync(path.join(R, "src/data/mondial-artistes.ts"), "utf8").split("const RAW = `\n")[1].split("\n`;")[0].split("\n")) for (const a of l.slice(l.indexOf("|") + 1).split(";")) { const c = a.split(","), k = ukey(c[0]), f = c[4] ? parseInt(c[4], 36) : 0; if (f > (monde.get(k) || 0)) monde.set(k, f); }
const noms = new Map(); for (const n of LISTE) { const k = ukey(n); if (!noms.has(k)) noms.set(k, n); } const todo = [...noms].filter(([k]) => !monde.has(k) && !(k in cache.scenes)); console.log(noms.size + " artistes, " + todo.length + " à mesurer");
let faits = 0; for (const [k, n] of todo) {
  await new Promise(r => setTimeout(r, 150)); try { const r = await fetch("https://api.deezer.com/search/artist?limit=12&q=" + encodeURIComponent(n), {signal: AbortSignal.timeout(20000)}), d = await r.json(); if (d.error) { await new Promise(r => setTimeout(r, 5000)); continue; } cache.scenes[k] = Math.max(0, ...(d.data || []).filter(a => ukey(a.name) === k).map(a => a.nb_fan || 0)); if (++faits % 50 === 0) { writeFileSync(C, JSON.stringify(cache)); console.log(faits); } } catch { /* on repassera */ }
}
writeFileSync(C, JSON.stringify(cache));
const src = readFileSync(F, "utf8"), raw = /const RAW = `([^`]*)`/.exec(src)[1], neuf = raw.split(" ").map(x => { const [k, am] = x.split("|"), f = monde.get(k) || (cache.scenes[k] ? Math.round(Math.log2(cache.scenes[k] + 1)) : 0); return f ? [k, am, f.toString(36)].join("|") : [k, am].join("|"); }).join(" "); writeFileSync(F, src.replace(raw, () => neuf));
console.log("sans mesure : " + [...noms].filter(([k]) => !monde.has(k) && !cache.scenes[k]).map(x => x[1]).join(", ").slice(0, 600));
