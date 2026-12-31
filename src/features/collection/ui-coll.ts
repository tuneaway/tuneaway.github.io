/* =====================================================================
   ÉCRAN COLLECTION : tes disques (Bibliothèque, Playlists). Depuis le 29/12, « moi » a son écran : profile/ui-profile.ts,
   qui se sert d'ici de la carte de profil et du Passeport ; les Réglages ont leur page (settings/ui-settings.ts).
   · Carte de profil : photo, pseudo (= signature des bacs partagés), bio, statut ; grade de collectionneur, XP, variété musicale.
   · Bibliothèque : coups de cœur · mis de côté (consultables hors ligne) · mes vinyles (« Je l'ai »).
   · Passeport Tuneaway : pays visités, genres découverts, tampons mérités ; passeport de la semaine (image à partager).
   · Bacs : tes sélections (créer, écouter, partager par lien, recevoir).
   ===================================================================== */
import "./coll.css";
import {light} from "../../app/aura";
import {el, btn, svgBtn, ICON, cover, openSheet, closeSheet, late, toast, sec, infoNote, emptyState} from "../../core/dom";
import {side, crates, newCrate, saveCrates, crateLink, toggleInCrate, log, SET, saveSet, onChange, akey,
  owned, hearts, profile, saveProfile, exportData, checkBackup, importData, type Crate, type Heart, type SharedCrate} from "../../core/store";
import {resolveItem} from "../../services/data";
import {COUNTRIES} from "../../data/countries";
import {albumSheet, typoSleeve} from "../../shared/ui-common";
import {whenQuiet} from "../../shared/quiet";
import {unroll} from "../../shared/unroll";
import {when} from "../../shared/when";
import {heartRow} from "../hearts/ui-hearts";
import {myProgress, XP_RULES, GRADES, tierOf} from "./progress";
import {NAV} from "../../app/nav";
import {slow} from "../../core/util";
import type {Album} from "../../core/types";
import {t as T, tk, tn, nb, lbl, countryName, fmtDate, locale} from "../../i18n/i18n";
import {accountUser} from "../account/account";
import {recentRow, historySheet} from "./history";
import {openEtagere, vinylShelf} from "../etagere/ui-etagere";
import {shareFile} from "../../shared/poster";

type Tab = "bib" | "crates";
type Kept = "hearts" | "side";
type Shelf = Kept | "vinyls";
const TABS: [Tab, string][] = [["bib", tk("Bibliothèque")], ["crates", tk("Playlists")]];
const resolve = resolveItem as unknown as (it: {a: string; t: string; y?: number | null}, prio?: number) => Promise<Album | null>;
const CNAME: Record<string, string> = Object.fromEntries((COUNTRIES as unknown as {c: string; name: string}[]).map(c => [c.c, c.name]));
export const cname = (c: string) => countryName(c, CNAME[c === "GB" ? "UK" : c] || c);

