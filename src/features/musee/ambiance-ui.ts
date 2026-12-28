/* le bouton de la musique d'ambiance : dans la page (titre, année, crédit) et, en petit, dans l'en-tête */
import {el, btn, svgBtn, link, ICON} from "../../core/dom";
import {t as T, tk} from "../../i18n/i18n";
import type {Tune} from "../../data/musee/types";
import {P, toggle as deckToggle} from "../platine/player";
import {ambiance, onAmbiance, setAmbiance, step} from "./ambiance";
const LOUD = '<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/></svg>', MUTE = '<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/></svg>';
const LIC: Record<string, string> = {"Public domain": tk("Domaine public")};
/** « Jelly Roll Morton, enregistré en 1926 » ; un morceau récent dit qu'il est dans l'esprit de l'époque ; dans une histoire courte (plain), seulement que c'est une musique libre */
const about = (t: Tune, plain: boolean) => `${t.by} · ${t.year ? T("Enregistré en {0}", {0: t.to ? `${t.year}-${t.to}` : t.year}) : t.wrote ? T("Composé en {0}", {0: t.wrote}) : plain ? T("Musique libre") : T("Dans l'esprit de l'époque")}`;
const deckBusy = () => P.state === "playing" || P.state === "starting";
const flip = () => { const s = ambiance().state; if (s === "hold" && deckBusy()) { deckToggle(); return; } if (deckBusy() && s === "off") deckToggle(); setAmbiance(s === "off" || s === "ko"); };
export const deckHolds = deckBusy;
/** rend les deux boutons et la fonction pour les débrancher ; steps : le numéro du morceau, le précédent et le suivant (norme 2) */
export function ambianceUi(steps = false, plain = false): {small: HTMLElement; box: HTMLElement; off(): void} {
  const small = btn("ib mu-x mu-amb1", null, flip), box = el("section", "mu-amb"), b = btn("mu-ambb", null, flip), ic = el("span", "mu-ic"), tx = el("span", "mu-tx"), h = el("b", "", T("Musique d'ambiance")), sub = el("i"), sw = el("span", "sw"), src = el("p", "mu-src"); sw.appendChild(el("i")); tx.append(h, sub); b.append(ic, tx, sw); const nav = el("div", "mu-ambn"), no = el("span", "mu-zn"); nav.append(svgBtn("mu-sq", ICON.left, T("Musique précédente"), () => step(-1)), no, svgBtn("mu-sq", ICON.right, T("Musique suivante"), () => step(1))); box.append(b, ...(steps ? [nav] : []), src);
  small.setAttribute("aria-label", T("Musique d'ambiance"));
  const paint = () => {
    const {state, tune, i, count} = ambiance(), lit = state === "on" || state === "hold"; box.hidden = small.hidden = !tune; if (!tune) return;
    [small, b].forEach(x => { x.setAttribute("aria-pressed", String(lit)); x.classList.toggle("lit", lit); x.classList.toggle("play", state === "on"); }); sw.classList.toggle("on", lit); ic.innerHTML = small.innerHTML = lit ? LOUD : MUTE;
    nav.hidden = !lit || count < 2; no.textContent = `${i + 1}/${count}`;
    sub.textContent = state === "ko" ? T("Musique indisponible pour l'instant") : `${tune.title}, ${about(tune, plain)}`; src.replaceChildren(...(lit ? [link("", `${tune.title} · ${LIC[tune.licence] ? T(LIC[tune.licence]) : tune.licence} · Wikimedia Commons`, tune.page)] : []));
  };
  paint(); return {small, box, off: onAmbiance(paint)};
}
