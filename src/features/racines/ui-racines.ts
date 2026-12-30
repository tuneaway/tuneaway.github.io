/* =====================================================================
   RACINES : d'où vient une musique, et ce qu'elle a donné.
   Un genre au centre, un vrai disque pour chacun ; ses parents au-dessus, ses enfants au-dessous, reliés par le fil de leurs sillons (threads.ts).
   Toucher un genre : il glisse au centre, et si la musique est lancée, elle suit. « Relier deux genres » → fil.ts.
   Chargé à la demande (barre de l'Atlas, fiches de genre, lien reçu). Liens : Wikipédia (data/racines.ts).
   ===================================================================== */
import "./racines.css";
import {btn, closeSheet, cover, el, ICON, link, openSheet, svgBtn} from "../../core/dom";
import {SET} from "../../core/store";
import {NAV} from "../../app/nav";
import {lamp} from "../../app/aura";
import {hear, hearNow} from "../../shared/hear";
import {openLayer} from "../../shared/layer";
import {albumSheet} from "../../shared/ui-common";
import {P, on, warmDisc} from "../platine/player";
import {openGenre} from "../atlas/ui-atlas";
import {sceneById} from "../discovery/discover";
import {t as T, tn} from "../../i18n/i18n";
import {children, info, linked, older, origin, parents, type Kin} from "./graph";
import {faceOf} from "./faces";
import {WIKI, appleLink, calm, genreDisc, snug, whereWhen} from "./disc";
import {canvasFor, grooves, thread, weave, type Strand} from "./threads";
import {pickGenre} from "./pick";
import {showFil} from "./fil";

/** genres montrés dans une rangée ; les autres sont dans la liste */
const ROW = 24, GROW_MS = 640, FLY_MS = 520;
let open: {go(id: string): void; tie(a: string, b: string): void} | null = null;
const living = () => ["playing", "starting", "loading", "flip"].includes(P.state);
export const genreCtx = (id: string) => ({kind: sceneById(id)?.world ? "world" : "scene", label: info(id)?.nom || ""});
/** les plus forts au milieu, les autres de part et d'autre */
export const middleOut = <X>(l: X[]): X[] => { const out: X[] = []; l.forEach((x, i) => { if (i % 2) out.push(x); else out.unshift(x); }); return out; };

