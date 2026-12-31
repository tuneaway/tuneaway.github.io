/* =====================================================================
   PASSEPORT (Profil), refait le 30/12 : un vrai livret. La couverture (cuir à la couleur de l'appli, emblème frappé), la page d'identité,
   puis six tampons par page, un par pays : le jour où on y est entré et le genre par lequel on est entré. Toucher un tampon ouvre le pays.
   Dessous : la semaine en pochettes, les genres découverts en disques, les succès avec leur vraie progression.
   Le dessin des tampons : stamp.ts ; ce qu'il y a dessus : visits.ts (calcul pur, testés) ; l'image à partager : share.ts.
   ===================================================================== */
import "../genres/genres.css";
import "./passport.css";
import {el, btn, svgBtn, ICON, cover, sec} from "../../core/dom";
import {SET, saveSet, explore, log, weekStats, profile, type LogEntry} from "../../core/store";
import {t as T, tn, fmtDate} from "../../i18n/i18n";
import {NAV} from "../../app/nav";
import {emblemSvg} from "../../design/logo-art";
import {avatar, cname, showColl} from "../collection/ui-coll";
import {myProgress, byNear, type Stamp} from "../collection/progress";
import {logRow, historySheet} from "../collection/history";
import {recapCard} from "../collection/ui-recap";
import {pickForReview} from "../community/ui-community";
import {openCountry} from "../country/ui-country";
import {genreDisc, snug, calm, whereShort} from "../genres/disc";
import {info} from "../genres/info";
import {doorOf, myVisits, words} from "./mine";
import {drawPaper, drawStamp, lookOf} from "./stamp";
import {daysOf, freshSince, machineLines, PER, type Visit} from "./visits";
import {passportPNG} from "./share";
import {shareFile} from "../../shared/poster";

export function drawPass(b: HTMLElement) {
  const V = myVisits(); b.append(...book(V), recapCard()); drawWeek(b); drawGenres(b); drawWins(b);
}

/* ---------- le papier : dessiné une fois, partagé par toutes les pages ---------- */
let paper = "", making = false;
function needPaper(box: HTMLElement) {
  const put = () => box.style.setProperty("--paper", `url("${paper}")`); if (paper) { put(); return; } if (making) return; making = true;
  setTimeout(() => { const cv = document.createElement("canvas"); cv.width = 882; cv.height = 1100; const c = cv.getContext("2d", {willReadFrequently: true}); if (!c) { making = false; return; } drawPaper(c, cv.width, cv.height);
    cv.toBlob(x => { making = false; if (!x) return; paper = URL.createObjectURL(x); document.querySelectorAll<HTMLElement>(".pb").forEach(p => p.style.setProperty("--paper", `url("${paper}")`)); }, "image/jpeg", .93); }, 0);
}
/* ---------- les tampons déjà encrés : redessiner l'écran ne les redessine pas ---------- */
const INKED = new Map<string, HTMLCanvasElement>(), INK_MAX = 30;
function inked(v: Visit, w: number, dpr: number): HTMLCanvasElement | null {
  const W = words(v), k = [W.name, W.date, W.by, w, dpr].join("|"), old = INKED.get(k); if (old) { INKED.delete(k); INKED.set(k, old); return old; }
  const cv = document.createElement("canvas"); if (!drawStamp(cv, W, lookOf(v.code), w, dpr)) return null; INKED.set(k, cv);
  for (const [x, c] of INKED) { if (INKED.size <= INK_MAX) break; if (c.isConnected) continue; INKED.delete(x); c.width = 0; } return cv;
}

