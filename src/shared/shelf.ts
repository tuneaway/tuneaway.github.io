/** Une fiche où la musique passe d'abord (genre, artiste) : en-tête compact, rangée de pochettes qu'on écoute sur place, histoire repliée. Habillage : atlas.css (.scene). */
import {btn, el, toast} from "../core/dom";
import type {Album} from "../core/types";
import {hear} from "./hear";
import {t as T} from "../i18n/i18n";

/** en-tête d'une ligne : la photo du lieu en vignette, le nom, l'endroit et les années */
export function genreHead(root: HTMLElement, name: string, where: string, photo: string | null) {
  const h = el("header", "sc-hero"), pic = el("span", "sc-pic"), ht = el("div", "sc-ht"), h2 = el("h2", name.length > 17 ? "long" : "", name);
  if (photo) { const im = new Image(); im.alt = ""; im.decoding = "async"; im.referrerPolicy = "no-referrer"; im.onload = () => pic.classList.add("ok"); im.onerror = () => im.remove(); im.src = photo; pic.appendChild(im); }
  ht.append(h2, el("div", "kick", where)); h.append(pic, ht); root.appendChild(h);
}
/** l'étagère : une rangée de grandes pochettes qu'on pousse du doigt, un appui sur ▶ joue sur place ; « Tout voir » l'ouvre en grille */
export const SHELF_MAX = 12;
export function shelf(root: HTMLElement, cls: string, light: (u?: string | null) => void) {
  const box = el("div", cls + " shelf"), all = btn("shelf-all", null, () => { box.classList.toggle("open"); label(); }); let n = 0, tick = 0;
  const label = () => { const open = box.classList.contains("open"); all.hidden = n < 4; all.replaceChildren(el("span", "", open ? T("Réduire") : T("Tout voir")), el("i", "", open ? "" : String(n))); all.setAttribute("aria-expanded", String(open)); };
  /* la pochette au bord de l'étagère éclaire la fiche */
  const look = () => { tick = 0; const x = box.getBoundingClientRect().left + 90; let best: HTMLImageElement | null = null, far = 1e4; box.querySelectorAll<HTMLImageElement>(".cov img,.ra-d img").forEach(im => { const r = im.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - x); if (d < far) { far = d; best = im; } }); if (best) light((best as HTMLImageElement).src); };
  box.addEventListener("scroll", () => { if (!tick) tick = window.setTimeout(look, 160); }, {passive: true}); root.append(box, all); label();
  return {box, look, clear() { box.replaceChildren(); box.removeAttribute("aria-busy"); box.scrollLeft = 0; n = 0; label(); }, add(c: HTMLElement) { box.appendChild(c); n++; if (n === SHELF_MAX || n < 5 || !(n % 6)) label(); }, count(k: number) { n = k; label(); }, note(s: string) { box.removeAttribute("aria-busy"); box.replaceChildren(el("p", "muted", s)); n = 0; label(); },
    /** en attendant les disques : la forme de l'étagère */
    wait() { box.replaceChildren(...[0, 1, 2, 3].map(() => { const c = el("div", "sh-ghost"); c.append(el("i"), el("u"), el("u")); return c; })); box.setAttribute("aria-busy", "true"); n = 0; label(); }};
}
/** une pochette de l'étagère : la toucher ouvre le disque, ▶ le joue sans quitter la fiche */
export function discCard(face: HTMLElement, title: string, sub: string, key: string, open: () => void, get: () => Promise<Album | null>, ctx: unknown) {
  const c = el("div", "acard"), b = btn("ac-open", null, open), m = el("div", "am"); m.append(el("b", "", title), el("span", "", sub)); b.append(face, m); b.setAttribute("aria-label", title + ", " + sub);
  const p = btn("ac-hear", null); hear(p, "genre:" + key, title, async () => { const al = await get(); if (!al) toast(T("Pas trouvé en écoute pour l'instant.")); return al ? {al, ctx} : null; }); c.append(b, p); return c;
}
/** l'histoire : trois lignes, puis tout, avec la photo du lieu en grand */
export function genreStory(root: HTMLElement, paras: string[], photo: string | null, extra: (Node | null)[] = [], open = false, title = T("Histoire")) {
  const s = el("section", "sc-hist"), full = el("div", "sc-full"); s.appendChild(el("h3", "", title));
  paras.forEach(x => full.appendChild(el("p", "", x))); s.appendChild(full); extra.forEach(x => { if (x) s.appendChild(x); });
  const more = btn("sc-more", T("Lire la suite"), () => { s.classList.add("open"); more.remove(); if (photo) { const f = el("span", "sc-big"), im = new Image(); im.alt = ""; im.decoding = "async"; im.referrerPolicy = "no-referrer"; im.onload = () => f.classList.add("ok"); im.onerror = () => f.remove(); im.src = photo; f.appendChild(im); full.before(f); } });
  if (open) s.classList.add("open"); else full.after(more); root.appendChild(s); return {s, full, more};
}
