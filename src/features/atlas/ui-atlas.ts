/* =====================================================================
   ÉCRAN ATLAS : la planète de nuit, les scènes signées, lieu × époque × genre.
   · Puces de décennie · curseur familier ↔ aventure · « Ailleurs » · avion (3 escales)
   · Viseur central : une scène dans l'anneau → encart + extrait discret
   ===================================================================== */
import "./atlas.css";
import {el, btn, svgBtn, link, ICON, phono, cover, openSheet, closeSheet, sheetIsOpen, onSheetClosed, toast} from "../../core/dom";
import * as CUR from "../discovery/curation";
import {trialTag} from "../../app/version";
import {createGlobe, type Globe, type FocusOpts} from "./globe";
import {pinchGlobeOnly} from "./pinch";
import {resolveItem, resolvedSync, albumTracks, loadArtist, findAny} from "../../services/data";
import {SCENE_F, WORLD_ARTISTS} from "../../data/artistes";
import {WORLD, worldById, familyOf, worldPhoto, activeIn, type WorldGenre} from "../../data/mondial";
import {COUNTRIES as COUNTRIES_JS} from "../../data/countries";
import {covered, onFront} from "../../core/front";
import {enough, ukey} from "../../core/util";
import {VEDETTES, VEDETTE_ERA, SCENE_FAM} from "../../data/vedettes";
import {nameKey, nameRank, rankOf, type NameKey, type WebFound} from "../artist/find";
import {openSearch} from "../search/ui-search";
import {SHELF_MAX, discCard, genreHead, genreStory, shelf} from "../../shared/shelf";
import {artistPage} from "../artist/ui-artist";
import {makeStream, farScene, flightRoute, flightLabel, worldScene, inArtistEra, dist, knownArtist} from "../discovery/discover";
import {WORLD_LINKS} from "../../data/artistes";
import {genreHistory, trimText} from "../../services/liner";
import {SET, saveSet, isSeen, markSeen, seenCount, markExplore, markFlight} from "../../core/store";
import {P, on as onPlayer, warmDisc} from "../platine/player";
import {photoUrl} from "../../data/photos";
import {hasNews} from "../sorties/news";
import {openSorties} from "../sorties/strip";
import {openCountry} from "../country/ui-country";
import {albumSheet, typoSleeve, keepBtn} from "../../shared/ui-common";
import {lamp} from "../../app/aura";
import {NAV} from "../../app/nav";
import {quizMenu} from "../quiz/ui-quiz";
import {hear} from "../../shared/hear";
import {routeMap} from "./route-map";
import type {TimeMode} from "../temps/ui-temps";
import {setGenreSearch} from "../tastes/ui-tastes";
import {startRadio} from "../platine/radio";
import type {Album, Track} from "../../core/types";
import type {Scene, CurItem, Artist} from "../discovery/types";
import {t as T, tk, tn, lbl, countryName, langNote, getLang, onLang} from "../../i18n/i18n";

const SCENES10 = CUR.SCENES10 as unknown as Scene[];
const SC = CUR.SC as unknown as Map<string, Scene>;
const DECADES = CUR.DECADES as number[];
const itemsFor = CUR.itemsFor as unknown as (sc: Scene, dec: number | null) => CurItem[];
const decLabel = CUR.decLabel as (d: number) => string;
const resolve = resolveItem as unknown as (it: CurItem, prio?: number) => Promise<Album | null>;
const tracksOf = albumTracks as unknown as (al: Album) => Promise<Track[]>;
const artistAlbums = loadArtist as unknown as (a: Artist, prio?: number) => Promise<Album[]>;
const COUNTRY_NAME: Record<string, string> = Object.fromEntries((COUNTRIES_JS as unknown as {c: string; name: string}[]).map(c => [c.c, c.name]));
/** nom du pays dans la langue choisie, sinon le nom français */
const cn = (c: string) => countryName(c, COUNTRY_NAME[c] || c);
/** nom d'un pays touché sur le globe : aussi ceux qui n'ont aucun genre (« Soudan du Sud », pas « SS ») */
function landName(c: string) { const n = cn(c); if (n !== c) return n; try { return new Intl.DisplayNames(["fr"], {type: "region"}).of(c === "UK" ? "GB" : c) || c; } catch (e) { return c; } }

/** un genre à fiche détaillée, présenté comme tous les autres (plus de mise en avant) */
const sceneHit = (sc: Scene): SearchHit => ({kind: "scene", id: sc.id, nom: sc.nom, nom0: sc.nom0, sub: sc.lieu.split(" · ")[0] + " · " + cn(sc.pays) + " · " + sc.annees.replace(/\s/g, ""), acc: sc.acc, fam: SCENE_FAM[sc.id] || null});
/* ---------- recherche (pure : testée) ---------- */
export interface SearchHit { kind: "scene" | "world"; id: string; nom: string; /** le nom d'origine, quand l'appli est dans une autre langue */ nom0?: string; sub: string; acc: string; fam: string | null; /** trouvé seulement par le nom d'un de ses artistes */ who?: true }
/** cherche un genre par son nom, sa ville, son pays, son ADN musical ou ses artistes fondateurs (sans accents ni majuscules) */
/* l'index : chaque nom est préparé une fois par langue (avant, plus de mille noms étaient nettoyés à chaque lettre) */
interface GenreKey { h: SearchHit; N: string[]; x: NameKey[]; who: NameKey[] }
let GIDX: {l: string; list: GenreKey[]} | null = null, LAND: {c: string; name: string; n: number; a: NameKey; b: NameKey}[] | null = null;
onLang(() => { GIDX = null; LAND = null; });
const byFr = new Intl.Collator("fr").compare;
function genreIndex(): GenreKey[] {
  const l = getLang(); if (GIDX?.l === l) return GIDX.list; const K = (a: (string | undefined)[]) => a.map(x => ukey(x || "")).filter(Boolean), X = (a: (string | undefined)[]) => a.filter(Boolean).map(x => nameKey(x!));
  const list = [
    ...SCENES10.map(sc => ({h: sceneHit(sc), N: K([sc.nom, sc.nom0]), x: X([sc.lieu, COUNTRY_NAME[sc.pays], cn(sc.pays)]), who: X(sc.items.map(i => i.a))})),
    ...WORLD.map((g): GenreKey => ({h: {kind: "world", id: g.id, nom: g.nom, nom0: g.nom0, sub: place(g), acc: g.acc, fam: g.fam}, N: K([g.nom, g.nom0]), x: X([g.ville, COUNTRY_NAME[g.pays], cn(g.pays), ...g.adn]), who: X(g.fondateurs)}))
  ].sort((a, b) => byFr(a.h.nom, b.h.nom)); GIDX = {l, list}; return list;
}
export function searchGenres(q: string, fam: string | null = null, max = Infinity): SearchHit[] {
  const k = ukey(q), G4: SearchHit[][] = [[], [], [], [], []];
  for (const g of genreIndex()) { if (fam && g.h.fam !== fam) continue; const s = !k ? 2 : g.N.some(n => n.startsWith(k)) ? 4 : g.N.some(n => n.includes(k)) ? 3 : k.length > 2 && g.x.some(x => rankOf(x, k)) ? 2 : k.length > 2 && g.who.some(x => rankOf(x, k)) ? 1 : 0; if (s) G4[s].push(s > 1 ? g.h : {...g.h, who: true}); }
  return [...G4[4], ...G4[3], ...G4[2], ...G4[1]].slice(0, max).map(h => ({...h}));
}