/* ---------- le livret ---------- */
let leaf: number | null = null; const fresh = new Set<string>();     // leaf : page ouverte (rien = la dernière)
const wide = () => typeof matchMedia === "function" && matchMedia("(min-width:900px)").matches;
function book(V: Visit[]): HTMLElement[] {
  const two = wide(), step = two ? 2 : 1, box = el("div", "pb"), n = Math.max(1, Math.ceil(V.length / PER)), P: HTMLElement[] = [coverPage(() => go(1)), idPage(V)], slots: {v: Visit; b: HTMLElement; p: number}[] = [];
  box.tabIndex = 0; box.setAttribute("role", "group"); box.setAttribute("aria-label", T("Passeport Tuneaway"));
  /* les nouveaux tampons se posent sous les yeux, une seule fois */
  freshSince(V, SET.passSeen).forEach(c => fresh.add(c)); const last = Math.max(0, ...V.map(v => v.at || 0)); if (!SET.passSeen || last > SET.passSeen) { SET.passSeen = Math.max(last, SET.passSeen || Date.now()); saveSet(); }
  for (let p = 0; p < n; p++) {
    const pg = el("div", "pb-p st"), L = V.slice(p * PER, p * PER + PER); let k = 0;
    L.forEach(v => {
      const look = lookOf(v.code), s = btn("pb-s", null, () => openCountry(v.code)); s.dataset.c = v.code; s.style.cssText = `--t:${look.turn.toFixed(1)}deg;--x:${(look.dx * 5).toFixed(1)}px;--y:${(look.dy * 7).toFixed(1)}px`;
      s.setAttribute("aria-label", [cname(v.code), v.at ? fmtDate(v.at, {day: "numeric", month: "long", year: "numeric"}) : "", doorOf(v)].filter(Boolean).join(", "));
      if (fresh.has(v.code)) { s.classList.add("new"); s.style.setProperty("--d", 380 + k++ * 130 + "ms"); setTimeout(() => fresh.delete(v.code), 1600); }
      slots.push({v, b: s, p: p + 2}); pg.appendChild(s);
    });
    if (!V.length) { const s = btn("pb-first", null, () => NAV.go("atlas")); s.innerHTML = ICON.globe; s.append(el("span", "", T("Ouvre une scène ou un genre dans l'Atlas pour tamponner ton premier pays."))); pg.appendChild(s); }
    pg.appendChild(el("i", "pb-n", String(p + 1))); P.push(pg);
  }
  if (two && P.length % 2) P.push(el("div", "pb-p"));
  box.append(...P); needPaper(box);

  const num = el("span", "pb-at"), back = svgBtn("ib", ICON.left, T("Page précédente"), () => go(-1)), next = svgBtn("ib", ICON.right, T("Page suivante"), () => go(1)), row = el("div", "pb-row"), pages = Math.ceil(P.length / step);
  const width = () => P.length > step ? P[step].offsetLeft - P[0].offsetLeft : 0, at = () => { const w = width(); return w ? Math.max(0, Math.min(pages - 1, Math.round(box.scrollLeft / w))) : leaf ?? pages - 1; };
  /* deux appuis rapides = deux pages : on compte depuis la page visée, pas depuis celle qui défile encore */
  let goal: number | null = null, rest: ReturnType<typeof setTimeout> | undefined;
  function go(d: number) { goal = Math.max(0, Math.min(pages - 1, (goal ?? at()) + d)); clearTimeout(rest); rest = setTimeout(() => { goal = null; }, 600); box.scrollTo?.({left: goal * width(), behavior: calm() ? "auto" : "smooth"}); }
  const share = btn("pill", null, () => void sharePage(V)); share.innerHTML = ICON.share; share.append(el("span", "", T("Partager"))); share.hidden = !V.length;
  row.append(back, num, next, share);
  /* seules les pages voisines gardent leur encre : le téléphone n'a jamais cent dessins en mémoire */
  let pass = 0; const ink = (now: number) => {
    const w = Math.max(120, Math.round((P[2].clientWidth || 353) * .448)), dpr = Math.min(3, devicePixelRatio || 1), near = slots.filter(s => Math.abs(Math.floor(s.p / step) - now) < 2), first = near.filter(s => Math.floor(s.p / step) === now);
    const lay = (s: typeof slots[number]) => { if (s.b.firstChild || !box.isConnected) return; const cv = inked(s.v, w, dpr); if (cv) s.b.appendChild(cv); };
    slots.forEach(s => { if (!near.includes(s)) s.b.replaceChildren(); }); const my = ++pass, line = [...first, ...near.filter(s => !first.includes(s))]; let i = 0;
    /* par petites tranches : la page ouverte d'abord, et jamais plus de quelques millisecondes d'un coup */
    const more = () => { if (my !== pass) return; const t = performance.now(); do { const s = line[i++]; if (s) lay(s); } while (i < line.length && performance.now() - t < 7); if (i < line.length) setTimeout(more, 0); }; more();
  };
  const tell = () => { const a = at(); num.textContent = a + 1 + " / " + pages; num.setAttribute("aria-label", T("Page {0} sur {1}", {0: a + 1, 1: pages})); back.disabled = a < 1; next.disabled = a > pages - 2; return a; };
  let was = -1, tick = false;
  box.addEventListener("scroll", () => { if (tick) return; tick = true; requestAnimationFrame(() => { tick = false; const a = tell(); if (a === was) return; was = a; leaf = a === pages - 1 ? null : a; ink(a); }); }, {passive: true});
  /* ouvert à la dernière page, ou à celle qu'on regardait ; posé avant la première image */
  const open = () => { if (!box.isConnected) return; const a = Math.min(leaf ?? pages - 1, pages - 1); box.scrollLeft = a * width(); was = a; tell(); ink(a); };
  requestAnimationFrame(open); num.textContent = (leaf ?? pages - 1) + 1 + " / " + pages; return [box, row];
}
const EMBLEM = `url("data:image/svg+xml,${encodeURIComponent(emblemSvg())}")`;
function coverPage(open: () => void) {
  const c = btn("pb-p pb-cover", null, open), e = el("i", "pc-e"), chip = el("i", "pc-chip"); c.setAttribute("aria-label", T("Passeport Tuneaway")); e.style.setProperty("--e", EMBLEM);
  chip.innerHTML = '<svg viewBox="0 0 36 22" aria-hidden="true"><path d="M1 1h34v20H1zM1 11h9.500M25.500 11H35"/><circle cx="18" cy="11" r="7.500"/><circle cx="18" cy="11" r="1.600"/></svg>';
  c.append(el("span", "pc-t", "Tuneaway"), e, el("b", "", T("Passeport")), chip); return c;
}
/** la page d'identité : rien d'inventé, ce sont les chiffres et les dates de la personne */
function idPage(V: Visit[]) {
  const g = myProgress(), pg = el("div", "pb-p pb-id"), top = el("div", "pi-top"), who = el("dl"), nums = el("dl", "pi-n"), first = Math.min(...V.map(v => v.at || Infinity), ...log().slice(-1).map(e => e.t).filter(t => t > 1.6e12), Date.now());
  const put = (to: HTMLElement, k: string, v: string) => { const d = el("div"); d.append(el("dt", "", k), el("dd", "", v)); to.appendChild(d); };
  put(who, T("Pseudo"), SET.name || T("Collectionneur")); put(who, T("Grade"), T(g.grade.name)); put(who, T("Délivré le"), fmtDate(first, {day: "numeric", month: "short", year: "numeric"}));
  const pic = avatar("pi-pic"); if (!profile().photo) pic.classList.add("none"); top.append(pic, who);
  put(nums, T("pays"), String(g.a.countries)); put(nums, T("genres"), String(g.a.genres)); put(nums, T("décennies"), String(g.a.decades)); put(nums, T("vols"), String(g.a.flights));
  const [one, twoL] = machineLines(SET.name || "", V.map(v => v.code)), m = el("canvas") as HTMLCanvasElement; m.className = "pi-m"; m.setAttribute("aria-hidden", "true");
  requestAnimationFrame(() => machine(m, [one, twoL])); pg.append(el("span", "pi-h", T("Passeport Tuneaway")), top, nums, m); return pg;
}
/** chasse fixe, comme les lettres lues par les machines aux frontières */
function machine(cv: HTMLCanvasElement, L: string[]) {
  const w = cv.clientWidth || 321, d = Math.min(3, devicePixelRatio || 1), h = 34, c = cv.getContext("2d"); if (!c) return; cv.width = w * d; cv.height = h * d; c.scale(d, d); c.fillStyle = "#26242A"; c.textAlign = "center"; c.textBaseline = "alphabetic"; const p = w / L[0].length;
  c.font = `600 ${(p * 1.36).toFixed(1)}px "Mona Sans Variable",sans-serif`; L.forEach((s, i) => [...s].forEach((ch, k) => c.fillText(ch, (k + .5) * p, 13 + i * 18)));
}
const counts = () => { const a = myProgress().a; return [tn(a.countries, "{n} pays", "{n} pays"), tn(a.genres, "{n} genre", "{n} genres"), tn(a.decades, "{n} décennie", "{n} décennies")].join(" · "); };
/** l'image : les derniers tampons sur une vraie page */
async function sharePage(V: Visit[]) {
  const f = await passportPNG({title: T("Mon passeport"), kick: [SET.name, T(myProgress().grade.name)].filter(Boolean).join(" · "), by: log()[0]?.cover, stamps: V.slice(-9), words, line: counts(), covers: []});
  if (f) await shareFile(f, "passeport-tuneaway.png", "image/png", T("Mon passeport"));
}

