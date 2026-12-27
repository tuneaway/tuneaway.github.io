/* Cherche des archives pour un genre du musée sur Wikimedia Commons, époque par époque.
   node tools/musee/chercher.mjs jazz [dossier-de-travail]
   Demandes : tools/musee/<genre>.recherche.json = {"exclure": ["mot"], "epoques": {"id": ["cat:Nom exact de la catégorie", "mots cherchés"]}}
   Garde : photos et affiches (JPEG, PNG, TIFF, GIF, WebP), licence libre, assez grandes, hors sujet et doublons écartés.
   Écrit : <dossier>/<genre>.candidats.json + une planche HTML par époque, À REGARDER À L'ŒIL avant de recopier les titres choisis dans <genre>.json.
   Chaque réponse est gardée dans <dossier>/cache : relancer ne redemande que ce qui manque. */
import {readFileSync, writeFileSync, mkdirSync, existsSync} from "node:fs";
import {join} from "node:path";
import {tmpdir} from "node:os";
const genre = process.argv[2], dir = process.argv[3] || join(tmpdir(), "musee-archives"); if (!/^[a-z-]+$/.test(genre || "")) { console.error("node tools/musee/chercher.mjs <genre>"); process.exit(1); }
const {epoques, exclure = []} = JSON.parse(readFileSync(new URL(`./${genre}.recherche.json`, import.meta.url), "utf8"));
const FREE = /^(public domain|cc0|cc by(-sa)? \d)/i, OFF = new RegExp(["\\blogo", "\\bmap\\b", "\\bplan\\b", "\\bflag", "signature", "\\bicon\\b", "coat of arms", "\\bchart\\b", "\\bdiagram", "sheet music\\.pdf", ...exclure].join("|"), "i");
const wait = ms => new Promise(r => setTimeout(r, ms)), text = v => String(v?.value || "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim(), esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
mkdirSync(join(dir, "cache"), {recursive: true});
const API = "https://commons.wikimedia.org/w/api.php?format=json&action=query", INFO = "&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=250&iiextmetadatafilter=LicenseShortName|Artist|DateTimeOriginal|ImageDescription";
let lost = 0;   // une réponse manquée n'est jamais gardée : relancer la redemande
async function get(u, tries = 5) { for (let i = 0; i < tries; i++) { const r = await fetch(API + u, {headers: {"User-Agent": "MusicApp/1.0"}}).catch(() => null), d = r?.ok ? await r.json() : null; if (d && !d.error) { await wait(900); return d; } await wait(4000 + i * 5000); } lost++; return null; }
const files = d => Object.values(d?.query?.pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0)).map(p => ({title: p.title.slice(5), ...p.imageinfo?.[0]}));
/* une catégorie (« cat: », jusqu'à 150 fichiers ; « cat+: », avec ses sous-catégories directes) ou des mots cherchés */
async function ask(q) {
  const f = join(dir, "cache", encodeURIComponent(q).slice(0, 150) + ".json"); if (existsSync(f)) return JSON.parse(readFileSync(f, "utf8"));
  const m = q.match(/^cat(\+?):(.+)$/); let l = []; const before = lost;
  if (m) {
    const subs = m[1] ? ((await get("&list=categorymembers&cmtype=subcat&cmlimit=12&cmtitle=" + encodeURIComponent("Category:" + m[2])))?.query?.categorymembers || []).map(x => x.title) : [];
    for (const c of ["Category:" + m[2], ...subs]) { let more = ""; for (let i = 0; i < 3; i++) { const d = await get("&generator=categorymembers&gcmtype=file&gcmlimit=50&gcmtitle=" + encodeURIComponent(c) + INFO + more); l.push(...files(d)); if (!d?.continue?.gcmcontinue) break; more = "&gcmcontinue=" + encodeURIComponent(d.continue.gcmcontinue); } }
  } else { const d = await get("&generator=search&gsrnamespace=6&gsrlimit=30&gsrsearch=" + encodeURIComponent(q + " filetype:bitmap") + INFO, 3); if (!d) { console.log("  sans réponse : " + q); return []; } l = files(d); }
  if (lost === before) writeFileSync(f, JSON.stringify(l)); else console.log("  réponse incomplète : " + q); return l;
}
const seen = new Set(), key = t => t.toLowerCase().replace(/\.(jpe?g|png|tiff?|gif|webp)$/, "").replace(/\((cropped|crop|retouched|restored)[^)]*\)|[^a-z0-9]+/g, ""), out = {};
for (const [era, list] of Object.entries(epoques)) {
  out[era] = [];
  for (const q of list) { let n = 0; for (const x of await ask(q)) {
    const lic = text(x.extmetadata?.LicenseShortName), k = key(x.title); if (!x.url || seen.has(k) || !/^image\/(jpeg|png|tiff|gif|webp)$/.test(x.mime) || !FREE.test(lic) || x.width * x.height < 2e5 || OFF.test(x.title)) continue;
    seen.add(k); n++; out[era].push({title: x.title, q, lic, w: x.width, h: x.height, by: text(x.extmetadata?.Artist).slice(0, 60), date: text(x.extmetadata?.DateTimeOriginal).slice(0, 40), about: text(x.extmetadata?.ImageDescription).slice(0, 220), th: x.thumburl}); }
    console.log(`${era} · ${q} : ${n}`); }
}
writeFileSync(join(dir, genre + ".candidats.json"), JSON.stringify(out, null, 1));
for (const [era, l] of Object.entries(out)) writeFileSync(join(dir, `${genre}-${era}.html`), `<!doctype html><meta charset=utf8><style>body{margin:8px;background:#222;color:#fff;font:11px/1.25 sans-serif;display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px}figure{margin:0}img{width:100%;height:130px;object-fit:contain;background:#000}b{color:#fa0;font-size:15px}</style>` + l.map((x, i) => `<figure><img loading=eager src="${esc(x.th)}"><figcaption><b>${i}</b> ${esc(x.title.slice(0, 70))}<br>${esc(x.date.slice(0, 22))} · ${x.w}×${x.h} · ${esc(x.lic)}</figcaption></figure>`).join(""));
console.log("Total : " + Object.entries(out).map(([e, l]) => e + " " + l.length).join(", ") + " → " + dir);
