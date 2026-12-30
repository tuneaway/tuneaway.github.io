/* =====================================================================
   PAGE D'UN ARTISTE : ses morceaux (Apple), sa présentation (Wikipédia, CC BY-SA) et sa photo (Wikimedia Commons, auteur cité).
   La bonne personne, jamais un homonyme : son numéro (Apple P2850, ou l'ancien numéro Deezer P2722 des artistes vérifiés, gardé
   seulement pour ça) mène à la fiche Wikidata qui le porte, donc au bon article. Sans ce lien : un article qui porte exactement
   ce nom ET parle de musique, sans photo ; sinon rien. Cache « ph17wb: » 30 jours. Une panne n'est jamais retenue comme « rien trouvé ».
   ===================================================================== */
import {fetchT} from "./net";
import {artistSongs, findAny} from "./data";
import {trimText, wikiLangs, type History} from "./liner";
import {ukey} from "../core/util";
import {numberOf} from "../data/numeros";
import type {Album} from "../core/types";
type Json = any;
export interface ArtistId { dz?: number | null; am?: number | null; ja?: string | null }

/* ---------- Apple : son numéro et quelques morceaux ---------- */
export interface ArtistTop { t: string; al: Album }
export interface ArtistCard { am: number | null; top: ArtistTop[] }
const cards = new Map<string, Promise<ArtistCard>>(), ams = new Map<string, Promise<number | null>>();
/** son numéro Apple seulement (les albums n'attendent pas ses morceaux) */
export function artistAm(n: string, o: ArtistId = {}): Promise<number | null> {
  const known = o.am || (o.ja || o.dz ? null : numberOf(n)); if (known) return Promise.resolve(known);
  const k = ukey(n), had = ams.get(k); if (had) return had;
  const p = (async () => { const names = [n, o.ja].filter(Boolean).map(v => ukey(v)), d = await (findAny as unknown as (q: string, l: number, only: string, tag: string) => Promise<{artists: {n: string; am: number}[]}>)(n, 12, "artist", ""); return d.artists.find(a => names.includes(ukey(a.n)))?.am || null; })();
  ams.set(k, p); p.catch(() => ams.delete(k)); return p;
}
export function artistCard(n: string, o: ArtistId = {}): Promise<ArtistCard> {
  const known = o.am || (o.ja || o.dz ? null : numberOf(n)), k = known ? "#" + known : ukey(n), had = cards.get(k); if (had) return had;
  const p = (async (): Promise<ArtistCard> => {
    const am = await artistAm(n, o);
    if (!am) return {am: null, top: []};
    const seen = new Set<string>(), L = await (artistSongs(am) as Promise<ArtistTop[]>).catch(() => [] as ArtistTop[]);
    return {am, top: L.filter(x => { const u = ukey(x.t.replace(/\s*[([].*?[)\]]/g, "")); return !seen.has(u) && !!seen.add(u); }).slice(0, 5)};
  })();
  cards.set(k, p); p.catch(() => cards.delete(k)); return p;
}

