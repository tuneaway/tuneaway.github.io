/* RACINES, étape 2 : brut.json (encadrés Wikipédia) + notoriete.json (Wikidata) + public/bac → src/data/racines.ts
   · un lien « A a donné B » vient de l'encadré de A (dérivés, sous-genres, fusions) ou de celui de B (origines) ; * = les deux le disent ;
   · un lien contraire aux dates de l'Atlas (l'enfant né bien avant le parent) est écarté ; jamais les deux sens à la fois ;
   · une origine sans fiche dans l'Atlas (chants de travail, musique classique…) garde son nom, traduit par Wikidata ;
   · la face d'un genre = l'album le plus connu de ses artistes vérifiés (nombre de Wikipédias), sinon le premier de la liste. */
import {createServer} from "vite"; import {existsSync, readFileSync, writeFileSync} from "node:fs";
const R = "tools/racines/", json = f => JSON.parse(readFileSync(f, "utf8")), W = ms => new Promise(r => setTimeout(r, ms));
const s = await createServer({configFile: false, server: {middlewareMode: true, hmr: false, ws: false}, appType: "custom", logLevel: "error", optimizeDeps: {noDiscovery: true}});
const {WORLD} = await s.ssrLoadModule("/src/data/mondial.ts"), {WORLD_ARTISTS} = await s.ssrLoadModule("/src/data/mondial-artistes.ts"), {SCENES10} = await s.ssrLoadModule("/src/features/discovery/curation.js"), {ukey} = await s.ssrLoadModule("/src/core/util.ts"), {ARTISTS} = await s.ssrLoadModule("/src/data/artists.js"), {SELECTION_APPLE} = await s.ssrLoadModule("/src/data/selection-apple.ts"), {popularite} = await s.ssrLoadModule("/src/data/mondial-popularite.ts"); await s.close();
const B = json(R + "brut.json"), F = B.final;
if (existsSync(R + "langues.json")) { const X = json(R + "langues.json"); let k = 0; for (const [id, by] of Object.entries(X.box)) { const b = B.box[id] = B.box[id] || {o: [], d: [], s: [], f: []}, had = b.o.length; for (const [l, x] of Object.entries(by)) for (const c of "odsf") for (const t of x[c]) { const q = X.q[l + ":" + t], en = q && X.en[q]; if (!en) continue; if (!F[en]) F[en] = {t: en, q}; if (!b[c].includes(en)) b[c].push(en); } if (!had && b.o.length) k++; } console.log(k + " genres ont une origine grâce aux autres langues"); }
/** pages générales de Wikipédia → le genre de l'Atlas qui les représente (relu à la main) */
const SAME = {"Rock music": "usrock", "Soul music": "soul", "Punk rock": "nypunk", "Heavy metal music": "nwobhm", "New wave of British heavy metal": "nwobhm", "Post-punk": "postpunk", "Psychedelic rock": "sfpsych", "Psychedelic music": "sfpsych", "Indie rock": "indieus",
  "UK garage": "ukgarage", "2-step garage": "ukgarage", "Minimal music": "minimalism", "Chicago house": "chicagohouse", "Madchester": "madchester", "Cajun music": "cajun", "Dixieland jazz": "nola", "New Orleans jazz": "nola", "Son montuno": "son", "Mambo (music)": "mambo", "Bolero": "bolero",
  "Cumbia": "cumbia", "British folk rock": "britfolk", "Kosmische Musik": "krautrock", "Music of Mali": "mali", "San Francisco sound": "sfpsych", "Congolese rumba": "rumbacongo", "Desert blues": "mali", "Kaiso": "calypso", "Argentine tango": "tango"};
