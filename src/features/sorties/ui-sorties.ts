/* =====================================================================
   SORTIES : les nouveaux disques, les rééditions, les remasters et ce qui arrive, pour ses artistes ou pour un genre.
   En haut, « À la une » : les plus grosses sorties du moment, en très grand, qu'on fait glisser. Puis ce qui arrive, avec le nombre de jours. Puis tout l'agenda, d'aujourd'hui vers le passé, le jour dans la marge.
   Sa place : un onglet du Shop (drawSorties), et un grand bloc sur son accueil (strip.ts). Depuis la fiche d'un genre, le même écran s'ouvre par-dessus (openSorties).
   Calcul : agenda.ts ; à qui on demande : who.ts et news.ts.
   ===================================================================== */
import "../genres/genres.css";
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
import {retryNow} from "../../services/net";
import {P, on, warmDisc} from "../platine/player";
import {FAMILIES, familyOf, worldById} from "../../data/mondial";
import {sceneById} from "../discovery/discover";
import {bacOwn} from "../bac/ui-bac";
import {listStream} from "../genres/crate";
import {nowFoot} from "../../shared/now-foot";
import {veinOf} from "../etagere/mine";
import {bigCard} from "./card";
import {dayOf, headline, idOf, leaves, plain, since, tagOf, when, type Kind, type Out, type Tag} from "./agenda";
import {kept, markSeen, news, rush, unseen, type News, type Scope} from "./news";
import {loves} from "./who";
import {locale, t as T, tk, tn} from "../../i18n/i18n";

const KIND: Record<Kind, string> = {album: "", ep: tk("EP"), live: tk("Live"), again: "", single: tk("Single")};
type Show = "all" | Exclude<Tag, "live"> | "soon";
const SHOWS: [Show, string][] = [["all", tk("Tout")], ["new", tk("Nouveautés")], ["again", tk("Rééditions")], ["remaster", tk("Remasters")], ["soon", tk("À venir")]];
const LIVE = ["loading", "starting", "playing", "flip"], TOP = 6;
/** où l'agenda s'installe : un onglet du Shop, ou un plein écran */
interface Host { page: HTMLElement; /** les choix Artistes / Genres */ bar: HTMLElement; /** ce qui défile */ scroller: HTMLElement; foot?: HTMLElement; glow(c: string | null): void; close(): void; name: string }

/** la famille qu'on écoute le plus, tant qu'on n'a pas choisi */
export const pickFam = () => FAMILIES.some(f => f[0] === SET.newsFam) ? SET.newsFam as string : [...veinOf(log())][0] || "pop";

