/* =====================================================================
   ÉCRAN SHOP : le vinyle physique, côté auditeur.
   · Accueil en sous-onglets : Comparer (recherche, disque sur la platine) · Wishlist (prix visé) · Collection (mes vinyles).
   · Fiche vinyle d'un disque :
     – « Meilleur prix Discogs » en haut (édition la moins chère parmi celles vérifiées ; + frais de port selon le vendeur),
     – éditions et pressages Discogs par catégorie ; toucher une édition = sa fiche (étiquettes de pressage, note et
       communauté Discogs, prix) et « Je l'ai » / « Wishlist » pour CETTE édition,
     – enseignes filtrables Neuf / Occasion / Disquaire (elles ne publient pas leurs prix : Tuneaway ouvre leur recherche).
   · « Data provided by Discogs » partout où un prix Discogs apparaît ; jamais de « prix conseillé ».
   (Moteur Discogs : services/discogs.ts)
   ===================================================================== */
import "./shop.css";
import {el, btn, svgBtn, link, outArrow, ICON, cover, toast, eur, sec, openSheet, closeSheet, infoNote, emptyState} from "../../core/dom";
import {searchAlbumsAny, resolveItem, findAny, appleCover, appleArtistCover, bareTitle} from "../../services/data";
import {amazonTag, amazonUrl, shopAff} from "../money/money";
import {mbAlbum} from "../../services/liner";
import {versions, price, priceCached, release, classify, byBarcode, searchEditions, otherFormats, pressedCached, sellUrl, shopTerm, CAT, SHOPS, SHOP_KIND, type ClassedEdition, type Cat, type ShopKind, type Price, type BarcodeHit} from "../../services/discogs";
import {eanOk, digits, startCamera, type CameraScan, type CamError, releaseCamera} from "./scanner";
import {isOwned, toggleOwned, isWanted, toggleWanted, wanted, owned, setTarget, onChange, akey, SET, saveSet, side, hearts, viewed, markViewed, recent,
  ownedEntry, wantedEntry, editionOf, setOwnedEdition, setWantedEdition, patchWanted, setCover, crateLink, type VinylEdition, type Wanted} from "../../core/store";
import {checkAlerts, unseenAlerts, markAlertsSeen} from "./alerts";
import {shelfItems, shelfValue, missing, refreshShelf} from "./shelf";
import {P} from "../platine/player";
import {albumSheet} from "../../shared/ui-common";
import {poster, foot, round, COP, text, clip, jpg, shareFile, drawable, loadPic, INK, MUT, FILL} from "../../shared/poster";
import {ukey, slow} from "../../core/util";
import {kinds, nextToAsk, cheapest, traits, flat, place, type Kind, type Offer} from "./offers";
import {dayShelf} from "./rayon";
import type {CurItem} from "../discovery/types";
import {NAV} from "../../app/nav";
import {light} from "../../app/aura";
import {hear} from "../../shared/hear";
import {findSound} from "../../shared/sound";
import type {Album} from "../../core/types";
import {t as T, tk, tn, lbl, fmtNum} from "../../i18n/i18n";
import {dgsLink, dgsAdd} from "../../services/discogs-user";
import {importSheet} from "./ui-import";
import {namedArtists, type WebFound} from "../artist/find";

const MOCK = typeof location !== "undefined" && new URLSearchParams(location.search).has("mock");
const searchAny = searchAlbumsAny as unknown as (q: string) => Promise<Album[]>;
/** attente après la dernière frappe avant de chercher */
export const SEARCH_DEBOUNCE_MS = 380;
/** éditions affichées par sorte ; prix demandés tout seuls, et en plus quand on ouvre une sorte */
export const ROWS_PER_CAT = 8, KIND_PRICED = 3, MAX_PRICED = 8;
/** sous-onglets de l'accueil (mémorisés dans les réglages ph17:set) */
export const TABS: [string, string][] = [["compare", tk("Comparer")], ["scan", tk("Scanner")], ["wish", tk("Wishlist")], ["coll", tk("Collection")]];
const CAT_NAME = (c: Cat) => T((CAT.find(x => x[0] === c) || ["", ""])[1]);
/** conditions de l'API Discogs : « Data provided by Discogs. » à côté des données, en lien vers la page Discogs qui les porte */
const DGS_ATTR = "Data provided by Discogs";
const dgsAttrLink = (href: string, dot = true) => link("dgsattr", DGS_ATTR + (dot ? "." : ""), href);
/** texte traduit qui finit par « Data provided by Discogs » : le début en texte, la mention en lien */
const withDgsLink = (box: HTMLElement, txt: string, href: string) => {
  const i = txt.lastIndexOf(DGS_ATTR);
  box.append(document.createTextNode(i >= 0 ? txt.slice(0, i) : txt + " "), dgsAttrLink(href, i < 0 || txt.slice(i + DGS_ATTR.length).startsWith(".")));
  return box;
};

let V: HTMLElement | null = null, curAl: Album | null = null;
/** première vérification des alertes, un peu après l'ouverture (laisse l'app démarrer tranquillement) */
export const ALERT_FIRST_CHECK_MS = 6000;
export function mountShop(view: HTMLElement) {
  V = view;
  onChange(w => { if (w === "vinyl" && NAV.view() === "shop" && !curAl) { const y = view.scrollTop; renderShop(); view.scrollTop = y; } });
  setTimeout(() => runChecks(false), ALERT_FIRST_CHECK_MS);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") runChecks(false); });
  updateBadges();
}
/** vérifie les alertes de la wishlist ; prévient (petit message + pastille sur l'onglet Shop) s'il y en a de nouvelles */
export async function runChecks(force: boolean) {
  let hits: Awaited<ReturnType<typeof checkAlerts>> = [];
  try { hits = await checkAlerts(force); } catch (e) { hits = []; }
  updateBadges();
  if (hits.length) {
    const first = unseenAlerts()[0];
    toast(hits.length > 1 ? T("{0} alertes dans ta wishlist vinyle", {0: hits.length}) : first ? alertText(first) : T("Alerte dans ta wishlist vinyle"));
  }
  if (NAV.view() === "shop" && !curAl && tabNow() === "wish") renderShop();
  return hits;
}
const alertText = (it: Wanted) => it.hit!.kind === "price" ? T("Alerte : {0} dès {1}", {0: it.t, 1: eur(it.hit!.low!)}) + (it.target ? T(" (prix visé {0})", {0: eur(it.target)}) : "") : T("Remis en vente : {0}", {0: it.t}) + (it.hit!.low != null ? T(" dès {0}", {0: eur(it.hit!.low)}) : "");
/** pastille sur l'onglet Shop (alertes non vues) */
function updateBadges() {
  const n = unseenAlerts().length, tab = document.querySelector<HTMLElement>('#tabs button[data-v="shop"]'); if (!tab) return;
  let dot = tab.querySelector<HTMLElement>(".tabdot");
  if (!n) { dot?.remove(); return; }
  if (!dot) { dot = el("i", "tabdot"); tab.appendChild(dot); }
  dot.textContent = String(n); dot.setAttribute("aria-label", tn(n, "{n} alerte", "{n} alertes"));
}
/** ouvre le Shop (al = un disque → sa fiche vinyle ; null → accueil ; rien → reste où on était) */
export function showShop(al?: Album | null) { if (al) markViewed(al); if (al !== undefined) curAl = al; if (curAl) renderAlbum(curAl); else renderShop(); }
/** une fiche vinyle est ouverte dans le Shop (bouton « retour » du téléphone) */
export const shopDeep = () => !!curAl;
export const shopKey = (al: Album) => akey(al);

const row2 = (b: string, s: string) => { const d = el("div"); d.append(el("b", "", b), el("span", "", s)); return d; };
/** « 1982 · Japon · Moon · MOON-28008 » */
export const editionLine = (e: Pick<VinylEdition, "y" | "c" | "label" | "catno">) => [e.y ? String(e.y) : "", e.c, e.label, String(e.catno || "").split(",")[0].trim()].filter(Boolean).join(" · ");
const tabNow = () => (TABS.some(t => t[0] === SET.shopTab) ? SET.shopTab : "compare") as string;

