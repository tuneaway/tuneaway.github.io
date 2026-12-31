/* =====================================================================
   MES VINYLES : un seul endroit pour ses disques. Le rayon en relief (shelf3d.ts), le disque de devant avec son édition et son prix,
   ce que coûterait de tout racheter, puis la liste où l'on cherche, trie, ajoute et importe.
   Dans la Collection : le rayon et le total (vinylShelf) ; « Tout voir » ouvre le reste (openEtagere).
   « Quel disque ce soir ? » fait tourner le rayon jusqu'à un disque oublié et dit pourquoi (soir.ts). « Je le pose » note que le vrai vinyle tourne.
   Prix : le moins cher en vente sur Discogs pour l'édition précise, moins de 6 h, jamais une cote (value.ts).
   ===================================================================== */
import {daysAgo} from "../../core/util";
import "../genres/genres.css";
import "./etagere.css";
import {btn, closeSheet, cover, el, emptyState, eur, ICON, sec, svgBtn, toast} from "../../core/dom";
import {editionOf, isOwned, log, onChange, owned, SET, saveSet, spunToday, toggleOwned, toggleSpin, type VinylEdition} from "../../core/store";
import type {Album} from "../../core/types";
import {NAV} from "../../app/nav";
import {lamp} from "../../app/aura";
import {hear} from "../../shared/hear";
import {nowFoot} from "../../shared/now-foot";
import {openLayer} from "../../shared/layer";
import {unroll} from "../../shared/unroll";
import {albumSheet} from "../../shared/ui-common";
import {P, on, warmDisc} from "../platine/player";
import {DISCOGS_GAP_MS, price, priceCached, type Price} from "../../services/discogs";
import {rests} from "../../services/net";
import {pressName} from "../platine/press-color";
import {learnPress, pressOf} from "../platine/pressing";
import {importSheet} from "../shop/ui-import";
import {dgsAttrLink, editionLine, hit, listSearch, myCover, playRow, row2, withDgsLink, type ListQ} from "../shop/rows";
import {calm} from "../genres/disc";
import {shareFile} from "../../shared/poster";
import {famName, shelfOf, sureYear, tintOf, veinOf} from "./mine";
import {shelf3d, type Shelf3D} from "./shelf3d";
import {shelfPNG} from "./image";
import {asking, askPrices, missing, shelfItems, shelfValue} from "./value";
import {arrange, MONTH, tonight, type Order, type Rec, type Why} from "./soir";
import {fmtNum, locale, t as T, tk, tn} from "../../i18n/i18n";

type By = Order | "price";
const ORDERS: [By, string][] = [["color", tk("Couleur")], ["price", tk("Prix")], ["year", tk("Époque")], ["fam", tk("Genre")], ["artist", tk("Artiste")], ["asleep", tk("Oubliés")]];
const SLEEP = [tk("Jamais sortis"), tk("Plus d'un an"), tk("Plus de 3 mois"), tk("Récents")];
const label = (o: Order, k: string) => o === "fam" ? k ? famName(k) : T("Autres") : o === "asleep" ? T(SLEEP[+k]) : k || T("Sans date");
const ctx = () => ({kind: "shelf", label: T("Mes vinyles")}), ctxOf = () => ({ctx: ctx()});
const months = (m: number) => m >= 12 ? tn(Math.floor(m / 12), "Pas sorti depuis un an", "Pas sorti depuis {n} ans") : tn(m, "Pas sorti depuis un mois", "Pas sorti depuis {n} mois");
const because = (w: Why) => w.id === "never" ? T("Jamais sorti de l'étagère") : w.id === "asleep" ? months(w.months) : w.id === "birthday" ? T("Il a {n} ans cette année", {n: w.years}) : w.id === "vein" ? T("Comme ce que tu écoutes en ce moment") : T("Pour changer");
/** « il y a 8 mois », « hier », dans la langue de l'appli */
function ago(t: number, now = Date.now()) { const f = new Intl.RelativeTimeFormat(locale(), {numeric: "auto"}), d = daysAgo(t, now), m = Math.floor((now - t) / MONTH); return d < 14 ? f.format(-d, "day") : d < 60 ? f.format(-Math.round(d / 7), "week") : m < 12 ? f.format(-m, "month") : f.format(-Math.floor(m / 12), "year"); }
const history = (r: Rec) => r.last ? tn(r.n, "Sorti une fois", "Sorti {n} fois") + " · " + ago(r.last) : T("Jamais sorti");

