/* =====================================================================
   RECHERCHE (refaite le 30/12) : on voit et on entend ce qu'on cherche.
   · Champ vide : ce qu'on vient d'ouvrir, puis dix intercalaires de bac, un par famille (les couleurs des points du globe).
   · Une famille : ses genres, chacun avec son vrai disque ; toucher le disque = l'écouter, toucher la ligne = y aller.
   · En tapant : le meilleur résultat en grand, puis artistes, genres, albums, titres, pays. Le catalogue d'abord (tout de suite, hors ligne),
     « Partout » ensuite (Apple Music, une seule demande une demi-seconde après la dernière lettre).
   ===================================================================== */
import "./search.css";
import {el, btn, svgBtn, ICON, openSheet, focusField, toast, cover} from "../../core/dom";
import {slim} from "../../core/store";
import type {Album} from "../../core/types";
import {ukey} from "../../core/util";
import {FAMILIES} from "../../data/mondial";
import {popularite} from "../../data/artistes";
import {numberOf} from "../../data/numeros";
import {readyDisco} from "../../services/data";
import {lamp} from "../../app/aura";
import {hear, type Heard} from "../../shared/hear";
import {albumSheet} from "../../shared/ui-common";
import {genreDisc} from "../racines/disc";
import {faceOf} from "../racines/faces";
import {namedArtists, type WebFound} from "../artist/find";
import type {CatArtist, CatAlbum, CatHits, SearchHit} from "../atlas/ui-atlas";
import {clearRecents, keepRecent, recents, type Kept} from "./recent";
import {rank, webBeats} from "./rank";
import {t as T, tk, tn} from "../../i18n/i18n";

const byName = new Intl.Collator("fr").compare;   // préparé une fois : localeCompare le refait à chaque comparaison
export interface Deps {
  catalog(q: string, fam: string | null): CatHits;
  web(q: string): Promise<WebFound>;
  /** la page d'un pays, et ses genres */
  land(c: string): void;
  inLand(c: string): SearchHit[];
  fam(): string | null;
  setFam(id: string | null): void;
  /** ferme la recherche et voyage jusqu'au genre */
  genre(id: string, scene: boolean): void;
  artist(a: {n: string; dz?: number | null; am?: number | null}): void;
  /** un album de la Sélection, retrouvé en écoute */
  pick(x: CatAlbum): Promise<Album | null>;
}
const WAIT_MS = 520, CHUNK = 40, ctx = () => ({kind: "search", label: T("Recherche")});
/** dernière recherche : proposée de nouveau, déjà sélectionnée (taper la remplace) */
let lastQ = "", az = false;
interface Line { cls: string; title: string; sub: string; pic: HTMLElement; go: () => void; hear?: {k: string; get: () => Heard | null | Promise<Heard | null>} | null }

