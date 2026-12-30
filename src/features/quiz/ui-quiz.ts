/* =====================================================================
   DÉFI « à l'aveugle » : l'écran (plein écran, au-dessus des onglets). Règles et points : quiz.ts · carte : map.ts.
   Écouter → une question à la fois : le lieu (sur la carte), l'époque, le genre, l'artiste → la réponse, avec la pochette (à garder ou à écouter) → au suivant.
   ===================================================================== */
import "./quiz.css";
import {el, btn, svgBtn, ICON, cover, openSheet, closeSheet, late, sheetIsOpen, toast} from "../../core/dom";
import {resolveItem, albumTracks, loadArtist, refreshTrack} from "../../services/data";
import {P, toggle as deckToggle} from "../platine/player";
import {worldScene, inArtistEra} from "../discovery/discover";
import {keepBtn} from "../../shared/ui-common";
import {lamp} from "../../app/aura";
import {NAV} from "../../app/nav";
import {rng} from "../../core/util";
import {SET} from "../../core/store";
import type {Album, Track} from "../../core/types";
import type {Artist, CurItem} from "../discovery/types";
import {t as T, tk, tn, lbl, nb, fmtNum, fmtDate, countryName} from "../../i18n/i18n";
import {COUNTRIES} from "../../data/countries";
import {quizMap, type QuizMap} from "./map";
import {planDay, planSelection, planWorld, dayKey, km, placeScore, yearScore, placeMax, pickMax, genreChoices, artistChoices, placeName, placeCity, saveGame, quizMem, streak, quizHash, dayItems, daySig, picksOf, ROUNDS, TOTAL, YEAR_MAX, type Mode, type Plan, type Choice, type Result, type Played} from "./quiz";

const resolve = resolveItem as unknown as (it: CurItem, prio?: number) => Promise<Album | null>;
const tracksOf = albumTracks as unknown as (al: Album) => Promise<Track[]>;
const artistAlbums = loadArtist as unknown as (a: Artist, prio?: number) => Promise<Album[]>;
const freshUrl = refreshTrack as unknown as (t: Track) => Promise<string | null>;
const FR = new Map((COUNTRIES as unknown as {c: string; name: string}[]).map(c => [c.c, c.name]));
const land = (c: string) => countryName(c, FR.get(c) || c);
const COMP = /best of|greatest|collection|essential|anthology|hits|karaoke|tribute|live/i;
const DECS = [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020];
const decName = (d: number) => (d >= 2000 ? String(d) : String(d).slice(2)) + "s";
const TITLE: Record<Mode, string> = {day: tk("Défi du jour"), sel: tk("Partie libre"), world: tk("Monde entier")};

interface Round { place: Plan["place"]; al: Album; tr: Track; y: number | null; /** le nom à trouver */ who: string; /** même disque = mêmes réponses proposées à tout le monde */ pick: number; /** lequel des disques possibles (défi du jour) */ k: number }
interface Done extends Round { pts: number }

/* un seul lecteur, à part de la platine, réveillé par le geste « Commencer » (règle de l'iPhone) */
const SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
let aud: HTMLAudioElement | null = null;
const player = () => { if (!aud) { aud = new Audio(); aud.preload = "auto"; aud.setAttribute("playsinline", ""); } return aud; };

