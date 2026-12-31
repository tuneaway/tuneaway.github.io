/* =====================================================================
   TROUVER UN MORCEAU PRÉCIS CHEZ APPLE (« Artiste – Titre »), sur son disque d'origine, avec un extrait à écouter.
   Sert au Mélangeur (tools/melange) et à Remonter le temps (tools/temps). Rien n'est deviné : titre ET artiste doivent correspondre, sinon null.
   Artistes dont on connaît le numéro Apple : 8 par question ; les autres : une recherche chacun. Une question toutes les 3,3 s, reprise possible (cache).
   ===================================================================== */
import {existsSync, readFileSync, writeFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
const at = p => fileURLToPath(new URL(p, import.meta.url)), CACHE = at("morceaux.json"), PACE = 3300, wait = ms => new Promise(r => setTimeout(r, ms));
export const ukey = s => String(s || "").toLowerCase().replace(/æ/g, "ae").replace(/œ/g, "oe").replace(/ø/g, "o").replace(/ß/g, "ss").replace(/ł/g, "l").replace(/ı/g, "i").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\p{L}\p{N}]+/gu, "");
/** un titre sans ses parenthèses ni « - Remastered 2011 » */
export const bare = t => ukey(String(t).replace(/\s*[([].*?[)\]]/g, "").replace(/\s+-\s+(\d{4}\s+)?(remaster|single|album|mono|stereo|radio|original|live|edit|version|feat|from|7"|12").*$/i, "")) || ukey(t);
const firstOf = a => String(a).split(/\s+(?:feat\.?|ft\.?|featuring|with|x)\s+/i)[0];
const whoKey = a => ukey(firstOf(a).replace(/^the\s+/i, "").replace(/&/g, "and"));
/** même artiste, à « The », « & His… » ou un invité près (Wikidata, MusicBrainz : deux listes de noms à rapprocher) */
export const sameWho = (found, asked) => { const f = whoKey(found), a = whoKey(asked); if (!f || !a) return false; return f === a || (a.length > 3 && f.includes(a)) || (f.length > 3 && a.includes(f)); };
/** les noms crédités, un par un, en mots simples : « Bizarrap & Shakira » → ["bizarrap", "shakira"] */
const words = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim().replace(/^the /, ""), names = a => String(a).split(/\s*[,/+]\s*|\s+(?:&|x|and|with|et|y|feat\.?|ft\.?|featuring|vs\.?)\s+/i).map(words).filter(Boolean);
/** chez Apple : l'artiste demandé est nommé en PREMIER. « Brother Dave » n'est pas Dave, « VIZE, Tokio Hotel & FOURTY » est une reprise de 2024, une troupe qui chante Brel n'est pas Brel */
export function leads(found, asked) {
  const f = words(found), a = words(asked), F = names(found)[0] || "", A = names(asked)[0] || "", has = (long, short) => (" " + long + " ").includes(" " + short + " ") && (short.includes(" ") || short.length > 6);
  return !!f && !!a && (whoKey(found) === whoKey(asked) || F === A || F === a || f === A || (F.split(" ").length < 6 && has(F, A)) || has(A, F));
}
const sameSong = (found, asked) => ukey(found) === ukey(asked) || bare(found) === bare(asked);
/** sur un disque choisi à la main : à une lettre doublée près (Apple écrit « Guiness ») et sans « The » */
const nearSong = (found, asked) => { const flat = s => bare(String(s).replace(/^the\s+/i, "")).replace(/(.)\1+/g, "$1"); return sameSong(found, asked) || flat(found) === flat(asked); };
const VARIOUS = /^(various|multi-interpr|v\.?\s?a\.?$|varios|artisti vari|verschiedene)/i, BEST = /best of|greatest|hits|anthology|collection|essential|ultimate|platinum|very best|the definitive|compilation|number ones|singles|gold\b|antholog|int[eé]grale|les plus belles|soundtrack|original motion|karaoke|tribute|playlist|100 |top \d|masterpieces|box set|complete/i;
const LIVE = /\blive\b|en concert|unplugged|\bremix(es|ed)?\b|\bmix\b|acoustic|instrumental|karaoke|demo|session|a cappella|sped up|slowed|re-?recorded/i;
/** ce qui n'est PAS la chanson qu'on a demandée : remix, concert, acoustique, réenregistrement… (« Radio Edit », « Remastered », « feat. » restent bons) */
const OTHER = /\b(re)?mix(ed|es)?\b|\blive\b|en vivo|en directo|en concert|acousti|akusti|unplugged|instrumental|karaoke|\bdemo\b|rehearsal|\bdub\b|disco version|\bclub\b|\b20[012]\d version|re-?record|a ?cappella|medley|workout|sped up|slowed|broeder|alt\.? ?radio|alternate|alternative version|\brework(ed)?\b|re-?imagin|jhankar|lo-?fi/i;
const extra = t => [...String(t).matchAll(/[([]([^)\]]*)[)\]]/g)].map(m => m[1]).join(" ") + " " + String(t).split(/\s-\s/).slice(1).join(" ");
export const other = (found, asked) => OTHER.test(extra(found)) && !OTHER.test(asked);
/** un disque de concert, de remix ou de troupe : pas la chanson qu'on a connue */
const STAGE = /\blive\b|en vivo|en directo|en concert|ao vivo|unplugged|olympia|montreux|\btour \w+ \d\d|remix|\breworks?\b|jhankar|broadway|cast recording|ballet|tribute|karaoke/i;
/** relus à la main (relus.txt) : « artiste|titre » accepté tel que trouvé, ou « artiste|titre|numéro » à prendre sur ce disque-là */
const OKED = new Map((existsSync(at("relus.txt")) ? readFileSync(at("relus.txt"), "utf8").split("\n") : []).map(l => l.trim()).filter(l => l && l[0] !== "#").map(l => { const p = l.split("|"); return [ukey(p[0]) + "|" + ukey(p[1]), +p[2] || 0]; }));
/** la ligne gardée est bien le morceau demandé : bon artiste, bonne version, pas un concert */
export const fits = (r, x) => { const ok = OKED.get(ukey(x.a) + "|" + ukey(x.t)); return ok !== undefined ? !ok || r[0] === ok : (leads(r[5], x.a) && !other(r[6], x.t) && (LIVE.test(x.t) || !STAGE.test(r[1]))); };
/** le meilleur disque pour ce morceau : l'album d'origine, puis le plus ancien, puis le single ; jamais un karaoké ni une compilation « Multi-interprètes » si on peut faire autrement */
function best(list, a, t, id) {
  const wantLive = LIVE.test(t), ok = list.filter(x => x.wrapperType === "track" && x.kind === "song" && x.previewUrl && x.collectionId && sameSong(x.trackName, t) && !other(x.trackName, t) && !/\bmix(ed)?\b.*\bdj\b|\bdj\b.*\bmix\b|remixes/i.test(x.collectionName || "") && ((id && x.artistId === id) || leads(x.artistName, a)) && (wantLive || !STAGE.test(x.collectionName || "")) && !/karaoke|tribute|made famous|originally performed|in the style of/i.test(x.artistName + x.collectionName + x.trackName));
  const cost = x => { const c = x.collectionName || "", y = +String(x.releaseDate).slice(0, 4) || 2100; return (VARIOUS.test(x.collectionArtistName || "") ? 60 : 0) + (BEST.test(c) ? 30 : 0) + (!wantLive && LIVE.test(x.trackName) ? 90 : 0) + (!wantLive && LIVE.test(c) ? 45 : 0) + (x.trackCount < 4 ? 14 : 0) + (/deluxe|expanded|anniversary|edition/i.test(c) ? 4 : 0) + (ukey(x.trackName) === ukey(t) ? 0 : 3) + (y - 1900) * .12 + (x.trackCount > 45 ? 12 : 0); };
  const b = ok.sort((p, q) => cost(p) - cost(q))[0]; if (b) b.first = Math.min(...ok.map(x => +String(x.releaseDate).slice(0, 4) || 9999)); return b || null;
}
const COVER = /^https:\/\/is\d+-ssl\.mzstatic\.com\/image\/thumb\/(.+)\/100x100bb\.\w+$/;
/** ce qu'on garde : [numéro du disque, titre du disque, année, pochette, pays (« » = FR), artiste, titre exact chez Apple, nombre de pistes, année la plus ancienne vue] */
const pack = (x, cc) => x && [x.collectionId, x.collectionName.replace(/\s+-\s+(Single|EP)$/i, ""), +String(x.releaseDate).slice(0, 4) || 0, COVER.exec(x.artworkUrl100 || "")?.[1] || x.artworkUrl100, cc === "FR" ? "" : cc, x.artistName, x.trackName, x.trackCount, x.first];
let last = 0, asked = 0;
async function ask(path) {
  for (let k = 0; k < 9; k++) {
    const slot = Math.max(Date.now(), last + PACE); last = slot; await wait(slot - Date.now()); asked++;
    try { const r = await fetch("https://itunes.apple.com/" + path, {signal: AbortSignal.timeout(40000)}); if (r.ok) return (await r.json()).results; console.log("Apple", r.status); await wait(r.status === 403 || r.status === 429 ? 60000 : 5000); } catch (e) { console.log("Apple", e.message); await wait(5000); }
  }
  throw new Error("Apple ne répond plus");
}
/** les numéros Apple déjà vérifiés dans l'appli : nom → numéro (un nom porté par deux artistes n'est pas gardé) */
export function knownArtists() {
  const M = new Map(), bad = new Set(), put = (n, id) => { const k = whoKey(n); if (!k) return; if (M.has(k) && M.get(k) !== +id) bad.add(k); M.set(k, +id); };
  for (const l of readFileSync(at("../../src/data/mondial-artistes.ts"), "utf8").split("\n")) { const m = /^\w+\|(.+)$/.exec(l); if (m) for (const x of m[1].split(";")) { const [n, , am] = x.split(","); if (n && /^\d+$/.test(am || "")) put(n, am); } }
  const wd = at("../temps/chansons-brutes.json"); if (existsSync(wd)) for (const L of Object.values(JSON.parse(readFileSync(wd, "utf8")))) for (const x of L) for (const p of Object.values(x.p)) if (p.am.length === 1) put(p.n, p.am[0]);
  bad.forEach(k => M.delete(k)); return M;
}
/** list = [{a, t, am?}] → Map("artiste|titre" → ligne ou null) ; search: false = seulement les artistes connus, par groupes */
export async function findSongs(list, {known = new Map(), search = true, log = console.log} = {}) {
  const had = existsSync(CACHE) ? JSON.parse(readFileSync(CACHE, "utf8")) : {}, key = x => ukey(x.a) + "|" + ukey(x.t), save = () => writeFileSync(CACHE, "{\n" + Object.entries(had).map(([k, v]) => JSON.stringify(k) + ":" + JSON.stringify(v)).join(",\n") + "\n}\n");
  /* ce qui avait été gardé avec une règle plus large est redemandé */
  for (const x of list) { const k = key(x), r = had[k]; if (r ? !fits(r, x) : r === null && OKED.get(k)) delete had[k]; }
  const todo = [...new Map(list.filter(x => had[key(x)] === undefined).map(x => [key(x), x])).values()], byArt = new Map();
  for (const x of todo) { const id = x.am || known.get(whoKey(x.a)); if (id) { const l = byArt.get(+id) || []; l.push(x); byArt.set(+id, l); } }
  const ids = [...byArt.keys()].filter(id => !had["#" + id] || byArt.get(id).some(x => x.am)); log(`${todo.length} morceaux à trouver, ${ids.length} artistes connus`);
  /* quatre questions en route à la fois : Apple met 10 s à répondre à 1 600 morceaux, mais n'en reçoit jamais plus de 18 par minute */
  let at8 = 0; await Promise.all([0, 1, 2, 3].map(async () => { while (at8 < ids.length) {
    const i = at8; at8 += 8; const part = ids.slice(i, i + 8), got = new Map(); let cur = null;
    for (const r of await ask(`lookup?id=${part.join(",")}&entity=song&limit=200&country=FR`)) { if (r.wrapperType === "artist") { cur = []; got.set(r.artistId, cur); } else if (cur) cur.push(r); }
    for (const id of part) { had["#" + id] = 1; for (const x of byArt.get(id)) { const b = best(got.get(id) || [], x.a, x.t, id); if (b) had[key(x)] = pack(b, "FR"); } }
    if (i % 80 === 0) { save(); log(`groupes ${i / 8}/${Math.ceil(ids.length / 8)}`); }
  } }));
  save(); const rest = todo.filter(x => had[key(x)] === undefined); log(`${todo.length - rest.length} trouvés par groupes, ${rest.length} à chercher un par un`); let n = 0;
  if (search) for (const x of rest) {
    const on = OKED.get(key(x)); if (on) { const b = (await ask(`lookup?id=${on}&entity=song&country=FR`)).find(r => r.wrapperType === "track" && r.previewUrl && nearSong(r.trackName, x.t)); had[key(x)] = pack(b, "FR") || null; if (!b) log("pas sur ce disque : " + x.a + " – " + x.t); continue; }
    const q = encodeURIComponent(firstOf(x.a) + " " + x.t.replace(/[()[\]]/g, " ")); let r = null, cc = "FR";
    for (cc of /[\u3040-\u30ff\u4e00-\u9fff]/.test(x.a + x.t) ? ["JP", "FR"] : ["FR", "US"]) { r = best(await ask(`search?term=${q}&entity=song&limit=25&country=${cc}`), x.a, x.t); if (r) break; }
    had[key(x)] = pack(r, cc); if (++n % 25 === 0) { save(); log(`un par un ${n}/${rest.length}`); }
  }
  save(); log(`${asked} questions posées`); return new Map(list.map(x => [key(x), had[key(x)] || null]));
}
