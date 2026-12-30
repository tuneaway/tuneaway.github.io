/* Sorties, dans la Collection : les derniers disques de ses artistes, qu'on écoute sur place. « Tout voir » ouvre l'agenda. */
import "./sorties.css";
import {btn, cover, el, late, sec} from "../../core/dom";
import {discCard} from "../../shared/shelf";
import {albumSheet} from "../../shared/ui-common";
import {plain, short, since, when, type Out} from "./agenda";
import {kept, news, unseen} from "./news";
import {loves} from "./who";
import {t as T, tn} from "../../i18n/i18n";

export const openSorties = (o: {genre?: string} = {}) => late(import("./ui-sorties"), m => m.openSorties(o));
const MAX = 10; let tried = 0;
/** rien si on n'aime encore personne ; sinon la rangée tout de suite (celle de la dernière fois, ou sa forme vide), remplie sur place quand Apple répond */
export function newsStrip(): HTMLElement | null {
  if (!loves().length) return null;
  const box = el("div", "so-strip"), h = sec("", T("Sorties")), row = el("div", "hs-row so-row"), n = el("span", "so-count"); h.classList.add("hs-head"); h.append(n, btn("lnk", T("Tout voir"), () => openSorties())); box.append(h, row);
  const fill = (L: readonly Out[]) => {
    const X = L.filter(x => x.kind !== "single" && since(x.d) >= 0).slice(0, MAX), k = unseen(L).length; box.hidden = !X.length; n.textContent = k ? tn(k, "{n} nouveau", "{n} nouveaux") : ""; n.hidden = !k;
    row.replaceChildren(...X.map(x => { const al = {...x.al, why: when(x.d)}, ctx = {kind: "news", label: T("Sorties")}, face = cover(al); face.appendChild(el("span", "seen", short(x.d))); return discCard(face, x.kind === "album" ? al.t : plain(al.t), al.a, "so" + al.id, () => albumSheet(al, {ctx}), async () => al, ctx); }));
  };
  const had = kept("mine"); if (had) fill(had.L); else row.append(...[0, 1, 2, 3].map(() => el("div", "so-ghost")));
  /* une panne ne se redemande pas à chaque retour sur l'onglet */
  if (Date.now() - tried > 6e4) { let shown = !!had; news("mine", x => { if (!had && box.isConnected && x.L.length) { shown = true; fill(x.L); } }).then(x => { if (box.isConnected && (!had || x.at !== had.at)) fill(x.L); }, () => { tried = Date.now(); if (!shown) box.hidden = true; }); } else if (!had) box.hidden = true;
  return box;
}
