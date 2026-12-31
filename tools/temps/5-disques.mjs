/* REMONTER LE TEMPS, étape 5 : public/temps/<année>.json, les disques qui couvrent le globe cette année-là, chacun chez l'artiste qui l'a fait.
   Un disque entre si : l'artiste est vérifié (Atlas) et son pays connu (Wikidata) ; le disque est chez Apple (public/bac) ; son année est sûre :
   · Wikidata donne sa première sortie (même titre, même artiste) ; · ou Apple le date d'avant 1986, sans mention de réédition (une date ancienne est celle du disque, pas celle d'un nouveau pressage).
   · et l'artiste était bien là : un autre de ses disques, ou ses décennies vérifiées, à moins de six ans (une date isolée est une erreur du catalogue).
   Au moindre doute, il reste dehors. Un disque par artiste ; les plus connus d'abord ; au plus MAX par année et PAYS par pays, pour que chaque continent ait les siens.
   node tools/temps/5-disques.mjs   Ligne : [numéro Apple, disque, année, pochette, boutique, format, artiste, pays, lon, lat] */
import {createServer} from "vite"; import {mkdirSync, readdirSync, readFileSync, writeFileSync} from "node:fs"; import {fileURLToPath} from "node:url";
const at = p => fileURLToPath(new URL(p, import.meta.url)), json = p => JSON.parse(readFileSync(at(p), "utf8")), MAX = 80, PAYS = 14, OLD = 1986;
const s = await createServer({configFile: false, server: {middlewareMode: true, hmr: false, ws: false}, appType: "custom", logLevel: "error", optimizeDeps: {noDiscovery: true}}), load = f => s.ssrLoadModule("/src/" + f);
const {WORLD_ARTISTS} = await load("data/mondial-artistes.ts"), {SCENE_AM, SCENE_F} = await load("data/scenes-apple.ts"), {ARTISTS} = await load("data/artists.js"), {ukey} = await load("core/util.ts"), {COUNTRIES} = await load("data/countries.js"), {allYears, hitsOf} = await load("features/temps/annees.ts");
const HOME = json("origines.json"), OUT = json("parutions.json"), LL = new Map(COUNTRIES.map(c => [c.c, c.ll])), bare = t => ukey(String(t).replace(/\s*[([].*?[)\]]/g, "").replace(/\s[-–:]\s.*(?:remaster|edition|version|soundtrack).*$/i, "")) || ukey(t);
/** relu à la main : le pays où sa musique se faisait, quand Wikidata donne celui de la naissance */
const HERE = {"Dalida": ["FR", [2.33, 48.89]], "Léo Ferré": ["FR", [2.35, 48.86]], "Grandmaster Flash & The Furious Five": ["US", [-73.92, 40.83]], "Grandmaster Flash": ["US", [-73.92, 40.83]],
  "Percy Faith": ["US", [-74, 40.72]], "Santana": ["US", [-122.42, 37.76]], "French Montana": ["US", [-73.9, 40.85]], "Mylène Farmer": ["FR", [2.2, 48.8]], "Nino Ferrer": ["FR", [2.35, 48.86]], "Carla Bruni": ["FR", [2.3, 48.86]], "Aya Nakamura": ["FR", [2.5, 48.93]],
  "TOWA TEI": ["JP", [139.7, 35.68]], "Towa Tei": ["JP", [139.7, 35.68]], "Diomedes Díaz": ["CO", [-73, 10.77]], "Helmut Zacharias": ["DE", [13.4, 52.5]], "Goran Bregović": ["BA", [18.4, 43.85]], "Aphex Twin": ["UK", [-5.05, 50.26]], "Keith Urban": ["AU", [153.1, -27.2]], "Gotye": ["AU", [144.96, -37.8]], "Damso": ["BE", [4.35, 50.85]]}, HAND = new Map(Object.entries(HERE).map(([n, v]) => [ukey(n), v]));
