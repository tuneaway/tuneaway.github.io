/* =====================================================================
   PAGE D'UN PAYS (30/12). On y arrive par un tampon du passeport, par la recherche ou par le nom du pays posé sur le globe.
   Son tampon (en pointillé d'encre pâle tant qu'on n'y est pas entré), les deux gestes, puis tous ses genres en disques,
   les plus connus d'abord ou dans l'ordre du temps ; ce qu'on en a déjà écouté ; et le chemin vers le globe.
   ===================================================================== */
import "../racines/racines.css";
import "../artist/artist.css";
import "./country.css";
import {btn, closeSheet, el, ICON, openSheet, sec} from "../../core/dom";
import {explore, log} from "../../core/store";
import type {Album} from "../../core/types";
import {NAV} from "../../app/nav";
import {lamp} from "../../app/aura";
import {t as T, tn, locale} from "../../i18n/i18n";
import {popularite} from "../../data/artistes";
import {genresIn, openArtist, showCountry} from "../atlas/ui-atlas";
import {bacOwn} from "../bac/ui-bac";
import {cname} from "../collection/ui-coll";
import {logRow} from "../collection/history";
import {makeStream, sceneArtists, sceneById} from "../discovery/discover";
import {doorOf, myVisits, words} from "../passport/mine";
import {drawPaper, drawStamp, lookOf} from "../passport/stamp";
import {P, warmDisc} from "../platine/player";
import {genreDisc} from "../racines/disc";
import {coverAt, faceOf} from "../racines/faces";
import {info} from "../racines/graph";
import {mixStream, type Part} from "../racines/crate";
import {discCard, shelf} from "../../shared/shelf";