/** ouvre Racines sur un genre (sinon celui du disque en cours), ou sur le fil qui relie deux genres */
export function openRacines(id?: string | null, pair?: [string, string] | null) {
  if (pair && !pair.every(x => !!info(x))) pair = null;   // lien reçu vers un genre qui n'existe pas (ou plus) : Racines s'ouvre normalement, au lieu d'un écran vide
  const first = [id, P.al?.sc, SET.lastSc as string | undefined].find(x => !!x && linked(x) && !!info(x)) || "soul";
  if (open) { closeSheet(); if (pair) open.tie(...pair); else open.go(first); return; }
  const past: (() => void)[] = []; let leave = () => {}, cur = "", rec: HTMLElement | null = null;
  const stepBack = () => { const p = past.pop(); p?.(); return !!p; }, layer = openLayer("ra", T("Racines"), {back: stepBack, closed: () => { leave(); offs.forEach(f => f()); open = null; }});
  const w = layer.w, glow = lamp(w, "racines"), top = el("header", "ra-top"), body = el("div", "ra-body"), foot = el("footer", "ra-foot"); w.append(top, body, foot);
  const live = () => w.classList.toggle("playing", P.state === "playing"), offs = [on("state", live), on("load", live)]; live();
  const lead = () => { const l = [svgBtn("ib", ICON.x, T("Fermer"), () => layer.close())]; if (past.length) l.push(svgBtn("ib", ICON.left, T("Retour"), () => { stepBack(); })); return l; };

  /* ---------- la carte du bas : le disque qu'on entend ---------- */
  const card = (id: string) => {
    const al = faceOf(id), x = info(id)!; foot.className = "ra-foot"; foot.replaceChildren(); if (rec) rec.onclick = null;
    if (!al) { foot.append(el("p", "ra-none", T("Pas encore de disque vérifié pour ce genre.")), btn("pill", T("Voir la fiche"), () => openGenre(id))); return () => {}; }
    const pic = btn("ra-cov", null, () => albumSheet(al, {ctx: genreCtx(id)})); pic.appendChild(cover(al)); pic.setAttribute("aria-label", T("Fiche du disque") + " : " + al.t);
    const tx = el("div", "ra-tx"), who = el("span"); tx.append(el("b", "", al.t), who, appleLink(al));
    const ic = el("i"), play = btn("ra-play cop", null); play.appendChild(ic); hear(play, "ra:" + id, al.t, () => ({al, ctx: genreCtx(id)}), ic);
    foot.append(pic, tx, svgBtn("ib", ICON.crate, T("Remplir le bac") + " : " + x.nom, () => NAV.bac(id, null)), play); if (rec) rec.onclick = () => play.click();
    const say = () => { rec?.classList.toggle("mine", P.al === al); who.textContent = P.al === al && living() ? T("Extrait 30 s") + " · " + al.a : al.a + (al.year ? " · " + al.year : ""); }; say(); void warmDisc(al);
    const a = on("state", say), b = on("load", say); return () => { a(); b(); };
  };

  /* ---------- l'arbre ---------- */
  const tree = (id: string, seat: DOMRect | null = null) => {
    leave(); const was = cur, r0 = rec?.isConnected ? rec.firstElementChild!.getBoundingClientRect() : null, x = info(id)!; cur = id; body.className = "ra-body in-tree";
    const tie = btn("pill ra-tie", null, () => { const o = origin(id); leaveTo(() => fil(o || id, o ? id : children(id)[0]?.id || "techno")); }); tie.innerHTML = ICON.thread; tie.appendChild(el("span", "", T("Relier deux genres"))); tie.setAttribute("aria-label", T("Relier deux genres"));
    top.replaceChildren(...lead(), el("span", "ra-gap"), tie, svgBtn("ib", ICON.search, T("Chercher un genre"), () => pickGenre(T("Racines"), y => go(y))));
    const h = el("h1", "ra-h", x.nom), where = btn("ra-where", whereWhen(id), () => openGenre(id)); h.tabIndex = -1; where.insertAdjacentHTML("beforeend", ICON.right); where.setAttribute("aria-label", T("Voir la fiche") + " : " + x.nom);
    const head = el("div", "ra-head"), map = el("div", "ra-map"), cv = el("canvas"), mid = el("div", "ra-mid"); head.append(h, where); cv.setAttribute("aria-hidden", "true");
    const ups = parents(id), old = older(id), kids = children(id), shown = [...kids.filter(k => k.id === was), ...kids.filter(k => k.id !== was)].slice(0, ROW);
    const cell = (k: Kin) => { const b = btn("ra-g", null, () => go(k.id, b)); b.append(el("b", "", info(k.id)!.nom), genreDisc(k.id, 160)); b.dataset.id = k.id; if (k.sure) b.dataset.sure = "1"; return b; };
    const line = (cls: string, l: HTMLElement[]) => { const r = el("div", "ra-row " + cls); r.append(...middleOut(l)); snug(r); return r; };
    const ghost = (n: string) => { const s = el("span", "ra-g old"); s.append(el("b", "", n), el("i", "ra-d none")); return s; };
    const kin = [...ups.filter(k => k.id === was), ...ups.filter(k => k.id !== was)], up = line("up", [...kin.map(cell), ...old.map(ghost)]), down = line("down", shown.map(cell));
    const secUp = el("section", "ra-sec up"), secDown = el("section", "ra-sec down");
    secUp.append(el("h2", "", ups.length || old.length ? T("Vient de") : T("Tout commence ici")), up);
    const all = kids.length ? btn("ra-all", tn(kids.length, "A donné {n} genre", "A donné {n} genres"), () => everyKid(id)) : el("h2", "", T("Rien après, pour l'instant")); if (kids.length) all.insertAdjacentHTML("beforeend", ICON.right);
    secDown.append(all, down); const big = btn("ra-rec", null); rec = big; big.appendChild(genreDisc(id, 480)); const al = faceOf(id), soft = big.firstElementChild!.querySelector("img");
    if (soft) { const im = genreDisc(id, 160).querySelector("img")!; soft.before(im); }                                     // la petite pochette, déjà là, en attendant la grande
    big.setAttribute("aria-label", al ? T("Écouter") + " : " + al.t : x.nom); if (!al) big.disabled = true; mid.appendChild(big);
    const src = link("ra-src", T("D'après Wikipédia") + " · CC BY-SA", WIKI); map.append(cv, secUp, mid, secDown); body.replaceChildren(head, map, src); const offCard = card(id); glow(al?.cover || null); body.scrollTop = 0;

    /* taille du grand disque : ce que les deux rangées laissent */
    const fit = () => { const room = map.clientHeight - secUp.offsetHeight - secDown.offsetHeight; map.style.setProperty("--rec", Math.round(Math.max(104, Math.min(map.clientWidth * .56, room * .74, 270))) + "px"); };
    const centre = (r: HTMLElement) => { const g = r.children[Math.ceil((r.children.length - 1) / 2)] as HTMLElement | undefined; if (g) r.scrollLeft = g.offsetLeft + g.offsetWidth / 2 - r.clientWidth / 2; };
    let strands: Strand[] = [], raf = 0, last = 0; const born = performance.now();
    const spin = () => {
      const m = map.getBoundingClientRect(), z = m.width ? map.offsetWidth / m.width : 1, at = (n: Element, k: number) => { const r = n.getBoundingClientRect(); return {x: (r.left + r.width / 2 - m.left) * z, y: (r.top + r.height / 2 - m.top) * z, r: r.width / 2 * z * k}; }, c = at(big.firstElementChild!, 1), half = c.r, wide = m.width * z; strands = []; if (!half) return;
      for (const [r, isUp] of [[up, true], [down, false]] as const) {
        const seen = [...r.children].map(g => ({g: g as HTMLElement, ...at(g.querySelector(".ra-d")!, .86)})).filter(o => o.x > -o.r * .4 && o.x < wide + o.r * .4);
        const G = grooves(seen.map(o => o.x), c.x, half * .755, half * .985, isUp ? 0 : 1);
        seen.forEach((o, i) => { const disc = {x: c.x, y: c.y, r: G[i].r}, to = o.g.dataset.id || "", col = to ? info(to)!.color : "rgb(255 255 255 / .8)"; strands.push({near: .3 + .7 * Math.max(0, Math.min(1, (Math.min(o.x, wide - o.x) + o.r * .4) / (o.r * 1.8))), pts: isUp ? thread(o, disc, G[i].side, 1.5, 2.5) : thread(disc, o, G[i].side, 2.2, 1.5), color: col, sure: !!o.g.dataset.sure, at: i * .23 + (isUp ? 0 : .45)}); });
      }
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(paint); };
    const paint = (now: number) => {
      raf = 0; const u = calm() ? 1 : Math.min(1, Math.max(0, (now - born - 60) / GROW_MS)), beat = P.state === "playing" && !calm() && P.al === al; if (u >= 1 && beat && now - last < 30) { ask(); return; } last = now;
      const c = canvasFor(cv); if (c) weave(c, strands, 1 - (1 - u) ** 3, beat ? now / 2900 : null); if (u < 1 || beat) ask();
    };
    const again = () => { spin(); ask(); }, size = () => { fit(); spin(); ask(); };
    fit(); centre(up); centre(down); spin(); ask(); up.addEventListener("scroll", again, {passive: true}); down.addEventListener("scroll", again, {passive: true});
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(size) : null; ro?.observe(map); const offPlay = on("state", ask);
    leave = () => { cancelAnimationFrame(raf); raf = 1; ro?.disconnect(); offPlay(); offCard(); };

    /* le genre touché glisse au centre, l'ancien prend sa place dans la rangée d'en face */
    if (was && was !== id && !calm()) {
      const back = [...up.children, ...down.children].find(g => (g as HTMLElement).dataset.id === was)?.querySelector<HTMLElement>(".ra-d");
      if (seat) fly(map, seat, big.firstElementChild as HTMLElement); if (back && r0) fly(map, r0, back);
    }
    body.classList.toggle("fresh", !calm()); h.focus({preventScroll: true});
  };
  const leaveTo = (next: () => void) => { const id = cur; past.push(() => tree(id)); if (past.length > 60) past.shift(); next(); };
  /** va sur un autre genre ; b = le disque touché, d'où il part. La musique suit, si c'est la nôtre qui joue. */
  const go = (id: string, b?: HTMLElement) => {
    if (id === cur && body.classList.contains("in-tree")) return; const seat = b?.querySelector(".ra-d")?.getBoundingClientRect() || null, al = faceOf(id), follow = !!cur && living() && !!P.al && P.al === faceOf(cur);
    const move = () => tree(id, seat); if (cur) leaveTo(move); else move(); if (follow && al) hearNow("ra:" + id, {al, ctx: genreCtx(id)});
  };
  /** toute la descendance, en liste */
  const everyKid = (id: string) => {
    const root = el("div", "sh-pad ra-pick"), l = children(id), res = el("div", "gs-res"); root.append(el("h2", "sh-h", tn(l.length, "{0} a donné {n} genre", "{0} a donné {n} genres", {0: info(id)!.nom})), res);
    l.forEach(k => { const b = btn("gs-row", null, () => { closeSheet(); go(k.id); }), d = el("div"); d.append(el("b", "", info(k.id)!.nom), el("span", "", whereWhen(k.id))); b.append(genreDisc(k.id, 160), d); res.appendChild(b); });
    root.appendChild(link("src", T("D'après Wikipédia") + " · CC BY-SA ↗", WIKI)); openSheet(root, {tall: true, closeButton: true});
  };
  const fil = (a: string, b: string) => { leave(); rec = null; leave = showFil({top, body, foot, lead, glow, see: id => { past.push(() => fil(...now())); go2(id); }}, a, b, p => { pairNow = p; }); };
  let pairNow: [string, string] = ["", ""]; const now = () => pairNow, go2 = (id: string) => { cur = ""; tree(id); };
  open = {go: id => go(id), tie: (a, b) => { if (cur) leaveTo(() => fil(a, b)); else fil(a, b); }};
  if (pair) fil(...pair); else tree(first);
}
/** un disque en vol : une copie posée dans la scène, car une rangée qui défile le couperait */
function fly(map: HTMLElement, src: DOMRect, dst: HTMLElement) {
  const m = map.getBoundingClientRect(), b = dst.getBoundingClientRect(); if (!b.width || b.right < m.left - 40 || b.left > m.right + 40) return;
  const g = dst.cloneNode(true) as HTMLElement; g.classList.add("fly"); Object.assign(g.style, {left: b.left - m.left + "px", top: b.top - m.top + "px", width: b.width + "px"}); map.appendChild(g); dst.style.visibility = "hidden";
  const done = () => { g.remove(); dst.style.visibility = ""; };
  g.animate([{transform: `translate(${src.left + src.width / 2 - b.left - b.width / 2}px,${src.top + src.height / 2 - b.top - b.height / 2}px) scale(${src.width / b.width})`}, {transform: "none"}], {duration: FLY_MS, easing: "cubic-bezier(.32,.72,0,1)"}); setTimeout(done, FLY_MS);
}

/** dans la fiche d'un genre : une ligne qui ouvre ses racines (rien si on ne lui connaît aucun lien) */
export function rootsRow(id: string): HTMLElement | null {
  if (!linked(id)) return null; const up = parents(id), kids = children(id), n = up.length + older(id).length; if (!n && !kids.length) return null;
  const b = btn("ra-line", null, () => { closeSheet(); openRacines(id); }), pics = el("i", "ra-stack"), d = el("div"); [...up, ...kids].filter(k => faceOf(k.id)).slice(0, 3).forEach(k => pics.appendChild(genreDisc(k.id, 160)));
  d.append(el("b", "", T("Racines")), el("span", "", [n ? tn(n, "{n} origine", "{n} origines") : "", kids.length ? tn(kids.length, "{n} descendant", "{n} descendants") : ""].filter(Boolean).join(" · "))); b.append(pics, d); b.insertAdjacentHTML("beforeend", ICON.right); return b;
}
