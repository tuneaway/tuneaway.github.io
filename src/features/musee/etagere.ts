/* =====================================================================
   L'ÉTAGÈRE : le Musée entier d'un coup d'œil. Une tranche de disque par histoire (un grand parcours est un coffret, plus épais), de la couleur de son courant.
   · Histoire lue : la tranche dépasse et s'allume. Parcours commencé : elle se remplit par le bas.
   · Changer de rangement (époque, courant, région) : les disques s'envolent d'un casier à l'autre.
   · Le doigt qui glisse tire les disques un à un (peek) ; un simple appui sur un casier va à sa salle (go).
   Une seule toile pour les 240 tranches ; chaque casier est un vrai bouton posé dessus.
   ===================================================================== */
import {btn, el} from "../../core/dom";
import {famColor, shelves, type Piece, type Room} from "./salles";

type RGB = [number, number, number];
interface Spine { p: Piece; x: number; w: number; row: number; y: number; from: [number, number, number]; to: [number, number, number]; wait: number; arc: number; pull: number; lit: number; done: number; on: RGB; off: RGB }
/** épaisseur d'un coffret, en tranches ; vide entre deux casiers ; place au-dessus (la tranche tirée) et au-dessous (l'étiquette) */
const BOX = 2.3, GAP = 13, HEAD = 15, FOOT = 27, FLY = 620;
const load = (r: Room) => r.list.reduce((n, p) => n + (p.long ? BOX : 1), 0);

/** où va chaque casier : les planches sont pleines, un casier n'est jamais plus étroit que son étiquette (pur : testé) */
export function plan(rooms: number[], tags: number[], W: number, k: number, max = 8): {i: number; x: number; w: number; unit: number}[][] {
  const rows = shelves(rooms, k), units: number[] = [];
  for (const row of rows) {
    const free = W - GAP * (row.length - 1); let u = max;
    for (let n = 0; n < 12; n++) { const tight = row.filter(i => rooms[i] * u < tags[i]), rest = row.filter(i => !tight.includes(i)), v = Math.min(max, (free - tight.reduce((t, i) => t + tags[i], 0)) / (rest.reduce((t, i) => t + rooms[i], 0) || 1)); if (Math.abs(v - u) < .01) break; u = v; }
    units.push(u);
  }
  /* chaque planche est pleine d'un bord à l'autre, sans que ses disques deviennent beaucoup plus épais que ceux d'à côté */
  const least = Math.min(...units); return rows.map((row, y) => { let x = 0; const unit = Math.min(units[y], least * 1.5); return row.map(i => { const w = Math.max(rooms[i] * unit, tags[i]), at = {i, x, w, unit}; x += w + GAP; return at; }); });
}

const hex = (h: string): RGB => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) as RGB;
const css = (c: RGB) => `rgb(${c.map(Math.round).join(" ")})`;
const mix = (a: RGB, b: RGB, k: number) => a.map((v, i) => v + (b[i] - v) * k) as RGB;
/** deux disques voisins n'ont jamais tout à fait la même teinte : c'est ce qui fait une vraie étagère */
const shade = (id: string) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 997; return .84 + h / 997 * .3; };

