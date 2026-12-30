/* Le disque d'un genre : un vrai vinyle, la pochette au milieu, la même image en petit et en grand. */
import {el, link, outArrow} from "../../core/dom";
import {appleUrl} from "../../services/data";
import {appleAff} from "../money/money";
import {t as T} from "../../i18n/i18n";
import type {Album} from "../../core/types";
import {coverAt, faceOf} from "./faces";
import {info} from "./graph";

export function genreDisc(id: string, px: number, cls = "", /** longue liste : l'image n'est demandée qu'en approchant */ lazy = false): HTMLElement {
  const d = el("i", "ra-d" + (cls ? " " + cls : "")), al = faceOf(id); d.setAttribute("aria-hidden", "true"); d.style.setProperty("--a", info(id)?.color || "#888");
  if (al) { const im = new Image(); im.alt = ""; im.decoding = "async"; im.referrerPolicy = "no-referrer"; im.draggable = false; if (lazy) im.loading = "lazy"; im.onload = () => im.classList.add("ok"); im.onerror = () => im.remove(); im.src = coverAt(al, px); d.appendChild(im); }
  return d;
}
/** le pays seul, quand la place manque */
export const whereShort = (id: string) => info(id)?.pays || "";
/** ville · pays · années, sans répéter deux fois le même nom */
export function whereWhen(id: string): string {
  const x = info(id); if (!x) return ""; const same = x.ville.toLowerCase().includes(x.pays.toLowerCase());   // « Sud-Ouest des États-Unis » dit déjà le pays
  return [x.ville !== x.pays ? x.ville : "", same && x.ville !== x.pays ? "" : x.pays, /\d/.test(x.annees) ? x.annees.replace(/\s/g, "") : ""].filter(Boolean).join(" · ");
}
/** « Écouter sur Apple Music », ou seulement « Apple Music » quand la place manque (racines.css) : jamais de libellé coupé */
export function appleLink(al: Album): HTMLElement { const a = link("", "", appleAff(appleUrl(al))); a.append(el("i", "ra-long", T("Écouter sur Apple Music")), el("i", "ra-short", "Apple Music"), outArrow()); return a; }
/** les noms sous les disques : trop long pour deux lignes, le nom se resserre, puis rapetisse */
export function snug(row: HTMLElement) { requestAnimationFrame(() => { const l = [...row.querySelectorAll<HTMLElement>(".ra-g b")]; for (const c of ["tight", "tighter"]) { const long = l.filter(b => b.scrollHeight > b.clientHeight + 1 || b.scrollWidth > b.clientWidth + 1); long.forEach(b => b.classList.add(c)); if (!long.length) return; } }); }
export const WIKI = "https://en.wikipedia.org/wiki/Category:Music_genres";
export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
