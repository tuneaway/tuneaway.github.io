/* LE MÉLANGEUR, étape 1 : retrouver chaque morceau de melanges.txt chez Apple (résultats gardés dans tools/apple/morceaux.json). node tools/melange/1-apple.mjs */
import {readFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {findSongs, knownArtists, ukey} from "../apple/morceaux.mjs";
export const PAIRS = readFileSync(fileURLToPath(new URL("melanges.txt", import.meta.url)), "utf8").split("\n").filter(l => l && l[0] !== "#").map(l => { const [pair, genre, ...r] = l.split("|"); return {pair: pair.trim(), genre: genre.trim(), songs: r.join("|").split(" ; ").map(s => { const i = s.indexOf(" – "); return {a: s.slice(0, i).trim(), t: s.slice(i + 3).trim()}; }).filter(s => s.a && s.t)}; });
const tried = new Set(), WANT = 7, key = x => ukey(x.a) + "|" + ukey(x.t);
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const known = knownArtists(), all = PAIRS.flatMap(p => p.songs); let got = await findSongs(all, {known, search: false});
  /* ensuite un par un, une chanson par mélange à chaque tour, jusqu'à en avoir assez */
  if (process.argv[2] !== "groupes") for (let round = 0; round < 10; round++) {
    const next = PAIRS.flatMap(p => p.songs.filter(x => got.get(key(x))).length >= WANT ? [] : p.songs.filter(x => !got.get(key(x)) && !tried.has(key(x))).slice(0, 1)); if (!next.length) break;
    next.forEach(x => tried.add(key(x))); console.log("tour", round + 1, next.length); for (const [k, v] of await findSongs(next, {known})) got.set(k, v);
  }
  const n = PAIRS.map(p => [p.pair, p.songs.filter(x => got.get(key(x))).length]); console.log("mélanges", n.length, "dont maigres (< 4) :", n.filter(x => x[1] < 4).map(x => x.join(" ")).join(", "));
}
