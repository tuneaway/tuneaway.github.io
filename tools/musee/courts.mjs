/* LES HISTOIRES COURTES DU MUSÉE (« En bref ») : écrit src/data/musee/courts/ à partir de tools/musee/courts.json
     liste.ts            ce que montre le hall : genre, lieu, époque, titre, petite image
     a.ts e.ts f.ts s.ts les histoires, par coin du monde (chargées en ouvrant la première)
   node tools/musee/courts.mjs
   courts.json : une ligne = {id (le genre de l'Atlas), zone, place, when, title, heads: [titres des trois parties], story: [trois paragraphes], more: [la suite de chacun], dates: [[quand, quoi]], listen: [{apple, title, artist, year?}], keep, pics: [[fichier Commons exact, légende]], wiki: article anglais qui sert de source}.
   Musiques d'ambiance : courts.musique.json (trois par histoire), puis node tools/musee/musique.mjs courts.
   Images déjà vérifiées : gardées dans courts.images.json, on ne redemande que les nouvelles. Absente ou pas libre → retirée, jamais d'adresse inventée. */
import {existsSync, mkdirSync, readFileSync, writeFileSync} from "node:fs";
const at = f => new URL(f, import.meta.url), J = f => JSON.parse(readFileSync(at(f), "utf8")), LIST = J("./courts.json"), KNOWN = existsSync(at("./courts.images.json")) ? J("./courts.images.json") : {};
const FREE = /^(public domain|cc0|cc by(-sa)? \d)/i, IMG = /^image\/(jpeg|png|gif|tiff|webp)$/, wait = ms => new Promise(r => setTimeout(r, ms));
const text = v => String(v?.value || "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#0?39;|&#8217;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;|&#160;/g, " ").replace(/\s+/g, " ").trim(), bare = u => u.split("?")[0];
const clean = w => { const alone = w.match(/^\W*https?:\/\/(?:www\.)?flickr\.com\/(?:photos|people)\/([^/\s]+)/i); return alone ? alone[1] + " (Flickr)" : w.replace(/[\s,;:(-]*\S+@\S+\.\w+\)?/g, "").replace(/^\S+\.jpe?g ?: ?/i, "").replace(/\(?\s*https?:\/\/[^\s)]*\s*\)?/gi, "").replace(/(\s+at|\s*@|[\s,;(:]+)+\s*$/i, "").trim(); };
const need = [...new Set(LIST.flatMap(x => x.pics.map(p => p[0])))].filter(f => !(f in KNOWN));
for (let i = 0; i < need.length; i += 50) {
  const part = need.slice(i, i + 50), url = "https://commons.wikimedia.org/w/api.php?format=json&action=query&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=960&iiextmetadatafilter=LicenseShortName|Artist&titles=" + encodeURIComponent(part.map(f => "File:" + f).join("|"));
  let q = null; for (let k = 0; k < 8 && !q; k++) { const r = await fetch(url, {headers: {"User-Agent": "MusicApp/1.0"}}).catch(() => null), d = r?.ok ? await r.json().catch(() => null) : null; q = d?.query || null; if (!q) { console.log("Commons occupé (" + (r?.status || "réseau") + ")"); await wait(9000); } }
  if (!q) { console.error("Commons ne répond pas : relancer plus tard"); process.exit(1); }
  const same = new Map((q.normalized || []).map(n => [n.from, n.to])), by = new Map(Object.values(q.pages).map(p => [p.title, p]));
  part.forEach(f => {
    const t = "File:" + f, x = by.get(same.get(t) || t)?.imageinfo?.[0], lic = text(x?.extmetadata?.LicenseShortName); if (!x || !FREE.test(lic) || !IMG.test(x.mime)) { KNOWN[f] = null; return; }
    const who = clean(text(x.extmetadata.Artist)).replace(/ from .*$/, "").replace(/\(\s*Flickr profile.*$/i, "").replace(/ at (English|German|French|Dutch) Wikipedia.*$/i, ""), src = bare(x.thumburl);
    KNOWN[f] = {src, small: src.includes("/thumb/") ? src.replace(/\/\d+px-/, "/250px-") : x.thumbwidth > 250 ? src.replace(/\/commons\/(.\/..)\/([^/]+)$/, "/commons/thumb/$1/$2/250px-$2") : src, w: x.thumbwidth, h: x.thumbheight, page: x.descriptionurl, author: /unknown|anonymous|uncredited|not credited/i.test(who) || !who ? null : who.slice(0, 70), licence: lic};
  }); writeFileSync(at("./courts.images.json"), JSON.stringify(KNOWN, null, 1)); await wait(5000);
}
const S = JSON.stringify, pic = k => `{status: "ok", src: ${S(k.src)}, small: ${S(k.small)}, w: ${k.w}, h: ${k.h}, page: ${S(k.page)}, author: ${S(k.author)}, licence: ${S(k.licence)}}`, dir = at("../../src/data/musee/courts/"); mkdirSync(dir, {recursive: true});
const head = `/* écrit par tools/musee/courts.mjs depuis tools/musee/courts.json : ne pas modifier à la main */\n`, ok = x => x.pics.filter(p => KNOWN[p[0]] || console.log("✗ " + x.id + " : " + p[0]));
const good = new Map(LIST.map(x => [x.id, ok(x)]));
writeFileSync(new URL("liste.ts", dir), head + `import type {Brief} from "../types";\nexport const BRIEFS: Brief[] = [\n` + LIST.map(x => { const p = good.get(x.id)[0]; return `  {id: ${S(x.id)}, zone: ${S(x.zone)}, place: ${S(x.place)}, when: ${S(x.when)}, title: ${S(x.title)}, small: ${p ? S(KNOWN[p[0]].small) : "null"}}`; }).join(",\n") + "\n];\n");
for (const z of ["A", "E", "F", "S"]) writeFileSync(new URL(z.toLowerCase() + ".ts", dir), head + `import type {BriefText} from "../types";\nexport const TEXTS: Record<string, BriefText> = {\n` + LIST.filter(x => x.zone === z).map(x => `  ${S(x.id)}: {heads: ${S(x.heads)}, story: [\n${x.story.map(p => "    " + S(p)).join(",\n")}], more: [\n${x.more.map(p => "    " + S(p)).join(",\n")}],\n    dates: ${S(x.dates)},\n    listen: [${x.listen.map(l => `{apple: ${S(String(l.apple))}, title: ${S(l.title)}, artist: ${S(l.artist)}${l.year ? `, year: ${l.year}` : ""}}`).join(", ")}],\n    keep: ${S(x.keep)}, wiki: ${S(x.wiki)}, pics: [${good.get(x.id).map(p => `\n    {text: ${S(p[1])}, pic: ${pic(KNOWN[p[0]])}}`).join(",")}]}`).join(",\n") + "\n};\n");
console.log(LIST.length + " histoires, " + [...good.values()].flat().length + " images");