/* ---------- accueil : sous-onglets ---------- */
function renderShop() {
  if (!V) return;
  const view = V; curAl = null; view.textContent = ""; light("shop", null);
  const h = el("header", "vhead"), t = el("div"); t.append(el("h1", "", T("Shop"))); h.appendChild(t); view.appendChild(h);
  const bar = el("div", "shtabs seg"); bar.setAttribute("role", "tablist"); view.appendChild(bar);
  const body = el("div", "shbody"); view.appendChild(body);
  const counts: Record<string, number> = {wish: wanted().length, coll: owned().length};
  const draw = () => {
    bar.textContent = ""; const cur = tabNow(); if (cur !== "scan") releaseCamera();
    TABS.forEach(([id, name]) => {
      const b = btn("shtab" + (id === cur ? " on" : ""), null, () => { SET.shopTab = id; saveSet(); draw(); });
      b.setAttribute("role", "tab"); b.setAttribute("aria-selected", String(id === cur));
      b.append(T(name)); if (counts[id]) b.appendChild(el("i", "", String(counts[id])));
      if (id === "wish" && unseenAlerts().length) b.classList.add("alert");
      bar.appendChild(b);
    });
    body.textContent = "";
    if (cur === "wish") drawWish(body); else if (cur === "coll") drawColl(body); else if (cur === "scan") drawScan(body); else drawCompare(body);
  };
  draw();
}
/** dernière recherche : gardée quand on ouvre un disque ou un autre onglet (avant, il fallait tout retaper) */
let LAST: {q: string; list: Album[] | null; top: number; web?: WebFound | null} = {q: "", list: null, top: 0};
const findAll = (q: string) => (findAny as unknown as (q: string) => Promise<WebFound>)(q);
function drawCompare(body: HTMLElement) {
  const s = el("label", "search"); s.innerHTML = ICON.search;
  const inp = el("input"); inp.type = "search"; inp.placeholder = T("Artiste ou album…"); inp.enterKeyHint = "search"; inp.autocomplete = "off"; inp.setAttribute("aria-label", T("Chercher un disque"));
  const wipe = svgBtn("search-x", ICON.x, T("Effacer"), e => { e.preventDefault(); inp.value = ""; inp.dispatchEvent(new Event("input")); inp.focus(); });
  s.append(inp, wipe); body.appendChild(s);
  const res = el("div", "shopres"); body.appendChild(res);
  /* comme dans la recherche de l'Atlas : les artistes, les albums, puis les titres (toucher un titre = le vinyle de son album) */
  const keepTop = () => { LAST.top = V ? V.scrollTop : 0; };
  const show = (list: Album[] | null, web: WebFound | null) => {
    res.textContent = ""; const arts = web ? namedArtists(web.artists, LAST.q).slice(0, 4) : [], songs = web ? web.tracks : [];
    if (!arts.length && !songs.length && !(list && list.length)) { res.appendChild(el("p", "muted", list ? T("Rien trouvé.") : T("Recherche…"))); return; }
    if (arts.length) res.appendChild(sec("", T("Artistes")));
    arts.forEach(a => { const r = btn("lrow art", null, () => NAV.artist(a.n, {am: a.am, shop: true})); if (a.pic) { const im = el("img", "art-pic") as HTMLImageElement; im.alt = ""; im.loading = "lazy"; im.referrerPolicy = "no-referrer"; im.src = a.pic; r.appendChild(im); } else r.appendChild(cover({t: a.n, a: a.n} as Album)); r.appendChild(row2(a.n, T("Artiste"))); res.appendChild(r); });
    if (list && list.length) { res.appendChild(sec("", T("Albums"))); list.slice(0, 12).forEach(al => { const r = btn("lrow", null, () => { keepTop(); showShop(al); }); r.append(cover(al), row2(al.t, al.a + (al.year ? " · " + al.year : ""))); res.appendChild(playRow(r, al)); }); }
    else if (!list) res.appendChild(el("p", "muted", T("Recherche…")));
    if (songs.length) { res.appendChild(sec("", T("Titres"))); songs.forEach(x => { const r = btn("lrow", null, () => { keepTop(); showShop(x.al); }); r.append(cover(x.al), row2(x.t, x.a + " · " + x.al.t)); res.appendChild(r); }); }
  };
  let tm: ReturnType<typeof setTimeout> | undefined, tok = 0;
  inp.addEventListener("input", () => {
    clearTimeout(tm);
    tm = setTimeout(async () => {
      const q = inp.value.trim(), my = ++tok; res.textContent = ""; LAST = {q, list: null, top: 0}; if (q.length < 2) return;
      res.appendChild(el("p", "muted", T("Recherche…")));
      let web: WebFound | null = null, list: Album[] | null = null;
      const w = findAll(q).then(d => { web = d; if (my !== tok) return; if (LAST.q === q) LAST.web = d; if (d.artists.length || d.tracks.length) show(list, d); }, () => {});
      try { list = await searchAny(q); } catch (e) { await w; if (my !== tok) return; list = web ? (web as WebFound).albums : null; if (!list) { res.replaceChildren(el("p", "muted", T("Recherche impossible pour l'instant (réseau ?)."))); return; } }
      if (my !== tok) return; if (LAST.q === q && list.length) LAST.list = list; show(list, web);
    }, SEARCH_DEBOUNCE_MS);
  });
  inp.addEventListener("keydown", e => { if (e.key === "Enter") inp.blur(); });
  /* raccourcis tirés de TES listes (rien d'inventé) : masqués pendant une recherche */
  const quick = el("div", "shop-quick"); body.appendChild(quick);
  const mode = () => { quick.hidden = inp.value.trim().length >= 2; wipe.hidden = !inp.value; };
  inp.addEventListener("input", mode);
  if (LAST.list) { inp.value = LAST.q; show(LAST.list, LAST.web || null); }
  mode();
  if (P.al) {
    const al = P.al as Album;
    quick.appendChild(sec("", T("Sur la platine")));
    const r = btn("lrow big", null, () => showShop(al)); r.append(cover(al), row2(al.t, al.a + " · " + T("éditions et prix"))); quick.appendChild(r);
  }
  const shelf = (title: string, list: Album[]) => {
    if (!list.length) return;
    quick.appendChild(sec("", title, list.length));
    const row = el("div", "qrow");
    list.slice(0, 12).forEach(al => { const c = btn("acard", null, () => showShop(al)); c.append(cover(al), row2(al.t, al.a)); c.lastElementChild!.className = "am"; row.appendChild(c); });
    quick.appendChild(row);
  };
  const seen = new Set<string>(), uniq = (l: Album[]) => l.filter(al => { const k = akey(al); if (seen.has(k)) return false; seen.add(k); return true; });
  if (P.al) seen.add(akey(P.al as Album));
  shelf(T("Vus récemment"), uniq(viewed() as unknown as Album[]));
  shelf(T("Écoutés récemment"), uniq(recent(12).map(e => ({id: e.id, t: e.al, a: e.a, cover: e.cover, y0: e.y, year: e.y, src: e.src, sc: e.sc} as unknown as Album))));
  shelf(T("Mis de côté"), uniq(side() as unknown as Album[]));
  shelf(T("Tes coups de cœur"), uniq(hearts() as unknown as Album[]));
  /* « rayon du jour » : six disques de six pays, les mêmes toute la journée ; jamais d'accueil vide */
  const day = dayShelf(new Date(), 7), wall = el("div", "daywall"); quick.append(sec("", T("Le rayon du jour")), wall);
  day.forEach((al, i) => { const c = btn("acard", null, () => showShop({...al, y0: al.year} as Album)); c.append(cover(al, !i), row2(al.t, al.a + " · " + al.year)); c.lastElementChild!.className = "am"; wall.appendChild(c); });
  if (!P.al && !curAl && day[0]) light("shop", day[0]);
  if (LAST.list && LAST.top && V) V.scrollTop = LAST.top;
}
/* icône code-barres (traits fins, comme les autres icônes) */
const CAM_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 8v8M10 8v8M13 8v8M16 8v8"/></svg>';
/* ---------- Scanner : code-barres (caméra ou saisie) → l'édition exacte, « déjà à toi ? », prix, prix en rayon ---------- */
function drawScan(body: HTMLElement) {
  body.appendChild(infoNote(T("En magasin : scanne le code-barres au dos du disque."), T("En magasin : scanne le code-barres au dos du disque (ou tape ses chiffres). Tuneaway retrouve l'édition exacte sur Discogs, te dit si tu l'as déjà et compare avec le prix en rayon.")));
  const cam = btn("big cop scan-cam", null, () => openCamera(code => { inp.value = code; lookup(code, out); }));
  cam.innerHTML = CAM_ICON + "<span>" + T("Scanner avec la caméra") + "</span>"; body.appendChild(cam);
  const form = el("form", "scan-form"); form.setAttribute("action", "#");
  const inp = el("input", "scan-in"); inp.type = "text"; inp.inputMode = "numeric"; inp.autocomplete = "off"; inp.enterKeyHint = "search"; inp.placeholder = T("Code-barres (EAN, 13 chiffres)"); inp.setAttribute("aria-label", T("Code-barres"));
  const go = btn("pill", T("Chercher")); go.type = "submit";
  form.append(inp, go); body.appendChild(form);
  const out = el("div", "scanres"); body.appendChild(out);
  form.addEventListener("submit", e => { e.preventDefault(); inp.blur(); lookup(inp.value, out); });
}
/** feuille caméra : vise le code-barres ; se ferme toute seule quand un code est lu */
function openCamera(onCode: (code: string) => void) {
  const root = el("div", "sh-pad camsheet");
  root.append(el("h2", "sh-h", T("Vise le code-barres")));
  const frame = el("div", "camframe"), video = el("video") as HTMLVideoElement; video.setAttribute("playsinline", ""); video.muted = true;
  frame.append(video, el("i", "camaim")); root.appendChild(frame);
  const st = el("p", "camst", T("J'ouvre la caméra…")); root.appendChild(st);
  root.appendChild(el("p", "fine", T("L'image reste sur ton téléphone : rien n'est envoyé. Le code est ensuite cherché sur Discogs.")));
  let scan: CameraScan | null = null, closed = false;
  const msg: Record<CamError, string> = {
    unsupported: T("La caméra n'est pas disponible ici. Tape le code-barres à la place."),
    denied: T("Accès à la caméra refusé. Tu peux l'autoriser dans Réglages › Safari › Caméra, ou taper le code-barres."),
    failed: T("La caméra n'a pas pu démarrer. Tape le code-barres à la place.")
  };
  openSheet(root, {tall: true, closeButton: true, onClose: () => { closed = true; scan?.stop(); }});
  startCamera(video, code => { if (closed) return; closeSheet(); onCode(code); }, e => { st.textContent = msg[e]; st.classList.add("err"); })
    .then(s => { scan = s; if (closed) s.stop(); else if (!st.classList.contains("err")) st.textContent = T("Tiens le disque à 15–20 cm, code-barres à l'horizontale."); });
}
/** cherche un code-barres sur Discogs et affiche le résultat */
async function lookup(raw: string, out: HTMLElement) {
  const code = digits(raw); out.textContent = "";
  if (!eanOk(code)) { out.appendChild(el("p", "muted", code ? T("Ce code-barres ne semble pas valide (vérifie les chiffres).") : T("Tape les chiffres sous le code-barres."))); return; }
  out.appendChild(el("p", "muted", T("Je cherche le {0} sur Discogs…", {0: code})));
  let hits: BarcodeHit[] = [];
  try { hits = await byBarcode(code); }
  catch (e) { out.textContent = ""; out.append(el("p", "muted", T("Discogs ne répond pas pour l'instant.")), link("srcbtn", T("Chercher ce code sur Discogs ↗"), "https://www.discogs.com/search/?q=" + code + "&type=release")); return; }
  if (!out.isConnected) return;
  out.textContent = "";
  if (!hits.length) { out.append(el("p", "muted", T("Aucun disque Discogs ne porte ce code-barres.")), link("srcbtn", T("Chercher sur Discogs ↗"), "https://www.discogs.com/search/?q=" + code + "&type=release")); return; }
  const card = el("div", "scancard"); out.appendChild(card);
  const others = el("div", "scanothers"); out.appendChild(others);
  drawHit(card, hits[0]);
  if (hits.length > 1) {
    others.appendChild(el("p", "fine", T("{0} éditions portent ce code-barres :", {0: hits.length})));
    hits.slice(0, 6).forEach(h => {
      const r = btn("lrow", null, () => { drawHit(card, h); card.scrollIntoView({block: "start", behavior: "smooth"}); });
      r.append(row2((h.y || "?") + " · " + (h.c || "?"), h.formats.join(", ") + (h.labels.length ? " · " + h.labels[0] : ""))); others.appendChild(r);
    });
  }
}
/** carte d'une édition scannée */
function drawHit(card: HTMLElement, h: BarcodeHit) {
  card.textContent = "";
  const al: Album = {t: h.t, a: h.a, year: h.y, cover: h.thumb};
  const ed: VinylEdition = {id: h.id, y: h.y, c: h.c, label: h.labels[0] || "", catno: h.catno, fmt: h.formats.join(", "), tags: []};
  const top = el("div", "sh-album"); top.appendChild(cover(al, true));
  const m = el("div"); m.append(el("h2", "", h.t || T("Sans titre")), el("p", "", h.a), el("p", "edl", editionLine(ed)));
  if (!h.vinyl) m.appendChild(el("p", "warn", T("Attention : ce code correspond à un {0}, pas à un vinyle.", {0: h.formats[0] || T("autre format")})));
  top.appendChild(m); card.appendChild(top);
  /* déjà à toi ? */
  const status = el("p", "scanst"); card.appendChild(status);
  const drawStatus = () => {
    const oe = editionOf(ownedEntry(al)), we = editionOf(wantedEntry(al));
    status.className = "scanst";
    if (isOwned(al)) { status.classList.add("own"); status.textContent = oe && oe.id === h.id ? T("✓ Tu l'as déjà — cette édition exacte") : T("✓ Tu as déjà ce disque") + (oe ? T(" (autre édition : {0})", {0: editionLine(oe)}) : T(" (édition non précisée)")); }
    else if (isWanted(al)) { status.classList.add("want"); status.textContent = T("★ Dans ta wishlist") + (we ? (we.id === h.id ? T(" — c'est l'édition que tu cherches") : T(" (tu cherches : {0})", {0: editionLine(we)})) : ""); }
    else status.textContent = T("Pas encore dans tes vinyles");
  };
  drawStatus();
  /* prix Discogs et prix en rayon */
  const pr = el("div", "edprice"); pr.appendChild(el("span", "kick", T("Prix Discogs"))); pr.appendChild(el("b", "wait")); card.appendChild(pr);
  const rayon = el("div", "rayon"), ri = el("input", "tgt"); ri.type = "number"; ri.inputMode = "decimal"; ri.step = "0.5"; ri.min = "0"; ri.placeholder = T("Prix en rayon €"); ri.setAttribute("aria-label", T("Prix en rayon"));
  const rv = el("p", "rayv"); rayon.append(el("span", "", T("Prix en rayon")), ri); card.append(rayon, rv);
  let low: number | null = null;
  const compare = () => {
    const x = parseFloat(ri.value); rv.textContent = ""; rv.className = "rayv";
    if (!(x > 0)) return;
    if (low == null) { rv.textContent = T("Pas de prix Discogs pour comparer."); return; }
    const d = Math.round((x - low) * 100) / 100;
    rv.textContent = d === 0 ? T("Même prix que le moins cher sur Discogs (hors port).") : (d < 0 ? T("{0} de moins que le moins cher sur Discogs (hors port).", {0: eur(Math.abs(d))}) : T("{0} de plus que le moins cher sur Discogs (hors port).", {0: eur(Math.abs(d))}));
    rv.classList.add(d <= 0 ? "lo" : "hi");
  };
  ri.addEventListener("input", compare);
  price(h.id).then(p => {
    if (!pr.isConnected) return;
    const has = p.low != null && p.n > 0; low = has ? p.low : null;
    pr.textContent = "";
    pr.append(el("span", "kick", T("Prix Discogs · cette édition")), el("b", "", has ? T("dès {0}", {0: eur(p.low!)}) : p.blocked ? T("Vente bloquée") : T("Aucune en vente")),
      withDgsLink(el("span"), (has ? T("{0} en vente · + frais de port selon le vendeur · ", {0: p.n}) : "") + T("Data provided by Discogs"), sellUrl(h.id)));
    compare();
  }, () => { pr.textContent = ""; pr.append(el("span", "kick", T("Prix Discogs")), el("b", "", T("Indisponible")), el("span", "", T("Discogs ne répond pas pour l'instant"))); });
  /* actions */
  const acts = el("div", "edacts"); card.appendChild(acts);
  const listen = btn("big cop", null, async () => {
    listen.disabled = true; listen.lastChild!.textContent = T("Je cherche l'album…");
    const found = await findSound(al);
    listen.disabled = false; listen.lastChild!.textContent = T("Écouter sur la platine");
    if (!found) { toast(T("Pas trouvé en écoute pour l'instant")); return; }
    NAV.play(found, {ctx: {kind: "shop", ...lbl(tk("Scanné en magasin"))}});
  });
  listen.innerHTML = ICON.vinyl + "<span>" + T("Écouter sur la platine") + "</span>";
  const mine = btn("big ghost", T("Je l'ai — cette édition"), () => { setOwnedEdition(al, ed); toast(T("Ajouté à tes vinyles : {0}", {0: editionLine(ed)})); drawStatus(); });
  const wish = btn("big ghost", T("Wishlist — cette édition"), () => { setWantedEdition(al, ed); toast(T("Ajouté à ta wishlist : {0}", {0: editionLine(ed)})); drawStatus(); });
  acts.append(listen, mine, wish, btn("lnk", T("Toutes les éditions et les enseignes ›"), () => showShop(al)));
  card.appendChild(link("srcbtn", T("Voir cette édition sur Discogs ↗"), "https://www.discogs.com/release/" + h.id));
}

