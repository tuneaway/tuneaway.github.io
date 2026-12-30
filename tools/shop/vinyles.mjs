/* LE RAYON DU JOUR NE PROPOSE QUE DES DISQUES QUI EXISTENT EN VINYLE (30/12).
   Chaque disque de data/faces.ts est cherché dans MusicBrainz (données libres, CC0) : une sortie en vinyle, même titre, même artiste.
   Reprend où il s'est arrêté (vinyles.json) ; 1 demande par seconde. `node tools/shop/vinyles.mjs` puis il écrit src/data/faces-vinyle.ts. À refaire après un changement de faces.ts. */
import {readFileSync, writeFileSync, existsSync} from "node:fs";
const MEM = "tools/shop/vinyles.json", src = readFileSync("src/data/faces.ts", "utf8"), W = ms => new Promise(r => setTimeout(r, ms));
const faces = JSON.parse(src.slice(src.indexOf('= "') + 2, src.lastIndexOf('"') + 1)).split("\n").filter(Boolean).map(l => { const p = l.split("|"); return {id: p[0], a: p[2], t: p[3], y: +p[4] || null}; });
const bare = t => String(t).replace(/\s*[([][^)\]]*(remaster|deluxe|edition|expanded|version|bonus|anniversary|reissue|mono|stereo|live)[^)\]]*[)\]]/gi, "").replace(/\s+-\s+(EP|Single)$/i, "").trim();
const key = s => String(s).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, "and").replace(/[^\p{L}\p{N}]+/gu, "");
const q = s => String(s).replace(/["\\]/g, " "), have = existsSync(MEM) ? JSON.parse(readFileSync(MEM, "utf8")) : {}, sig = f => f.a + " | " + f.t;
const LOT = 12; let last = 0, n = 0;
async function ask(list) {
  const query = `(${["Vinyl", "7\\\" Vinyl", "10\\\" Vinyl", "12\\\" Vinyl"].map(x => `format:"${x}"`).join(" OR ")}) AND (${list.map(f => `(release:"${q(bare(f.t))}" AND artist:"${q(f.a)}")`).join(" OR ")})`;
  for (let k = 0; k < 25; k++) {
    await W(Math.max(0, last + 1100 - Date.now())); last = Date.now(); let r = null;
    try { r = await fetch("https://musicbrainz.org/ws/2/release/?fmt=json&limit=100&query=" + encodeURIComponent(query), {headers: {"User-Agent": "MusicApp/1.0", Accept: "application/json"}}); } catch { /* réseau */ }
    n++; if (r && r.ok) return r.json(); await W(k > 6 ? 2500 : 150);
  }
  return null;
}
const same = (f, x) => { const t = key(bare(f.t)), u = key(bare(x.title || "")); const who = (x["artist-credit"] || []).map(c => key(c.name || c.artist?.name || "")); const a = key(f.a); return (t === u || (t.length > 7 && u.startsWith(t))) && who.some(w => w && (w === a || a.includes(w) || w.includes(a))); };
const todo = faces.filter(f => have[sig(f)] === undefined); console.log(faces.length + " disques, " + todo.length + " à vérifier");
for (let i = 0; i < todo.length; i += LOT) {
  const lot = todo.slice(i, i + LOT), d = await ask(lot); if (!d) { console.log("pas de réponse, lot " + i); continue; }
  for (const f of lot) {
    let ok = (d.releases || []).some(x => same(f, x)); if (!ok && d.count > 100) { const e = await ask([f]); if (!e) continue; ok = (e.releases || []).some(x => same(f, x)); }
    have[sig(f)] = ok ? 1 : 0;
  }
  writeFileSync(MEM, JSON.stringify(have, null, 0)); if (i % 120 === 0) console.log(i, "demandes " + n, "en vinyle " + Object.values(have).filter(Boolean).length);
}
const yes = faces.filter(f => have[sig(f)]); console.log("en vinyle : " + yes.length + " sur " + faces.length + ", sans réponse : " + faces.filter(f => have[sig(f)] === undefined).length);
writeFileSync("src/data/faces-vinyle.ts", `/* Les genres dont le disque (data/faces.ts) existe en vinyle, d'après MusicBrainz (CC0). Écrit par tools/shop/vinyles.mjs : ne pas éditer à la main. */\nexport const ON_VINYL = ${JSON.stringify(yes.map(f => f.id).join(" "))};\n`);