function agenda(h: Host, o: {genre?: string} = {}): () => void {
  const own = o.genre ? worldById.get(o.genre) || sceneById(o.genre) : null;
  let mine = !own && loves().length > 0 && SET.newsMine !== false, scope: Scope = own ? "g:" + own.id : mine ? "mine" : "f:" + pickFam(), N: News | null = null, L: Out[] = [], fresh = new Set<string>(), turn = 0, known = new Map<string, Out>(), show: Show = "all"; const offs: (() => void)[] = [];
  const {page, bar, foot} = h, chips = el("div", "togs eg-by so-by"), kinds = el("div", "togs eg-by so-by so-kinds"), box = el("div", "so-page"); page.append(chips, kinds, box);
  const label = () => mine ? T("Sorties") : T("Sorties") + " · " + (scope.startsWith("g:") ? own?.nom : familyOf(scope.slice(2))?.[1]), ctx = () => ({kind: "news", label: label()});
  const fits = (x: Out, s = show) => s === "all" || (s === "soon" ? since(x.d) < 0 : tagOf(x) === s);

  /* ---------- les choix : ses artistes ou un genre, puis la sorte de sortie ---------- */
  const tog = (name: string, on: boolean, act: () => void, n?: number) => { const b = btn("tog" + (on ? " on" : ""), null, act); b.append(name); if (n) b.appendChild(el("i", "", String(n))); b.setAttribute("aria-pressed", String(on)); return b; }, slideTo = (r: HTMLElement) => { const c = r.querySelector<HTMLElement>(".on"); if (c) r.scrollTo({left: c.offsetLeft - 60, behavior: "auto"}); };
  const drawBar = () => {
    bar.replaceChildren(...([[true, T("Mes artistes")], [false, T("Genres")]] as [boolean, string][]).map(([v, l]) => tog(l, mine === v, () => { if (mine === v) return; if (!own) { SET.newsMine = v; saveSet(); } go(v ? "mine" : own ? "g:" + own.id : "f:" + pickFam()); })));
    chips.hidden = mine; if (mine) return;
    const chip = (s: Scope, name: string) => tog(name, scope === s, () => { if (scope === s) return; if (s.startsWith("f:")) { SET.newsFam = s.slice(2); saveSet(); } go(s); });
    chips.replaceChildren(...(own ? [chip("g:" + own.id, own.nom)] : []), ...FAMILIES.map(f => chip("f:" + f[0], familyOf(f[0])![1]))); slideTo(chips);
  };
  const drawKinds = () => { const live = SHOWS.filter(([s]) => s === "all" || L.some(x => fits(x, s))); if (!live.some(([s]) => s === show)) show = "all"; kinds.hidden = live.length < 3; kinds.replaceChildren(...live.map(([s, l]) => tog(T(l), s === show, () => { if (show === s) return; show = s; draw(); }, s === "all" ? 0 : L.filter(x => fits(x, s)).length))); slideTo(kinds); };

  /* ---------- un disque de l'agenda ---------- */
  const name = (x: Out) => x.kind === "album" ? x.al.t : plain(x.al.t), sheet = (x: Out) => albumSheet({...x.al, why: when(x.d)}, {ctx: ctx()});
  const sub = (x: Out) => { const t = tagOf(x), k = t === "remaster" ? T("Remaster") : t === "again" ? T("Réédition") : KIND[x.kind] && T(KIND[x.kind]); return [x.al.a, k].filter(Boolean).join(" · "); };
  const row = (x: Out) => {
    const r = el("div", "hrow"), soon = since(x.d) < 0, m = btn("hmain", null, soon ? () => sheet(x) : undefined), side = el("div", "hacts"), tx = el("div"), b = el("b"); r.dataset.k = idOf(x);
    b.appendChild(el("i", "so-tt", name(x))); if (fresh.has(idOf(x))) { const i = el("i", "so-new"); i.setAttribute("role", "img"); i.setAttribute("aria-label", T("Nouveau")); b.firstChild!.before(i); } tx.append(b, el("span", "", sub(x))); m.append(cover(x.al), tx);
    if (!soon) hear(m, "so:" + idOf(x), x.al.t, () => ({al: x.al, ctx: ctx()}), el("i")); side.append(svgBtn("hb", ICON.shop, T("Vinyle : éditions et prix") + " : " + x.al.t, () => NAV.shop(x.al))); r.append(m, side); return r;
  };
  const day = (d: string, inMonth: boolean, kids: HTMLElement[]) => { const s = el("div", "so-day"), n = el("div", "so-n"), a = dayOf(d), col = el("div", "so-col"); n.append(el("b", "", String(a.getDate())), el("span", "", a.toLocaleDateString(locale(), inMonth ? {weekday: "short"} : {month: "short"}))); col.append(...kids); s.append(n, col); return s; };
  const days = (X: Out[], inMonth: boolean) => { const G: Out[][] = []; X.forEach(x => { const g = G[G.length - 1]; if (g && g[0].d === x.d) g.push(x); else G.push([x]); }); return G.map(g => day(g[0].d, inMonth, g.map(row))); };
  const cards = (X: Out[], small = false) => { const r = el("div", "so-cards" + (small ? " small" : "")); r.append(...X.map(x => bigCard(x, {ctx: ctx(), isNew: fresh.has(idOf(x)), small}))); return r; };
  const head = (title: string, extra?: HTMLElement | null) => { const d = el("div", "so-head"), t = el("h2", "ra-h", title); t.tabIndex = -1; d.appendChild(t); if (extra) d.appendChild(extra); return d; };

  /* ---------- la page ---------- */
  const draw = () => {
    const singles = SET.newsSingles !== false; N?.L.forEach(x => known.set(idOf(x), x)); L = (N?.L || []).filter(x => singles || x.kind !== "single"); drawKinds(); const V = L.filter(x => fits(x)), past = V.filter(x => since(x.d) >= 0), soon = V.filter(x => since(x.d) < 0).sort((a, b) => a.d < b.d ? -1 : 1), top = headline(past, TOP), kids: HTMLElement[] = [], some = (N?.L || []).some(x => x.kind === "single");
    const solo = some ? tog(T("Singles"), singles, () => { SET.newsSingles = !singles; saveSet(); draw(); }) : null;
    if (top.length) {
      const s = el("section", "so-une"), acts = el("div", "eg-acts"), all = btn("pill cop", null), pic = el("i", "so-ic"); all.append(pic, el("span", "", T("Tout écouter")));
      hear(all, "so:all:" + scope + show, T("Tout écouter"), () => { const Q = [...top, ...past.filter(y => !top.includes(y))].slice(0, 40).map(y => y.al); return {al: Q[0], ctx: {kind: "trail", key: "so:" + scope, label: label()}, queue: Q.slice(1)}; }, pic);
      acts.append(all, btn("pill ghost", T("Remplir le bac"), () => { const Q = past.map(y => ({...y.al, why: when(y.d)})); h.close(); bacOwn({label: () => T("Sorties"), kick: () => tn(Q.length, "{n} disque", "{n} disques"), stream: given => listStream(Q as Album[], given)}); NAV.go("bac"); }));
      s.append(head(T("À la une"), solo), cards(top), acts); kids.push(s); void warmDisc(top[0].al);
    }
    if (soon.length) { const s = el("section", "so-soon"); s.append(head(T("Bientôt"), top.length ? null : solo), cards(soon, true)); kids.push(s); }
    leaves(past).forEach(m => { const s = el("section", "so-month"); s.append(head(m.name), ...days(m.L, m.key.length > 4)); kids.push(s); });
    if (!V.length) kids.push(...(solo ? [head("", solo)] : []), nothing());
    if (mine && loves().length) kids.push(people()); box.replaceChildren(...kids); box.removeAttribute("aria-busy"); h.glow(top[0]?.al.cover || soon[0]?.al.cover || null); live();
  };
  const people = () => { const s = el("section", "so-who"), names = el("div", "so-names"), A = loves(); s.appendChild(el("h3", "", T("Tes artistes"))); A.slice(0, 24).forEach(x => { const b = btn("dchip who", null, () => NAV.artist(x.n, x.am ? {am: x.am} : {})); b.appendChild(el("span", "", x.n)); names.appendChild(b); }); s.appendChild(names); return s; };
  const nothing = () => mine && !loves().length
    ? emptyState({icon: ICON.heart, title: T("Suis tes artistes"), text: T("Un cœur, un vinyle, ou « Suivre » sur la page d'un artiste : ses nouveaux disques arrivent ici."), action: btn("big cop", T("Voir par genre"), () => { SET.newsMine = false; saveSet(); go("f:" + pickFam()); })})
    : emptyState({icon: ICON.vinyl, title: T("Rien de neuf pour l'instant"), text: ""});
  /** la première fois, le temps d'une réponse : la forme de la page, sans rien inventer */
  const waiting = () => { const s = el("section", "so-une so-wait"), r = el("div", "so-cards"); r.append(el("i", "so-gc"), el("i", "so-gc")); s.append(el("div", "so-gh"), r); kinds.hidden = true; box.replaceChildren(s); box.setAttribute("aria-busy", "true"); };

  /* ---------- aller chercher ---------- */
  const see = (n: News, me: number) => { if (me !== turn) return; const same = !!N && N.L.length === n.L.length && N.L.every((x, i) => idOf(x) === idOf(n.L[i]) && x.d === n.L[i].d); N = n; if (same) return; if (mine) unseen(n.L).forEach(x => fresh.add(idOf(x))); const y = h.scroller.scrollTop; draw(); h.scroller.scrollTop = y; };
  const load = (force = false) => {
    const me = ++turn; N = kept(scope); if (N) { fresh = new Set(mine ? unseen(N.L).map(idOf) : []); draw(); } else if (mine && !loves().length) { L = []; draw(); return; } else waiting();
    rush(scope); news(scope, n => { if (!kept(scope)) see(n, me); }, force).then(n => { see(n, me); if (me !== turn) return; if (box.hasAttribute("aria-busy")) draw(); if (mine) markSeen(n.L); }, () => {
      if (me !== turn || N) return; box.removeAttribute("aria-busy"); box.replaceChildren(emptyState({icon: ICON.notes, title: T("Apple Music ne répond pas"), text: "", action: btn("big cop", T("Réessayer"), () => { retryNow(); load(true); })}));
    });
  };
  const go = (s: Scope) => { scope = s; mine = s === "mine"; fresh = new Set(); show = "all"; drawBar(); if (!foot) { /* dans le Shop, la page garde sa hauteur */ } else h.scroller.scrollTop = 0; load(); };

  /* ---------- ce qu'on entend : la ligne s'allume ; en plein écran, le disque passe en bas (now-foot.ts) ---------- */
  const heard = (al: Album) => known.get(String(al.id)) || null;
  const live = () => { const x = P.al ? heard(P.al) : null, here = !!x && (LIVE.includes(P.state) || P.state === "paused"); box.querySelectorAll<HTMLElement>("[data-k]").forEach(n => n.classList.toggle("now", here && n.dataset.k === idOf(x!))); };
  if (foot) offs.push(nowFoot(foot, {name: al => { const x = heard(al); return x && name(x); }, sheet: al => sheet(heard(al)!), close: h.close, shown: al => h.glow(al.cover || null)}));
  offs.push(on("state", live), on("load", live), on("advance", live));
  /* un artiste suivi ou non depuis sa page : l'agenda suit, une fois qu'on a fini de choisir */
  let wait = 0; offs.push(() => clearTimeout(wait), onChange(what => { if (mine && what === "follow") { clearTimeout(wait); wait = window.setTimeout(() => load(), 900); } }));
  drawBar(); load(); return () => { turn = -1; offs.forEach(f => f()); };
}