/** « il y a 5 min », « il y a 3 h », « il y a 2 j » */
export const ago = (t: number, now = Date.now()) => { const m = Math.max(0, Math.round((now - t) / 60000)); return m < 1 ? T("à l'instant") : m < 60 ? T("il y a {0} min", {0: m}) : m < 1440 ? T("il y a {0} h", {0: Math.round(m / 60)}) : T("il y a {0} j", {0: Math.round(m / 1440)}); };
/* ---------- recherche dans la wishlist et la collection : d'abord les siens, puis de quoi en ajouter d'un geste ---------- */
const LISTQ: Record<string, {q: string; found: Album[] | null}> = {wish: {q: "", found: null}, coll: {q: "", found: null}};
const hit = (al: Pick<Album, "a" | "t">, q: string) => { const k = ukey(q); return !k || ukey(al.t + al.a).includes(k) || ukey(al.a + al.t).includes(k); };
function listSearch(body: HTMLElement, tab: "wish" | "coll", mine: () => Album[], draw: (box: HTMLElement, q: string) => void) {
  const S = LISTQ[tab], s = el("label", "search"); s.innerHTML = ICON.search;
  const inp = el("input"); inp.type = "search"; inp.placeholder = T("Artiste ou album…"); inp.enterKeyHint = "search"; inp.autocomplete = "off"; inp.setAttribute("aria-label", T("Chercher un disque")); inp.value = S.q;
  const wipe = svgBtn("search-x", ICON.x, T("Effacer"), e => { e.preventDefault(); inp.value = ""; inp.dispatchEvent(new Event("input")); inp.focus(); });
  s.append(inp, wipe); body.appendChild(s);
  const imp = btn("big ghost", null, () => importSheet(tab)); imp.innerHTML = ICON.plus + "<span>" + T("Importer une liste") + "</span>";
  const two = el("div", "shop-two"); two.appendChild(imp); body.appendChild(two);
  if (tab === "wish" && wanted().length) { const share = btn("big ghost wshare", null, () => shareWishSheet()); share.innerHTML = ICON.share + "<span>" + T("Partager ma wishlist") + "</span>"; two.appendChild(share); two.classList.add("pair"); }
  const box = el("div"), more = el("div", "shopres"); body.append(box, more);
  const showFound = () => {
    more.textContent = ""; if (!S.found) return;
    const have = new Set(mine().map(x => akey(x))), L = S.found.filter(al => !have.has(akey(al)));
    if (!L.length) return; more.appendChild(sec("", T("Ajouter")));
    L.slice(0, 10).forEach(al => {
      const r = btn("lrow", null, () => showShop(al)); r.append(cover(al), row2(al.t, al.a + (al.year ? " · " + al.year : "")));
      const w = el("div", "lplay"), b = svgBtn("rb addb", ICON.plus, tab === "wish" ? T("Ajouter {0} à ma wishlist", {0: al.t}) : T("Ajouter {0} à mes vinyles", {0: al.t}), () => { if (tab === "wish") toggleWanted(al); else toggleOwned(al); toast(tab === "wish" ? T("Ajouté à ta wishlist vinyle") : T("Ajouté à tes vinyles")); });
      w.append(r, b); more.appendChild(w);
    });
  };
  const paint = () => { box.textContent = ""; two.hidden = !!S.q; wipe.hidden = !inp.value; draw(box, S.q); showFound(); };
  let tm: ReturnType<typeof setTimeout> | undefined, tok = 0;
  inp.addEventListener("input", () => {
    S.q = inp.value.trim(); S.found = null; clearTimeout(tm); const my = ++tok; paint(); if (S.q.length < 2) return;
    tm = setTimeout(async () => { const q = S.q; try { const L = await searchAny(q); if (my !== tok || S.q !== q) return; S.found = L; if (more.isConnected) showFound(); } catch (e) { if (my === tok) more.replaceChildren(el("p", "muted", T("Recherche impossible pour l'instant (réseau ?)."))); } }, SEARCH_DEBOUNCE_MS);
  });
  inp.addEventListener("keydown", e => { if (e.key === "Enter") inp.blur(); });
  paint();
}
function drawWish(body: HTMLElement) { listSearch(body, "wish", () => wanted() as unknown as Album[], wishRows); }
function wishRows(body: HTMLElement, q: string) {
  const W = wanted().filter(x => hit(x, q));
  if (!W.length) { if (!q) body.appendChild(emptyState({cls: "shop-empty", icon: ICON.heart, title: T("Ta wishlist est vide"), text: T("Cherche un disque ou importe ta liste.")})); return; }
  if (!q) {
    const head = el("div", "whead");
    head.appendChild(el("p", "fine", T("Alertes vérifiées à chaque ouverture de l'app (prix Discogs de l'édition choisie, moins de 6 h, hors port). Pas de notification quand l'app est fermée.")));
    const now = btn("pill", T("Vérifier maintenant"), async () => { now.disabled = true; now.textContent = T("Vérification…"); await runChecks(true); if (now.isConnected) { now.disabled = false; now.textContent = T("Vérifier maintenant"); } });
    head.appendChild(now); body.appendChild(head);
  }
  W.forEach(it => {
    const al = it as unknown as Album, ed = editionOf(it), alert = it.hit, last = it.last;
    const r = el("div", "wrow" + (alert && !alert.seen ? " alert" : "")), c = myCover(al, true), d = row2(al.t, al.a + (ed ? " · " + editionLine(ed) : ""));
    const ti = el("input", "tgt"); ti.type = "number"; ti.inputMode = "decimal"; ti.step = "0.5"; ti.min = "0"; ti.placeholder = T("Prix visé €"); ti.setAttribute("aria-label", T("Prix visé"));
    if (it.target) ti.value = String(it.target);
    ti.addEventListener("change", () => setTarget(al, parseFloat(ti.value)));
    c.addEventListener("click", () => showShop(al)); d.addEventListener("click", () => showShop(al));
    r.append(c, d, ti); body.appendChild(r);
    /* ligne d'état : alerte, dernier prix vu, « prévenir si remis en vente » — ou choisir l'édition */
    const st = el("div", "wstate");
    const pr = pressedCached(al.a, al.t);
    if (pr && !pr.vinyl && pr.formats.length) st.appendChild(el("span", "wchip", noVinylText(pr.formats)));
    else if (!ed) st.appendChild(btn("lnk", T("Choisis l'édition pour activer les alertes ›"), () => showShop(al)));
    else {
      if (alert) st.appendChild(el("span", "wchip " + alert.kind, alert.kind === "price" ? T("Sous ton prix visé") + (alert.seen ? "" : T(" · nouveau")) : T("De nouveau en vente") + (alert.seen ? "" : T(" · nouveau"))));
      /* prix Discogs de moins de 6 h seulement (conditions Discogs) : plus vieux, on n'affiche plus le montant */
      const pc = priceCached(ed.id);
      st.appendChild(el("span", "wprice", pc ? (pc.low != null && pc.n > 0 ? T("dès {0} · {1} en vente", {0: eur(pc.low), 1: pc.n}) : T("aucune en vente")) : last ? T("prix à revérifier") : T("prix pas encore vérifié")));
      const rs = btn("wrs" + (it.restock ? " on" : ""), it.restock ? T("✓ Prévenir si remis en vente") : T("Prévenir si remis en vente"), () => {
        const on = !it.restock; patchWanted(it, {restock: on}, true); rs.classList.toggle("on", on); rs.textContent = on ? T("✓ Prévenir si remis en vente") : T("Prévenir si remis en vente");
      });
      st.appendChild(rs);
    }
    body.appendChild(st);
  });
  body.appendChild(withDgsLink(el("p", "attr"), T("Prix : Data provided by Discogs."), "https://www.discogs.com/"));
  /* elles sont affichées : elles ne sont plus « nouvelles » (l'étiquette reste jusqu'au prochain affichage) */
  markAlertsSeen(); updateBadges();
}
/* ---------- partager ma wishlist : une image (carte) ou un lien (reçu comme un bac) ---------- */
function shareWishSheet() {
  const W = wanted(), who = SET.name || "";
  const root = el("div", "sh-pad");
  root.append(el("h2", "sh-h", T("Partager ma wishlist")));
  /* l'image est dessinée tout de suite et montrée : l'iPhone n'ouvre le partage que juste après un appui, sans attendre des pochettes */
  const im = new Image(); im.className = "wishimg"; im.alt = T("Wishlist vinyle"); let blob: Blob | null = null;
  const go = btn("big cop", T("Partager l'image"), async () => { if (blob) await shareFile(blob, "wishlist-tuneaway.jpg", "image/jpeg", T("Ma wishlist vinyle sur Tuneaway")); }) as HTMLButtonElement; go.disabled = true;
  const wait = el("p", "sh-sub", T("Je prépare l'image avec tes pochettes…"));
  /* une pochette manque → l'appli réessaie seule, sans bouton (choix de Tao) ; si elle ne vient vraiment pas, c'est écrit */
  const prepare = async (left = 5): Promise<void> => {
    const {blob: b, miss} = await wishPNG().catch(() => ({blob: null, miss: 1}));
    if (b) { blob = b; const u = URL.createObjectURL(b); im.src = u; setTimeout(() => URL.revokeObjectURL(u), 120000); go.before(im); go.disabled = false; }
    if (b && !miss) return wait.remove();
    wait.textContent = blob && left ? tn(miss, "Je cherche encore {n} pochette…", "Je cherche encore {n} pochettes…") : blob ? tn(miss, "{n} pochette n'a pas pu charger.", "{n} pochettes n'ont pas pu charger.") : T("Image impossible à préparer pour l'instant.");
    if (left) { await new Promise(r => setTimeout(r, 2500 + 1500 * (5 - left))); if (root.isConnected) return prepare(left - 1); }
  };
  root.append(wait, go,
    btn("big ghost", T("Partager le lien"), async () => {
      const url = crateLink({name: who ? T("Wishlist vinyle de {0}", {0: who}) : T("Wishlist vinyle"), by: who, items: W.slice(0, 40)});
      try { if (navigator.share) { await navigator.share({title: T("Ma wishlist vinyle"), url}); return; } } catch (e) { if ((e as DOMException)?.name === "AbortError") return; }
      try { await navigator.clipboard.writeText(url); toast(T("Lien copié")); } catch (e) { prompt(T("Copie ce lien :"), url); }
    }));
  void prepare();
  root.appendChild(el("p", "fine", T("Ni ton historique ni tes prix visés ne sont envoyés : seulement les titres, les artistes et les éditions recherchées.")));
  openSheet(root, {closeButton: true});
}
/* ---------- disques sans pochette affichable (scan, Discogs) : celle du même disque chez Apple, trois recherches à la fois ---------- */
const COVERS = new Map<string, Promise<string | null>>(), lanes: Promise<unknown>[] = [Promise.resolve(), Promise.resolve(), Promise.resolve()]; let lane = 0;
/** pochette déjà retrouvée sur ce téléphone (gardée 90 jours, copie effaçable) */
const coverKept = (k: string): string | null => { try { const c = JSON.parse(localStorage.getItem("ph17cov:" + k) || "null"); return c && Date.now() - c.at < 90 * 864e5 && drawable(c.v) ? c.v as string : null; } catch (e) { return null; } };
/** la première réponse utile ; null seulement quand personne n'a rien */
export const firstOf = (L: Promise<string | null>[]) => new Promise<string | null>(res => { let n = L.length; L.forEach(p => p.catch(() => null).then(v => { if (v) res(v); else if (!--n) res(null); })); });
export function findCover(al: Pick<Album, "a" | "t">): Promise<string | null> {
  const k = akey(al as Album), had = COVERS.get(k); if (had) return had;
  const n = lane++ % lanes.length, p = lanes[n].then(async () => {
    const bare = (z: Pick<Album, "a" | "t">) => akey({a: z.a, t: bareTitle(z.t)} as Album), same = async (t: string) => {
      const d = await (findAny(al.a + " " + t, 12, "album", "") as unknown as Promise<{albums: Album[]}>).catch(() => ({albums: [] as Album[]})), L = d.albums.filter(z => z.cover);
      return (L.find(z => akey(z) === k) || L.find(z => bare(z) === bare(al)))?.cover || null;
    };
    const keep = coverKept(k); if (keep) return keep;
    /* pas trouvée ainsi : les autres catalogues d'Apple et l'archive libre des pochettes (MusicBrainz) EN MÊME TEMPS, le premier qui répond gagne */
    const caa = () => mbAlbum(al).then(async m => { const c = m && "https://coverartarchive.org/release-group/" + m.rg + "/front-500"; return c && await loadPic(c, 8000) ? c : null; });
    const u = await same(al.t) || (bareTitle(al.t) !== al.t ? await same(bareTitle(al.t)) : null) || await (appleArtistCover(al.a, al.t) as Promise<string | null>).catch(() => null) || await firstOf([appleCover(al.a, al.t) as Promise<string | null>, caa()])
      || (await (resolveItem({a: al.a, t: al.t} as CurItem) as Promise<Album | null>).catch(() => null))?.cover;
    if (u) try { localStorage.setItem("ph17cov:" + k, JSON.stringify({at: Date.now(), v: u})); } catch (e) { /* mémoire pleine : on cherchera encore */ } else COVERS.delete(k);
    return u || null;
  });
  lanes[n] = p; COVERS.set(k, p); return p;
}
/** la pochette d'un de mes vinyles ; absente ou refusée par Discogs → retrouvée, affichée et gardée */
function myCover(al: Album, share = false) {
  const c = cover(al), seek = () => void findCover(al).then(u => { if (!u) return; setCover(al, u); const n = cover({...al, cover: u}); c.className = n.className; c.style.background = ""; c.replaceChildren(...n.childNodes); });
  if (!al.cover) seek(); else if (!drawable(al.cover)) { c.querySelector("img")?.addEventListener("error", seek); if (share) void findCover(al); }   // image à partager : cherchée d'avance
  return c;
}
/** pochette d'un disque de la wishlist : la sienne, sinon (scan, Discogs) celle du même disque chez Apple */
async function wishPic(it: Wanted, z?: number) {
  /* chaque pochette a plusieurs chances : la sienne, la même dans une autre taille, puis celle du même disque retrouvée chez Apple */
  const tryAll = async (u?: string | null) => await loadPic(drawable(u, z), 5000) || await loadPic(drawable(u, 500), 5000) || await loadPic(drawable(u, 300), 5000);
  const im = await tryAll(it.cover); if (im) return im;
  const u = await Promise.race([findCover(it), new Promise<null>(r => setTimeout(() => r(null), 15000))]); return u === it.cover ? null : tryAll(u);
}
/** la grille de l'affiche : TOUS les disques, toujours. Jusqu'à 9 en grand ; au-delà on « dézoome » : plus de colonnes, pochettes plus petites */
export function wishGrid(n: number) {
  const cols = n <= 1 ? 1 : n === 2 || n === 4 ? 2 : n <= 9 ? 3 : Math.ceil(Math.sqrt(n)), W = cols <= 4 ? 1080 : cols <= 7 ? 1440 : 2000, M = 80, gap = cols <= 3 ? 36 : cols <= 7 ? 24 : 16;
  const rows = Math.max(1, Math.ceil(n / cols)), size = Math.floor((W - 2 * M - gap * (cols - 1)) / cols), k = Math.min(1, Math.max(.5, size / 283)), row = size + Math.round((cols <= 4 ? 142 : 104) * k);
  return {W, M, gap, cols, size, row, k, H: 320 + rows * row + 150};
}
/** affiche « Wishlist vinyle », aux couleurs de l'app : les pochettes, puis titre, artiste et édition cherchée ; miss = pochettes qui n'ont pas pu venir */
export async function wishPNG(): Promise<{blob: Blob | null; miss: number}> {
  const L = wanted().slice(), G = wishGrid(L.length); let miss = 0;
  const {cv, c} = await poster(G.W, G.H, SET.name || "Tuneaway", T("Wishlist vinyle"), L[0]?.cover);
  const one = async (i: number) => {
    /* petites cases : petites pochettes (mémoire du téléphone) */
    const it = L[i], im = await wishPic(it, L.length === 1 ? 920 : G.cols > 4 ? 300 : undefined), x = G.M + (i % G.cols) * (G.size + G.gap), y = 320 + Math.floor(i / G.cols) * G.row, z = G.size, k = G.k, ed = G.cols <= 4 ? editionOf(it) : null;
    c.save(); round(c, x, y, z, z, Math.max(8, z * .035)); c.clip();
    if (im) { const q = Math.min(im.naturalWidth, im.naturalHeight); c.drawImage(im, (im.naturalWidth - q) / 2, (im.naturalHeight - q) / 2, q, q, x, y, z, z); }
    else { miss++; const dot = (r: number, f: string) => { c.fillStyle = f; c.beginPath(); c.arc(x + z / 2, y + z / 2, z * r, 0, 7); c.fill(); }; c.fillStyle = FILL; c.fillRect(x, y, z, z); dot(.40, "#0B0B0D"); dot(.14, COP); dot(.018, "#0B0B0D"); }      // pas de pochette : un vinyle
    c.restore();
    clip(c, it.t, x, y + z + 42 * k, 700, Math.round(32 * k), INK, z); clip(c, it.a, x, y + z + 78 * k, 500, Math.round(26 * k), MUT, z); if (ed) clip(c, editionLine(ed), x, y + z + 110 * k, 500, Math.round(21 * k), MUT, z);
  };
  /* huit à la fois : une longue wishlist ne remplit pas la mémoire d'un coup */
  let next = 0; await Promise.all(Array.from({length: Math.min(8, L.length)}, async () => { while (next < L.length) await one(next++); }));
  if (!L.length) text(c, T("Wishlist vide pour l'instant"), 80, 400, 500, 34, MUT, {max: G.W - 160});
  await foot(c, G.W, G.H); return {blob: await jpg(cv), miss};
}

