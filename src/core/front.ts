/* =====================================================================
   CE QUI EST DEVANT : un seul écran répond à la fois. Fiche, Mélangeur, Mes vinyles, Musée, Défi, Mes goûts, bilans, accueil, tuto : chacun se déclare ici.
   Derrière lui, tout se tait (doigt, clavier, lecteur d'écran) ; quand il se referme, on retrouve le bouton d'où l'on venait.
   · un plein écran rend le reste « inert » ;
   · la fiche, elle, s'ouvre sans cesse, et « inert » recalcule le style de toute la page (jusqu'à 70 ms sur un téléphone lent) :
     le voile arrête déjà le doigt, on y ajoute aria-hidden pour les lecteurs d'écran et un garde pour la touche Tab.
   ===================================================================== */
interface Front { w: HTMLElement; /** ce qu'on touchait juste avant */ from: HTMLElement | null }
const up: Front[] = [], told = new Set<() => void>(), hushed = new Set<Element>(), FREE = ["scrim", "toast"];   // le voile referme la fiche d'un appui, un message se lit toujours
const isSheet = (w: Element) => w.id === "sheet", last = (l: Front[]) => l[l.length - 1]?.w, fulls = () => up.filter(x => !isSheet(x.w));
/** la fiche passe au-dessus des autres écrans de l'appli (shell.css) ; seul le tuto d'installation, posé hors de l'appli, passe devant elle */
const ahead = () => { const w = last(up); return w?.closest("#app") ? up.find(x => isSheet(x.w))?.w || w : w; };
function settle() {
  const top = ahead(), full = last(fulls()), under = !!top && isSheet(top); hushed.forEach(n => { if (!under) { n.removeAttribute("aria-hidden"); hushed.delete(n); } });
  for (const n of document.getElementById("app")?.children || []) {
    if (!(n instanceof HTMLElement) || FREE.includes(n.id)) continue; const off = !!full && n !== full && n !== top; if (n.inert !== off) n.inert = off;
    if (under && n !== top && !n.hasAttribute("aria-hidden")) { n.setAttribute("aria-hidden", "true"); hushed.add(n); }
  }
  told.forEach(f => f());
}
/** un plein écran cache l'appli (la fiche, elle, la laisse voir) */
export const covered = () => fulls().length > 0;
/** prévenu chaque fois qu'un écran s'ouvre, change ou se referme */
export const onFront = (f: () => void) => { told.add(f); };
/** rend la place au clavier. Jamais à un champ sur un téléphone : son clavier remonterait tout seul */
export function giveBack(from: HTMLElement | null) {
  if (!from?.isConnected || from === document.body || (from.matches("input,textarea,select") && !matchMedia("(pointer: fine)").matches)) return;
  from.focus({preventScroll: true});
}
/** `w`, déjà dans la page et visible, passe devant. Rend de quoi l'en retirer. */
export function front(w: HTMLElement): () => void {
  up.splice(0, up.length, ...up.filter(x => x.w.isConnected));
  let me = up.find(x => x.w === w); if (!me) up.push(me = {w, from: document.activeElement as HTMLElement | null});
  if (!w.hasAttribute("tabindex")) w.tabIndex = -1; w.inert = false; if (!w.contains(document.activeElement)) w.focus({preventScroll: true}); settle();
  return () => {
    const i = up.indexOf(me); if (i < 0) return; const was = ahead() === w, over = up[i + 1]; up.splice(i, 1);
    if (over && (!over.from?.isConnected || w.contains(over.from))) over.from = me.from;   // ouvert depuis un écran qui vient de partir : on reviendra un cran plus loin
    settle(); if (!was) return; const top = ahead(); if (top && !top.contains(me.from)) top.focus({preventScroll: true}); else giveBack(me.from);
  };
}
/* la touche Tab fait le tour de l'écran de devant : arrivée dans la page cachée, elle revient au début (ou à la fin, avec Maj) */
const STOPS = "a[href],button:not(:disabled),input:not(:disabled),textarea:not(:disabled),select:not(:disabled),[tabindex='0']"; let backward = false;
if (typeof document !== "undefined") {
  /* le cadre orange du clavier ne se montre que si l'on s'en sert (design/style.css) : après un simple appui, Safari en mettrait un autour de tout ce qu'un script choisit */
  const keys = document.documentElement.classList;
  document.addEventListener("keydown", e => { if (e.key === "Tab") backward = e.shiftKey; if (/^(Tab|Arrow)/.test(e.key)) keys.add("keys"); }, true);
  document.addEventListener("pointerdown", () => keys.remove("keys"), true);
  document.addEventListener("focusin", e => {
    const top = ahead(), n = e.target as HTMLElement; if (!top || top.contains(n) || !n.closest("#app")) return;
    const l = [...top.querySelectorAll<HTMLElement>(STOPS)].filter(x => x.tabIndex >= 0 && x.checkVisibility?.({visibilityProperty: true}) !== false); (l[backward ? l.length - 1 : 0] || top).focus({preventScroll: !backward});
  });
}
