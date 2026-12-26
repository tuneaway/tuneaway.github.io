/* Albums officiels « OLAK5uy_… » connus de MusicBrainz (données CC0) → mb.json : { numéro de liste : [titre, [artistes], année] }
   1) les adresses et leurs éditions, 100 par demande ; 2) artistes et année des éditions, 100 par demande. Une demande par seconde (règle du site). Reprend où il s'est arrêté. */
import {readFileSync, writeFileSync, existsSync, readdirSync} from "node:fs";
const F = new URL("mb-brut.json", import.meta.url), OUT = new URL("mb.json", import.meta.url), wait = ms => new Promise(r => setTimeout(r, ms));
const S = existsSync(F) ? JSON.parse(readFileSync(F, "utf8")) : {urls: {}, rel: {}}; let last = 0, bad = 0;
async function ask(path) {
  for (let k = 0; k < 40; k++) {
    await wait(Math.max(0, last + 1100 - Date.now())); last = Date.now();
    try { const r = await fetch("https://musicbrainz.org/ws/2/" + path, {headers: {"User-Agent": "MusicApp/1.0", Accept: "application/json"}, signal: AbortSignal.timeout(30000)}); if (r.ok) return await r.json(); bad++; await wait(1000 * (Number(r.headers.get("retry-after")) || 2)); } catch (e) { bad++; await wait(3000); }
  }
  throw new Error("MusicBrainz ne répond pas");
}
const save = () => writeFileSync(F, JSON.stringify(S)); let n = 0;
/* 500 réponses au plus par question : 256 tranches, d'après les deux premiers caractères du numéro (k, l, m ou n, puis 64 possibles) */
const AB = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"; S.done ||= {};
const MODE = process.argv.slice(2); /* « tout » : aussi les albums hors de nos bacs ; « nommer » : sans chercher d'autres tranches */
if (!MODE.includes("nommer")) for (const c of AB) for (const h of "klmn") {
  const k = h + c; if (S.done[k]) continue;
  for (let off = 0, count = 1; off < Math.min(count, 500); off += 100) {
    const d = await ask("url?query=" + encodeURIComponent("url:*OLAK5uy_" + k.replace("-", "\\-") + "*") + "&fmt=json&limit=100&offset=" + off); count = d.count;
    for (const u of d.urls || []) { const p = (/list=(OLAK5uy_[\w-]{33})/.exec(u.resource) || [])[1]; if (!p) continue; for (const l of u["relation-list"] || []) for (const r of l.relations || []) if (r.release) S.urls[p] = [r.release.id, r.release.title]; }
    S.done[k] = count;
  }
  if (++n % 8 === 0) { save(); console.log("tranches", Object.keys(S.done).length, "/ 256", Object.keys(S.urls).length, "refus", bad); }
}
/* d'abord les titres qui sont dans nos bacs (discos.json) ; ajouter « tout » pour le reste */
const D = new URL("../apple/discos.json", import.meta.url), key = t => String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s*[([].*?[)\]]/g, "").replace(/[^\p{L}\p{N}]+/gu, ""), ours = new Set();
if (existsSync(D)) for (const v of Object.values(JSON.parse(readFileSync(D, "utf8")))) if (Array.isArray(v)) v.forEach(r => ours.add(key(r[1])));
/* déjà dans public/yt/ : rien à redemander */
const YT = new URL("../../public/yt/", import.meta.url), known = new Set(existsSync(YT) ? readdirSync(YT).flatMap(f => Object.values(JSON.parse(readFileSync(new URL(f, YT), "utf8"))).flat().map(r => "OLAK5uy_" + r[1])) : []);
const all = Object.entries(S.urls).filter(([p, [id]]) => !known.has(p) && !(id in S.rel)).map(x => x[1]), near = all.filter(([, t]) => ours.has(key(t))), todo = [...new Set((MODE.includes("tout") ? near.concat(all) : near).map(x => x[0]))]; console.log("à identifier", todo.length, "sur", all.length);
for (let i = 0; i < todo.length; i += 100) {
  const ids = todo.slice(i, i + 100), d = await ask("release?query=" + encodeURIComponent("reid:(" + ids.join(" OR ") + ")") + "&fmt=json&limit=100");
  for (const r of d.releases || []) S.rel[r.id] = [r.title, [...new Set((r["artist-credit"] || []).flatMap(c => [c.name, c.artist && c.artist.name]).filter(Boolean))], Number(String(r.date || "").slice(0, 4)) || 0];
  ids.forEach(id => { S.rel[id] ||= 0; }); if (i % 1000 === 0) { save(); console.log("éditions", i, "/", todo.length, "refus", bad); }
}
save(); const out = {}; for (const p in S.urls) { const r = S.rel[S.urls[p][0]]; if (r) out[p] = r; }
writeFileSync(OUT, "{\n" + Object.entries(out).map(([k, v]) => JSON.stringify(k) + ":" + JSON.stringify(v)).join(",\n") + "\n}\n"); console.log("fini", Object.keys(out).length, "albums");
