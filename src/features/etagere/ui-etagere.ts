/* =====================================================================
   MON ÉTAGÈRE : quel disque poser ce soir ? Celui qui dort depuis des mois, celui qu'on n'a jamais sorti, celui qui a 50 ans cette année.
   En dessous, tous ses disques vus par la tranche, rangés par couleur, époque, genre, artiste ou oubli.
   « Je le pose » note que le vrai vinyle tourne : c'est ce qui permet de savoir lesquels on oublie. Calcul : soir.ts ; planches : planches.ts.
   ===================================================================== */
import "../racines/racines.css";
import "./etagere.css";
import {btn, closeSheet, cover, el, ICON, sec, svgBtn} from "../../core/dom";
import {log, onChange, SET, saveSet, spunToday, toggleSpin} from "../../core/store";
import type {Album} from "../../core/types";
import {NAV} from "../../app/nav";
import {lamp} from "../../app/aura";
import {hear} from "../../shared/hear";
import {openLayer} from "../../shared/layer";
import {albumSheet} from "../../shared/ui-common";
import {P, on, warmDisc} from "../platine/player";
import {appleLink, calm} from "../racines/disc";
import {famName, shelfOf, sureYear, tintOf, veinOf} from "./mine";
import {planksOf} from "./planches";
import {shelfPNG} from "./image";
import {shareFile} from "../../shared/poster";
import {MONTH, tonight, type Order, type Pick, type Rec, type Why} from "./soir";
import {locale, t as T, tk, tn} from "../../i18n/i18n";

const ORDERS: [Order, string][] = [["color", tk("Couleur")], ["year", tk("Époque")], ["fam", tk("Genre")], ["artist", tk("Artiste")], ["asleep", tk("Oubliés")]];
const SLEEP = [tk("Jamais sortis"), tk("Plus d'un an"), tk("Plus de 3 mois"), tk("Récents")];
const label = (o: Order, k: string) => o === "fam" ? k ? famName(k) : T("Autres") : o === "asleep" ? T(SLEEP[+k]) : k || T("Sans date");
export const MIN = 3;                                                                         // moins de trois disques : ce n'est pas encore une étagère
const ctx = () => ({kind: "shelf", label: T("Mon étagère")});
const months = (m: number) => m >= 12 ? tn(Math.floor(m / 12), "Pas sorti depuis un an", "Pas sorti depuis {n} ans") : tn(m, "Pas sorti depuis un mois", "Pas sorti depuis {n} mois");
const because = (w: Why) => w.id === "never" ? T("Jamais sorti de l'étagère") : w.id === "asleep" ? months(w.months) : w.id === "birthday" ? T("Il a {n} ans cette année", {n: w.years}) : w.id === "vein" ? T("Comme ce que tu écoutes en ce moment") : T("Pour changer");
/** « il y a 8 mois », « hier », dans la langue de l'appli */
function ago(t: number, now = Date.now()) { const f = new Intl.RelativeTimeFormat(locale(), {numeric: "auto"}), d = Math.round((+new Date(new Date(now).toDateString()) - +new Date(new Date(t).toDateString())) / 864e5), m = Math.floor((now - t) / MONTH); return d < 14 ? f.format(-d, "day") : d < 60 ? f.format(-Math.round(d / 7), "week") : m < 12 ? f.format(-m, "month") : f.format(-Math.floor(m / 12), "year"); }
const history = (r: Rec) => r.last ? tn(r.n, "Sorti une fois", "Sorti {n} fois") + " · " + ago(r.last) : T("Jamais sorti");

