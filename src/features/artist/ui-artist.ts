/* =====================================================================
   PAGE D'UN ARTISTE (demande de Tao, 26/12) : la même depuis l'Atlas, la Platine et le Shop.
   Photo (Wikimedia Commons) · présentation (Wikipédia) · ses albums et ses titres (Apple Music) · ses genres dans l'Atlas.
   shop = toucher un album ouvre sa fiche vinyle ; sinon sa fiche d'écoute.
   ===================================================================== */
import "./artist.css";
import {el, btn, link, cover, openSheet, closeSheet, sec} from "../../core/dom";
import {loadArtist, freshArtist, readyDisco} from "../../services/data";
import {artistCard, artistAm, artistBio} from "../../services/artist-info";
import {albumSheet} from "../../shared/ui-common";
import {NAV} from "../../app/nav";
import {appleAff} from "../money/money";
import type {Album} from "../../core/types";
import type {Artist} from "../discovery/types";
import {t as T, langNote} from "../../i18n/i18n";
const albumsOf = loadArtist as unknown as (a: Artist, prio?: number) => Promise<Album[]>;
const COMP = /best of|greatest|collection|essential|anthology|hits|karaoke/i;
/** présentation affichée d'abord ; le reste avec « Lire la suite » */
export const BIO_SHORT = 380, ALBUMS_FIRST = 12;
export interface ArtistPage { dz?: number; am?: number; ja?: string | null; shop?: boolean; genres?: {id: string; nom: string}[]; /** « A & B » introuvable → A */ retry?: (n: string) => void }
/** coupe à la fin d'une phrase (sinon d'un mot) */
export function shortBio(s: string, max = BIO_SHORT) {
  if (s.length <= max + 80) return s;
  const cut = s.slice(0, max), i = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("。")); return i > max * .45 ? cut.slice(0, i + 1) : cut.replace(/\s+\S*$/, "") + "…";
}
export function artistPage(n: string, o: ArtistPage = {}) {
  const root = el("div", "art-page"), hero = el("div", "art-hero"), id = el("div", "art-id"), kick = el("div", "kick", T("Artiste"));
  id.append(kick, el("h2", "", n)); hero.append(el("i"), id); root.appendChild(hero);
  const bio = el("div", "art-bio"); bio.appendChild(el("p", "muted", "…")); root.appendChild(bio);
  if (o.genres && o.genres.length) { const g = el("div", "art-g"); o.genres.slice(0, 6).forEach(x => g.appendChild(btn("dchip", x.nom, () => { closeSheet(); setTimeout(() => NAV.scene(x.id), 280); }))); root.appendChild(g); }
  const discs = el("div"), grid = el("div", "wg-albums"), tops = el("div"); grid.appendChild(el("p", "muted", "…")); discs.append(sec("", T("Albums")), grid); root.append(discs, tops);
  openSheet(root, {tall: true, closeButton: true});
  const open = (al: Album, why: string) => { if (o.shop) { closeSheet(); NAV.shop(al); } else albumSheet({...al, why}, {ctx: {kind: "search", label: n}}); };
  const card = artistCard(n, o).catch(() => null);
  void card.then(c => {
    if (!c) return;
    if (c.top.length) {
      tops.appendChild(sec("", T("Titres")));
      c.top.forEach(x => { const r = btn("lrow", null, () => open(x.al, x.t)), d = el("div"); d.append(el("b", "", x.t), el("span", "", x.al.t)); r.append(cover(x.al), d); tops.appendChild(r); });
    }
    if (c.am) root.appendChild(link("srcbtn", T("Écouter sur Apple Music") + " ↗", appleAff("https://music.apple.com/fr/artist/" + c.am)));
  });
  /* présentation : la fiche de CET artiste (son numéro), jamais celle d'un homonyme */
  void card.then(c => artistBio(n, {dz: o.dz, am: o.am || (c && c.am), ja: o.ja})).then(h => {
    if (h && h.pic) { const pic = h.pic, im = new Image(); im.alt = ""; im.decoding = "async"; im.onload = () => { hero.classList.add("ok"); hero.after(link("art-credit", T("Photo") + " · " + pic.by + " ↗", pic.url)); }; im.onerror = () => im.remove(); im.src = pic.src; hero.prepend(im); }
    bio.textContent = ""; if (!h || !h.text) { bio.appendChild(el("p", "muted", T("Pas d'article trouvé pour cet artiste."))); return; }
    const p = el("p", "", shortBio(h.text)); bio.appendChild(p);
    if (p.textContent !== h.text) { const more = btn("lnk", T("Lire la suite"), () => { p.textContent = h.text; more.remove(); }); bio.appendChild(more); }
    bio.appendChild(link("src", T("Wikipédia") + langNote(h.lang) + " · CC BY-SA ↗", h.url));
  }, () => { bio.textContent = ""; bio.appendChild(el("p", "muted", T("Wikipédia ne répond pas pour l'instant."))); });
  /* ses albums, du plus récent au plus ancien */
  const drawAlbums = (list: Album[]) => {
    grid.textContent = ""; discs.querySelector(".art-more")?.remove();
    const L = list.filter(al => !COMP.test(al.t)).sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0)), lead = n.split(/\s*(?:&|,|\bfeat\.?|\band\b|\s[x×]\s)\s*/i)[0];
    if (!L.length && !o.dz && !o.am && lead && lead !== n && o.retry) { if (root.isConnected) o.retry(lead); return; }
    if (!L.length) { grid.appendChild(el("p", "muted", T("Pas trouvé en écoute pour l'instant."))); return; }
    const one = (al: Album) => { const b = btn("acard", null, () => open(al, n)), m = el("div", "am"); m.append(el("b", "", al.t), el("span", "", al.year ? String(al.year) : al.a)); b.append(cover(al), m); return b; };
    L.slice(0, ALBUMS_FIRST).forEach(al => grid.appendChild(one(al)));
    if (L.length > ALBUMS_FIRST) { const more = btn("lnk art-more", T("Voir les {n} autres", {n: L.length - ALBUMS_FIRST}), () => { more.remove(); L.slice(ALBUMS_FIRST).forEach(al => grid.appendChild(one(al))); }); discs.appendChild(more); }
  };
  void (async () => {
    /* liste préparée à l'avance : tout de suite, avant toute réponse d'Apple */
    const ready = await (async () => (readyDisco as unknown as (a: {n: string; am: number | null}) => Promise<Album[] | null>)({n, am: o.am || null}))().catch(() => null); if (ready && ready.length) drawAlbums(ready);
    const am = await artistAm(n, o).catch(() => null), a = {n, ja: o.ja || null, c: "", dec: [], tier: 2, m: [], am, anyEra: true}, list = ready && ready.length ? ready : await albumsOf(a, -4); if (list !== ready) drawAlbums(list);
    /* sorti depuis que la liste a été préparée : ajouté dès qu'Apple répond */
    try { const now = await (freshArtist as unknown as (a: Artist, had: Album[]) => Promise<Album[]>)(a, list); if (now !== list && root.isConnected) drawAlbums(now); } catch (e) { /* la liste déjà affichée reste */ }
  })().catch(() => { grid.textContent = ""; grid.appendChild(el("p", "muted", T("Pas trouvé en écoute pour l'instant."))); });
}