/* ---------- recherche multi-entités dans le catalogue (pure : testée) : genres, pays, artistes, albums de la Sélection ---------- */
export interface CatArtist { n: string; dz?: number; am?: number; /** notoriété, 0 à 25 */ f: number; /** moins de 1 000 fans */ gem?: true; at: {kind: "scene" | "world"; id: string; nom: string}[] }
export interface CatAlbum { it: CurItem; scene: string; nom: string }
export interface CatHits { genres: SearchHit[]; countries: {c: string; name: string; n: number}[]; artists: CatArtist[]; albums: CatAlbum[] }
type ArtKey = {a: CatArtist; r: NameKey};
let ARTIDX: ArtKey[] | null = null;
/** index des artistes du catalogue (une entrée par nom, avec tous ses genres), déjà dans l'ordre de l'alphabet */
function artistIndex(): ArtKey[] {
  if (ARTIDX) return ARTIDX;
  const m = new Map<string, CatArtist>();
  const add = (n: string, at: CatArtist["at"][0], f: number, dz?: number, am?: number | null, gem?: boolean) => {
    const k = ukey(n); if (!k) return;
    let a = m.get(k); if (!a) { a = {n, at: [], f: 0, ...(dz ? {dz} : {})}; m.set(k, a); } if (f > a.f) a.f = f;
    if (!a.dz && dz) a.dz = dz; if (!a.am && am) a.am = am; if (gem) a.gem = true;
    if (!a.at.some(x => x.id === at.id)) a.at.push(at);
  };
  for (const sc of SCENES10) for (const it of sc.items) add(it.a, {kind: "scene", id: sc.id, nom: sc.nom}, SCENE_F.get(ukey(it.a)) || 14);
  for (const [gid, arts] of WORLD_ARTISTS) { const g = worldById.get(gid); if (g) for (const a of arts) add(a.n, {kind: "world", id: gid, nom: g.nom}, a.f, a.dz, a.am, a.gem); }
  const all = [...m.values()].map(a => ({a, r: nameKey(a.n)})).sort((x, y) => byFr(x.a.n, y.a.n)); if (WORLD_ARTISTS.size) ARTIDX = all;   // artistes pas encore arrivés (toute première visite) : on refera la liste
  return all;
}
/** genres nés dans un pays (scènes signées comprises) */
export function genresIn(c: string): SearchHit[] {
  const out: SearchHit[] = [];
  for (const sc of SCENES10) if (sc.pays === c) out.push(sceneHit(sc));
  for (const g of WORLD) if (g.pays === c) out.push({kind: "world", id: g.id, nom: g.nom, sub: place(g), acc: g.acc, fam: g.fam});
  return out.sort((a, b) => byFr(a.nom, b.nom));
}
export {nameRank};
/** tout ce qui correspond, sans accents ni majuscules ni espaces en trop : genres, pays, artistes, albums */
export function searchCatalog(q: string, fam: string | null = null): CatHits {
  const k = ukey(q), out: CatHits = {genres: searchGenres(q, fam), countries: [], artists: [], albums: []};
  if (!enough(q)) return out;
  const rank = (name: string) => nameRank(name, k), best = <X, Y>(L: X[], r: (x: X) => number, get: (x: X) => Y) => { const B: Y[][] = [[], [], [], [], []]; for (const x of L) { const n = r(x); if (n) B[n].push(get(x)); } return [...B[4], ...B[3], ...B[2]]; };   // listes déjà rangées par nom : il ne reste qu'à trier par ressemblance
  if (!LAND) { const per = new Map<string, number>(); for (const g of WORLD) per.set(g.pays, (per.get(g.pays) || 0) + 1); for (const sc of SCENES10) per.set(sc.pays, (per.get(sc.pays) || 0) + 1); LAND = [...per].map(([c, n]) => ({c, n, name: cn(c), a: nameKey(cn(c)), b: nameKey(COUNTRY_NAME[c] || "")})).sort((a, b) => byFr(a.name, b.name)); }
  out.countries = best(LAND, x => Math.max(rankOf(x.a, k), rankOf(x.b, k)), ({c, name, n}) => ({c, name, n}));
  out.artists = best(artistIndex(), x => rankOf(x.r, k), x => ({...x.a}));
  for (const sc of SCENES10) for (const it of sc.items) { const r = rank(it.t) || (it.ja ? rank(it.ja) : 0); if (r) out.albums.push({it, scene: sc.id, nom: sc.nom}); }
  return out;
}

/* ---------- textes (purs : testés) ---------- */
/** nombre de scènes qui ont des disques dans une décennie (null = toutes) */
export const scenesWith = (d: number | null) => d ? SCENES10.filter(s => itemsFor(s, d).length).length : SCENES10.length;

let G: Globe | null = null, curScene: Scene | null = null;
const SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
/* lecteur d'aperçu du viseur : séparé de la platine, jamais mélangé à elle */
const audP = new Audio(); audP.preload = "none"; (audP as HTMLAudioElement & {playsInline: boolean}).playsInline = true; audP.setAttribute("playsinline", "");
/* iOS : on « réveille » aussi le lecteur d'aperçu au premier geste */
let woken = false; for (const type of ["touchend", "click"]) document.addEventListener(type, () => { if (woken || (audP.src && audP.src !== SILENT)) return; try { audP.src = SILENT; const p = audP.play(); if (p) p.then(() => { woken = true; if (audP.src === SILENT) audP.pause(); }).catch(() => {}); } catch (e) { /* */ } }, {capture: true, passive: true});
export const atlasGlobe = () => G;

