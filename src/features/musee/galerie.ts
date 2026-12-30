/* LA PROMENADE LIBRE : toutes les archives du genre au mur, dans l'ordre du temps. On filtre par époque et par thème, on touche pour voir en grand. */
import {el, btn} from "../../core/dom";
import {t as T, tk, tn, nb} from "../../i18n/i18n";
import type {Theme} from "../../data/musee/types";
import {museeMem, roomMem} from "./musee";
import {art, when, type Shown} from "./cadre";
const THEMES: Record<Theme, string> = {portrait: tk("Portraits"), scene: tk("Sur scène"), lieu: tk("Lieux"), objet: tk("Objets")};
export function gallery(s: Shown, o: {head: Node[]; extra: HTMLElement; /** l'époque devant laquelle on se trouve */ era(ch: string): void; screen(cls: string, head: Node[], body: Node[], end: () => void): void; look(ids: string[], id: string, after: (id: string) => void): void}) {
  let ch = "", th = ""; const bar = el("div", "mu-filters"), wall = el("div", "mu-wall"), n = el("p", "mu-meta mu-cnt"); wall.lang = s.lang; n.setAttribute("aria-live", "polite");
  const has = (c: string, t: string) => s.g.archives.filter(a => (!c || a.ch === c) && (!t || a.theme === t));
  const chips = (label: string, list: [string, string][], cur: () => string, set: (v: string) => void, left: (v: string) => number) => { const d = el("div", "mu-chips"); d.setAttribute("role", "group"); d.setAttribute("aria-label", label); list.forEach(([v, t]) => { const b = btn("chip", t, () => { set(v); draw(); }); b.dataset.v = v; d.appendChild(b); }); return {d, paint: () => [...d.children].forEach(b => { const v = (b as HTMLElement).dataset.v!, on = v === cur(); b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); (b as HTMLButtonElement).disabled = !on && !left(v); })}; };
  const A = chips(T("Époque"), [["", T("Toutes les époques")], ...s.g.chapters.map(c => [c.id, s.tx.chapters[c.id].when] as [string, string])], () => ch, v => { ch = v; }, v => has(v, th).length);
  const B = chips(T("Thème"), [["", T("Tout")], ...(Object.keys(THEMES) as Theme[]).filter(t => has("", t).length).map(t => [t, T(THEMES[t])] as [string, string])], () => th, v => { th = v; }, v => has(ch, v).length); bar.append(A.d, B.d);
  /* la musique suit l'époque : celle du dernier panneau passé dans le haut de l'écran, si on s'y arrête un instant */
  let wait: ReturnType<typeof setTimeout> | undefined; const eraNow = () => { const top = innerHeight * .55; let k = ""; wall.querySelectorAll<HTMLElement>(".mu-era").forEach(h => { if (!k || h.getBoundingClientRect().top < top) k = h.dataset.ch!; }); return k; };
  const io = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(() => follow(), {rootMargin: "0px 0px -45% 0px"});
  const follow = () => { clearTimeout(wait); wait = setTimeout(() => { const k = eraNow(); if (k) o.era(k); }, 1200); };
  const draw = () => {
    A.paint(); B.paint(); const list = has(ch, th), seen = roomMem(museeMem(), s.g.id).seen, ids = list.map(a => a.id); n.textContent = tn(list.length, "{n} archive", "{n} archives"); let last = "";
    const out: Node[] = []; let row = el("div", "mu-hang"); list.forEach(a => {
      if (a.ch !== last) { last = a.ch; const c = s.tx.chapters[a.ch], h = el("div", "mu-era"); h.dataset.ch = a.ch; h.append(el("b", "", c.when), el("span", "", c.place)); row = el("div", "mu-hang"); out.push(h, row); }
      const x = s.tx.archives[a.id], b = btn("mu-piece", null, () => o.look(ids, a.id, id => { wall.querySelectorAll<HTMLElement>(".mu-piece").forEach(p => { if (roomMem(museeMem(), s.g.id).seen.includes(p.dataset.a!)) p.classList.add("seen"); }); wall.querySelector<HTMLElement>(`[data-a="${id}"]`)?.focus({preventScroll: false}); })), r = a.pic.status === "ok" ? a.pic.w / a.pic.h : 1.4;
      b.dataset.a = a.id; b.style.setProperty("--r", r.toFixed(3)); if (seen.includes(a.id)) b.classList.add("seen"); const f = el("span", "mu-frame"); f.appendChild(art(s, a, {small: true})); const l = el("span", "mu-lab"); l.append(el("i", "", when(a.when)), el("b", "", nb(x.title))); b.append(f, l); row.appendChild(b);
    }); wall.replaceChildren(...out); io?.disconnect(); wall.querySelectorAll(".mu-era").forEach(h => io?.observe(h)); follow();
  };
  o.era(s.g.chapters[0].id); draw(); o.screen("walk", o.head, [bar, n, wall, o.extra], () => { io?.disconnect(); clearTimeout(wait); });
}
