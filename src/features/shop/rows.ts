/* =====================================================================
   DES VINYLES EN LIGNES : ce que le Shop et « Mes vinyles » ont en commun. Une ligne de disque qui s'écoute, l'édition écrite en une ligne,
   la pochette retrouvée quand elle manque, la mention Discogs obligatoire, et la recherche « d'abord les miens, puis de quoi en ajouter ».
   ===================================================================== */
import {btn, cover, el, ICON, link, sec, svgBtn, toast} from "../../core/dom";
import {akey, setCover, type VinylEdition} from "../../core/store";
import {bareTitle, enough, ukey} from "../../core/util";
import {appleArtistCover, appleCover, findAny, resolveItem, searchAlbumsAny} from "../../services/data";
import {mbAlbum} from "../../services/liner";
import {drawable, loadPic} from "../../shared/poster";
import {hear} from "../../shared/hear";
import {findSound} from "../../shared/sound";
import type {CurItem} from "../discovery/types";
import type {Album} from "../../core/types";
import {lbl, t as T, tk} from "../../i18n/i18n";

const searchAny = searchAlbumsAny as unknown as (q: string) => Promise<Album[]>;
/** attente après la dernière frappe avant de chercher */
export const SEARCH_DEBOUNCE_MS = 380;
/** conditions de l'API Discogs : « Data provided by Discogs. » à côté des données, en lien vers la page Discogs qui les porte */
export const DGS_ATTR = "Data provided by Discogs";
export const dgsAttrLink = (href: string, dot = true) => link("dgsattr", DGS_ATTR + (dot ? "." : ""), href);
/** texte traduit qui finit par « Data provided by Discogs » : le début en texte, la mention en lien */
export const withDgsLink = (box: HTMLElement, txt: string, href: string) => {
  const i = txt.lastIndexOf(DGS_ATTR);
  box.append(document.createTextNode(i >= 0 ? txt.slice(0, i) : txt + " "), dgsAttrLink(href, i < 0 || txt.slice(i + DGS_ATTR.length).startsWith(".")));
  return box;
};

export const row2 = (b: string, s: string) => { const d = el("div"); d.append(el("b", "", b), el("span", "", s)); return d; };
/** « 1982 · Japon · Moon · MOON-28008 » */
export const editionLine = (e: Pick<VinylEdition, "y" | "c" | "label" | "catno">) => [e.y ? String(e.y) : "", e.c, e.label, String(e.catno || "").split(",")[0].trim()].filter(Boolean).join(" · ");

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
export function myCover(al: Album, share = false) {
  const c = cover(al), seek = () => void findCover(al).then(u => { if (!u) return; setCover(al, u); const n = cover({...al, cover: u}); c.className = n.className; c.style.background = ""; c.replaceChildren(...n.childNodes); });
  if (!al.cover) seek(); else if (!drawable(al.cover)) { c.querySelector("img")?.addEventListener("error", seek); if (share) void findCover(al); }   // image à partager : cherchée d'avance
  return c;
}

/* ---------- écouter un disque depuis le Shop ---------- */
export const SHOP_CTX = () => ({ctx: {kind: "shop", ...lbl(tk("Shop"))}});
/** disque prêt à être écouté : tel quel, ou retrouvé (wishlist et vinyles venus de Discogs ou d'un code-barres) */
export async function withSound(al: Album, b: HTMLButtonElement): Promise<Album | null> {
  if (al.id) return al;
  b.disabled = true; const x = await findSound(al); b.disabled = false;
  if (!x) toast(T("Pas trouvé en écoute pour l'instant"));
  return x;
}
/** le disque s'écoute sur place : le mini-lecteur suffit, la platine reste à un appui */
export const fromShop = (al: Album, b: HTMLButtonElement, ctx: () => {ctx: unknown} = SHOP_CTX) => async () => { const x = await withSound(al, b); return x && {al: {...x}, ...ctx()}; };
/** ligne de disque + bouton lecture à côté */
export function playRow(row: HTMLElement, al: Album, ctx: () => {ctx: unknown} = SHOP_CTX) {
  const w = el("div", "lplay"), b = btn("rb", null); hear(b, "shop:" + akey(al), al.t, fromShop(al, b, ctx));
  w.append(row, b); return w;
}

/* ---------- recherche dans la wishlist et la collection : d'abord les siens, puis de quoi en ajouter d'un geste ---------- */
export interface ListQ { q: string; found: Album[] | null }
export interface ListOpts { S: ListQ; mine(): Album[]; draw(box: HTMLElement, q: string): void; /** ce qu'on dit et ce qu'on fait en ajoutant un disque trouvé */ add(al: Album): void; addName(t: string): string; open(al: Album): void; /** boutons sous la recherche */ acts: HTMLElement[] }
export const hit = (al: Pick<Album, "a" | "t">, q: string) => { const k = ukey(q); return !k || [al.t + al.a, al.a + al.t, al.a, al.t].some(x => ukey(x).includes(k)); };
export function listSearch(body: HTMLElement, {S, mine, draw, add, addName, open, acts}: ListOpts) {
  const s = el("label", "search"); s.innerHTML = ICON.search;
  const inp = el("input"); inp.type = "search"; inp.placeholder = T("Artiste ou album…"); inp.enterKeyHint = "search"; inp.autocomplete = "off"; inp.setAttribute("aria-label", T("Chercher un disque")); inp.value = S.q;
  const wipe = svgBtn("search-x", ICON.x, T("Effacer"), e => { e.preventDefault(); inp.value = ""; inp.dispatchEvent(new Event("input")); inp.focus(); });
  s.append(inp, wipe); body.appendChild(s);
  const two = el("div", "shop-two" + (acts.length > 1 ? " pair" : "")); two.append(...acts); body.appendChild(two);
  const box = el("div"), more = el("div", "shopres"); body.append(box, more);
  const showFound = () => {
    more.textContent = ""; if (!S.found) return;
    const have = new Set(mine().map(x => akey(x))), L = S.found.filter(al => !have.has(akey(al)));
    if (!L.length) return; more.appendChild(sec("", T("Ajouter")));
    L.slice(0, 10).forEach(al => {
      const r = btn("lrow", null, () => open(al)); r.append(cover(al), row2(al.t, al.a + (al.year ? " · " + al.year : "")));
      const w = el("div", "lplay"), b = svgBtn("rb addb", ICON.plus, addName(al.t), () => add(al));
      w.append(r, b); more.appendChild(w);
    });
  };
  const paint = () => { box.textContent = ""; two.hidden = !!S.q || !acts.length; wipe.hidden = !inp.value; draw(box, S.q); showFound(); };
  let tm: ReturnType<typeof setTimeout> | undefined, tok = 0;
  inp.addEventListener("input", () => {
    S.q = inp.value.trim(); S.found = null; clearTimeout(tm); const my = ++tok; paint(); if (!enough(S.q)) return;
    tm = setTimeout(async () => { const q = S.q; try { const L = await searchAny(q); if (my !== tok || S.q !== q) return; S.found = L; if (more.isConnected) showFound(); } catch (e) { if (my === tok) more.replaceChildren(el("p", "muted", T("Recherche impossible pour l'instant (réseau ?)."))); } }, SEARCH_DEBOUNCE_MS);
  });
  inp.addEventListener("keydown", e => { if (e.key === "Enter") inp.blur(); });
  paint();
}