export function mountAtlas(view: HTMLElement) {
  view.textContent = "";
  const wrap = el("div", "atlas"); view.appendChild(wrap);
  const gh = el("div", "gholder"); wrap.appendChild(gh);
  const top = el("header", "a-top"); const brand = el("div", "brand"), bk = el("div", "kick"); brand.append(phono(), bk); const tag = trialTag(); if (tag) brand.firstElementChild!.appendChild(tag); top.appendChild(brand);
  wrap.appendChild(top);
  /* recherche de genre (+ filtre par famille) */
  const find = svgBtn("glass a-find", ICON.search, T("Rechercher"), () => searchSheet()); wrap.appendChild(find);
  const decs = el("div", "a-decs"); wrap.appendChild(decs); drawDecs(decs);
  /* viseur : un simple cercle fin (sans réticule ni croix) */
  const ret = el("div", "reticle"); ret.innerHTML = '<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="24" fill="none" stroke="currentColor" stroke-width="1"/></svg>'; wrap.appendChild(ret);
  const aim = el("aside", "aimp"); wrap.appendChild(aim);
  const zc = el("div", "zctl"); zc.append(btn("glass", "+", () => G && G.zoomBy(1.7)), btn("glass", "−", () => G && G.zoomBy(1 / 1.7))); wrap.appendChild(zc);
  const fchip = el("div", "fchip"); wrap.appendChild(fchip);

  /* en bas : une seule barre pour voyager (au hasard, en avion, dans le temps) ; les deux lieux à visiter, Musée et Défi, dans les coins que la planète laisse vides */
  const dock = el("div", "a-dock"), trip = el("div", "a-trip"), words: [HTMLElement, () => string][] = tag ? [[tag, () => T("Essai")]] : [];
  const key = (cls: string, icon: string, name: () => string, act: () => void) => { const b = btn(cls, null, act), s = el("span", "", name()); b.innerHTML = icon; b.appendChild(s); words.push([s, name]); return b; };
  /* le musée est chargé à la demande */
  const mus = key("a-place dock-musee", ICON.museum, () => T("Musée"), () => { stopPreview(); void import("../musee/ui-musee").then(m => m.openMusee()).catch(() => toast(T("Le musée n'a pas pu s'ouvrir : vérifie ta connexion."))); });
  const quiz = key("a-place dbtn", ICON.trophy, () => T("Défi"), () => { stopPreview(); quizMenu(); });
  trip.append(key("dbtn", ICON.far, () => T("Ailleurs"), () => ailleurs()), key("dbtn", ICON.plane, () => T("Avion"), () => flightSheet()), key("dbtn a-time", ICON.rewind, () => T("Remonter le temps"), () => openYear()));
  dock.append(mus, trip, quiz); wrap.appendChild(dock); setGenreSearch(searchGenres);
  /* textes, redits quand la langue change (le globe n'est pas touché) */
  relabel = () => {
    time?.close();   // « Remonter le temps » resté ouvert derrière les Réglages : il se rouvrira dans la bonne langue
    bk.textContent = T("Atlas · {0} genres", {0: WORLD.length + SCENES10.length});
    find.setAttribute("aria-label", T("Rechercher"));
    words.forEach(([s, name]) => { s.textContent = name(); });
    drawDecs(decs); aim.classList.remove("on"); fchip.querySelector("button:last-child")?.setAttribute("aria-label", T("Revenir au monde")); const land = fchip.querySelector<HTMLElement>(".fc-n"); if (land?.dataset.c) land.firstElementChild!.textContent = landName(land.dataset.c);
  };
  relabel();

  const {big, small} = globeLists();
  G = createGlobe(gh, big, {
    onPick: sc => { if (!time) openAny(sc.id); },
    onPickMany: list => {
      if (time) return;
      const root = el("div", "sh-pad"); root.append(el("h2", "sh-h", T("Quel genre ?")));
      list.forEach(sc => { const b = btn("scbtn wide", null, () => { closeSheet(); setTimeout(() => openAny(sc.id), 280); }); b.style.setProperty("--a", sc.acc); b.append(el("b", "", sc.nom), el("span", "", sc.lieu + " · " + sc.annees)); root.appendChild(b); });
      openSheet(root, {closeButton: true});
    },
    onAim: sc => { if (!time) aimed(() => aimAny(sc && sc.id, aim, ret)); },
    onAimWorld: g => { if (g && !time) aimed(() => aimAny(g.id, aim, ret)); },
    onPickWorld: g => { if (!time) openAny(g.id); },
    onTap: (x, y) => !!time?.tap(x, y),
    onTouch: () => { touches++; landed(); stopPreview(); },
    canIdle: () => !sheetIsOpen() && !touches && !time,           // touché une fois, il ne bouge plus tout seul : les points restent sous le doigt
    onFocus: code => { if (time) { if (code && !time.land(code)) { toast(T("Pas de chanson de ce pays cette année-là")); setTimeout(() => { if (time) G?.reset(); }, 0); } return; } fchip.textContent = ""; fchip.classList.toggle("on", !!code); if (code) { const x = svgBtn("", ICON.x, T("Revenir au monde"), () => G?.reset()); const n = btn("fc-n", null, () => openCountry(code)); n.append(el("span", "", landName(code))); n.insertAdjacentHTML("beforeend", ICON.right); n.dataset.c = code; fchip.append(n, x); } }
  }, small);
  G.setDim(sc => { const f = famPick(), w = worldById.get(sc.id); return !!time || (!!f && famOf(sc.id) !== f) || (!!SET.dec && (w ? !activeIn(w, SET.dec) : !itemsFor(SC.get(sc.id)!, SET.dec).length)); });
  applyWorldFilter();
  pinchGlobeOnly(wrap, gh, () => G, () => NAV.view() === "atlas" && !sheetIsOpen());   // pincer = le globe, jamais la page
  onPlayer("advance", (al: Album) => { if (al && al.sc && NAV.view() === "atlas" && !time) travel(al.sc, {k: 2.6}); });
  hideAim = () => aimAt(null, aim, ret);
  onSheetClosed(() => { const f = recentre; recentre = null; f?.(); });
  /* un plein écran (Musée, Mélangeur, Défi…) ou la recherche le couvre : il s'arrête derrière, les gestes et la batterie y gagnent ; rien ne change à son dessin */
  const hidden = () => covered() || (innerWidth < 700 && !!document.querySelector("#sheet.on .gsearch")); let nap: ReturnType<typeof setTimeout> | undefined;
  const watch = () => { clearTimeout(nap); if (NAV.view() !== "atlas") return; if (hidden()) nap = setTimeout(() => { if (NAV.view() === "atlas" && hidden()) G?.stop(); }, 600); else G?.start(); };
  onFront(watch);
  onPlayer("state", (s: string) => { if (s === "playing") stopPreview(); });
}
/* ---------- ce qu'on voit de loin (VEDETTES, les plus connus) et ce qui apparaît en zoomant (tous les autres, à égalité) ---------- */
const BIG = new Set(VEDETTES), famOf = (id: string) => worldById.get(id)?.fam || SCENE_FAM[id] || null;
/** les deux listes données au globe ; les textes restent des accès directs : ils suivent la langue */
export function globeLists(): {big: Scene[]; small: WorldGenre[]} {
  const big = VEDETTES.map(id => {
    const s = SC.get(id), g = worldById.get(id); if (s) return s; if (!g) return null;
    return Object.defineProperties({id, pays: g.pays, ll: g.ll, annees: VEDETTE_ERA[id] || g.annees, acc: g.acc, items: [], decs: []}, {nom: {get: () => g.nom, enumerable: true}, lieu: {get: () => g.ville, enumerable: true}}) as unknown as Scene;
  }).filter((x): x is Scene => !!x);
  const small = SCENES10.filter(s => !BIG.has(s.id)).map(s => { const y = /\d{4}/.exec(s.annees);
    return Object.defineProperties({id: s.id, pays: s.pays, ll: s.ll, fam: SCENE_FAM[s.id], annees: s.annees.replace(/\s/g, ""), acc: (familyOf(SCENE_FAM[s.id]) || ["", "", s.acc])[2], debut: y ? +y[0] : null}, {nom: {get: () => s.nom, enumerable: true}, ville: {get: () => s.lieu.split(" · ")[0], enumerable: true}}) as unknown as WorldGenre; });
  return {big, small: WORLD.filter(g => !BIG.has(g.id)).concat(small)};
}
/** le globe connaît un genre sous l'une de ses deux listes */
const focusOn = (id: string, o: FocusOpts) => G![BIG.has(id) ? "focusScene" : "focusWorld"](id, o);
const openAny = (id: string) => (SC.has(id) ? openScene(id) : openWorld(id));
/** n'importe quel genre, d'après son identifiant */
export const openGenre = (id: string, o: {dec?: number | null} = {}) => (SC.has(id) ? openScene(id, o) : openWorld(id));
const aimAny = (id: string | null, box: HTMLElement, ret: HTMLElement) => { const g = id ? worldById.get(id) : null; if (g) aimAtWorld(g, box, ret); else aimAt((id && SC.get(id)) || null, box, ret); };
/** un pays, vu sur le globe (depuis sa page) */
export function showCountry(code: string) { time?.close(); closeSheet(); NAV.go("atlas"); setTimeout(() => G?.focusCountry(code), 300); }
/** « Remonter le temps » : un mode du globe (temps/ui-temps.ts), chargé à la demande ; y = l'année où l'ouvrir */
let time: TimeMode | null = null, timing = false;
export function openYear(y?: number | null) {
  if (time) { if (y) time.go(y); return; } if (timing) return; timing = true; stopPreview();
  void import("../temps/ui-temps").then(m => {
    timing = false; const wrap = document.querySelector<HTMLElement>("#v-atlas .atlas"); if (!wrap || !G || time) return; landed(); hideAim(); G.setActive(null); touches++;
    time = m.openTime({wrap, globe: G, leave: () => { time = null; applyWorldFilter(); G?.reset(); }}, y); applyWorldFilter();
  }).catch(() => { timing = false; toast(T("Impossible de remonter le temps : vérifie ta connexion.")); });
}
/** la ligne « Mélanger » d'une fiche de genre : elle arrive une fois le Mélangeur chargé, et seulement s'il connaît cette musique */
function mixSlot(root: HTMLElement, id: string) { const s = el("div"); s.hidden = true; root.appendChild(s); void import("../melange/ui-melange").then(m => { const r = s.isConnected ? m.mixRow(id) : null; if (r) s.replaceWith(r); }).catch(() => { /* la fiche reste entière sans elle */ }); }
let relabel: (() => void) | null = null;
/** langue changée : redit les textes de l'Atlas */
export const relabelAtlas = () => { if (relabel) relabel(); };
function drawDecs(box: HTMLElement) {
  const x = box.scrollLeft; box.textContent = "";   // la rangée reste où elle était (sinon la décennie choisie sort de l'écran)
  [null, ...DECADES].forEach(d => {
    const b = btn("dchip" + (SET.dec === d ? " on" : ""), d ? decLabel(d) : T("Toutes"), () => { SET.dec = d; saveSet(); drawDecs(box); applyWorldFilter(); G?.redraw(); });
    if (!scenesWith(d)) b.disabled = true; box.appendChild(b);
  });
  box.scrollLeft = x;
}
/** famille choisie (mémorisée dans les réglages ph17:set) : masque les genres des autres familles ; la décennie les estompe */
const famPick = () => (typeof SET.fam === "string" && familyOf(SET.fam) ? SET.fam : null) as string | null;
function applyWorldFilter() { const f = famPick(); G?.redraw(); G?.setWorldFilter(g => !!time || (!!f && g.fam !== f), g => !activeIn(g, SET.dec)); }
export const startGlobe = () => G && G.start();
export const stopGlobe = () => { if (G) G.stop(); stopPreview(); };