let open = false;
export function openEtagere() {
  if (open) return; let {own, all} = shelfOf(); if (!all.length) return; open = true; closeSheet();
  let every = !own.length || SET.shelfAll === true, order = (ORDERS.some(o => o[0] === SET.shelfBy) ? SET.shelfBy : "color") as Order, now: Pick<Album> | null = null, held: Rec<Album> | null = null; const seen = new Set<string>(), offs: (() => void)[] = [];
  const layer = openLayer("ra eta", T("Mon étagère"), {back: () => { if (!held) return false; drop(); return true; }, closed: () => { open = false; offs.forEach(f => f()); shelf.end(); }}), w = layer.w, glow = lamp(w, "racines"), list = () => every ? all : own;
  const top = el("header", "ra-top"), body = el("div", "ra-body eg-body"), foot = el("footer", "ra-foot off"); w.append(top, body, foot);
  const live = () => w.classList.toggle("playing", P.state === "playing"); offs.push(on("state", live), on("load", live)); live();
  const owns = (r: Rec) => own.some(x => x.k === r.k);

  top.append(svgBtn("ib", ICON.x, T("Fermer"), () => layer.close()), el("span", "ra-gap"));
  if (own.length && all.length > own.length) { const seg = el("div", "togs eg-seg"), draw = () => seg.replaceChildren(...([[false, T("Vinyles")], [true, T("Tout")]] as [boolean, string][]).map(([v, l]) => { const b = btn("tog" + (every === v ? " on" : ""), l, () => { if (every === v) return; every = v; SET.shelfAll = v; saveSet(); draw(); drop(); count(); shelf.set(list(), order, true); if (!v && now && !owns(now.r)) next(); }); b.setAttribute("aria-pressed", String(every === v)); return b; })); draw(); top.appendChild(seg); }

  /* l'étagère en image, rangée comme à l'écran */
  const share = svgBtn("ib", ICON.share, T("Partager"), async () => {
    if (share.classList.contains("wait")) return; share.classList.add("wait"); const L = list(), n = L.length;
    try { const f = await shelfPNG({title: T("Mon étagère"), kick: [SET.name, tn(n, "{n} disque", "{n} disques")].filter(Boolean).join(" · "), list: L, order, label, star: held || now?.r}); if (f) await shareFile(f, "etagere-tuneaway.png", "image/png", T("Mon étagère")); }
    finally { share.classList.remove("wait"); }
  });
  top.append(share);

  /* ---------- ce soir ---------- */
  const hero = el("section", "eg-top"), h = el("h1", "ra-h"), stage = el("div", "eg-stage"), name = btn("eg-name", null, () => { if (now) albumSheet(now.r.al, {ctx: ctx()}); }), acts = el("div", "eg-acts"); h.tabIndex = -1; hero.append(h, stage, name, acts);
  const poseBtn = (r: Rec<Album>, after: () => void) => { const b = btn("pill cop eg-pose", null, () => { toggleSpin(r.al); after(); }), done = spunToday(r.al); b.classList.toggle("done", done); b.innerHTML = done ? ICON.check : ICON.vinyl; b.appendChild(el("span", "", done ? T("Posé aujourd'hui") : T("Je le pose"))); b.setAttribute("aria-pressed", String(done)); return b; };
  const buttons = () => {
    if (!now) return; const r = now.r, go = owns(r) ? poseBtn(r, buttons) : btn("pill cop", T("Écouter le disque"), () => { layer.close(); NAV.play(r.al, {ctx: ctx()}); });
    acts.replaceChildren(go, ...(list().length > 1 ? [btn("pill ghost", T("Un autre"), next)] : []));
  };
  const show = (p: Pick<Album>, slide: boolean) => {
    now = p; const al = p.r.al, c = btn("eg-cov", null), d = el("i", "ra-d"), im = new Image(), ic = el("i", "hic"), pair = el("div", "eg-pair"); h.textContent = because(p.why); d.style.setProperty("--a", tintOf(p.r)); im.alt = ""; im.referrerPolicy = "no-referrer"; im.onload = () => im.classList.add("ok"); im.onerror = () => im.remove(); if (al.cover) { im.src = al.cover; d.appendChild(im); }
    c.append(cover(al, true), ic); hear(c, "es:" + p.r.k, al.t, () => ({al, ctx: ctx()}), ic); pair.append(d, c);
    const old = stage.firstElementChild as HTMLElement | null; if (old && slide && !calm() && old.animate) { old.style.position = "absolute"; old.inert = true; void old.animate([{transform: "none", opacity: 1}, {transform: "translateX(-42%) rotate(-3deg)", opacity: 0}], {duration: 240, easing: "cubic-bezier(.3,0,.6,1)", fill: "forwards"}).finished.then(() => old.remove(), () => old.remove()); stage.prepend(pair); pair.animate([{transform: "translateX(38%)", opacity: 0}, {transform: "none", opacity: 1}], {duration: 380, easing: "cubic-bezier(.23,1,.32,1)", fill: "backwards", delay: 60}); } else stage.replaceChildren(pair);
    const mark = () => pair.classList.toggle("on", P.al === al && ["playing", "starting", "loading", "flip"].includes(P.state)); mark(); offMark(); const a = on("state", mark), b = on("load", mark); offMark = () => { a(); b(); };
    name.replaceChildren(el("b", "", al.t), el("span", "", [al.a, p.r.year].filter(Boolean).join(" · "))); name.setAttribute("aria-label", T("Fiche du disque") + " : " + al.t); buttons(); if (!held) glow(al.cover || null); void warmDisc(al);
  };
  let offMark = () => {}; offs.push(() => offMark());
  const next = () => { const L = list().map(r => ({...r, year: sureYear(r.al)})), p = tonight(L, {vein: veinOf(log()), seen, lastWhy: now?.why.id}); if (!p) return; if (seen.has(p.r.k)) seen.clear(); seen.add(p.r.k); const r = list().find(x => x.k === p.r.k)!; show({r, why: p.why}, !!now); };

  /* ---------- l'étagère ---------- */
  const title = sec("", T("Mon étagère"), 0), sleep = btn("lnk", null, () => by("asleep")), chips = el("div", "togs eg-by"); title.classList.add("eg-h"); title.appendChild(sleep);
  const count = () => { const L = list(), n = L.filter(r => !r.last).length; title.querySelector("span")!.textContent = String(L.length); sleep.textContent = tn(n, "{n} jamais sorti", "{n} jamais sortis"); sleep.hidden = !n || n === L.length; };
  const shelf = planksOf({label, out: r => owns(r) && spunToday(r.al), pick: r => pull(r)});
  const by = (o: Order) => { if (o === order) return; order = o; SET.shelfBy = o; saveSet(); drawBy(); shelf.set(list(), order, true); };
  const drawBy = () => { chips.replaceChildren(...ORDERS.map(([o, l]) => { const b = btn("tog" + (o === order ? " on" : ""), T(l), () => by(o)); b.setAttribute("aria-pressed", String(o === order)); return b; })); const on = chips.querySelector<HTMLElement>(".on"); if (on && chips.scrollWidth > chips.clientWidth) chips.scrollTo({left: on.offsetLeft - 60, behavior: "auto"}); };
  /* le disque qu'on tire : il passe en bas, sous le pouce */
  const pull = (r: Rec<Album>) => {
    held = r; const al = r.al, pic = btn("ra-cov", null, () => albumSheet(al, {ctx: ctx()})), tx = el("div", "ra-tx"), ic = el("i"), play = btn("ra-play cop", null), line = el("span", "eg-when", history(r)); pic.appendChild(cover(al)); pic.setAttribute("aria-label", T("Fiche du disque") + " : " + al.t); play.appendChild(ic);
    hear(play, "es:" + r.k, al.t, () => ({al, ctx: ctx()}), ic); tx.append(el("b", "", al.t), el("span", "", al.a), P.al === al ? appleLink(al) : line); foot.className = "ra-foot eg-foot"; const kids: Node[] = [pic, tx];
    if (owns(r)) { const done = spunToday(al), b = svgBtn("ib eg-pb" + (done ? " on" : ""), done ? ICON.check : ICON.vinyl, done ? T("Posé aujourd'hui") : T("Je le pose"), () => { toggleSpin(al); }); b.setAttribute("aria-pressed", String(done)); kids.push(b); }
    foot.replaceChildren(...kids, play); glow(al.cover || null); void warmDisc(al);
  };
  const drop = () => { held = null; shelf.hold(null); foot.className = "ra-foot off"; if (now) glow(now.r.al.cover || null); };
  offs.push(on("load", () => { if (held && P.al === held.al) pull(held); }));
  /* un disque posé, ajouté ou retiré ailleurs : tout se remet à jour, sans perdre sa place */
  offs.push(onChange(what => { if (what !== "vinyl" && what !== "side" && what !== "heart") return; ({own, all} = shelfOf()); if (!list().length) { layer.close(); return; } count(); const top0 = body.scrollTop; shelf.set(list(), order); body.scrollTop = top0; if (held) { const r = list().find(x => x.k === held!.k); if (r) { pull(r); shelf.hold(r.k); } else drop(); } if (now) { const r = list().find(x => x.k === now!.r.k); if (r) { now = {...now, r}; buttons(); } else next(); } }));

  body.append(hero, title, chips, shelf.box); drawBy(); count(); next(); shelf.set(list(), order); requestAnimationFrame(() => h.focus({preventScroll: true}));
}
/** dans la Collection : la première planche, telle quelle ; un appui ouvre l'étagère */
export function shelfStrip(): HTMLElement | null {
  const {own, all} = shelfOf(), L = own.length >= MIN ? own : all; if (L.length < MIN) return null;
  const b = btn("eg-strip", null, openEtagere), p = planksOf({label, lines: 1}); b.setAttribute("aria-label", T("Mon étagère")); b.appendChild(p.box); requestAnimationFrame(() => p.set(L, "color")); return b;
}
