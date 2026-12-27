/* MUSIQUE D'AMBIANCE DU MUSÉE : vérifie chaque morceau choisi sur Wikimedia Commons (il existe, il est libre, une version MP3 « transcoded » existe : l'iPhone lit mal l'ogg, et Wikimedia refuse vite, erreur 429, qu'on lise ses fichiers originaux. Un original en .mp3 n'a pas de version convertie : en choisir un autre) et écrit
     src/data/musee/<genre>/musique.ts
   node tools/musee/musique.mjs <genre>
   Liste choisie à la main : tools/musee/<genre>.musique.json = {"<chapitre>": [{"file": "Titre exact.ogg", "title", "by", "year"?: année de l'ENREGISTREMENT (seulement si c'en est un d'époque), "wrote"?: année de composition si la partition est d'époque mais jouée depuis, "lufs": volume mesuré}]}
   Droits : pour un enregistrement d'époque, l'enregistrement ET le compositeur (mort depuis plus de 70 ans) doivent être libres. Rien de libre pour l'époque → un morceau libre récent dans le même style, sans "year" : l'écran le dit.
   lufs : ffmpeg -t 60 -i <adresse du MP3> -af ebur128 -f null -   (Wikimedia limite les demandes : un morceau à la fois, dix secondes entre deux) */
import {readFileSync, writeFileSync} from "node:fs";
const genre = process.argv[2]; if (!/^[a-z]+$/.test(genre || "")) { console.error("node tools/musee/musique.mjs <genre>"); process.exit(1); }
const LIST = JSON.parse(readFileSync(new URL(`./${genre}.musique.json`, import.meta.url), "utf8")), FREE = /^(public domain|cc0|cc by(-sa)? \d)/i, wait = ms => new Promise(r => setTimeout(r, ms)), bare = u => u.split("?")[0], all = Object.values(LIST).flat();
const url = "https://commons.wikimedia.org/w/api.php?" + new URLSearchParams({format: "json", action: "query", prop: "videoinfo", viprop: "url|size|mime|derivatives|extmetadata", viextmetadatafilter: "LicenseShortName", titles: [...new Set(all.map(t => "File:" + t.file))].join("|")});
let q = null; for (let i = 0; i < 8 && !q; i++) { const r = await fetch(url, {headers: {"User-Agent": "MusicApp/1.0"}}).catch(() => null); q = (r?.ok ? await r.json().catch(() => null) : null)?.query || null; if (!q) { console.log("Commons occupé, nouvel essai"); await wait(7000); } }
if (!q) { console.error("Commons ne répond pas : rien n'a été changé"); process.exit(1); }
const by = new Map(Object.values(q.pages).map(p => [p.title, p.videoinfo?.[0]])); let bad = 0;
const row = t => {
  const v = by.get("File:" + t.file), lic = v?.extmetadata?.LicenseShortName?.value || "", src = !v ? "" : /\.mp3$/i.test(bare(v.url)) ? "" : bare((v.derivatives || []).find(d => /audio\/mpeg/.test(d.type || "") && /\/transcoded\//.test(d.src))?.src || "");
  if (!src || !FREE.test(lic) || typeof t.lufs !== "number") { bad++; console.log("✗ " + t.file + " : " + (!v ? "introuvable" : !src ? "pas de MP3" : !FREE.test(lic) ? `licence « ${lic} »` : "volume pas mesuré")); return null; }
  return `{src: ${JSON.stringify(src)}, title: ${JSON.stringify(t.title)}, by: ${JSON.stringify(t.by)}, ${t.year ? `year: ${t.year}, ` : ""}${t.wrote ? `wrote: ${t.wrote}, ` : ""}page: ${JSON.stringify(v.descriptionurl)}, licence: ${JSON.stringify(lic)}, lufs: ${t.lufs}}`;
};
const out = Object.entries(LIST).map(([ch, l]) => `  ${ch}: [\n    ${l.map(row).filter(Boolean).join(",\n    ")}\n  ]`); if (bad) process.exit(1);
writeFileSync(new URL(`../../src/data/musee/${genre}/musique.ts`, import.meta.url), `/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le ${new Date().toISOString().slice(0, 10)} : ne pas modifier à la main */\nimport type {Tune} from "../types";\nexport const MUSIC: Record<string, Tune[]> = {\n${out.join(",\n")}\n};\n`);
console.log(`${genre} : ${all.length} morceaux libres pour ${Object.keys(LIST).length} chapitres`);