/* ---------- voyages du globe : D'ABORD il se déplace, PUIS on affiche ----------
   Le lieu arrive toujours pile dans le cercle du viseur. Pendant le trajet, aucun encart (sinon le genre s'affichait
   alors que le globe finissait de glisser). La fiche, elle, monte sur le bas de l'écran : la caméra se décale alors
   pour garder le lieu visible, le cercle s'efface, et tout revient en place quand la fiche se referme. */
/** temps laissé pour voir le lieu dans le cercle avant que la fiche ne monte */
export const ARRIVE_MS = 700;
let travelling = false, travelT: ReturnType<typeof setTimeout> | undefined, aimLater: (() => void) | null = null, touches = 0;
let hideAim = () => {}, recentre: (() => void) | null = null;
const aimed = (f: () => void) => { if (travelling) aimLater = f; else f(); };
function landed() { clearTimeout(travelT); if (!travelling) return; travelling = false; const f = aimLater; aimLater = null; f?.(); }
function travel(id: string, o: FocusOpts = {}) {
  if (!G) { o.done?.(); return; } if (NAV.view() === "atlas") G.start();
  hideAim(); travelling = true; aimLater = null; clearTimeout(travelT); travelT = setTimeout(landed, (o.ms || 1400) + 1500);   // filet : trajet interrompu
  focusOn(id, {...o, done: () => { landed(); o.done?.(); }});
}
/** voyage, puis ouvre la fiche (sauf si l'on a repris la main entre-temps) */
function travelThen<X>(id: string, o: FocusOpts, ready: Promise<X>, open: (x: X) => void) {
  const my = ++touches;
  travel(id, {...o, done: async () => {
    const [x] = await Promise.all([ready, new Promise(r => setTimeout(r, ARRIVE_MS))]);
    if (my === touches && NAV.view() === "atlas" && !sheetIsOpen()) open(x);
  }});
}
/** place pour la fiche : le lieu monte au-dessus d'elle ; il reviendra dans le cercle à la fermeture */
function makeRoom(id: string, k: number) {
  landed(); if (!G) return;
  focusOn(id, {k, dy: Math.round(innerHeight * .27)});
  recentre = () => { travel(id, {k: G!.state.k, ms: 650}); G!.setActive(null); };
}

