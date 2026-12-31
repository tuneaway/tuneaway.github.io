/** Les artistes qu'on suit : ceux des cœurs, des vinyles, des envies et des disques gardés, ceux qu'on réécoute, et ceux qu'on a choisi de suivre sur leur page. */
import {followOf, follows, hearts, log, owned, side, wanted} from "../../core/store";
import {ukey} from "../../core/util";
import {VARIOUS} from "../../services/data";

export interface Love { n: string; w: number; /** quelques-uns de ses disques chez Apple : ils donnent son numéro, sans risque d'homonyme */ ids: string[]; am: number | null }
export function loves(): Love[] {
  const M = new Map<string, Love>();
  const add = (n: string, w: number, id?: unknown) => {
    const k = ukey(n); if (!k || (VARIOUS as RegExp).test(n.trim())) return; const x = M.get(k) || {n, w: 0, ids: [], am: null}; x.w += w; M.set(k, x);
    const v = String(id || ""); if (/^\d{3,}$/.test(v) && x.ids.length < 3 && !x.ids.includes(v)) x.ids.push(v);
  };
  hearts().forEach(x => add(x.a, 3, x.id)); owned().forEach(x => add(x.a, 3, x.id)); wanted().forEach(x => add(x.a, 3, x.id)); side().forEach(x => add(x.a, 2, x.id));
  log().forEach(e => add(e.a, .5, e.id));                                                    // trois écoutes suffisent
  follows().forEach(f => { const k = ukey(f.n); if (f.off) { M.delete(k); return; } add(f.n, 50); const x = M.get(k); if (x) x.am = f.am; });
  return [...M.values()].filter(x => x.w >= 1.5).sort((a, b) => b.w - a.w);
}
/** suivi : choisi sur sa page, sinon parce qu'on l'aime déjà */
export const followed = (n: string) => { const f = followOf(n); return f ? !f.off : loves().some(x => ukey(x.n) === ukey(n)); };