/* ---------- préparer une manche : un extrait qui marche ---------- */
async function firstTrack(al: Album | null | undefined, pick: number): Promise<Track | null> {
  if (!al) return null;
  try { const tr = (await tracksOf(al)).filter(x => x.src && (!x.ms || x.ms > 60000)).slice(0, 6); return tr.length ? tr[pick % tr.length] : null; } catch (e) { return null; }
}
async function prepSelection(p: Plan): Promise<Round | null> {
  for (const [k, it] of p.items.entries()) {
    const al = await resolve(it, -9).catch(() => null), tr = await firstTrack(al, p.pick);
    if (al && tr) return {place: p.place, al: {...al, y0: it.y, year: it.y, sc: it.sc, cc2: p.place.pays}, tr, y: it.y, who: it.a, pick: p.pick, k};
  }
  return null;
}
async function prepWorld(p: {place: Plan["place"]; pick: number}): Promise<Round | null> {
  const sc = worldScene(p.place.id), arts = sc?.arts || [], r = rng(p.pick);
  for (const a of arts.slice(0, 8).sort(() => r() - .5).slice(0, 3)) {
    const list = (await artistAlbums(a, -9).catch(() => [])).filter(al => inArtistEra(al, a) && !COMP.test(al.t)), al = list[p.pick % Math.max(1, list.length)], tr = await firstTrack(al, p.pick);
    if (al && tr) return {place: p.place, al: {...al, sc: p.place.id, cc2: p.place.pays}, tr, y: null, who: a.n, pick: p.pick, k: 0};
  }
  return null;
}

/** les cinq manches en carrés : plus c'est plein, mieux c'est joué */
const marks = (r: number[]) => { const d = el("div", "qz-sq"); d.setAttribute("aria-hidden", "true"); r.forEach(x => { const i = el("i"); i.style.setProperty("--f", Math.round(Math.min(1, x / 200) * 100) + "%"); d.appendChild(i); }); return d; };

/* ---------- le menu du défi (fiche) ---------- */
export function quizMenu() {
  const M = quizMem(), today = M.days[dayKey()], s = streak(), root = el("div", "sh-pad qz-menu");
  root.append(el("h2", "sh-h", T("Reconnais-tu d'où ça vient ?")),
    el("p", "qz-how", nb(T("Écoute 30 secondes sans rien voir. Pose l'épingle là où cette musique est née, puis devine l'époque, le genre et l'artiste. {0} disques, {1} points.", {0: ROUNDS, 1: fmtNum(TOTAL)}))));
  const day = btn("qz-day" + (today ? " done" : ""), null, () => { closeSheet(); if (today) openResult(myDay()!, true); else openQuiz("day"); });
  const d = el("div"); d.append(el("span", "kick", fmtDate(new Date(), {weekday: "long", day: "numeric", month: "long"})), el("b", "", T("Défi du jour")), el("span", "qz-sub", today ? T("Fait : {0} points. Reviens demain.", {0: fmtNum(today.s)}) : T("Les mêmes 5 disques pour tout le monde")));
  day.append(d, today ? marks(today.r) : el("i", "qz-rec")); root.appendChild(day);
  if (s) root.appendChild(el("p", "qz-streak", tn(s, "{n} jour de suite", "{n} jours de suite")));
  const free = btn("scbtn wide", null, () => { closeSheet(); openQuiz("world"); }); free.append(el("b", "", T("Monde entier")), el("span", "", M.best.world ? T("Record : {0}", {0: fmtNum(M.best.world)}) : T("Lieu, genre et artiste")));
  root.append(el("div", "kick qz-lab", T("Partie libre")), free);
  const mates = el("div"); root.appendChild(mates); void friendsButton(mates);
  openSheet(root, {closeButton: true});
}