/* ---------- viseur : encart + extrait discret ---------- */
/** délai avant l'extrait du viseur (on ne joue rien si le globe ne fait que passer) */
export const AIM_PREVIEW_MS = 900;
const AIM: {sc: Scene | null; t: ReturnType<typeof setTimeout> | undefined; tok: number} = {sc: null, t: undefined, tok: 0};
const prevMem = new Map<string, {src: string; txt: string}>();
function stopPreview() { clearTimeout(AIM.t); AIM.tok++; if (!audP.paused) audP.pause(); const s = document.querySelector(".aimp .astat"); if (s) s.textContent = ""; }
function aimAt(sc: Scene | null, box: HTMLElement, ret: HTMLElement) {
  AIM.sc = sc; stopPreview(); ret.classList.toggle("lock", !!sc);
  if (!sc) { box.classList.remove("on"); return; }
  box.textContent = ""; box.style.setProperty("--a", sc.acc);
  box.append(el("span", "kick", sc.lieu.split(" · ")[0] + " · " + sc.annees.replace(/\s/g, "")), el("b", "", sc.nom), el("p", "", sc.histoire[0]));
  const st = el("span", "astat"); box.appendChild(st);
  box.appendChild(btn("pill cop", T("Ouvrir"), () => openScene(sc.id))); box.classList.add("on");
  if (P.state === "playing" || sheetIsOpen()) return;
  const tok = AIM.tok;
  AIM.t = setTimeout(async () => {
    st.textContent = T("♪ Je cherche un extrait…");
    let pv = prevMem.get(sc.id);
    if (!pv) {
      const items = itemsFor(sc, SET.dec).slice().sort(() => Math.random() - .5).slice(0, 2);
      for (const it of items) {
        const al = await resolve(it, -4); if (!al) continue;
        try { const tr = await tracksOf(al); const t = tr.find(x => x.src); if (t) { pv = {src: t.src!, txt: al.a + " — " + t.t}; break; } } catch (e) { /* suivant */ }
      }
      if (pv) prevMem.set(sc.id, pv);
    }
    if (tok !== AIM.tok || AIM.sc !== sc || P.state === "playing" || NAV.view() !== "atlas" || sheetIsOpen()) return;
    if (!pv) { st.textContent = T("Pas d'extrait pour l'instant"); return; }
    audP.src = pv.src; audP.currentTime = 0; const p = audP.play(); st.textContent = "♪ " + pv.txt;
    if (p) p.catch(() => { st.textContent = T("Touche la carte pour activer le son"); });
  }, AIM_PREVIEW_MS);
}

/* ---------- viseur sur un genre mondial (au zoom) : encart + extrait d'un artiste VÉRIFIÉ (sinon pas d'extrait) ---------- */
function aimAtWorld(g: WorldGenre, box: HTMLElement, ret: HTMLElement) {
  AIM.sc = null; stopPreview(); ret.classList.add("lock");
  box.textContent = ""; box.style.setProperty("--a", g.acc);
  box.append(el("span", "kick", g.ville + " · " + g.annees), el("b", "", g.nom));
  if (g.origine) box.appendChild(el("p", "", g.origine));
  const st = el("span", "astat"); box.appendChild(st);
  box.appendChild(btn("pill cop", T("Ouvrir"), () => openWorld(g.id))); box.classList.add("on");
  const arts = worldScene(g.id)?.arts || [];
  if (P.state === "playing" || sheetIsOpen() || !arts.length) return;
  const tok = AIM.tok;
  AIM.t = setTimeout(async () => {
    st.textContent = T("♪ Je cherche un extrait…");
    let pv = prevMem.get("w:" + g.id);
    if (!pv) {
      for (const a of arts.slice(0, 2)) {
        let al: Album | undefined; try { al = (await worldAlbums(a))[0]; } catch (e) { al = undefined; } if (!al) continue;
        try { const tr = await tracksOf(al); const t = tr.find(x => x.src); if (t) { pv = {src: t.src!, txt: al.a + " — " + t.t}; break; } } catch (e) { /* suivant */ }
      }
      if (pv) prevMem.set("w:" + g.id, pv);
    }
    if (tok !== AIM.tok || P.state === "playing" || NAV.view() !== "atlas" || sheetIsOpen()) return;
    if (!pv) { st.textContent = T("Pas d'extrait pour l'instant"); return; }
    audP.src = pv.src; audP.currentTime = 0; const p = audP.play(); st.textContent = "♪ " + pv.txt;
    if (p) p.catch(() => { st.textContent = T("Touche la carte pour activer le son"); });
  }, AIM_PREVIEW_MS);
}

/* ---------- genres voisins (pur : testé) : les plus proches sur la carte, même famille d'abord ---------- */
export function worldNeighbours(g: WorldGenre, n = 6): WorldGenre[] {
  return WORLD.filter(x => x.id !== g.id)
    .map(x => ({x, d: dist(g.ll, x.ll) * (x.fam === g.fam ? 1 : 1.8)}))
    .sort((a, b) => a.d - b.d).slice(0, n).map(o => o.x);
}