let V: HTMLElement | null = null, openId: string | null = null;
let tab: Tab = SET.collTab === "crates" ? "crates" : "bib";
let shelf: Shelf = "hearts";
/** les longues listes de cet écran */
const LONG = {hearts: unroll<Heart>(), side: unroll<Album>(), crate: unroll<Album>()};
export function mountColl(view: HTMLElement) {
  V = view; onChange(w => { if (w !== "press" && NAV.view() === "coll") whenQuiet(view, () => { if (NAV.view() === "coll") showColl(); }); });
}
/** ouvre Collection (t : onglet ; les anciens noms « side » et « hearts » ouvrent la Bibliothèque) */
export function showColl(t?: string) {
  if (!V) return;
  if (t) {
    if (t === "side" || t === "hearts" || t === "vinyls") { tab = "bib"; shelf = t as Shelf; jumpTo = shelf; }
    else if (t === "bib" || t === "crates") tab = t;
    openId = null; SET.collTab = tab; saveSet();
  }
  const view = V, st0 = view.scrollTop; view.textContent = ""; Object.values(LONG).forEach(l => l.end());
  const h = el("header", "vhead"), tt = el("div"); tt.append(el("h1", "", T("Collection"))); h.appendChild(tt);
  const me = btn("co-me", null, () => NAV.go("prof")); me.setAttribute("aria-label", T("Profil")); me.appendChild(avatar()); h.appendChild(me); view.appendChild(h);
  const seg = el("div", "seg coll");
  const n: Partial<Record<Tab, number>> = {bib: hearts().length + side().length + owned().length, crates: crates().length};
  TABS.forEach(([id, lb]) => { const b = btn(tab === id ? "on" : "", null, () => { tab = id; openId = null; SET.collTab = id; saveSet(); showColl(); }); b.append(el("span", "", T(lb))); if (n[id]) b.append(el("i", "", String(n[id]))); seg.appendChild(b); });
  view.appendChild(seg);
  const body = el("div", "cbody"); view.appendChild(body);
  light("coll", log()[0]);
  if (tab === "bib") drawBib(body); else drawCrates(body);
  view.scrollTop = st0;
}

