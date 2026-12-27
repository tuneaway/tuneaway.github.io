/* LE CASQUE : écouter l'histoire en regardant les archives. Une image à la fois, la phrase en cours, les commandes. */
import {el, btn, svgBtn, ICON} from "../../core/dom";
import {t as T, nb, fmtNum as fmt} from "../../i18n/i18n";
import {art, caption, find, type Shown} from "./cadre";
import {picsOf} from "./musee";
import type {Guide} from "./guide";
/** rend de quoi arrêter d'écouter les changements */
export function casque(s: Shown, i: number, g: Guide, o: {screen(body: Node[], foot: Node[]): void; read(): void; look(id: string): void; end(): Node}): () => void {
  const x = s.tx.chapters[s.g.chapters[i].id], stage = el("div", "mu-stage mu-show"), cap = el("div", "mu-text mu-cap"), say = el("p", "mu-now2"), after = el("div"); say.lang = cap.lang = s.lang; let pic = "";
  const range = el("input", "mu-range") as HTMLInputElement; range.type = "range"; range.min = "0"; range.step = "1"; range.setAttribute("aria-label", T("Position dans le chapitre")); range.addEventListener("input", () => { hold = true; range.style.setProperty("--p", pct(+range.value)); }); range.addEventListener("change", () => { hold = false; g.seek(+range.value); }); let hold = false;
  const pct = (n: number) => (g.count > 1 ? (n / (g.count - 1)) * 100 : 0) + "%";
  const chap = (d: number, ico: string, l: string) => { const b = svgBtn("mu-sq", ico, l, () => g.chapter(i + d)); b.disabled = !s.g.chapters[i + d]; return b; }, play = btn("mu-pl", null, () => g.toggle()), speed = btn("mu-spd", null, () => g.speed());
  const keys = el("div", "mu-keys"); keys.append(chap(-1, ICON.prev, T("Chapitre précédent")), svgBtn("mu-sq", ICON.left, T("Phrase précédente"), () => g.seek(g.at - 1)), play, svgBtn("mu-sq", ICON.right, T("Phrase suivante"), () => g.seek(g.at + 1)), chap(1, ICON.next, T("Chapitre suivant")));
  const row = el("div", "mu-r2"); row.append(speed, btn("mu-spd", T("Lire le texte"), o.read)); const foot = el("div", "mu-ctl"); foot.append(range, keys, row);
  const h = el("h2", "", nb(x.title)); cap.append(h, say, after);
  const show = (id: string) => {
    if (id === pic) return; pic = id; const a = find(s.g, id), f = btn("mu-frame", null, () => o.look(id)); f.setAttribute("aria-label", T("Agrandir l'image") + " : " + s.tx.archives[id].title); f.appendChild(art(s, a, {now: true}));
    const fig = el("figure", "mu-fig"); fig.lang = s.lang; fig.append(f, caption(s, a)); const old = stage.firstElementChild; if (old) { old.classList.add("bye"); setTimeout(() => old.remove(), 450); } stage.prepend(fig);
    const all = picsOf(x), nx = all[all.indexOf(id) + 1], p = nx && find(s.g, nx).pic; if (p && p.status === "ok") { const im = new Image(); im.crossOrigin = "anonymous"; im.referrerPolicy = "no-referrer"; im.src = p.src; }
  };
  const paint = () => {
    if (!g.s || g.i !== i) return; const l = g.line; if (l) { if (l.pic) show(l.pic); say.textContent = nb(l.text); }
    play.innerHTML = g.playing ? ICON.pause : ICON.play; play.setAttribute("aria-label", g.playing ? T("Mettre en pause") : T("Écouter")); play.classList.toggle("on", g.playing); speed.textContent = fmt(g.rate) + "×"; speed.setAttribute("aria-label", T("Vitesse de la voix") + " : " + fmt(g.rate) + "×");
    range.max = String(Math.max(1, g.count - 1)); if (!hold) { range.value = String(g.at); range.style.setProperty("--p", pct(g.at)); } if (g.ended && !after.firstChild) after.appendChild(o.end()); else if (!g.ended) after.replaceChildren();
  };
  o.screen([stage, cap], [foot]); paint(); return g.hear(paint);
}