/** cités comme origine, mais ce ne sont pas des musiques (instruments, techniques, villes, idées) */
const NOT = /^(List of|Music video|Drum|Synth|Sampl|Sequenc|Turntable|Guitar|Piano|Performance|Poetry|Spoken word|Dance|Disc jockey|DJ|Remix|Sound system|Mashup|Audio|Culture|History|Internet|Nightclub|Rapping|Beatbox|Singing|Lyric|Improvis|Harmony|Rhythm$|Percussion|Theatre|Theater|Cinema|Opera house|Slavery|Religion|Christianity|Islam|Buddhism|Radio|Television|Subculture|Counterculture|Feminis|Dada|Futuris|Surreal|Postmodern|Avant-garde$|Folklore|Oral|Carnival|Rave$|Hippie|Skinhead|Mod \(|Teddy|Beat Generation|Electronic musical instrument|Musical|Cover version|Riddim|Music of [A-Z]|Sound collage|Sound art|Talking blues|Toasting|String band|Girl group|Noise in music|Hypnagog|Tape loop|Drone \(|Film score|Christian music|World music|Popular music|Western music)/;
/** un pays ou un peuple n'est pas une musique */
const PLACE = new Set(["Africa", "Southern Africa", "West Africa", "Moors", "Straight edge", ...(() => { const n = new Intl.DisplayNames(["en"], {type: "region"}), o = []; for (let a = 65; a < 91; a++) for (let b = 65; b < 91; b++) { const c = String.fromCharCode(a, b); try { const x = n.of(c); if (x !== c) o.push(x); } catch { /* pas un pays */ } } return o; })()]);
const inAtlas = new Map(WORLD.map(g => [g.id, {y: g.debut, nom: g.nom}])); for (const x of SCENES10) { const y = /\d{4}/.exec(x.annees); inAtlas.set(x.id, {y: y ? +y[0] : null, nom: x.nom}); }
const byPage = new Map(); for (const r of B.rows) if (r.page && r.exact && !byPage.has(r.page)) byPage.set(r.page, r.id); for (const [t, id] of Object.entries(SAME)) { if (!inAtlas.has(id)) throw new Error("genre inconnu : " + id); byPage.set(t, id); }
const of = t => { const p = F[t]?.t || t; return byPage.get(p) || byPage.get(t) || null; };
/* ---------- les liens ---------- */
const E = new Map(), roots = new Map(), add = (p, c, src) => { if (p === c) return; const k = p + ">" + c; E.set(k, (E.get(k) || 0) | src); };
for (const [id, b] of Object.entries(B.box)) {
  if (!inAtlas.has(id)) continue;
  for (const t of b.o) { const p = of(t); if (p) add(p, id, 1); else { const x = F[t]; if (!x?.t || !x.q || NOT.test(x.t) || PLACE.has(x.t)) continue; if (!roots.has(x.q)) roots.set(x.q, {t: x.t, kids: new Set()}); roots.get(x.q).kids.add(id); } }
  for (const t of b.s) { const c = of(t); if (c) add(id, c, 4); }                      // sous-genre : le parent fait foi
  for (const k of ["d", "f"]) for (const t of b[k]) { const c = of(t); if (c) add(id, c, 2); }
}
let late = 0, twice = 0, alone = 0;
/* « A a donné B » dit seulement par la page de A, alors que B écrit ses propres origines sans citer A : dans le doute, on enlève */
for (const [k, v] of [...E]) if (v === 2 && (B.box[k.split(">")[1]]?.o.length || 0) > 1) { E.delete(k); alone++; }
for (const [k, v] of [...E]) { const [p, c] = k.split(">"), a = inAtlas.get(p).y, z = inAtlas.get(c).y; if (a && z && a > z + 6) { E.delete(k); late++; continue; }
  const back = c + ">" + p; if (E.has(back)) { twice++; const w = E.get(back); if (v > w || (v === w && (a || 9999) <= (z || 9999))) E.delete(back); else E.delete(k); } }
/* ---------- relu à la main (liens-relus.json) : « seulement » = les seuls parents gardés pour ce genre ; « retirer » = parent>enfant ; nom anglais pour une origine sans fiche ---------- */
{ const X = json(R + "liens-relus.json"), cut = new Set(X.retirer), names = p => roots.get(p)?.t || p, off = (p, c) => cut.has(p + ">" + c) || cut.has(p + ">*") || (X.seulement[c] && !X.seulement[c].includes(p)); let n = 0; const hit = new Set();
  for (const id of [...Object.keys(X.seulement), ...X.retirer.map(k => k.split(">")[1])]) if (id !== "*" && !inAtlas.has(id)) throw new Error("genre inconnu dans liens-relus.json : " + id);
  for (const k of [...E.keys()]) { const [p, c] = k.split(">"); if (off(p, c)) { E.delete(k); n++; hit.add(p + ">" + c); } }
  for (const [, x] of roots) for (const c of [...x.kids]) if (off(names(x.t), c)) { x.kids.delete(c); n++; hit.add(x.t + ">" + c); }
  for (const [q, x] of [...roots]) if (!x.kids.size) roots.delete(q);
  for (const k of X.retirer) if (!k.endsWith(">*") && !hit.has(k)) console.log("retrait sans effet : " + k); console.log(n + " liens retirés à la relecture"); }
/* ---------- les origines sans fiche : seulement celles que citent au moins deux genres, ou la seule origine d'un genre ---------- */
const has = new Set([...E.keys()].map(k => k.split(">")[1])), keep = [...roots].filter(([, x]) => x.kids.size > 1 || [...x.kids].some(i => !has.has(i)));
const nf = R + "noms.json", names = existsSync(nf) ? json(nf) : {}, ask = keep.map(([q]) => q).filter(q => !names[q]);
for (let i = 0; i < ask.length; i += 50) { const part = ask.slice(i, i + 50); let j = null;
  for (let k = 0; k < 5 && !j; k++) { const r = await fetch("https://www.wikidata.org/w/api.php?" + new URLSearchParams({action: "wbgetentities", format: "json", props: "labels", languages: "fr|en|es|de|it|ja", ids: part.join("|")}), {headers: {"user-agent": "genre-lineage-tool/1.0 (educational, sequential requests)"}}); if (r.ok) j = await r.json(); else await W((+(r.headers.get("retry-after") || 0) || 20) * 1000); }
  for (const q of part) { const l = j?.entities?.[q]?.labels || {}; names[q] = ["fr", "en", "es", "de", "it", "ja"].map(x => l[x]?.value || ""); } writeFileSync(nf, JSON.stringify(names)); await W(2500); }
const FIX = existsSync(R + "noms-relus.json") ? json(R + "noms-relus.json") : {}; const low = new Map(Object.keys(FIX).map(k => [k.toLowerCase(), k])), seenFix = new Set(), out = new Set(); for (const [q, n] of Object.entries(names)) { const en = low.get(String(n[1]).replace(/\s*\([^)]*\)$/, "").toLowerCase()), l = en && FIX[en]; if (l === undefined || !en) continue; seenFix.add(en); if (l === null) out.add(q); else names[q] = l.map((x, i) => x || n[i]); }
for (const en of Object.keys(FIX)) if (!seenFix.has(en)) console.log("correction sans effet : " + en);
for (let i = keep.length - 1; i >= 0; i--) if (out.has(keep[i][0])) keep.splice(i, 1);
const up1 = x => x.charAt(0).toUpperCase() + x.slice(1), clean = (x, en) => up1((x || en).replace(/\s*\([^)]*\)$/, "").replace(/[|,<>\n]/g, " "));
const rid = new Map(), RT = []; keep.sort((a, b) => b[1].kids.size - a[1].kids.size).forEach(([q, x], i) => { const n = names[q] || [], en = n[1] || x.t, row = ["fr", "en", "es", "de", "it", "ja"].map((_, k) => clean(n[k], en)); rid.set(q, "_" + i); RT.push("_" + i + "|" + row.join("|")); });
/* ---------- une ligne par genre : ses parents ---------- */
const par = new Map(); for (const [k, v] of E) { const [p, c] = k.split(">"); if (!par.has(c)) par.set(c, []); par.get(c).push(p + (v !== 2 && v & 1 && v > 1 ? "*" : "")); } for (const [q, x] of keep) for (const c of x.kids) { if (!par.has(c)) par.set(c, []); par.get(c).push(rid.get(q)); }
const KIN = [...par].sort((a, b) => a[0] < b[0] ? -1 : 1).map(([c, L]) => c + "<" + L.join(",")).join("\n");
/* ---------- la face de chaque genre ----------
   Note d'un disque : sa notoriété, l'époque où le genre est né, la place de l'artiste dans la liste. Un disque ne sert qu'une fois : quand deux genres
   veulent le même, il va à celui qui y perdrait le plus (l'autre prend son deuxième choix). */