/* =====================================================================
   LA FICHE D'UN GENRE : la musique d'abord (30/12). Sans faire défiler : le nom, les deux gestes, et l'étagère de disques, qu'on écoute sur place.
   La photo du lieu tient dans l'en-tête ; l'histoire est dessous, repliée. Même fiche pour les 10 scènes détaillées et tous les genres du monde.
   ===================================================================== */
/** les deux gestes du genre : un disque au hasard sur la platine, ou tout le bac */
function genreActs(root: HTMLElement, sc: Scene, dec: () => number | null) {
  const acts = el("div", "sc-acts"), go = btn("big cop", null, () => sortir(sc, dec())); go.innerHTML = ICON.vinyl + "<span>" + T("Sortir un disque") + "</span>";
  acts.append(go, btn("big ghost", T("Remplir le bac"), () => { closeSheet(); NAV.bac(sc.id, dec()); })); root.appendChild(acts);
  setTimeout(() => { if (root.isConnected) void nextDisc(sc, dec()); }, 450);
}
/* ---------- fiche d'un genre mondial ---------- */
/** « Ville · Pays », ou le pays seul quand la ville est le pays (genres ajoutés le 06/12) */
/** « Bridgetown · Barbade · 1956– » ; dates inconnues : on ne montre pas de tiret */
/** sous l'étagère, à droite de « Tout voir » : ce que ses artistes viennent de sortir */
function newsLink(root: HTMLElement, id: string) {
  const all = root.querySelector(".shelf-all"); if (!all || !hasNews(id)) return;
  const row = el("div", "sh-row"), so = btn("sh-more", T("Sorties"), () => openSorties({genre: id})); so.insertAdjacentHTML("beforeend", ICON.right); all.replaceWith(row); row.append(all, so);
}
const place = (g: WorldGenre) => where(g) + (/\d/.test(g.annees) ? " · " + g.annees : "");
const where = (g: WorldGenre) => { const c = cn(g.pays); return g.ville && g.ville !== c ? g.ville + " · " + c : c; };
export function openWorld(id: string, o: {artist?: string} = {}) {
  const g = worldById.get(id); if (!g) return; time?.close(); stopPreview();
  markExplore({g: g.id, c: g.pays});   // passeport : genre découvert, pays visité
  makeRoom(id, 3.6);
  const fam = familyOf(g.fam), wsc = worldScene(g.id), link = WORLD_LINKS.get(g.id);
  const root = el("div", "scene wgenre"), photo = worldPhoto(g, 900); root.style.setProperty("--a", g.acc); const glow = lamp(root, "alb");
  genreHead(root, g.nom, place(g), photo);
  /* artistes vérifiés : leurs disques d'abord (s'il n'y en a aucun : juste la fiche) */
  if (wsc && wsc.arts && wsc.arts.length) {
    const arts = wsc.arts, ctx = {kind: "world", label: g.nom}; genreActs(root, wsc, () => null);
    const chips = el("div", "wg-arts"); root.appendChild(chips); const sh = shelf(root, "wg-albums", glow); let tok = {};
    newsLink(root, g.id);
    const card = (al: Album, a: Artist) => { const full = {...al, sc: wsc.id, cc2: g.pays, why: g.nom + " · " + a.n}; return discCard(cover(al), al.t, al.a + (al.year ? " · " + al.year : ""), String(al.id), () => albumSheet(full, {ctx}), async () => ({...full}), ctx); };
    /** un artiste, ou tous : un disque de chacun à son tour, jamais dix fois le même nom à la suite */
    const show = async (a: Artist | null, b: HTMLButtonElement) => {
      chips.querySelectorAll(".on").forEach(x => x.classList.remove("on")); b.classList.add("on"); const me = tok = {}; sh.wait();
      const who = a ? [a] : arts, got: {a: Artist; list: Album[]}[] = []; let shown = 0;
      const more = () => { const rows: [Album, Artist][] = []; for (let i = 0; i < 40; i++) for (const x of got) if (x.list[i]) rows.push([x.list[i], x.a]); return rows; };
      for (const x of who) {
        let list: Album[] = []; try { list = await worldAlbums(x); } catch (e) { list = []; } if (tok !== me || !root.isConnected) return;
        if (list.length) got.push({a: x, list}); if (!shown && got.length >= Math.min(4, who.length)) { shown = 1; sh.clear(); more().slice(0, SHELF_MAX).forEach(([al, y]) => sh.add(card(al, y))); requestAnimationFrame(sh.look); }
        if (!a && got.length >= SHELF_MAX && got.reduce((k, y) => k + y.list.length, 0) > 60) break;
      }
      const rows = more().slice(0, 60); if (!rows.length) { sh.note(T("Pas trouvé en écoute pour l'instant.")); return; }
      const keep = sh.box.scrollLeft; sh.clear(); rows.forEach(([al, y]) => sh.add(card(al, y))); sh.count(rows.length); sh.box.scrollLeft = keep; requestAnimationFrame(sh.look);
    };
    const first = o.artist ? arts.findIndex(a => ukey(a.n) === ukey(o.artist)) : -1;   // venu de la recherche : son artiste d'abord
    if (arts.length > 1) { const b = btn("wg-art", T("Tous"), () => void show(null, b)) as HTMLButtonElement; chips.appendChild(b); if (first < 0) requestAnimationFrame(() => void show(null, b)); }
    arts.forEach((a, i) => { const b = btn("wg-art", a.n, () => void show(a, b)) as HTMLButtonElement; chips.appendChild(b); if (i === first || arts.length === 1) requestAnimationFrame(() => { void show(a, b); if (i) b.scrollIntoView?.({inline: "center", block: "nearest"}); }); });
    root.appendChild(radioBtn(wsc.id, () => null));
  }
  mixSlot(root, g.id);
  /* famille, puis l'ADN */
  const meta = el("div", "wg-meta"); if (fam) { const f = el("span", "wg-fam", fam[1]); f.style.setProperty("--f", fam[2]); meta.appendChild(f); } g.adn.forEach(x => meta.appendChild(el("span", "wg-adn", x)));
  /* l'histoire écrite, puis la présentation Wikipédia (page vérifiée à l'avance), citée avec son lien et sa licence */
  const wk = link && (link.fr || link.en) ? el("div", "wg-wiki") : null; if (wk) wk.appendChild(el("p", "wg-wait", T("Wikipédia…")));
  const verified = wsc && wsc.arts && wsc.arts.length ? el("p", "curator", T("Atlas mondial") + " · " + tn(wsc.arts.length, "{n} artiste vérifié", "{n} artistes vérifiés")) : null;
  const story = genreStory(root, g.origine ? [g.origine] : [], photo, [wk, meta, verified], !wsc);
  if (wk && link) {
    const none = () => { wk.remove(); if (!g.origine) story.s.classList.add("bare"); };
    genreHistory(g.id, link.fr, link.en, link.qid).then(h => {
      wk.textContent = ""; if (!h) { none(); return; }
      if (!link.exact) wk.appendChild(el("div", "kick", T("Pour situer · {0}", {0: h.title})));
      wk.appendChild(el("p", "", trimText(h.text, 620)));
      const src = el("p", "wg-src"); src.append(T("Source : "), link_(h.url, T("Wikipédia") + langNote(h.lang) + " · " + h.title), T(" · texte sous licence "), link_("https://creativecommons.org/licenses/by-sa/4.0/deed.fr", "CC BY-SA 4.0"));
      wk.appendChild(src);
    }, none);
  }
  /* genres voisins (jamais mélangés au bac) */
  const nb = worldNeighbours(g);
  if (nb.length) {
    root.appendChild(el("h3", "sc-h3", T("Genres voisins")));
    const row = el("div", "wg-near");
    nb.forEach(x => { const b = btn("wg-nb", null, () => { closeSheet(); setTimeout(() => openWorld(x.id), 280); }); b.style.setProperty("--a", x.acc); b.append(el("b", "", x.nom), el("span", "", x.ville + " · " + x.annees)); row.appendChild(b); });
    root.appendChild(row);
  }
  openSheet(root, {half: true, closeButton: true});
}
/** albums d'un artiste vérifié d'un genre mondial (par ses identifiants), dans son époque du genre */
async function worldAlbums(a: Artist): Promise<Album[]> {
  const list = await artistAlbums(a, -4);
  return list.filter(al => inArtistEra(al, a) && !COMP_T.test(al.t));
}
const COMP_T = /best of|greatest|collection|essential|anthology|hits|karaoke/i;
const link_ = (href: string, txt: string) => link("", txt, href);