/** disques dans le bac d'un pays, et genres montrés d'entrée sur l'étagère */
const CRATE = 18, FIRST = 14;
let byTime = false;
const begin = (years: string) => Number(/\d{4}/.exec(years)?.[0]) || 9999;
/** les artistes vérifiés d'une suite de genres, un par genre à chaque tour ; jamais deux fois le même */
export function singers(ids: string[], max = 18) {
  const G = ids.slice(0, 12).map(id => { const sc = sceneById(id); return sc ? sceneArtists(sc) : []; }), out: {n: string; am?: number | null}[] = [], had = new Set<string>();
  for (let r = 0; r < 6 && out.length < max; r++) for (const A of G) { const a = A[r]; if (a && !had.has(a.n) && out.length < max) { had.add(a.n); out.push(a); } }
  return out;
}
export function openCountry(code: string) {
  const name = cname(code), root = el("div", "cy scene"), glow = lamp(root, "alb"), ex = explore(), mine = log().filter(e => e.c === code), heard = new Set(mine.map(e => e.sc || e.g)), v = myVisits().find(x => x.code === code);
  const L = genresIn(code).map(g => ({id: g.id, nom: g.nom, years: (info(g.id)?.annees || "").replace(/\s/g, ""), pop: popularite(g.id), got: !!(ex.g[g.id] || ex.sc[g.id] || heard.has(g.id))})).sort((a, b) => b.pop - a.pop || a.nom.localeCompare(b.nom)), play = L.filter(g => faceOf(g.id));
  const ctx = {kind: "country", label: name};
  glow(play[0] ? coverAt(faceOf(play[0].id), 200) : null);

  /* le tampon, sur son morceau de page ; pas encore visité : la même empreinte, sans date et presque sans encre */
  const h = el("header", "cy-h"), tile = el("span", "cy-p" + (v ? "" : " not")), t = el("div", "cy-t"), n = L.filter(g => g.got).length, look = lookOf(code);
  const kick = el("div", "kick"); kick.append(el("span", "", tn(L.length, "{n} genre", "{n} genres"))); if (n) kick.append(" · ", el("span", "", tn(n, "{n} découvert", "{n} découverts")));
  const pg = document.createElement("canvas"), ink = document.createElement("canvas"), dpr = Math.min(3, devicePixelRatio || 1), c = pg.getContext("2d"); pg.width = 148 * dpr; pg.height = 116 * dpr; if (c) drawPaper(c, pg.width, pg.height, dpr * .8);
  if (drawStamp(ink, v ? words(v) : {code, name: name.toLocaleUpperCase(locale()), date: "", by: ""}, look, 134, dpr, v ? look.ink : "#5d5a68")) { ink.style.rotate = look.turn * .7 + "deg"; tile.append(pg, ink); }
  tile.setAttribute("aria-hidden", "true"); t.append(el("h2", name.length > 13 ? "long" : "", name), kick); h.append(tile, t); root.appendChild(h);

  /* un disque au hasard (les genres connus plus souvent), déjà prêt ; ou un bac qui fait le tour du pays */
  let pick: Album | null = null; const g0 = play[Math.floor(Math.random() ** 1.7 * play.length)];
  if (g0) { pick = {...faceOf(g0.id)!, why: g0.nom}; void warmDisc(pick); void makeStream({sc: g0.id, strict: true}).next(1).then(([al]) => { if (al && al.id !== P.al?.id && root.isConnected) { pick = {...al, why: g0.nom}; void warmDisc(pick); } }).catch(() => { /* le disque du genre suffit */ }); }
  const acts = el("div", "sc-acts"), out = btn("big cop", null, () => { if (!pick) return; const al = pick; closeSheet(); NAV.play({...al}, {ctx}); }); out.innerHTML = ICON.vinyl + "<span>" + T("Sortir un disque") + "</span>";
  acts.append(out, btn("big ghost", T("Remplir le bac"), () => {
    const top = play.slice(0, 12), each = Math.max(1, Math.min(6, Math.ceil(CRATE / top.length))), parts: Part[] = []; for (let r = 0; r < each; r++) for (const g of top) parts.push({id: g.id, n: 1, why: g.nom, face: !r});
    closeSheet(); bacOwn({label: () => cname(code), kick: () => tn(top.length, "{n} genre", "{n} genres"), stream: given => mixStream(parts, given)}); NAV.go("bac");
  })); if (play.length) root.appendChild(acts);

  /* tous ses genres : le reste de l'étagère se remplit quand on s'en approche */
  const sh = shelf(root, "cy-g", glow), row = el("div", "art-row"), order = btn("art-years", null, () => { byTime = !byTime; fill(); sh.box.scrollLeft = 0; }), every = root.querySelector<HTMLElement>(".shelf-all"); let left: typeof L = [];
  const card = (g: typeof L[number]) => {
    const k = discCard(genreDisc(g.id, 284, "", true), g.nom, g.years, "pays:" + g.id, () => { closeSheet(); setTimeout(() => NAV.scene(g.id), 280); }, async () => { const al = faceOf(g.id); return al && {...al, why: g.nom}; }, ctx);
    if (!faceOf(g.id)) k.querySelector(".ac-hear")?.remove(); if (g.got) { const i = el("i", "cy-ok"); i.innerHTML = ICON.check; k.appendChild(i); k.querySelector(".ac-open")?.setAttribute("aria-label", g.nom + ", " + T("découvert")); } return k;
  };
  const rest = () => { left.splice(0).forEach(g => sh.add(card(g))); sh.count(L.length); };
  const fill = () => { const A = byTime ? [...L].sort((a, b) => begin(a.years) - begin(b.years)) : L; sh.clear(); left = A.slice(FIRST); A.slice(0, FIRST).forEach(g => sh.add(card(g))); sh.count(L.length); if (sh.box.classList.contains("open")) rest(); order.innerHTML = ICON.sort; order.prepend(el("span", "", byTime ? T("Par époque") : T("Les plus connus"))); };
  if (every) { every.addEventListener("click", rest); row.append(every, order); } order.hidden = L.length < 3; root.appendChild(row); fill();
  sh.box.addEventListener("scroll", () => { if (left.length && sh.box.scrollLeft + sh.box.clientWidth > sh.box.scrollWidth - 500) rest(); }, {passive: true});

  /* qui écouter : un artiste de chaque grand genre, puis un deuxième… */
  const names = singers(play.map(g => g.id)); if (names.length > 2) { const w = el("div", "wg-arts"); names.forEach(a => w.appendChild(btn("wg-art", a.n, () => openArtist(a.n, {am: a.am || undefined})))); root.append(sec("", T("Artistes")), w); }
  const seen = new Set<string>(), mineL = mine.filter(e => !seen.has(e.k) && !!seen.add(e.k)); if (mineL.length) { root.appendChild(sec("", T("Tes écoutes"), mineL.length)); mineL.slice(0, 6).forEach(e => root.appendChild(logRow(e))); }
  const see = btn("big ghost cy-see", null, () => showCountry(code)); see.innerHTML = ICON.globe + "<span>" + T("Voir sur le globe") + "</span>"; root.appendChild(see);
  openSheet(root, {tall: true, closeButton: true}); requestAnimationFrame(sh.look); if (v && doorOf(v)) tile.title = doorOf(v);
}
