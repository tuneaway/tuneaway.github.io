/* =====================================================================
   LE HALL DU MUSÉE : l'enfilade des grands parcours d'abord (enfilade.ts), leurs noms tous ensemble (un appui et on entre), puis une salle par époque, courant ou région.
   Trois rangements des mêmes histoires : époque, courant, région (salles.ts). La loupe ouvre la recherche ; en descendant, les salles restent dans la barre du haut.
   Rien ne se perd au retour d'une histoire : rangement, place, recherche, salles dépliées (HallState, gardé tant que le musée est ouvert).
   ===================================================================== */
import {btn, el, ICON, svgBtn} from "../../core/dom";
import {rng} from "../../core/util";
import {t as T, tk, tn, nb} from "../../i18n/i18n";
import {dayKey} from "../quiz/quiz";
import type {Brief, Card} from "../../data/musee/types";
import {museeMem, readCount} from "./musee";
import {picture} from "./cadre";
import {briefRow, fold} from "./bref";
import {enfilade} from "./enfilade";
import {byFame, famColor, pieceName, pieces, rooms, type Piece, type Room, type Sort} from "./salles";
import {sceneById} from "../discovery/discover";

const SORTS: [Sort, string][] = [["ere", tk("Époque")], ["fam", tk("Courant")], ["zone", tk("Région")]];
export interface HallState { sort: Sort; ask: string; find: boolean; at: number; open: Set<string>; /** la toile devant laquelle on était */ front: string }
export const hallState = (): HallState => ({sort: "ere", ask: "", find: false, at: 0, open: new Set(), front: ""});
interface Doors { body: HTMLElement; close(): void; /** l'image qu'on a sous les yeux a changé : la pièce prend sa lumière */ see(): void; enter(c: Card, b: HTMLElement): void; brief(x: Brief, list: Brief[], b: HTMLElement): void }

