/* =====================================================================
   MUSÉE : l'écran (plein écran, au-dessus des onglets, chargé à la demande).
   Hall des genres → un genre → parcours raconté (livre illustré), promenade libre, questions en bonus à la fin. Et les histoires courtes (bref.ts).
   Ce dossier ne connaît que src/data/musee/types.ts, jamais un genre en particulier.
   ===================================================================== */
import "./musee.css";
import {el, btn, svgBtn, ICON, toast, sheetIsOpen} from "../../core/dom";
import {t as T, tn, nb, getLang} from "../../i18n/i18n";
import {CARDS, ZONES} from "../../data/musee";
import type {Brief, Card, Zone} from "../../data/musee/types";
import {museeMem, roomMem, neighbours, markAt, markLine, markRead, picsOf, markSeen, readCount, resumeAt, totalMinutes} from "./musee";
import {art, caption, credit, find, when, lightbox, picture, watchIn, type Shown} from "./cadre";
import {hush, listenAll, onExtract} from "./ecoute";
import {hold, scene, silence} from "./ambiance";
import {ambianceUi, deckHolds} from "./ambiance-ui";
import {P, on as onDeck, toggle as deckToggle} from "../platine/player";
import {NAV} from "../../app/nav";
import {gallery} from "./galerie";
import {quiz, type Stage} from "./questions";
import {briefs, briefName, briefPage, briefRow, fold, loadBrief} from "./bref";