/* ---------- la partie ---------- */
let layer: HTMLElement | null = null, stop: (() => void) | null = null;
export const quizOpen = () => !!layer;
export const closeQuiz = () => stop?.();
/** le plein écran du défi (partie ou résultat) : ce qui est dessous ne répond plus, Échap et « Retour » passent par quit */
function mount(label: string, quit: () => void, onEnd: () => void) {
  const w = el("section", "quiz"), glow = lamp(w, "quiz"); w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", label);
  (document.getElementById("app") || document.body).appendChild(w); layer = w; document.body.classList.add("quizzing");
  const under = ["views", "mini", "tabs"].map(id => document.getElementById(id)).filter((n): n is HTMLElement => !!n); under.forEach(n => { n.inert = true; });
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && !sheetIsOpen()) { e.preventDefault(); quit(); } };
  document.addEventListener("keydown", onKey);
  const end = () => { onEnd(); w.remove(); layer = null; stop = null; document.body.classList.remove("quizzing"); under.forEach(n => { n.inert = false; }); document.removeEventListener("keydown", onKey); };
  glow(null); stop = end; return {w, end, glow};
}
export function openQuiz(mode: Mode) {
  if (layer) return;
  if (P.state === "playing" || P.state === "starting") deckToggle();            // la platine se tait pendant le défi
  const a = player(); a.src = SILENT; a.play().catch(() => {});
  const {w, end, glow} = mount(T(TITLE[mode]), () => quit(), () => { tok++; a.pause(); a.onerror = a.ontimeupdate = a.onplay = a.onpause = a.onended = null; map?.destroy(); });
  const key = dayKey(), seed = Date.now() % 2147483647;
  const plans: (() => Promise<Round | null>)[] = mode === "world" ? planWorld(seed).map(p => () => prepWorld(p)) : (mode === "day" ? planDay(key) : planSelection(seed)).map(p => () => prepSelection(p));
  const prepared = new Map<number, Promise<Round | null>>(), prep = (i: number) => { if (!prepared.has(i) && plans[i]) prepared.set(i, plans[i]()); return prepared.get(i) || Promise.resolve(null); };
  const done: Done[] = []; let next = 0, cur: Round | null = null, map: QuizMap | null = null, tok = 0, retried = false;

  /* en-tête fixe : fermer · titre · avancement · points */
  const top = el("header", "qz-top"), bar = el("div", "qz-bar"), pts = el("b", "qz-pts", "0");
  const quit = () => { if (done.length && done.length < ROUNDS && !w.classList.contains("end")) { const r = el("div", "sh-pad"); r.append(el("h2", "sh-h", T("Quitter la partie ?")), el("p", "qz-how", mode === "day" ? T("Le défi du jour restera à faire : tu pourras le recommencer aujourd'hui.") : T("Les points de cette partie seront perdus.")), btn("big cop", T("Continuer la partie"), () => closeSheet()), btn("big ghost", T("Quitter"), () => { closeSheet(); end(); })); openSheet(r, {closeButton: true}); } else end(); };
  top.append(svgBtn("ib qz-x", ICON.x, T("Fermer le défi"), quit)); const tt = el("div"); tt.append(el("span", "kick", T(TITLE[mode])), bar); top.append(tt, pts);
  for (let i = 0; i < ROUNDS; i++) bar.appendChild(el("i"));
  const body = el("div", "qz-body"); w.append(top, body);
  const steps = mode === "world" ? 3 : 4, step = (n: number) => T("Étape {0} sur {1}", {0: n, 1: steps});
  const drawBar = () => { bar.setAttribute("role", "img"); bar.setAttribute("aria-label", T("Disque {0} sur {1}", {0: Math.min(ROUNDS, done.length + 1), 1: ROUNDS})); [...bar.children].forEach((x, i) => { x.className = i < done.length ? "ok" : i === done.length ? "on" : ""; }); pts.textContent = fmtNum(done.reduce((t, r) => t + r.pts, 0)); };

  /* ---------- écouter ---------- */
  const disc = btn("qz-disc", null, () => { if (!cur) return; if (a.paused) play(); else a.pause(); });
  const spin = el("i", "qz-vinyl"), ic = el("span", "qz-ic"); disc.append(spin, ic);
  const at = (p: number) => disc.style.setProperty("--p", p.toFixed(4));          // l'avancement de l'extrait court sur le bord du disque
  const paint = () => { const on = !a.paused; disc.classList.toggle("on", on); ic.innerHTML = on ? ICON.pause : ICON.play; disc.setAttribute("aria-label", on ? T("Mettre en pause") : T("Écouter l'extrait")); };
  const play = () => { if (a.ended) a.currentTime = 0; a.play().catch(() => paint()); };
  const listen = (tr: Track) => {
    retried = false; a.src = tr.src!; a.onplay = a.onpause = paint; a.onended = paint;
    a.ontimeupdate = () => { at(a.duration ? Math.min(1, a.currentTime / a.duration) : 0); };
    a.onerror = async () => { if (retried || !cur) return; retried = true; const u = await freshUrl(tr).catch(() => null); if (u && cur?.tr === tr) { tr.src = u; a.src = u; play(); } else toast(T("Extrait indisponible : passe au suivant.")); };
    play(); paint();
  };

  const round = async () => {
    const my = ++tok; cur = null; a.pause(); a.ontimeupdate = null; drawBar(); body.textContent = ""; body.className = "qz-body"; glow(null);
    /* le jeu s'ouvre tout de suite, carte comprise : pas d'écran d'attente. Le son suit dès qu'il est trouvé. */
    at(0); paint();
    const num = step(1), kick = el("span", "kick", num);
    const ask = el("div", "qz-ask"), q = el("div", "qz-q"); q.append(kick, el("b", "", T("Où est née cette musique ?"))); ask.append(disc, q);
    const where = el("p", "qz-where", T("Touche la carte pour poser l'épingle")), low = el("div", "qz-low");
    const ok = btn("big cop qz-ok", T("Valider"), () => pickRest()); ok.disabled = true;
    const ready = () => { ok.disabled = !cur || !map!.point(); };
    map?.destroy(); map = quizMap({plus: T("Zoomer"), minus: T("Dézoomer")}, p => { where.textContent = p.name || T("En pleine mer"); where.classList.add("on"); ready(); });
    low.append(where, ok); body.append(ask, map.el, low);
    const slow = setTimeout(() => { if (my === tok) kick.textContent = T("Je pose le disque…"); }, 1000);          // réseau lent : on le dit, sans rien cacher
    let r: Round | null = null;
    while (!r && next < plans.length) { r = await prep(next++); if (my !== tok) { clearTimeout(slow); return; } }
    clearTimeout(slow); kick.textContent = num;
    if (!r) {
      map?.destroy(); map = null; body.className = "qz-body wait"; body.textContent = "";
      body.append(el("p", "qz-wait", T("Pas assez d'extraits pour l'instant (réseau ?). Réessaie dans un moment.")), btn("big cop", T("Fermer"), end)); return;
    }
    cur = r; void prep(next); ready(); listen(r.tr);                                // la manche suivante se prépare pendant l'écoute
  };

  /* ---------- l'époque, le genre, puis l'artiste : un écran chacun, un appui répond (29/12 : la carte et l'époque ensemble, personne ne comprenait).
     Le lieu passe d'abord : les genres diraient le pays. ---------- */
  const pickRest = () => {
    const r = cur!, low = body.querySelector<HTMLElement>(".qz-low")!, q = body.querySelector(".qz-q")!; body.classList.add("asking");
    const show = (n: number, title: string, box: HTMLElement) => {
      q.replaceChildren(el("span", "kick", step(n)), el("b", "", title)); box.setAttribute("role", "group"); box.setAttribute("aria-label", title); low.replaceChildren(box); body.scrollTop = 0;
    };
    const ask = (n: number, title: string, list: Choice[], then: (c: Choice) => void) => { const box = el("div", "qz-opts"); list.forEach(c => box.appendChild(btn("qz-opt", c.label, () => then(c)))); show(n, title, box); };
    const music = (dec: number | null) => ask(steps - 1, T("Quel genre ?"), genreChoices(r.place, r.pick), g => ask(steps, T("Qui joue ?"), artistChoices(r.place, r.who, r.pick), who => answer(dec, g, who)));
    if (mode === "world") { music(null); return; }
    const row = el("div", "qz-decs"); DECS.forEach(d => row.appendChild(btn("qz-dec", decName(d), () => music(d)))); show(2, T("Quelle époque ?"), row);
  };

  /* ---------- la réponse ---------- */
  const answer = (dec: number | null, g: Choice, who: Choice) => {
    const r = cur!, p = map!.point()!, d = km(p.ll, r.place.ll), same = p.c === r.place.pays, max = placeMax(mode), pm = pickMax(mode);
    const a1 = placeScore(max, d, same), a2 = mode === "world" ? 0 : yearScore(r.y, dec), a3 = g.id === r.place.id ? pm : 0, a4 = who.id === r.who ? pm : 0;
    body.classList.remove("asking"); done.push({...r, pts: a1 + a2 + a3 + a4}); map!.reveal(r.place.ll, r.place.pays); drawBar();
    try { if (navigator.vibrate) navigator.vibrate(a1 === max && a3 && a4 ? [12, 40, 12] : 10); } catch (e) { /* iPhone */ }
    const ask = body.querySelector(".qz-ask")!, low = body.querySelector(".qz-low")!; body.classList.add("told"); glow(r.al.cover);              // on sait : la pochette allume la pièce
    ask.querySelector(".qz-q")!.replaceChildren(el("span", "kick", placeName(r.place)), el("b", "", [placeCity(r.place), land(r.place.pays)].filter((x, i, l) => x && l.indexOf(x) === i).join(", ")));
    const card = el("div", "qz-card"), m = el("div", "qz-meta"); m.append(el("b", "", r.tr.t), el("span", "", r.al.a), el("span", "", r.al.t + (r.y ? " · " + r.y : ""))); card.append(cover(r.al), m, keepBtn(() => r.al, "rb"));
    const line = (kind: string, label: string, n: number, of: number) => { const x = el("div", "qz-line2" + (n === of ? " full" : "")), t = el("div"); t.append(el("span", "kick", kind), el("span", "", label)); x.append(t, el("b", "", "+" + n)); return x; };
    const res = el("div", "qz-res"); res.appendChild(line(T("Lieu"), same || d <= 300 ? T("Bon endroit !") : T("À {0} km", {0: fmtNum(d)}), a1, max));
    if (mode !== "world") res.appendChild(line(T("Époque"), a2 === YEAR_MAX ? T("Bonne époque !") : T("Sorti en {0}", {0: r.y || "?"}), a2, YEAR_MAX));
    res.append(line(T("Genre"), a3 ? T("Bon genre !") : T("Tu as dit {0}", {0: g.label}), a3, pm), line(T("Artiste"), a4 ? T("Bon artiste !") : T("Tu as dit {0}", {0: who.label}), a4, pm));
    low.replaceChildren(card, res, btn("big cop", done.length < ROUNDS ? T("Disque suivant") : T("Voir mon score"), () => { if (done.length < ROUNDS) { a.play().catch(() => {}); void round(); } else finish(); }));
  };

  /* ---------- la fin ---------- */
  const finish = () => {
    tok++; a.pause(); cur = null; w.classList.add("end"); map?.destroy(); map = null;
    const rs = done.map(x => x.pts), first = mode === "day" && !quizMem().days[key], g = saveGame(mode, rs, key, done.map(x => x.k)), s = streak();
    if (first) void import("../community/follow").then(x => x.sendToday(key)).catch(() => { /* repartira à l'ouverture du classement */ });
    body.textContent = ""; body.className = "qz-body fin"; drawBar(); glow([...done].sort((x, y) => y.pts - x.pts)[0]?.al.cover);
    const word = wordOf(g.score);
    const head = el("div", "qz-end"); head.append(el("span", "kick", g.record ? T("Nouveau record") : word), el("b", "", fmtNum(g.score)), el("span", "kick", T("sur {0}", {0: fmtNum(TOTAL)})), marks(rs));
    if (mode === "day") head.appendChild(el("p", "qz-sub", (s > 1 ? tn(s, "{n} jour de suite", "{n} jours de suite") + " · " : "") + (first ? T("+15 XP dans ton passeport") : T("Déjà joué aujourd'hui"))));
    body.append(head, btn("big cop", T("Partager mon score"), () => void share(mode === "day" ? myDay(key)! : {mode: "world", day: null, by: "", uid: null, pts: rs, items: done.map(x => ({a: x.al.a, t: x.al.t, g: x.place.id}))}, mode)));
    if (mode === "day") { const mates = el("div", "qz-mates"); body.appendChild(mates); void friendsButton(mates); }
    if (mode !== "day") body.appendChild(btn("big ghost", T("Rejouer"), () => { end(); openQuiz(mode); }));
    body.appendChild(el("div", "kick qz-lab", T("Les disques de la partie")));
    done.forEach(r => {
      const row = el("div", "qz-row"), b = btn("qz-rowb", null, () => { end(); NAV.play(r.al, {autoplay: true, at: {i: r.tr.i}, ctx: {kind: "quiz", ...lbl(tk("Défi"))}}); });
      b.setAttribute("aria-label", T("Écouter {0} sur la platine", {0: r.al.t}));
      const m = el("div"); m.append(el("b", "", r.al.t), el("span", "", r.al.a + " · " + placeName(r.place))); b.append(cover(r.al), m, el("i", "", "+" + r.pts)); row.append(b, keepBtn(() => r.al)); body.appendChild(row);
    });
    body.appendChild(btn("big ghost", T("Fermer"), end)); body.scrollTop = 0;
  };
  void prep(0); void round();
}