/* ---------- Wikipédia ---------- */
/** l'article parle bien de musique (début du texte seulement) */
export const aboutMusic = (s: string) => /musi[ckq]|músic|music|song|singer|chant|cantant|cantaut|sänger|rapp|\bband\b|\bgroupe\b|\bgrupo\b|\bgruppo\b|\bduo\b|\bdj\b|compos|kompon|guitar|pianist|jazz|rock|\bpop\b|歌手|音楽|ミュージシャン|バンド|作曲/i.test(s.slice(0, 420));
/** texte de Wikipédia nettoyé : prononciations vides, espaces en trop */
export const cleanIntro = (s: string) => s.replace(/\s*\((?:prononc|pronounced|pronunc|Aussprache|IPA)[^()]*\)/gi, "").replace(/\(\s*[,;:\s]*\)/g, "").replace(/\s+([,.])/g, "$1").replace(/[ \t]+/g, " ").trim();
const api = async (host: string, q: string): Promise<Json> => { const r = await fetchT(`https://${host}/w/api.php?${q}&format=json&origin=*`); if (!r.ok) throw new Error(host + " " + r.status); return r.json(); };
/** l'introduction complète d'un article (null = page absente, vide ou d'homonymie) */
async function intro(lang: string, title: string): Promise<History | null> {
  const d = await api(lang + ".wikipedia.org", "action=query&prop=extracts%7Cpageprops&ppprop=disambiguation&exintro=1&explaintext=1&redirects=1&titles=" + encodeURIComponent(title));
  const p: Json = Object.values((d && d.query && d.query.pages) || {})[0]; if (!p || !p.extract || (p.pageprops && "disambiguation" in p.pageprops)) return null;
  return {text: cleanIntro(String(p.extract)), url: `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(String(p.title).replace(/ /g, "_"))}`, lang, title: String(p.title)};
}
/** photo libre (Wikimedia Commons), avec son auteur et sa licence à afficher */
export interface Photo { src: string; by: string; url: string }
const plain = (h: unknown) => String(h || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim();
async function photo(file: string): Promise<Photo | null> {
  const d = await api("commons.wikimedia.org", "action=query&prop=imageinfo&iiprop=url%7Cextmetadata&iiextmetadatafilter=Artist%7CLicenseShortName&iiurlwidth=960&titles=" + encodeURIComponent("File:" + file));
  const x = ((Object.values((d && d.query && d.query.pages) || {})[0] as Json)?.imageinfo || [])[0], m = x?.extmetadata || {}; if (!x || !/^https:\/\//.test(x.thumburl || "")) return null;
  return {src: x.thumburl, url: x.descriptionurl, by: [plain(m.Artist?.value).slice(0, 60), plain(m.LicenseShortName?.value)].filter(Boolean).join(" · ") || "Wikimedia Commons"};
}
async function byId(prop: string, id: number): Promise<Bio | null> {
  const s = await api("www.wikidata.org", "action=query&list=search&srlimit=3&srsearch=" + encodeURIComponent("haswbstatement:" + prop + "=" + id));
  const ids: string[] = ((s && s.query && s.query.search) || []).map((x: Json) => String(x.title)).filter((x: string) => /^Q\d+$/.test(x)); if (!ids.length) return null;
  const langs = wikiLangs(), d = await api("www.wikidata.org", `action=wbgetentities&props=sitelinks%7Cclaims&ids=${ids.join("%7C")}&sitefilter=${langs.map(l => l + "wiki").join("%7C")}`);
  const file = ids.map(q => d.entities?.[q]?.claims?.P18?.[0]?.mainsnak?.datavalue?.value).find(x => typeof x === "string"), pic = file ? await photo(file).catch(() => null) : null;
  for (const l of langs) for (const q of ids) { const t = d.entities?.[q]?.sitelinks?.[l + "wiki"]?.title; if (t) { const h = await intro(l, t); if (h && h.text.length > 40) return {...h, pic}; } }
  return pic ? {text: "", url: "", lang: "", title: "", pic} : null;
}
async function byName(names: string[]): Promise<History | null> {
  const want = names.map(n => ukey(n));
  for (const l of wikiLangs()) {
    const s = await api(l + ".wikipedia.org", "action=query&list=search&srlimit=6&srsearch=" + encodeURIComponent(names[0] + " music"));
    for (const r of (s && s.query && s.query.search) || []) {
      if (!want.includes(ukey(String(r.title).replace(/\s*\(.*\)$/, "")))) continue;
      const h = await intro(l, r.title); if (h && h.text.length > 40 && aboutMusic(h.text)) return h;
    }
  }
  return null;
}
export type Bio = History & {pic?: Photo | null};
const bios = new Map<string, Promise<Bio | null>>(), DAY = 864e5;
/** la présentation d'un artiste (langue choisie d'abord) et sa photo ; null = rien de sûr */
export function artistBio(n: string, o: ArtistId = {}): Promise<Bio | null> {
  const k = "ph17wb:" + (o.am ? "a" + o.am : o.dz ? "#" + o.dz : ukey(n)) + ":" + wikiLangs()[0], had = bios.get(k); if (had) return had;
  try { const c = JSON.parse(localStorage.getItem(k) || "null"); if (c && Date.now() - c.at < (c.v ? 30 : 3) * DAY) { const p = Promise.resolve(c.v as Bio | null); bios.set(k, p); return p; } } catch (e) { /* copie illisible */ }
  const p = (async (): Promise<Bio | null> => { const x = (o.dz ? await byId("P2722", o.dz) : null) || (o.am ? await byId("P2850", o.am) : null); if (x && x.text) return x; const h = await byName([n, o.ja].filter(Boolean) as string[]); return h ? {...h, pic: x?.pic} : x; })()
    .then(h => h && {...h, text: trimText(h.text, 900)});
  bios.set(k, p);
  p.then(v => { try { localStorage.setItem(k, JSON.stringify({at: Date.now(), v})); } catch (e) { /* mémoire pleine */ } }, () => bios.delete(k));
  return p;
}
