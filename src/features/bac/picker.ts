/* =====================================================================
   CE QU'ON MET DANS LE BAC : tout mélangé, les pépites, ou un genre précis ; et une époque.
   Les genres les plus connus d'abord, le reste en descendant ; l'époque et le bouton restent sous le pouce, où qu'on soit dans la liste.
   Chargé à part (les disques des genres pèsent lourd) : ui-bac.ts le prépare dès que le bac est à l'écran.
   ===================================================================== */
import "../racines/racines.css";
import "./picker.css";
import {btn, closeSheet, el, openSheet} from "../../core/dom";
import {ukey} from "../../core/util";
import {loadArtists, popularite, SCENE_F, WORLD_ARTISTS} from "../../data/artistes";
import {COUNTRIES as COUNTRIES_JS} from "../../data/countries";
import {FAMILIES, familyOf, WORLD} from "../../data/mondial";
import {SCENE_FAM, VEDETTES} from "../../data/vedettes";
import {countryName, t as T} from "../../i18n/i18n";
import * as CUR from "../discovery/curation";
import {decadesOf, fansText, sceneById} from "../discovery/discover";
import type {Scene} from "../discovery/types";
import {genreDisc} from "../racines/disc";
import {artistScore, familyFor, genreLike, genreScore, likeness, words} from "../search/rank";

const SCENES10 = CUR.SCENES10 as unknown as Scene[], decLabel = CUR.decLabel as (d: number) => string;
const FR: Record<string, string> = Object.fromEntries((COUNTRIES_JS as unknown as {c: string; name: string}[]).map(c => [c.c, c.name]));

/* ---------- les genres qui ont des disques à sortir (pur : testé) ---------- */
export interface BacGenre { id: string; nom: string; sub: string; fam: string }
const FIRST = new Map(VEDETTES.map((id, i) => [id, 200 - i]));
/** le nom nettoyé d'un artiste, gardé : sept mille noms ne sont pas relus à chaque lettre */
const KEYS = new Map<string, string>(), keyOf = (n: string) => { let k = KEYS.get(n); if (k === undefined) KEYS.set(n, k = ukey(n)); return k; };
/** sans rien taper : les vingt-cinq du globe, puis les plus connus. Sinon le nom, puis le lieu, la famille (« rap »), et enfin un artiste, qu'on nomme */
export function bacGenres(q: string, fam: string | null = null): BacGenre[] {
  const k = ukey(q), F = k ? familyFor(q) : null, out: (BacGenre & {s: number})[] = [];
  const add = (g: {id: string; nom: string; nom0?: string}, town: string, cc: string, years: string, f: string, who: () => {n: string; f: number}[]) => {
    if (fam && f !== fam) return; const {id, nom} = g;
    const land = countryName(cc, FR[cc] || cc), p = popularite(id); let s = FIRST.get(id) ?? p, by = "";
    if (k) {
      if (genreLike(g, q)) s = 300 + genreScore(g, q, popularite);
      else if (k.length > 2 && words(nom + " " + (g.nom0 || "")).some(w => w.includes(k))) s = 200 + p / 10;                       // « beat » dans « Breakbeat », mais pas « k-pop » à cheval sur « Rock & pop »
      else if ([town, land, FR[cc] || ""].some(x => likeness(x, q))) s = 100 + p / 10;
      else if (F === f) s = p / 10;
      else { if (k.length < 2) return; const a = who().filter(x => keyOf(x.n).includes(k) && likeness(x.n, q)).sort((x, y) => artistScore(y, q) - artistScore(x, q))[0]; if (!a) return; by = a.n; s = artistScore(a, q) - 100; }
    }
    out.push({id, nom, fam: f, s, sub: [by, town && town !== land ? town : "", land, /\d/.test(years) ? years.replace(/\s/g, "") : ""].filter(Boolean).join(" · ")});
  };
  for (const s of SCENES10) add(s, s.lieu.split(" · ")[0], s.pays, s.annees, SCENE_FAM[s.id], () => s.items.map(x => ({n: x.a, f: SCENE_F.get(ukey(x.a)) || 14})));
  for (const g of WORLD) { const A = WORLD_ARTISTS.get(g.id); if (A?.some(a => a.am)) add(g, g.ville, g.pays, g.annees, g.fam, () => A); }
  return out.sort((a, b) => b.s - a.s || a.nom.localeCompare(b.nom)).map(({s: _s, ...h}) => h);
}

/** sc null = tout mélangé, ou les pépites */
export interface Choice { sc: Scene | null; gems: boolean; dec: number | null }
/** époques où l'on trouve de quoi remplir un bac sans choisir de genre */
const ERAS = [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020], STEP = 40, HEAD = 12;

