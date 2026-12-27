/* ARCHIVES DU MUSÉE : vérifie chaque image choisie sur Wikimedia Commons (elle existe, elle est libre, c'est bien une image) et écrit
     src/data/musee/<genre>/archives.ts   toutes les archives, avec adresse, auteur, licence, page source
     src/data/musee/<genre>/couverture.ts l'image de la carte du hall
   node tools/musee/images.mjs <genre>
   Liste choisie à l'œil : tools/musee/<genre>.json = {"cover": "id", "archives": [{"id", "ch": chapitre, "theme": portrait|scene|lieu|objet, "file": "Titre exact.jpg", "y": 1886, "to"?, "circa"?, "author"?}]}
   La date est recopiée à la main depuis la page de l'image (Commons l'écrit de dix façons). Image absente ou pas libre → « placeholder », jamais d'adresse inventée. */
import {readFileSync, writeFileSync} from "node:fs";
const genre = process.argv[2]; if (!/^[a-z]+$/.test(genre || "")) { console.error("node tools/musee/images.mjs <genre>"); process.exit(1); }
const LIST = JSON.parse(readFileSync(new URL(`./${genre}.json`, import.meta.url), "utf8")), FREE = /^(public domain|cc0|cc by(-sa)? \d)/i, IMG = /^image\/(jpeg|png|gif|tiff|webp)$/, wait = ms => new Promise(r => setTimeout(r, ms));
const text = v => String(v?.value || "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#0?39;|&#8217;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;|&#160;/g, " ").replace(/\s+/g, " ").trim(), bare = u => u.split("?")[0];
async function ask(files, width) {
  const url = `https://commons.wikimedia.org/w/api.php?format=json&action=query&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=${width}&iiextmetadatafilter=LicenseShortName|Artist&titles=` + encodeURIComponent(files.map(f => "File:" + f).join("|"));
  for (let i = 0; i < 8; i++) { const r = await fetch(url, {headers: {"User-Agent": "MusicApp/1.0"}}).catch(() => null), d = r?.ok ? await r.json().catch(() => null) : null; if (d?.query) return d.query; console.log("Commons occupé (" + (r?.status || "réseau") + "), nouvel essai"); await wait(1000 * (Number(r?.headers.get("retry-after")) || 8) + 1000); }
  console.error("Commons ne répond pas : rien n'a été changé"); process.exit(1);
}
const info = {}; const files = LIST.archives.map(a => a.file), twice = files.filter((f, i) => files.indexOf(f) !== i); if (twice.length) { console.error("en double : " + twice.join(", ")); process.exit(1); }
for (const w of [960, 500]) for (let i = 0; i < files.length; i += 40) { const q = await ask(files.slice(i, i + 40), w), same = new Map((q.normalized || []).map(n => [n.from, n.to])), by = new Map(Object.values(q.pages).map(p => [p.title, p])); files.slice(i, i + 40).forEach(f => { const t = "File:" + f, x = by.get(same.get(t) || t)?.imageinfo?.[0]; if (x) (info[f] ||= {})[w] = x; }); }
/* le nom seul : ni adresse de site, ni nom de fichier ; s'il n'y a qu'une adresse, le pseudo qu'elle contient */
const clean = w => { const alone = w.match(/^\W*https?:\/\/(?:www\.)?flickr\.com\/(?:photos|people)\/([^/\s]+)/i); return alone ? alone[1] + " (Flickr)" : w.replace(/[\s,;:(-]*\S+@\S+\.\w+\)?/g, "").replace(/^\S+\.jpe?g ?: ?/i, "").replace(/\(?\s*https?:\/\/[^\s)]*\s*\)?/gi, "").replace(/(\s+at|\s*@|[\s,;(:]+)+\s*$/i, "").trim(); };
let ok = 0; const pics = {}, out = LIST.archives.map(a => {
  const i = info[a.file]?.[960], s = info[a.file]?.[500], lic = text(i?.extmetadata?.LicenseShortName), when = {y: a.y, ...(a.to ? {to: a.to} : {}), ...(a.circa ? {circa: true} : {})}; let pic = '{status: "placeholder"}';
  if (!i || !FREE.test(lic) || !IMG.test(i.mime)) console.log("✗ " + a.id + " : " + (i ? `licence « ${lic} », ${i.mime}` : "introuvable") + " → cartel dessiné");
  else {
    ok++; const who = a.author || clean(text(i.extmetadata.Artist)).replace(/ from .*$/, "").replace(/ at (English|German|French|Dutch) Wikipedia.*$/i, ""), by = /unknown|anonymous|uncredited|not credited/i.test(who) || !who ? null : who.slice(0, 70);
    pic = `{status: "ok", src: ${JSON.stringify(bare(i.thumburl))}, small: ${JSON.stringify(bare(s?.thumburl || i.thumburl))}, w: ${i.thumbwidth}, h: ${i.thumbheight},\n    page: ${JSON.stringify(i.descriptionurl)}, author: ${JSON.stringify(by)}, licence: ${JSON.stringify(lic)}}`; console.log("✓ " + a.id + " · " + lic + " · " + (by || "auteur inconnu"));
  } pics[a.id] = pic; return `  {id: ${JSON.stringify(a.id)}, ch: ${JSON.stringify(a.ch)}, theme: ${JSON.stringify(a.theme)}, when: ${JSON.stringify(when)}, pic: ${pic}}`;
});
const head = `/* écrit par tools/musee/images.mjs, vérifié sur Wikimedia Commons le ${new Date().toISOString().slice(0, 10)} : ne pas modifier à la main */\n`, dir = new URL(`../../src/data/musee/${genre}/`, import.meta.url);
writeFileSync(new URL("archives.ts", dir), head + `import type {Archive} from "../types";\nexport const ARCHIVES: Archive[] = [\n${out.join(",\n")}\n];\n`);
writeFileSync(new URL("couverture.ts", dir), head + `import type {Picture} from "../types";\nexport const COVER: Picture = ${pics[LIST.cover]};\n`);
console.log(`${genre} : ${ok} archives vérifiées sur ${LIST.archives.length}`);