/** l'onglet « Sorties » du Shop ; rend de quoi l'arrêter quand on change d'onglet */
export function drawSorties(body: HTMLElement, scroller: HTMLElement): () => void {
  const root = el("div", "sor in-shop"), bar = el("div", "togs eg-seg"); root.appendChild(bar); body.appendChild(root); return agenda({page: root, bar, scroller, glow: () => { /* le Shop garde sa lumière */ }, close: () => { /* rien à refermer */ }, name: T("Sorties")});
}
let open = false;
/** les sorties d'un genre, par-dessus sa fiche */
export function openSorties(o: {genre?: string} = {}) {
  if (open) return; open = true; closeSheet(); let end = () => {};
  const layer = openLayer("ra sor", T("Sorties"), {closed: () => { open = false; end(); }}), w = layer.w, glow = lamp(w, "page"), top = el("header", "ra-top"), body = el("div", "ra-body so-body"), foot = el("footer", "ra-foot off"), seg = el("div", "togs eg-seg"); w.append(top, body, foot);
  top.append(svgBtn("ib", ICON.x, T("Fermer"), () => layer.close()), el("span", "ra-gap"), seg); end = agenda({page: body, bar: seg, scroller: body, foot, glow, close: () => layer.close(), name: T("Sorties")}, o);
  requestAnimationFrame(() => w.querySelector<HTMLElement>(".ra-h, .ib")?.focus({preventScroll: true}));
}