export function hallView(st: HallState, o: Doors) {
  const {body} = o, read = readCount(museeMem(), []), done = (p: Piece) => (p.long ? Math.min(1, read(p.id) / p.long.chapters) : read(p.id) > 0 ? 1 : 0), all = pieces(), over = all.filter(p => done(p) >= 1).length;
  const go = (p: Piece, list: Piece[], b: HTMLElement) => { st.at = body.scrollTop; if (p.long) o.enter(p.long, b); else o.brief(p.bref!, list.flatMap(x => x.bref || []), b); };
  const pic = (p: Piece, now = false) => picture(p.long ? p.long.cover : p.bref!.small ? {status: "ok", src: p.bref!.small, w: 1, h: 1, page: "", author: null, licence: ""} : {status: "placeholder"}, "ondes", {now, small: true, alt: "", mute: true});
  const bar = (k: number) => { const d = el("span", "mu-prog"), i = el("i"); i.style.transform = `scaleX(${k})`; d.appendChild(i); return d; };
  const tick = () => { const k = el("span", "mu-ok"); k.innerHTML = ICON.check; k.setAttribute("aria-label", T("Lu")); return k; };

  /** un grand parcours : l'image, le nom, où on en est */
  const card = (p: Piece, wide: boolean, now = false) => {
    const c = p.long!, n = Math.min(c.chapters, read(c.id)), b = btn("mu-card" + (n ? " begun" : "") + (wide ? " wide" : ""), null, () => go(p, [], b)), wall = el("span", "mu-stage"), fr = el("span", "mu-frame"), tx = el("span", "mu-ct"); b.style.setProperty("--f", famColor(p.fam));
    fr.appendChild(pic(p, now)); wall.appendChild(fr); tx.append(el("b", "mu-name", T(c.name))); if (wide) tx.append(el("span", "mu-prom", nb(T(c.promise))));
    tx.append(el("span", "mu-meta", n && n < c.chapters ? tn(n, "{n} chapitre lu sur {1}", "{n} chapitres lus sur {1}", {1: c.chapters}) : `${T("{0} chapitres", {0: c.chapters})} · ${tn(c.minutes, "{n} minute", "{n} minutes")}`)); if (n) tx.append(bar(n / c.chapters)); b.append(wall, tx); if (n >= c.chapters) b.append(tick()); return b;
  };
  const row = (p: Piece, list: Piece[]) => { const b = briefRow(p.bref!, done(p) > 0, () => go(p, list, b)); b.style.setProperty("--f", famColor(p.fam)); return b; };
  const cards = (L: Piece[]) => { const g = el("div", "mu-hall"); L.forEach((p, i) => g.appendChild(card(p, L.length % 2 === 1 && !i))); return g; };

  /* ---------- une salle ---------- */
  const room = (r: Room) => {
    const s = el("section", "mu-room"), longs = r.list.filter(p => p.long).sort(byFame), shorts = r.list.filter(p => p.bref).sort(byFame), n = r.list.filter(p => done(p) >= 1).length, h = el("header", "mu-rh"); s.dataset.room = r.id;
    h.append(el("h2", "", r.name), el("span", "mu-rn", n ? `${n}/${r.list.length}` : String(r.list.length))); s.appendChild(h); if (longs.length) s.appendChild(cards(longs));
    if (shorts.length) {
      const key = st.sort + r.id, box = el("div", "mu-rows" + (shorts.length > 3 ? " slide" : "") + (st.open.has(key) ? " open" : "")); shorts.forEach(p => box.appendChild(row(p, shorts))); s.appendChild(box);
      if (shorts.length > 6) { const b = btn("shelf-all mu-more", null, () => { const on = box.classList.toggle("open"); if (on) st.open.add(key); else { st.open.delete(key); box.scrollLeft = 0; const y = top(s); if (body.scrollTop > y) body.scrollTop = y; } say(); }), say = () => { const on = box.classList.contains("open"); b.replaceChildren(el("span", "", on ? T("Réduire") : T("Tout voir")), el("i", "", on ? "" : String(shorts.length))); b.setAttribute("aria-expanded", String(on)); }; say(); s.appendChild(b); }
    } return s;
  };

  /* ---------- l'enfilade : les grands parcours au fil du temps, et le nom de celui qu'on a en face ---------- */
  const walk = all.filter(p => p.long).sort((a, b) => a.born - b.born), cap = btn("mu-enf-c", null, () => enterAt(walk.findIndex(p => p.id === st.front))), ct = el("span", "mu-enf-t"), arrow = el("span", "mu-ic"); arrow.innerHTML = ICON.right; cap.append(ct, arrow);
  const begun = walk.filter(p => done(p) > 0 && done(p) < 1);
  if (!st.front) { const free = walk.filter(p => !done(p)), L = begun.length ? begun : free.length ? free : walk; st.front = L[Math.floor(rng([...dayKey()].reduce((n, c) => n * 31 + c.charCodeAt(0) | 0, 7))() * L.length)].id; }   // un parcours commencé nous attend ; sinon, chaque jour, une autre toile en face
  const enterAt = (i: number) => go(walk[i], [], cap), face = (i: number) => {
    const p = walk[i], c = p.long!, n = Math.min(c.chapters, read(c.id)); st.front = p.id;
    ct.style.setProperty("--n", String([...T(c.name)].reduce((s, x) => s + (x > "\u2e80" ? 1.9 : 1), 0)));   // un nom long s'écrit plus petit, jamais coupé
    ct.replaceChildren(el("b", "", T(c.name)), el("i", "", n >= c.chapters ? T("Lu") : n ? tn(n, "{n} chapitre lu sur {1}", "{n} chapitres lus sur {1}", {1: c.chapters}) : `${T("{0} chapitres", {0: c.chapters})} · ${tn(c.minutes, "{n} minute", "{n} minutes")}`)); if (n && n < c.chapters) ct.append(bar(n / c.chapters));
  };
  const S = enfilade({
    label: T("Tous les genres"), at: st.front, pass: face, rest: o.see, open: enterAt,
    list: walk.map(p => { const c = p.long!.cover; return {id: p.id, name: T(p.long!.name), ratio: c.status === "ok" ? c.w / c.h : 1, color: famColor(p.fam)}; }),
    image: (i, big) => picture(walk[i].long!.cover, "ondes", {now: true, small: !big, alt: "", mute: true})
  }); face(walk.findIndex(p => p.id === st.front));

  /* ---------- tous les noms d'un coup, de A à Z : faire défiler cinquante toiles pour en trouver une était trop long (Tao, 31/12) ---------- */
  const names = () => {
    const g = el("div", "mu-names"); g.setAttribute("role", "group"); g.setAttribute("aria-label", T("Tous les genres"));
    [...walk].sort((a, b) => pieceName(a).localeCompare(pieceName(b))).forEach(p => { const b = btn("mu-g" + (done(p) >= 1 ? " read" : done(p) ? " begun" : ""), T(p.long!.name), () => go(p, [], b)); if (done(p) >= 1) b.append(tick()); g.appendChild(b); });
    const more = btn("mu-g more", null, () => { st.find = true; show(); body.scrollTop = 0; inp.focus({preventScroll: true}); }), ic = el("i"); ic.innerHTML = ICON.search; more.append(ic, el("span", "", T("{0} autres genres", {0: all.length - walk.length}))); g.appendChild(more); return g;
  };

  /* ---------- par où continuer ---------- */
  const next = () => {
    const L = begun; if (!L.length) return [];
    const s = el("section", "mu-next0"), line = el("div", "mu-again"); s.append(el("h2", "", T("Reprendre")), line);
    L.forEach((p, i) => { const b = btn("mu-tile", null, () => go(p, [], b)), c = el("span", "mu-tp"); c.appendChild(pic(p, i < 3)); b.append(c, el("b", "", T(p.long!.name))); if (done(p)) b.append(bar(done(p))); b.setAttribute("aria-label", T(p.long!.name)); line.appendChild(b); }); return [s];
  };

  /* ---------- le rangement ---------- */
  let R: Room[] = []; const sorts = el("div", "seg mu-sort"), list = el("div", "mu-list"), ix = el("nav", "mu-ix"); sorts.setAttribute("role", "group"); sorts.setAttribute("aria-label", T("Ranger par")); ix.setAttribute("aria-label", T("Tous les genres"));
  SORTS.forEach(([id, name]) => { const b = btn(id === st.sort ? "on" : "", null, () => { if (id === st.sort) return; st.sort = id; sorts.querySelectorAll("button").forEach(x => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); }); fill(); }); b.appendChild(el("span", "", T(name))); b.setAttribute("aria-pressed", String(id === st.sort)); sorts.appendChild(b); });
  /* deux salles tout de suite, les autres l'une après l'autre : l'écran s'ouvre sans attendre ses 240 histoires (un téléphone lent restait figé une seconde) */
  let todo: Room[] = [], job = 0; const build = (n = Infinity) => { while (todo.length && n-- > 0) list.appendChild(room(todo.shift()!)); }, later = (ms: number) => { clearTimeout(job); if (todo.length) job = window.setTimeout(() => { build(1); later(24); }, ms); };
  const fill = (whole = false) => {
    R = rooms(st.sort); list.replaceChildren(); todo = [...R]; build(whole ? Infinity : 2); later(420); ix.replaceChildren(...R.map(r => { const b = btn("", r.tag, () => toRoom(r.id)); b.dataset.room = r.id; return b; })); spy();
  };
  const secs = () => [...list.children] as HTMLElement[], edge = () => (parseFloat(getComputedStyle(body).paddingTop) || 70) - 4;
  const top = (s: HTMLElement) => Math.max(0, s.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop - edge());
  /** va à une salle ; de loin, on saute d'abord tout près : jamais dix écrans qui défilent */
  const toRoom = (id: string) => {
    build(); const s = secs().find(x => x.dataset.room === id); if (!s) return; const y = top(s), d = y - body.scrollTop, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!calm && Math.abs(d) > body.clientHeight * 1.4) body.scrollTop = y - Math.sign(d) * 320; body.scrollTo({top: y, behavior: calm ? "auto" : "smooth"});
  };
  /* dans les salles, leurs noms restent dans la barre du haut */
  let tk0 = 0, here = ""; const spy = () => {
    tk0 = 0; if (!main.isConnected) return; const low = body.getBoundingClientRect().top + edge(), gone = !st.ask.trim() && sorts.getBoundingClientRect().bottom < low; ix.classList.toggle("in", gone); ix.inert = !gone; if (!gone) { here = ""; return; }
    const at = secs().filter(s => s.getBoundingClientRect().top < low + 120).pop()?.dataset.room || R[0]?.id || ""; if (at === here) return; here = at;
    ix.querySelectorAll<HTMLElement>("button").forEach(b => { const on = b.dataset.room === at; b.classList.toggle("on", on); if (on) { b.setAttribute("aria-current", "true"); ix.scrollTo({left: b.offsetLeft - (ix.clientWidth - b.offsetWidth) / 2, behavior: "smooth"}); } else b.removeAttribute("aria-current"); });
  }, onScroll = () => { if (!tk0) tk0 = requestAnimationFrame(spy); }; body.addEventListener("scroll", onScroll, {passive: true});

  /* ---------- la recherche ---------- */
  const find = el("div", "mu-find"), inp = el("input", "gs-in"), main = el("div", "mu-main"), hits = el("div", "mu-hits"), rest = [S.box, cap, names(), ...next(), sorts, list];
  inp.type = "search"; inp.placeholder = T("Chercher un genre"); inp.setAttribute("aria-label", T("Chercher un genre")); inp.enterKeyHint = "search"; inp.autocomplete = "off"; inp.autocapitalize = "none"; inp.spellcheck = false; inp.value = st.ask; find.appendChild(inp);
  const draw = () => {
    const w = fold(st.ask).split(" ").filter(Boolean); if (!w.length) { if (hits.isConnected || !main.childElementCount) main.replaceChildren(...rest); return; }
    const hit = (p: Piece) => { const f = fold([pieceName(p), p.id, p.long ? `${p.long.name} ${sceneById(p.long.bac || p.id)?.lieu || ""}` : `${p.bref!.place} ${p.bref!.title}`].join(" ")); return w.every(x => f.includes(x)); }, A = all.filter(p => p.long && hit(p)), B = all.filter(p => p.bref && hit(p)).sort((a, b) => pieceName(a).localeCompare(pieceName(b)));
    const rows = el("div", "mu-rows"); B.forEach(p => rows.appendChild(row(p, B))); hits.replaceChildren(...(A.length ? [cards(A)] : []), ...(B.length ? [rows] : []), ...(A.length || B.length ? [] : [el("p", "mu-text mu-void", T("Aucun genre trouvé."))])); if (!hits.isConnected) main.replaceChildren(hits);
  };
  const seek = svgBtn("ib mu-x mu-seek", ICON.search, T("Rechercher"), () => { st.find = !st.find; show(); if (st.find) { body.scrollTop = 0; inp.focus({preventScroll: true}); } else { inp.value = st.ask = ""; draw(); spy(); } });
  const show = () => { find.hidden = !st.find; seek.innerHTML = st.find ? ICON.x : ICON.search; seek.setAttribute("aria-expanded", String(st.find)); };
  inp.addEventListener("input", () => { st.ask = inp.value; st.find = true; show(); body.scrollTop = 0; draw(); spy(); }); inp.addEventListener("keydown", e => { if (e.key === "Enter") inp.blur(); });

  const hd = el("div", "mu-hd"); hd.append(el("h1", "mu-h1", T("Musée")), el("span", "mu-all", over ? tn(over, "{n} lue sur {1}", "{n} lues sur {1}", {1: all.length}) : tn(all.length, "{n} histoire", "{n} histoires"))); show(); draw();
  return {
    head: [svgBtn("ib mu-x", ICON.x, T("Fermer le musée"), o.close), ix, seek] as Node[], nodes: [hd, find, main] as Node[],
    /** une fois à l'écran : les toiles s'accrochent à la bonne taille, et on retrouve sa place */
    shown() { S.measure(); fill(st.at > 0); body.scrollTop = st.at; spy(); },
    end() { clearTimeout(job); cancelAnimationFrame(tk0); body.removeEventListener("scroll", onScroll); S.end(); }
  };
}
