/* =====================================================================
   UN PLEIN ÉCRAN au-dessus des onglets (Mélangeur, Mes vinyles…) : le reste de l'appli se tait derrière,
   Échap et le bouton « retour » reviennent d'un pas (o.back), puis ferment. Changer d'onglet le referme.
   ===================================================================== */
import {el, sheetIsOpen} from "../core/dom";
import {front} from "../core/front";

export interface Layer { w: HTMLElement; close(): void; /** se redit dans la nouvelle langue au lieu de se refermer */ relang?: () => void }
const open = new Set<Layer>();
export function openLayer(cls: string, label: string, o: {back?: () => boolean; closed?: () => void; relang?: () => void} = {}): Layer {
  const w = el("section", "layer " + cls); w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", label);
  const onKey = (e: KeyboardEvent) => { if (e.key !== "Escape" || sheetIsOpen() || [...open].pop() !== me) return; e.preventDefault(); if (!o.back?.()) me.close(); };
  const me: Layer = {w, relang: o.relang, close() { if (!open.delete(me)) return; document.removeEventListener("keydown", onKey); off(); w.remove(); o.closed?.(); }};
  open.add(me); document.addEventListener("keydown", onKey); (document.getElementById("app") || document.body).appendChild(w); const off = front(w); return me;
}
/** l'appli change d'onglet : rien ne doit rester devant */
export const closeLayers = (lang = false) => [...open].reverse().forEach(l => lang && l.relang ? l.relang() : l.close());