let shelfBusy = false;
function drawColl(body: HTMLElement) { listSearch(body, "coll", () => owned() as unknown as Album[], collRows); }
function collRows(body: HTMLElement, q: string) {
  const O = owned().filter(x => hit(x, q));
  if (!O.length) { if (!q) body.appendChild(emptyState({cls: "shop-empty", icon: ICON.vinyl, title: T("Aucun vinyle pour l'instant"), text: T("Cherche un disque ou importe ta liste.")})); return; }
  /* combien coûterait au minimum de tout racheter aujourd'hui + top 3 */
  const box = el("div", "shelfbox"); body.appendChild(box);
  const draw = (progress?: string) => {
    box.textContent = "";
    const items = shelfItems(), v = shelfValue(items), todo = missing(items).length;
    const card = el("section", "valcard" + (v.onSale ? "" : " none"));
    card.append(el("span", "kick", T("Racheter tes éditions coûterait au minimum")), el("b", "", v.onSale ? eur(v.total) : "—"));
    const parts = [tn(v.onSale, "{n} édition en vente sur Discogs", "{n} éditions en vente sur Discogs")];
    if (v.notOnSale) parts.push(T("{0} sans exemplaire en vente", {0: v.notOnSale}));
    if (v.unknown) parts.push(T("{0} prix à vérifier", {0: v.unknown}));
    if (v.noEdition) parts.push(T("{0} sans édition précisée", {0: v.noEdition}));
    card.appendChild(el("span", "", parts.join(" · ")));
    card.appendChild(withDgsLink(el("p", "fine"), T("Ce n'est pas une cote : c'est la somme du moins cher des exemplaires en vente de chacune de tes éditions, hors frais de port (prix de moins de 6 h). Data provided by Discogs."), "https://www.discogs.com/"));
    if (progress) card.appendChild(el("p", "valprog", progress));
    else if (todo) {
      const up = btn("pill", T("Mettre à jour les prix (≈ {0} min)", {0: Math.ceil(todo * 5.2 / 60)}), async () => {
        if (shelfBusy) return; shelfBusy = true; draw(T("Je demande les prix à Discogs… {0}/{1}", {0: 0, 1: todo}));
        await refreshShelf((k, n) => { if (box.isConnected) draw(T("Je demande les prix à Discogs… {0}/{1}", {0: k, 1: n})); }, () => box.isConnected);
        shelfBusy = false; if (box.isConnected) draw();
      });
      card.appendChild(up);
    }
    box.appendChild(card);
    if (v.noEdition) box.appendChild(el("p", "fine top", T("Pour compter un vinyle, précise son édition : ouvre-le, touche le pressage qui est le tien, puis « Je l'ai — cette édition ».")));
    const top = (title: string, list: typeof v.topPrice, sub: (x: (typeof v.topPrice)[number]) => string) => {
      if (!list.length) return;
      box.appendChild(sec("", title));
      list.forEach((x, i) => { const r = btn("lrow toprow", null, () => showShop(x.al)); r.append(el("i", "rank", String(i + 1)), cover(x.al), row2(x.al.t, sub(x))); box.appendChild(r); });
    };
    top(T("Les plus chères"), v.topPrice, x => x.al.a + " · " + T("dès {0}", {0: eur(x.p!.low!)}) + " · " + editionLine(x.ed!));
    top(T("Les plus recherchées"), v.topWanted, x => x.al.a + " · " + T("{0} la veulent, {1} l'ont", {0: fmtNum(x.r!.want), 1: fmtNum(x.r!.have)}));
    box.appendChild(sec("", T("Mes vinyles"), O.length));
  };
  if (!q) draw(shelfBusy ? T("Mise à jour des prix en cours…") : undefined);
  const list = el("div", "olist");
  O.forEach(it => {
    const al = it as unknown as Album, ed = editionOf(it);
    const r = btn("lrow", null, () => showShop(al)); r.append(myCover(al), row2(al.t, al.a + " · " + (ed ? editionLine(ed) : T("édition non précisée")))); list.appendChild(playRow(r, al));
  });
  body.appendChild(list);
}

