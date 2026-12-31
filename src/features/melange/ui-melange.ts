/* =====================================================================
   LE MÉLANGEUR : on choisit deux musiques, on entend tout de suite de vrais morceaux qui sont les deux à la fois.
   Deux disques de couleur qui se chevauchent (là où ils se touchent, les couleurs se mélangent), une roue sous chacun, les morceaux dessous.
   Chaque roue ne propose que ce qui donne un résultat. Données : mixes.ts ; la roue : wheel.ts. Ouvert depuis le Bac, la fiche d'un genre ou un lien reçu.
   ===================================================================== */
import "../genres/genres.css";
import "../hearts/hearts.css";
import "./melange.css";
import {btn, closeSheet, cover, el, ICON, svgBtn, toast} from "../../core/dom";
import {SET, saveSet} from "../../core/store";
import {NAV} from "../../app/nav";
import {lamp} from "../../app/aura";
import {hear, hearIs, hearNow} from "../../shared/hear";
import {openLayer} from "../../shared/layer";
import {albumSheet} from "../../shared/ui-common";
import {P, on, tapPlay, unlock, warmDisc} from "../platine/player";
import {bacOwn} from "../bac/ui-bac";
import {openGenre} from "../atlas/ui-atlas";
import {appleLink} from "../genres/disc";
import {listStream, mixStream, thenStream} from "../genres/crate";
import {t as T, tn} from "../../i18n/i18n";
import type {Album} from "../../core/types";
import {BASES, base, baseFor, crateOf, lucky, mixHash, mixName, mixOf, pairKey, partners, readMix, recipe, songsOf, type Base, type Mix} from "./mixes";
import {wheel} from "./wheel";