let layer: HTMLElement | null = null;
/** ouvre le musée sur le hall des genres */
export function openMusee() {
  if (layer) return;
  const w = el("section", "musee"); w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", T("Musée"));
  (document.getElementById("app") || document.body).appendChild(w); layer = w;
  const under = ["views", "mini", "tabs"].map(id => document.getElementById(id)).filter((n): n is HTMLElement => !!n); under.forEach(n => { n.inert = true; });
  const before = document.activeElement as HTMLElement | null;
  let back: () => void = () => close(), box: {close(): void} | null = null, leave: () => void = () => {};
  const onKey = (e: KeyboardEvent) => { if (e.key !== "Escape" || sheetIsOpen()) return; e.preventDefault(); if (box) box.close(); else back(); }; document.addEventListener("keydown", onKey);
  const offDeck = onDeck("state", () => hold("platine", deckHolds())); hold("platine", deckHolds()); onExtract(on => hold("extrait", on));
  const close = () => { leave(); hush(); silence(); offDeck(); w.remove(); layer = null; under.forEach(n => { n.inert = false; }); document.removeEventListener("keydown", onKey); before?.focus?.({preventScroll: true}); };

  const top = el("header", "mu-top"), body = el("div", "mu-body"), foot = el("footer", "mu-foot"); w.append(top, body, foot); watchIn(body);
  /** change d'écran : en-tête, contenu, bas ; le titre prend le focus pour les lecteurs d'écran */
  const screen = (cls: string, head: Node[], content: Node[], bottom: Node[]) => {
    leave(); leave = () => {}; hush(); if (cls !== "book" && cls !== "walk" && cls !== "recap" && cls !== "bref") silence(); body.className = "mu-body in-" + cls; top.replaceChildren(...head); body.replaceChildren(...content); foot.replaceChildren(...bottom); foot.hidden = !bottom.length; body.scrollTop = 0;
    const h = body.querySelector<HTMLElement>("h2"); if (h) { h.tabIndex = -1; h.focus({preventScroll: true}); }
  };
  /** fait défiler le contenu, et lui seul (scrollIntoView déplacerait aussi l'écran entier) */
  const glide = (y: number) => { if (y > body.scrollTop) body.scrollTo({top: y, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); };
  const backBtn = (label: string, go: () => void) => svgBtn("ib mu-x", ICON.left, label, go);
  const tt = (kick: string, title: string) => { const d = el("div", "mu-tt"); if (kick) d.appendChild(el("span", "kick", kick)); d.appendChild(el("h1", "", title)); return d; };
  const look = (s: Shown, ids: string[], id: string, after?: (id: string) => void, read?: (id: string) => (() => void) | null) => { box = lightbox(w, s, ids, id, {read, seen: a => { if (s.g.chapters.length) markSeen(s.g.id, a); }, closed: a => { box = null; after?.(a); }}); };

  /* ---------- le hall ---------- */
  const loaded = new Map<string, Shown>();
  const load = async (c: Card) => { const had = loaded.get(c.id); if (had) return had; const g = await c.load(), l = g.text[getLang()] ? getLang() : "fr", s: Shown = {g, lang: l, tx: (await g.text[l]!()).default}; loaded.set(c.id, s); return s; };
  const enter = async (c: Card, b: HTMLElement) => {
    const had = loaded.get(c.id); if (had) { genre(had, c); return; }
    b.classList.add("wait"); try { const s = await load(c); if (layer === w) genre(s, c); } catch { toast(T("Cette salle n'a pas pu s'ouvrir : vérifie ta connexion.")); } b.classList.remove("wait");
  };
  const period = (c: Card) => `${c.from} → ${T("Aujourd'hui")}`;
  const progress = (n: number, all: number) => { const d = el("span", "mu-prog"), i = el("i"); i.style.transform = `scaleX(${all ? n / all : 0})`; d.appendChild(i); return d; };
  /* les parcours commencés en premier (rangés une fois, à l'ouverture : rien ne bouge ensuite sous les doigts) ; le coin du monde choisi et l'endroit du mur sont gardés au retour */
  const begun = (c: Card) => { const n = readCount(museeMem(), [])(c.id); return n > 0 && n < c.chapters ? 0 : 1; }, ORDER = [...CARDS].sort((a, b) => begun(a) - begun(b)); let zone: Zone | "" = "", at = 0, tab: "long" | "bref" = "long", ask = "";
  const long = (m: ReturnType<typeof museeMem>, list: Card[]) => {
    const box = el("div", "mu-hall"); list.forEach((c, i) => {
      const n = Math.min(c.chapters, readCount(m, [])(c.id)), b = btn("mu-card", null, () => { at = body.scrollTop; void enter(c, b); }), wall = el("span", "mu-stage"), fr = el("span", "mu-frame"), tx = el("span", "mu-ct"); fr.appendChild(picture(c.cover, "ondes", {now: i < 3, small: true, alt: ""})); wall.appendChild(fr);
      tx.append(el("span", "mu-when", period(c)), el("b", "mu-name", T(c.name)), el("span", "mu-prom", nb(T(c.promise))), el("span", "mu-meta", [tn(c.minutes, "{n} minute", "{n} minutes"), T("{0} chapitres", {0: c.chapters}), T("{0} archives", {0: c.archives})].join(" · ")), progress(n, c.chapters), el("span", "mu-st", n === 0 ? T("Pas encore visité") : n >= c.chapters ? T("Parcours terminé") : T("{0} chapitres lus sur {1}", {0: n, 1: c.chapters})));
      b.append(wall, tx); box.appendChild(b);
    }); return box;
  };
  const short = (m: ReturnType<typeof museeMem>, list: Brief[]) => { const box = el("div", "mu-rows"), read = readCount(m, []); list.forEach(x => { const b = briefRow(x, read(x.id) > 0, () => { at = body.scrollTop; void brief(x, list, b); }); box.appendChild(b); }); return box; };
  /** ce que montre le mur : l'onglet choisi, ou tout ce qui répond à la recherche */
  const wall = () => {
    const m = museeMem(), w = fold(ask).split(" ").filter(Boolean), hit = (s: string) => { const f = fold(s); return w.every(x => f.includes(x)); }, A = ORDER.filter(c => (!zone || c.zone === zone) && (!w.length || hit(T(c.name) + " " + c.name + " " + c.id))), B = briefs().filter(b => (!zone || b.zone === zone) && (!w.length || hit(briefName(b) + " " + b.id + " " + b.place + " " + b.title)));
    if (!w.length) return [tab === "long" ? long(m, A) : short(m, B)]; if (!A.length && !B.length) return [el("p", "mu-text mu-void", T("Aucun genre trouvé."))];
    return [...(A.length ? [long(m, A)] : []), ...(B.length ? [short(m, B)] : [])];
  };
  const hall = () => {
    back = close; const chips = el("div", "mu-chips mu-zones"), y = at, find = el("div", "mu-find"), inp = el("input", "gs-in"), tabs = el("div", "mu-tabs"), box = el("div");
    inp.type = "search"; inp.placeholder = T("Chercher un genre"); inp.setAttribute("aria-label", T("Chercher un genre")); inp.enterKeyHint = "search"; inp.autocomplete = "off"; inp.autocapitalize = "none"; inp.spellcheck = false; inp.value = ask; find.append(inp, tabs);
    const paint = () => { tabs.hidden = !!ask.trim(); box.replaceChildren(...wall()); };
    inp.addEventListener("input", () => { ask = inp.value; at = 0; watchIn(body); paint(); }); inp.addEventListener("keydown", e => { if (e.key === "Enter") inp.blur(); });
    ([["long", T("Grands parcours"), CARDS.length], ["bref", T("Histoires courtes"), briefs().length]] as ["long" | "bref", string, number][]).forEach(([id, name, n]) => { const b = btn("mu-tab" + (id === tab ? " on" : ""), null, () => { if (id === tab) return; tab = id; at = 0; hall(); body.querySelector<HTMLElement>(".mu-tab.on")?.focus({preventScroll: true}); }); b.append(el("b", "", name), el("i", "", String(n))); b.setAttribute("aria-pressed", String(id === tab)); tabs.appendChild(b); });
    chips.setAttribute("role", "group"); chips.setAttribute("aria-label", T("Coin du monde")); (["", ...Object.keys(ZONES)] as (Zone | "")[]).forEach(z => { const b = btn("chip" + (z === zone ? " on" : ""), z ? T(ZONES[z]) : T("Tout"), () => { if (z === zone) return; zone = z; at = 0; hall(); body.querySelector<HTMLElement>(".mu-zones .on")?.focus({preventScroll: true}); }); b.setAttribute("aria-pressed", String(z === zone)); chips.appendChild(b); });
    paint(); screen("hall", [svgBtn("ib mu-x", ICON.x, T("Fermer le musée"), close), tt("", T("Musée"))], [find, chips, box], []); body.scrollTop = y; const on = chips.querySelector<HTMLElement>(".on"); if (on) chips.scrollLeft = on.offsetLeft - 20;
  };

  /* ---------- une histoire courte ---------- */
  const brief = async (x: Brief, list: Brief[], b: HTMLElement) => {
    b.classList.add("wait"); let tx: Awaited<ReturnType<typeof loadBrief>> | null = null; try { tx = await loadBrief(x); } catch { /* sans réseau */ } b.classList.remove("wait"); if (layer !== w) return; if (!tx) { toast(T("Cette salle n'a pas pu s'ouvrir : vérifie ta connexion.")); return; }
    const next = list[list.indexOf(x) + 1], p = briefPage(x, tx, {look: (s, ids, id) => look(s, ids, id), bac: () => { close(); NAV.bac(x.id); }, next: next ? {b: next, go: n => void brief(next, list, n)} : null, root: body}); back = hall;
    screen("bref", [backBtn(T("Tous les genres"), hall), tt("", briefName(x)), p.small], p.nodes, []); leave = p.end;
  };

  /* ---------- la page d'un genre : comprendre où on est, puis choisir comment visiter ---------- */
  const genre = (s: Shown, c: Card) => {
    back = hall; const {g, tx} = s, m = museeMem(), r = resumeAt(g, m), read = roomMem(m, g.id).chap || [], all = g.archives.map(a => a.id), seen = roomMem(m, g.id).seen.filter(x => all.includes(x)).length;
    const home = () => genre(s, c), st: Stage = {body, foot, screen: (a, b, d, e) => screen(a, b, d, e), glide, back: backBtn(T("Retour"), home), home};
    const doors = {book: (i: number) => book(s, c, i), walk: () => { back = home; const amb = ambianceUi(g.std === 2); gallery(s, {head: [backBtn(T("Retour"), home), tt(T(c.name), T("Promenade libre")), amb.small], extra: amb.box, era: ch => scene(`${s.g.id}/${ch}`, s.g.music?.[ch], g.std === 2), screen: (x, y, z, end) => { screen(x, y, z, []); leave = () => { end(); amb.off(); }; }, look: (ids, id, after) => look(s, ids, id, after, a => { const i = g.chapters.findIndex(h => picsOf(tx.chapters[h.id]).includes(a)); return i < 0 ? null : () => book(s, c, i, a); })}); }, quiz: () => { back = home; quiz(s, st); }}; home2 = {s, c, doors};

    const intro = el("section", "mu-text mu-intro"); if (s.lang !== getLang()) intro.appendChild(el("p", "mu-lang", T("Le récit est en français pour l'instant.")));
    const lead = el("p", "mu-lead", nb(tx.intro)), learn = el("ul", "mu-learn"); lead.lang = learn.lang = s.lang; tx.learn.forEach(x => learn.appendChild(el("li", "", nb(x)))); intro.append(el("span", "mu-when", period(c)), lead, el("h3", "", T("Ce que tu vas comprendre")), learn);

    const tour = el("section", "mu-door"), cur = tx.chapters[g.chapters[r.i].id]; tour.append(el("h3", "", T("Le parcours raconté")), el("p", "mu-meta", `${T("{0} chapitres", {0: g.chapters.length})} · ${tn(totalMinutes(tx), "{n} minute", "{n} minutes")}`));
    if (!r.fresh && !r.all) tour.appendChild(el("p", "mu-res", T("Tu en es au chapitre {0} : {1}", {0: r.i + 1, 1: cur.title})));
    tour.appendChild(btn("big mu-read", r.fresh || r.all ? T("Lire") : T("Continuer à lire"), () => book(s, c, r.i, true)));
    const ol = el("ol", "mu-toc"); ol.lang = s.lang; g.chapters.forEach((h, i) => { const x = tx.chapters[h.id], li = el("li"), b = btn(read.includes(h.id) ? "read" : "", null, () => doors.book(i)), t = el("span"); t.append(el("i", "", x.when), el("b", "", nb(x.title))); b.append(el("span", "mu-no", String(i + 1)), t); if (read.includes(h.id)) { const k = el("span", "mu-ok"); k.innerHTML = ICON.check; k.setAttribute("aria-label", T("Lu")); b.appendChild(k); } li.appendChild(b); ol.appendChild(li); }); tour.appendChild(ol);

    const walk = btn("mu-door mu-wdoor", null, doors.walk), mos = el("span", "mu-mos"); g.archives.filter((_, i) => i % Math.max(1, Math.floor(g.archives.length / 6)) === 1).slice(0, 6).forEach(a => mos.appendChild(art(s, a, {mute: true, small: true})));
    const wt = el("span", "mu-ct"); wt.append(el("b", "mu-h3", T("Promenade libre")), el("span", "mu-meta", T("{0} archives", {0: all.length}) + (seen ? " · " + T("{0} regardées", {0: seen}) : ""))); walk.append(mos, wt);
    const parts: Node[] = [intro, tour, walk, ...crate(c)]; if (r.all) parts.splice(3, 0, bonus(doors.quiz, roomMem(m, g.id).best, g.quiz.length)); if (r.all && tx.recap) { const d = el("div", "mu-text mu-rcd"); d.appendChild(recapDoor(s, c)); parts.splice(2, 0, d); }
    screen("genre", [backBtn(T("Tous les genres"), hall), tt("", T(c.name))], parts, []);
  };
  let home2: {s: Shown; c: Card; doors: {book(i: number): void; walk(): void; quiz(): void}} | null = null;
  const bonus = (go: () => void, best: number | undefined, all: number) => { const d = el("section", "mu-door mu-bonus"); d.append(el("span", "kick", T("Bonus")), el("h3", "", T("Envie de vérifier ce que tu as retenu ?")), el("p", "mu-meta", best ? T("Meilleur score : {0} sur {1}", {0: best, 1: all}) : T("{0} questions", {0: all})), btn("big ghost", T("Faire le quiz"), go)); return d; };

  /** le bac de ce genre, avec de vrais disques à écouter */
  const crate = (c: Card): Node[] => { if (c.bac === null) return []; const b = btn("mu-act mu-crate", null, () => { close(); NAV.bac(c.bac || c.id); }), ic = el("span", "mu-ic"); ic.innerHTML = ICON.crate; b.append(ic, el("b", "", T("Ouvrir le bac {0}", {0: T(c.name)}))); return [b]; };

  /** le fil d'Ariane : où on est, sur tout le parcours */
  const thread = (s: Shown, i: number, go: (n: number) => void) => {
    const d = el("div", "mu-tt mu-thread"), k = el("p", ""), bar = el("nav", "mu-seg"); k.append(el("b", "", T("Chapitre {0}/{1}", {0: i + 1, 1: s.g.chapters.length})), " · " + s.tx.chapters[s.g.chapters[i].id].when); bar.setAttribute("aria-label", T("Chapitres"));
    s.g.chapters.forEach((h, n) => { const b = btn(n < i ? "past" : n === i ? "on" : "", null, () => { if (n !== i) go(n); }), x = s.tx.chapters[h.id]; b.appendChild(el("i")); b.setAttribute("aria-label", `${n + 1}. ${x.when}, ${x.title}`); if (n === i) b.setAttribute("aria-current", "step"); bar.appendChild(b); }); d.append(k, bar); return d;
  };

  /** « Au même moment » : ce qui se passe à la même époque dans d'autres genres, trois au plus et d'abord d'autres coins du monde. Les dates sont sur les cartes : seuls les genres montrés sont chargés. Sans réseau, rien ne s'affiche. */
  const meanwhile = async (s: Shown, i: number, end: HTMLElement) => {
    const all = (await Promise.all(neighbours(s.g.id, i, CARDS).map(async ({c, n}) => { try { return {c, n, o: await load(c)}; } catch { return null; } }))).filter(x => !!x); if (!all.length || !end.isConnected) return;
    const d = el("section", "mu-same"), ol = el("ul", "mu-toc"); d.append(el("h3", "", T("Au même moment")), ol);
    all.forEach(({c, o, n}) => { const h = o.g.chapters[n], x = o.tx.chapters[h.id], li = el("li"), b = btn("", null, () => { genre(o, c); book(o, c, n); }), pic = picsOf(x)[0], t = el("span"); li.lang = o.lang; if (pic) { const m = el("span", "mu-same-pic"); m.appendChild(art(o, find(o.g, pic), {mute: true, small: true})); b.appendChild(m); } t.append(el("i", "", `${T(c.name)} · ${x.when}`), el("b", "", nb(x.title))); b.appendChild(t); li.appendChild(b); ol.appendChild(li); }); end.appendChild(d);
  };

  /* ---------- le livre illustré ---------- */
  /** from : true = reprendre à la ligne où on s'était arrêté ; un nom d'archive = aller à ce passage */
  const book = (s: Shown, c: Card, i: number, from?: true | string) => {
    /* lu = « Ce qu'il faut retenir » a été vu, ou le bouton du chapitre suivant (juste en dessous) a été touché */ const done = () => { if (markRead(s.g, s.g.chapters[i].id)) toast(T("Parcours terminé") + " · +30 XP"); };
    const home = () => genre(s, c); back = home; const h = s.g.chapters[i], x = s.tx.chapters[h.id], last = i === s.g.chapters.length - 1, go = (n: number) => book(s, c, n), order = s.g.archives.map(a => a.id); const m0 = roomMem(museeMem(), s.g.id), line = from === true && m0.at === h.id ? m0.y || 0 : 0; markAt(s.g.id, h.id); scene(`${s.g.id}/${h.id}`, s.g.music?.[h.id], s.g.std === 2); const amb = ambianceUi(s.g.std === 2);
    const page = el("article", "mu-text mu-book"); page.lang = s.lang;
    const way = el("nav", "mu-way"), cell = (n: number, k: string) => { const y = s.g.chapters[n] && s.tx.chapters[s.g.chapters[n].id], b = btn(n === i ? "here" : "", null, () => { if (n !== i) go(n); }); b.append(el("i", "", k), el("b", "", y ? y.when : "")); if (n === i) b.setAttribute("aria-current", "step"); if (!y) b.className = "none"; b.disabled = !y; return b; };
    way.append(cell(i - 1, "← " + T("Avant")), cell(i, T("Tu es ici")), cell(i + 1, T("Ensuite") + " →")); way.setAttribute("aria-label", T("Où sommes-nous ?"));
    const here = el("p", "mu-here"); here.append(el("b", "", T("Où sommes-nous ?") + " "), nb(x.here));
    const frame = (id: string, a = find(s.g, id)) => { const z = btn("mu-frame", null, () => look(s, order, a.id)); z.setAttribute("aria-label", T("Agrandir l'image") + " : " + s.tx.archives[a.id].title); z.appendChild(art(s, a)); return z; };
    const figure = (id: string, cls = "") => { const f = el("figure", "mu-fig" + cls), a = find(s.g, id); f.dataset.a = a.id; f.append(frame(id), caption(s, a)); return f; };
    page.append(way, el("span", "kick", x.place), el("h2", "", nb(x.title)), ...(x.open ? [figure(x.open, " mu-open")] : []), here, amb.box);
    x.story.forEach(b => {
      if ("pair" in b) { const f = el("figure", "mu-fig mu-pair"), row = el("div", "mu-duo"); b.pair.forEach((id, k) => { const d = el("div"), a = find(s.g, id); d.dataset.a = id; d.append(el("b", "", `${k ? T("Après") : T("Avant")} · ${when(a.when)}`), frame(id), credit(a)); row.appendChild(d); }); f.append(row, el("figcaption", "mu-cartel", nb(b.p))); page.appendChild(f); return; }
      const n = "h" in b ? el("h3", "", nb(b.h)) : "who" in b ? el("section", "mu-who") : "note" in b ? el("aside", "mu-note") : el("p", "", nb(b.p));
      const fig = "pic" in b && b.pic ? figure(b.pic) : null;
      if ("who" in b) { const t = el("div"); t.append(el("b", "", b.who), el("i", "", b.role)); n.append(t); if (fig) n.appendChild(fig); n.appendChild(el("p", "", nb(b.p))); } else if ("note" in b) { n.append(el("b", "", nb(b.note)), el("p", "", nb(b.p))); if (fig) page.appendChild(fig); } else if (fig) page.appendChild(fig);
      page.appendChild(n);
    });
    if (h.listen?.length) { const d = el("section", "mu-hear"); d.appendChild(el("h3", "", T("À écouter"))); d.append(...listenAll(h.listen, () => { if (P.state === "playing" || P.state === "starting") deckToggle(); }, s.g.std === 2)); page.appendChild(d); }
    const keep = el("section", "mu-keep"); keep.append(el("h3", "", T("Ce qu'il faut retenir")), ...x.keep.map(k => el("p", "", nb(k)))); page.appendChild(keep);
    if (x.next) { const d = el("section", "mu-bridge"); d.append(el("h3", "", T("Comment on passe à la suite")), el("p", "", nb(x.next))); page.appendChild(d); }
    const end = el("section", "mu-next");
    if (!last) { const y = s.tx.chapters[s.g.chapters[i + 1].id], b = btn("mu-go", null, () => { done(); go(i + 1); }), t = el("span"); t.append(el("i", "", `${T("Chapitre {0}/{1}", {0: i + 2, 1: s.g.chapters.length})} · ${y.when}`), el("b", "", nb(y.title))); const a = el("span", "mu-ic"); a.innerHTML = ICON.right; b.append(t, a); end.appendChild(b); }
    else { if (s.tx.recap) { const b = recapDoor(s, c, done); b.classList.add("mu-rcb"); end.appendChild(b); } const w2 = btn("big ghost", T("Promenade libre") + " · " + T("{0} archives", {0: order.length}), () => home2!.doors.walk()); end.append(w2, bonus(() => home2!.doors.quiz(), roomMem(museeMem(), s.g.id).best, s.g.quiz.length), ...crate(c)); }
    screen("book", [backBtn(T("Retour"), home), thread(s, i, go), amb.small], [page, end], []);
    const kids = [...page.children] as HTMLElement[], to = typeof from === "string" ? page.querySelector<HTMLElement>(`[data-a="${from}"]`) : line > 2 ? kids[line] : null;
    if (to) body.scrollTop = Math.max(0, to.getBoundingClientRect().top - body.getBoundingClientRect().top - (from === true ? 24 : 8));
    /* pendant la lecture : la progression dans le fil d'Ariane, la ligne où on en est, et les images du chapitre suivant préparées dès la moitié */
    const seg = top.querySelector<HTMLElement>(".mu-seg .on i"); let due = 0, ready = false, over = false, near = false;
    const place = () => {
      due = 0; const b = body.getBoundingClientRect(), all = page.offsetHeight - b.height * .8, p = Math.max(0, Math.min(1, body.scrollTop / Math.max(1, all))); seg?.style.setProperty("--p", p.toFixed(3));
      /* lu = « Ce qu'il faut retenir » est arrivé à l'écran */ if (!over && body.scrollTop > 0 && keep.getBoundingClientRect().top < b.bottom - Math.min(120, keep.offsetHeight * .6)) { over = true; done(); }
      let y = 0; kids.forEach((k, n) => { if (k.getBoundingClientRect().top < b.top + b.height * .3) y = n; }); markLine(s.g.id, h.id, body.scrollTop < 60 ? 0 : y);
      if (p > .4 && !near) { near = true; void meanwhile(s, i, end); }
      if (p > .5 && !ready && !last) { ready = true; picsOf(s.tx.chapters[s.g.chapters[i + 1].id]).slice(0, 2).forEach(id => { const a = find(s.g, id); if (a.pic.status !== "ok") return; const im = new Image(); im.crossOrigin = "anonymous"; im.referrerPolicy = "no-referrer"; im.src = a.pic.src; }); }
    };
    const onScroll = () => { if (!due) due = window.setTimeout(place, 160); }; body.addEventListener("scroll", onScroll, {passive: true}); place();
    leave = () => { if (due) { clearTimeout(due); place(); } amb.off(); body.removeEventListener("scroll", onScroll); };
  };

  /* ---------- norme 2 : toute l'histoire en résumé ---------- */
  const recapDoor = (s: Shown, c: Card, first?: () => void) => { const b = btn("mu-go mu-rc", null, () => { first?.(); recap(s, c); }), t = el("span"), a = el("span", "mu-ic"); t.append(el("i", "", `${s.g.chapters[0].from} → ${T("Aujourd'hui")}`), el("b", "", T("Toute l'histoire en résumé"))); a.innerHTML = ICON.right; b.append(t, a); return b; };
  const recap = (s: Shown, c: Card) => {
    const home = () => genre(s, c), {g, tx} = s, x = tx.recap!, last = g.chapters[g.chapters.length - 1].id, page = el("article", "mu-text mu-book mu-recap"), ol = el("ol", "mu-steps"), order = x.steps.map(p => p.pic); back = home; page.lang = s.lang;
    scene(`${g.id}/${last}`, g.music?.[last], true); const amb = ambianceUi(true);
    x.steps.forEach(p => { const li = el("li"), tt2 = el("div"), z = btn("mu-frame", null, () => look(s, order, p.pic)); z.setAttribute("aria-label", T("Agrandir l'image") + " : " + tx.archives[p.pic].title); z.appendChild(art(s, find(g, p.pic), {small: true})); tt2.append(el("i", "mu-when", tx.chapters[p.ch].when), el("h3", "", nb(p.title))); li.append(z, tt2, el("p", "", nb(p.p))); ol.appendChild(li); });
    const keep = el("section", "mu-keep"); keep.append(el("h3", "", T("Ce qu'il faut retenir")), el("p", "", nb(x.end)));
    page.append(el("span", "kick", period(c)), el("h2", "", T("Toute l'histoire en résumé")), el("p", "mu-here", nb(x.lead)), ol, keep);
    const end = el("section", "mu-next"); end.append(bonus(() => home2!.doors.quiz(), roomMem(museeMem(), g.id).best, g.quiz.length), ...crate(c));
    screen("recap", [backBtn(T("Retour"), home), tt("", T(c.name)), amb.small], [page, end], []); leave = () => amb.off();
  };

  hall();
}