/* ---------- la semaine : sept jours, leurs pochettes ; un jour touché montre ses disques ---------- */
type Week = ReturnType<typeof weekStats>;
const day = (d: Date) => fmtDate(d, {day: "numeric", month: "short"}), range = (w: Week) => day(w.from) + " – " + day(w.to);
const facts = (w: Week) => [w.countries.length && tn(w.countries.length, "{n} pays écouté", "{n} pays écoutés"), w.decades.length && tn(w.decades.length, "{n} décennie", "{n} décennies"), w.fresh.length && tn(w.fresh.length, "{n} nouveau genre", "{n} nouveaux genres")].filter(Boolean);
const face = (e: LogEntry) => cover({cover: e.cover, a: e.a, t: e.al});
function drawWeek(b: HTMLElement) {
  const w = weekStats(), D = daysOf(w.from, w.items), strip = el("div", "wk"), rows = el("div", "wk-l"), today = new Date().toDateString(), full = D.filter(d => d.items.length); let on = full[full.length - 1];
  const show = () => { [...strip.children].forEach((c, i) => { c.classList.toggle("on", D[i] === on); if (D[i].items.length) c.setAttribute("aria-pressed", String(D[i] === on)); }); rows.replaceChildren(...(on ? on.items.map(logRow) : [])); };
  D.forEach(d => {
    const n = d.items.length, c = btn("wk-d" + (d.at.toDateString() === today ? " now" : ""), null, () => { on = d; show(); }), pile = el("span", "wk-s"); c.disabled = !n;
    d.items.slice(0, 3).reverse().forEach(e => pile.appendChild(face(e))); c.append(el("i", "", fmtDate(d.at, {weekday: "narrow"})), pile, el("em", "", n ? String(n) : "")); strip.appendChild(c);
    c.setAttribute("aria-label", fmtDate(d.at, {weekday: "long", day: "numeric", month: "long"}) + ", " + tn(n, "{n} disque", "{n} disques"));
  });
  b.append(sec("", T("Cette semaine"), range(w)), strip, rows); show();
  if (!full.length) b.appendChild(el("p", "empty sm", T("Écoute un disque pour tamponner ton passeport.")));
  else b.appendChild(el("p", "wk-f", facts(w).join(" · ")));
  const two = el("div", "pr-two wk-a"); if (full.length) { const s = btn("big ghost", null, () => void shareWeek(w)); s.innerHTML = ICON.share + "<span>" + T("Partager ma semaine") + "</span>"; two.appendChild(s); }
  if (log().length) two.appendChild(btn("big ghost", T("Tout le journal"), () => historySheet())); if (two.firstChild) b.appendChild(two);
  const prev = [1, 2, 3].map(k => weekStats(new Date(Date.now() - k * 7 * 864e5))).filter(x => x.n); if (!prev.length) return;
  b.appendChild(sec("", T("Semaines précédentes")));
  prev.forEach(x => { const r = el("div", "wk-old"), d = el("div"), p = el("div", "wk-p"), seen = new Set<string>(); x.items.filter(e => !seen.has(e.k) && !!seen.add(e.k)).slice(0, 5).forEach(e => p.appendChild(face(e))); d.append(el("b", "", range(x)), el("span", "", tn(x.n, "{n} disque", "{n} disques") + " · " + tn(x.countries.length, "{n} pays", "{n} pays"))); r.append(d, p); b.appendChild(r); });
}
async function shareWeek(w: Week) {
  const V = myVisits(), seen = new Set<string>(), covers = w.items.filter(e => e.cover && !seen.has(e.k) && !!seen.add(e.k)).map(e => e.cover!);
  const mine = w.countries.map(c => V.find(v => v.code === (c === "GB" ? "UK" : c))).filter((v): v is Visit => !!v);
  const f = await passportPNG({title: T("Ma semaine"), kick: [SET.name, range(w)].filter(Boolean).join(" · "), by: covers[0], stamps: mine.slice(0, 9), words, line: facts(w).join(" · "), covers});
  if (f) await shareFile(f, "passeport-tuneaway.png", "image/png", T("Ma semaine"));
}

