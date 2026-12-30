/* Un disque sans numéro d'écoute (import Discogs, code-barres, collection venue du compte) :
   on retrouve LE MÊME dans le catalogue d'Apple, jamais un autre album du même artiste. */
import {searchAlbumsAny} from "../services/data";
import {akey} from "../core/store";
import type {Album} from "../core/types";
const searchAny = searchAlbumsAny as unknown as (q: string) => Promise<Album[]>;
/** le disque qui s'écoute, ou null s'il n'y est pas */
export async function findSound(al: Pick<Album, "a" | "t">): Promise<Album | null> {
  try { const res = await searchAny(al.a + " " + al.t); return res.find(x => akey(x) === akey(al)) || null; } catch (e) { return null; }
}