/* ---------- profil : photo, pseudo, statut, grade, XP, variété ---------- */
export function avatar(cls = "avatar") {
  const p = profile(), a = el("div", cls);
  if (p.photo) { const im = new Image(); im.alt = ""; im.src = p.photo; a.appendChild(im); }
  else a.textContent = (SET.name || "?").trim().slice(0, 1).toUpperCase() || "?";
  return a;
}
/** ton disque : ta photo est l'étiquette, les sillons s'allument à mesure que tu avances vers le grade suivant */
const NS = "http://www.w3.org/2000/svg", GROOVES = [54.5, 57.7, 60.9, 64.1, 67.3, 70.5];
let lit = {from: 0, to: -1, at: 0};
function myDisc(pct: number) {
  const d = btn("pdisc", null, () => editProfile()), s = document.createElementNS(NS, "svg"), p = Math.max(0, Math.min(1, pct)) * 100; d.setAttribute("aria-label", T("Modifier mon profil"));
  s.setAttribute("viewBox", "0 0 148 148"); s.setAttribute("aria-hidden", "true");
  const ring = (cls: string) => { const g = document.createElementNS(NS, "g"); g.setAttribute("class", cls); GROOVES.forEach(r => { const c = document.createElementNS(NS, "circle"); c.setAttribute("cx", "74"); c.setAttribute("cy", "74"); c.setAttribute("r", String(r)); c.setAttribute("pathLength", "100"); g.appendChild(c); }); s.appendChild(g); return g; };
  ring("off"); const on = ring("lit"), tip = document.createElementNS(NS, "line"); on.style.strokeDasharray = p + " 200";
  tip.setAttribute("class", "tip"); tip.setAttribute("x1", "74"); tip.setAttribute("x2", "74"); tip.setAttribute("y1", "1.6"); tip.setAttribute("y2", "21.4"); tip.style.transform = `rotate(${p * 3.6}deg)`; s.appendChild(tip);
  /* l'XP a monté depuis la dernière fois : la lumière avance de là où elle était (l'écran peut être redessiné en route, elle continue) */
  const now = performance.now(); if (lit.to !== p) lit = {from: Math.max(0, lit.to), to: p, at: now};
  const gone = now - lit.at; if (!slow && gone < 1100 && lit.from !== p && typeof on.animate === "function") {
    const o = {duration: 1100, easing: "cubic-bezier(.3,0,.1,1)"}, a = on.animate([{strokeDasharray: lit.from + " 200"}, {strokeDasharray: p + " 200"}], o), b = tip.animate([{transform: `rotate(${lit.from * 3.6}deg)`}, {transform: `rotate(${p * 3.6}deg)`}], o); a.currentTime = b.currentTime = gone;
  }
  d.append(s, avatar()); return d;
}
const toNext = (g: ReturnType<typeof myProgress>) => g.grade.next ? nb(T("Encore {0} XP pour « {1} »", {0: g.grade.need.toLocaleString(locale()), 1: T(g.grade.next)})) : T("Grade maximal atteint");
export function profileCard() {
  const p = profile(), g = myProgress(), c = el("section", "pcard"), me = el("div", "pme"), r = btn("prank", null, () => xpSheet()), xp = el("span", "pxp"), inf = el("i", "pinfo");
  inf.innerHTML = ICON.info; inf.append(el("span", "", T("Infos"))); xp.append(el("b", "", g.xp.toLocaleString(locale()) + " XP"), inf);
  r.append(el("span", "gbadge g" + g.grade.tier, T(g.grade.name)), xp, el("span", "pnext", toNext(g)));
  me.append(myDisc(g.grade.pct), r); c.appendChild(me);
  if (p.bio) c.appendChild(el("p", "pbio", p.bio));
  const a = el("div", "pacts"); a.append(btn("pill", SET.name ? T("Modifier") : T("Modifier mon profil"), () => editProfile())); c.appendChild(a);
  return c;
}
/** où j'en suis : mes chiffres, puis les 30 grades ou ce qui rapporte de l'XP */
function xpSheet() {
  const g = myProgress(), root = el("div", "sh-pad xpsh"), how = el("div"), ranks = el("div"), seg = el("div", "seg"), stats = el("div", "pstats");
  ([[g.xp.toLocaleString(locale()), "XP"], [String(g.a.countries), T("Pays")], [String(g.variety), T("Variété /100")]] as const)
    .forEach(([v, l]) => { const s = el("div", "pstat" + (v.length > 4 ? " long" : "")); s.append(el("b", "", v), el("span", "", l)); stats.appendChild(s); });
  root.append(el("h2", "sh-h", T(g.grade.name)), el("p", "sh-sub", toNext(g)), stats, seg, ranks, how);
  const show = (k: 0 | 1) => { ranks.hidden = k === 1; how.hidden = k === 0; [...seg.children].forEach((b, i) => { b.classList.toggle("on", i === k); b.setAttribute("aria-pressed", String(i === k)); }); };
  [T("Les grades"), T("Comment gagner de l'XP")].forEach((lb, i) => { const b = btn("", null, () => show(i as 0 | 1)); b.appendChild(el("span", "", lb)); seg.appendChild(b); });
  const gl = el("div", "glist"); GRADES.forEach(([n, x], k) => { const r = el("div", "grow" + (k === g.grade.i ? " on" : k < g.grade.i ? " done" : "")); r.append(el("em", "", String(k + 1)), el("span", "gbadge g" + tierOf(k), T(n)), el("i", "", k === g.grade.i ? T("Ton grade") : (k < g.grade.i ? "✓ " : "") + x.toLocaleString(locale()) + " XP")); gl.appendChild(r); });
  ranks.appendChild(gl);
  const t = el("div", "xprules"); XP_RULES.forEach(([k, pts, label]) => { const r = el("div", "xprule"); r.append(el("span", "", T(label)), el("b", "", "+" + pts), el("i", "", String(g.a[k]))); t.appendChild(r); });
  how.append(t, el("p", "fine", T("Calculé à partir de ce que tu fais vraiment dans Tuneaway, sur ton téléphone. Chaque chose ne compte qu'une fois (un même disque réécouté ne rapporte rien de plus).")),
    el("p", "fine", T("Variété musicale (0 à 100) : nombre de pays, de décennies, de genres et de familles de genres que tu as explorés.")));
  show(0); openSheet(root, {tall: true, closeButton: true});
  if (g.grade.i > 5) requestAnimationFrame(() => { const on = gl.querySelector<HTMLElement>(".grow.on"), s = document.getElementById("sheet"); if (!on || !s) return; const y = on.getBoundingClientRect().bottom - s.getBoundingClientRect().top; if (y > s.clientHeight * .86) s.scrollTop += y - s.clientHeight * .6; });   // 30 grades : le mien est toujours visible en ouvrant
}
/** photo choisie → petite image carrée de 256 px (JPEG), gardée sur le téléphone */
export function squarePhoto(file: Blob, size = 256): Promise<string> {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file), im = new Image();
    im.onload = () => {
      const s = Math.min(im.naturalWidth, im.naturalHeight), cv = document.createElement("canvas"); cv.width = cv.height = size;
      const cx = cv.getContext("2d"); if (!cx) { URL.revokeObjectURL(url); rej(new Error("canvas")); return; }
      cx.drawImage(im, (im.naturalWidth - s) / 2, (im.naturalHeight - s) / 2, s, s, 0, 0, size, size);
      URL.revokeObjectURL(url); res(cv.toDataURL("image/jpeg", .82));
    };
    im.onerror = () => { URL.revokeObjectURL(url); rej(new Error("image")); };
    im.src = url;
  });
}
/** LE profil (un seul pseudo, une seule photo, ici et dans la Communauté) ; then = après l'enregistrement */
export function editProfile(then?: () => void) {
  const p = profile(), root = el("div", "sh-pad pedit");
  root.append(el("h2", "sh-h", T("Modifier mon profil")));
  const ph = el("div", "pphoto"), av = el("div"); av.appendChild(avatar("avatar big")); ph.appendChild(av);
  const file = el("input"); file.type = "file"; file.accept = "image/*"; file.hidden = true;
  let photo: string | null | undefined;
  const pick = btn("pill", T("Choisir une photo"), () => file.click()), rm = btn("pill ghost", T("Retirer"), () => { photo = null; av.textContent = ""; const a = el("div", "avatar big"); a.textContent = (SET.name || "?").slice(0, 1).toUpperCase(); av.appendChild(a); });
  file.addEventListener("change", async () => { const f = file.files && file.files[0]; if (!f) return; try { photo = await squarePhoto(f); av.textContent = ""; const a = el("div", "avatar big"), im = new Image(); im.src = photo; a.appendChild(im); av.appendChild(a); } catch (e) { toast(T("Cette image n'a pas pu être lue")); } });
  const acts = el("div", "togs"); acts.append(pick, rm); ph.append(acts, file); root.appendChild(ph);
  const field = (label: string, input: HTMLInputElement | HTMLTextAreaElement) => { const l = el("label", "pfield"); l.append(el("span", "", label), input); root.appendChild(l); return input; };
  const nm = el("input"); nm.value = SET.name || ""; nm.maxLength = 24; nm.placeholder = T("Ton pseudo"); nm.setAttribute("autocomplete", "nickname"); field(T("Pseudo"), nm);
  const stt = el("input"); stt.value = p.status; stt.maxLength = 60; stt.placeholder = T("Ex. En train de digger la City Pop"); field(T("Statut"), stt);
  const bio = el("textarea"); bio.value = p.bio; bio.maxLength = 160; bio.rows = 3; bio.placeholder = T("Quelques mots sur tes goûts"); field("Bio", bio);
  root.appendChild(el("p", "fine", accountUser() ? T("Avec ton compte, une copie de ton profil est gardée en ligne, pour toi seul. Ton pseudo et ta photo sont visibles si tu publies dans la Communauté ou si tu partages quelque chose (playlist, passeport).")
    : T("Tout reste sur ton téléphone. Ton pseudo et ta photo ne quittent l'appareil que si tu partages quelque chose (playlist, passeport).")));
  const msg = el("p", "cm-err"); root.appendChild(msg); let busy = false;
  root.appendChild(btn("big cop", T("Enregistrer"), async () => {
    if (busy) return; busy = true; msg.textContent = "";
    /* déjà un profil dans la Communauté : le nouveau pseudo doit y être libre (sans réseau, il partira à la prochaine visite) */
    if (accountUser() && nm.value.trim() !== (SET.name || "")) {
      const c = await import("../community/public"), had = await c.myProfile().catch(() => null);
      if (had && had.pseudo !== nm.value.trim()) {
        const bad = c.pseudoError(nm.value);
        try { if (bad) throw new Error(bad); await c.saveMyProfile({pseudo: nm.value}); void import("../community/ui-public").then(m => m.invalidateFeed()).catch(() => { /* le fil se rechargera à sa prochaine ouverture */ }); }
        catch (e) { if ((e as {status?: number}).status !== 0 || bad) { msg.textContent = bad || c.whyNot(e); busy = false; msg.scrollIntoView?.({block: "center"}); return; } }
      }
    }
    busy = false;
    const ok = saveProfile({name: nm.value, status: stt.value, bio: bio.value, ...(photo !== undefined ? {photo} : {})});
    if (!ok) { toast(T("Pas assez de place pour la photo sur ce téléphone")); return; }
    closeSheet(); toast(T("Profil enregistré")); NAV.refresh();
    if (photo !== undefined && accountUser()) late(import("../community/ui-public"), m => m.pushPhoto(photo as string | null));
    if (then) setTimeout(then, 320);
  }));
  openSheet(root, {tall: true, closeButton: true});
}