/* ---------- les genres découverts : leurs disques, le dernier d'abord ---------- */
function drawGenres(b: HTMLElement) {
  const ex = explore(), L = [...Object.entries(ex.sc), ...Object.entries(ex.g)].filter(([id]) => info(id)).sort((x, y) => y[1] - x[1]).map(x => x[0]);
  b.appendChild(sec("", T("Genres découverts"), L.length)); if (!L.length) { b.appendChild(el("p", "empty sm", T("Les fiches de genre que tu ouvres dans l'Atlas s'ajoutent ici."))); return; }
  const row = el("div", "pg-row"); L.slice(0, 80).forEach((id, i) => { const g = btn("ra-g", null, () => NAV.scene(id)), d = el("div", "pg-t"); d.append(el("b", "", info(id)!.nom), el("span", "", whereShort(id))); g.append(genreDisc(id, 92, "", i > 5), d); row.appendChild(g); });
  b.appendChild(row); snug(row);
}

/* ---------- les succès : l'anneau se remplit ; toucher mène là où on avance ---------- */
const WAY: Record<string, () => void> = {
  first: () => NAV.go("bac"), decades: () => NAV.go("bac"), collector: () => NAV.go("shop"), curator: () => { NAV.go("coll"); showColl("crates"); }, critic: () => pickForReview()
};
const RING = 2 * Math.PI * 20;
function win(s: Stamp) {
  const r = btn("win" + (s.got ? " got" : ""), null, WAY[s.id] || (() => NAV.go("atlas"))), o = el("i", "win-o"), d = el("div");
  o.innerHTML = s.got ? ICON.check : `<svg viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="20"/><circle cx="23" cy="23" r="20" stroke-dasharray="${(RING * s.n / s.of).toFixed(1)} 999"${s.n ? "" : ' opacity="0"'}/></svg>`;
  d.append(el("b", "", T(s.name)), el("span", "", s.got ? T("Obtenu") : T(s.how))); r.append(o, d); if (!s.got) r.appendChild(el("em", "", s.n + "/" + s.of)); return r;
}
let all = false;
function drawWins(b: HTMLElement) {
  const L = byNear(myProgress().stamps), box = el("div", "wins"), more = btn("shelf-all wins-all", null, () => { all = !all; fill(); });
  const fill = () => { box.replaceChildren(...(all ? L : L.slice(0, 3)).map(win)); more.replaceChildren(el("span", "", all ? T("Réduire") : T("Tout voir"))); more.setAttribute("aria-expanded", String(all)); }; fill();
  b.append(sec("", T("Succès"), L.filter(s => s.got).length + "/" + L.length), box, more);
}