const wordOf = (n: number) => (n >= 900 ? T("Oreille absolue") : n >= 700 ? T("Grand voyageur") : n >= 450 ? T("Bonne oreille") : T("Premier tour du monde"));
const sum = (r: number[]) => r.reduce((x, y) => x + y, 0);
const dayOf = (key: string) => { const [y, m, d] = key.split("-").map(Number); return new Date(y, m - 1, d, 12); };
const people = () => import("./ui-friends");

/* ---------- mon défi du jour, tel qu'il a été joué ---------- */
export function myDay(key = dayKey()): Result | null { const g = quizMem().days[key]; return g ? {mode: "day", day: key, by: SET.name || "", uid: null, pts: g.r, items: dayItems(key, picksOf(key), daySig(key))} : null; }

/* ---------- un résultat complet : le mien, celui d'un lien reçu ou d'une personne suivie ----------
   Défi d'aujourd'hui pas encore joué ici : les disques restent cachés (ce sont les réponses), sauf si on demande à les voir. */
export function openResult(r: Result, mine = false, back?: () => void) {
  stop?.(); let on = true;
  const day = r.mode === "day", total = sum(r.pts), best = r.pts.indexOf(Math.max(...r.pts)), {w, end, glow} = mount(T(TITLE[r.mode]), () => leave(), () => { on = false; }), leave = () => { end(); back?.(); };
  const top = el("header", "qz-top"), tt = el("div"), body = el("div", "qz-body fin"); w.classList.add("end");
  tt.append(el("span", "kick", T(TITLE[r.mode])), el("b", "qz-date", day ? fmtDate(dayOf(r.day!), {weekday: "long", day: "numeric", month: "long"}) : T("Partie libre")));
  top.append(svgBtn("ib qz-x", ICON.x, T("Fermer"), leave), tt); w.append(top, body);
  const own = day ? quizMem().days[r.day!] : null, todo = !quizMem().days[dayKey()]; let hide = !mine && day && !own && r.day! >= dayKey();
  const draw = () => {
    body.textContent = ""; const head = el("div", "qz-end");
    head.append(el("span", "kick qz-who", !mine && r.by || wordOf(total)), el("b", "", fmtNum(total)), el("span", "kick", T("sur {0}", {0: fmtNum(TOTAL)})), marks(r.pts));
    if (!mine && own) head.appendChild(el("p", "qz-sub", T("Toi : {0} points", {0: fmtNum(own.s)})));
    body.appendChild(head);
    if (mine) body.appendChild(btn("big cop", T("Partager mon score"), () => void share(r, "day")));
    else if (!day) body.appendChild(btn("big cop", T("À toi de jouer"), () => { end(); openQuiz("world"); }));
    else if (todo) body.appendChild(btn("big cop", T("À toi de jouer"), () => { end(); openQuiz("day"); }));
    if (!mine && r.uid) { const box = el("div", "qz-mates"); body.appendChild(box); void people().then(x => x.followButton(r.uid!, box)).catch(() => {}); }
    if (mine) { const box = el("div", "qz-mates"); body.appendChild(box); void friendsButton(box); }
    body.appendChild(el("div", "kick qz-lab", T("Les disques de la partie")));
    r.items.forEach((it, i) => body.appendChild(row(hide ? null : it, i, r.pts[i])));
    if (hide && r.items.some(Boolean)) body.appendChild(btn("big ghost", T("Voir les réponses"), () => { hide = false; const y = body.scrollTop; draw(); body.scrollTop = y; }));
    body.appendChild(btn("big ghost", T("Fermer"), leave));
  };
  const row = (it: Played | null, i: number, pts: number) => {
    const n = el("div", "qz-row"), m = el("div"), p = el("i", "", "+" + pts);
    if (!it) { const b = el("div", "qz-rowb qz-hid"); m.append(el("b", "", T("Disque {0}", {0: i + 1}))); b.append(el("span", "qz-num", "?"), m, p); n.appendChild(b); return n; }
    const name = placeName({id: it.g, ll: [0, 0], pays: "", world: !day}); m.append(el("b", "", it.t), el("span", "", it.a + (name ? " · " + name : "")));
    const bare = {a: it.a, t: it.t, cover: null} as unknown as Album, got = resolve({a: it.a, t: it.t, y: it.y, sc: it.g} as unknown as CurItem, -9).catch(() => null);
    const b = btn("qz-rowb", null, () => { void got.then(al => { if (!al) { toast(T("Extrait indisponible : passe au suivant.")); return; } end(); NAV.play(al, {autoplay: true, ctx: {kind: "quiz", ...lbl(tk("Défi"))}}); }); });
    b.setAttribute("aria-label", T("Écouter {0} sur la platine", {0: it.t})); let cov = cover(bare); b.append(cov, m, p); n.appendChild(b);
    void got.then(al => { if (!al || !on) return; if (i === best) glow(al.cover); const c = cover(al); cov.replaceWith(c); cov = c; n.appendChild(keepBtn(() => al)); });
    return n;
  };
  draw();
}

