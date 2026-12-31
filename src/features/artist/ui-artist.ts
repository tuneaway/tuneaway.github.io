/* =====================================================================
   PAGE D'UN ARTISTE (demande de Tao, 26/12 ; refaite le 30/12 comme la fiche d'un genre : la musique d'abord).
   Sa photo en bandeau, puis tout de suite les deux gestes, ses disques et ses titres, qu'on écoute sur place ; ses genres et sa vie dessous.
   Photo (Wikimedia Commons) · présentation (Wikipédia) · albums et titres (Apple Music).
   shop = toucher un album ouvre sa fiche vinyle ; sinon sa fiche d'écoute.
   ===================================================================== */
import "./artist.css";
import {ICON, el, btn, link, cover, openSheet, closeSheet, sec, svgBtn, toast} from "../../core/dom";
import {loadArtist, freshArtist, readyDisco} from "../../services/data";
import {artistCard, artistAm, artistBio, type ArtistTop} from "../../services/artist-info";
import {SET, saveSet, setFollow} from "../../core/store";
import {albumSheet} from "../../shared/ui-common";
import {hear} from "../../shared/hear";
import {discCard, genreStory, shelf} from "../../shared/shelf";
import {NAV} from "../../app/nav";
import {lamp} from "../../app/aura";
import {P, warmDisc} from "../platine/player";
import {bacOwn} from "../bac/ui-bac";
import {listStream} from "../genres/crate";
import {followed} from "../sorties/who";
import {plain} from "../sorties/agenda";
import {ukey} from "../../core/util";
import {appleAff} from "../money/money";
import {numberOf} from "../../data/numeros";
import type {Album} from "../../core/types";
import type {Artist} from "../discovery/types";
import {fansText} from "../discovery/discover";
import {t as T, tn, langNote} from "../../i18n/i18n";
const albumsOf = loadArtist as unknown as (a: Artist, prio?: number) => Promise<Album[]>;
const COMP = /best of|greatest|collection|essential|anthology|hits|karaoke/i;
export interface ArtistPage { dz?: number; am?: number; ja?: string | null; shop?: boolean; /** une pépite : sa notoriété, écrite sous son nom */ fans?: number; genres?: {id: string; nom: string}[]; /** « A & B » introuvable → A */ retry?: (n: string) => void }
/** « 1958–1993 », « 2001 », ou rien quand les années manquent ; back = de la fin vers le début */
export function span(list: Album[], back = false) {
  const Y = list.map(al => Number(al.year) || 0).filter(Boolean); if (!Y.length) return "";
  const a = Math.min(...Y), b = Math.max(...Y); return a === b ? String(a) : back ? b + "–" + a : a + "–" + b;
}
/** du premier disque au dernier ; sans année = à la fin */
export const byYear = (list: Album[]) => [...list].sort((a, b) => (Number(a.year) || 9999) - (Number(b.year) || 9999));
export function artistPage(n: string, o: ArtistPage = {}) {
  const root = el("div", "art-page scene"), hero = el("div", "art-hero"), id = el("div", "art-id"), ctx = {kind: "search", label: n};
  id.append(el("div", "kick", T("Artiste")), el("h2", n.length > 27 ? "xl" : n.length > 14 ? "long" : "", n)); if (o.fans !== undefined) id.appendChild(el("p", "art-few", fansText(o.fans, true))); hero.appendChild(id); root.appendChild(hero);
  /* suivre : ses nouveaux disques arrivent dans « Sorties » (Collection) */
  let num = o.am || null; const fol = btn("art-fol", null, () => { const now = !followed(n); setFollow(n, num, now); mark(); if (now && !SET.followTold) { SET.followTold = true; saveSet(); toast(T("Ses nouveaux disques arrivent dans le Shop, onglet Sorties")); } });
  const mark = () => { const yes = followed(n); fol.innerHTML = yes ? ICON.check : ICON.plus; fol.appendChild(el("span", "", yes ? T("Suivi") : T("Suivre"))); fol.classList.toggle("on", yes); fol.setAttribute("aria-pressed", String(yes)); }; mark();
  const glow = lamp(root, "alb"); let lit = false; glow(null);                     // la fiche prend la lumière de la photo, sinon du premier album
  const open = (al: Album, why: string) => { if (o.shop) { closeSheet(); NAV.shop(al); } else albumSheet({...al, why}, {ctx}); };

  /* ---------- les deux gestes : un disque au hasard sur la platine, ou tous ses disques dans le bac, du premier au dernier ---------- */
  let L: Album[] = [], pick: Album | null = null;
  const acts = el("div", "sc-acts"), out = btn("big cop", null, () => { if (!pick) return; const al = pick; closeSheet(); NAV.play({...al, why: n}, {ctx}); });
  out.innerHTML = ICON.vinyl + "<span>" + T("Sortir un disque") + "</span>";
  acts.append(out, btn("big ghost", T("Remplir le bac"), () => {
    if (!L.length) return; const all = L; closeSheet();
    bacOwn({label: () => n, kick: () => [tn(all.length, "{n} disque", "{n} disques"), span(all)].filter(Boolean).join(" · "), stream: given => listStream(all, given)}); NAV.go("bac");
  })); root.appendChild(acts);
  const choose = () => { const other = L.filter(al => al.id !== P.al?.id), from = other.length ? other : L; pick = from[Math.floor(Math.random() * from.length)] || null; if (pick) void warmDisc(pick); };

  const sh = shelf(root, "wg-albums", glow), tops = el("div"), row = el("div", "art-row"), years = btn("art-years", null, () => { SET.artLate = !SET.artLate; saveSet(); fill(); sh.box.scrollLeft = 0; requestAnimationFrame(sh.look); }); years.hidden = true; sh.wait();
  const all = root.querySelector(".shelf-all"); if (all) row.append(all, years); root.append(row, tops);
  if (o.genres && o.genres.length) { const g = el("div", "art-g"); o.genres.slice(0, 6).forEach(x => g.appendChild(btn("dchip", x.nom, () => { closeSheet(); setTimeout(() => NAV.scene(x.id), 280); }))); root.append(sec("", T("Genres")), g); }
  const src = el("p", "art-src"), story = genreStory(root, [], null, [src], false, T("Biographie")); story.s.classList.add("art-bio"); story.s.hidden = true;
  openSheet(root, {tall: true, closeButton: true});
  /* « Suivre » reste en haut, en face de la croix */
  const grab = root.parentElement?.querySelector(".grab"); fol.addEventListener("pointerdown", e => e.stopPropagation()); grab?.appendChild(fol);

  /* le bandeau n'est jamais vide : la pochette de son disque le plus connu, en attendant sa photo (ou à sa place, s'il n'en a pas) */
  let faced = false;
  const face = (al?: Album | null) => {
    const u = al && !faced && !hero.matches(".ok,.none") ? cover(al, true).querySelector("img")?.src : ""; if (!u) return; faced = true;
    const im = new Image(); im.alt = ""; im.decoding = "async"; im.referrerPolicy = "no-referrer"; im.className = "art-face"; im.onload = () => { im.classList.add("in"); grab?.classList.add("onpic"); }; im.onerror = () => { im.remove(); hero.classList.add("none"); }; im.src = u; hero.prepend(im);
  };
  const bare = () => { if (!faced) hero.classList.add("none"); };
  const card = artistCard(n, o).catch(() => null);
  const song = (x: ArtistTop) => {
    const r = el("div", "hrow"), k = "titre:" + x.al.id + x.t, get = () => ({al: {...x.al, why: n}, ctx, at: {i: 0, n: x.t}}), m = hear(btn("hmain", null), k, x.t, get, el("i")), d = el("div"), side = el("div", "hacts");
    /* un single porte le nom de son titre : l'année en dit plus */
    const same = ukey(plain(x.t)) === ukey(plain(x.al.t)); d.append(el("b", "", x.t), el("span", "", same ? String(x.al.year || n) : x.al.t)); m.append(cover(x.al), d);
    side.append(hear(btn("hb play", null), k, x.t, get), o.shop ? svgBtn("hb", ICON.shop, T("Fiche vinyle (Shop)"), () => open(x.al, x.t)) : svgBtn("hb", ICON.vinyl, T("Fiche du disque"), () => open(x.al, x.t))); r.append(m, side); return r;
  };
  void card.then(c => {
    if (!c) return; face(c.top[0]?.al);
    if (c.top.length) { const list = el("div", "hlist"); c.top.forEach(x => list.appendChild(song(x))); tops.append(sec("", T("Titres")), list); }
    if (c.am) root.appendChild(link("srcbtn", T("Écouter sur Apple Music") + " ↗", appleAff("https://music.apple.com/fr/artist/" + c.am)));
  });
  /* sa vie : la fiche de CET artiste (son numéro), jamais celle d'un homonyme ; rien trouvé = la page s'en passe */
  void card.then(c => artistBio(n, {dz: o.dz, am: o.am || (c && c.am), ja: o.ja})).then(h => {
    if (h && h.pic) {
      const pic = h.pic, im = new Image(); im.alt = ""; im.decoding = "async"; im.referrerPolicy = "no-referrer"; im.onerror = () => { im.remove(); bare(); };
      im.onload = () => { lit = true; glow(pic.src); hero.classList.add("ok"); im.classList.add("in"); grab?.classList.add("onpic"); setTimeout(() => hero.querySelector(".art-face")?.remove(), 700); src.appendChild(link("art-credit", T("Photo") + " · " + pic.by + "\u00a0↗", pic.url)); story.s.hidden = false; }; im.src = pic.src; hero.insertBefore(im, id);
    } else bare();
    if (!h || !h.text) { story.more.remove(); story.s.classList.add("bare"); return; }
    story.full.appendChild(el("p", "", h.text)); src.prepend(link("src", T("Wikipédia") + langNote(h.lang) + " · CC BY-SA\u00a0↗", h.url)); story.s.hidden = false;
  }, bare);

  /* ---------- ses albums, du premier au dernier (ou l'inverse : l'intervalle des années retourne l'étagère) ---------- */
  const fill = () => {
    const at = sh.box.scrollLeft, late = !!SET.artLate, A = late ? [...L].reverse() : L; sh.clear();
    A.forEach(al => sh.add(discCard(cover(al), al.t, al.year ? String(al.year) : al.a, "a" + al.id, () => open(al, n), async () => ({...al, why: n}), ctx))); sh.count(A.length); sh.box.scrollLeft = at;
    const s = span(L, late); years.hidden = !s || L.length < 2; years.classList.toggle("late", late); years.innerHTML = ICON.sort; years.prepend(el("span", "", s)); years.setAttribute("aria-label", late ? T("Du plus récent au premier") : T("Du premier au plus récent"));
  };
  const drawAlbums = (list: Album[]) => {
    const own = list.filter(al => !COMP.test(al.t)), A = byYear(own.length ? own : list), lead = n.split(/\s*(?:&|,|\bfeat\.?|\band\b|\s[x×]\s)\s*/i)[0];
    if (!A.length && !o.dz && !o.am && lead && lead !== n && o.retry) { if (root.isConnected) o.retry(lead); return; }
    L = A; acts.hidden = !A.length; if (!A.length) { sh.note(T("Pas trouvé en écoute pour l'instant.")); return; }
    fill(); void card.then(() => face(A[0])); if (!lit) glow((SET.artLate ? A[A.length - 1] : A[0]).cover); if (!pick || !A.some(al => al.id === pick!.id)) choose();
  };
  void (async () => {
    /* liste préparée à l'avance : tout de suite, avant toute réponse d'Apple */
    const prepared = async (am: number | null) => (readyDisco as unknown as (a: {n: string; am: number | null}) => Promise<Album[] | null>)({n, am}), known = o.am || o.dz ? null : numberOf(n);
    const ready = await prepared(o.am || null).then(A => A && A.length || !known ? A : prepared(known)).catch(() => null); if (ready && ready.length) drawAlbums(ready);
    const am = await artistAm(n, o).catch(() => null); num = num || am; const a = {n, ja: o.ja || null, c: "", dec: [], tier: 2, m: [], am, anyEra: true}, list = ready && ready.length ? ready : await albumsOf(a, -10); if (list !== ready) drawAlbums(list);
    /* sorti depuis que la liste a été préparée : ajouté dès qu'Apple répond */
    try { const now = await (freshArtist as unknown as (a: Artist, had: Album[]) => Promise<Album[]>)(a, list); if (now !== list && root.isConnected) drawAlbums(now); } catch (e) { /* la liste déjà affichée reste */ }
  })().catch(() => { acts.hidden = !L.length; if (!L.length) sh.note(T("Pas trouvé en écoute pour l'instant.")); });
}
