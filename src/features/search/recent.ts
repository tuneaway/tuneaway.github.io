/* Ce qu'on vient d'ouvrir depuis la recherche : huit choses au plus, sur ce téléphone seulement
   (ni dans la sauvegarde, ni dans le compte ; « Effacer » vide tout). */
import type {Slim} from "../../core/store";

export interface Kept { k: "g" | "a" | "al"; id: string; n: string; /** pochette */ c?: string | null; am?: number | null; dz?: number | null; /** l'album, pour le rouvrir sans le chercher */ al?: Slim }
const KEY = "ph17rech:recent", MAX = 8;
export function recents(): Kept[] { try { const v = JSON.parse(localStorage.getItem(KEY) || "null") as {l?: Kept[]} | null; return Array.isArray(v?.l) ? v!.l!.filter(x => x && x.k && x.id && x.n) : []; } catch (e) { return []; } }
export function keepRecent(x: Kept, now = Date.now()) { const l = [x, ...recents().filter(y => y.k !== x.k || y.id !== x.id)].slice(0, MAX); try { localStorage.setItem(KEY, JSON.stringify({at: now, l})); } catch (e) { /* mémoire pleine : tant pis pour ce souvenir */ } }
export function clearRecents() { try { localStorage.removeItem(KEY); } catch (e) { /* */ } }
