/* Images du musée : vérifie chaque fichier sur Wikimedia Commons (existe, libre, dimensions) et écrit src/data/musee/<salle>/images.ts.
   node tools/musee/images.mjs jazz
   Liste : tools/musee/<salle>.json = {"œuvre": {"file": "Titre exact.jpg", "y": 1886, "circa": true, "to": 1906, "author": "facultatif"}}
   La date est celle que Commons donne à l'image, recopiée à la main (Commons l'écrit de dix façons). Fichier absent ou pas libre → « placeholder ». */
import {readFileSync, writeFileSync} from "node:fs";
const room = process.argv[2]; if (!/^[a-z]+$/.test(room || "")) { console.error("node tools/musee/images.mjs <salle>"); process.exit(1); }
const LIST = JSON.parse(readFileSync(new URL(`./${room}.json`, import.meta.url), "utf8")), FREE = /^(public domain|cc0|cc by(-sa)? \d)/i, wait = ms => new Promise(r => setTimeout(r, ms));
const text = v => String(v?.value || "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim(), bare = u => u.split("?")[0];
const url = "https://commons.wikimedia.org/w/api.php?format=json&action=query&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=960&iiextmetadatafilter=LicenseShortName|Artist&titles=" + encodeURIComponent(Object.values(LIST).map(x => "File:" + x.file).join("|"));
let d = null; for (let i = 0; i < 5 && !d; i++) { const r = await fetch(url, {headers: {"User-Agent": "MusicApp/1.0"}}); if (r.ok) d = await r.json(); else { console.log("Commons occupé (" + r.status + "), nouvel essai"); await wait(9000); } }
if (!d) { console.error("Commons ne répond pas : rien n'a été changé"); process.exit(1); }
const same = new Map((d.query.normalized || []).map(n => [n.from, n.to])), by = new Map(Object.values(d.query.pages).map(p => [p.title, p]));
const out = Object.entries(LIST).map(([id, x]) => {
  const t = "File:" + x.file, i = by.get(same.get(t) || t)?.imageinfo?.[0], lic = text(i?.extmetadata?.LicenseShortName);
  if (!i || !FREE.test(lic)) { console.log("✗ " + id + " : " + (i ? "licence « " + lic + " »" : "introuvable") + " → cartel dessiné"); return `  ${id}: {status: "placeholder"}`; }
  const a = x.author || text(i.extmetadata.Artist), who = /unknown|anonymous|uncredited/i.test(a) || !a ? null : a, date = {y: x.y, ...(x.to ? {to: x.to} : {}), ...(x.circa ? {circa: true} : {})};
  console.log("✓ " + id + " · " + lic + " · " + (who || "auteur inconnu"));
  return `  ${id}: {status: "ok", src: ${JSON.stringify(bare(i.thumburl))}, w: ${i.thumbwidth}, h: ${i.thumbheight},\n    page: ${JSON.stringify(i.descriptionurl)}, author: ${JSON.stringify(who)}, date: ${JSON.stringify(date)}, licence: ${JSON.stringify(lic)}}`;
});
writeFileSync(new URL(`../../src/data/musee/${room}/images.ts`, import.meta.url), `/* écrit par tools/musee/images.mjs, vérifié sur Wikimedia Commons le ${new Date().toISOString().slice(0, 10)} : ne pas modifier à la main */\nimport type {Picture} from "../types";\nexport const PICS = {\n${out.join(",\n")}\n} satisfies Record<string, Picture>;\n`);