/* ---------- recherche : genres, pays, artistes, albums, titres (+ filtre par famille pour les genres) ----------
   Le catalogue d'abord (tout de suite, hors ligne) ; puis « Partout » : Apple Music (artistes, albums, titres en écoute). */
const find = findAny as unknown as (q: string) => Promise<WebFound>;
function searchSheet() {
  setTimeout(artistIndex, 380);   // prêt avant la première lettre
  openSearch({
    catalog: searchCatalog, web: find, land: openCountry, inLand: genresIn, fam: famPick,
    setFam: id => { SET.fam = id; saveSet(); applyWorldFilter(); },
    genre: (id, scene) => { closeSheet(); travelThen(id, {k: scene ? 3 : 3.6}, Promise.resolve(), () => scene ? openScene(id) : openWorld(id)); },
    /* toujours la page de l'artiste (avant : un artiste du catalogue envoyait sur le lieu de son genre) */
    artist: a => openArtist(a.n, {dz: a.dz || undefined, am: a.am || undefined}),
    pick: async x => { const al = await resolve(x.it, -6), sc = SC.get(x.scene); return al && {...al, y0: x.it.y, year: x.it.y, sc: x.scene, cc2: sc ? sc.pays : undefined}; }
  });
}
/** la page d'un artiste, d'après son nom (Platine, Shop) ; « A & B » introuvable → A */
export function openArtist(n: string, o: {dz?: number; am?: number; shop?: boolean} = {}) {
  const a = knownArtist(n), k = ukey(a?.n || n), c = artistIndex().find(({a: x, r}) => r.k === k && (!o.dz || !x.dz || x.dz === o.dz) && (!o.am || !x.am || x.am === o.am))?.a;
  artistPage(a?.n || n, {dz: o.dz || c?.dz, am: o.am || c?.am, ja: a?.ja, fans: c?.gem ? c.f : undefined, shop: o.shop, genres: (c?.at || []).map(x => ({id: x.id, nom: x.nom})), retry: m => openArtist(m, {shop: o.shop})});
}

/* ---------- une scène : histoire, époques, disques ---------- */
export function openScene(id: string, o: {dec?: number | null; banner?: HTMLElement | null} = {}) {
  const sc = SC.get(id); if (!sc) return; time?.close(); curScene = sc; stopPreview();
  markExplore({sc: sc.id, c: sc.pays});
  makeRoom(id, 3);
  let dec = o.dec !== undefined ? o.dec : (SET.dec && itemsFor(sc, SET.dec).length ? SET.dec : null);
  const root = el("div", "scene"), photo = photoUrl(sc.photo, 900), ctx = {kind: "scene", label: sc.nom}; root.style.setProperty("--a", sc.acc); const glow = lamp(root, "alb");
  genreHead(root, sc.nom, sc.lieu + " · " + sc.annees, photo);
  if (o.banner) root.appendChild(o.banner);
  genreActs(root, sc, () => dec);
  const chips = el("div", "sc-decs"); root.appendChild(chips); const sh = shelf(root, "grid3", glow); newsLink(root, sc.id);
  const draw = () => {
    chips.textContent = "";
    [null, ...sc.decs].forEach(d => { const n = itemsFor(sc, d).length; chips.appendChild(btn("dchip" + (dec === d ? " on" : ""), (d ? decLabel(d) : T("Toutes")) + " · " + n, () => { dec = d; draw(); })); });
    sh.clear(); const has = (it: CurItem) => resolvedSync(it) ? 0 : 1, L = [...itemsFor(sc, dec)].sort((a, b) => has(a) - has(b));   // ce qui s'écoute d'abord
    L.forEach((it, i) => {
      const full = async () => { const al = await resolve(it, -6); return al ? {...al, y0: it.y, year: it.y, sc: sc.id, cc2: sc.pays, why: T("Sélection {0}", {0: sc.nom})} : null; };
      const face = typoSleeve(it, sc), c = discCard(face, it.t, it.a + " · " + it.y, it.a + it.t, async () => {
        const al = await full(); if (!al) { toast(T("Pas encore trouvé en écoute · cherche-le en vinyle")); NAV.shop({a: it.a, t: it.t, year: it.y, y0: it.y}); closeSheet(); return; }
        albumSheet(al, {ctx});
      }, full, ctx);
      if (isSeen(it)) c.appendChild(el("i", "seen", T("déjà proposé"))); sh.add(c);
      resolve(it, i < 4 ? -3 : -1).then(al => { if (!c.isConnected) return; if (!al) { c.querySelector(".ac-hear")?.remove(); return; } if (!al.cover) return; face.replaceWith(cover(al)); if (i < 2) sh.look(); });
    });
    sh.count(L.length);
  };
  draw(); root.appendChild(radioBtn(sc.id, () => dec)); mixSlot(root, sc.id);
  genreStory(root, sc.histoire, photo, [el("p", "curator", T("Sélection Tuneaway · albums de référence, puis tout le catalogue"))]);
  openSheet(root, {half: true, closeButton: true});
}
/** le prochain disque du genre, cherché (avec le début de sa musique) dès que la fiche est ouverte : « Sortir un disque » n'attend plus rien */
let drawn: {k: string; al: Album | null; job: Promise<Album | null>} | null = null;
function nextDisc(sc: Scene, dec: number | null) {
  const k = sc.id + "/" + (dec || ""); if (drawn?.k === k && !(drawn.al && isSeen(drawn.al))) return drawn;
  const d: NonNullable<typeof drawn> = {k, al: null, job: makeStream({sc: sc.id, dec, strict: !!sc.world}).next(1).then(([al]) => { if (!al) { if (drawn === d) drawn = null; return null; } d.al = al; void warmDisc(al); return al; }, () => { if (drawn === d) drawn = null; return null; })};   // genre mondial : strict, jamais de voisins
  return drawn = d;
}
async function sortir(sc: Scene, dec: number | null) {
  const d = nextDisc(sc, dec); if (!d.al) toast(T("Je fouille le bac {0}…", {0: sc.nom}));
  const al = d.al || await d.job; if (drawn === d) drawn = null;
  if (!al) { toast(T("Tu as tout vu dans cette époque. Change de décennie, ou active « revoir » dans Réglages.")); return; }
  markSeen(al); closeSheet();
  NAV.play(al, {ctx: {kind: "scene", label: sc.nom + (dec ? " · " + decLabel(dec) : "")}});
}

