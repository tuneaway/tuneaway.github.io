/* =====================================================================
   DONNÉES MUSICALES : Apple seul (iTunes Search API, gratuite, sans clé, catalogue français d'abord).
   Depuis le 26/12/2026 (demande de Tao), Deezer ne sert plus à rien ici : ni extraits, ni pochettes, ni recherche.
   · Une seule file d'attente : 4 demandes d'avance, puis une toutes les 3,75 s = 20 par minute au plus. Ce que la personne
     attend passe devant ; ce qui se prépare à l'avance laisse toujours une place libre.
   · Réponses gardées : discographies et pistes 7 jours, disques trouvés 10 jours, recherches 10 minutes.
   · La Sélection et les artistes vérifiés ont leur numéro Apple préparé à l'avance (tools/apple/) : rien à chercher.
   · Panne ≠ introuvable : une panne lève une erreur, elle n'est jamais gardée comme une réponse vide.
   · Disques enregistrés autrefois avec Deezer (« dz… ») : même identifiant, pistes retrouvées chez Apple par titre + artiste.
   ===================================================================== */
const CONFIG = {source: typeof location !== "undefined" && new URLSearchParams(location.search).has("mock") ? "mock" : "itunes", cacheDays: 7, timeoutMs: 6000};
import {rng, hashStr, wait, ukey, bareTitle, tkey, enough} from "../core/util";
import {t as T} from "../i18n/i18n";
import {fetchT, rests} from "./net";
import {SELECTION_APPLE} from "../data/selection-apple";
import {WORLD_ARTISTS} from "../data/artistes";
import {ARTISTS} from "../data/artists";

const PAIRS = [["#c8553d","#f2b36b"],["#2f6f73","#9fd6c4"],["#6a4c93","#f28fad"],["#1d3557","#a8c7e7"],["#b8860b","#f6e27a"],
  ["#3b6e3b","#d4e79e"],["#0f4c5c","#e36414"],["#9a031e","#fb8b24"],["#5f0f40","#e9b44c"],["#264653","#e9c46a"],["#7b2d26","#f0d9b5"],["#2b2d42","#ef8354"]];