/* ---------- le prix d'un vinyle ---------- */
const edOf = (r: Rec<Album>) => editionOf(r.al as unknown as Parameters<typeof editionOf>[0]);
/** « Orange translucide · 2022 · Europe · Milan » : la couleur du disque d'abord, si l'édition n'est pas noire */
const edText = (e: VinylEdition) => [pressName(e.col), editionLine(e)].filter(Boolean).join(" · ");
const cost = (r: Rec<Album>): Price | undefined => { const e = edOf(r); return e ? priceCached(e.id) : undefined; };
const lowOf = (r: Rec<Album>) => { const p = cost(r); return p && p.low != null && p.n > 0 ? p.low : null; };
const costText = (r: Rec<Album>) => { const p = cost(r), low = lowOf(r); return low != null ? T("dès {0}", {0: eur(low)}) : p ? T("aucune en vente") : ""; };
/** rangés comme on veut ; par prix : le plus cher d'abord, puis ceux qu'on ne connaît pas */
const sorted = (L: Rec<Album>[], by: By) => by === "price" ? [...L].sort((a, b) => (lowOf(b) ?? -1) - (lowOf(a) ?? -1)) : arrange(L, by, tintOf).flatMap(g => g.list);

/* ---------- le rayon et le disque de devant ---------- */
let kept: string | null = null;                                                                // le disque de devant, retrouvé quand la page se redessine
interface Front { box: HTMLElement; shelf: Shelf3D; set(L: Rec<Album>[]): void; again(): void; end(): void }
/** `pose` : le bouton « Je le pose » ; `glow` : la lumière de la page suit le disque de devant */
function front(o: {pose?: boolean; glow?(c: string | null): void; moved?(): void}): Front {
  const box = el("div", "mvy-front"), card = el("div", "mvy-now"), tx = btn("mvy-tx", null, () => { if (cur) NAV.shop(cur.al); }), side = el("div", "mvy-side"); let cur: Rec<Album> | null = null, ask: ReturnType<typeof setTimeout> | undefined, dead = false, shown = "";
  const sig = (r: Rec<Album>) => [r.k, isOwned(r.al), edOf(r)?.id, edOf(r)?.col, costText(r), spunToday(r.al)].join("|");
  const write = (r: Rec<Album>) => { const e = isOwned(r.al) ? edOf(r) : null; tx.replaceChildren(el("b", "", r.al.t), el("span", "", [r.al.a, r.year].filter(Boolean).join(" · ")), el("small", "", !isOwned(r.al) ? T("Mis de côté") : e ? edText(e) : T("Préciser l'édition"))); tx.classList.toggle("todo", isOwned(r.al) && !e); tx.setAttribute("aria-label", T("Éditions et prix") + " : " + r.al.t); };
  const buttons = (r: Rec<Album>) => {
    shown = sig(r); const al = r.al, c = costText(r), play = btn("ra-play cop", null), ic = el("i"), kids: HTMLElement[] = []; play.appendChild(ic); hear(play, "es:" + r.k, al.t, () => ({al, ctx: ctx()}), ic);
    if (c) { const p = el("span", "mvy-cost", c); if (lowOf(r) == null) p.classList.add("none"); kids.push(p); } else if (isOwned(al) && edOf(r)) kids.push(el("span", "mvy-cost wait", "…"));
    if (o.pose && isOwned(al)) { const done = spunToday(al), b = svgBtn("ib eg-pb" + (done ? " on" : ""), done ? ICON.check : ICON.vinyl, done ? T("Posé aujourd'hui") : T("Je le pose"), () => { toggleSpin(al); toast(spunToday(al) ? T("Posé aujourd'hui") : T("Retiré")); }); b.setAttribute("aria-pressed", String(done)); kids.push(b); }
    side.replaceChildren(...kids, play);
  };
  /* le prix de celui qu'on regarde et la couleur de son édition arrivent tout seuls, s'ils manquent */
  const fetchCost = (r: Rec<Album>) => { clearTimeout(ask); const e = isOwned(r.al) ? edOf(r) : null; if (!e || priceCached(e.id) && e.col !== undefined) return; ask = setTimeout(() => { void learnPress(r.al); if (!priceCached(e.id)) void price(e.id, true).then(() => { if (!dead && cur?.k === r.k) { buttons(r); o.moved?.(); } }, () => { if (!dead && cur?.k === r.k) side.querySelector(".mvy-cost.wait")?.remove(); }); }, 450); };
  const live = () => shelf.spin(!!cur && P.al === cur.al && P.state === "playing");
  const shelf = shelf3d({label: T("Mes vinyles"), press: r => pressOf(r.al), pass: r => { cur = r; write(r); live(); }, rest: r => { cur = r; kept = r.k; buttons(r); fetchCost(r); void warmDisc(r.al); o.glow?.(r.al.cover || null); live(); }, tap: r => albumSheet(r.al, ctxOf())});
  const offs = [on("state", live), on("load", live), onChange(w => { if (w === "press") { shelf.tint(); if (cur) write(cur); } })]; card.append(tx, side); box.append(shelf.box, card);
  return {box, shelf, set(L) { box.hidden = !L.length; if (!L.length) return; shelf.set(L, kept); const r = shelf.front() || L.find(x => x.k === kept) || L[0]; cur = r; write(r); buttons(r); }, again() { if (cur && sig(cur) !== shown) { write(cur); buttons(cur); } }, end() { dead = true; clearTimeout(ask); offs.forEach(f => f()); shelf.end(); }};
}