/** « Entre amis » : n'apparaît que si la base est prête */
async function friendsButton(box: HTMLElement) {
  try { if (!await (await import("../community/follow")).friendsReady() || !box.isConnected) return; } catch (e) { return; }
  const b = btn("scbtn wide", null, () => late(people(), x => x.openFriends())); b.append(el("b", "", T("Entre amis")), el("span", "", T("Classement du jour"))); box.appendChild(b);
}

/* ---------- partager : le score et un lien qui ouvre le résultat complet (les réponses n'y sont montrées qu'après avoir joué) ---------- */
async function share(r: Result, mode: Mode) {
  let by = SET.name || "", uid: string | null = null;
  try { const f = await import("../community/follow"), p = await import("../community/public"); if (f.joined()) { uid = p.myId(); by = p.knownProfile()?.pseudo || by; } } catch (e) { /* sans compte */ }
  const url = location.origin + location.pathname.replace(/[^/]*$/, "") + quizHash({...r, by, uid}, r.day ? picksOf(r.day) : []);
  const text = "Tuneaway · " + T(TITLE[mode]) + (r.day ? " · " + fmtDate(dayOf(r.day), {day: "numeric", month: "short"}) : "") + "\n" + (by ? by + " : " : "") + fmtNum(sum(r.pts)) + " / " + fmtNum(TOTAL);
  try { if (navigator.share) { await navigator.share({text: text + "\n" + url}); return; } await navigator.clipboard.writeText(text + "\n" + url); toast(T("Score copié : colle-le où tu veux")); }
  catch (e) { if ((e as {name?: string})?.name !== "AbortError") toast(T("Partage impossible ici")); }
}
