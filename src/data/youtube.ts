/* =====================================================================
   ALBUMS ÉCOUTABLES EN ENTIER, avec YouTube (demande de Tao, 26/12/2026 : « il faut que ça marche tout le temps »).
   · public/yt/ : les albums OFFICIELS que YouTube fabrique avec les maisons de disques (listes « OLAK5uy_… »), relevés dans
     Wikidata (CC0) par tools/youtube/ (recolter.mjs puis ecrire.mjs). Rangés par titre, en 256 petits fichiers.
   · Les morceaux de la liste sont demandés au lecteur officiel, puis leurs titres au service public d'intégration (oEmbed) de YouTube.
   · Album absent d'ici = « Pas disponible sur YouTube », et l'extrait Apple Music.
   Aucune recherche sur YouTube par l'appli, aucune clé.
   ===================================================================== */
import {ukey} from "../core/util";
import {fetchT} from "../services/net";

/** interrupteur de l'écoute entière (platine, Réglages, pages légales) : ouverte partout depuis le 26/12 au soir, à la demande de Tao */
export const fullOn = () => true;
type Disc = {a?: unknown; t?: unknown; y0?: unknown; year?: unknown};

/** titre sans mention entre parenthèses ni « - 2011 Remaster » */
export const bare = (s: unknown) => { const x = String(s || ""); return ukey(x.replace(/\s*[([].*?[)\]]/g, "").replace(/\s+-\s+.*(remaster|version|edition|édition|mono|stereo).*$/i, "")) || ukey(x); };
export const SHARDS = 256;
export const shard = (t: string) => { let h = 0; for (const c of t) h = (h * 31 + c.codePointAt(0)!) >>> 0; return h % SHARDS; };
export const artKey = (s: unknown) => ukey(String(s || "").replace(/^the\s+/i, ""));
/** « Stan Getz & João Gilberto » → les deux noms, et le nom entier */
const artKeys = (s: unknown) => [s, ...String(s || "").split(/\s*(?:&|,|;|\/|\+|\bfeat\.?\s|\bfeaturing\b|\bwith\b|\band\b|\bet\b|\bx\b)\s*/i)].map(artKey).filter(Boolean);
export const discKey = (al: Disc) => artKey(al.a) + "|" + bare(al.t);

export type Row = [artists: string[], list: string, year: number];
const files = new Map<number, Promise<Record<string, Row[]>>>();
/** la bonne ligne : même titre (déjà fait) et artiste exact ; plusieurs disques du même nom → l'année la plus proche */
export function pickRow(rows: Row[] | undefined, al: Disc): string | null {
  const mine = artKeys(al.a), y = Number(al.y0 || al.year) || 0, L = (rows || []).filter(r => r[0].some(a => mine.includes(a)));
  L.sort((p, q) => (y && p[2] ? Math.abs(p[2] - y) : 99) - (y && q[2] ? Math.abs(q[2] - y) : 99));
  return L.length ? "OLAK5uy_" + L[0][1] : null;
}
/** la liste officielle de ce disque, ou null ; une panne de réseau lève une erreur (panne ≠ introuvable) */
export async function playlistOf(al: Disc): Promise<string | null> {
  const t = bare(al.t); if (!fullOn() || !t) return null; const n = shard(t);
  if (!files.has(n)) { const p = fetchT("yt/" + n.toString(16).padStart(2, "0") + ".json").then(r => { if (!r.ok) throw new Error("yt " + r.status); return r.json(); }); files.set(n, p); p.catch(() => files.delete(n)); }
  const o = await files.get(n)!; return Object.prototype.hasOwnProperty.call(o, t) ? pickRow(o[t], al) : null;
}

/** morceaux d'Apple ↔ vidéos de la liste : par le titre ; à défaut par la place, si les deux listes se suivent vraiment. Presque rien en commun = pas le bon disque. */
export function matchVideos(titles: string[], vids: {id: string; t: string}[]): (string | null)[] {
  const used = new Set<number>(), full = titles.map(ukey), short = titles.map(bare), vf = vids.map(v => ukey(v.t)), vs = vids.map(v => bare(v.t));
  const out = titles.map(() => -1), take = (i: number, k: number) => { out[i] = k; used.add(k); };
  const near = (i: number, ok: (k: number) => boolean) => { let b = -1; vids.forEach((_v, k) => { if (!used.has(k) && ok(k) && (b < 0 || Math.abs(k - i) < Math.abs(b - i))) b = k; }); return b; };
  titles.forEach((_t, i) => { const k = near(i, k => vf[k] === full[i]); if (k >= 0) take(i, k); });
  titles.forEach((_t, i) => { if (out[i] >= 0) return; const k = near(i, k => vs[k] === short[i]); if (k >= 0) take(i, k); });
  const n = out.filter(k => k >= 0).length;
  if (titles.length === vids.length && out.filter((k, i) => k === i).length >= titles.length * .6) titles.forEach((_t, i) => { if (out[i] < 0 && !used.has(i) && vids[i].t) take(i, i); });
  return n >= Math.max(1, titles.length * .4) ? out.map(k => k >= 0 ? vids[k].id : null) : titles.map(() => null);
}

/** titre d'une vidéo ; "" = retirée, ou interdite hors de YouTube */
const titleOf = async (id: string) => { const r = await fetchT("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent("https://www.youtube.com/watch?v=" + id), {}, 6000); if (r.status >= 500 || r.status === 429) throw new Error("youtube " + r.status); return r.ok ? String((await r.json()).title || "") : ""; };
export const KEEP_MS = 30 * 864e5, NONE_MS = 2 * 864e5;
const mem = new Map<string, Promise<(string | null)[]>>();
/** la vidéo de chaque morceau du disque (que des null : pas disponible). Gardé 30 jours. videosIn = le lecteur officiel, qui donne le contenu d'une liste. */
export function findVideos(al: Disc, titles: string[], videosIn: (list: string) => Promise<string[]>): Promise<(string | null)[]> {
  const none = titles.map(() => null), k = "ytf:" + discKey(al) + "|" + titles.length, had = mem.get(k); if (had) return had;
  const p = (async () => {
    const list = await playlistOf(al); if (!list) return none;
    try { const c = JSON.parse(localStorage.getItem(k) || "null"); if (c && Array.isArray(c.v) && c.v.length === titles.length && Date.now() - c.at < (c.v.some(Boolean) ? KEEP_MS : NONE_MS)) return c.v; } catch (e) { /* illisible */ }
    const ids = (await videosIn(list)).slice(0, 80), v = matchVideos(titles, (await Promise.all(ids.map(async id => ({id, t: await titleOf(id)})))).filter(x => x.t));
    try { localStorage.setItem(k, JSON.stringify({at: Date.now(), v})); } catch (e) { /* plein */ }
    return v;
  })();
  mem.set(k, p); p.catch(() => mem.delete(k)); return p;
}