/** un prix de plus de 6 h ne se montre plus : au retour dans l'appli, et toutes les dix minutes si la page reste ouverte, on redessine et on redemande */
function refreshed(alive: () => boolean, f: () => void) {
  const stop = () => { clearInterval(t); document.removeEventListener("visibilitychange", go); }, go = () => { if (!alive()) stop(); else if (!document.hidden) f(); }, t = setInterval(go, 6e5); document.addEventListener("visibilitychange", go);
}

/* ---------- ce que coûterait de tout racheter ---------- */
/** une ligne : « Tout racheter · dès 214 € », et d'où vient le chiffre. Rien à dire : elle se tait mais garde sa place */
function sumLine(wait: boolean): HTMLElement {
  const v = shelfValue(shelfItems()), d = el("div", "mvy-sum"); if (!v.onSale) { d.classList.toggle("hush", !v.unknown || !wait); d.append(el("span", "", T("Prix Discogs en cours…"))); return d; }
  d.append(el("span", "", T("Tout racheter")), el("b", "", T("dès {0}", {0: eur(v.total)}))); return d;
}

/** dans la Collection : le rayon, le disque de devant et son prix, le total */
export function vinylShelf(): HTMLElement {
  const box = el("div", "mvy"), {own} = shelfOf();
  if (!own.length) {
    const e = el("div", "mvy-none"), acts = el("div", "co-ways"); e.append(el("i", "mvy-ghost"), el("b", "", T("Range tes vinyles ici"))); acts.append(btn("pill cop", T("Scanner un vinyle"), () => { SET.shopTab = "scan"; saveSet(); NAV.shop(null); }), btn("pill ghost", T("Importer une liste"), () => importSheet("coll"))); e.appendChild(acts); box.appendChild(e); return box;
  }
  const by = (ORDERS.some(o => o[0] === SET.shelfBy) ? SET.shelfBy : "color") as By, foot = el("div", "mvy-foot"), draw = (wait = false) => { foot.replaceChildren(sumLine(wait), dgsAttrLink("https://www.discogs.com/")); foot.classList.toggle("hush", !own.some(r => cost(r)) && !wait); }, f = front({moved: draw});
  /* même hauteur du premier dessin au dernier, prix arrivé ou non : les listes de la Collection sont dessous, elles sauteraient sous le doigt et on retirerait le mauvais morceau */
  foot.hidden = !own.some(edOf);
  const due = () => !rests.discogs.on() && own.some(r => edOf(r) && !cost(r));
  box.append(f.box, foot); f.set(sorted(own, by)); draw(due()); let seen = false;
  const alive = () => { if (box.isConnected) { seen = true; return true; } if (seen) f.end(); return !seen; }, watch = setInterval(() => { if (!alive()) clearInterval(watch); }, 1500);
  const ask = () => { if (alive()) void askPrices({alive, step: () => { draw(due()); f.again(); }, most: 12}).then(() => { if (alive()) draw(); }); };
  setTimeout(ask, 900); refreshed(alive, () => { draw(due()); f.again(); if (due()) ask(); }); return box;
}

