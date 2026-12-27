/* =====================================================================
   MUSÉE : l'écran (plein écran, au-dessus des onglets, chargé à la demande). Hall → salle → questions → bilan.
   Une seule règle : ce fichier ne connaît que src/data/musee/types.ts, jamais un genre en particulier.
   ===================================================================== */
import "./musee.css";
import {el, btn, svgBtn, link, ICON, toast, sheetIsOpen} from "../../core/dom";
import {t as T, tk, tn, nb, getLang} from "../../i18n/i18n";
import {P, toggle as deckToggle} from "../platine/player";
import {refreshTrack} from "../../services/data";
import type {Track} from "../../core/types";
import {ROOMS} from "../../data/musee";
import type {Room, RoomText, Work, Question, Listen} from "../../data/musee/types";
import {museeMem, roomMem, markSeen, finishRoom, finishDay, museeStreak, visitOfDay, pickQuiz, shuffle, whenText} from "./musee";
import {dayKey} from "../quiz/quiz";
import {hashStr} from "../../core/util";
import {motif} from "./motif";

const freshUrl = refreshTrack as unknown as (t: Pick<Track, "id">) => Promise<string | null>;
const LIC: Record<string, string> = {"Public domain": tk("Domaine public")};
const when = (w: Work["when"]) => whenText(w, y => T("vers {0}", {0: y}));
type Shown = {room: Room; tx: RoomText};

