/* =====================================================================
   CE QU'ON VEUT SAVOIR AVANT D'ACHETER (30/12) : l'original, une réédition ou une couleur, et à combien. Calcul pur, testé.
   ===================================================================== */
import {pressTags} from "../../services/discogs";
import type {Cat, ClassedEdition, Price} from "../../services/discogs";
import {countryName, t as T} from "../../i18n/i18n";

export interface Kind {id: Cat; list: ClassedEdition[]}
export interface Offer {v: ClassedEdition; p: Price}
const ORDER: Cat[] = ["orig", "reis", "coll", "live"];
/** par sorte, de la plus ancienne à la plus récente ; un pressage non officiel passe en dernier */
export const kinds = (list: ClassedEdition[]): Kind[] => ORDER.map(id => ({id, list: list.filter(v => v.cat === id).sort((a, b) => Number(a.unoff) - Number(b.unoff) || (a.y || 9999) - (b.y || 9999))})).filter(k => k.list.length);
/** quel prix demander maintenant (Discogs répond un par un) : la mienne, puis un par sorte, puis la sorte qu'on regarde.
 *  Un original : le premier sorti ; sinon la plus récente, la plus facile à trouver. */
export function nextToAsk(ks: Kind[], open: Cat | null, asked: ReadonlySet<number>, mine?: number | null): ClassedEdition | null {
  if (mine && !asked.has(mine)) { const v = ks.flatMap(k => k.list).find(x => x.id === mine); if (v) return v; }
  let best: ClassedEdition | null = null, low = Infinity;
  for (const k of ks) {
    const done = k.list.filter(v => asked.has(v.id)).length, left = k.list.filter(v => !asked.has(v.id)), good = left.filter(v => !v.unoff);
    if (!left.length) continue; const score = done ? done - (k.id === open ? 1.5 : 0) : k.id === open ? -11 : -10;
    if (score < low) { low = score; const from = good.length ? good : left; best = k.id === "orig" ? from[0] : from[from.length - 1]; }
  }
  return best;
}
/** la moins chère parmi les prix connus ; un pressage non officiel n'est jamais mis en avant */
export function cheapest(list: ClassedEdition[], known: ReadonlyMap<number, Price>): Offer | null {
  let r: Offer | null = null;
  for (const v of list) { const p = known.get(v.id); if (!v.unoff && p && p.low != null && p.n > 0 && (!r || p.low < r.p.low!)) r = {v, p}; }
  return r;
}
/** ce qui la distingue des autres (« 180 g », « Gatefold »…), à traduire à l'affichage */
export const traits = (v: Pick<ClassedEdition, "fmt">): string[] => pressTags({formats: [{name: v.fmt}]});
/** un prix rond s'écrit sans centimes */
export const flat = (s: string) => s.replace(/[.,]00(?!\d)/, "");
/* pays écrits en anglais par Discogs → la langue de l'appli */
const CC: Record<string, string> = {US: "US", USA: "US", UK: "GB", Japan: "JP", France: "FR", Germany: "DE", Italy: "IT", Spain: "ES", Netherlands: "NL", Canada: "CA", Brazil: "BR", Australia: "AU", Sweden: "SE", Greece: "GR", Portugal: "PT", Belgium: "BE", Mexico: "MX", Argentina: "AR", Jamaica: "JM", Nigeria: "NG", "South Africa": "ZA", India: "IN", Turkey: "TR", Poland: "PL", Denmark: "DK", Norway: "NO", Finland: "FI", Switzerland: "CH", Austria: "AT", Ireland: "IE", "New Zealand": "NZ", Colombia: "CO", Chile: "CL", Peru: "PE", Venezuela: "VE", Cuba: "CU", "South Korea": "KR", Taiwan: "TW", Israel: "IL", Russia: "RU", Hungary: "HU", Romania: "RO", Croatia: "HR", Iceland: "IS", "Cape Verde": "CV", Senegal: "SN", Ghana: "GH", Ethiopia: "ET", Kenya: "KE", Egypt: "EG", Lebanon: "LB", Morocco: "MA", Algeria: "DZ", Tunisia: "TN", Indonesia: "ID", Thailand: "TH", Philippines: "PH", Singapore: "SG", Malaysia: "MY", "Hong Kong": "HK", China: "CN", Uruguay: "UY", Ecuador: "EC", Bolivia: "BO", "Trinidad & Tobago": "TT", Angola: "AO", Guinea: "GN", Mali: "ML"};
const french = (cc: string, c: string) => { try { return new Intl.DisplayNames(["fr"], {type: "region"}).of(cc) || c; } catch (e) { return c; } };
export const place = (c: string) => CC[c] ? countryName(CC[c], french(CC[c], c)) : c === "Worldwide" ? T("Monde entier") : c;
