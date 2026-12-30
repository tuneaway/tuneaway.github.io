/* LES HISTOIRES COURTES (« En bref ») : une ligne dans le hall, une page en trois parties (titre, deux paragraphes, image), trois extraits et trois musiques qui s'enchaînent, les dates et ce qu'il faut retenir. Textes en français (tools/musee/courts.json → src/data/musee/courts). */
import {btn, el, ICON, link} from "../../core/dom";
import {getLang, nb, t as T} from "../../i18n/i18n";
import {worldById} from "../../data/mondial";
import {BRIEFS} from "../../data/musee/courts/liste";
import type {Archive, Brief, BriefText, Tune, Zone} from "../../data/musee/types";
import {sceneById} from "../discovery/discover";
import {art, caption, picture, type Shown} from "./cadre";
import {ambianceUi} from "./ambiance-ui";
import {scene} from "./ambiance";
import {listenAll} from "./ecoute";
import {P, toggle as deckToggle} from "../platine/player";
import {markBrief} from "./musee";

const BOOKS: Record<Zone, () => Promise<{TEXTS: Record<string, BriefText>}>> = {A: () => import("../../data/musee/courts/a"), E: () => import("../../data/musee/courts/e"), F: () => import("../../data/musee/courts/f"), S: () => import("../../data/musee/courts/s")};
/** le texte et ses musiques ; sans les musiques, l'histoire se lit quand même */
export const loadBrief = async (b: Brief): Promise<{text: BriefText; music?: Tune[]}> => { const [x, m] = await Promise.all([BOOKS[b.zone](), import("../../data/musee/courts/musique").catch(() => null)]); return {text: x.TEXTS[b.id], music: m?.MUSIC[b.id]}; };
/** le nom du genre, dans la langue choisie : celui de l'Atlas */
export const briefName = (b: Brief) => worldById.get(b.id)?.nom || b.id;
export const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
let sorted: Brief[] = [], lang = "";
/** toutes, par ordre alphabétique dans la langue choisie */
export const briefs = () => { if (lang !== getLang()) { lang = getLang(); sorted = [...BRIEFS].sort((a, b) => briefName(a).localeCompare(briefName(b), lang)); } return sorted; };

export function briefRow(b: Brief, read: boolean, go: () => void) {
  const r = btn("mu-row", null, go), im = el("span", "mu-row-pic"), tx = el("span", "mu-row-tx"), i = el("i", "", `${b.place} · ${b.when}`), t = el("span", "", nb(b.title)); i.lang = t.lang = "fr";
  im.appendChild(picture(b.small ? {status: "ok", src: b.small, w: 1, h: 1, page: "", author: null, licence: ""} : {status: "placeholder"}, "ondes", {mute: true, alt: ""})); tx.append(el("b", "", briefName(b)), t, i); r.append(im, tx);
  if (read) { const k = el("span", "mu-ok"); k.innerHTML = ICON.check; k.setAttribute("aria-label", T("Lu")); r.appendChild(k); } return r;
}

export function briefPage(b: Brief, {text: tx, music}: {text: BriefText; music?: Tune[]}, o: {look(s: Shown, ids: string[], id: string): void; bac(): void; next: {b: Brief; go(n: HTMLElement): void} | null; root: HTMLElement}) {
  /* les images passent par le cadre et la vue agrandie des grands parcours : une « archive » sans date */
  const list: Archive[] = tx.pics.map((p, i) => ({id: String(i), ch: "", theme: "scene", when: {y: 0}, pic: p.pic})), s: Shown = {lang: "fr", g: {id: b.id, motif: "ondes", chapters: [], archives: list, quiz: [], text: {fr: () => Promise.reject()}}, tx: {intro: "", learn: [], chapters: {}, quiz: {}, archives: Object.fromEntries(tx.pics.map((p, i) => [String(i), {title: p.text, place: briefName(b), text: ""}]))}};
  const fig = (a?: Archive, cls = "") => { if (!a) return []; const f = el("figure", "mu-fig" + cls), z = btn("mu-frame", null, () => o.look(s, list.map(x => x.id), a.id)); z.setAttribute("aria-label", T("Agrandir l'image") + " : " + s.tx.archives[a.id].title); z.appendChild(art(s, a)); f.append(z, caption(s, a)); return [f]; };
  scene(`bref/${b.id}`, music, true); const amb = ambianceUi(true, true), page = el("article", "mu-text mu-book mu-bref"); page.lang = "fr"; page.append(...fig(list[0], " mu-open")); if (getLang() !== "fr") { const n = el("p", "mu-lang", T("Le récit est en français pour l'instant.")); n.lang = getLang(); page.appendChild(n); }
  const name = el("h1", "mu-h1", briefName(b)); name.lang = getLang(); page.append(el("span", "kick", `${b.place} · ${b.when}`), name, el("h2", "", nb(b.title)), amb.box); tx.story.forEach((p, i) => page.append(el("h3", "", nb(tx.heads[i])), el("p", "", nb(p)), ...fig(i < 2 ? list[i + 1] : undefined), el("p", "", nb(tx.more[i]))));
  if (tx.listen.length) { const d = el("section", "mu-hear"); d.appendChild(el("h3", "", T("À écouter"))); d.append(...listenAll(tx.listen, () => { if (P.state === "playing" || P.state === "starting") deckToggle(); }, true)); page.appendChild(d); }
  const when = el("section", "mu-dates"), ol = el("ol"); tx.dates.forEach(([y, p]) => { const li = el("li"); li.append(el("b", "", y), el("span", "", nb(p))); ol.appendChild(li); }); when.append(el("h3", "", T("Les grandes dates")), ol); page.appendChild(when);
  const keep = el("section", "mu-keep"); keep.append(el("h3", "", T("Ce qu'il faut retenir")), el("p", "", nb(tx.keep))); page.appendChild(keep);
  const src = el("p", "mu-src mu-bsrc", T("Source : ")); src.appendChild(link("", T("Wikipédia"), "https://en.wikipedia.org/wiki/" + encodeURIComponent(tx.wiki.replace(/ /g, "_")).replace(/'/g, "%27"))); page.appendChild(src);
  const end = el("section", "mu-next");
  if (sceneById(b.id)) { const c = btn("mu-act mu-crate", null, o.bac), ic = el("span", "mu-ic"); ic.innerHTML = ICON.crate; c.append(ic, el("b", "", T("Ouvrir le bac {0}", {0: briefName(b)}))); end.appendChild(c); }
  if (o.next) { const n = o.next, g = btn("mu-go", null, () => n.go(g)), t = el("span"), a = el("span", "mu-ic"), h = el("b", "", nb(n.b.title)); h.lang = "fr"; t.append(el("i", "", briefName(n.b)), h); a.innerHTML = ICON.right; g.append(t, a); end.appendChild(g); }
  /* lue = « Ce qu'il faut retenir » est passé à l'écran */
  const io = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io!.disconnect(); markBrief(b.id); } }, {root: o.root, threshold: .5}); io?.observe(keep);
  return {nodes: [page, end], small: amb.small, end: () => { io?.disconnect(); amb.off(); }};
}