let layer: HTMLElement | null = null;
/** ouvre le musée sur son hall */
export async function openMusee() {
  if (layer) return;
  const w = el("section", "musee"); w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", T("Musée"));
  (document.getElementById("app") || document.body).appendChild(w); layer = w;
  const under = ["views", "mini", "tabs"].map(id => document.getElementById(id)).filter((n): n is HTMLElement => !!n); under.forEach(n => { n.inert = true; });
  const before = document.activeElement as HTMLElement | null;
  let back: () => void = () => close(), zoomed: HTMLElement | null = null, tok = 0;
  const onKey = (e: KeyboardEvent) => { if (e.key !== "Escape" || sheetIsOpen()) return; e.preventDefault(); if (zoomed) unzoom(); else back(); };
  document.addEventListener("keydown", onKey);
  const close = () => { tok++; hush(); w.remove(); layer = null; under.forEach(n => { n.inert = false; }); document.removeEventListener("keydown", onKey); before?.focus?.({preventScroll: true}); };

  const top = el("header", "mu-top"), body = el("div", "mu-body"), foot = el("footer", "mu-foot"); w.append(top, body, foot);
  /** change d'écran : en-tête, contenu, bas ; le titre prend le focus pour les lecteurs d'écran */
  const screen = (cls: string, head: Node[], content: Node[], bottom: Node[]) => {
    hush(); body.className = "mu-body in-" + cls; top.replaceChildren(...head); body.replaceChildren(...content); foot.replaceChildren(...bottom); foot.hidden = !bottom.length; body.scrollTop = 0;
    const h = body.querySelector<HTMLElement>("h2"); if (h) { h.tabIndex = -1; h.focus({preventScroll: true}); }
  };

  /** fait défiler le contenu, et lui seul (scrollIntoView déplacerait aussi l'écran entier) */
  const glide = (y: number, up = false) => { if (up ? body.scrollTop > 0 : y > body.scrollTop) body.scrollTo({top: Math.max(0, y), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); };

  /* ---------- écouter : un seul lecteur, à part de la platine ---------- */
  const SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
  let aud: HTMLAudioElement | null = null;
  function hush() { if (aud) { aud.onplay = aud.onpause = aud.onended = aud.onerror = null; aud.pause(); aud = null; } }
  function listenBtn(l: Listen) {
    let url: Promise<string | null> | null = null, real = false; const ask = () => (url ||= freshUrl({id: l.apple}).then(u => { if (!u) url = null; return u; }, () => { url = null; return null; }));
    const b = btn("mu-act mu-play", null), ic = el("span", "mu-ic"), tx = el("span", "mu-tx"); tx.append(el("b", "", l.title), el("i", "", `${l.artist}, ${l.year} · ${T("Extrait 30 s")}`)); b.append(ic, tx);
    const paint = () => { const on = !!aud && real && !aud.paused; b.classList.toggle("on", on); ic.innerHTML = on ? ICON.pause : ICON.play; b.setAttribute("aria-label", (on ? T("Mettre en pause") : T("Écouter")) + " : " + l.title); }; paint();
    b.addEventListener("click", async () => {
      if (aud && real) { if (aud.paused) { if (aud.ended) aud.currentTime = 0; void aud.play().catch(paint); } else aud.pause(); return; }
      if (aud) return;
      if (P.state === "playing" || P.state === "starting") deckToggle();                  // la platine se tait
      const a = aud = new Audio(); a.setAttribute("playsinline", ""); a.src = SILENT; void a.play().catch(() => {});   // réveillé par le geste (règle de l'iPhone)
      b.classList.add("wait"); const u = await ask(); b.classList.remove("wait"); if (aud !== a) return;
      if (!u) { aud = null; toast(T("Extrait indisponible")); return; }
      real = true; a.onplay = a.onpause = a.onended = paint; a.onerror = () => { if (aud === a) { aud = null; real = false; url = null; paint(); toast(T("Extrait indisponible")); } }; a.src = u; void a.play().catch(paint);
    });
    void ask(); return b;
  }

  /* ---------- l'œuvre dans son cadre ----------
     Le cartel dessiné est toujours dessous : il se voit pendant le chargement, et il reste si l'image ne vient pas. */
  const art = (s: Shown, k: Work, o: {/** ne pas donner la réponse */ mute?: boolean; big?: boolean; /** l'image n'est pas venue */ lost?: () => void} = {}) => {
    const x = s.tx.works[k.id], pic = k.pic, box = el("span", "mu-pic"); if (pic.status === "ok") { box.style.aspectRatio = `${pic.w} / ${pic.h}`; box.style.setProperty("--r", (pic.w / pic.h).toFixed(3)); }
    const card = el("span", "mu-none"); card.innerHTML = motif(s.room.motif); if (!o.mute) { const c = el("span", "mu-nt"); c.append(el("b", "", x.title), el("i", "", `${x.place}, ${when(k.when)}`)); if (o.big) c.appendChild(el("em", "", nb(x.line))); card.appendChild(c); } box.appendChild(card);
    if (pic.status === "ok") {
      const im = new Image(); im.decoding = "async"; im.crossOrigin = "anonymous"; im.referrerPolicy = "no-referrer"; im.width = pic.w; im.height = pic.h; im.draggable = false;
      im.alt = o.mute ? T("Image d'archive") : `${x.title}, ${x.place}`;
      im.onload = () => box.classList.add("ok"); im.onerror = () => { im.remove(); box.classList.add("no"); o.lost?.(); }; im.src = pic.src; box.appendChild(im);
    } else box.classList.add("no");
    return box;
  };
  const credit = (k: Work) => { if (k.pic.status !== "ok") return null; const p = k.pic, d = el("p", "mu-cartel"); d.append(el("b", "", when(p.date)), el("span", "", p.author || T("Auteur inconnu")), link("", `${LIC[p.licence] ? T(LIC[p.licence]) : p.licence} · Wikimedia Commons`, p.page)); return d; };
  const unzoom = () => { zoomed?.remove(); zoomed = null; };
  const zoom = (s: Shown, k: Work) => {
    const z = el("div", "mu-zoom"), pan = el("div", "mu-pan"), x = svgBtn("ib mu-zx", ICON.x, T("Fermer"), unzoom); pan.appendChild(art(s, k, {big: true})); z.append(pan, x); w.appendChild(z); zoomed = z;
    requestAnimationFrame(() => { pan.scrollLeft = (pan.scrollWidth - pan.clientWidth) / 2; }); x.focus({preventScroll: true});
  };

  /* ---------- le hall ---------- */
  const shown = await Promise.all(ROOMS.map(async room => ({room, tx: (await room.text[getLang()]()).default}))).catch(() => null);
  if (layer !== w) return;
  if (!shown) { close(); toast(T("Le musée n'a pas pu s'ouvrir : vérifie ta connexion.")); return; }
  const of = (room: Room) => shown.find(s => s.room === room)!;
  let genre = shown[0].room.id;

  const hall = () => {
    tok++; back = close; const m = museeMem(), v = visitOfDay(ROOMS, m), s = of(v.room), k = v.room.works[v.at], run = museeStreak(m);
    const day = el("section", "mu-day"), go = () => v.kind === "room" ? room(s, v.at) : room(s, v.at, v.q);
    const stage = btn("mu-stage", null, go); const fr = el("span", "mu-frame"); fr.appendChild(art(s, k)); stage.append(fr); stage.setAttribute("aria-label", s.tx.works[k.id].title);
    const inTx = el("div", "mu-in"), over = v.done && v.kind === "work", mem = roomMem(m, v.room.id), title = v.kind === "room" || over ? s.tx.title : s.tx.works[k.id].title;
    inTx.append(el("span", "kick", v.done ? T("Visite du jour faite") : v.kind === "room" ? T("Visite du jour") + " · " + s.tx.name : T("L'œuvre du jour") + " · " + s.tx.name), el("h2", "", nb(title)),
      el("p", "mu-sub", over ? T("Meilleur score : {0} sur {1}", {0: mem.best || 0, 1: pickQuiz(v.room, 0).length}) : v.kind === "room" ? T("{0} œuvres, {1} questions", {0: v.room.works.length, 1: pickQuiz(v.room, 0).length}) : T("Une œuvre, une question")));
    if (over) inTx.appendChild(btn("big ghost", T("Refaire les questions"), () => quiz(s, pickQuiz(v.room, mem.n || 0), false)));
    else inTx.appendChild(btn("big cop", v.kind === "work" ? T("Regarder l'œuvre") : v.fresh ? T("Commencer la visite") : T("Reprendre la visite"), go));
    const week = el("div", "mu-week"), dots = el("span", "mu-dots"), now = new Date(); for (let i = 6; i >= 0; i--) dots.appendChild(el("i", m.days[dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - i, 12))] ? "on" : ""));
    week.append(el("b", "", run ? tn(run, "{n} jour de suite", "{n} jours de suite") : T("Ta semaine")), dots); day.append(stage, inTx, week);

    const walk = el("section", "mu-walk"); walk.appendChild(el("h3", "", T("Promenade libre")));
    if (shown.length > 1) { const chips = el("div", "mu-chips"); shown.forEach(x => { const c = btn("chip" + (x.room.id === genre ? " on" : ""), x.tx.name, () => { genre = x.room.id; const y = body.scrollTop; hall(); body.scrollTop = y; }); c.setAttribute("aria-pressed", String(x.room.id === genre)); chips.appendChild(c); }); walk.appendChild(chips); }
    const g = shown.find(x => x.room.id === genre)!, seen = roomMem(m, genre).seen;
    g.room.eras.forEach(era => {
      const list = g.room.works.filter(x => x.era === era), h = el("div", "mu-era"), a = list[0].when.y, b = list[list.length - 1].when.y; h.append(el("b", "", g.tx.eras[era]), el("span", "", a === b ? String(a) : `${a}-${b}`));
      const row = el("div", "mu-row"); list.forEach(x => {
        const p = btn("mu-piece", null, () => room(g, g.room.works.indexOf(x), undefined, true)), r = x.pic.status === "ok" ? x.pic.w / x.pic.h : 1.3; p.style.setProperty("--w", Math.round(Math.min(230, Math.max(132, 140 * r))) + "px");
        const f = el("span", "mu-frame"); f.appendChild(art(g, x, {mute: true})); const c = el("span", "mu-lab"); c.append(el("i", seen.includes(x.id) ? "seen" : "", when(x.when)), el("b", "", nb(g.tx.works[x.id].title))); if (seen.includes(x.id)) c.appendChild(el("span", "sr", T("Déjà vue"))); p.append(f, c); row.appendChild(p);
      }); walk.append(h, row);
    });
    const t0 = el("div", "mu-tt"); t0.append(el("h1", "", T("Musée"))); screen("hall", [svgBtn("ib mu-x", ICON.x, T("Fermer le musée"), close), t0], [day, walk], []);
  };

  /* ---------- la salle : une œuvre à la fois ----------
     daily = l'œuvre du jour (elle finit sur sa question) · free = promenade (ne déplace pas la visite en cours) */
  const room = (s: Shown, i: number, daily?: Question, free = false) => {
    tok++; back = hall; const {works} = s.room, k = works[i], x = s.tx.works[k.id]; markSeen(s.room.id, k.id, !free && !daily && !roomMem(museeMem(), s.room.id).done);
    /* la frise : les années de la salle, à toucher */
    const line = el("nav", "mu-line"); line.setAttribute("aria-label", T("Frise de la salle")); works.forEach((q, j) => { const b = btn(j === i ? "on" : j < i ? "past" : "", null, () => { if (j !== i) room(s, j, undefined, free || !!daily); }); b.append(el("i"), el("span", "", String(q.when.y))); b.setAttribute("aria-label", `${q.when.y}, ${s.tx.works[q.id].title}`); if (j === i) b.setAttribute("aria-current", "step"); line.appendChild(b); });

    const stage = el("div", "mu-stage"), turn = el("div", "mu-turn"), front = el("div", "mu-frame"), pic = art(s, k, {big: true, lost: () => { cr?.remove(); front.querySelector(".mu-big")?.remove(); }}), cr = credit(k); front.appendChild(pic); turn.appendChild(front); stage.appendChild(turn);
    const acts = el("div", "mu-acts"), say = el("p", "mu-say"); say.setAttribute("aria-live", "polite");
    if (k.spots && x.spots) {
      const sp = x.spots; say.textContent = T("Touche les points sur l'image."); say.classList.add("hint");
      k.spots.forEach(p => { const d = btn("mu-spot", null, () => { pic.querySelectorAll(".mu-spot").forEach(e => { e.classList.toggle("on", e === d); e.setAttribute("aria-pressed", String(e === d)); }); d.classList.add("seen"); say.classList.remove("hint"); say.textContent = nb(sp[p.id]); }); d.style.left = p.x + "%"; d.style.top = p.y + "%"; d.setAttribute("aria-label", sp[p.id].split(/[,.、。]/)[0]); d.setAttribute("aria-pressed", "false"); pic.appendChild(d); });
    }
    if (x.back) {
      const rear = el("div", "mu-frame mu-rear"); rear.appendChild(el("p", "", nb(x.back))); rear.inert = true; turn.appendChild(rear);
      const lab = el("span", "mu-tx"), f = btn("mu-act", null, () => { const on = turn.classList.toggle("over"); rear.inert = !on; front.inert = on; lab.firstChild!.textContent = on ? T("Revoir l'image") : T("Retourner le cadre"); f.setAttribute("aria-pressed", String(on)); if (on) glide(0, true); });
      lab.append(el("b", "", T("Retourner le cadre"))); const ic = el("span", "mu-ic"); ic.innerHTML = ICON.flip; f.append(ic, lab); f.setAttribute("aria-pressed", "false"); acts.appendChild(f);
    }
    if (k.listen) acts.appendChild(listenBtn(k.listen));
    if (k.pic.status === "ok") { const z = svgBtn("mu-big", '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg>', T("Agrandir l'image"), () => zoom(s, k)); front.appendChild(z); }

    const txt = el("div", "mu-text"); if (k.spots) txt.appendChild(say); if (cr) txt.appendChild(cr); txt.append(el("span", "kick", `${x.place} · ${when(k.when)}`), el("h2", "", nb(x.title)), el("p", "mu-story", nb(x.story))); txt.appendChild(acts);
    const last = i === works.length - 1, prev = svgBtn("mu-prev", ICON.left, T("Œuvre précédente"), () => room(s, i - 1, undefined, free)); prev.disabled = i === 0;
    const nextB = daily ? btn("big cop", T("Répondre à la question"), () => quiz(s, [daily], true)) : last ? btn("big cop", T("Passer aux questions"), () => quiz(s, pickQuiz(s.room, roomMem(museeMem(), s.room.id).n || 0), false)) : btn("big cop", T("Continuer"), () => room(s, i + 1, undefined, free));
    screen("room", [svgBtn("ib mu-x", ICON.left, T("Retour au hall"), hall), line], [stage, txt], daily ? [nextB] : [prev, nextB]);
    const nx = works[i + 1]; if (!daily && nx?.pic.status === "ok") { const im = new Image(); im.crossOrigin = "anonymous"; im.referrerPolicy = "no-referrer"; im.src = nx.pic.src; }   // la suivante est prête
  };

  /* ---------- les questions ---------- */
  const quiz = (s: Shown, list: Question[], daily: boolean) => {
    const my = ++tok, res: boolean[] = [], seed = hashStr(dayKey() + s.room.id) + (roomMem(museeMem(), s.room.id).n || 0); back = hall;
    const bar = el("div", "mu-bar"); list.forEach(() => bar.appendChild(el("i")));
    const ask = (i: number) => {
      const q = list[i], x = s.tx.quiz[q.id], work = (id: string) => s.room.works.find(k => k.id === id)!; [...bar.children].forEach((b, j) => { b.className = j < i ? (res[j] ? "ok" : "ko") : j === i ? "on" : ""; });
      const out: Node[] = [], box = el("div", "mu-opts " + q.kind); if (q.kind === "image") { const st = el("div", "mu-stage"), f = el("span", "mu-frame"); f.appendChild(art(s, work(q.about), {mute: true})); st.appendChild(f); out.push(st); }
      const wrap = el("div", "mu-text"); if (list.length > 1) wrap.appendChild(el("span", "kick", T("Question {0} sur {1}", {0: i + 1, 1: list.length}))); wrap.append(el("h2", "", nb(x.ask)), box); out.push(wrap);
      const settle = (good: boolean) => {
        if (tok !== my) return; res[i] = good; bar.children[i].className = good ? "ok" : "ko"; box.classList.add("shut"); box.querySelectorAll("button").forEach(b => { b.disabled = true; });
        const why = el("div", "mu-why " + (good ? "ok" : "ko")); why.setAttribute("role", "status"); why.append(el("b", "", good ? T("Exact") : T("Pas tout à fait")), el("p", "", nb(x.why))); wrap.appendChild(why);
        const more = btn("big cop", i + 1 < list.length ? T("Question suivante") : T("Terminer"), () => i + 1 < list.length ? ask(i + 1) : end()); foot.replaceChildren(more); foot.hidden = false; more.focus({preventScroll: true});
        requestAnimationFrame(() => glide(body.scrollTop + why.getBoundingClientRect().bottom - body.getBoundingClientRect().bottom + 16));
      };
      if (q.kind === "order") {
        const picked: string[] = [], ok = btn("big cop", T("Valider"), () => { const good = picked.every((id, n) => id === q.works[n]); [...box.children].sort((a, b) => q.works.indexOf((a as HTMLElement).dataset.w!) - q.works.indexOf((b as HTMLElement).dataset.w!)).forEach((b, n) => { const id = (b as HTMLElement).dataset.w!; b.classList.remove("sel"); b.classList.add(picked[n] === id ? "ok" : "ko"); b.querySelector("i")!.textContent = String(work(id).when.y); box.appendChild(b); }); settle(good); }); ok.disabled = true;
        const paint = () => { box.querySelectorAll<HTMLElement>("button").forEach(b => { const n = picked.indexOf(b.dataset.w!); b.classList.toggle("sel", n >= 0); b.setAttribute("aria-pressed", String(n >= 0)); b.querySelector("i")!.textContent = n >= 0 ? String(n + 1) : ""; }); ok.disabled = picked.length < q.works.length; };
        const mix = shuffle(q.works, seed + i); (mix.every((id, n) => id === q.works[n]) ? [...mix].reverse() : mix).forEach(id => { const b = btn("mu-opt", null, () => { const n = picked.indexOf(id); if (n >= 0) picked.splice(n, 1); else picked.push(id); paint(); }); b.dataset.w = id; b.append(el("i"), el("span", "", nb(s.tx.works[id].event || s.tx.works[id].title))); box.appendChild(b); });
        screen("quiz", head, out, [ok]); paint(); return;
      }
      const vals: string[] = q.kind === "pick" ? [...q.works] : x.options || [], good = vals[0];
      shuffle(vals, seed + i * 7).forEach(v => {
        const b = btn("mu-opt", null, () => { b.classList.add(v === good ? "ok" : "ko"); if (v !== good) [...box.children].find(c => (c as HTMLElement).dataset.v === good)?.classList.add("ok"); settle(v === good); }); b.dataset.v = v;
        if (q.kind === "pick") { b.append(art(s, work(v), {mute: true}), el("span", "mu-lb", nb(s.tx.works[v].title))); b.setAttribute("aria-label", s.tx.works[v].title); } else b.appendChild(el("span", "", nb(v))); box.appendChild(b);
      });
      screen("quiz", head, out, []);
    };
    const mid = el("div", "mu-tt"); mid.append(el("span", "kick", daily ? T("L'œuvre du jour") : s.tx.name), bar); const head = [svgBtn("ib mu-x", ICON.left, T("Retour au hall"), hall), mid];
    const end = () => {
      const n = res.filter(Boolean).length, first = !daily && finishRoom(s.room.id, n); if (daily) finishDay();
      const run = museeStreak(), all = list.length, c = el("div", "mu-end"), sc = el("div", "mu-score"); sc.append(el("b", "", String(n)), el("span", "", "/ " + all));
      c.append(el("span", "kick", daily ? T("Visite du jour faite") : T("Salle terminée") + " · " + s.tx.name), sc, el("h2", "", n === all ? T("Tu peux faire le guide.") : n * 2 >= all ? T("Belle visite.") : T("La salle reste ouverte.")));
      const facts = el("div", "mu-facts"); if (first) facts.appendChild(el("span", "", "+30 XP")); facts.appendChild(el("span", "", tn(run, "{n} jour de suite", "{n} jours de suite"))); c.appendChild(facts);
      if (!daily) c.appendChild(btn("big ghost", T("Refaire les questions"), () => quiz(s, pickQuiz(s.room, roomMem(museeMem(), s.room.id).n || 0), false)));
      screen("fin", [svgBtn("ib mu-x", ICON.left, T("Retour au hall"), hall), mid], [c], [btn("big cop", T("Retour au hall"), hall)]);
    };
    ask(0);
  };
  hall();
}
