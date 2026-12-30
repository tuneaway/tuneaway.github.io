/* =====================================================================
   LA LENTILLE des choix côte à côte (.seg, et les décennies de l'Atlas) : elle glisse d'un choix à l'autre au lieu de sauter.
   Les écrans redessinent souvent leur barre de choix entière : on se souvient de l'endroit où la lentille était, elle repart de là.
   ===================================================================== */
const BARS = ".seg,.a-decs", SOFT = 30;
const seen = new Map<string, [x: number, w: number]>();
const keyOf = (s: HTMLElement) => s.className.replace(/\b(lit|still|roll|fit\d)\b/g, "").trim() + "|" + (s.getAttribute("aria-label") || "") + "|" + s.children.length + "|" + (s.closest("[id]")?.id || "");
/** une barre qui défile s'éteint au bord tant qu'il y a une suite (style : .roll) ; arrivé au bout, le fondu se referme avec le doigt */
export function setRoll(s: HTMLElement) {
  const more = s.scrollWidth - s.clientWidth, l = Math.max(0, s.scrollLeft); s.classList.toggle("roll", more > 2);
  if (more > 2) { s.style.setProperty("--fl", Math.min(SOFT, l) + "px"); s.style.setProperty("--fr", Math.min(SOFT, Math.max(0, more - l)) + "px"); }
  if (!s.dataset.lensed) s.addEventListener("scroll", () => setRoll(s), {passive: true});
}
/** pose la lentille d'une barre sous son choix allumé */
export function setLens(s: HTMLElement) {
  const on = s.querySelector<HTMLElement>(":scope>.on"); if (!on) { s.classList.remove("lit"); return; }
  if (!on.offsetWidth) return;
  /* trop large (allemand, petit téléphone) : ils se serrent avant de devoir défiler ; au-delà de cinq choix, ça défile de toute façon, inutile de tasser les mots */
  s.classList.remove("fit1", "fit2", "fit3"); if (s.children.length <= 5) for (const c of ["fit1", "fit2", "fit3"]) { if (s.scrollWidth <= s.clientWidth) break; s.classList.add(c); }
  const w = on.offsetWidth, x = on.offsetLeft;
  const k = keyOf(s), was = s.classList.contains("lit") ? null : seen.get(k), put = (a: number, b: number) => { s.style.setProperty("--lx", a + "px"); s.style.setProperty("--lw", b + "px"); };
  if (!s.classList.contains("lit")) { s.classList.add("still"); put(...(was || [x, w])); s.classList.add("lit"); void s.offsetWidth; s.classList.remove("still"); }
  put(x, w); seen.set(k, [x, w]);
  /* barre qui défile : le choix allumé reste visible */
  if (s.scrollWidth > s.clientWidth + 2) { const l = x - (s.clientWidth - w) / 2; if (Math.abs(l - s.scrollLeft) > 8 && s.scrollTo) s.scrollTo({left: Math.max(0, l), behavior: was || !s.dataset.lensed ? "auto" : "smooth"}); }
  setRoll(s); s.dataset.lensed = "1";
}
let queued = false; const todo = new Set<HTMLElement>();
const flush = () => { queued = false; const l = [...todo]; todo.clear(); l.forEach(s => { if (s.isConnected) setLens(s); }); };
const add = (s: HTMLElement) => { todo.add(s); if (!queued) { queued = true; requestAnimationFrame(flush); } };
export function initLens(root: HTMLElement) {
  if (typeof MutationObserver === "undefined") return;
  const scan = (n: Node) => { if (!(n instanceof HTMLElement)) return; if (n.matches(BARS)) add(n); else if (n.childElementCount) n.querySelectorAll<HTMLElement>(BARS).forEach(add); };
  new MutationObserver(list => list.forEach(m => {
    if (m.type === "attributes") { const t = m.target as HTMLElement; if (t.parentElement?.matches(BARS)) add(t.parentElement); else if (t.classList.contains("view") && t.classList.contains("on")) t.querySelectorAll<HTMLElement>(BARS).forEach(add); }
    else if ((m.target as HTMLElement).matches?.(BARS)) add(m.target as HTMLElement); else m.addedNodes.forEach(scan);
  })).observe(root, {childList: true, subtree: true, attributes: true, attributeFilter: ["class"]});
  addEventListener("resize", () => root.querySelectorAll<HTMLElement>(BARS).forEach(add));
  root.querySelectorAll<HTMLElement>(BARS).forEach(add);
}
