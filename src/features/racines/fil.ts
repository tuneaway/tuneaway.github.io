/* =====================================================================
   LE FIL ENTRE DEUX GENRES : par quels disques on passe de l'un à l'autre. Un vrai disque par étape, un seul sillon de haut en bas ;
   « Écouter » les joue dans l'ordre, un extrait chacun, et le sillon s'allume à la vitesse de la musique.
   ===================================================================== */
import {btn, cover, el, ICON, link, svgBtn, toast} from "../../core/dom";
import {NAV} from "../../app/nav";
import {hear, hearNow} from "../../shared/hear";
import {albumSheet} from "../../shared/ui-common";
import {P, on, time, warmDisc} from "../platine/player";
import {bacOwn} from "../bac/ui-bac";
import {t as T, tn} from "../../i18n/i18n";
import type {Album} from "../../core/types";
import {info, route, surprise, type Step} from "./graph";
import {faceOf} from "./faces";
import {WIKI, appleLink, calm, genreDisc, whereWhen} from "./disc";
import {blend, canvasFor, serpentine, weaveOne, type Pt} from "./threads";
import {mixStream} from "./crate";
import {pickGenre} from "./pick";

export interface Stage { top: HTMLElement; body: HTMLElement; foot: HTMLElement; /** les boutons de gauche : fermer, revenir */ lead: () => Node[]; glow: (u: string | null) => void; see: (id: string) => void }
export const filLink = (a: string, b: string) => location.origin + location.pathname.replace(/[^/]*$/, "") + "#chemin=" + a + "," + b;
const living = () => ["playing", "starting", "loading", "flip"].includes(P.state), PER_GENRE = 4, GROW_MS = 1100;

