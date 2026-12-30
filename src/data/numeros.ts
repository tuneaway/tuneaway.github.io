/** Le numéro Apple d'un artiste connu seulement par son nom, sans rien demander : celui de l'Atlas ou des scènes. Deux artistes du même nom : aucun des deux (null). */
import {ukey} from "../core/util";
import {SCENE_AM, WORLD_ARTISTS} from "../data/artistes";   // ce chemin-là : les essais y mettent leur propre liste
let by: Map<string, number> | null = null;                                                   // 0 = plusieurs
export function numberOf(n: string): number | null {
  if (!by) {
    if (!WORLD_ARTISTS.size) return null;                                                   // la liste n'est pas encore arrivée
    const M = by = new Map(SCENE_AM); WORLD_ARTISTS.forEach(L => L.forEach(a => { if (!a.am) return; const k = ukey(a.n), had = M.get(k); M.set(k, had === undefined || had === a.am ? a.am : 0); }));
  }
  return by.get(ukey(n)) || null;
}