/** relu à la main : origine douteuse, ou un autre artiste du même nom */
const OUT_OF = new Set(["Tommy Lee", "Branislav Zivkovic", "Juan Montoya", "Pepe Torres", "Anita Mui", "梅艷芳", "Annie"]);
const NOT = /hitovi|tr[eé]sors|concert|zénith|théâtre|théatre|retrospect|archives|lost tapes|anth[oó]l|\bmix\)|outtake|bootleg|\btour\b|on stage|best of|greatest|\bhits\b|collection|essential|antholog|ultimate|karaok|tribute|lo mejor|[eé]xitos|sucessos|meilleur|int[eé]gral|antolog|colecci|cole[cç]|compilation|\bpresents\b|classics|masters|legend|the very|singles|complete|remaster|remix|anniversary|anniversaire|deluxe|expanded|edition|édition|édición|reissue|bonus|\bvol(?:ume|\.)?\s*\d|\blive\b|en vivo|ao vivo|sessions|outtakes|rarities|demos|\d{4}\s*[-–]\s*\d{2,4}/i;
/** qui est qui : numéro Apple → nom et notoriété */
const who = new Map(); for (const L of WORLD_ARTISTS.values()) for (const a of L) if (a.am) who.set(String(a.am), {n: a.n, f: a.f, dec: a.dec}); for (const a of ARTISTS) { const k = ukey(a.n), am = SCENE_AM.get(k); if (am) who.set(String(am), {n: a.n, f: SCENE_F.get(k) || 0, dec: []}); }
const byName = new Map([...SCENE_AM].map(([k, v]) => [k, String(v)])), years = new Set(allYears()), Y = new Map([...years].map(y => [y, new Map()])); let seen = 0, wd = 0, old = 0;
for (const f of readdirSync(at("../../public/bac"))) for (const [k, L] of Object.entries(json("../../public/bac/" + f))) {
  const am = who.has(k) ? k : byName.get(k), a = am && who.get(am), r0 = a && HAND.get(ukey(a.n)), h = r0 ? {c: [r0[0]], ll: r0[1], at: r0[0]} : am && HOME[am]; if (!a || OUT_OF.has(a.n) || !h || h.c.length !== 1 && !(h.at && h.c.includes(h.at))) continue;
  const iso = h.c.length === 1 ? h.c[0] : h.at, cc = iso === "GB" ? "UK" : iso, ll = h.ll && h.at === iso ? h.ll : LL.get(cc); if (!ll) continue; const known = new Map(); for (const [y, n, ...ts] of OUT[am] || []) for (const t of ts) { const b = bare(t), had = known.get(b); if (!had || y < had.y) known.set(b, {y, n}); }
  for (const r of L) {
    if (r[5] || NOT.test(r[1]) || r[6] && (OUT_OF.has(r[6]) || !ukey(r[6]).includes(ukey(a.n)))) continue; seen++; const p = known.get(bare(r[1])); let y = 0, n = 0; if (p && p.y <= (r[2] || 9999) + 1) { y = p.y; n = p.n; wd++; } else if (r[2] && r[2] < OLD) { y = r[2]; old++; } const M = Y.get(y); if (!M) continue;
    const dated = /\b(?:19|20)\d\d\b/.exec(r[1]); if (dated && +dated[0] !== y) continue;
    const here = d => Math.abs(d - y) <= 6, there = a.dec.some(d => y >= d - 1 && y <= d + 10) || (OUT[am] || []).some(([d, , ...ts]) => here(d) && !ts.some(t => bare(t) === bare(r[1]))) || L.filter(o => o !== r && here(o[2])).length > 1; if (!there) continue;
    const score = a.f + n * 1.6 + (r[2] === y ? .5 : 0), had = M.get(am); if (!had || had.score < score) M.set(am, {score, cc, row: [r[0], r[1], y, r[3], r[4], r[5], r[6] || a.n, cc, +ll[0].toFixed(1), +ll[1].toFixed(1)]});
  }
}
mkdirSync(at("../../public/temps"), {recursive: true}); let total = 0; const thin = [], lands = new Set();
for (const [y, M] of Y) {
  const done = new Set(hitsOf(y).map(h => ukey(h.al.a))), per = {}, rows = [], all = [...M.values()].sort((a, b) => b.score - a.score);
  for (const most of [3, PAYS]) for (const x of all) { if (rows.length >= MAX) break; const k = ukey(x.row[6]); if (done.has(k) || (per[x.cc] || 0) >= most) continue; done.add(k); per[x.cc] = (per[x.cc] || 0) + 1; lands.add(x.cc); rows.push(x.row); }   // d'abord trois par pays, puis les plus connus
  writeFileSync(at(`../../public/temps/${y}.json`), "[\n" + rows.map(r => JSON.stringify(r)).join(",\n") + "\n]\n"); total += rows.length; thin.push(y + ":" + rows.length + "/" + Object.keys(per).length);
}
/* où chanter les chansons choisies à la main (data/annees.ts) : la ville de l'artiste quand elle est connue et bien dans ce pays, sinon 0 (le milieu du pays) */
const AM = new Map([...who].map(([am, a]) => [ukey(a.n), am])), spot = h => { const k = ukey(h.al.a), r = HAND.get(k), o = HOME[AM.get(k) || byName.get(k)], [c, ll] = r || (o ? [o.at === "GB" ? "UK" : o.at, o.ll] : []); return ll && c === h.cc ? ll.map(x => +x.toFixed(1)) : 0; }; let placed = 0;
for (const y of years) { const f = at(`../../public/temps/${y}.json`), at0 = hitsOf(y).map(spot); placed += at0.filter(Boolean).length; writeFileSync(f, '{"at":' + JSON.stringify(at0) + ',\n"d":' + readFileSync(f, "utf8").trim() + "}\n"); } console.log("chansons placées dans leur ville", placed);
console.log("disques regardés", seen, "| année par Wikidata", wd, "| par Apple (anciens)", old, "| gardés", total, "| pays", lands.size); console.log(thin.join(" ")); console.log([...lands].sort().join(" ")); process.exit(0);
