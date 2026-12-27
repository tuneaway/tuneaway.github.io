/* =====================================================================
   MUSÉE : l'écran (plein écran, au-dessus des onglets, chargé à la demande).
   Hall des genres → un genre → parcours raconté (livre ou audioguide), promenade libre, questions en bonus à la fin.
   Ce dossier ne connaît que src/data/musee/types.ts, jamais un genre en particulier.
   ===================================================================== */
import "./musee.css";
import {el, btn, svgBtn, ICON, toast, sheetIsOpen} from "../../core/dom";
import {t as T, tn, nb, getLang} from "../../i18n/i18n";
import {CARDS} from "../../data/musee";
import type {Card} from "../../data/musee/types";
import {museeMem, roomMem, markAt, markRead, markSeen, minutesOf, readCount, resumeAt, wordsOf, totalMinutes} from "./musee";
import {art, caption, find, lightbox, picture, type Shown} from "./cadre";
import {hush, listenBtn} from "./ecoute";
import {makeGuide} from "./guide";
import {P, toggle as deckToggle} from "../platine/player";
import {casque} from "./casque";
import {gallery} from "./galerie";
import {quiz, type Stage} from "./questions";

const ICO = {book: '<svg viewBox="0 0 24 24"><path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/></svg>', phones: '<svg viewBox="0 0 24 24"><path d="M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z"/></svg>'};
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
  const close = () => { leave(); hush(); guide.end(); w.remove(); layer = null; under.forEach(n => { n.inert = false; }); document.removeEventListener("keydown", onKey); before?.focus?.({preventScroll: true}); };

  const top = el("header", "mu-top"), body = el("div", "mu-body"), now = el("div", "mu-now"), foot = el("footer", "mu-foot"); now.hidden = true; w.append(top, body, now, foot);
  /** change d'écran : en-tête, contenu, bas ; le titre prend le focus pour les lecteurs d'écran */
  const screen = (cls: string, head: Node[], content: Node[], bottom: Node[], keepBar = true) => {
    leave(); leave = () => {}; hush(); body.className = "mu-body in-" + cls; top.replaceChildren(...head); body.replaceChildren(...content); foot.replaceChildren(...bottom); foot.hidden = !bottom.length; body.scrollTop = 0; now.classList.toggle("off", !keepBar);
    const h = body.querySelector<HTMLElement>("h2"); if (h) { h.tabIndex = -1; h.focus({preventScroll: true}); }
  };
  /** fait défiler le contenu, et lui seul (scrollIntoView déplacerait aussi l'écran entier) */
  const glide = (y: number) => { if (y > body.scrollTop) body.scrollTo({top: y, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); };
  const backBtn = (label: string, go: () => void) => svgBtn("ib mu-x", ICON.left, label, go);
  const tt = (kick: string, title: string) => { const d = el("div", "mu-tt"); if (kick) d.appendChild(el("span", "kick", kick)); d.appendChild(el("h1", "", title)); return d; };
  const look = (s: Shown, ids: string[], id: string, after?: (id: string) => void) => { box = lightbox(w, s, ids, id, {seen: a => { markSeen(s.g.id, a); }, closed: a => { box = null; after?.(a); }}); };

  /* ---------- l'audioguide, et sa barre discrète en bas ---------- */
  const guide = makeGuide({none: () => toast(T("Pas de voix sur cet appareil : le livre raconte la même histoire.")), all: () => toast(T("Parcours terminé") + " · +30 XP")});
  const paintNow = () => {
    const s = guide.s; now.hidden = !s; if (!s) return; const c = s.tx.chapters[s.g.chapters[guide.i].id], card = CARDS.find(x => x.id === s.g.id)!;
    if (!now.firstChild) {
      const p = btn("mu-np", null, () => guide.toggle()), open = btn("mu-nt2", null, () => { const g = guide.s; if (g) listen(g, guide.i, false); }), x = svgBtn("mu-np", ICON.x, T("Arrêter l'écoute"), () => { guide.stop(); }), line = el("i", "mu-nl"); open.append(el("b"), el("span")); now.append(line, p, open, x);
    }
    const [line, p, open] = [...now.children] as HTMLElement[]; line.style.transform = `scaleX(${guide.count ? (guide.at + 1) / guide.count : 0})`; p.innerHTML = guide.playing ? ICON.pause : ICON.play; p.setAttribute("aria-label", guide.playing ? T("Mettre en pause") : T("Écouter"));
    open.children[0].textContent = c.title; open.children[1].textContent = `${T(card.name)} · ${T("Chapitre {0}/{1}", {0: guide.i + 1, 1: s.g.chapters.length})}`;
  }; guide.hear(paintNow);

  /* ---------- le hall ---------- */
  const loaded = new Map<string, Shown>();
  const enter = async (c: Card, b: HTMLElement) => {
    const had = loaded.get(c.id); if (had) { genre(had, c); return; }
    b.classList.add("wait"); try { const g = await c.load(), l = g.text[getLang()] ? getLang() : "fr", s = {g, lang: l, tx: (await g.text[l]!()).default}; loaded.set(c.id, s); if (layer === w) genre(s, c); } catch { toast(T("Cette salle n'a pas pu s'ouvrir : vérifie ta connexion.")); } b.classList.remove("wait");
  };
  const period = (c: Card) => `${c.from} → ${T("Aujourd'hui")}`;
  const progress = (n: number, all: number) => { const d = el("span", "mu-prog"), i = el("i"); i.style.transform = `scaleX(${all ? n / all : 0})`; d.appendChild(i); return d; };
  const hall = () => {
    back = close; const m = museeMem(), list = el("div", "mu-hall");
    CARDS.forEach(c => {
      const n = Math.min(c.chapters, readCount(m, [])(c.id)), b = btn("mu-card", null, () => void enter(c, b)), wall = el("span", "mu-stage"), fr = el("span", "mu-frame"), tx = el("span", "mu-ct"); fr.appendChild(picture(c.cover, "ondes", {now: true, alt: ""})); wall.appendChild(fr);
      tx.append(el("span", "mu-when", period(c)), el("b", "mu-name", T(c.name)), el("span", "mu-prom", nb(T(c.promise))), el("span", "mu-meta", [tn(c.minutes, "{n} minute", "{n} minutes"), T("{0} chapitres", {0: c.chapters}), T("{0} archives", {0: c.archives})].join(" · ")), progress(n, c.chapters), el("span", "mu-st", n === 0 ? T("Pas encore visité") : n >= c.chapters ? T("Parcours terminé") : T("{0} chapitres lus sur {1}", {0: n, 1: c.chapters})));
      b.append(wall, tx); list.appendChild(b);
    });
    screen("hall", [svgBtn("ib mu-x", ICON.x, T("Fermer le musée"), close), tt("", T("Musée"))], [list], []);
  };

  /* ---------- la page d'un genre : comprendre où on est, puis choisir comment visiter ---------- */
  const genre = (s: Shown, c: Card) => {
    back = hall; const {g, tx} = s, m = museeMem(), r = resumeAt(g, m), read = roomMem(m, g.id).chap || [], all = g.archives.map(a => a.id), seen = roomMem(m, g.id).seen.filter(x => all.includes(x)).length;
    const home = () => genre(s, c), st: Stage = {body, foot, screen: (a, b, d, e) => screen(a, b, d, e), glide, back: backBtn(T("Retour"), home), home};
    const doors = {book: (i: number) => book(s, c, i), listen: (i: number) => listen(s, i, true), walk: () => { back = home; gallery(s, {head: [backBtn(T("Retour"), home), tt(T(c.name), T("Promenade libre"))], screen: (x, y, z) => screen(x, y, z, []), look: (ids, id, after) => look(s, ids, id, after)}); }, quiz: () => { back = home; quiz(s, st); }}; home2 = {s, c, doors};

    const intro = el("section", "mu-text mu-intro"); if (s.lang !== getLang()) intro.appendChild(el("p", "mu-lang", T("Le récit est en français pour l'instant.")));
    const lead = el("p", "mu-lead", nb(tx.intro)), learn = el("ul", "mu-learn"); lead.lang = learn.lang = s.lang; tx.learn.forEach(x => learn.appendChild(el("li", "", nb(x)))); intro.append(el("span", "mu-when", period(c)), lead, el("h3", "", T("Ce que tu vas comprendre")), learn);

    const tour = el("section", "mu-door"), cur = tx.chapters[g.chapters[r.i].id]; tour.append(el("h3", "", T("Le parcours raconté")), el("p", "mu-meta", `${T("{0} chapitres", {0: g.chapters.length})} · ${tn(totalMinutes(tx), "{n} minute", "{n} minutes")}`));
    if (!r.fresh && !r.all) tour.appendChild(el("p", "mu-res", T("Tu en es au chapitre {0} : {1}", {0: r.i + 1, 1: cur.title})));
    const two = el("div", "mu-two"), mk = (ico: string, a: string, sub: string, go: () => void, cop: boolean) => { const b = btn("mu-way2" + (cop ? " cop" : ""), null, go), i = el("span", "mu-ic"); i.innerHTML = ico; b.append(i, el("b", "", a), el("span", "", sub)); return b; };
    two.append(mk(ICO.book, r.fresh || r.all ? T("Lire") : T("Continuer à lire"), T("Livre illustré"), () => doors.book(r.i), true), mk(ICO.phones, r.fresh || r.all ? T("Écouter") : T("Continuer à écouter"), T("Audioguide"), () => doors.listen(r.i), true)); tour.appendChild(two);
    const ol = el("ol", "mu-toc"); ol.lang = s.lang; g.chapters.forEach((h, i) => { const x = tx.chapters[h.id], li = el("li"), b = btn(read.includes(h.id) ? "read" : "", null, () => doors.book(i)), t = el("span"); t.append(el("i", "", x.when), el("b", "", nb(x.title))); b.append(el("span", "mu-no", String(i + 1)), t); if (read.includes(h.id)) { const k = el("span", "mu-ok"); k.innerHTML = ICON.check; k.setAttribute("aria-label", T("Lu")); b.appendChild(k); } li.appendChild(b); ol.appendChild(li); }); tour.appendChild(ol);

    const walk = btn("mu-door mu-wdoor", null, doors.walk), mos = el("span", "mu-mos"); g.archives.filter((_, i) => i % Math.max(1, Math.floor(g.archives.length / 6)) === 1).slice(0, 6).forEach(a => mos.appendChild(art(s, a, {mute: true, small: true})));
    const wt = el("span", "mu-ct"); wt.append(el("b", "mu-h3", T("Promenade libre")), el("span", "mu-meta", T("{0} archives", {0: all.length}) + (seen ? " · " + T("{0} regardées", {0: seen}) : ""))); walk.append(mos, wt);
    const parts: Node[] = [intro, tour, walk]; if (r.all) parts.push(bonus(doors.quiz, roomMem(m, g.id).best, g.quiz.length));
    screen("genre", [backBtn(T("Tous les genres"), hall), tt("", T(c.name))], parts, []);
  };
  let home2: {s: Shown; c: Card; doors: {book(i: number): void; listen(i: number): void; walk(): void; quiz(): void}} | null = null;
  const bonus = (go: () => void, best: number | undefined, all: number) => { const d = el("section", "mu-door mu-bonus"); d.append(el("span", "kick", T("Bonus")), el("h3", "", T("Envie de vérifier ce que tu as retenu ?")), el("p", "mu-meta", best ? T("Meilleur score : {0} sur {1}", {0: best, 1: all}) : T("{0} questions", {0: all})), btn("big ghost", T("Faire le quiz"), go)); return d; };

  /** le fil d'Ariane : où on est, sur tout le parcours */
  const thread = (s: Shown, i: number, go: (n: number) => void) => {
    const d = el("div", "mu-tt mu-thread"), k = el("p", ""), bar = el("nav", "mu-seg"); k.append(el("b", "", T("Chapitre {0}/{1}", {0: i + 1, 1: s.g.chapters.length})), " · " + s.tx.chapters[s.g.chapters[i].id].when); bar.setAttribute("aria-label", T("Chapitres"));
    s.g.chapters.forEach((h, n) => { const b = btn(n < i ? "past" : n === i ? "on" : "", null, () => { if (n !== i) go(n); }), x = s.tx.chapters[h.id]; b.appendChild(el("i")); b.setAttribute("aria-label", `${n + 1}. ${x.when}, ${x.title}`); if (n === i) b.setAttribute("aria-current", "step"); bar.appendChild(b); }); d.append(k, bar); return d;
  };

  /* ---------- le livre illustré ---------- */
  const book = (s: Shown, c: Card, i: number) => {
    /* lu = « Ce qu'il faut retenir » a été vu, ou le bouton du chapitre suivant (juste en dessous) a été touché */ const done = () => { if (markRead(s.g, s.g.chapters[i].id)) toast(T("Parcours terminé") + " · +30 XP"); };
    const home = () => genre(s, c); back = home; const h = s.g.chapters[i], x = s.tx.chapters[h.id], last = i === s.g.chapters.length - 1, go = (n: number) => book(s, c, n), order = s.g.archives.map(a => a.id); markAt(s.g.id, h.id);
    const page = el("article", "mu-text mu-book"); page.lang = s.lang;
    const way = el("nav", "mu-way"), cell = (n: number, k: string) => { const y = s.g.chapters[n] && s.tx.chapters[s.g.chapters[n].id], b = btn(n === i ? "here" : "", null, () => { if (n !== i) go(n); }); b.append(el("i", "", k), el("b", "", y ? y.when : "")); if (n === i) b.setAttribute("aria-current", "step"); if (!y) b.className = "none"; b.disabled = !y; return b; };
    way.append(cell(i - 1, "← " + T("Avant")), cell(i, T("Tu es ici")), cell(i + 1, T("Ensuite") + " →")); way.setAttribute("aria-label", T("Où sommes-nous ?"));
    const here = el("p", "mu-here"); here.append(el("b", "", T("Où sommes-nous ?") + " "), nb(x.here));
    const ear = btn("mu-act mu-ear", null, () => { if (guide.is(s, i) && guide.playing) guide.pause(); else guide.start(s, i); }), eic = el("span", "mu-ic"), et = el("span", "mu-tx"); et.append(el("b"), el("i", "", tn(minutesOf(wordsOf(x)), "{n} minute", "{n} minutes"))); ear.append(eic, et);
    page.append(way, el("span", "kick", x.place), el("h2", "", nb(x.title)), here, ear);
    const parts: (HTMLElement | null)[] = x.story.map(b => {
      const n = "h" in b ? el("h3", "", nb(b.h)) : "who" in b ? el("section", "mu-who") : "note" in b ? el("aside", "mu-note") : el("p", "", nb(b.p));
      const fig = "pic" in b && b.pic ? (() => { const f = el("figure", "mu-fig"), a = find(s.g, b.pic!), z = btn("mu-frame", null, () => look(s, order, a.id)); z.setAttribute("aria-label", T("Agrandir l'image") + " : " + s.tx.archives[a.id].title); z.appendChild(art(s, a)); f.append(z, caption(s, a)); return f; })() : null;
      if ("who" in b) { const t = el("div"); t.append(el("b", "", b.who), el("i", "", b.role)); n.append(t); if (fig) n.appendChild(fig); n.appendChild(el("p", "", nb(b.p))); } else if ("note" in b) { n.append(el("b", "", nb(b.note)), el("p", "", nb(b.p))); if (fig) page.appendChild(fig); } else if (fig) page.appendChild(fig);
      page.appendChild(n); return n;
    });
    if (h.listen?.length) { const d = el("section", "mu-hear"); d.appendChild(el("h3", "", T("À écouter"))); h.listen.forEach(l => d.appendChild(listenBtn(l, () => { guide.pause(); if (P.state === "playing" || P.state === "starting") deckToggle(); }))); page.appendChild(d); }
    const keep = el("section", "mu-keep"); keep.append(el("h3", "", T("Ce qu'il faut retenir")), ...x.keep.map(k => el("p", "", nb(k)))); page.appendChild(keep); parts.push(keep);
    const end = el("section", "mu-next");
    if (!last) { const y = s.tx.chapters[s.g.chapters[i + 1].id], b = btn("mu-go", null, () => { done(); go(i + 1); }), t = el("span"); t.append(el("i", "", `${T("Chapitre {0}/{1}", {0: i + 2, 1: s.g.chapters.length})} · ${y.when}`), el("b", "", nb(y.title))); const a = el("span", "mu-ic"); a.innerHTML = ICON.right; b.append(t, a); end.appendChild(b); }
    else { const w2 = btn("big ghost", T("Promenade libre") + " · " + T("{0} archives", {0: order.length}), () => home2!.doors.walk()); end.append(w2, bonus(() => home2!.doors.quiz(), roomMem(museeMem(), s.g.id).best, s.g.quiz.length)); }
    screen("book", [backBtn(T("Retour"), home), thread(s, i, go)], [page, end], []);
    /* lu = le repère final est arrivé à l'écran */
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting) && body.scrollTop > 0) { io.disconnect(); done(); } }, {root: body, threshold: .6}); io.observe(keep);
    const paint = () => { const mine = guide.is(s, i), on = mine && guide.playing, l = mine ? guide.line : undefined; ear.classList.toggle("on", on); eic.innerHTML = on ? ICON.pause : ICO.phones; et.firstChild!.textContent = on ? T("Mettre en pause") : T("Écouter ce chapitre"); parts.forEach((p, n) => p?.classList.toggle("say", on && l?.block === n)); }; paint();
    const off = guide.hear(paint); leave = () => { io.disconnect(); off(); };
  };

  /* ---------- l'audioguide ---------- */
  const listen = (s: Shown, i: number, start: boolean) => {
    const c = CARDS.find(x => x.id === s.g.id)!, home = () => genre(s, c); back = home; if (start) guide.start(s, i);
    let shownAt = -1, off = () => {};
    const draw = () => { const n = guide.i; shownAt = n; off = casque(s, n, guide, {screen: (b, f) => screen("ears", [backBtn(T("Retour"), home), thread(s, n, k => guide.chapter(k))], b, f, false), read: () => book(s, c, guide.i), look: id => look(s, s.g.archives.map(a => a.id), id), end: () => { const d = el("div", "mu-text"); d.appendChild(bonus(() => { genre(s, c); home2!.doors.quiz(); }, roomMem(museeMem(), s.g.id).best, s.g.quiz.length)); return d; }}); const un = guide.hear(() => { if (guide.s && guide.i !== shownAt) draw(); }); const o2 = off; leave = () => { o2(); un(); }; }; draw();
  };
  hall();
}