const fame = existsSync(R + "notoriete.json") ? json(R + "notoriete.json") : {}, core = t => ukey(String(t).replace(/(?!^)\s*[([].*$/, "").replace(/\s*[-–:]\s*(remaster|deluxe|expanded|live|single|ep).*$/i, "")), FACES = [];
const BAD = /\b(live|en vivo|ao vivo|en public|en concert|best of|the best|greatest|collection|essentials?|anthology|anthologie|hits|karaoke|remix(es|ed)?|soundtrack|bande originale|box set|vol|volume|singles|complete|intégrale|sampler|tribute|platinum|unplugged|sessions?|demos?|rarities|b-sides|medley|instrumentals?|christmas|noël|original album)\b|ベスト|ライブ/i;
const FOUND = new Map(WORLD.map(g => [g.id, new Set(g.fondateurs.map(ukey))])), PICK = existsSync(R + "faces-relues.json") ? json(R + "faces-relues.json") : {};
let known = 0; const wish = new Map(), hand = new Map(), key2 = (a, t) => ukey(a) + "|" + core(t);
/* choix relus à la main : « artiste|titre », cherché dans la Sélection puis dans le bac du genre */
for (const [id, v] of Object.entries(PICK)) { const [pa, pt] = v.split("|"), k = ukey(pa) + "|" + ukey(pt); let row = null;
  for (const x of SCENES10) for (const it of x.items) if (!row && ukey(it.a) + "|" + ukey(it.t) === k) { const h = SELECTION_APPLE.get(k); if (h) row = [h.id, it.t, it.y, h.cover.replace(/^https:\/\/is1-ssl\.mzstatic\.com\/image\/thumb\//, "").replace(/\/\d+x\d+bb\.jpg$/, ""), h.cc, "", it.a]; }
  const file = "public/bac/" + id + ".json"; if (!row && existsSync(file)) { const J = json(file); for (const a of WORLD_ARTISTS.get(id) || []) for (const r of J[a.am || ukey(a.n)] || []) if ((ukey(r[6] || a.n) === ukey(pa) || ukey(a.n) === ukey(pa)) && (ukey(r[1]) === ukey(pt) || (!row && core(r[1]) === core(pt)))) row = [...r.slice(0, 6), r[6] || a.n]; }
  if (row && row[3]) hand.set(id, {r: row, a: {n: row[6]}, n: 1}); else console.log("choix introuvable : " + id + " → " + v); }
for (const [id, {y: born}] of inAtlas) {
  const file = "public/bac/" + id + ".json"; if (!existsSync(file)) continue; const J = json(file), arts = (WORLD_ARTISTS.get(id) || ARTISTS?.[id] || []).filter(x => J[x.am || ukey(x.n)]), L = [];
  arts.forEach((a, i) => { const rows = J[a.am || ukey(a.n)] || [], fm = new Map((fame[a.am] || []).map(([t, n]) => [core(t), n])); rows.forEach((r, j) => { if (!r[3]) return;
    const n = BAD.test(r[1]) ? 0 : fm.get(core(r[1])) || 0, near = !born || !r[2] ? 0 : r[2] < born - 3 ? -40 : r[2] <= born + 12 ? 60 : r[2] <= born + 25 ? 35 : 0;
    L.push({r, a, n, s: n * 10 + near + (FOUND.get(id)?.has(ukey(a.n)) ? 150 : 0) - i * 3 - (r[5] ? 25 : 0) - (BAD.test(r[1]) ? 200 : 0) - (/deluxe|remaster|expanded|edition/i.test(r[1]) ? 2 : 0) - j * .02}); }); });
  if (L.length) wish.set(id, L.sort((x, y) => y.s - x.s).slice(0, process.argv[2] === "candidats" ? 4000 : 60));
}
if (process.argv[2] === "candidats") { const deg = new Map(); for (const k of E.keys()) for (const x of k.split(">")) deg.set(x, (deg.get(x) || 0) + 1);
  const only = (process.argv[5] || "").split(",").filter(Boolean), best = L => { const s = new Set(); return L.filter(x => { const k = ukey(x.a.n); if (s.has(k)) return false; s.add(k); return true; }); };
  const L = only.length ? only : [...wish.keys()].sort((a, b) => (deg.get(b) || 0) * 2 + popularite(b) - (deg.get(a) || 0) * 2 - popularite(a)).slice(+process.argv[3] || 0, +process.argv[4] || 90);
  for (const id of L) console.log(id + ": " + best(wish.get(id) || []).slice(0, only.length ? 26 : 7).map(x => x.a.n.slice(0, 22) + "–" + x.r[1].slice(0, 30) + " " + x.r[2]).join(" ; ")); process.exit(); }
const used = new Set(), name = x => core(x.r[6] || x.a.n) + "|" + core(x.r[1]);
for (const [id, x] of hand) { wish.delete(id); used.add(name(x)); known++; const {r, a} = x; FACES.push([id, r[0], r[6] || a.n, r[1], r[2] > 1905 ? r[2] : "", r[3], r[4] || ""].map(v => String(v).replace(/[|\n]/g, " ")).join("|")); }
while (wish.size) {
  let best = null; for (const [id, L] of wish) { const free = []; for (const x of L) if (!used.has(name(x))) { free.push(x); if (free.length === 2) break; } if (!free.length) { wish.delete(id); continue; } const lose = free.length > 1 ? free[0].s - free[1].s : 1e6; if (!best || lose > best.lose) best = {id, x: free[0], lose}; }
  if (!best) break; const {r, a, n} = best.x; wish.delete(best.id); used.add(name(best.x)); if (n) known++; FACES.push([best.id, r[0], r[6] || a.n, r[1], r[2] > 1905 ? r[2] : "", r[3], r[4] || ""].map(x => String(x).replace(/[|\n]/g, " ")).join("|"));
}
FACES.sort();
writeFileSync("src/data/racines.ts", `/* =====================================================================
   RACINES : qui vient de qui, entre les genres de l'Atlas (fichier généré par tools/racines/ecrire.mjs : ne pas éditer à la main).
   Liens : encadrés des articles de Wikipédia en anglais, relevés le ${B.le} (CC BY-SA 4.0, source citée à l'écran). Noms : Wikidata (CC0).
   KIN    enfant<parent,parent…   (* = les deux articles le disent ; _n = une origine sans fiche dans l'Atlas)
   ROOTS  _n|fr|en|es|de|it|ja
   ===================================================================== */
export const KIN = ${JSON.stringify(KIN).replace(/\\n/g, "\\n")};
export const ROOTS = ${JSON.stringify(RT.join("\n"))};
`);
writeFileSync("src/data/faces.ts", `/* =====================================================================
   LA FACE D'UN GENRE : un vrai disque, le plus connu de ses artistes vérifiés (fichier généré par tools/racines/ecrire.mjs : ne pas éditer à la main).
   Notoriété : nombre de Wikipédias qui parlent de l'album (Wikidata, CC0). Disque et pochette : catalogue Apple (public/bac).
   genre|numéro Apple|artiste|album|année|pochette|boutique
   ===================================================================== */
export const FACES = ${JSON.stringify(FACES.join("\n"))};
`);
console.log(par.size + " genres avec des parents, " + E.size + " liens (" + [...E.values()].filter(v => v & 1 && v > 1).length + " confirmés des deux côtés), " + late + " écartés par les dates, " + alone + " dits d'un seul côté, " + twice + " à double sens ; " + keep.length + " origines hors Atlas ; " + FACES.length + " faces, " + known + " connues de Wikipédia");
if (process.argv[2] === "noms") console.log(RT.map(x => x.split("|").slice(1).join("/")).join("\n"));
if (process.argv[2] === "faces") console.log(FACES.map(x => x.split("|")).map(x => x[0] + ": " + x[2] + " – " + x[3] + " (" + x[4] + ")").join("\n"));
for (const id of ["usjazz", "usrock", "hiphop"]) console.log(id, "<", (par.get(id) || []).join(" "), "| >", [...E.keys()].filter(k => k.startsWith(id + ">")).map(k => k.split(">")[1]).slice(0, 14).join(" "), "|", (FACES.find(x => x.startsWith(id + "|")) || "").split("|").slice(2, 5).join(" – "));
