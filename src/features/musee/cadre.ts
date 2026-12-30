/* L'ARCHIVE DANS SON CADRE : image, cartel dessiné en attendant (ou à la place), crédit, agrandissement. Partagé par tous les écrans du musée. */
import {el, btn, svgBtn, link, ICON} from "../../core/dom";
import {t as T, tk, nb, type Lang} from "../../i18n/i18n";
import type {Archive, Genre, GenreText, Picture, When} from "../../data/musee/types";
import {whenText} from "./musee";
import {motif} from "./motif";
/** un genre chargé, avec ses textes et leur langue (français tant que la traduction n'existe pas) */
export interface Shown { g: Genre; tx: GenreText; lang: Lang }
const LIC: Record<string, string> = {"Public domain": tk("Domaine public")};
export const when = (w: When) => whenText(w, y => T("vers {0}", {0: y}));
export const find = (g: Genre, id: string) => g.archives.find(a => a.id === id)!;

/* file d'attente : 6 images à la fois, la plus proche des yeux d'abord, une seconde chance si Wikimedia est occupé ; une image d'un écran quitté attend qu'on y revienne */
type Spot = HTMLElement & {go?: () => void};
let busy = 0; const line: {box: Spot; now: boolean; load(): void}[] = [];
const away = (box: HTMLElement) => { const r = box.getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - innerHeight / 2) + Math.max(0, r.left - innerWidth) + Math.max(0, -r.right); };
const pump = () => {
  for (let i = line.length; i--;) if (!line[i].box.isConnected && !line[i].now) { const [x] = line.splice(i, 1); near?.observe(x.box); }
  while (busy < 6 && line.length) { let k = 0; if (line.length > 1) { let best = Infinity; line.forEach((x, i) => { const d = x.now ? -1 : away(x.box); if (d < best) { best = d; k = i; } }); } busy++; line.splice(k, 1)[0].load(); }
};
/* les images se préparent un écran et demi avant d'arriver. Il faut donner la zone qui défile : une marge comptée depuis la fenêtre serait coupée par le musée lui-même. */
let near: IntersectionObserver | null = null;
export function watchIn(root: HTMLElement) { near?.disconnect(); line.length = 0; near = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((es, io) => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); (e.target as Spot).go?.(); } }), {root, rootMargin: "150% 300px", scrollMargin: "0px 400px"} as IntersectionObserverInit); }
function fill(box: HTMLElement, src: string, alt: string, now: boolean, lost?: () => void) {
  const go = () => { let again = true; line.push({box, now, load: () => {
    const im = new Image(); im.decoding = "async"; im.crossOrigin = "anonymous"; im.referrerPolicy = "no-referrer"; im.draggable = false; im.alt = alt;
    const free = () => { busy--; pump(); };
    im.onload = () => { free(); box.appendChild(im); requestAnimationFrame(() => box.classList.add("ok")); };
    im.onerror = () => { if (again && navigator.onLine) { again = false; setTimeout(() => { im.src = src + "?r=1"; }, 1800 + Math.random() * 1500); } else { free(); box.classList.add("no"); lost?.(); } };
    im.src = src;
  }}); pump(); };
  if (now || !near) go(); else { (box as Spot).go = go; near.observe(box); }
}
/** motif : dessin de secours · small : la version légère · mute : ne pas donner la réponse · now : sans attendre d'être à l'écran */
export function picture(pic: Picture, draw: Genre["motif"], o: {title?: string; sub?: string; mute?: boolean; small?: boolean; now?: boolean; alt?: string; lost?: () => void} = {}) {
  const box = el("span", "mu-pic");
  const draft = () => { if (box.querySelector(".mu-none")) return; const card = el("span", "mu-none"); card.appendChild(motif(draw)); if (o.title && !o.mute) { const c = el("span", "mu-nt"); c.append(el("b", "", nb(o.title))); if (o.sub) c.append(el("i", "", o.sub)); card.appendChild(c); } box.prepend(card); };
  if (!o.small || pic.status !== "ok") draft();   // une vignette attend sur un fond uni ; le dessin ne vient que si l'image manque
  if (pic.status === "ok") { box.style.aspectRatio = `${pic.w} / ${pic.h}`; box.style.setProperty("--r", (pic.w / pic.h).toFixed(3)); fill(box, (o.small && pic.small) || pic.src, o.alt || (o.mute ? T("Image d'archive") : o.title || ""), !!o.now, () => { draft(); o.lost?.(); }); } else box.classList.add("no");
  return box;
}
export const art = (s: Shown, a: Archive, o: {mute?: boolean; small?: boolean; now?: boolean; lost?: () => void} = {}) => { const x = s.tx.archives[a.id]; return picture(a.pic, s.g.motif, {title: x.title, sub: a.when.y ? `${x.place}, ${when(a.when)}` : "", ...o}); };
/** « Domaine public · Wikimedia Commons », toujours en lien vers la page de l'image */
export const source = (a: Archive) => (a.pic.status === "ok" ? link("", `${LIC[a.pic.licence] ? T(LIC[a.pic.licence]) : a.pic.licence} · Wikimedia Commons`, a.pic.page) : null);
export const author = (a: Archive) => (a.pic.status === "ok" ? a.pic.author || T("Auteur inconnu") : "");
/** le cartel d'une image dans le récit : titre, lieu, année, crédit */
/** l'auteur, la licence et la page de l'image */
export const credit = (a: Archive) => { const m = el("span", "mu-src"), l = source(a); if (l) m.append(author(a) + " · ", l); return m; };
export function caption(s: Shown, a: Archive) {
  const x = s.tx.archives[a.id], c = el("figcaption", "mu-cartel"), l = source(a); c.append(el("b", "", nb(x.title))); if (a.when.y) c.append(el("span", "", `${x.place} · ${when(a.when)}`)); if (l) c.appendChild(credit(a)); return c;
}

