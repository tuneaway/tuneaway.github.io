/* =====================================================================
   UN LIBELLÉ N'EST JAMAIS COUPÉ : trop long pour son bouton (allemand, texte agrandi, petit téléphone), il se resserre
   (la police sait le faire), puis l'icône s'efface, puis il passe sur deux lignes. Styles : .fit1 .fit2 .fit3 (design/style.css).
   Mesuré au moment où le bouton prend sa taille, avant qu'on le voie : rien ne bouge à l'écran.
   ===================================================================== */
import {tidy} from "./typo";

const LABELS = ".big>span,.tog>span,.scbtn>span,.srcbtn>span,.seg button>span,.pr-num>span,.prank>.gbadge,.dc-row>.pill>span,.bac-title>h1,.vhead h1,.dk-q>span,.dbtn>span,.dock-musee>span,.vk-t>b";
const STEPS = ["fit1", "fit2", "fit3"], RAW = ".big,.tog";
/** texte posé directement dans le bouton, sans <span> autour : c'est le bouton lui-même qu'on mesure et qu'on resserre */
const raw = (e: Element) => e.matches(RAW) && !!e.firstChild && !e.firstElementChild;
const labelsIn = (n: Element) => [n, ...n.querySelectorAll(LABELS + "," + RAW)].filter(e => e.matches(LABELS) || raw(e)) as HTMLElement[];
/** place offerte et texte du dernier calcul : tant qu'ils n'ont pas changé, on ne le refait pas (et on ne tourne pas en rond) */
const done = new WeakMap<Element, string>();
const keyOf = (s: HTMLElement, b: HTMLElement) => [b.parentElement?.clientWidth, s.textContent, document.documentElement.dataset.text].join("|");

/** ça dépasse ? au dixième de pixel près : à moins d'un pixel, le navigateur met déjà « … » alors que les largeurs arrondies sont égales */
function over(s: HTMLElement) {
  if (s.scrollWidth > s.clientWidth) return true; if (!s.firstChild) return false;
  const r = document.createRange(); r.selectNodeContents(s); if (!r.getBoundingClientRect) return false;
  const c = raw(s) ? getComputedStyle(s) : null, side = c ? parseFloat(c.paddingLeft) + parseFloat(c.paddingRight) || 0 : 0;
  return r.getBoundingClientRect().width > s.getBoundingClientRect().width - side + .1;
}
export function fit(s: HTMLElement) {
  const b = raw(s) ? s : s.parentElement; if (!b || !s.clientWidth) return;                 // écran caché : on repassera quand il s'affichera
  /* déjà réglé pour cette place : on s'arrête là, sauf si un voisin est arrivé entre-temps et que ça déborde de nouveau */
  const key = keyOf(s, b); if (done.get(s) === key && (!over(s) || b.classList.contains("fit3"))) return; done.set(s, key);
  b.classList.remove(...STEPS);
  for (const c of STEPS) { if (!over(s)) break; b.classList.add(c); }
}

/** surveille tous les libellés de l'appli, ceux d'aujourd'hui et ceux qui arriveront */
export function initFit(root: HTMLElement = document.body) {
  if (typeof ResizeObserver === "undefined" || typeof MutationObserver === "undefined") return;
  const ro = new ResizeObserver(L => { for (const e of L) { const s = e.target as HTMLElement; if (s.isConnected) fit(s); else ro.unobserve(s); } });
  const take = (n: Element) => labelsIn(n).forEach(s => ro.observe(s));
  take(root); tidy(root);
  new MutationObserver(L => {
    for (const m of L) {
      const t = m.target as Element; if (t.matches?.(LABELS) || raw(t)) fit(t as HTMLElement);          // le texte vient de changer
      m.addedNodes.forEach(n => { tidy(n); if (n.nodeType === 1) take(n as Element); });
    }
  }).observe(root, {childList: true, subtree: true});
  document.fonts?.addEventListener?.("loadingdone", () => labelsIn(root).forEach(s => { done.delete(s); fit(s); }));   // la vraie police vient d'arriver
}