/* ---------- « Ailleurs » : sauter loin ---------- */
async function ailleurs() {
  const from = curScene ? curScene.id : (P.al && P.al.sc) || null;
  const pick = farScene(from); if (!pick) { toast(T("Tout a déjà été proposé. Réglages → revoir les disques déjà proposés.")); return; }
  toast(T("Cap sur {0}…", {0: pick.sc.lieu.split(" · ")[0]})); closeSheet();
  const s = makeStream({sc: pick.sc.id, dec: pick.dec, adv: 0});
  const pr = s.next(1);
  travelThen(pick.sc.id, {k: 3, ms: 1700}, pr, ([al]) => {
    let banner: HTMLElement | null = null;
    if (al) {
      banner = el("div", "farban"); banner.appendChild(cover(al));
      const t = el("div"); t.append(el("div", "kick", T("Ailleurs · {0} · {1}", {0: pick.sc.lieu.split(" · ")[0], 1: (al.y0 || decLabel(pick.dec))})), el("b", "", al.t), el("span", "", al.a)); banner.appendChild(t);
      const b = svgBtn("pp sm", ICON.play, T("Sortir le disque"), () => { markSeen(al); closeSheet(); NAV.play(al, {ctx: {kind: "far", ...lbl(tk("Ailleurs · {0}"), {0: pick.sc.nom})}}); });
      banner.append(b, keepBtn(() => al, "rb"));
    }
    openScene(pick.sc.id, {dec: pick.dec, banner});
  });
}

/* ---------- l'avion : Tokyo 1983 → Lagos 1975 → Paris 1998 ---------- */
/** « Découvrir des artistes » : uniquement ce genre, un morceau par artiste, sans fin */
function radioBtn(id: string, dec: () => number | null) {
  const b = btn("sc-radio", null, () => { stopPreview(); closeSheet(); void startRadio({sc: id, dec: dec()}); }); b.innerHTML = ICON.compass;
  const d = el("div"); d.append(el("b", "", T("Découvrir des artistes")), el("span", "", T("Un morceau de chacun, puis le suivant"))); b.append(d, el("i", "", "→")); return b;
}
async function flightSheet() {
  const root = el("div", "vol");
  const map = routeMap(), tk = el("div", "ticket"); for (let k = 0; k < 3; k++) tk.appendChild(el("i", "stop-g"));
  const h = el("h2", "sh-h", T("Trois escales, trois époques")); root.append(map.el, h, tk);
  const go = btn("big cop", T("Embarquer")); go.disabled = true; root.appendChild(go);
  root.appendChild(btn("big ghost", T("Autre itinéraire"), () => flightSheet()));
  openSheet(root, {closeButton: true});
  const from = curScene ? curScene.id : (P.al && P.al.sc) || null;
  const stops = await flightRoute(from);
  if (!tk.isConnected) return;
  tk.textContent = "";
  if (stops.length < 2) { tk.appendChild(el("p", "muted", T("Pas assez de disques inédits pour un vol. Réglages → revoir les disques déjà proposés."))); return; }
  /* chaque escale peut être retirée avant de partir (il en reste toujours au moins une) */
  const draw = (first = false) => {
    tk.textContent = ""; map.set(stops.map(s => ({ll: s.sc.ll, y: s.y, al: s.al})), first); h.textContent = [T("Une escale"), T("Deux escales, deux époques"), T("Trois escales, trois époques")][stops.length - 1];
    stops.forEach((s, k) => {
      const r = el("div", "stop"), city = s.sc.lieu.split(" · ")[0], p = btn("sq-hear", null), ic = el("i", "hic"); p.append(cover(s.al), ic); hear(p, "vol:" + s.al.id, s.al.t, () => ({al: s.al}), ic);
      const t = el("div"); t.append(el("span", "kick", city + " · " + s.y), el("b", "", s.al.t), el("span", "", s.al.a)); r.append(p, t);
      if (stops.length > 1) r.appendChild(svgBtn("stop-x", ICON.x, T("Passer l'escale {0}", {0: city}), () => { stops.splice(k, 1); draw(); }));
      tk.appendChild(r);
    });
  };
  draw(true);
  go.disabled = false;
  go.onclick = () => {
    stops.forEach(s => markSeen(s.al)); markFlight(stops.length); closeSheet();
    const label = T("Vol · {0}", {0: flightLabel(stops)});
    NAV.play(stops[0].al, {queue: stops.slice(1).map(s => s.al), ctx: {kind: "vol", label}});
    G?.focusScene(stops[0].sc.id, {k: 2.6});
  };
}
export const sceneOpen = (id: string) => openScene(id);
export const seenTotal = () => seenCount();
