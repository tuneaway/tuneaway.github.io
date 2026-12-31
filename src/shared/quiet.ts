/* =====================================================================
   REDESSINER SANS COUPER LA PAROLE
   Un écran se redessine tout seul quand quelque chose change : le disque suivant, une autre fenêtre, une alerte vérifiée.
   Quand on y écrit à ce moment-là, le champ partait avec : mot effacé, clavier fermé. On attend donc que le champ soit quitté.
   ===================================================================== */
/** le temps qu'aboutisse l'appui qui a fait quitter le champ : redessiner avant, c'est retirer le bouton de sous le doigt */
export const LEAVE_MS = 350;
const held = new WeakMap<Element, () => void>();
/** ce qu'on touche en ce moment : c'est la personne qui agit, l'écran lui répond tout de suite (l'iPhone laisse le curseur dans le champ quand on touche un bouton) */
let tap: EventTarget | null = null;
if (typeof document !== "undefined") document.addEventListener("click", e => { tap = e.target; setTimeout(() => { tap = null; }); }, true);

/** redessine maintenant, ou dès que le champ où l'on écrit dans cet écran est quitté */
export function whenQuiet(view: HTMLElement, draw: () => void) {
  const f = document.activeElement;
  if (!f || (tap && tap !== f) || !/^(INPUT|TEXTAREA)$/.test(f.tagName) || !view.contains(f)) { draw(); return; }
  if (!held.has(f)) f.addEventListener("blur", () => setTimeout(() => { const go = held.get(f); held.delete(f); if (go && f.isConnected) whenQuiet(view, go); }, LEAVE_MS), {once: true});   // plus à l'écran : il a été redessiné entre-temps
  held.set(f, draw);
}