/** affiche le fil de a à b ; `keep` apprend quelle paire est à l'écran ; rend de quoi tout arrêter */
export function showFil(s: Stage, a: string, b: string, keep: (p: [string, string]) => void): () => void {
  let stop = () => {}; const again = (x: string, y: string) => { stop(); stop = draw(x, y); }; stop = draw(a, b); return () => stop();
  function draw(a: string, b: string): () => void {
    keep([a, b]); const A = info(a)!, B = info(b)!, steps: Step[] = route(a, b) || [], ids = steps.map(x => x.id), key = "fil:" + a + "," + b, ctx = {kind: "trail", key, label: A.nom + " → " + B.nom}, name = () => info(a)!.nom + " → " + info(b)!.nom;
    const discs = ids.map(faceOf), heard = discs.filter((x): x is Album => !!x), offs: (() => void)[] = []; let raf = 0, dead = false;
    s.body.className = "ra-body in-fil"; s.body.scrollTop = 0;
    const share = svgBtn("ib", ICON.share, T("Partager"), async () => {
      const url = filLink(a, b), text = T("De {0} à {1} en {2} disques", {0: A.nom, 1: B.nom, 2: ids.length});
      try { if (navigator.share) { await navigator.share({title: text, text, url}); return; } } catch (e) { if ((e as DOMException)?.name === "AbortError") return; }
      try { await navigator.clipboard.writeText(url); toast(T("Lien copié")); } catch (e) { prompt(T("Copie ce lien :"), url); }
    }); share.disabled = !ids.length;
    s.top.replaceChildren(...s.lead(), el("span", "ra-gap"), btn("pill", T("Au hasard"), () => again(...surprise())), share);
    /* les deux bouts, qu'on change en les touchant */
    const h = el("h1", "ra-ends"), end = (x: string, title: string, put: (id: string) => void) => { const e = btn("ra-end" + (x.length > 14 ? " long" : ""), null, () => pickGenre(title, put)); e.appendChild(el("span", "", x)); e.insertAdjacentHTML("beforeend", ICON.down); return e; };
    h.append(end(A.nom, T("Départ"), id => { if (id !== b) again(id, b); }), end(B.nom, T("Arrivée"), id => { if (id !== a) again(a, id); })); h.tabIndex = -1; const lands = new Set(ids.map(x => info(x)!.pays)).size;
    if (!ids.length) { s.body.replaceChildren(h, el("p", "ra-none", T("Aucun lien connu entre ces deux genres."))); s.foot.replaceChildren(); s.foot.className = "ra-foot off"; s.glow(null); return () => { /* rien à arrêter */ }; }
    const chain = el("div", "ra-chain"), cv = el("canvas"); cv.setAttribute("aria-hidden", "true"); chain.appendChild(cv);
    const from = (i: number) => { const l = discs.slice(i).filter((x): x is Album => !!x); if (l.length) hearNow(key, {al: l[0], ctx, queue: l.slice(1)}); };
    const rows = steps.map((st, i) => {
      const x = info(st.id)!, r = el("div", "ra-step " + (i % 2 ? "r" : "l")), al = discs[i], d = btn("ra-sd", null, () => { if (al && P.al === al && living()) play.click(); else from(i); }), tx = btn("ra-st", null, () => s.see(st.id));
      d.appendChild(genreDisc(st.id, 300)); d.setAttribute("aria-label", al ? T("Écouter") + " : " + al.t + ", " + al.a : x.nom); d.disabled = !al;
      if (st.via) tx.appendChild(el("small", "", st.via === "down" ? T("a donné") : T("vient de"))); const nm = el("b"), end = x.nom.search(/[^\s-]+$/), cut = x.nom.length - end > 12 ? x.nom.length - 2 : end, last = el("span", "nw", x.nom.slice(cut)); last.insertAdjacentHTML("beforeend", ICON.right); nm.append(x.nom.slice(0, cut), last); tx.append(nm, el("span", "", whereWhen(st.id))); r.append(d, tx); chain.appendChild(r); return r;
    });
    s.body.replaceChildren(h, el("p", "ra-sum", [tn(ids.length, "{n} disque", "{n} disques"), tn(lands, "un seul pays", "{n} pays")].join(" · ")), chain, link("ra-src", T("D'après Wikipédia") + " · CC BY-SA", WIKI));

    /* en bas : le disque qu'on entend, sinon le premier */
    s.foot.className = "ra-foot"; const pic = btn("ra-cov", null, () => { const al = now() || heard[0]; if (al) albumSheet(al, {ctx}); }), tx = el("div", "ra-tx"), ic = el("i"), play = btn("ra-play cop", null); play.appendChild(ic);
    hear(play, key, name(), () => (heard[0] ? {al: heard[0], ctx, queue: heard.slice(1)} : null), ic); play.disabled = !heard.length;
    s.foot.replaceChildren(pic, tx, svgBtn("ib", ICON.crate, T("Remplir le bac"), () => {
      bacOwn({label: name, kick: () => tn(ids.length, "{n} genre", "{n} genres"), stream: given => mixStream(ids.map(id => ({id, n: PER_GENRE, face: true, why: info(id)!.nom + " · " + whereWhen(id)})), given)}); NAV.go("bac");
    }), play);
    const mine = () => (P.ctx as {key?: string} | null)?.key === key, now = () => (mine() && P.al && P.state !== "end" ? discs[discs.indexOf(P.al)] || null : null); let shown: Album | null = null, seen = -1, touched = -1e5;
    const card = () => {
      const al = now() || heard[0]; if (!al) return; const live = mine() && living() && P.al === al;
      if (al !== shown) { shown = al; pic.replaceChildren(cover(al)); pic.setAttribute("aria-label", T("Fiche du disque") + " : " + al.t); s.glow(al.cover || null); void warmDisc(al); }
      tx.replaceChildren(el("b", "", al.t), el("span", "", live ? T("Extrait 30 s") + " · " + al.a : al.a + (al.year ? " · " + al.year : "")), appleLink(al));
      const i = mine() && P.state !== "end" && P.al ? discs.indexOf(P.al) : -1; rows.forEach((r, k) => r.classList.toggle("on", k === i)); chain.classList.toggle("live", i >= 0);
      if (i !== seen) { seen = i; if (i > 0 && performance.now() - touched > 4000) { const y = rows[i].offsetTop + chain.offsetTop - s.body.clientHeight * .34; s.body.scrollTo({top: y, behavior: calm() ? "auto" : "smooth"}); } }
      ask();
    };

    /* ---------- le sillon ---------- */
    let pts: Pt[] = [], legs: number[] = [], cols: string[] = []; const born = performance.now(), C = ids.map(id => info(id)!.color);
    const lay = () => {
      const m = chain.getBoundingClientRect(), k = m.width ? chain.offsetWidth / m.width : 1; const l = rows.map(r => { const d = r.querySelector(".ra-d")!.getBoundingClientRect(); return {x: (d.left + d.width / 2 - m.left) * k, y: (d.top + d.height / 2 - m.top) * k, r: d.width / 2 * k * .87}; }); if (!l[0]?.r) return;
      const z = serpentine(l); pts = z.pts; legs = z.legs; cols = z.mix.map(v => { const i = Math.min(C.length - 1, Math.floor(v)); return blend(C[i], C[Math.min(C.length - 1, i + 1)], v - i); });
    };
    const ask = () => { if (!raf && !dead) raf = requestAnimationFrame(paint); };
    const paint = (t0: number) => {
      raf = 0; const u = calm() ? 1 : Math.min(1, Math.max(0, (t0 - born - 60) / GROW_MS)), x = canvasFor(cv), i = seen; if (!x || !pts.length) return;
      let to: number | null = null; if (i >= 0) { const z = time(), f = z.d > 0 && P.started ? Math.min(1, z.t / z.d) : 0, a0 = legs[i], a1 = legs[i + 1] ?? pts.length - 1; to = a0 + (a1 - a0) * f; }
      weaveOne(x, pts, cols, 1 - (1 - u) ** 3, to); if (u < 1 || (i >= 0 && P.state === "playing")) ask();
    };
    const size = () => { lay(); ask(); }, ro = typeof ResizeObserver === "function" ? new ResizeObserver(size) : null; ro?.observe(chain); lay(); card(); ask();
    const hand = () => { touched = performance.now(); }; ["pointerdown", "wheel", "touchmove"].forEach(e => s.body.addEventListener(e, hand, {passive: true})); offs.push(() => ["pointerdown", "wheel", "touchmove"].forEach(e => s.body.removeEventListener(e, hand)));
    offs.push(on("state", card), on("load", card), on("track", card), () => ro?.disconnect()); h.focus({preventScroll: true});
    return () => { dead = true; cancelAnimationFrame(raf); offs.forEach(f => f()); };
  }
}