const safeUrl = u => (typeof u === "string" && /^https:\/\/[^\s"'()<>\\]+$/.test(u)) ? u : null;
export function sanitizeAlbum(a) {
  if (!a || typeof a.t !== "string" || !a.t) return null;
  const [c1, c2] = PAIRS[hashStr(a.id || a.t) % PAIRS.length];
  return {id: String(a.id), t: a.t.slice(0, 80), a: String(a.a || "").slice(0, 80), c1, c2, p: hashStr(a.id || a.t) % 6,
    cover: safeUrl(a.cover), preview: safeUrl(a.preview), url: safeUrl(a.url), year: Number.isFinite(+a.year) && +a.year > 0 ? +a.year : null,
    genre: typeof a.genre === "string" && a.genre ? a.genre.slice(0, 30) : null, fmt: ["album", "ep", "single"].includes(a.fmt) ? a.fmt : "album"};
}

const offline = () => typeof navigator !== "undefined" && navigator.onLine === false;
export function jsonp(url) {
  return new Promise((resolve, reject) => {
    const cb = "vb_" + Math.random().toString(36).slice(2), s = document.createElement("script");
    /* réponse arrivée trop tard : ignorée sans erreur, puis oubliée */
    const finish = (fn, v) => { clearTimeout(timer); window[cb] = () => {}; setTimeout(() => { delete window[cb]; }, 60000); s.remove(); fn(v); };
    const timer = setTimeout(() => finish(reject, new Error(T("délai dépassé"))), CONFIG.timeoutMs);
    window[cb] = d => finish(resolve, d);
    s.onerror = () => finish(reject, new Error(T("réseau")));
    s.src = url + (url.includes("?") ? "&" : "?") + "callback=" + cb;
    document.head.appendChild(s);
  });
}

/* ---------- la file d'attente ---------- */
export const PER_MINUTE = 20;
const lim = {tokens: 4, max: 4, every: 3750, last: performance.now(), queue: [], timer: 0};
/** à partir de cette priorité, quelqu'un attend devant l'écran : la dernière place lui est réservée */
export const NOW = -9;
function refill() {
  const now = performance.now(), add = Math.floor((now - lim.last) / lim.every);
  if (add > 0) { lim.tokens = Math.min(lim.max, lim.tokens + add); lim.last = lim.tokens === lim.max ? now : lim.last + add * lim.every; }
}
function pump() {
  clearTimeout(lim.timer); refill();
  lim.queue.sort((a, b) => a.prio - b.prio);
  while (lim.queue.length && lim.tokens > (lim.queue[0].prio <= NOW ? 0 : 1)) {
    const job = lim.queue.shift(); if (lim.tokens === lim.max) lim.last = performance.now(); lim.tokens--;
    job.run().then(job.res, job.rej);
  }
  if (lim.queue.length) lim.timer = setTimeout(pump, Math.max(200, lim.every - (performance.now() - lim.last)));
}
const limited = (run, prio, tag) => new Promise((res, rej) => { lim.queue.push({run, prio, tag, res, rej}); pump(); });
export function bump(tag, prio = -1) { let n = 0; lim.queue.forEach(j => { if (j.tag === tag && j.prio > prio) { j.prio = prio; n++; } }); if (n) pump(); }
/** une recherche tapée remplace la précédente : celle-ci ne prend pas une place pour rien */
export const STALE = "remplacée";
function drop(tag) { const L = lim.queue.filter(j => j.tag === tag); lim.queue = lim.queue.filter(j => j.tag !== tag); L.forEach(j => j.rej(new Error(STALE))); }

/* ---------- Apple ne répond pas : on arrête d'insister un moment (net.ts) ---------- */
export const net = {err: ""};
const rest = rests.apple;
try { localStorage.removeItem("vb8:itdown"); } catch (e) { /* ancien repère de panne (12 h) : supprimé avec Deezer */ }
const markDown = () => { if (!offline()) rest.fail(); };
export const itunesDown = () => offline() || rest.on();
const sleep = ms => new Promise(r => setTimeout(r, ms));
/** ms = le temps de tout recevoir ; mute = sans le moindre début de réponse au bout de ce temps, on n'attend pas la fin */
async function viaFetch(url, ms, mute = ms) {
  const ac = typeof AbortController !== "undefined" ? new AbortController() : null, stop = () => ac && ac.abort(), all = setTimeout(stop, ms), head = setTimeout(stop, mute);
  try { const r = await fetch(url, {mode: "cors", signal: ac ? ac.signal : undefined}); clearTimeout(head); if (!r.ok) throw new Error("http " + r.status); return await r.json(); } finally { clearTimeout(all); clearTimeout(head); }
}
/** les grosses questions (ms) : Apple met 3 à 6 s avant de commencer à répondre */
const MUTE_MS = 9000;
/** une question à Apple ; il refuse parfois une demande au hasard : 3 essais espacés, chacun compté dans la limite. Une grosse question restée deux fois sans réponse n'est pas reposée. */
async function ask(path, prio = 0, tag = "", asked = false, ms = 0) {
  /* asked = la personne vient de taper une recherche ou d'ouvrir une page : essayé même pendant la pause qui suit un refus */
  const paused = () => offline() || !asked && itunesDown();
  if (paused()) throw new Error(net.err || "apple");
  const url = "https://itunes.apple.com/" + path; let last, mute = 0;
  for (let k = 0; k < 3; k++) {
    try { const d = await limited(() => k < 2 || ms ? ms ? viaFetch(url, ms, MUTE_MS) : viaFetch(url, k ? 6000 : 4000) : jsonp(url), prio, tag); net.err = ""; rest.ok(); return d; }
    catch (e) { last = e; if (e && e.message === STALE) throw e; net.err = String(e && e.message || e); if (paused() || ms && e && e.name === "AbortError" && mute++) break; if (k < 2) await sleep(k ? 1500 : 500); }
  }
  markDown(); throw last;
}
/** « Tester la connexion » (Réglages › Écoute) */
export async function probe() {
  const out = [], t = performance.now();
  try { const d = await limited(() => viaFetch("https://itunes.apple.com/search?term=jack+johnson&entity=song&limit=1&country=FR", 6000), NOW - 1, "probe"); rest.ok(); out.push(["Apple Music", T("ok ({0} résultat, {1} ms)", {0: d.resultCount || 0, 1: Math.round(performance.now() - t)}), true]); } catch (e) { out.push(["Apple Music", T("échec : {0}", {0: e && e.message}), false]); }
  try { await fetch("https://is1-ssl.mzstatic.com/image/thumb/Music/v4/00/00/00/00000000-0000-0000-0000-000000000000/x.jpg", {mode: "no-cors"}); out.push([T("images Apple"), T("joignables"), true]); } catch (e) { out.push([T("images Apple"), T("échec : {0}", {0: e && e.message}), false]); }
  return out;
}
const rows = d => d && Array.isArray(d.results) ? d.results : [];
const enc = encodeURIComponent;

/* ---------- lire les réponses d'Apple ---------- */
const big = u => u ? String(u).replace(/\/100x100bb\./, "/600x600bb.") : null;
const shortT = s => String(s).replace(/\s+-\s+(Single|EP)$/i, "");
const fmtOf = r => /\s-\sSingle$/i.test(r.collectionName) || (r.trackCount && r.trackCount <= 3) ? "single" : /\s-\sEP$/i.test(r.collectionName) || (r.trackCount && r.trackCount <= 6) ? "ep" : "album";
/** une ligne « album » (ou l'album d'une ligne « morceau ») → notre album */
const albumOf = (r, cc, a) => r.collectionId && r.collectionName ? mk({id: String(r.collectionId), appleId: r.collectionId, t: shortT(r.collectionName), a: a || r.collectionArtistName || r.artistName, cover: big(r.artworkUrl100),
  year: (r.releaseDate || "").slice(0, 4), url: r.collectionViewUrl, genre: r.primaryGenreName, src: "apple", cc: cc === "FR" ? null : cc, fmt: fmtOf(r)}) : null;
const mk = o => { const a = sanitizeAlbum(o); if (!a) return null; return {...a, y0: o.y0 || null, src: o.src || srcOf(o), sc: o.sc || null, appleId: o.appleId || null, dzId: o.dzId || null, cc: o.cc || null}; };
export const srcOf = al => String(al && al.id || "").startsWith("dz") ? "deezer" : "apple";
/** compilations, best-of et live (anglais, espagnol, portugais, français, italien) : jamais proposés comme albums */
export const COMPILATION = /best of|greatest|collection|essential|anthology|hits|ultimate|platinum|gold|\blive\b|the great |grandes [eé]xitos|[eé]xitos|lo mejor|sus mejores|o melhor|grandes sucessos|meilleur|succ[eè]s|int[eé]gral|antolog|colecci[oó]n|cole[cç][aã]o|i grandi successi|il meglio|a[nñ]os sin|tribute|karaoke/i;

/** la page Apple Music d'un disque : la sienne, sinon celle du morceau en cours, sinon la recherche */
export const appleUrl = (al, tr) => { const ok = u => /^https:\/\/(music|itunes)\.apple\.com\//.test(u || "") ? u : null; return ok(al && al.url) || ok(tr && tr.url) || "https://music.apple.com/fr/search?term=" + enc(((al && al.a) || "") + " " + ((al && al.t) || "")); };

export const artistOk = (found, want) => {
  const f = ukey(found), w = ukey(want); if (!f || !w) return false;
  const parts = String(want || "").split(/\s+|&| and | et /).map(ukey).filter(x => x.length >= 3);
  return f.includes(w) || w.includes(f) || parts.some(p => f.includes(p));
};
export function bestTitle(list, title, getT) {
  const want = tkey(title); if (!want) return null; let best = null, bs = 0;
  for (const x of list) {
    const t = tkey(getT(x)); if (!t) continue;
    const s = t === want ? 4 : (t.startsWith(want) ? 3 : (t.includes(want) || want.includes(t) && t.length > 3 ? 2 : 0)) - (/deluxe|anniversary|expanded|edition|live/i.test(getT(x)) ? .5 : 0);
    if (s > bs) { bs = s; best = x; }
  }
  return bs >= 2 ? best : null;
}
/* ---------- recherche libre (Atlas, Shop, Mes goûts) : UNE demande donne les artistes, les albums et les titres ; gardée 10 min ---------- */
const FIND = new Map();
const trackOf = (r, cc) => ({id: r.trackId, t: String(r.trackName || "").slice(0, 100), a: String(r.artistName || "").slice(0, 80), src: safeUrl(r.previewUrl), al: albumOf(r, cc)});
/** only : "album" = les albums seulement ; "artist" = s'il n'y a pas d'artiste à ce nom dans les titres, on demande la liste des artistes */
export function findAny(q, limit = 6, only = "", tag = "find") {
  const k = String(q || "").trim().toLowerCase(); if (!enough(k)) return Promise.resolve({artists: [], albums: [], tracks: []});
  const key = (only === "album" ? "album|" : only === "artist" ? "artist|" : "") + limit + "|" + k, hit = FIND.get(key); if (hit && Date.now() - hit.at < 600e3) return hit.p;
  if (tag) drop(tag);
  const p = (async () => {
    if (only === "album") return {artists: [], tracks: [], albums: rows(await ask("search?term=" + enc(k) + "&entity=album&limit=" + Math.max(limit, 15) + "&country=FR", NOW - 1, tag, true)).map(r => albumOf(r, "FR")).filter(Boolean).slice(0, limit)};
    const L = rows(await ask("search?term=" + enc(k) + "&entity=song&limit=60&country=FR", NOW - 1, tag, true)).filter(r => r.trackId && r.artistId), arts = new Map(), albums = new Map(), tracks = new Map();
    for (const r of L) {
      const a = arts.get(r.artistId); if (a) a.hits++; else arts.set(r.artistId, {n: String(r.artistName).slice(0, 80), am: +r.artistId, pic: safeUrl(big(r.artworkUrl100)), hits: 1});
      const al = albumOf(r, "FR"); if (al && !albums.has(akey0(al))) albums.set(akey0(al), al);
      const t = trackOf(r, "FR"), tk = ukey(shortT(t.t)) + "|" + ukey(t.a); if (t.al && !tracks.has(tk)) tracks.set(tk, t);
    }
    let artists = [...arts.values()]; const want = ukey(k);
    if (only === "artist" && !artists.some(a => ukey(a.n) === want)) artists = rows(await ask("search?term=" + enc(k) + "&entity=musicArtist&limit=8&country=FR", NOW - 1, tag, true).catch(() => null)).filter(r => r.artistId && r.artistName).map(r => arts.get(r.artistId) || {n: String(r.artistName).slice(0, 80), am: +r.artistId, pic: null, hits: 0}).concat(artists);
    const near = a => ukey(a.n) === want ? 0 : ukey(a.n).startsWith(want) ? 1 : 2; artists.sort((x, y) => near(x) - near(y) || y.hits - x.hits);
    const seen = new Set(); artists = artists.filter(a => !seen.has(a.am) && seen.add(a.am));
    /* un disque dont le titre est celui qu'on tape passe devant ; les singles après les albums */
    const rank = al => (ukey(al.t).startsWith(want) ? 0 : 2) + (al.fmt === "single" ? 1 : 0);
    return {artists: artists.slice(0, limit), albums: [...albums.values()].sort((x, y) => rank(x) - rank(y)).slice(0, limit), tracks: [...tracks.values()].slice(0, limit)};
  })().catch(async e => {
    /* Apple refuse : les disques préparés plutôt qu'une page vide (jamais gardé : la prochaine recherche redemande à Apple) */
    FIND.delete(key); if (e && e.message === STALE) throw e;
    const d = await readyFind(k, limit); if (!d) throw e; return only === "album" ? {...d, artists: []} : d;
  });
  FIND.set(key, {at: Date.now(), p}); p.catch(() => FIND.delete(key));
  return p;
}
/** « daft punk » ou « daft punk discovery » dans les listes préparées (public/bac/) ; null si rien */
export async function readyFind(q, limit = 6) {
  const want = ukey(q); if (want.length < 3) return null; const seen = new Set(), hits = [];
  const see = (n, am) => { const u = ukey(n), id = u + "|" + (am || ""); if (u.length < 3 || seen.has(id)) return; /* le même artiste peut être dans une scène (nom) ET dans l'Atlas (numéro) */ const r = u === want ? 0 : u.startsWith(want) ? 1 : want.startsWith(u) ? 2 : -1; if (r >= 0) { seen.add(id); hits.push({n, u, am: am ? +am : null, r, rest: r === 2 ? want.slice(u.length) : ""}); } };
  ARTISTS.forEach(a => see(a.n)); WORLD_ARTISTS.forEach(L => L.forEach(a => a.am && see(a.n, a.am)));
  hits.sort((x, y) => x.r - y.r || y.n.length - x.n.length); const albums = [], artists = [], done = new Set();
  for (const h of hits.slice(0, 6)) { if (done.has(h.u)) continue; const L = (await readyDisco(h) || []).filter(al => !h.rest || ukey(al.t).startsWith(h.rest)); if (!L.length) continue; done.add(h.u); albums.push(...L); if (h.am && !h.rest) artists.push({n: h.n, am: h.am, pic: null, hits: 1}); if (h.r !== 1) break; }
  return albums.length ? {artists, albums: albums.slice(0, limit), tracks: []} : null;
}
const akey0 = al => ukey(al.a) + "|" + ukey(al.t);

/* ---------- Un artiste du catalogue → ses albums ----------
   IDENTITÉ EXACTE : le nom trouvé doit être exactement celui de l'artiste (ou son nom japonais), ou bien l'artiste
   doit être le premier crédité (« Kiyotaka Sugiyama & Omega Tribe » pour Kiyotaka Sugiyama). Jamais d'approximation :
   « Omega Tribe » acceptait « Omega » (hard rock hongrois), et tout nom en japonais passait d'office. */
const primaryCredit = s => String(s || "").split(/\s*(?:&|,|\/|\+|\bfeat\.?\s|\bfeaturing\b|\bwith\b)\s*/i)[0];
export const nameOk = (found, a) => {
  const f = ukey(found), p = ukey(primaryCredit(found)); if (!f) return false;
  return [a.n, a.ja].filter(Boolean).map(ukey).some(k => k === f || k === p);
};
function mockArtistAlbums(a) {
  const r = rng(hashStr(a.n));
  return Array.from({length: 6}, (_, i) => sanitizeAlbum({id: "m" + hashStr(a.n) + "-" + i, t: a.n.split(" ")[0] + " " + ["Sessions", "Live", "Volume 2", "Blue Hour", "Reissue", "Suite"][i], a: a.n,
    cover: null, preview: null, url: null, year: a.dec[Math.floor(r() * a.dec.length)] + Math.floor(r() * 10), genre: null, fmt: i === 5 ? "ep" : "album"}));
}
/* ---------- bacs préparés à l'avance (public/bac/<genre>.json, tools/apple/bacs.mjs) ----------
   Un petit fichier par genre avec tous les disques de ses artistes : un bac se remplit d'un coup, sans rien demander à Apple. */
const bacs = new Map(), home = new Map();
/** artiste → un de ses genres (les fichiers d'artistes arrivent après l'ouverture : la liste est refaite tant qu'elle est vide) */
const genreOf = a => {
  if (!home.size || !home.world && WORLD_ARTISTS.size) { ARTISTS.forEach(x => home.set("s:" + ukey(x.n), x.g)); WORLD_ARTISTS.forEach((L, id) => L.forEach(x => { if (x.am && !home.has(+x.am)) home.set(+x.am, id); })); home.world = WORLD_ARTISTS.size > 0; }
  return a.am ? home.get(+a.am) : home.get("s:" + ukey(a.n));
};
const bacFile = id => {
  if (!bacs.has(id)) { const p = fetchT("bac/" + id + ".json", {}, 8000).then(r => { if (r.status === 404) return {}; if (!r.ok) throw new Error("bac " + r.status); return r.json(); }); bacs.set(id, p); p.catch(() => bacs.delete(id)); }
  return bacs.get(id);
};
/** une ligne du fichier → un album (même forme qu'une réponse d'Apple) */
export const unpack = (r, n) => mk({id: String(r[0]), appleId: r[0], t: r[1], a: r[6] || n, year: r[2] || null, cover: /^https:/.test(r[3]) ? r[3] : r[3] ? "https://is1-ssl.mzstatic.com/image/thumb/" + r[3] + "/600x600bb.jpg" : null,
  url: "https://music.apple.com/" + (r[4] || "FR").toLowerCase() + "/album/" + r[0], src: "apple", cc: r[4] || null, fmt: r[5] || "album"});
/** les disques préparés d'un artiste, ou null (pas préparé, ou fichier injoignable : on demandera à Apple) */
export async function readyDisco(a) {
  const id = genreOf(a); if (!id) return null;
  try { const L = (await bacFile(id))[a.am || ukey(a.n)]; return L ? L.map(r => unpack(r, a.n)).filter(Boolean) : null; } catch (e) { return null; }
}
/** page artiste : la liste préparée peut dater ; on demande aussi à Apple ce qui est sorti depuis (une question, gardée le temps de la visite). Panne : la liste d'avant, telle quelle. */
const newest = new Map();
export function freshArtist(a, had) {
  if (!a.am || CONFIG.source === "mock") return Promise.resolve(had);
  if (!newest.has(a.am)) { const p = lookupAlbums(a.am, "FR", -4, a.n); newest.set(a.am, p); p.catch(() => newest.delete(a.am)); }
  return newest.get(a.am).then(L => { const ids = new Set(had.map(x => x.id)), more = L.filter(x => !ids.has(x.id)); return more.length ? cleanDiscography(had.concat(more)) : had; }, () => had);
}
const inflight = new Map();
export function loadArtist(a, prio = 5) {
  const k = a.n + (a.am ? "#" + a.am : "");
  if (inflight.has(k)) return inflight.get(k);
  const p = loadArtistNow(a, prio).finally(() => inflight.delete(k)); inflight.set(k, p); return p;
}
/* =====================================================================
   DISCOGRAPHIE COMPLÈTE d'un artiste (tous genres) : son numéro Apple, puis TOUS ses albums en une demande (Lookup, 200 au plus).
   On garde albums et EP ; on écarte singles, compilations, best-of et doublons (remaster, deluxe…). Cache 7 jours (ph17ad2:).
   ===================================================================== */
export const DISCO_MAX = 60;
const dupKey = t => ukey(String(t || "").replace(/\s*[([][^)\]]*(remaster|edition|édition|deluxe|version|anniversary|expanded|mono|stereo|bonus|reissue)[^)\]]*[)\]]/gi, "").replace(/\s+-\s+(single|ep)$/i, ""));
const sameArtist = (found, a) => { const f = ukey(found); return !!f && (f === ukey(a.n) || (!!a.ja && f === ukey(a.ja))); };
/** garde albums et EP d'un artiste, sans compilations ni doublons, les plus anciens d'abord */
export function cleanDiscography(list) {
  const seen = new Map();
  list.filter(al => al && al.t && !COMPILATION.test(al.t) && al.fmt !== "single")
    .sort((x, y) => (x.year || 9999) - (y.year || 9999) || x.t.length - y.t.length)
    .forEach(al => { const k = dupKey(al.t); if (k && !seen.has(k)) seen.set(k, al); });
  return [...seen.values()].slice(0, DISCO_MAX);
}
/* (une liste gardée du temps de Deezer est redemandée à Apple) */
const discoRead = key => { try { const c = JSON.parse(localStorage.getItem(key) || "null"); if (c && Date.now() - c.at < CONFIG.cacheDays * 864e5 && Array.isArray(c.albums) && !c.albums.some(x => x.src === "deezer")) return c.albums.map(mk).filter(Boolean); } catch (e) { /* */ } return null; };
const discoWrite = (key, albums) => { try { localStorage.setItem(key, JSON.stringify({at: Date.now(), albums})); } catch (e) { /* plein */ } };
/** les lignes d'Apple → une discographie propre (aussi utilisé par tools/apple/bacs.mjs, qui prépare les bacs à l'avance) */
export const VARIOUS = /^(various( artists)?|multi-interpr[eè]tes|v\.?\s?a\.?|varios( artistas)?|artisti vari|verschiedene interpreten|ヴァリアス.*|オムニバス)$/i;
export const albumsOf = (list, cc, ok = () => true) => cleanDiscography(list.filter(r => r.wrapperType === "collection" && !VARIOUS.test(r.artistName || "") && r.collectionType !== "Compilation" && ok(r)).map(r => albumOf(r, cc, r.artistName)));
/* ---------- Sorties : UNE question pour les derniers disques de 40 artistes, avec leur date exacte ---------- */
/** le numéro Apple de l'artiste de chaque disque : sans risque d'homonyme */
export const ownersOf = async (ids, prio = 3, tag = "news") => !ids.length || CONFIG.source === "mock" ? [] : rows(await ask("lookup?id=" + ids.slice(0, 150).join(",") + "&country=FR", prio, tag, false, 12000)).filter(r => r.wrapperType === "collection" && r.artistId).map(r => ({id: String(r.collectionId), am: +r.artistId}));
export const recentOf = async (ams, limit, prio = 3, tag = "news") => !ams.length || CONFIG.source === "mock" ? [] : rows(await ask("lookup?id=" + ams.join(",") + "&entity=album&limit=" + limit + "&sort=recent&country=FR", prio, tag, false, 14000))
  .filter(r => r.wrapperType === "collection" && r.collectionId && r.collectionType !== "Compilation" && !VARIOUS.test(r.artistName || "")).map(r => ({al: albumOf(r, "FR", r.artistName), d: String(r.releaseDate || "").slice(0, 10), am: +r.artistId, n: r.trackCount || 0, clean: r.collectionExplicitness === "cleaned"})).filter(x => x.al);