const LIVE = ["playing", "starting", "loading", "flip"], living = () => LIVE.includes(P.state);
let open = false, change: ((m: Mix) => void) | null = null;
/** `genre` : un genre de l'Atlas, dont on part ; `mix` : un mélange précis (lien reçu) */
export function openMelange(o: {genre?: string | null; mix?: Mix | null} = {}) {
  if (open) { if (o.mix) change?.(o.mix); return; } open = true; closeSheet();      // déjà ouvert, un autre lien arrive : on passe à ce mélange-là
  const from = o.genre ? baseFor(o.genre) : null, last = readMix("#melange=" + String(SET.mix || "")), best = (id: string) => partners(id).map(b => mixOf(id, b.id)!).sort((x, y) => y.lines.length - x.lines.length)[0];
  let mix: Mix = o.mix || (o.genre && recipe(o.genre)) || (from && last && (last.a === from || last.b === from) ? last : from ? best(from) : last) || mixOf("rap", "rock") || lucky(""), A = base(mix.a)!, B = base(mix.b)!;
  if (from && B.id === from) [A, B] = [B, A];                                                    // le genre d'où l'on vient reste à gauche
  let songs = songsOf(mix), cur = 0, offCard = () => {};
  const layer = openLayer("ra mx", T("Mélangeur"), {closed: () => { open = false; change = null; offCard(); offs.forEach(f => f()); }}), w = layer.w, glow = lamp(w, "page");
  const top = el("header", "ra-top"), deck = btn("mx-deck", null), pick = el("div", "mx-pick"), res = el("div", "mx-res"), list = el("div", "mx-list"), foot = el("footer", "ra-foot"); w.append(top, deck, pick, res, list, foot);
  const label = () => T(A.nom) + " + " + T(B.nom), ctx = () => ({kind: "trail", label: label()}), k = (i: number) => "mx:" + pairKey(A.id, B.id) + ":" + i;

  /* ---------- les deux disques ---------- */
  const disc = (side: "a" | "b") => { const d = el("i", "mx-d " + side), turn = el("i", "mx-turn"), name = el("b"); turn.appendChild(name); d.appendChild(turn); return {d, turn, name}; }, dA = disc("a"), dB = disc("b"), lens = el("i", "mx-lens"); lens.appendChild(el("i")); deck.append(dA.d, dB.d, lens);
  deck.addEventListener("click", () => play.click());
  const color = (side: "a" | "b", b: Base) => { const x = side === "a" ? dA : dB; deck.style.setProperty("--" + side, b.c); x.name.textContent = T(b.nom); };

  /* ---------- les deux roues ---------- */
  const side = (s: "a" | "b") => wheel<Base>({label: s === "a" ? T("Première musique") : T("Deuxième musique"), name: b => T(b.nom), touch: unlock,
    pass: (b, p) => { color(s, b); (s === "a" ? dA : dB).turn.style.rotate = (s === "a" ? 1 : -1) * p * 36 + "deg"; deck.classList.toggle("apart", (s === "a" ? A : B) !== b); },
    pick: b => { if (s === "a") A = b; else B = b; settle(s); start(0); }});
  const wa = side("a"), wb = side("b"), bar = el("i", "mx-bar"), plus = el("i", "mx-plus", "+"); pick.append(bar, wa.box, plus, wb.box);
  /** l'une a changé : l'autre garde son choix s'il va avec, sinon elle glisse vers le plus proche ; chacune ne montre que ce qui va avec l'autre */
  const settle = (moved: "a" | "b") => {
    const [fix, free] = moved === "a" ? [A, B] : [B, A]; let other = free;
    if (!mixOf(fix.id, free.id)) { const l = partners(fix.id); other = l.reduce((m, b) => (mixOf(fix.id, b.id)!.lines.length > mixOf(fix.id, m.id)!.lines.length ? b : m), l[0]); }
    if (moved === "a") B = other; else A = other; wheels(true); show();
  };
  const wheels = (wait = false) => { wa.set(partners(B.id), A, wait); wb.set(partners(A.id), B, wait); };
  const chance = async () => {
    unlock(); const m = lucky(pairKey(A.id, B.id)), flip = Math.random() < .5, a = base(flip ? m.b : m.a)!, b = base(flip ? m.a : m.b)!;
    /* le temps du tour, chaque roue montre tout ; elles s'arrêtent l'une après l'autre, et la musique part */
    wa.set(BASES, A); wb.set(BASES, B); w.classList.add("rolling"); await Promise.all([wa.spin(a, 900), wb.spin(b, 1350)]); w.classList.remove("rolling"); if (!w.isConnected || wa.cur() !== a || wb.cur() !== b) return;
    A = a; B = b; wheels(); show(); start(0);
  };

  /* ---------- ce que ça donne ---------- */
  const play = btn("ra-play cop", null), playIc = el("i"); play.appendChild(playIc); let playFor = "";
  const show = () => {
    mix = mixOf(A.id, B.id)!; songs = songsOf(mix); cur = Math.max(0, songs.indexOf(P.al as Album)); color("a", A); color("b", B); deck.classList.remove("apart"); SET.mix = A.id + "," + B.id; saveSet();
    const nom = mixName(mix), h = el("h2", "", nom || label()), g = mix.genre, title = g ? btn("mx-name", null, () => { layer.close(); NAV.go("atlas"); openGenre(g); }) : el("div", "mx-name"); title.appendChild(h); if (g) { title.insertAdjacentHTML("beforeend", ICON.right); title.setAttribute("aria-label", T("Voir la fiche") + " : " + nom); }
    const all = btn("pill", null, fill); all.setAttribute("aria-label", T("Remplir le bac")); all.innerHTML = ICON.crate; all.appendChild(el("span", "", T("Remplir le bac"))); res.replaceChildren(title, svgBtn("ib", ICON.share, T("Partager ce mélange"), share), all);
    deck.setAttribute("aria-label", T("Écouter") + " : " + label());
    list.replaceChildren(...songs.map((al, i) => {
      const r = el("div", "hrow"), m = btn("hmain", null), tx = el("div"), pic = cover(al), ic = el("i", "mx-ic"), acts = el("div", "hacts"); pic.appendChild(ic); tx.append(el("b", "", al.hit), el("span", "", al.a + (al.year ? " · " + al.year : ""))); m.append(pic, tx);
      hear(m, k(i), al.hit!, () => ({al, ctx: ctx(), queue: songs.slice(i + 1)}), ic); acts.appendChild(svgBtn("hb", ICON.vinyl, T("Fiche du disque") + " : " + al.t, () => albumSheet(al, {ctx: ctx()}))); r.append(m, acts); return r;
    })); list.scrollTop = 0; card();
  };
  /** en bas : le morceau qu'on entend, sinon le premier */
  const card = () => {
    offCard(); const al = songs[cur], pic = btn("ra-cov", null, () => albumSheet(al, {ctx: ctx()})), tx = el("div", "ra-tx"), who = el("span"); pic.appendChild(cover(al)); pic.setAttribute("aria-label", T("Fiche du disque") + " : " + al.t); tx.append(el("b", "", al.hit), who, appleLink(al)); foot.replaceChildren(pic, tx, play);
    const say = () => { const live = P.al === al && living(); who.textContent = live ? T("Extrait 30 s") + " · " + al.a : al.a; w.classList.toggle("playing", P.al === al && P.state === "playing"); playIc.innerHTML = live ? ICON.pause : ICON.play; play.setAttribute("aria-label", (live ? T("Mettre en pause") : T("Écouter")) + " : " + al.hit); [...list.children].forEach((r, i) => r.classList.toggle("on", i === cur && P.al === al)); };
    say(); playFor = k(cur); glow(al.cover || null); void warmDisc(al); const a = on("state", say), b = on("load", say); offCard = () => { a(); b(); };
  };
  const start = (i: number) => { cur = i; hearNow(k(i), {al: songs[i], ctx: ctx(), queue: songs.slice(i + 1)}); card(); };
  play.addEventListener("click", () => { if (P.al === songs[cur] && P.state !== "ready" && P.state !== "end") { if (P.state !== "loading") tapPlay(); } else start(cur); });
  const offs = [on("advance", (al: Album) => { const i = songs.indexOf(al); if (i >= 0) { cur = i; hearIs(k(i), al); card(); } }), on("load", (al: Album) => { const i = songs.indexOf(al); if (i >= 0 && k(i) !== playFor) { cur = i; card(); } })];

  const fill = () => { const l = songs.map(al => ({...al, why: label()})), more = crateOf(mix), name = mixName(mix) || label(), n = l.length; bacOwn({label: () => name, kick: () => tn(n, "{n} disque", "{n} disques"), stream: given => { const first = listStream(l, given); return more ? thenStream(first, had => mixStream([{id: more, n: 60, why: name}], [...given, ...had])) : first; }}); NAV.go("bac"); };
  const share = async () => {
    const url = location.origin + location.pathname.replace(/[^/]*$/, "") + mixHash({...mix, a: A.id, b: B.id}), text = T("{0}, ça donne quoi ?", {0: label()});
    try { if (navigator.share) { await navigator.share({text, url}); return; } } catch (e) { if ((e as DOMException)?.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(url); toast(T("Lien copié")); } catch (e) { toast(url); }
  };

  const dice = btn("pill mx-dice", null, () => void chance()); dice.setAttribute("aria-label", T("Au hasard")); dice.innerHTML = ICON.dice; dice.appendChild(el("span", "", T("Au hasard")));
  const h1 = el("h1", "mx-h", T("Mélangeur")); h1.tabIndex = -1; top.append(svgBtn("ib", ICON.x, T("Fermer"), () => layer.close()), h1, el("span", "ra-gap"), dice);
  change = m => { A = base(m.a)!; B = base(m.b)!; wheels(); show(); };
  wheels(); show(); h1.focus({preventScroll: true});
}

/** la ligne d'une fiche de genre : mélanger cette musique avec une autre (rien si elle ne ressemble à aucun des sons du Mélangeur) */
export function mixRow(genre: string): HTMLElement | null {
  const r = recipe(genre), id = baseFor(genre), b = r ? null : id && base(id); if (!r && !b) return null;
  const l = r ? [base(r.a)!, base(r.b)!] : [b as Base, base(partners(id!)[0].id)!], x = btn("ra-line", null, () => { closeSheet(); openMelange({genre}); }), pics = el("i", "mx-mini"), d = el("div");
  l.forEach((y, i) => { const p = el("i"); if (r || !i) p.style.setProperty("--c", y.c); else p.className = "free"; pics.appendChild(p); }); d.append(el("b", "", T("Mélanger")), el("span", "", r ? T(l[0].nom) + " + " + T(l[1].nom) : T(l[0].nom) + " + ?")); x.append(pics, d); x.insertAdjacentHTML("beforeend", ICON.right); return x;
}
