/* SORTIES, le grand bloc sur l'accueil du Shop : les derniers disques de ses artistes, ou d'un genre tant qu'on n'aime encore personne. « Tout voir » ouvre l'onglet. */
import "./sorties.css";
import {btn, el, late, sec} from "../../core/dom";
import {bigCard} from "./card";
import {headline, idOf, since, type Out} from "./agenda";
import {kept, news, unseen} from "./news";
import {loves} from "./who";
import {t as T, tn} from "../../i18n/i18n";

export const openSorties = (o: {genre?: string} = {}) => late(import("./ui-sorties"), m => m.openSorties(o));
const MAX = 8; let tried = 0;
/** combien de disques de ses artistes on n'a pas encore vus */
export const freshCount = () => { const n = loves().length ? kept("mine") : null; return n ? unseen(n.L).length : 0; };
/** la rangée tout de suite (celle de la dernière fois, ou sa forme vide), remplie sur place quand Apple répond */
export function newsStrip(fam: string, all: () => void): HTMLElement {
  const mine = loves().length > 0, scope = mine ? "mine" : "f:" + fam, box = el("div", "so-strip"), h = sec("", T("Sorties")), row = el("div", "so-cards"), n = el("span", "so-count"); h.classList.add("hs-head"); h.append(n, btn("lnk", T("Tout voir"), all)); box.append(h, row);
  const fill = (L: readonly Out[]) => {
    /* ce qui vient de sortir, et les deux prochains qui arrivent */
    const sorted = L.filter(x => x.kind !== "single" && since(x.d) >= 0), past = mine ? sorted : headline(sorted, MAX), soon = L.filter(x => x.kind !== "single" && since(x.d) < 0).slice(-2).reverse(), X = [...past.slice(0, 2), ...soon, ...past.slice(2)].slice(0, MAX), fresh = mine ? new Set(unseen(L).map(idOf)) : new Set<string>(); box.hidden = !X.length; n.textContent = fresh.size ? tn(fresh.size, "{n} nouveau", "{n} nouveaux") : ""; n.hidden = !fresh.size;
    row.replaceChildren(...X.map(x => bigCard(x, {ctx: {kind: "news", label: T("Sorties")}, isNew: fresh.has(idOf(x))})));
  };
  const had = kept(scope); if (had) fill(had.L); else row.append(...[0, 1].map(() => el("i", "so-gc")));
  /* une panne ne se redemande pas à chaque retour sur l'onglet */
  if (Date.now() - tried > 6e4) { let shown = !!had; news(scope, x => { if (!had && box.isConnected && x.L.length) { shown = true; fill(x.L); } }).then(x => { if (box.isConnected && (!had || x.at !== had.at)) fill(x.L); }, () => { tried = Date.now(); if (!shown) box.hidden = true; }); } else if (!had) box.hidden = true;
  return box;
}