export function openPicker(now: Choice, done: (c: Choice) => void) {
  let {sc, gems, dec} = now, fam: string | null = null, hits: BacGenre[] = [], shown = 0, still = false;
  const root = el("div", "sh-pad bac-pick"), inp = el("input", "gs-in"), stick = el("div", "stick"), fams = el("div", "sc-decs gs-fams"), list = el("div", "gs-res"), foot = el("div", "bp-foot"), eras = el("div", "sc-decs bp-eras");

  /* ---------- en haut : les deux bacs qui n'ont pas de genre ---------- */
  const tiles = el("div", "bp-tiles"), tile = (g: boolean) => {
    const b = btn("scbtn bp-tile", null, () => { sc = null; gems = g; mark(); }), fan = el("i", "bp-fan"); fan.setAttribute("aria-hidden", "true");
    if (g) for (const c of ["#e9e2d3", "#f4f2ec", "#d3bd95"]) { const d = el("i", "ra-d white"); d.style.setProperty("--a", c); fan.appendChild(d); }   // un disque rare a l'étiquette blanche
    else mixed().forEach(id => fan.appendChild(genreDisc(id, 160)));
    b.append(fan, el("b", "", g ? T("Pépites") : T("Tous les genres")), el("span", "", g ? fansText(10) : T("Tout mélangé"))); b.dataset.k = g ? "gems" : "all"; tiles.appendChild(b); return b;
  };
  const all = tile(false), rare = tile(true);

  /* ---------- la liste ---------- */
  inp.type = "search"; inp.placeholder = T("Genre, ville, pays, artiste…"); inp.enterKeyHint = "search"; inp.autocapitalize = "none"; inp.autocomplete = "off"; inp.spellcheck = false; inp.setAttribute("aria-label", T("Chercher un genre")); stick.appendChild(inp);
  const more = el("i", "bp-more"), io = typeof IntersectionObserver === "function" ? new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) add(); }, {root: document.getElementById("sheet"), rootMargin: "900px 0px"}) : null;
  const add = () => {
    const from = shown; shown = Math.min(hits.length, shown + (!io ? hits.length : still ? STEP : HEAD)); const f = document.createDocumentFragment();
    for (const h of hits.slice(from, shown)) {
      const r = btn("gs-row", null, () => { const w = sceneById(h.id); if (!w) return; sc = w; gems = false; mark(); }), d = el("div"); r.dataset.id = h.id; d.append(el("b", "", h.nom), el("span", "", h.sub)); r.append(genreDisc(h.id, 160, "", true), d); on(r, sc?.id === h.id); f.appendChild(r);
    }
    list.insertBefore(f, more); if (shown >= hits.length) more.remove(); else if (io && still) { io.unobserve(more); io.observe(more); }   // observé de nouveau : s'il est toujours à portée, la suite arrive
  };
  const draw = () => {
    const q = inp.value.trim(); hits = bacGenres(q, fam); if (sc && !q && !fam) { const i = hits.findIndex(h => h.id === sc!.id); if (i > 0) hits.unshift(...hits.splice(i, 1)); }   // celui du bac, en premier
    shown = 0; list.replaceChildren(more); if (hits.length) add(); else list.replaceChildren(el("p", "empty sm", T("Aucun genre trouvé.")));
  };
  const drawFams = () => fams.replaceChildren(...[null, ...FAMILIES.map(f => f[0])].map(id => {
    const f = id ? familyOf(id) : null, b = btn("dchip" + (fam === id ? " on" : ""), f ? f[1] : T("Toutes familles"), () => { fam = id; drawFams(); draw(); }); if (f) b.style.setProperty("--f", f[2]); b.setAttribute("aria-pressed", String(fam === id)); return b;
  }));

  /* ---------- en bas, toujours là : l'époque, et le bouton ---------- */
  const on = (b: HTMLElement, x: boolean) => { b.classList.toggle("on", x); b.setAttribute("aria-pressed", String(x)); };
  let turn = 0; const drawEras = (L: number[]) => { if (dec && !L.includes(dec)) dec = null; eras.replaceChildren(...[null, ...L].map(d => { const b = btn("dchip", d ? decLabel(d) : T("Toutes"), () => { dec = d; drawEras(L); }); on(b, dec === d); return b; })); eras.querySelector<HTMLElement>(".on")?.scrollIntoView?.({inline: "center", block: "nearest"}); };
  const mark = () => {
    on(all, !sc && !gems); on(rare, !sc && gems); list.querySelectorAll<HTMLElement>(".gs-row").forEach(r => on(r, r.dataset.id === sc?.id)); const n = ++turn;
    if (!sc) drawEras(gems ? ERAS.slice(1) : ERAS); else if (!sc.world) drawEras(sc.decs); else { const s = sc; void decadesOf(s).then(L => { if (n === turn) drawEras(L); }); }
  };
  foot.append(eras, btn("big cop bac-pick-go", T("Remplir le bac"), () => { closeSheet(); done({sc, gems, dec}); }));
  /* clavier ouvert : l'époque laisse sa place à la liste */
  inp.addEventListener("focus", () => root.classList.add("typing")); inp.addEventListener("blur", () => root.classList.remove("typing"));
  inp.addEventListener("input", draw); inp.addEventListener("keydown", e => { if (e.key === "Enter") { inp.blur(); list.querySelector<HTMLElement>(".gs-row")?.click(); } });
  root.append(el("h2", "sh-h", T("Quel genre, quelle époque ?")), tiles, el("div", "kick bac-pick-h", T("Un genre précis · {n}", {n: bacGenres("").length})), stick, fams, list, foot);
  openSheet(root, {tall: true, find: true, closeButton: true, onClose: () => io?.disconnect()}); drawFams(); draw(); mark();
  setTimeout(() => { still = true; if (more.isConnected) io?.observe(more); }, 480);   // la suite de la liste attend que l'écran ait fini de monter
  if (!WORLD_ARTISTS.size) void loadArtists().then(() => { if (root.isConnected) { draw(); root.querySelector(".bac-pick-h")!.textContent = T("Un genre précis · {n}", {n: hits.length}); } });   // première visite : le reste du monde arrive
}
/** trois genres très connus, de trois familles, jamais les mêmes */
function mixed(): string[] {
  const seen = new Set<string>(), top = bacGenres("").slice(0, 60).sort(() => Math.random() - .5); return top.filter(h => !seen.has(h.fam) && !!seen.add(h.fam)).slice(0, 3).map(h => h.id);
}
