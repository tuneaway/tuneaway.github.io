/* Retrouver un artiste d'après ce qui est tapé : la même règle dans l'Atlas et dans le Shop (pur : testé). */
import {ukey} from "../../core/util";
/** à quel point un nom correspond : 4 identique, 3 commence par, 2 un de ses mots commence par (« sting » ≠ « Casting ») */
export const nameRank = (name: string, k: string): number => rankOf(nameKey(name), k);
/** un nom prêt à être comparé : collé, puis ce qui reste après chaque mot (« The Rolling Stones » → rollingstones, stones). À préparer une fois pour une longue liste. */
export interface NameKey { k: string; tails: string[] }
export function nameKey(name: string): NameKey {
  const words = String(name).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  return {k: ukey(name), tails: words.slice(1).map((_, i) => words.slice(i + 1).join(""))};
}
export const rankOf = (n: NameKey, k: string): number => !k || !n.k ? 0 : n.k === k ? 4 : n.k.startsWith(k) ? 3 : n.tails.some(t => t.startsWith(k)) ? 2 : 0;
/** hits = nombre de ses morceaux parmi les réponses */
export interface FoundArtist { n: string; am: number; pic: string | null; hits: number }
export interface WebFound { artists: FoundArtist[]; albums: import("../../core/types").Album[]; tracks: {t: string; a: string; al: import("../../core/types").Album}[] }
/** la recherche ramène aussi des artistes « voisins » : on garde ceux dont le nom correspond (sinon le premier, le plus pertinent) ; un homonyme presque absent des réponses est écarté */
export function namedArtists(list: FoundArtist[], q: string): FoundArtist[] {
  const k = ukey(q), named = list.filter(a => nameRank(a.n, k) && !list.some(b => b !== a && ukey(b.n) === ukey(a.n) && a.hits < b.hits / 4)); return named.length ? named : list.slice(0, 1);
}