/** les meilleures ventes d'un pays, tous genres (genre = 0) ou dans un genre d'Apple : cent disques au plus, avec leur date exacte et leur rang (r, 0 = le premier). C'est un flux public, pas une recherche : il ne compte pas dans la limite. */
export async function chartOf(cc, genre) {
  if (CONFIG.source === "mock") return []; if (offline()) throw new Error("apple");
  const d = await viaFetch("https://itunes.apple.com/" + cc + "/rss/topalbums/limit=100" + (genre ? "/genre=" + genre : "") + "/json", 9000); if (!d || !d.feed) throw new Error("apple"); const L = d.feed.entry, at = x => x && x.attributes || {}, say = x => String(x && x.label || "");
  return (Array.isArray(L) ? L : L ? [L] : []).map((x, r) => {
    const who = at(x["im:artist"]).href || "", al = albumOf({collectionId: +at(x.id)["im:id"], collectionName: say(x["im:name"]), artistName: say(x["im:artist"]), artworkUrl100: say((x["im:image"] || []).slice(-1)[0]).replace(/\/\d+x\d+bb\.\w+$/, "/100x100bb.jpg"), releaseDate: say(x["im:releaseDate"]), collectionViewUrl: say(x.id).split("?")[0], trackCount: +say(x["im:itemCount"]) || 0, primaryGenreName: at(x.category).label}, cc.toUpperCase());
    return {al, d: say(x["im:releaseDate"]).slice(0, 10), am: +(/\/(\d+)(?:\?|$)/.exec(who) || [])[1] || 0, n: +say(x["im:itemCount"]) || 0, p: say(x.rights), r, g: +at(x.category)["im:id"] || 0};
  }).filter(x => x.al && x.am && !VARIOUS.test(x.al.a));
}
/** le numéro Apple d'un artiste connu seulement par son nom, écrit exactement pareil ; passe après tout le reste */
export const artistNum = async n => { if (CONFIG.source === "mock") return null; const k = ukey(n), r = rows(await ask("search?term=" + enc(n) + "&entity=musicArtist&limit=8&country=FR", 8, "who")).find(x => x.artistId && ukey(x.artistName) === k); return r ? +r.artistId : null; };
const lookupAlbums = async (id, cc, prio, tag, ok) => albumsOf(rows(await ask("lookup?id=" + id + "&entity=album&limit=200&country=" + cc, prio, tag)), cc, ok);
/** discographie officielle maigre (artiste peu présent en streaming) : on la complète avec les albums de ses morceaux */
export const THIN_DISCO = 6;
async function loadArtistNow(a, prio) {
  if (CONFIG.source === "mock") { await wait(150); return mockArtistAlbums(a); }
  const set = await readyDisco(a); if (set && (set.length || a.am || prio > -4)) return set;   /* liste vide : le bac (-2) passe à l'artiste suivant sans attendre Apple */
  const ak = "ph17ad2:" + a.n + (a.am ? "#" + a.am : ""), had = discoRead(ak); if (had && had.length) return cleanDiscography(had);
  /* artiste à identité vérifiée (numéro Apple connu) : SA discographie, sans aucune recherche par nom (aucun risque d'homonyme) */
  if (a.am) {
    for (const cc of ["FR", a.ja || a.c === "JP" ? "JP" : "US"]) { const list = await lookupAlbums(a.am, cc, prio, a.n); if (list.length) { discoWrite(ak, list); return list; } }
    return [];
  }
  /* sinon, le nom exact (ou son nom japonais) */
  const tries = a.ja ? [[a.ja, "JP"], [a.n, "FR"]] : [[a.n, "FR"], [a.n, "US"]]; let list = [];
  for (const [term, cc] of tries) {
    const hit = rows(await ask("search?term=" + enc(term) + "&entity=musicArtist&limit=8&country=" + cc, prio, a.n)).find(r => r.artistId && r.artistName && sameArtist(r.artistName, a));
    if (hit) list = await lookupAlbums(hit.artistId, cc, prio, a.n, r => nameOk(r.artistName, a));
    if (list.length) break;
  }
  if (list.length < THIN_DISCO) try {
    const cc = a.ja ? "JP" : "FR", L = rows(await ask("search?term=" + enc(a.ja || a.n) + "&entity=song&limit=60&country=" + cc, prio, a.n)).filter(r => nameOk(r.artistName, a));
    list = cleanDiscography(list.concat(L.map(r => albumOf(r, cc, r.artistName)).filter(Boolean)));
  } catch (e) { if (!list.length) throw e; /* on garde ce qu'on a */ }
  if (list.length) discoWrite(ak, list);
  return list;
}