export function openSearch(d: Deps) {
  const root = el("div", "sh-pad gsearch"), stick = el("div", "stick sq-stick"), glow = lamp(root, "alb");
  const inp = el("input", "gs-in"); inp.type = "search"; inp.placeholder = T("Artiste, titre, genre, pays…"); inp.enterKeyHint = "search"; inp.autocapitalize = "none"; inp.autocomplete = "off"; inp.spellcheck = false; inp.setAttribute("aria-label", T("Rechercher"));
  const glass = el("i", "sq-glass"); glass.innerHTML = ICON.search; glass.setAttribute("aria-hidden", "true");
  const wipe = svgBtn("sq-wipe", ICON.x, T("Effacer"), () => { inp.value = lastQ = ""; draw(); inp.focus(); });
  stick.append(glass, inp, wipe);
  const res = el("div", "gs-res"), web = el("div", "gs-web"); root.append(stick, res, web);
  let all = false, wtok = 0, wtimer: ReturnType<typeof setTimeout> | undefined, seer: IntersectionObserver | null = null;

  /* ---------- une ligne : à gauche ce qu'on entend, à droite où l'on va ---------- */
  const listen = (pic: HTMLElement, name: string, h: NonNullable<Line["hear"]>) => { const b = btn("sq-hear", null), ic = el("i", "hic"); b.append(pic, ic); hear(b, h.k, name, h.get, ic); return b; };
  const line = (o: Line) => {
    const r = el("div", "gs-row " + o.cls), b = btn("gs-go", null); b.append(el("b", "", o.title), el("span", "", o.sub));
    r.append(o.hear ? listen(o.pic, o.title, o.hear) : o.pic, b); r.addEventListener("click", o.go); return r;
  };
  const head = (box: HTMLElement, label: string) => box.appendChild(el("p", "gs-sec", T(label)));
  /** une rangée « voir les autres » : les premiers seulement, le reste en un geste */
  const capped = <X,>(box: HTMLElement, list: X[], cap: number, draw1: (x: X) => HTMLElement) => {
    const max = list.length === cap + 1 ? cap + 1 : cap;   // un seul de plus : on le montre
    list.slice(0, max).forEach(x => box.appendChild(draw1(x)));
    if (list.length > max) { const more = btn("lnk gs-more", T("Voir les {n} autres", {n: list.length - max}), () => { const f = document.createDocumentFragment(); list.slice(max).forEach(x => f.appendChild(draw1(x))); more.replaceWith(f); }); box.appendChild(more); }
  };
  const keep = (x: Kept) => keepRecent(x);

  /* ---------- ce que chaque chose montre, et fait entendre ---------- */
  const genreLine = (h: SearchHit): Line => {
    const al = faceOf(h.id), pic = genreDisc(h.id, 120, "", true);
    return {cls: "gen", title: h.nom, sub: h.sub, pic, go: () => { keep({k: "g", id: h.id, n: h.nom}); d.genre(h.id, h.kind === "scene"); }, hear: al && {k: "se:g:" + h.id, get: () => ({al, ctx: ctx()})}};
  };
  /** un rond avec l'initiale ; la pochette de son premier disque connu la remplace, et s'écoute */
  const face = (n: string, pic?: string | null) => { const f = el("i", "sq-face"); f.textContent = [...n.trim()][0]?.toUpperCase() || "?"; if (pic) put(f, pic); return f; };
  const put = (f: HTMLElement, src: string) => { const im = new Image(); im.alt = ""; im.decoding = "async"; im.referrerPolicy = "no-referrer"; im.onload = () => f.classList.add("ok"); im.onerror = () => im.remove(); im.src = src; f.appendChild(im); };
  const small = (u: string | null | undefined, px = 160) => (u || "").replace(/\/\d+x\d+bb\./, `/${px}x${px}bb.`);
  const firstDisc = async (n: string, am: number | null): Promise<Album | null> => { for (const x of new Set([am, null, numberOf(n)])) { const L = await (readyDisco as unknown as (a: {n: string; am: number | null}) => Promise<Album[] | null>)({n, am: x}).catch(() => null), al = L?.find(y => y.cover); if (al) return al; } return null; };
  const artistLine = (a: CatArtist): Line & {disc: Promise<Album | null>} => {
    const am = a.am || numberOf(a.n), pic = face(a.n), disc = firstDisc(a.n, a.am || null);
    void disc.then(al => { if (al) put(pic, small(al.cover)); else pic.closest(".sq-hear")?.classList.add("mute"); });
    return {cls: "art", title: a.n, sub: a.at.map(x => x.nom).slice(0, 3).join(" · "), pic, disc, go: () => { void disc.then(al => keep({k: "a", id: ukey(a.n), n: a.n, am, dz: a.dz, c: al?.cover})); d.artist({...a, am: am || undefined}); },
      hear: {k: "se:a:" + ukey(a.n), get: async () => { const al = await disc; if (!al) toast(T("Pas trouvé en écoute pour l'instant")); return al && {al, ctx: ctx()}; }}};
  };
  const pickLine = (x: CatAlbum): Line => {
    const get = async () => { const al = await d.pick(x); if (!al) toast(T("Pas trouvé en écoute pour l'instant")); return al; }, pic = el("i", "sq-none"); pic.innerHTML = ICON.vinyl;
    return {cls: "alb", title: x.it.t, sub: x.it.a + " · " + x.it.y + " · " + x.nom, pic, go: () => { void get().then(al => { if (al) openAlbum({...al, why: T("Sélection {0}", {0: x.nom})}); }); }, hear: {k: "se:p:" + ukey(x.it.a + x.it.t), get: async () => { const al = await get(); return al && {al, ctx: ctx()}; }}};
  };
  const openAlbum = (al: Album) => { keep({k: "al", id: String(al.id || ukey(al.a + al.t)), n: al.t, c: al.cover, al: slim(al)}); albumSheet(al, {ctx: ctx()}); };
  const albumLine = (al: Album): Line => ({cls: "alb", title: al.t, sub: al.a + (al.year ? " · " + al.year : ""), pic: cover(al), go: () => openAlbum(al), hear: {k: "se:d:" + al.id, get: () => ({al, ctx: ctx()})}});
  const trackLine = (x: WebFound["tracks"][number]): Line => ({cls: "trk", title: x.t, sub: x.a + " · " + x.al.t, pic: cover(x.al), go: () => openAlbum({...x.al, why: x.t}), hear: {k: "se:t:" + x.al.id + ukey(x.t), get: () => ({al: x.al, ctx: ctx(), at: {i: 0, t: 0, n: x.t}})}});
  /** trois disques qui dépassent : ceux des genres les plus connus */
  const fan = (list: SearchHit[]) => { const f = el("i", "sq-discs"); [...list].filter(h => faceOf(h.id)).sort(known).slice(0, 3).forEach(h => f.appendChild(genreDisc(h.id, 160))); return f; };
  const landLine = (c: CatHits["countries"][number], big = false): Line => { const pic = big ? fan(d.inLand(c.c)) : el("i", "sq-none"); if (!big) pic.innerHTML = ICON.globe; return {cls: "cty", title: c.name, sub: tn(c.n, "{n} genre", "{n} genres"), pic, go: () => d.land(c.c)}; };
  /** le meilleur résultat, en grand : sa pochette éclaire la recherche */
  const best = (box: HTMLElement, kind: string, o: Line, light?: string | null | Promise<Album | null>) => {
    const c = el("div", "sq-top " + o.cls), tx = btn("sq-tx", null); tx.append(el("i", "", T(kind)), el("b", "", o.title)); if (o.sub) tx.appendChild(el("span", "", o.sub)); c.append(o.pic, tx); c.addEventListener("click", o.go);
    if (o.hear) { const p = btn("sq-play", null), ic = el("i", "hic"); p.appendChild(ic); hear(p, o.hear.k, o.title, o.hear.get, ic); c.appendChild(p); if (light && typeof light !== "string") void light.then(al => { if (!al) p.remove(); }); }
    box.appendChild(c); if (light) void Promise.resolve(light).then(x => { const u = typeof x === "string" ? x : x?.cover; if (c.isConnected && u) glow(u); });
  };

  /* ---------- champ vide : récent, puis les dix familles ---------- */
  const home = () => {
    const R = recents();
    if (R.length) {
      const h = el("div", "sq-head"); h.append(el("p", "gs-sec", T("Ouverts récemment")), btn("lnk", T("Effacer"), () => { clearRecents(); draw(); })); res.appendChild(h);
      const row = el("div", "sq-rec"); R.forEach(x => {
        const b = btn("sq-one " + x.k, null, () => { if (x.k === "g") { keep(x); const g = d.catalog("", null).genres.find(y => y.id === x.id); if (g) d.genre(g.id, g.kind === "scene"); } else if (x.k === "a") { keep(x); d.artist({n: x.n, am: x.am, dz: x.dz}); } else if (x.al) openAlbum(x.al as Album); });
        b.append(x.k === "g" ? genreDisc(x.id, 160) : x.k === "a" ? face(x.n, small(x.c)) : cover((x.al || {a: "", t: x.n, cover: x.c}) as Album), el("b", "", x.n)); row.appendChild(b);
      }); res.appendChild(row);
    }
    families(res);
  };
  const families = (into: HTMLElement) => {
    const list = d.catalog("", null).genres, box = el("div", "gs-fams sq-divs"); into.appendChild(el("p", "gs-sec", T("Par famille")));
    FAMILIES.forEach(([id, name, color]) => {
      const mine = list.filter(h => h.fam === id), b = btn("sq-div", null, () => { inp.value = lastQ = ""; d.setFam(id); draw(); top(); }), tx = el("span", "sq-name"), discs = fan(mine); b.style.setProperty("--f", color);
      tx.append(el("b", "", T(name)), el("span", "", tn(mine.length, "{n} genre", "{n} genres"))); b.append(tx, discs); box.appendChild(b);
    }); into.appendChild(box);
    into.appendChild(btn("big ghost sq-all", T("Tous les genres") + " · " + list.length, () => { inp.value = lastQ = ""; all = true; draw(); top(); }));
  };
  const known = (a: SearchHit, b: SearchHit) => popularite(b.id) - popularite(a.id) || byName(a.nom, b.nom);
  const top = () => { const s = document.getElementById("sheet"); if (s) s.scrollTop = 0; };
  /** une longue liste, dessinée au fur et à mesure qu'on descend */
  const long = (list: SearchHit[]) => {
    const box = el("div", "sq-list"), end = el("i", "sq-end"); res.append(box, end); let n = 0; seer?.disconnect();
    const more = () => { const f = document.createDocumentFragment(); list.slice(n, n + CHUNK).forEach(h => f.appendChild(line(genreLine(h)))); n += CHUNK; box.appendChild(f); if (n >= list.length) { seer?.disconnect(); end.remove(); } };
    if (typeof IntersectionObserver === "function") { seer = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) more(); }, {root: document.getElementById("sheet"), rootMargin: "900px 0px"}); more(); if (n < list.length) seer.observe(end); } else while (n < list.length) more();
  };
  const family = (fam: string | null, list: SearchHit[]) => {
    const f = FAMILIES.find(x => x[0] === fam), h = btn("sq-band" + (f ? "" : " plain"), null, () => { all = false; if (fam) d.setFam(null); draw(); top(); }), tx = el("span", "sq-name"), x = el("i", "sq-x"); if (f) h.style.setProperty("--f", f[2]);
    tx.append(el("b", "", f ? T(f[1]) : T("Tous les genres")), el("span", "", tn(list.length, "{n} genre", "{n} genres"))); x.innerHTML = ICON.x; h.append(tx, x); h.setAttribute("aria-label", T("Toutes familles")); res.appendChild(h);
    const seg = el("div", "togs sq-sort"); ([[false, tk("Les plus connus")], [true, tk("De A à Z")]] as [boolean, string][]).forEach(([v, lb]) => { const b = btn("tog" + (az === v ? " on" : ""), T(lb), () => { az = v; draw(); }); b.setAttribute("aria-pressed", String(az === v)); seg.appendChild(b); }); res.appendChild(seg);
    long(az ? [...list].sort((a, b) => byName(a.nom, b.nom)) : [...list].sort(known));
  };

  /* ---------- on tape : le meilleur d'abord ---------- */
  const typed = (q: string) => {
    const hits = d.catalog(q, d.fam()), fam = d.fam(), f = fam && FAMILIES.find(x => x[0] === fam), R = rank(hits, q, popularite, fam), b = R.best, spot = el("div", "sq-best");
    if (f) { const c = btn("dchip on gs-back", "× " + T(f[1]), () => { d.setFam(null); draw(); }); res.appendChild(c); }
    res.appendChild(spot);
    if (b?.k === "fam") familyCard(spot, b.id); else if (b?.k === "cty") best(spot, tk("Pays"), landLine(b.x, true)); else if (b?.k === "gen") best(spot, tk("Genre"), genreLine(b.x), faceOf(b.x.id)?.cover); else if (b?.k === "art") { const o = artistLine(b.x); best(spot, tk("Artiste"), o, o.disc); }
    const arts = el("div"), gens = el("div"), lands = hits.countries.filter(c => !(b?.k === "cty" && c === b.x));
    if (R.artists.length) { head(arts, tk("Artistes")); capped(arts, R.artists, 5, x => line(artistLine(x))); }
    if (R.genres.length) { head(gens, tk("Genres")); capped(gens, R.genres, 6, x => line(genreLine(x))); }
    res.append(...(R.genresFirst ? [gens, arts] : [arts, gens]));
    if (hits.albums.length) { head(res, tk("Albums de la Sélection")); capped(res, hits.albums, 5, x => line(pickLine(x))); }
    if (lands.length) { head(res, tk("Pays")); lands.forEach(c => res.appendChild(line(landLine(c)))); }
    everywhere(q, hits, {best: b, spot, back: b?.k === "art" ? () => { const L = line(artistLine(b.x)), h = arts.querySelector(".gs-sec"); if (h) h.after(L); else { head(arts, tk("Artistes")); arts.appendChild(L); } } : b?.k === "gen" ? () => { const L = line(genreLine(b.x)), h = gens.querySelector(".gs-sec"); if (h) h.after(L); else { head(gens, tk("Genres")); gens.appendChild(L); } } : () => {}}, !hits.artists.length && !hits.genres.length && !hits.albums.length && !hits.countries.length);
  };
  /** « jazz », « rock », « rap » : la famille entière, dans sa couleur */
  const familyCard = (box: HTMLElement, id: string) => {
    const f = FAMILIES.find(x => x[0] === id)!, list = d.catalog("", null).genres.filter(h => h.fam === id), b = btn("sq-band sq-fam", null, () => { inp.value = lastQ = ""; d.setFam(id); draw(); top(); }), tx = el("span", "sq-name"); b.style.setProperty("--f", f[2]);
    tx.append(el("b", "", T(f[1])), el("span", "", tn(list.length, "{n} genre", "{n} genres"))); b.append(tx, fan(list)); box.appendChild(b);
  };
  /* « Partout » : artistes, albums et titres en écoute (Apple Music) */
  const everywhere = (q: string, hits: CatHits, own: {best: ReturnType<typeof rank>["best"]; spot: HTMLElement; back: () => void}, none: boolean) => {
    const nothing = () => { if (none) { web.appendChild(el("p", "sq-nil", T("Rien trouvé."))); families(web); } };
    const tok = ++wtok; web.appendChild(el("p", "gs-sec gs-wait", T("Partout · recherche…")));
    const search = (left: number) => {
      d.web(q).then(w => {
        if (tok !== wtok) return; web.textContent = "";
        const had = new Set(hits.artists.map(a => ukey(a.n))), arts = namedArtists(w.artists, q).filter(a => !had.has(ukey(a.n))); if (!arts.length && !w.albums.length && !w.tracks.length) { nothing(); return; }
        const his = (n: string): Heard | null => { const k = ukey(n), t = w.tracks.find(x => ukey(x.a).startsWith(k)), al = w.albums.find(x => ukey(x.a).startsWith(k)); return t ? {al: t.al, ctx: ctx(), at: {i: 0, t: 0, n: t.t}} : al ? {al, ctx: ctx()} : null; };
        const artist = (a: WebFound["artists"][number], big = false): Line => ({cls: "art", title: a.n, sub: big ? w.albums.filter(x => ukey(x.a) === ukey(a.n)).map(x => x.t).slice(0, 2).join(" · ") : T("Artiste"), pic: face(a.n, a.pic), hear: his(a.n) && {k: "se:w:" + ukey(a.n), get: () => his(a.n)}, go: () => { keep({k: "a", id: ukey(a.n), n: a.n, am: a.am, c: a.pic}); d.artist({n: a.n, am: a.am}); }});
        let {albums, tracks} = w, A = arts;
        /* rien de sûr dans le catalogue : le meilleur résultat vient d'ici, et il prend sa place tout en haut (« queen » : Queen, pas Queens of the Stone Age) */
        const top1 = webBeats(own.best, A, q), swap = (kind: string, o: Line, light?: string | null) => { own.spot.textContent = ""; if (own.best) own.back(); best(own.spot, kind, o, light); const c = own.spot.firstElementChild as HTMLElement; c.classList.add("late"); };
        if (top1 || !own.best) { const k = ukey(q), a = top1, al = albums.find(x => ukey(x.t) === k), t = tracks.find(x => ukey(x.t) === k);
          if (a) { swap(tk("Artiste"), artist(a, true), a.pic); A = A.filter(x => x !== a); } else if (al) { swap(tk("Album"), albumLine(al), al.cover); albums = albums.filter(x => x !== al); } else if (t) { swap(tk("Titre"), trackLine(t), t.al.cover); tracks = tracks.filter(x => x !== t); } }
        web.appendChild(el("p", "gs-sec gs-websec", T("Partout · en écoute sur Apple Music")));
        if (A.length) { head(web, tk("Artistes")); A.forEach(a => web.appendChild(line(artist(a)))); }
        if (tracks.length) { head(web, tk("Titres")); tracks.forEach(x => web.appendChild(line(trackLine(x)))); }
        if (albums.length) { head(web, tk("Albums")); albums.forEach(al => web.appendChild(line(albumLine(al)))); }
      }, () => {
        if (tok !== wtok) return; web.textContent = ""; const again = left > 0 && navigator.onLine !== false && inp.isConnected;
        web.appendChild(el("p", "gs-sec", again ? T("Partout · Apple Music ne répond pas, nouvel essai…") : T("Partout · recherche en ligne indisponible (réseau ?)")));
        if (again) wtimer = setTimeout(() => search(left - 1), 5000);
      });
    };
    wtimer = setTimeout(() => search(4), WAIT_MS);
  };

  const draw = () => {
    clearTimeout(wtimer); wtok++; seer?.disconnect(); res.textContent = ""; web.textContent = ""; wipe.hidden = !inp.value;
    const q = inp.value, n = ukey(q).length, fam = d.fam();
    if (n >= 2) { typed(q); return; }
    if (n === 1 || fam || all) { const L = d.catalog(q, fam).genres; if (L.length) family(fam, L); else { res.appendChild(el("p", "sq-nil", T("Aucun genre trouvé."))); families(res); } return; }
    home();
  };
  inp.addEventListener("input", () => { lastQ = inp.value; draw(); top(); });
  /* ordinateur : Entrée ouvre le premier résultat ; téléphone : « rechercher » range le clavier, et le doigt qui fait défiler aussi */
  inp.addEventListener("keydown", e => { if (e.key !== "Enter") return; e.preventDefault(); if (matchMedia("(pointer:fine)").matches) root.querySelector<HTMLElement>(".sq-top,.sq-fam,.gs-row")?.click(); else inp.blur(); });
  root.addEventListener("touchmove", () => { if (document.activeElement === inp) inp.blur(); }, {passive: true});
  inp.value = lastQ; draw();
  openSheet(root, {tall: true, find: true, closeButton: true, onClose: () => { clearTimeout(wtimer); wtok++; seer?.disconnect(); }});
  focusField(inp);
}
