/* À la souris, une bande qui défile se tire comme au doigt (le doigt, lui, garde le défilement natif du téléphone). */
/** `end` : relâchée après avoir vraiment bougé ; le clic qui suit est avalé, il n'était pas voulu */
export function dragScroll(box: HTMLElement, o: {start?(): void; end(): void}) {
  let grab: {x: number; s: number; moved: boolean} | null = null;
  box.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && !e.button) grab = {x: e.clientX, s: box.scrollLeft, moved: false}; });
  box.addEventListener("pointermove", e => {
    if (!grab) return; const dx = e.clientX - grab.x;
    if (!grab.moved && Math.abs(dx) > 5) { grab.moved = true; box.classList.add("drag"); try { box.setPointerCapture(e.pointerId); } catch (x) { /* déjà relâché */ } o.start?.(); }
    if (grab.moved) box.scrollLeft = grab.s - dx;
  });
  const drop = () => { const g = grab; grab = null; if (!g?.moved) return; box.classList.remove("drag"); box.addEventListener("click", e => { e.stopPropagation(); e.preventDefault(); }, {capture: true, once: true}); setTimeout(() => o.end(), 0); };
  box.addEventListener("pointerup", drop); box.addEventListener("pointercancel", drop);
}
/** défile jusqu'à x en ralentissant, sans se battre avec les crans ; se résout à l'arrivée */
export function glide(box: HTMLElement, x: number, ms: number, alive: () => boolean = () => true): Promise<void> {
  const from = box.scrollLeft, t0 = performance.now(); if (Math.abs(x - from) < 2 || ms <= 0) { box.scrollLeft = x; return Promise.resolve(); }
  box.style.scrollSnapType = "none"; let over = false;
  return new Promise(done => {
    const end = () => { if (over) return; over = true; box.scrollLeft = x; box.style.scrollSnapType = ""; done(); };
    const go = (now: number) => { if (over) return; if (!alive()) { over = true; box.style.scrollSnapType = ""; done(); return; } const u = Math.min(1, (now - t0) / ms); box.scrollLeft = from + (x - from) * (1 - (1 - u) ** 4); if (u < 1) requestAnimationFrame(go); else end(); };
    requestAnimationFrame(go); setTimeout(end, ms + 500);
  });
}
