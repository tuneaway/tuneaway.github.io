/* =====================================================================
   UN PLEIN ÉCRAN au-dessus des onglets (Racines, Mon étagère…) : le reste de l'appli se tait derrière,
   Échap et le bouton « retour » reviennent d'un pas (o.back), puis ferment. Changer d'onglet le referme.
   ===================================================================== */
import {el, sheetIsOpen} from "../core/dom";

export interface Layer { w: HTMLElement; close(): void; /** se redit dans la nouvelle langue au lieu de se refermer */ relang?: () => void }
const open = new Set<Layer>();
export function openLayer(cls: string, label: string, o: {back?: () => boolean; closed?: () => void; relang?: () => void} = {}): Layer {
  const w = el("section", "layer " + cls); w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", label);
  const under = ["views", "mini", "tabs"].map(id => document.getElementById(id)).filter((n): n is HTMLElement => !!n && !n.inert); under.forEach(n => { n.inert = true; });
  const before = document.activeElement as HTMLElement | null;
  const onKey = (e: KeyboardEvent) => { if (e.key !== "Escape" || sheetIsOpen() || [...open].pop() !== me) return; e.preventDefault(); if (!o.back?.()) me.close(); };
  const me: Layer = {w, relang: o.relang, close() { if (!open.delete(me)) return; document.removeEventListener("keydown", onKey); under.forEach(n => { n.inert = false; }); w.remove(); o.closed?.(); before?.focus?.({preventScroll: true}); }};
  open.add(me); document.addEventListener("keydown", onKey); (document.getElementById("app") || document.body).appendChild(w); return me;
}
/** l'appli change d'onglet : rien ne doit rester devant */
export const closeLayers = (lang = false) => [...open].reverse().forEach(l => lang && l.relang ? l.relang() : l.close());
