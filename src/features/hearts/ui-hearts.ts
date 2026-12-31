/* =====================================================================
   ÉCRAN COUPS DE CŒUR : les morceaux aimés depuis la platine (cœur à gauche de « Précédent »).
   · Chacun : le relancer sur la platine (au bon morceau), voir sa fiche vinyle (Shop), le retirer.
   · Gardés dans ph17:heart (jamais perdus à la fermeture de l'app).
   ===================================================================== */
import "./hearts.css";
import {el, btn, svgBtn, ICON, cover, toast, emptyState} from "../../core/dom";
import {hearts, toggleHeart, onChange, type Heart} from "../../core/store";
import {NAV} from "../../app/nav";
import {hear} from "../../shared/hear";
import {when} from "../../shared/when";
import type {Album} from "../../core/types";
import {t as T, tk, tn, lbl} from "../../i18n/i18n";

let V: HTMLElement | null = null;
export function mountHearts(view: HTMLElement) {
  V = view;
  onChange(w => { if (w === "heart" && NAV.view() === "heart") showHearts(); });
}

export function showHearts() {
  if (!V) return;
  const view = V; view.textContent = "";
  const H = hearts();
  const h = el("header", "vhead"), t = el("div");
  t.append(el("div", "kick", heartsCount(H.length)), el("h1", "", T("Coups de cœur")));
  h.appendChild(t); view.appendChild(h);
  if (!H.length) {
    view.appendChild(emptyState({cls: "hempty", icon: ICON.heart, title: T("Ton espace coups de cœur est vide"),
      text: T("Pendant l'écoute, touche le cœur à gauche de « Précédent » sur la platine : le morceau arrive ici, et tu pourras le relancer ou chercher son vinyle."),
      action: btn("big ghost", T("Ouvrir la platine"), () => NAV.go("deck"))}));
    return;
  }
  const list = el("div", "hlist");
  H.forEach(it => list.appendChild(heartRow(it)));
  view.appendChild(list);
}
/** « 3 morceaux aimés » */
export const heartsCount = (n: number) => n ? tn(n, "{n} morceau aimé", "{n} morceaux aimés") : T("Rien pour l'instant");

/** une ligne : ici et dans Collection › Bibliothèque */
export function heartRow(it: Heart) {
  const al = it as unknown as Album;
  const r = el("div", "hrow");
  const k = "coeur:" + it.a + it.t + (it.tr ? it.tr.i : ""), name = it.tr ? it.tr.t : it.t, get = () => ({al: {...al}, ctx: {kind: "heart", ...lbl(tk("Coup de cœur"))}, at: it.tr ? {i: it.tr.i, n: it.tr.t} : undefined});
  const main = hear(btn("hmain", null), k, name, get, el("i"));
  const d = el("div"); d.append(el("b", "", it.tr ? it.tr.t : it.t), el("span", "", (it.tr ? it.t + " · " : "") + it.a), el("i", "", when(it.at)));
  main.append(cover(al), d);
  const acts = el("div", "hacts");
  acts.append(
    hear(btn("hb play", null), k, name, get),
    svgBtn("hb", ICON.shop, T("Fiche vinyle (Shop)"), () => NAV.shop(al)),
    svgBtn("hb", ICON.x, T("Retirer des coups de cœur"), () => { toggleHeart(al, it.tr); toast(T("Retiré de tes coups de cœur")); }));
  r.append(main, acts);
  return r;
}
