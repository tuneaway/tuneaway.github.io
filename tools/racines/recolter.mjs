/* RACINES, étape 1 : pour chaque genre de l'Atlas, ce que sa fiche Wikipédia (en anglais, CC BY-SA) écrit dans son encadré :
   origines, dérivés, sous-genres, fusions. node tools/racines/recolter.mjs → tools/racines/brut.json (50 fiches par demande, une demande par seconde) */
import {existsSync, readFileSync, writeFileSync} from "node:fs"; import {dirname, join} from "node:path"; import {fileURLToPath} from "node:url";
const here = dirname(fileURLToPath(import.meta.url)), src = join(here, "../../src/data/"), W = ms => new Promise(r => setTimeout(r, ms));
/* les dix scènes signées n'ont pas de ligne dans mondial-liens.ts */
const SCENES = {citypop: "City pop", shibuya: "Shibuya-kei", afrobeat: "Afrobeat", bossa: "Bossa nova", ethiopiques: "Ethio-jazz", reggae: "Reggae", krautrock: "Krautrock", frenchtouch: "French house", usjazz: "Jazz", anatolia: "Anatolian rock"};
const rows = [...readFileSync(join(src, "mondial-liens.ts"), "utf8").matchAll(/^([a-z0-9]+)\|(Q\d+)\|([^|\n]*)\|([^|\n]*)\|([ep])$/gm)].map(m => ({id: m[1], qid: m[2], en: m[4], exact: m[5] === "e"}));
for (const [id, en] of Object.entries(SCENES)) if (!rows.some(r => r.id === id)) rows.push({id, qid: null, en, exact: true});
let calls = 0;
async function api(params) {
  const u = "https://en.wikipedia.org/w/api.php?" + new URLSearchParams({format: "json", formatversion: "2", action: "query", redirects: "1", ...params});
  for (let i = 0; i < 5; i++) { calls++; const r = await fetch(u, {headers: {"user-agent": "genre-lineage-tool/1.0 (educational, one request per second)"}}); if (r.ok) { await W(2600); return (await r.json()).query; } const s = +r.headers.get("retry-after") || 20 * (i + 1); console.log("attente " + s + " s (" + r.status + ")"); await W(s * 1000 + 1500); } throw new Error("Wikipédia ne répond pas");
}
const chunk = (a, n) => Array.from({length: Math.ceil(a.length / n)}, (_, i) => a.slice(i * n, i * n + n));
/** suit normalisation puis renvois : titre demandé → titre final */
const trail = q => { const n = new Map((q.normalized || []).map(x => [x.from, x.to])), r = new Map((q.redirects || []).map(x => [x.from, x.to])); return t => { let x = n.get(t) || t; for (let i = 0; i < 4 && r.has(x); i++) x = r.get(x); return x; }; };
/** le contenu d'un champ de l'encadré, accolades et crochets équilibrés */
function field(txt, names) {
  for (const n of names) {
    const m = new RegExp("\\|\\s*" + n + "\\s*=", "i").exec(txt); if (!m) continue; let i = m.index + m[0].length, d = 0, out = "";
    for (; i < txt.length; i++) { const two = txt.slice(i, i + 2); if (two === "{{" || two === "[[") { d++; out += two; i++; continue; } if (two === "}}" || two === "]]") { if (!d) break; d--; out += two; i++; continue; } if (txt[i] === "|" && !d) break; out += txt[i]; }
    if (out.trim()) return out.replace(/<ref[^>]*\/>|<ref[\s\S]*?<\/ref>|<!--[\s\S]*?-->/g, "");
  } return "";
}
const links = t => [...new Set([...t.matchAll(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g)].map(m => m[1].trim().replace(/^./, c => c.toUpperCase())).filter(x => !/^(File|Image|Category|Fichier):/i.test(x)))];

/* reprend où il s'était arrêté (cache.json, à effacer pour tout redemander) */
const cf = join(here, "cache.json"), had = existsSync(cf) ? JSON.parse(readFileSync(cf, "utf8")) : {box: {}, rows: {}, final: {}, seen: []}, save = () => writeFileSync(cf, JSON.stringify({box, rows: Object.fromEntries(rows.filter(r => r.page).map(r => [r.id, {page: r.page, qid: r.qid}])), final: Object.fromEntries(final), seen: [...seen]}));
const exact = rows.filter(r => r.exact && r.en), box = had.box, final = new Map(Object.entries(had.final)), seen = new Set(had.seen); rows.forEach(r => Object.assign(r, had.rows[r.id] || {}));
for (const part of chunk(exact.filter(r => !seen.has(r.id)), 50)) {
  const q = await api({prop: "revisions|pageprops", rvprop: "content", rvslots: "main", ppprop: "wikibase_item", titles: part.map(r => r.en).join("|")}), to = trail(q), pages = new Map((q.pages || []).map(p => [p.title, p]));
  for (const r of part) {
    const p = pages.get(to(r.en)); if (!p || p.missing) continue; r.page = p.title; r.qid = p.pageprops?.wikibase_item || r.qid; const txt = p.revisions?.[0]?.slots?.main?.content || "", at = txt.search(/\{\{\s*Infobox (music )?genre/i); if (at < 0) continue; const inf = txt.slice(at, at + 14000);
    box[r.id] = {o: links(field(inf, ["stylistic_origins", "stylistic origins"])), d: links(field(inf, ["derivatives"])), s: links(field(inf, ["subgenres", "subgenrelist"])), f: links(field(inf, ["fusiongenres", "fusion_genres"]))};
  } part.forEach(r => seen.add(r.id)); save(); process.stdout.write(".");
}
const want = [...new Set(Object.values(box).flatMap(b => [...b.o, ...b.d, ...b.s, ...b.f]))]; console.log("\n" + Object.keys(box).length + " encadrés, " + want.length + " genres cités");
for (const part of chunk(want.filter(t => !final.has(t)), 50)) { const q = await api({prop: "pageprops", ppprop: "wikibase_item", titles: part.join("|")}), to = trail(q), pages = new Map((q.pages || []).map(p => [p.title, p])); for (const t of part) { const p = pages.get(to(t)); if (p && !p.missing) final.set(t, {t: p.title, q: p.pageprops?.wikibase_item || null}); else final.set(t, {t: null, q: null}); } save(); process.stdout.write("."); }
writeFileSync(join(here, "brut.json"), JSON.stringify({le: new Date().toISOString().slice(0, 10), rows, box, final: Object.fromEntries(final)}));
console.log("\n" + calls + " demandes, " + final.size + " titres résolus");