/* ---------- écouter un disque depuis le Shop ---------- */
const SHOP_CTX = () => ({ctx: {kind: "shop", ...lbl(tk("Shop"))}});
/** disque prêt à être écouté : tel quel, ou retrouvé (wishlist et vinyles venus de Discogs ou d'un code-barres) */
async function withSound(al: Album, b: HTMLButtonElement): Promise<Album | null> {
  if (al.id) return al;
  b.disabled = true; const x = await findSound(al); b.disabled = false;
  if (!x) toast(T("Pas trouvé en écoute pour l'instant"));
  return x;
}
/** le disque s'écoute sur place : le mini-lecteur suffit, la platine reste à un appui */
const fromShop = (al: Album, b: HTMLButtonElement) => async () => { const x = await withSound(al, b); return x && {al: {...x}, ...SHOP_CTX()}; };
/** ligne de disque + bouton lecture à côté */
function playRow(row: HTMLElement, al: Album) {
  const w = el("div", "lplay"), b = btn("rb", null); hear(b, "shop:" + akey(al), al.t, fromShop(al, b));
  w.append(row, b); return w;
}

/* ---------- fiche vinyle d'un disque ---------- */
/** « Sorti seulement en CD » : les formats que Discogs connaît, quand aucun n'est un vinyle */
const FMT_NAME: Record<string, string> = {CD: tk("CD"), Cassette: tk("cassette"), File: tk("numérique"), DVD: tk("DVD")};
export const noVinylText = (f: [string, number][]) => T("Sorti seulement en {0}", {0: f.map(x => T(FMT_NAME[x[0]] || x[0])).join(" · ")});
async function renderAlbum(al: Album) {
  if (!V) return;
  const view = V; view.textContent = ""; view.scrollTop = 0; light("shop", al);
  const h = el("header", "vhead sh-top"); h.append(svgBtn("ib", ICON.left, T("Retour au Shop"), () => { curAl = null; renderShop(); }));
  /* le disque : ▶ sur la pochette, la fiche en touchant la pochette ou son bouton */
  const top = el("div", "vy"), pic = el("div", "vy-c"), m = el("div", "vy-t"), la = btn("ac-hear", null), cv = cover(al, true);
  hear(la, "shop:" + akey(al), al.t, fromShop(al, la));
  const fi = btn("pill", T("Fiche du disque"), () => { void withSound(al, fi).then(x => { if (x) albumSheet(x, SHOP_CTX()); }); });
  cv.classList.add("tap"); cv.addEventListener("click", () => fi.click()); pic.append(cv, la);
  m.append(el("h1", "", al.t), el("p", "", al.a + (al.y0 || al.year ? " · " + (al.y0 || al.year) : "")), fi); top.append(pic, m); view.append(h, top);

  /* le prix, avant tout le reste */
  const vp = el("div", "vp wait"), num = el("b", "vp-n"), what = el("p", "vp-w", T("Je cherche les éditions…")), go = el("div", "vp-go"), by = el("p", "attr"); what.setAttribute("role", "status");
  vp.append(num, what, go, by); view.appendChild(vp);
  const own = btn("tog tg-mine", null), want = btn("tog tg-mine", T("Wishlist vinyle")), togs = el("div", "togs vy-mine"), mine = el("p", "mine"); togs.append(own, want); view.append(togs, mine);
  const kd = el("div", "vk"), eds = el("div", "eds"); view.append(kd, eds); kd.dataset.n = "3";
  for (let i = 0; i < 3; i++) { kd.appendChild(el("i", "vk-g")); eds.appendChild(el("i", "ed-g")); }
  view.appendChild(sec("", T("Chez les enseignes")));
  const retail = drawRetail(view, al.a + " " + al.t);
  view.appendChild(infoNote(T("Prix Discogs en direct : le plus bas, hors frais de port."), T("Prix Discogs en direct (plus bas prix, en euros, hors frais de port). Les autres enseignes ne publient pas leurs prix : Tuneaway ouvre leur recherche.")));

  const rowsById = new Map<number, HTMLElement>(), known = new Map<number, Price>(), asked = new Set<number>();
  const refresh = () => {
    const o = isOwned(al), w = isWanted(al), oe = editionOf(ownedEntry(al)), we = editionOf(wantedEntry(al));
    rowsById.forEach((r, id) => { const a = o && oe?.id === id, b = w && we?.id === id && !a; r.classList.toggle("mine", a); r.classList.toggle("wanted", b); r.querySelector(".ed-me")?.remove(); if (a || b) r.querySelector(".fm")!.prepend(el("i", "ed-me", a ? T("Ton édition") : T("Recherchée"))); });
    own.classList.toggle("on", o); own.textContent = o ? T("✓ Je l'ai en vinyle") : T("Je l'ai en vinyle"); want.classList.toggle("on", w);
    mine.textContent = o ? (oe ? T("Ton édition : {0}", {0: editionLine(oe)}) : T("Édition non précisée · touche une édition ci-dessous")) : w && we ? T("Recherchée : {0}", {0: editionLine(we)}) : "";
  };
  own.addEventListener("click", () => { const on = toggleOwned(al); refresh(); toast(on ? T("Ajouté à tes vinyles") : T("Retiré de tes vinyles")); });
  want.addEventListener("click", () => { const on = toggleWanted(al); refresh(); toast(on ? T("Ajouté à ta wishlist vinyle") : T("Retiré de ta wishlist")); });
  refresh();

  /* 1) les éditions : lien MusicBrainz → Discogs ; s'il manque (ou si MusicBrainz ne répond pas), recherche Discogs directe */
  const term = shopTerm(al.a, al.t);
  /* MusicBrainz donne le lien exact, mais il est souvent lent : passé un quart de seconde, on cherche aussi chez Discogs, sans attendre ; le lien exact l'emporte s'il est arrivé entre-temps */
  let exact: number | null = null, list: ClassedEdition[] = [], down = false;
  const mb = MOCK ? null : mbAlbum(al).then(r => { exact = r?.discogsMaster || null; }, () => { /* on s'en passe */ });
  if (mb) await Promise.race([mb, new Promise<void>(r => { setTimeout(r, 250); })]);
  if (!eds.isConnected) return;
  const byLink = async (m: number) => { const L = classify(await versions(m)); if (L.length) { list = L; master = m; down = false; } };
  let master: number | null = null;
  if (exact) { try { await byLink(exact); } catch (e) { down = true; } }
  /* pas de lien, ou un lien vers le mauvais disque (ex. un single du même nom, sans vinyle) : la recherche de Discogs */
  if (!master && !down) {
    try { const r = await searchEditions(al.a, al.t); master = r.master; list = classify(r.list); } catch (e) { down = true; }
    if (exact && exact !== master) { try { await byLink(exact); } catch (e) { /* on garde ce qu'on a */ } }
  }
  if (!eds.isConnected) return;
  const searchUrl = SHOPS[0][1](term), masterUrl = master ? "https://www.discogs.com/master/" + master : searchUrl;
  const search = () => link("pill", T("Chercher sur Discogs ↗"), searchUrl), again = () => btn("pill sh-again", T("Réessayer"), () => { if (curAl === al) void renderAlbum(al); });
  const plain = (b: string, p: string, ...acts: HTMLElement[]) => { vp.className = "vp none"; num.textContent = b; what.textContent = p; go.replaceChildren(...acts); by.textContent = ""; };
  const known0 = !list.length && !down ? await otherFormats(al.a, al.t, master).catch(() => null) : null; if (!eds.isConnected) return;
  if (!list.length) { kd.textContent = ""; eds.textContent = ""; }
  if (known0 && !known0.vinyl && known0.formats.length) { plain(noVinylText(known0.formats), T("Aucun vinyle connu pour cet album."), search()); by.appendChild(dgsAttrLink(searchUrl, false)); return; }
  if (!list.length) { plain("", down ? T("Discogs ne répond pas pour l'instant.") : T("Aucune édition vinyle connue pour ce disque sur Discogs."), ...(down ? [again(), search()] : [search()])); return; }

  /* 2) l'original, une réédition ou une couleur ? Toucher une sorte = ses éditions ; toucher une édition = sa fiche */
  const ks = kinds(list), mineE = editionOf(ownedEntry(al)) || editionOf(wantedEntry(al)), home = mineE ? list.find(v => v.id === mineE.id) || null : null;
  let open: Cat = home ? home.cat : ks[0].id, busy: number | null = null, checked = 0, over = false;
  const cells = new Map<number, HTMLElement>(), tiles = new Map<Cat, HTMLButtonElement>();
  const cell = (id: number) => {
    const pc = cells.get(id), p = known.get(id); if (!pc) return; pc.textContent = ""; pc.className = "pc" + (busy === id ? " wait" : "");
    if (p && p.low != null && p.n > 0) pc.append(el("b", "", flat(eur(p.low))), el("span", "", T("{0} en vente", {0: p.n}))); else if (p) pc.append(el("span", "", p.blocked ? T("Vente bloquée") : T("Aucune en vente")));
  };
  const tile = (k: Kind) => {
    const pr = tiles.get(k.id)!.querySelector(".vk-p")!, c = cheapest(k.list, known), some = k.list.some(v => known.has(v.id));
    pr.className = "vk-p" + (c ? " ok" : !some && !over ? " wait" : ""); pr.textContent = c ? T("dès {0}", {0: flat(eur(c.p.low!))}) : some ? T("Aucune en vente") : over ? tn(k.list.length, "{n} édition", "{n} éditions") : "";
  };
  const rows = () => {
    tiles.forEach((b, id) => { b.classList.toggle("on", id === open); b.setAttribute("aria-pressed", String(id === open)); });
    const k = ks.find(x => x.id === open)!; eds.textContent = ""; cells.clear(); rowsById.clear();
    k.list.slice(0, ROWS_PER_CAT).forEach(v => {
      const r = btn("ed-row", null, () => { void openEdition(al, v, known.get(v.id) || null, refresh); }), pc = el("span", "pc"); rowsById.set(v.id, r); cells.set(v.id, pc); r.dataset.ed = String(v.id);
      r.append(el("span", "y", v.y ? String(v.y) : "?"), el("span", "lb", [place(v.c), v.label].filter(Boolean).join(" · ")), el("span", "fm", traits(v).map(x => T(x)).join(" · ") || String(v.catno || "").split(",")[0].trim()), pc);
      eds.appendChild(r); cell(v.id);
    });
    if (k.list.length > ROWS_PER_CAT) eds.appendChild(link("lnk", T("Les {0} éditions sur Discogs ↗", {0: k.list.length}), masterUrl));
    refresh();
  };
  kd.textContent = "";
  ks.forEach(k => {
    const b = btn("vk-t", null, () => { if (open === k.id) return; open = k.id; rows(); void ask(Math.max(0, KIND_PRICED - k.list.filter(v => asked.has(v.id)).length)); }), d = el("i", "vk-d " + k.id); d.append(cover(al));
    b.append(d, el("b", "", CAT_NAME(k.id)), el("span", "vk-p wait")); tiles.set(k.id, b); kd.appendChild(b);
  });
  kd.dataset.n = String(ks.length); rows();

  /* 3) les prix, un par un (file d'attente Discogs) ; le moins cher de tous monte en haut de la page */
  what.textContent = T("Je regarde les prix…");
  const crown = () => {
    const c = cheapest(list, known), seen = checked ? tn(checked, "Parmi {n} édition vérifiée", "Parmi {n} éditions vérifiées") : "", src = (s: string) => { by.textContent = ""; if (s) by.appendChild(el("span", "", s)); by.appendChild(dgsAttrLink(masterUrl, false)); };
    if (c) { vp.className = "vp"; roll(num, c.p.low!); what.textContent = [c.v.y || "", place(c.v.c), c.v.label].filter(Boolean).join(" · "); go.replaceChildren(link("big cop", tn(c.p.n, "Voir l'annonce ↗", "Voir les {n} annonces ↗"), sellUrl(c.v.id))); src(seen + " · " + T("frais de port en plus")); retail.set(c); }
    else if (over && checked) { plain(T("Aucune en vente"), T("Personne ne le vend en ce moment."), search()); src(seen); }
    else if (over) { plain("", T("Discogs ne répond pas pour l'instant."), again(), search()); src(""); }
    else src(seen);
  };
  let budget = 0, running = false;
  const ask = async (more: number) => {
    budget += more; if (running) return; running = true;
    while (budget > 0) {
      const v = nextToAsk(ks, open, asked, home?.id); if (!v) break; budget--; asked.add(v.id); busy = v.id; cell(v.id);
      try { const p = await price(v.id); known.set(v.id, p); checked++; } catch (e) { /* ce prix-là manque : on passe au suivant */ }
      if (!eds.isConnected) return; busy = null; cell(v.id); tile(ks.find(k => k.id === v.cat)!); crown();
    }
    running = false; over = true; ks.forEach(tile); crown();
  };
  crown(); void ask(MAX_PRICED);
}
/** le prix descend sous les yeux, il ne saute pas */
function roll(node: HTMLElement, to: number) {
  const from = Number(node.dataset.v) || 0, put = (n: number) => { node.textContent = T("dès {0}", {0: flat(eur(n))}); }; if (from === to) return; node.dataset.v = String(to);
  if (!from || slow) { put(to); return; } const t0 = performance.now();
  const step = (t: number) => { if (node.dataset.v !== String(to) || !node.isConnected) return; const k = Math.min(1, (t - t0) / 520); put(k < 1 ? Math.round(from + (to - from) * (1 - (1 - k) ** 3)) : to); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ---------- fiche d'une édition : pressage, communauté Discogs, prix, « Je l'ai » / « Wishlist » pour CETTE édition ---------- */
async function openEdition(al: Album, v: ClassedEdition, p0: Price | null, after: () => void) {
  const root = el("div", "sh-pad edsheet");
  root.append(el("h2", "sh-h", (v.y ? v.y + " · " : "") + (v.c ? place(v.c) : T("Pays inconnu"))));
  root.appendChild(el("p", "ed-sub", [v.label, String(v.catno || "").split(",")[0].trim()].filter(Boolean).join(" · ")));
  const tags = el("div", "edtags"); root.appendChild(tags);
  const pr = el("div", "edprice"); pr.append(el("b", "wait"), el("span")); root.appendChild(pr);
  const acts = el("div", "edacts"); root.appendChild(acts);
  const facts = el("div", "edfacts"); facts.appendChild(el("p", "muted", T("Je lis la fiche Discogs…"))); root.appendChild(facts);
  /* compte Discogs lié : envoyer cette édition dans sa collection ou sa wantlist Discogs */
  if (dgsLink()) {
    const dg = el("div", "eddgs");
    const send = (b: HTMLButtonElement, kind: "coll" | "want") => async () => {
      if (b.disabled) return; b.disabled = true;
      try {
        const r = await dgsAdd(kind, v.id);
        toast(kind === "want" ? T("Ajouté à ta wantlist Discogs") : r === "already" ? T("Déjà dans ta collection Discogs") : T("Ajouté à ta collection Discogs"));
        b.classList.add("on"); b.textContent = "✓ " + b.textContent!.replace(/^\+\s*/, "");
      } catch (e) { b.disabled = false; toast(T("Discogs ne répond pas pour l'instant. Réessaie dans un moment.")); }
    };
    const bc = btn("pill ghost", T("+ Ma collection Discogs")), bw = btn("pill ghost", T("+ Ma wantlist Discogs"));
    bc.onclick = send(bc, "coll"); bw.onclick = send(bw, "want");
    dg.append(bc, bw); root.appendChild(dg);
  }
  root.appendChild(link("srcbtn", T("Voir cette édition sur Discogs ↗"), "https://www.discogs.com/release/" + v.id));
  root.appendChild(withDgsLink(el("p", "attr"), T("Data provided by Discogs."), "https://www.discogs.com/release/" + v.id));
  const tagsOf = (list: string[]) => { tags.textContent = ""; list.forEach(x => tags.appendChild(el("span", "edtag", T(x)))); if (!list.length) tags.remove(); };
  tagsOf(v.jp ? [tk("Japon")] : []);
  const ed = (extra: string[] = []): VinylEdition => ({id: v.id, y: v.y, c: v.c, label: v.label, catno: v.catno, fmt: v.fmt, tags: extra});
  let curTags: string[] = [];
  const drawActs = () => {
    acts.textContent = "";
    const oe = editionOf(ownedEntry(al)), we = editionOf(wantedEntry(al));
    const isMine = oe?.id === v.id, isWant = we?.id === v.id;
    acts.append(
      btn("big cop" + (isMine ? " on" : ""), isMine ? T("✓ C'est mon édition") : T("Je l'ai — cette édition"), () => { if (isMine) return; setOwnedEdition(al, ed(curTags)); toast(T("Ton édition : {0}", {0: editionLine(v)})); drawActs(); after(); }),
      btn("big ghost" + (isWant ? " on" : ""), isWant ? T("✓ Édition recherchée") : T("Wishlist — cette édition"), () => { if (isWant) return; setWantedEdition(al, ed(curTags)); toast(T("Ajoutée à ta wishlist : {0}", {0: editionLine(v)})); drawActs(); after(); }));
  };
  drawActs();
  const showPrice = (p: Price) => {
    pr.textContent = "";
    const has = p.low != null && p.n > 0;
    pr.append(el("b", "", has ? T("dès {0}", {0: flat(eur(p.low!))}) : p.blocked ? T("Vente bloquée") : T("Aucune en vente")),
      el("span", "", has ? T("{0} en vente · + frais de port selon le vendeur", {0: p.n}) : T("Personne ne la vend en ce moment")));
    if (has) pr.appendChild(link("pill", tn(p.n, "Voir l'annonce ↗", "Voir les {n} annonces ↗"), sellUrl(v.id)));
  };
  if (p0) showPrice(p0); else void price(v.id).then(p => { if (root.isConnected) showPrice(p); }, () => { pr.textContent = ""; });
  openSheet(root, {tall: true, closeButton: true});
  try {
    const r = await release(v.id, {catno: v.catno, label: v.label, t: v.t, y: v.y});
    if (!root.isConnected) return;
    curTags = r.tags; tagsOf(r.tags);
    facts.textContent = "";
    const fact = (k: string, val: string) => { const d = el("div", "edfact"); d.append(el("span", "", k), el("b", "", val)); facts.appendChild(d); };
    if (r.formats.length) fact(T("Format"), r.formats.join(" + "));
    if (r.labels.length) fact(T("Label"), r.labels.join(", ") + (r.catnos.length ? " · " + r.catnos.join(", ") : ""));
    fact(T("Communauté"), T("{0} l'ont · {1} la veulent", {0: fmtNum(r.have), 1: fmtNum(r.want)}));
    if (r.rating != null) fact(T("Note Discogs"), fmtNum(r.rating) + " / 5 · " + tn(r.votes, "{n} vote", "{n} votes"));
    if (r.barcodes.length) fact(T("Code-barres"), r.barcodes.slice(0, 2).join(", "));
  } catch (e) { facts.textContent = ""; facts.appendChild(el("p", "muted", T("Discogs ne répond pas pour l'instant."))); }
}

/* ---------- enseignes, filtrables Neuf / Occasion / Disquaire ---------- */
const KINDS: [ShopKind | null, string][] = [[null, tk("Toutes")], ["neuf", tk("Neuf")], ["occasion", tk("Occasion")], ["local", tk("Disquaire")]];
/** liste des enseignes ; set(la moins chère) : Discogs, seule enseigne dont on connaît les prix, passe devant et ouvre ses annonces */
export interface RetailSync { set(o: Offer): void }
function drawRetail(view: HTMLElement, term: string): RetailSync {
  const chips = el("div", "sc-decs rt-kinds"), tbl = el("div", "retail"); view.append(chips, tbl);
  let kind: ShopKind | null = null, best: Offer | null = null;
  const draw = () => {
    chips.textContent = "";
    KINDS.forEach(([k, name]) => chips.appendChild(btn("dchip" + (kind === k ? " on" : ""), T(name), () => { kind = k; draw(); })));
    tbl.textContent = "";
    /* Amazon seulement avec un identifiant Partenaires (money/config.ts) ; liens affiliés quand ils sont configurés, sinon inchangés */
    const tag = amazonTag(), list: [string, (t: string) => string][] = tag ? [...SHOPS.slice(0, -1), ["Amazon", (s: string) => amazonUrl(s, tag)], SHOPS[SHOPS.length - 1]] : SHOPS;
    list.filter(([n]) => !kind || SHOP_KIND[n] === kind).forEach(([n, f]) => {
      const k = SHOP_KIND[n] || "neuf", here = n === "Discogs" && !!best;
      const r = link("rt" + (here ? " here" : ""), "", here ? sellUrl(best!.v.id) : shopAff(n, f(term))); r.textContent = "";
      r.append(el("b", "", T(n)), el("span", "", here ? T("dès {0}", {0: flat(eur(best!.p.low!))}) : k === "local" ? T("Autour de toi") : T(KINDS.find(x => x[0] === k)![1])), outArrow()); tbl.appendChild(r);
    });
  };
  draw();
  return {set(o) { if (best && best.v.id === o.v.id && best.p.low === o.p.low) return; best = o; draw(); }};
}
