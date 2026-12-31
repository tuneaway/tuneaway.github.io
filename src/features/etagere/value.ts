/* =====================================================================
   CE QUE VAUT MON ÉTAGÈRE : combien coûterait au minimum de racheter tes éditions aujourd'hui, et tes disques
   les plus chers / les plus recherchés. Ce n'est PAS une cote : c'est la somme des plus bas prix en vente
   sur Discogs (hors frais de port, prix de moins de 6 h) pour chacune de tes éditions précises.
   ===================================================================== */
import {owned, editionOf, type VinylEdition} from "../../core/store";
import {rests} from "../../services/net";
import {price, release, priceCached, releaseCached, type Price, type ReleaseInfo} from "../../services/discogs";
import type {Album} from "../../core/types";

export interface ShelfItem { al: Album; ed: VinylEdition | null; p?: Price; r?: ReleaseInfo }
/** mes vinyles, avec ce qu'on sait déjà de leur édition (sans requête) */
export function shelfItems(): ShelfItem[] {
  return owned().map(it => { const ed = editionOf(it); return {al: it as unknown as Album, ed, p: ed ? priceCached(ed.id) : undefined, r: ed ? releaseCached(ed.id) : undefined}; });
}
const onSale = (p?: Price) => !!p && p.low != null && p.n > 0;
/** total et classements (pur : testé) */
export function shelfValue(items: ShelfItem[]) {
  const withEd = items.filter(x => x.ed), sale = withEd.filter(x => onSale(x.p));
  return {
    total: Math.round(sale.reduce((t, x) => t + (x.p!.low as number), 0) * 100) / 100,
    count: items.length, onSale: sale.length,
    notOnSale: withEd.filter(x => x.p && !onSale(x.p)).length,
    unknown: withEd.filter(x => !x.p).length,
    noEdition: items.length - withEd.length,
    topPrice: sale.slice().sort((a, b) => (b.p!.low as number) - (a.p!.low as number)).slice(0, 3),
    topWanted: withEd.filter(x => x.r && x.r.want > 0).sort((a, b) => b.r!.want - a.r!.want || (b.r!.want / Math.max(1, b.r!.have)) - (a.r!.want / Math.max(1, a.r!.have))).slice(0, 3)
  };
}
/** éditions dont il manque le prix ou la fiche (à demander à Discogs) */
export const missing = (items: ShelfItem[]) => items.filter(x => x.ed && (!x.p || !x.r));

/* ---------- la file des prix ----------
   Le rayon de la Collection, la page « Mes vinyles » et son bouton « Mettre à jour » veulent les mêmes prix : une seule file, une demande à la fois.
   Chacun est prévenu à chaque réponse, même arrivé en cours de route. */
/** `most` : combien de prix au plus ; `full` : la fiche de l'édition aussi (combien la veulent) */
export interface Asker { alive(): boolean; step(): void; most?: number; full?: boolean }
const askers = new Map<Asker, number>(); let run: Promise<boolean> | null = null;
/** des prix sont en train d'arriver */
export const asking = () => !!run;
/** la demande suivante, jamais deux fois la même (mémoire pleine ou Discogs muet : sinon on la referait sans fin) */
function nextAsk(full: boolean, tried: Set<string>): (() => Promise<unknown>) | null {
  const fresh = (k: string) => !tried.has(k) && !!tried.add(k);
  for (const x of missing(shelfItems())) {
    const e = x.ed!;
    if (!x.p && fresh("p" + e.id)) return () => price(e.id, !full);
    if (full && !x.r && fresh("r" + e.id)) return () => release(e.id, {catno: e.catno, label: e.label, y: e.y});
  }
  return null;
}
/** demande ce qui manque ; faux si Discogs n'a pas répondu */
export function askPrices(a: Asker): Promise<boolean> {
  askers.set(a, a.most ?? Infinity);
  return run ||= (async () => {
    await null;                                                                     // rien à demander : elle finirait avant d'être notée dans `run`, et plus aucune ne partirait
    const tried = new Set<string>();
    try {
      for (;;) {
        const wait = [...askers].filter(([x, n]) => n > 0 && x.alive()).map(([x]) => x), full = wait.some(x => x.full), ask = wait.length ? nextAsk(full, tried) : null;
        if (!ask) return true;
        try { await ask(); } catch (e) { if (rests.discogs.on()) return false; }          // une édition retirée de Discogs n'arrête pas les suivantes ; Discogs muet, si
        askers.forEach((n, x) => { if (!x.alive()) { askers.delete(x); return; } askers.set(x, n - 1); x.step(); });
      }
    } finally { askers.clear(); run = null; }
  })();
}