/* ---------- en grand : l'archive, son cartel complet, la suivante ---------- */
export function lightbox(host: HTMLElement, s: Shown, ids: string[], start: string, o: {seen(id: string): void; closed(id: string): void; /** absent, ou null pour cette archive : pas de bouton */ read?: (id: string) => (() => void) | null}) {
  let i = Math.max(0, ids.indexOf(start)), big = false;
  const z = el("div", "mu-zoom"), pan = el("div", "mu-pan"), txt = el("div", "mu-zt"), bar = el("div", "mu-zb"), n = el("span", "mu-zn"); z.setAttribute("role", "group");
  const close = () => { z.remove(); o.closed(ids[i]); };
  const prev = svgBtn("mu-sq", ICON.left, T("Archive précédente"), () => go(-1)), next = svgBtn("mu-sq", ICON.right, T("Archive suivante"), () => go(1)), x = svgBtn("mu-sq", ICON.x, T("Fermer"), close);
  bar.append(prev, n, next, x); z.append(pan, txt, bar);
  const grow = (on: boolean) => { big = on; z.classList.toggle("near", on); if (on) requestAnimationFrame(() => { pan.scrollLeft = (pan.scrollWidth - pan.clientWidth) / 2; pan.scrollTop = (pan.scrollHeight - pan.clientHeight) / 2; }); };
  const show = () => {
    const a = find(s.g, ids[i]), t = s.tx.archives[a.id], l = source(a); o.seen(a.id); grow(false);
    const b = btn("mu-zi", null, () => { if (a.pic.status === "ok") grow(!big); }); b.setAttribute("aria-label", T("Agrandir l'image")); b.appendChild(art(s, a, {now: true})); pan.replaceChildren(b);
    const rd = o.read?.(a.id), h = el("h2", "", nb(t.title)), m = el("p", "mu-src"); h.tabIndex = -1; if (l) m.append(author(a) + " · ", l);
    txt.replaceChildren(el("span", "kick", a.when.y ? `${t.place} · ${when(a.when)}` : t.place), h, ...(t.text ? [el("p", "", nb(t.text))] : []), ...(rd ? [btn("mu-rd", T("Lire ce passage"), () => { close(); rd(); })] : []), m); txt.scrollTop = 0;
    n.textContent = `${i + 1} / ${ids.length}`; prev.disabled = i === 0; next.disabled = i === ids.length - 1; h.focus({preventScroll: true});
    const nx = ids[i + 1] ? find(s.g, ids[i + 1]) : null; if (nx?.pic.status === "ok") { const im = new Image(); im.crossOrigin = "anonymous"; im.referrerPolicy = "no-referrer"; im.src = nx.pic.src; }
  };
  const go = (d: number) => { if (ids[i + d]) { i += d; show(); } };
  /* glisser d'une archive à l'autre */
  let x0 = 0, y0 = 0; pan.addEventListener("touchstart", e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : NaN; y0 = e.touches[0].clientY; }, {passive: true});
  pan.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (!big && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1); }, {passive: true});
  z.addEventListener("keydown", e => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); });
  host.appendChild(z); show(); return {close};
}
