/* =====================================================================
   SORTIES : l'agenda des nouveaux disques, ceux de ses artistes ou ceux d'un genre.
   Le jour en grand à gauche, le disque à droite, le plus récent en très grand. « Tout écouter » les fait entendre l'un après l'autre, un extrait chacun.
   Calcul : agenda.ts ; à qui on demande : who.ts et news.ts ; la rangée de la Collection : strip.ts.
   ===================================================================== */
import "../racines/racines.css";
import "../hearts/hearts.css";
import "../etagere/etagere.css";
import "./sorties.css";
import {btn, closeSheet, cover, el, emptyState, ICON, svgBtn} from "../../core/dom";
import {log, onChange, SET, saveSet} from "../../core/store";
import type {Album} from "../../core/types";
import {NAV} from "../../app/nav";
import {lamp} from "../../app/aura";
import {hear} from "../../shared/hear";
import {openLayer} from "../../shared/layer";
import {albumSheet} from "../../shared/ui-common";
import {P, on, tapPlay, warmDisc} from "../platine/player";
import {FAMILIES, familyOf, worldById} from "../../data/mondial";
import {sceneById} from "../discovery/discover";
import {bacOwn} from "../bac/ui-bac";
import {listStream} from "../racines/crate";
import {appleLink} from "../racines/disc";
import {veinOf} from "../etagere/mine";
import {dayOf, idOf, leaves, plain, short, since, when, type Kind, type Out} from "./agenda";
import {kept, markSeen, news, rush, unseen, type News, type Scope} from "./news";
import {loves} from "./who";
import {locale, t as T, tk, tn} from "../../i18n/i18n";