/* ---------- « Tout voir » ---------- */
const Q: ListQ = {q: "", found: null};
let open = false;
export function openEtagere() {
  if (open) return; let {own, all} = shelfOf(); if (!all.length) return; open = true; closeSheet();
  let every = !own.length || SET.shelfAll === true, by = (ORDERS.some(o => o[0] === SET.shelfBy) ? SET.shelfBy : "color") as By; const offs: (() => void)[] = [], seen = new Set<string>();
  const layer = openLayer("ra eta", T("Mes vinyles"), {closed: () => { open = false; offs.forEach(f => f()); f.end(); }}), w = layer.w, foot = el("footer", "ra-foot off"), glow = lamp(w, "page"), list = () => every ? all : own, alive = () => w.isConnected;
  const top = el("header", "ra-top"), body = el("div", "ra-body eg-body"); w.append(top, body, foot); offs.push(nowFoot(foot, {name: al => al.t, sheet: al => albumSheet(al, ctxOf()), close: () => layer.close()}));
  top.append(svgBtn("ib", ICON.x, T("Fermer"), () => layer.close()), el("span", "ra-gap"));
  if (own.length && all.length > own.length) { const seg = el("div", "togs eg-seg"), draw = () => seg.replaceChildren(...([[false, T("Vinyles")], [true, T("Tout")]] as [boolean, string][]).map(([v, l]) => { const b = btn("tog" + (every === v ? " on" : ""), l, () => { if (every === v) return; every = v; SET.shelfAll = v; saveSet(); draw(); redo(); }); b.setAttribute("aria-pressed", String(every === v)); return b; })); draw(); top.appendChild(seg); }
  const share = svgBtn("ib", ICON.share, T("Partager"), async () => {
    if (share.classList.contains("wait")) return; share.classList.add("wait"); const L = sorted(list(), by), n = L.length;
    try { const img = await shelfPNG({title: T("Mes vinyles"), kick: [SET.name, tn(n, "{n} disque", "{n} disques")].filter(Boolean).join(" · "), list: L, order: by === "price" ? "color" : by, label, star: f.shelf.front()}); if (img) await shareFile(img, "mes-vinyles-tuneaway.png", "image/png", T("Mes vinyles")); }
    finally { share.classList.remove("wait"); }
  });
  top.append(share);

  /* ---------- le rayon, et le disque de ce soir ---------- */
  const h = el("h1", "ra-h", T("Mes vinyles")), n = el("i", "mvy-n"), head = el("div", "mvy-head"), why = el("p", "mvy-why"), f = front({pose: true, glow, moved: () => { value(); costs(); }}); h.tabIndex = -1; h.appendChild(n); why.setAttribute("role", "status");
  const pick = btn("pill mvy-pick", null, async () => {
    const L = list(), p = tonight(L.map(r => ({...r, year: sureYear(r.al)})), {vein: veinOf(log()), seen, lastWhy: last}); if (!p) return; if (seen.has(p.r.k)) seen.clear(); seen.add(p.r.k); last = p.why.id; why.textContent = ""; body.scrollTo({top: 0, behavior: calm() ? "auto" : "smooth"});
    await f.shelf.to(p.r.k, 1700); if (alive() && f.shelf.front()?.k === p.r.k) { why.textContent = because(p.why); picked = p.r.k; }
  }); let last: Why["id"] | null = null, picked = ""; pick.innerHTML = ICON.dice; pick.appendChild(el("span", "", T("Quel disque ce soir ?"))); head.append(h, why); const from = el("div", "mvy-foot"); from.appendChild(dgsAttrLink("https://www.discogs.com/")); from.hidden = !own.some(edOf); body.append(head, f.box, from, pick);   // d'où vient le prix du disque de devant
  /* la raison ne vaut que pour ce disque-là */
  f.shelf.box.addEventListener("scroll", () => { if (picked && f.shelf.front()?.k !== picked) { why.textContent = ""; picked = ""; } }, {capture: true, passive: true});

  /* ---------- ranger ---------- */
  const chips = el("div", "togs eg-by"), drawBy = () => { chips.replaceChildren(...ORDERS.map(([o, l]) => { const b = btn("tog" + (o === by ? " on" : ""), T(l), () => { if (o === by) return; by = o; SET.shelfBy = o; saveSet(); drawBy(); f.set(sorted(list(), by)); void f.shelf.to(sorted(list(), by)[0].k, 700); rows(); }); b.setAttribute("aria-pressed", String(o === by)); return b; })); const on = chips.querySelector<HTMLElement>(".on"); if (on && chips.scrollWidth > chips.clientWidth) chips.scrollTo({left: on.offsetLeft - 60, behavior: "auto"}); };

  /* ---------- ce que ça coûterait ---------- */
  const val = el("section", "valcard"), hot = el("div"); let hotKey = "";
  const value = (progress?: string) => {
    const v = shelfValue(shelfItems()), asks = missing(shelfItems()).reduce((k, x) => k + +!x.p + +!x.r, 0), key = v.topWanted.map(x => x.ed!.id).join(); val.hidden = !own.length; val.classList.toggle("none", !v.onSale);
    val.replaceChildren(el("span", "kick", T("Racheter tes éditions coûterait au minimum")), el("b", "", v.onSale ? eur(v.total) : "—"), el("span", "", [tn(v.onSale, "{n} édition en vente sur Discogs", "{n} éditions en vente sur Discogs"), v.notOnSale ? T("{0} sans exemplaire en vente", {0: v.notOnSale}) : "", v.unknown ? T("{0} prix à vérifier", {0: v.unknown}) : "", v.noEdition ? T("{0} sans édition précisée", {0: v.noEdition}) : ""].filter(Boolean).join(" · ")),
      withDgsLink(el("p", "fine"), T("Ce n'est pas une cote : c'est la somme du moins cher des exemplaires en vente de chacune de tes éditions, hors frais de port (prix de moins de 6 h). Data provided by Discogs."), "https://www.discogs.com/"));
    if (progress) val.appendChild(el("p", "valprog", progress));
    else if (asking()) { if (v.unknown) val.appendChild(el("p", "valprog", T("Prix Discogs en cours…"))); }
    else if (asks) val.appendChild(btn("pill", T("Mettre à jour les prix (≈ {0} min)", {0: Math.max(1, Math.ceil(asks * DISCOGS_GAP_MS / 6e4))}), () => void refresh()));
    if (v.noEdition) val.appendChild(el("p", "fine", T("Pour compter un vinyle, précise son édition : ouvre-le, touche le pressage qui est le tien, puis « Je l'ai — cette édition ».")));
    if (key === hotKey) return; hotKey = key;
    hot.replaceChildren(...(v.topWanted.length ? [sec("", T("Les plus recherchées")), ...v.topWanted.map((x, i) => { const r = btn("lrow toprow", null, () => NAV.shop(x.al)); r.append(el("i", "rank", String(i + 1)), cover(x.al), row2(x.al.t, x.al.a + " · " + T("{0} la veulent, {1} l'ont", {0: fmtNum(x.r!.want), 1: fmtNum(x.r!.have)}))); return r; })] : []));
  };
  /* les prix sont tous là : par prix, on range une seule fois, à la fin (jamais une ligne qui bouge sous le doigt) */
  const priced = () => { value(); f.again(); if (by === "price") { f.set(sorted(list(), by)); rows(); } else costs(); };
  /** le bouton : tout ce qui manque, prix et fiches */
  const refresh = async () => {
    const all = missing(shelfItems()).length, say = () => value(T("Je demande les prix à Discogs… {0}/{1}", {0: Math.max(0, all - missing(shelfItems()).length), 1: all}));
    say(); const ok = await askPrices({alive, step: () => { say(); f.again(); costs(); }, full: true}); if (!alive()) return; priced(); if (!ok) toast(T("Discogs ne répond pas pour l'instant."));
  };

  /* ---------- la liste : chercher, ajouter, importer ---------- */
  const book = el("section", "mvy-list"); let inner: HTMLElement | null = null, q = "", cells: [HTMLElement, Rec<Album>, HTMLElement][] = [];
  const under = (r: Rec<Album>) => { const e = isOwned(r.al) ? edOf(r) : null; return by === "asleep" ? history(r) : e ? edText(e) : isOwned(r.al) ? T("édition non précisée") : T("Mis de côté"); };
  const tell = ([em, r]: [HTMLElement, Rec<Album>, HTMLElement]) => { const c = isOwned(r.al) ? costText(r) : ""; em.textContent = c; em.hidden = !c; em.classList.toggle("none", lowOf(r) == null); }, costs = () => cells.forEach(tell);
  const line = (r: Rec<Album>) => {
    const al = r.al, b = btn("lrow", null, () => NAV.shop(al)), c = el("em", "mvy-p"), d = row2(al.t, al.a), s = el("small", "", under(r)); d.appendChild(s);
    b.append(myCover(al), d, c); cells.push([c, r, s]); tell([c, r, s]); return playRow(b, al, ctxOf);
  };
  const roll = unroll<Rec<Album>>(60), rows = () => {
    if (!inner) return; const L = sorted(list(), by).filter(r => hit(r.al, q)); cells = []; roll.draw(inner, body, L, line, by + "|" + q);
    if (!L.length && !q) inner.appendChild(emptyState({icon: ICON.vinyl, title: T("Aucun vinyle pour l'instant"), text: ""}));
  };
  const imp = btn("big ghost", null, () => importSheet("coll")), scan = btn("big ghost", null, () => { SET.shopTab = "scan"; saveSet(); layer.close(); NAV.shop(null); }); imp.innerHTML = ICON.plus + "<span>" + T("Importer une liste") + "</span>"; scan.innerHTML = ICON.vinyl + "<span>" + T("Scanner un vinyle") + "</span>";
  const redo = () => { ({own, all} = shelfOf()); if (!list().length) { layer.close(); return; } n.textContent = String(list().length); f.set(sorted(list(), by)); value(); rows(); };
  body.append(chips, book, val, hot); drawBy(); f.set(sorted(list(), by)); n.textContent = String(list().length); value();
  listSearch(book, {S: Q, mine: () => owned() as unknown as Album[], draw: (box, s) => { inner = el("div", "olist"); q = s; box.appendChild(inner); rows(); }, open: al => NAV.shop(al), addName: t => T("Ajouter {0} à mes vinyles", {0: t}), add: al => { toggleOwned(al); toast(T("Ajouté à tes vinyles")); }, acts: [imp, scan]});
  offs.push(roll.end, onChange(what => { if (what === "press") cells.forEach(([, r, s]) => { s.textContent = under(r); }); if (what === "vinyl" || what === "side" || what === "heart") redo(); }));
  const ask = () => void askPrices({alive, step: () => { value(); f.again(); costs(); }, most: 40}).then(() => { if (alive()) priced(); }); ask(); value(); refreshed(alive, () => { value(); f.again(); costs(); if (missing(shelfItems()).some(x => !x.p)) ask(); }); requestAnimationFrame(() => h.focus({preventScroll: true}));
}