const searchAlbums = async (term, cc, prio, tag = "alb") => rows(await ask("search?term=" + enc(term) + "&entity=album&limit=15&country=" + cc, prio, tag)).filter(r => r.collectionId && r.collectionName);
/** identifiants Apple d'un artiste, par Wikidata : seulement si son nom (ou un de ses autres noms) est exactement celui-là */
const APID = new Map();
function appleArtistIds(a) {
  const A = ukey(a); if (APID.has(A)) return APID.get(A);
  const wd = async q => { const r = await fetchT("https://www.wikidata.org/w/api.php?format=json&origin=*&" + q, {}, 8000); if (!r.ok) throw new Error("wikidata " + r.status); return r.json(); };
  const p = (async () => {
    const s = await wd("action=query&list=search&srlimit=5&srsearch=" + encodeURIComponent('"' + String(a).replace(/"/g, "") + '" haswbstatement:P2850')), ids = ((s.query && s.query.search) || []).map(x => x.title).filter(x => /^Q\d+$/.test(x));
    if (!ids.length) return [];
    const g = await wd("action=wbgetentities&props=claims|labels|aliases&languages=en|fr|ja|mul&ids=" + ids.join("|")), L = ids.map(q => g.entities && g.entities[q]).filter(Boolean);
    return L.filter(x => [...Object.values(x.labels || {}), ...Object.values(x.aliases || {}).flat()].some(n => ukey(n.value) === A))
      .map(x => { const c = ((x.claims || {}).P2850 || [])[0]; return c && c.mainsnak && c.mainsnak.datavalue && String(c.mainsnak.datavalue.value); }).filter(x => /^\d+$/.test(x || "")).slice(0, 2);
  })();
  APID.set(A, p); p.catch(() => APID.delete(A)); return p;
}
/** pochette d'un disque parmi les albums de l'artiste chez Apple (il a parfois des disques que la recherche ne montre pas) */
export async function appleArtistCover(a, t) {
  if (offline()) return null; const W = tkey(t); if (!W) return null;
  for (const id of await appleArtistIds(a)) for (const cc of ["US", "JP"]) {
    const res = rows(await ask("lookup?id=" + id + "&entity=album&limit=200&country=" + cc, -1, "cov").catch(() => null)).filter(x => x.collectionName && x.artworkUrl100);
    const hit = res.find(x => tkey(x.collectionName) === W) || res.find(x => (tkey(x.collectionName) || "").startsWith(W)); if (hit) return big(hit.artworkUrl100);
  }
  return null;
}
/** pochette d'un disque : catalogue français, puis américain et japonais (albums absents en France) ; même artiste, et même titre (ou une réédition : le titre commence pareil) */
export async function appleCover(a, t) {
  if (offline()) return null; const A = ukey(a), W = tkey(t); if (!A || !W) return null;
  for (const cc of ["FR", "US", "JP"]) {
    const res = (await searchAlbums(a + " " + bareTitle(t), cc, -1, "cov")).filter(r => { const f = ukey(r.artistName); return f && r.artworkUrl100 && (f.includes(A) || A.includes(f)); });
    const hit = res.find(r => tkey(r.collectionName) === W) || res.find(r => (tkey(r.collectionName) || "").startsWith(W)); if (hit) return big(hit.artworkUrl100);
  }
  return null;
}
/* une ligne de curation → un album jouable (ou null). La Sélection : numéro préparé, aucune demande. Le reste : gardé 10 jours si trouvé, 2 jours si introuvable ; en panne : rien n'est retenu. */
const curMem = new Map();
const itemKey = it => "ph17f:" + ukey(it.a) + "|" + ukey(it.t);
const ready = it => { const s = SELECTION_APPLE.get(ukey(it.a) + "|" + ukey(it.t)); return s === undefined ? undefined : s === null ? null : mk({id: String(s.id), appleId: s.id, t: it.t, a: it.a, cover: s.cover, year: it.y, y0: it.y, url: "https://music.apple.com/" + s.cc.toLowerCase() + "/album/" + s.id, src: "apple", sc: it.sc, cc: s.cc === "FR" ? null : s.cc}); };
const kept = k => { try { const c = JSON.parse(localStorage.getItem(k) || "null"); return c && Date.now() - c.at < (c.v ? 10 : 2) * 864e5 && !(c.v && c.v.src === "deezer") ? c : null; } catch (e) { return null; } };
/* déjà trouvé ? → permet de proposer d'abord ce qui s'affiche tout de suite */
export function resolvedSync(it) { const s = SELECTION_APPLE.get(ukey(it.a) + "|" + ukey(it.t)); if (s !== undefined) return !!s; const c = kept(itemKey(it)); return !!(c && c.v); }
export function resolveItem(it, prio = 0) {
  if (CONFIG.source !== "mock") { const s = ready(it); if (s !== undefined) return Promise.resolve(s); }
  const k = itemKey(it);
  if (curMem.has(k)) { if (prio < -1) bump(k, prio); return curMem.get(k); }
  const c = kept(k); if (c) { const p = Promise.resolve(c.v ? {...c.v, sc: it.sc, y0: it.y} : null); curMem.set(k, p); return p; }
  const p = resolveNow(it, prio, k).then(v => { try { localStorage.setItem(k, JSON.stringify({at: Date.now(), v})); } catch (e) { /* plein */ } return v; }, () => { curMem.delete(k); return null; });
  curMem.set(k, p); return p;
}
async function resolveNow(it, prio, tag) {
  const want = it.q || (it.a + " " + it.t);
  if (CONFIG.source === "mock") return mk({id: "m" + hashStr(want), t: it.t, a: it.a, cover: null, year: it.y, y0: it.y, src: "apple", sc: it.sc});
  for (const [term, cc] of [[want, "FR"], it.ja ? [it.ja + " " + it.t, "JP"] : [want, "US"]]) {
    const hit = bestTitle((await searchAlbums(term, cc, prio, tag)).filter(r => artistOk(r.artistName, it.a) || (it.ja && artistOk(r.artistName, it.ja))), it.t, r => r.collectionName);
    if (hit) return mk({id: String(hit.collectionId), appleId: hit.collectionId, t: it.t, a: it.a, cover: big(hit.artworkUrl100), year: it.y, y0: it.y, url: hit.collectionViewUrl, genre: hit.primaryGenreName, src: "apple", sc: it.sc, cc: cc === "FR" ? null : cc});
  }
  return null;
}

/* ---------- pistes d'un album ---------- */
const trMem = new Map();
/** où sont gardés ses morceaux ; un vinyle scanné n'a pas de numéro : son nom le désigne (sinon tous partageraient la même place, et l'un jouerait la musique de l'autre) */
const trId = al => String(al.id || "") || ukey(al.a) + "|" + ukey(al.t);
/** prépare les pistes du disque qu'on regarde, sans gêner ce que la personne vient de toucher */
export const warmTracks = al => { if (!offline() && !itunesDown()) albumTracks(al, -5).catch(() => {}); };
export function albumTracks(al, prio = NOW - 1) {
  const id = trId(al), k = "ph17t:" + id;
  if (trMem.has(k)) { if (prio < NOW) bump("trk:" + id, prio); return trMem.get(k); }
  /* (pistes gardées du temps de Deezer : leurs extraits ont expiré, on les redemande à Apple) */
  try { const c = JSON.parse(localStorage.getItem(k) || "null"); if (c && Date.now() - c.at < 7 * 864e5 && c.v && c.v.length && !String(c.v[0].id).startsWith("dzt")) { const p = Promise.resolve(c.v); trMem.set(k, p); return p; } } catch (e) { /* */ }
  const p = tracksNow(al, prio).then(v => { if (v.length) { try { localStorage.setItem(k, JSON.stringify({at: Date.now(), v})); } catch (e) { /* plein */ } } else trMem.delete(k); return v; }, e => { trMem.delete(k); throw e; });
  trMem.set(k, p); return p;
}
const clean = s => String(s || "").slice(0, 120);
const songs = async (id, cc, prio, tag) => rows(await ask("lookup?id=" + id + "&entity=song&limit=200&country=" + cc, prio, tag)).filter(r => r.wrapperType === "track" && r.kind === "song")
  .sort((x, y) => (x.discNumber || 1) - (y.discNumber || 1) || (x.trackNumber || 0) - (y.trackNumber || 0))
  .map((r, i) => ({i, n: r.trackNumber || i + 1, disc: r.discNumber || 1, t: clean(r.trackName), a: clean(r.artistName), ms: r.trackTimeMillis || 0, src: safeUrl(r.previewUrl), id: String(r.trackId), url: safeUrl(r.trackViewUrl)}));
async function tracksNow(al, prio) {
  const id = trId(al);
  if (CONFIG.source === "mock" || String(al.id || "").startsWith("m")) return Array.from({length: 8}, (_, i) => ({i, n: i + 1, disc: 1, t: (al.t || "Piste") + " · " + (i + 1), a: al.a, ms: 180000 + i * 20000, src: null, id: "m" + i}));
  const own = /^\d+$/.test(id) ? id : al.appleId || null, first = al.cc || "FR";
  /* un extrait au moins, sinon le même disque dans un autre catalogue */
  const good = tr => tr.some(t => t.src); let had = [];
  if (own) for (const cc of [first, first === "FR" ? "US" : "FR"]) { const tr = await songs(own, cc, prio, "trk:" + id); if (good(tr)) return tr; if (tr.length > had.length) had = tr; }
  /* disque enregistré du temps de Deezer, venu de Discogs, ou retiré d'Apple : le même titre du même artiste */
  if (al.a && al.t) for (const cc of ["FR", "US"]) {
    const s = ready({a: al.a, t: al.t}), hit = s ? {collectionId: s.id} : bestTitle((await searchAlbums(al.a + " " + bareTitle(al.t), cc, prio, "trk:" + id)).filter(r => artistOk(r.artistName, al.a)), al.t, r => r.collectionName);
    if (hit && String(hit.collectionId) !== String(own)) { const tr = await songs(hit.collectionId, s && s.cc || cc, prio, "trk:" + id); if (good(tr)) return tr; if (tr.length > had.length) had = tr; }
  }
  return had;
}
/** le lien de l'extrait ne marche plus : on le redemande */
export async function refreshTrack(tr) {
  if (!/^\d+$/.test(String(tr && tr.id))) return null;
  try { return safeUrl((rows(await ask("lookup?id=" + tr.id + "&country=FR", NOW - 1, "trk"))[0] || {}).previewUrl); } catch (e) { return null; }
}
export function forgetTracks(al) { const k = "ph17t:" + trId(al); trMem.delete(k); try { localStorage.removeItem(k); } catch (e) { /* */ } }
/** les morceaux d'un artiste (numéro Apple), avec leur album : page de l'artiste, « Mes goûts » */
const topMem = new Map();
export function artistSongs(am, limit = 12) {
  if (topMem.has(am)) return topMem.get(am);
  const p = ask("lookup?id=" + am + "&entity=song&limit=" + limit + "&country=FR", NOW - 1, "top", true).then(d => rows(d).filter(r => r.wrapperType === "track" && r.trackName).map(r => trackOf(r, "FR")).filter(x => x.al));
  topMem.set(am, p); p.catch(() => topMem.delete(am)); return p;
}

/* ---------- recherche d'albums (Shop, bacs partagés) ---------- */
export async function searchAlbumsAny(term, cc = "FR") {
  if (CONFIG.source === "mock") return [mk({id: "m1", t: term, a: term, year: 1980, src: "apple"})];
  return rows(await ask("search?term=" + enc(term) + "&entity=album&limit=24&country=" + cc, NOW - 1, "alb")).map(r => albumOf(r, cc)).filter(Boolean);
}