const KIND: Record<Kind, string> = {album: "", ep: tk("EP"), live: tk("Live"), again: tk("Réédition"), single: tk("Single")};
const LIVE = ["loading", "starting", "playing", "flip"];
let open = false;
export function openSorties(o: {genre?: string} = {}) {
  if (open) return; open = true; closeSheet();
  const own = o.genre ? worldById.get(o.genre) || sceneById(o.genre) : null, pickFam = () => FAMILIES.some(f => f[0] === SET.newsFam) ? SET.newsFam as string : [...veinOf(log())][0] || "pop";
  let mine = !own && loves().length > 0, scope: Scope = own ? "g:" + own.id : mine ? "mine" : "f:" + pickFam(), N: News | null = null, L: Out[] = [], fresh = new Set<string>(), turn = 0, known = new Map<string, Out>(), ahead = false; const offs: (() => void)[] = [];
  const layer = openLayer("ra sor", T("Sorties"), {closed: () => { open = false; turn = -1; offs.forEach(f => f()); }}), w = layer.w, glow = lamp(w, "racines"), top = el("header", "ra-top"), body = el("div", "ra-body so-body"), foot = el("footer", "ra-foot off");
  const seg = el("div", "togs eg-seg"), chips = el("div", "togs eg-by so-by"), page = el("div", "so-page"); w.append(top, body, foot); body.append(chips, page);
  const label = () => mine ? T("Sorties") : T("Sorties") + " · " + (scope.startsWith("g:") ? own?.nom : familyOf(scope.slice(2))?.[1]), ctx = () => ({kind: "news", label: label()}), out = () => L.filter(x => since(x.d) >= 0);

  /* ---------- en haut : ses artistes, ou un genre ---------- */
  top.append(svgBtn("ib", ICON.x, T("Fermer"), () => layer.close()), el("span", "ra-gap"), seg);
  const drawTop = () => {
    seg.replaceChildren(...([[true, T("Artistes")], [false, T("Genres")]] as [boolean, string][]).map(([v, l]) => { const b = btn("tog" + (mine === v ? " on" : ""), l, () => { if (mine === v) return; mine = v; go(v ? "mine" : own ? "g:" + own.id : "f:" + pickFam()); }); b.setAttribute("aria-pressed", String(mine === v)); return b; }));
    chips.hidden = mine; if (mine) return;
    const chip = (s: Scope, name: string) => { const b = btn("tog" + (scope === s ? " on" : ""), name, () => { if (scope === s) return; if (s.startsWith("f:")) { SET.newsFam = s.slice(2); saveSet(); } go(s); }); b.setAttribute("aria-pressed", String(scope === s)); return b; };
    chips.replaceChildren(...(own ? [chip("g:" + own.id, own.nom)] : []), ...FAMILIES.map(f => chip("f:" + f[0], familyOf(f[0])![1])));
    const cur = chips.querySelector<HTMLElement>(".on"); if (cur) chips.scrollTo({left: cur.offsetLeft - 60, behavior: "auto"});
  };

  /* ---------- un disque de l'agenda ---------- */
  const sheet = (x: Out) => albumSheet({...x.al, why: when(x.d)}, {ctx: ctx()});
  const sub = (x: Out) => [x.al.a, KIND[x.kind] && T(KIND[x.kind])].filter(Boolean).join(" · ");
  const name = (x: Out) => x.kind === "album" ? x.al.t : plain(x.al.t);
  const named = (x: Out, box: HTMLElement) => { const b = el("b"), t = el("i", "so-tt", name(x)); b.appendChild(t); if (fresh.has(idOf(x))) { const i = el("i", "so-new"); i.setAttribute("role", "img"); i.setAttribute("aria-label", T("Nouveau")); t.prepend(i); } box.append(b, el("span", "", sub(x))); return box; };
  const row = (x: Out) => {
    const r = el("div", "hrow"), soon = since(x.d) < 0, m = btn("hmain", null, soon ? () => sheet(x) : undefined), side = el("div", "hacts"); r.dataset.k = idOf(x); m.append(cover(x.al), named(x, el("div")));
    if (!soon) hear(m, "so:" + idOf(x), x.al.t, () => ({al: x.al, ctx: ctx()}), el("i")); side.appendChild(svgBtn("hb", ICON.vinyl, T("Fiche du disque") + " : " + x.al.t, () => sheet(x))); r.append(m, side); return r;
  };
  /** le dernier sorti, en très grand, avec les deux gestes */
  const hero = (x: Out) => {
    const r = el("div", "so-hero"), c = btn("eg-cov", null), ic = el("i", "hic"), who = btn("eg-name", null, () => sheet(x)), acts = el("div", "eg-acts"), all = btn("pill cop", null), pic = el("i", "so-ic"); r.dataset.k = idOf(x);
    c.append(cover(x.al, true), ic); hear(c, "so:" + idOf(x), x.al.t, () => ({al: x.al, ctx: ctx()}), ic); named(x, who); who.setAttribute("aria-label", T("Fiche du disque") + " : " + x.al.t);
    all.append(pic, el("span", "", T("Tout écouter"))); hear(all, "so:all:" + scope, T("Tout écouter"), () => { const Q = out().slice(0, 40).map(y => y.al); return {al: Q[0], ctx: {kind: "trail", key: "so:" + scope, label: label()}, queue: Q.slice(1)}; }, pic);
    acts.append(all, btn("pill ghost", T("Remplir le bac"), () => { const Q = out().map(y => ({...y.al, why: when(y.d)})); layer.close(); bacOwn({label: () => T("Sorties"), kick: () => tn(Q.length, "{n} disque", "{n} disques"), stream: given => listStream(Q as Album[], given)}); NAV.go("bac"); }));
    r.append(c, who, acts); void warmDisc(x.al); return r;
  };
  const day = (d: string, inMonth: boolean, kids: HTMLElement[]) => {
    const s = el("div", "so-day"), n = el("div", "so-n"), a = dayOf(d), col = el("div", "so-col"); n.append(el("b", "", String(a.getDate())), el("span", "", a.toLocaleDateString(locale(), inMonth ? {weekday: "short"} : {month: "short"}))); col.append(...kids); s.append(n, col); if (kids.some(k => k.classList.contains("so-hero"))) s.classList.add("so-top"); return s;
  };
  const days = (X: Out[], inMonth: boolean, big?: Out) => { const G: Out[][] = []; X.forEach(x => { const g = G[G.length - 1]; if (g && g[0].d === x.d) g.push(x); else G.push([x]); }); return G.map(g => day(g[0].d, inMonth, g.map(x => x === big ? hero(x) : row(x)))); };

  /* ---------- la page ---------- */
  /** le disque qu'on a sous les yeux reste à sa place quand une réponse de plus arrive */
  const steady = (paint: () => void) => {
    const y = body.getBoundingClientRect().top, a = body.scrollTop > 30 ? [...page.querySelectorAll<HTMLElement>("[data-k]")].find(n => n.getBoundingClientRect().bottom > y + 8) : null, k = a?.dataset.k, t0 = a?.getBoundingClientRect().top || 0; paint();
    const b = k ? [...page.querySelectorAll<HTMLElement>("[data-k]")].find(n => n.dataset.k === k) : null; if (b) body.scrollTop += b.getBoundingClientRect().top - t0;
  };
  const draw = () => {
    const singles = SET.newsSingles === true; N?.L.forEach(x => known.set(idOf(x), x)); L = (N?.L || []).filter(x => singles || x.kind !== "single"); const kids: HTMLElement[] = [], M = leaves(L), big = out()[0], some = (N?.L || []).some(x => x.kind === "single");
    M.forEach(m => {
      if (m.soon) { kids.push(soonRow(m.L)); return; }
      const s = el("section", "so-month"), head = el("div", "so-head"), h = el("h2", "ra-h", m.name); h.tabIndex = -1; head.appendChild(h);
      if (some && m.L.includes(big)) { const t = btn("tog" + (singles ? " on" : ""), T("Singles"), () => { SET.newsSingles = !singles; saveSet(); steady(draw); }); t.setAttribute("aria-pressed", String(singles)); head.appendChild(t); }
      s.append(head, ...days(m.L, m.key.length > 4, big)); kids.push(s);
    });
    if (!L.length) kids.push(some ? el("div", "so-head so-only") : el("div"), nothing()); if (!L.length && some) { const t = btn("tog", T("Singles"), () => { SET.newsSingles = true; saveSet(); draw(); }); kids[0].appendChild(t); }
    if (mine && loves().length) kids.push(people()); page.replaceChildren(...kids); page.removeAttribute("aria-busy"); if (big) glow(big.al.cover || null); live();
  };
  /** ce qui arrive : une ligne, qui se déplie */
  const soonRow = (S: Out[]) => {
    const s = el("section", "so-soon"), b = btn("so-sb", null, () => { ahead = !ahead; set(); }), pile = el("span", "so-pile"), tx = el("span", "so-st"), list = el("div", "so-sl"), arrow = el("i", "so-ch"); arrow.innerHTML = ICON.down;
    S.slice(0, 3).forEach(x => pile.appendChild(cover(x.al))); tx.append(el("b", "", T("Bientôt")), el("span", "", short(S[0].d) + " · " + S[0].al.a)); b.append(pile, tx, el("em", "", String(S.length)), arrow); list.append(...days(S, false)); s.append(b, list);
    const set = () => { s.classList.toggle("open", ahead); list.hidden = !ahead; b.setAttribute("aria-expanded", String(ahead)); }; set(); return s;
  };
  const people = () => { const s = el("section", "so-who"), box = el("div", "so-names"), A = loves(); s.appendChild(el("h3", "", T("Tes artistes"))); A.slice(0, 24).forEach(x => box.appendChild(btn("dchip", x.n, () => NAV.artist(x.n, x.am ? {am: x.am} : {})))); s.appendChild(box); return s; };
  const nothing = () => mine && !loves().length
    ? emptyState({icon: ICON.heart, title: T("Suis tes artistes"), text: T("Un cœur, un vinyle, ou « Suivre » sur la page d'un artiste : ses nouveaux disques arrivent ici."), action: btn("big cop", T("Ouvrir l'Atlas"), () => { layer.close(); NAV.go("atlas"); })})
    : emptyState({icon: ICON.vinyl, title: T("Rien de neuf pour l'instant"), text: ""});
  /** la première fois, le temps d'une réponse : la forme de la page, sans rien inventer */
  const waiting = () => { const s = el("section", "so-month so-wait"), big = el("div", "so-day"), col = el("div", "so-col"), list = [0, 1, 2].map(() => { const d = el("div", "so-day"), c = el("div", "so-col"), r = el("div", "so-gr"); r.append(el("i"), el("u")); c.appendChild(r); d.append(el("div", "so-n"), c); return d; }); col.appendChild(el("div", "so-gc")); big.append(el("div", "so-n"), col); s.append(el("div", "so-gh"), big, ...list); page.replaceChildren(s); page.setAttribute("aria-busy", "true"); };

  /* ---------- aller chercher ---------- */
  const see = (n: News, me: number) => { if (me !== turn) return; const same = !!N && N.L.length === n.L.length && N.L.every((x, i) => idOf(x) === idOf(n.L[i]) && x.d === n.L[i].d); N = n; if (same) return; if (mine) unseen(n.L).forEach(x => fresh.add(idOf(x))); steady(draw); };
  const load = (force = false) => {
    const me = ++turn; N = kept(scope); if (N) { fresh = new Set(mine ? unseen(N.L).map(idOf) : []); draw(); } else if (mine && !loves().length) { draw(); return; } else waiting();
    rush(scope); news(scope, n => { if (!kept(scope)) see(n, me); }, force).then(n => { see(n, me); if (me !== turn) return; if (page.hasAttribute("aria-busy")) draw(); if (mine) markSeen(n.L); }, () => {
      if (me !== turn || N) return; page.removeAttribute("aria-busy"); page.replaceChildren(emptyState({icon: ICON.notes, title: T("Apple Music ne répond pas"), text: "", action: btn("big cop", T("Réessayer"), () => load(true))}));
    });
  };
  const go = (s: Scope) => { scope = s; mine = s === "mine"; fresh = new Set(); ahead = false; drawTop(); body.scrollTop = 0; load(); };

  /* ---------- ce qu'on entend : la ligne s'allume, et le disque passe en bas ---------- */
  const live = () => {
    const al = P.al, x = al ? known.get(String(al.id)) : null, playing = LIVE.includes(P.state), here = !!x && (playing || P.state === "paused"); page.querySelectorAll<HTMLElement>("[data-k]").forEach(n => n.classList.toggle("now", here && n.dataset.k === idOf(x!)));
    if (!here) { foot.className = "ra-foot off"; foot.dataset.k = ""; return; }
    if (foot.dataset.k !== idOf(x!)) {
      foot.dataset.k = idOf(x!); foot.className = "ra-foot eg-foot"; const pic = btn("ra-cov", null, () => sheet(x!)), tx = el("div", "ra-tx"); pic.appendChild(cover(x!.al)); pic.setAttribute("aria-label", T("Fiche du disque") + " : " + x!.al.t); tx.append(el("b", "", name(x!)), el("span", "", x!.al.a), appleLink(x!.al));
      foot.replaceChildren(pic, tx, svgBtn("ib", ICON.deck, T("Platine"), () => { layer.close(); NAV.go("deck"); }), btn("ra-play cop", null, () => tapPlay())); glow(x!.al.cover || null);
    }
    const pb = foot.lastElementChild as HTMLElement; pb.innerHTML = playing ? ICON.pause : ICON.play; pb.setAttribute("aria-label", playing ? T("Mettre en pause") : T("Écouter"));
  };
  offs.push(on("state", live), on("load", live), on("advance", live));
  /* un artiste suivi ou non depuis sa page : l'agenda suit, une fois qu'on a fini de choisir */
  let wait = 0; offs.push(() => clearTimeout(wait), onChange(what => { if (mine && what === "follow") { clearTimeout(wait); wait = window.setTimeout(() => load(), 900); } }));
  drawTop(); load(); requestAnimationFrame(() => w.querySelector<HTMLElement>(".ra-h, .ib")?.focus({preventScroll: true}));
}