export interface Shelf { box: HTMLElement; /** range (et fait voler, si l'étagère est déjà à l'écran) */ set(rooms: Room[], fly?: boolean): void; /** le disque qui dépasse */ hold(p: Piece): void; /** un doigt invisible passe sur les tranches, une fois, à l'ouverture */ wave(): void; end(): void }
export function shelf(o: {done(p: Piece): number; /** où en étaient les histoires la dernière fois */ was?: Map<string, number> | null; go(r: Room): void; peek(p: Piece): void; label(r: Room): string}): Shelf {
  const box = el("div", "et"), cv = el("canvas", "et-cv"), g = cv.getContext?.("2d") || null; cv.setAttribute("aria-hidden", "true"); box.appendChild(cv);
  const calm = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let rooms: Room[] = [], spines: Spine[] = [], bins: {x: number; w: number; row: number}[] = [], W = 0, H = 0, tall = 0, dpr = 1, raf = 0, t0 = 0, w0 = 0, finger: {x: number; row: number} | null = null, held: Spine | null = null;
  const old = new Map<string, Spine>();

  const measure = (tag: string) => { if (!g) return 40; g.font = "600 11.5px 'Mona Sans Variable',system-ui"; return g.measureText(tag).width + 3; };
  const place = (fly: boolean) => {
    W = box.clientWidth || 350; const wide = W > 680; tall = wide ? 84 : innerHeight < 700 ? 42 : 52; const rows = plan(rooms.map(load), rooms.map(r => measure(r.tag)), W, wide ? 2 : 3), pitch = HEAD + tall + FOOT;
    H = rows.length * pitch - 5; box.style.height = H + "px"; dpr = Math.min(3, devicePixelRatio || 1); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.width = W + "px"; cv.style.height = H + "px";
    bins = []; const next: Spine[] = [];
    rows.forEach((row, y) => row.forEach(({i, x, w, unit}) => {
      bins.push({x, w, row: y}); let at = x; const b = box.querySelectorAll<HTMLElement>(".et-bin")[i]; if (b) b.style.cssText = `left:${x - GAP / 2}px;top:${y * pitch}px;width:${w + GAP}px;height:${pitch}px`;
      rooms[i].list.forEach(p => {
        const sw = unit * (p.long ? BOX : 1), to: [number, number, number] = [at, y * pitch + HEAD + tall, sw], had = old.get(p.id), from = had && fly ? [had.x, had.y, had.w] as [number, number, number] : to, c = hex(famColor(p.fam)).map(v => Math.min(255, v * shade(p.id))) as RGB, d = o.done(p), b4 = o.was?.get(p.id) ?? d;
        next.push({p, x: from[0], y: from[1], w: from[2], row: y, from, to, wait: at / W * 150 + y * 40, arc: 10 + Math.min(34, Math.abs(to[1] - from[1]) * .22 + Math.abs(to[0] - from[0]) * .1), pull: had ? had.pull : b4 >= 1 ? 6 : 0, lit: had ? had.lit : b4 >= 1 ? 1 : 0, done: d, on: c, off: mix(c, [12, 12, 14], .27)}); at += sw;
      });
    }));
    spines = next; old.clear(); next.forEach(s => old.set(s.p.id, s)); held = held ? old.get(held.p.id) || null : null; if (fly) t0 = performance.now(); else { t0 = 0; } draw(); wake();
  };

  const draw = () => {
    if (!g) return; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); const pitch = HEAD + tall + FOOT;
    /* la planche, sous chaque casier */
    for (const b of bins) { const y = b.row * pitch + HEAD + tall; g.fillStyle = "rgb(255 255 255 / .22)"; g.fillRect(b.x, y + 1.5, b.w, 1); }
    for (const s of spines) {
      const thin = s.w < 3.4 ? .7 : 1, w = Math.max(1, s.w - thin), h = tall + s.pull, y = s.y - h, c = mix(s.off, s.on, s.lit);
      g.fillStyle = css(c); if (w > 3 && g.roundRect) { g.beginPath(); g.roundRect(s.x, y, w, h, [1.6, 1.6, 0, 0]); g.fill(); } else g.fillRect(s.x, y, w, h);
      if (s.done > 0 && s.done < 1) { g.fillStyle = css(s.on); g.fillRect(s.x, s.y - h * s.done, w, h * s.done); }
      /* l'arête prend la lumière ; le coffret porte son titre */
      g.fillStyle = `rgb(255 255 255 / ${.16 + s.lit * .22})`; g.fillRect(s.x, y, w, 1); if (s.p.long && w > 4) { g.fillStyle = s.lit > .5 ? "rgb(0 0 0 / .5)" : "rgb(255 255 255 / .42)"; g.fillRect(s.x + w / 2 - .6, y + 7, 1.2, tall * .4); }
    }
  };
  const step = (now: number) => {
    raf = 0; let busy = false; if (!cv.isConnected) return;
    for (const s of spines) {
      let hop = 0;
      if (t0) { const k = Math.max(0, Math.min(1, (now - t0 - s.wait) / FLY)), e = k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2; s.x = s.from[0] + (s.to[0] - s.from[0]) * e; s.y = s.from[1] + (s.to[1] - s.from[1]) * e - Math.sin(Math.PI * k) * s.arc; s.w = s.from[2] + (s.to[2] - s.from[2]) * e; if (k < 1) busy = true; }
      if (w0) { const k = (now - w0 - s.row * 130) / 900; if (k < 1.1) { busy = true; hop = 12 * Math.exp(-(((s.x - k * W) / 26) ** 2)); } }
      if (finger && finger.row === s.row) hop = 13 * Math.exp(-(((s.x + s.w / 2 - finger.x) / 11) ** 2)); if (held === s) hop = 14;
      const pull = (s.done >= 1 ? 6 : 0) + hop, lit = s.done >= 1 || held === s ? 1 : hop / 26;
      if (Math.abs(pull - s.pull) > .06) { s.pull += (pull - s.pull) * .34; busy = true; } else s.pull = pull; if (Math.abs(lit - s.lit) > .01) { s.lit += (lit - s.lit) * .3; busy = true; } else s.lit = lit;
    }
    if (!busy) t0 = w0 = 0; draw(); if (busy) raf = requestAnimationFrame(step);
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(step); };

  /* le doigt : il faut glisser pour tirer un disque ; un geste vertical reste celui de la page (touch-action) */
  const aim = (e: PointerEvent) => {
    const r = box.getBoundingClientRect(), x = e.clientX - r.left, row = Math.max(0, Math.min(bins[bins.length - 1]?.row || 0, Math.floor((e.clientY - r.top) / (HEAD + tall + FOOT)))); let best: Spine | null = null, far = 1e4;
    for (const s of spines) if (s.row === row) { const d = Math.abs(s.x + s.w / 2 - x); if (d < far) { far = d; best = s; } }
    finger = {x, row}; if (best && best !== held) { held = best; o.peek(best.p); try { navigator.vibrate?.(3); } catch { /* iPhone */ } } wake();
  };
  let down: {x: number; y: number; id: number} | null = null, slid = false;
  box.addEventListener("pointerdown", e => { if (!e.isPrimary || e.button) return; down = {x: e.clientX, y: e.clientY, id: e.pointerId}; slid = false; });
  box.addEventListener("pointermove", e => {
    if (e.pointerType === "mouse" && !down) { aim(e); return; } if (!down || e.pointerId !== down.id) return;
    if (!slid) { if (Math.hypot(e.clientX - down.x, e.clientY - down.y) < 8) return; slid = true; try { box.setPointerCapture(e.pointerId); } catch { /* déjà relâché */ } } aim(e);
  });
  const lift = () => { down = null; finger = null; wake(); }; box.addEventListener("pointerup", lift); box.addEventListener("pointercancel", lift); box.addEventListener("pointerleave", () => { if (!down) lift(); });
  box.addEventListener("click", e => { if (slid) { e.preventDefault(); e.stopPropagation(); slid = false; } }, true);

  const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => { if (box.clientWidth && Math.abs(box.clientWidth - W) > .5) place(false); }); ro?.observe(box);
  const fonts = () => { if (box.isConnected) place(false); }; document.fonts?.addEventListener?.("loadingdone", fonts);
  return {
    box, set(R, fly = false) { rooms = R; box.querySelectorAll(".et-bin").forEach(b => b.remove()); R.forEach(r => { const b = btn("et-bin", null, () => o.go(r)); b.appendChild(el("span", "", r.tag)); b.setAttribute("aria-label", o.label(r)); box.appendChild(b); }); place(fly && !calm && !!spines.length); },
    hold(p) { held = old.get(p.id) || null; wake(); }, wave() { if (!calm) { w0 = performance.now(); wake(); } },
    end() { cancelAnimationFrame(raf); ro?.disconnect(); document.fonts?.removeEventListener?.("loadingdone", fonts); }
  };
}
