/* L'ANNÉE OÙ UNE CHANSON EST SORTIE POUR LA PREMIÈRE FOIS, d'après MusicBrainz : la plus ancienne date vue pour ce titre et cet artiste.
   Une question par seconde au plus, réponses gardées dans tools/temps/mb.json. 0 = MusicBrainz ne sait pas. Leur service refuse souvent (503, trop de monde) : on insiste.
   Sert à Remonter le temps (contrôle) et au Mélangeur : la date d'Apple est souvent celle d'une compilation, parfois n'importe quoi (« 1938 » pour Herbie Hancock). */
import {existsSync, readFileSync, writeFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {bare, leads, ukey} from "./morceaux.mjs";
const FILE = fileURLToPath(new URL("../temps/mb.json", import.meta.url)), MB = existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : {}, wait = ms => new Promise(r => setTimeout(r, ms));
/* « Dave » ramène aussi The Dave Clark Five : l'artiste crédité doit être le bon */
const by = m => (m["artist-credit"] || []).map(c => c.name + (c.joinphrase || "")).join("");
const key = x => ukey(x.a) + "|" + ukey(x.t), q = s => s.replace(/["\\]/g, " ").replace(/\s*[([].*?[)\]]/g, "").trim() || s;
/** ce qu'on sait déjà, sans question (undefined : jamais demandé) */
export const knownYear = x => MB[key(x)];
export async function firstYear(x) {
  const k = key(x); if (MB[k] !== undefined) return MB[k];
  for (let n = 0; n < 15; n++) try {
    await wait(1100); const r = await fetch(`https://musicbrainz.org/ws/2/recording?query=${encodeURIComponent(`recording:"${q(x.t)}" AND artist:"${q(x.a.split(/ & | feat/)[0])}"`)}&fmt=json&limit=40`, {headers: {"User-Agent": "music-discovery-data-build/1.0 ( one-off )"}}); if (!r.ok) continue;
    const y = (await r.json()).recordings.filter(m => m["first-release-date"] && bare(m.title) === bare(x.t) && leads(by(m), x.a)).map(m => +m["first-release-date"].slice(0, 4)).filter(Boolean); MB[k] = y.length ? Math.min(...y) : 0; writeFileSync(FILE, JSON.stringify(MB)); return MB[k];
  } catch (e) { await wait(3000); }
  return 0;
}
/* La date d'Apple est celle du disque où il a mis le morceau, et parfois n'importe quoi sur une compilation : on la croit seule sur un vrai album d'après 1955. */
const MIX = /best of|greatest|hits|anthol|collection|essential|ultimate|platinum|definitive|compilation|singles|gold\b|int[eé]grale|plus belles|succ[eè]s|talents|soundtrack|motion picture|bande originale|\bbox\b|coffret|legend|presents|\bvol\b|volume|classics|originals|\byears\b|retrospect|complete|rarities|favorites|selected|\bmix\b|sampler|\b\d{2,}\s(hits|titres|tubes|songs|canciones)/i;
const oldest = r => { const now = new Date().getFullYear(), L = [r[8], r[2]].filter(y => y >= 1900 && y <= now); return L.length ? Math.min(...L) : 0; };
/** Apple seul ne suffit pas pour dater ce morceau */
export const doubtful = r => oldest(r) < 1955 || MIX.test(r[1]);
/** relues à la main (annees-relues.txt) : « année|artiste|titre », « ? » = aucune année sûre */
const READ = new Map(readFileSync(new URL("annees-relues.txt", import.meta.url), "utf8").split("\n").map(l => l.trim()).filter(l => l && l[0] !== "#").map(l => { const [y, a, t] = l.split("|"); return [key({a, t}), +y || ""]; }));
export const readYears = () => [...READ.keys()];
/** l'année à écrire. Chacune des deux sources se trompe une fois sur dix, rarement ensemble : il faut qu'elles s'accordent à un an près, et c'est l'année du disque choisi qu'on garde.
    Désaccord : relue à la main, sinon rien. MusicBrainz ne connaît pas le morceau : Apple seul, sur un vrai album. Jamais une fausse année. */
export const yearOf = (x, r) => {
  const told = READ.get(key(x)); if (told !== undefined) return told;
  const m = knownYear(x) || 0, first = oldest(r), near = y => y > 0 && Math.abs(y - m) <= 1;
  return near(r[2]) ? r[2] : near(first) ? first : !m && first === r[2] && !doubtful(r) ? first : "";
};