/* ---------- bibliothèque : mes vinyles · écoutés récemment · coups de cœur · mis de côté ----------
   Des sections l'une sous l'autre (plus de 3e niveau de navigation). Les vinyles ont leur page (etagere/ui-etagere.ts) ;
   les deux autres montrent leurs premiers éléments, « Tout voir » les déplie sur place. */
const BIB_LIMIT: Record<Kept, number> = {hearts: 4, side: 6};
let openShelf: Kept | null = null;
type Order = "t" | "a" | "y"; let order: Order = "t";
/** ce qu'on a tapé dans « Filtrer… » et dans « Nouvelle playlist » : l'écran peut se redessiner, le texte reste */
let needle = "", draft = "";
function drawBib(b: HTMLElement) {
  const H = hearts(), L = side(), O = owned();
  /* mes vinyles : le rayon en relief, le disque de devant et son prix ; « Tout voir » donne la liste, les prix, le tri */
  { const h = sec("", T("Mes vinyles"), O.length || null); h.classList.add("hs-head", "bibsec"); h.dataset.shelf = "vinyls"; if (O.length) h.appendChild(btn("lnk", T("Tout voir"), openEtagere)); b.append(h, vinylShelf()); }
  /* derniers disques écoutés, à relancer (ce n'est pas un rangement : pas de compteur, mais tout le journal derrière) */
  if (log().length) { const h = sec("", T("Écoutés récemment")); h.classList.add("hs-head"); h.appendChild(btn("lnk", T("Journal"), () => historySheet())); b.append(h, recentRow()); }
  if (!H.length && !L.length && !O.length) {
    b.appendChild(emptyState({icon: ICON.vinyl, title: T("Ta bibliothèque est vide"),
      text: T("Pendant l'écoute, le cœur garde un morceau et le marque-page met un disque de côté. Sur la fiche vinyle (Shop) : « Je l'ai ».")}));
    const ways = el("div", "co-ways"); ways.append(log().length ? btn("pill", T("Ouvrir le Bac"), () => NAV.go("bac")) : btn("pill", T("Écouter le disque du jour"), () => NAV.go("deck")), btn("pill ghost", T("Ouvrir l'Atlas"), () => NAV.go("atlas"))); b.appendChild(ways);   // jamais un écran vide sans porte de sortie
    return;
  }
  const head = (id: Kept, title: string, n: number) => {
    const h = sec("", title, n || null); h.classList.add("bibsec"); h.dataset.shelf = id;
    if (n > BIB_LIMIT[id]) h.appendChild(btn("lnk", openShelf === id ? T("Réduire") : T("Tout voir"), () => { openShelf = openShelf === id ? null : id; needle = ""; showColl(); }));
    b.appendChild(h);
  };
  const cap = <X extends {a: string; year?: number | null; y0?: number | null}>(id: Kept, list: X[]) => openShelf !== id ? list.slice(0, BIB_LIMIT[id]) : order === "a" ? list.slice().sort((x, y) => x.a.localeCompare(y.a, locale(), {sensitivity: "base"})) : order === "y" ? list.slice().sort((x, y) => (x.y0 || x.year || 9999) - (y.y0 || y.year || 9999)) : list;
  /** une section : ses premiers éléments ; dépliée, tous, avec de quoi trier et chercher dans ce qui est écrit sur les lignes (`words`) */
  const fill = <X extends {a: string; year?: number | null; y0?: number | null}>(id: Kept, all: X[], box: HTMLElement, words: (x: X) => string, paint: (L: X[], same: string) => void) => {
    const L = cap(id, all); if (openShelf !== id) { b.appendChild(box); paint(L, ""); return; }
    const row = el("div", "bibtools"), inp = el("input"), seg = el("div", "togs"); inp.type = "search"; inp.placeholder = T("Filtrer…"); inp.setAttribute("aria-label", T("Filtrer cette liste")); inp.autocomplete = "off"; inp.enterKeyHint = "search";
    const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    let known: string[] | null = null; const sift = () => { const q = plain(needle.trim()); if (q) known ||= L.map(x => plain(words(x))); paint(q ? L.filter((_, i) => known![i].includes(q)) : L, order + "|" + q); };
    inp.value = needle; inp.addEventListener("input", () => { needle = inp.value; sift(); });
    ([["t", T("Récents")], ["a", T("Artiste")], ["y", T("Année")]] as [Order, string][]).forEach(([o, l]) => seg.appendChild(btn("tog" + (order === o ? " on" : ""), l, () => { order = o; showColl(); })));
    row.append(inp, seg); b.append(row, box); sift();
  };
  const hint = (txt: string) => b.appendChild(el("p", "empty sm bibhint", txt));
  /* coups de cœur (morceaux) */
  head("hearts", T("Coups de cœur"), H.length);
  if (H.length) { const box = el("div", "hlist"); fill("hearts", H, box, x => [x.tr?.t, x.t, x.a, when(x.at)].join(" "), (L, same) => LONG.hearts.draw(box, V!, L, heartRow, same)); }
  else hint(T("Pendant l'écoute, touche le cœur à gauche de « Précédent » : le morceau arrive ici."));
  /* mis de côté (disques) */
  head("side", T("Mis de côté"), L.length);
  if (L.length) {
    const g = el("div", "grid3"), card = (al: Album) => { const c = btn("acard", null, () => albumSheet(al, {ctx: {kind: "side", ...lbl(tk("Mis de côté"))}})); c.appendChild(cover(al)); const m = el("div", "am"); m.append(el("b", "", al.t), el("span", "", al.a)); c.appendChild(m); return c; };
    fill("side", L as unknown as Album[], g, x => x.t + " " + x.a, (N, same) => LONG.side.draw(g, V!, N, card, same));
  } else hint(T("Touche le marque-page à droite de « Suivant » sur la platine pour garder un disque ici."));
  b.appendChild(el("div", "bibgap"));
  b.appendChild(infoNote(T("Hors ligne : pochettes et notes oui, l'écoute non."), T("Les pochettes et les notes restent consultables hors ligne. L'écoute, elle, demande du réseau (les extraits ne peuvent pas être stockés).")));
  /* arrivée par un lien direct (ex. « mes coups de cœur ») : on amène la section à l'écran */
  if (jumpTo) { const t = b.querySelector<HTMLElement>(`.bibsec[data-shelf="${jumpTo}"]`); jumpTo = null; if (t && t.scrollIntoView) requestAnimationFrame(() => t.scrollIntoView({block: "start"})); }
}
let jumpTo: Shelf | null = null;

/* ---------- bacs ---------- */
function drawCrates(b: HTMLElement) {
  const C = crates();
  if (openId) { const c = C.find(x => x.id === openId); if (c) { drawCrate(b, c); return; } openId = null; }
  const f = el("form", "inrow"), inp = el("input"); inp.placeholder = T("Nouvelle playlist (ex. Jazz dimanche matin)"); inp.maxLength = 40; inp.setAttribute("aria-label", T("Nom de la nouvelle playlist")); inp.value = draft; inp.addEventListener("input", () => { draft = inp.value; });
  const ok = btn("pill cop", T("Créer")); ok.type = "submit"; f.append(inp, ok);
  f.addEventListener("submit", e => { e.preventDefault(); const n = inp.value.trim(); if (!n) { inp.focus(); return; } draft = ""; newCrate(n); showColl(); }); b.appendChild(f);
  if (!C.length) b.appendChild(emptyState({icon: ICON.crate, title: T("Une playlist d'albums, rien qu'à toi"), text: T("Une humeur, un voyage, une soirée… Tu peux l'envoyer à un ami : il reçoit un lien.")}));
  const grid = el("div", "crts"); if (C.length) b.appendChild(grid);
  C.forEach(c => {
    const r = btn("crt", null, () => { openId = c.id; showColl(); }), stk = pile(c);
    const d = el("div"); d.append(el("b", "", c.name), el("span", "", tn(c.items.length, "{n} disque", "{n} disques") + (c.by ? T(" · de {0}", {0: c.by}) : ""))); r.append(stk, d); grid.appendChild(r);
  });
}
/** les premiers disques d'une playlist, empilés */
function pile(c: Crate, cls = "") {
  const stk = el("div", "stk" + cls); if (!c.items.length) stk.appendChild(el("div", "cov empty0"));
  c.items.slice(0, 4).forEach((al, i) => { const x = cover(al as unknown as Album, !!cls); x.style.setProperty("--i", String(i)); stk.appendChild(x); });
  return stk;
}
function drawCrate(b: HTMLElement, c: Crate) {
  b.appendChild(btn("lnk", T("← Mes playlists"), () => { openId = null; showColl(); }));
  light("coll", c.items[0]);
  if (c.items.length) b.appendChild(pile(c, " crhero"));
  b.append(el("h2", "ch2", c.name), el("p", "sh-sub", tn(c.items.length, "{n} disque", "{n} disques") + (c.by ? T(" · sélection de {0}", {0: c.by}) : "")));
  const acts = el("div", "togs");
  const play = btn("pill cop", T("Écouter la playlist"), async () => {
    const list = await Promise.all(c.items.map(x => x.id ? x as unknown as Album : resolve({a: x.a, t: x.t, y: x.year}, -2)));
    const ok = list.filter((x): x is Album => !!x); if (!ok.length) { toast(T("Aucun disque trouvé en écoute")); return; }
    NAV.play(ok[0], {queue: ok.slice(1), ctx: {kind: "crate", ...lbl(tk("Playlist · {0}"), {0: c.name})}});
  });
  let armed = false;
  const del = btn("lnk crt-del", T("Supprimer"), () => { if (!armed) { armed = true; del.textContent = T("Confirmer ?"); return; } const i = crates().indexOf(c); if (i >= 0) crates().splice(i, 1); saveCrates(); openId = null; showColl(); });
  acts.append(play, btn("pill", T("Partager"), () => shareCrate(c))); b.appendChild(acts);
  if (!c.items.length) { b.append(el("p", "empty sm", T("Playlist vide. Sur un disque : bouton « Playlist » → cette playlist.")), del); return; }
  const list = el("div"); b.append(list, del);
  LONG.crate.draw(list, V!, c.items as unknown as Album[], al => {
    const r = el("div", "lrow"), d = el("div"); d.append(el("b", "", al.t), el("span", "", al.a + (al.year ? " · " + al.year : "")));
    r.append(cover(al), d, svgBtn("ib", ICON.x, T("Retirer"), e => { e.stopPropagation(); toggleInCrate(c, al); showColl(); }));
    r.addEventListener("click", () => albumSheet(al)); return r;
  }, c.id);
}
async function shareCrate(c: Crate) {
  const url = crateLink(c), text = T("Ma playlist « {0} » sur Tuneaway", {0: c.name});
  try { if (navigator.share) { await navigator.share({title: c.name, text, url}); return; } } catch (e) { if ((e as DOMException)?.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(url); toast(T("Lien copié")); } catch (e) { prompt(T("Copie ce lien :"), url); }
}
/** bac reçu par lien */
export function importCrate(d: SharedCrate) {
  const root = el("div", "sh-pad");
  root.append(el("h2", "sh-h", d.name), el("div", "kick", T("Playlist partagée") + (d.by ? T(" par {0}", {0: d.by}) : "")), el("p", "sh-sub", tn(d.items.length, "{n} disque", "{n} disques")));
  const g = el("div", "grid3"); root.appendChild(g);
  const resolved: (Album | null)[] = new Array(d.items.length).fill(null);
  d.items.forEach((it, k) => {
    const card = btn("acard", null); card.appendChild(typoSleeve({a: it.a, t: it.t, y: it.year} as never, null as never)); const m = el("div", "am"); m.append(el("b", "", it.t), el("span", "", it.a)); card.appendChild(m); g.appendChild(card);
    resolve({a: it.a, t: it.t, y: it.year}, -3).then(al => { if (!al) return; resolved[k] = {...al, y0: it.year || al.year}; if (al.cover) card.replaceChild(cover(al), card.firstChild!); card.onclick = () => albumSheet(resolved[k]!); });
  });
  const keep = btn("big cop", T("Garder cette playlist"), () => { newCrate(d.name, d.items as unknown as Album[], d.by); closeSheet(); toast(T("Playlist ajoutée à ta collection")); NAV.go("coll"); showColl("crates"); });
  const play = btn("big ghost", T("Écouter"), () => { const ok = resolved.filter((x): x is Album => !!x); if (!ok.length) { toast(T("Les disques chargent encore…")); return; } closeSheet(); NAV.play(ok[0], {queue: ok.slice(1), ctx: {kind: "crate", ...lbl(tk("Playlist · {0}"), {0: d.name})}}); });
  root.append(keep, play); openSheet(root, {tall: true});
}

/* ---------- réglages ---------- */
export async function doExport() {
  const data = exportData(), n = Object.keys(data.data).length;
  const blob = new Blob([JSON.stringify(data)], {type: "application/json"});
  await shareFile(blob, "tuneaway-sauvegarde-" + data.at.slice(0, 10) + ".json", "application/json", T("Sauvegarde Tuneaway"));
  toast(T("Sauvegarde prête · {0} éléments", {0: n}));
}
export function askImport(text: string) {
  let x: unknown; try { x = JSON.parse(text); } catch (e) { toast(T("Ce fichier n'est pas lisible")); return; }
  const c = checkBackup(x); if (!c.ok) { toast(c.why); return; }
  const on = String((x as {at?: string}).at || "").slice(0, 10), at = isFinite(+new Date(on)) ? on : "";
  const root = el("div", "sh-pad");
  root.append(el("h2", "sh-h", T("Remplacer tes données ?")),
    el("p", "sh-sub", (at ? T("Sauvegarde du {0}", {0: fmtDate(at)}) : T("Sauvegarde")) + " · " + T("{0} éléments. Les données actuelles de ce téléphone seront remplacées (pense à exporter d'abord si besoin).", {0: c.keys.length})));
  root.append(btn("big cop", T("Remplacer et recharger"), () => { try { importData(x); toast(T("Sauvegarde importée")); setTimeout(() => location.reload(), 600); } catch (e) { toast((e as Error).message); } }), btn("big ghost", T("Annuler"), () => closeSheet()));
  openSheet(root, {closeButton: true});
}
export const collKey = (al: Album) => akey(al);
