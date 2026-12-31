/* =====================================================================
   REMONTER LE TEMPS : on choisit une année, et le globe joue ce que chaque pays écoutait cette année-là.
   Un mode de l'Atlas, pas un écran de plus : le globe reste là, les pochettes se posent sur les pays, une règle fait défiler les années.
   Lecture : les chansons s'enchaînent, le globe suit de pays en pays. Données : annees.ts. Chargé à la demande.
   ===================================================================== */
import "./temps.css";
import {btn, cover, el, ICON, sheetIsOpen, svgBtn, toast} from "../../core/dom";
import {giveBack} from "../../core/front";
import {SET, saveSet} from "../../core/store";
import {NAV} from "../../app/nav";
import {hearNow} from "../../shared/hear";
import {albumSheet} from "../../shared/ui-common";
import {P, on, tapPlay, unlock} from "../platine/player";
import {bacOwn} from "../bac/ui-bac";
import {listStream} from "../genres/crate";
import {appleLink, calm} from "../genres/disc";
import {landName} from "../genres/info";
import {t as T, tn} from "../../i18n/i18n";
import type {Album} from "../../core/types";
import type {Globe} from "../atlas/globe";
import {FIRST, hitsOf, LAST, near, spread, yearHash, type Hit} from "./annees";

/** la largeur d'une année sur la règle ; à quelle distance se tient le globe */
const STEP = 14, ZOOM = 1.55, FAR = 1.02, PIN = 40, REST_MS = 140;
const LIVE = ["playing", "starting", "loading", "flip"], living = () => LIVE.includes(P.state);
export interface TimeHost { wrap: HTMLElement; globe: Globe; /** rend l'Atlas comme il était */ leave(): void }
export interface TimeMode { close(): void; go(y: number): void; /** pays touché sur le globe */ land(cc: string): boolean }

export function openTime(host: TimeHost, first?: number | null): TimeMode {
  const {wrap, globe: G} = host, from = document.activeElement as HTMLElement | null; let y = near(first || Number(SET.year) || 1990), hits = hitsOf(y), cur = 0, dead = false, raf = 0, held = false, rest: ReturnType<typeof setTimeout> | undefined;
  const w = el("section", "rtm"); w.setAttribute("role", "dialog"); w.setAttribute("aria-label", T("Remonter le temps"));
  const top = el("header", "rtm-top"), year = el("h1", "rtm-y"), pins = el("div", "rtm-pins"), low = el("div", "rtm-low"), cards = el("div", "rtm-cards"), rule = el("div", "rtm-rule"), play = btn("rtm-play cop", null), title = el("div", "rtm-tt");
  title.append(el("span", "", T("Ce que le monde écoutait en")), year); year.tabIndex = -1; top.append(svgBtn("ib rtm-x", ICON.x, T("Fermer"), () => me.close()), title, play); low.append(cards, rule); w.append(pins, top, low);
  const ctx = () => ({kind: "trail", label: String(y)}), key = (i: number) => "tm:" + y + ":" + i, mine = () => hits.findIndex(h => h.al === P.al);

  /* ---------- la règle ---------- */
  const years = Array.from({length: LAST - FIRST + 1}, (_, i) => FIRST + i), ink = el("div", "rtm-ink"); rule.tabIndex = 0; rule.setAttribute("role", "slider"); rule.setAttribute("aria-label", T("Année")); rule.setAttribute("aria-valuemin", String(FIRST)); rule.setAttribute("aria-valuemax", String(LAST));
  ink.style.width = (years.length - 1) * STEP + "px"; for (const a of years) { const t = el("i", a % 10 === 0 ? "ten" : a % 5 === 0 ? "five" : ""); t.style.left = (a - FIRST) * STEP + "px"; if (a % 10 === 0) t.dataset.y = String(a); ink.appendChild(t); }
  rule.append(ink, el("b", "rtm-now")); const at = () => near(FIRST + rule.scrollLeft / STEP);
  const say = (a: number) => { year.textContent = String(a); rule.setAttribute("aria-valuenow", String(a)); };
  rule.addEventListener("scroll", () => { const a = at(); if (a !== +year.textContent!) { say(a); try { if (held) navigator.vibrate?.(4); } catch (e) { /* iPhone */ } } clearTimeout(rest); rest = setTimeout(() => { if (!held && !dead && at() !== y) set(at(), living() && mine() >= 0); }, REST_MS); }, {passive: true});
  rule.addEventListener("touchstart", () => { held = true; }, {passive: true}); for (const t of ["touchend", "touchcancel"]) rule.addEventListener(t, () => { held = false; unlock(); rule.dispatchEvent(new Event("scroll")); }, {passive: true});
  const slide = (a: number, smooth = true) => rule.scrollTo({left: (near(a) - FIRST) * STEP, behavior: smooth && !calm() ? "smooth" : "auto"});
  rule.addEventListener("click", e => { const r = rule.getBoundingClientRect(); unlock(); slide(at() + Math.round((e.clientX - r.left - r.width / 2) / STEP)); });
  rule.addEventListener("keydown", e => { const n = ({ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10, Home: -999, End: 999} as Record<string, number>)[e.key]; if (!n) return; e.preventDefault(); e.stopPropagation(); slide(at() + n, Math.abs(n) > 1); });
  /* souris : la règle se tire comme au doigt */
  let grab: {x: number; s: number; moved: boolean} | null = null; rule.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && !e.button) { grab = {x: e.clientX, s: rule.scrollLeft, moved: false}; rule.setPointerCapture(e.pointerId); } });
  rule.addEventListener("pointermove", e => { if (!grab) return; if (Math.abs(e.clientX - grab.x) > 4) { grab.moved = held = true; rule.classList.add("drag"); } if (grab.moved) rule.scrollLeft = grab.s - (e.clientX - grab.x); });
  const drop = () => { if (!grab) return; const m = grab.moved; grab = null; held = false; rule.classList.remove("drag"); if (m) { slide(at(), false); rule.addEventListener("click", e => e.stopImmediatePropagation(), {capture: true, once: true}); setTimeout(() => rule.dispatchEvent(new Event("scroll")), 0); } }; rule.addEventListener("pointerup", drop); rule.addEventListener("pointercancel", drop);

  /* ---------- les chansons de l'année ---------- */
  const card = (h: Hit, i: number) => {
    const c = el("div", "rtm-card"), m = btn("rtm-main", null, () => { if (i === cur && P.al === h.al && P.state !== "end" && P.state !== "ready") { if (P.state !== "loading") tapPlay(); } else start(i); }), pic = cover(h.al), tx = el("div"); pic.appendChild(el("i", "rtm-ic"));
    tx.append(el("small", "", landName(h.cc)), el("b", "", h.al.hit), el("span", "", h.al.a)); m.append(pic, tx); c.append(m, svgBtn("hb", ICON.vinyl, T("Fiche du disque") + " : " + h.al.t, () => albumSheet(h.al, {ctx: ctx()}))); return c;
  };
  const extra = (icon: string, name: string, act: () => void) => { const b = btn("rtm-card rtm-more", null, act); b.innerHTML = icon; b.appendChild(el("span", "", name)); return b; };
  const apple = el("div", "rtm-apple");
  const draw = () => {
    cards.replaceChildren(...hits.map(card), extra(ICON.crate, T("Remplir le bac"), fill), extra(ICON.share, T("Partager {0}", {0: y}), share)); cards.scrollLeft = 0;
    pins.replaceChildren(...[...new Map(hits.map((h, i) => [h.cc, i]).reverse() as [string, number][])].reverse().map(([cc, i]) => { const b = btn("rtm-pin", null, () => start(hits.findIndex((h, j) => h.cc === cc && j > cur) >= 0 && hits[cur]?.cc === cc ? hits.findIndex((h, j) => h.cc === cc && j > cur) : i)); b.dataset.cc = cc; b.setAttribute("aria-label", landName(cc) + " : " + hits[i].al.hit); b.appendChild(cover(hits[i].al)); return b; }));
    paint();
  };
  const paint = () => {
    const i = mine(), live = i >= 0 && living(), now = i >= 0 ? hits[i] : null; play.innerHTML = live ? ICON.pause : ICON.play; play.setAttribute("aria-label", (live ? T("Mettre en pause") : T("Écouter")) + " : " + y); w.classList.toggle("playing", i >= 0 && P.state === "playing");
    [...cards.children].forEach((c, j) => { c.classList.toggle("on", j === i); const ic = c.querySelector(".rtm-ic"); if (ic) ic.innerHTML = j === i && live ? ICON.pause : ICON.play; });
    pins.querySelectorAll<HTMLElement>(".rtm-pin").forEach(p => { const own = now?.cc === p.dataset.cc; p.classList.toggle("on", own); if (own && now) { const c = cover(now.al); p.replaceChildren(c); } });
    apple.replaceChildren(...(now ? [el("span", "", T("Extrait 30 s")), appleLink(now.al)] : [])); if (!apple.isConnected) low.insertBefore(apple, rule);
  };
  const show = (i: number, ms = 1100) => {
    cur = i; const h = hits[i], c = cards.children[i] as HTMLElement | undefined; if (c) cards.scrollTo({left: c.offsetLeft - (cards.clientWidth - c.offsetWidth) / 2, behavior: calm() ? "auto" : "smooth"});
    const s = G.state, dl = Math.abs(((h.ll[0] - s.lon + 540) % 360) - 180), d = Math.hypot(dl, h.ll[1] - s.lat); G.flyTo(h.ll[0], Math.max(-38, Math.min(56, h.ll[1])), ZOOM, ms + d * 5, undefined, d > 50 ? Math.min(.5, d / 260) : 0);
  };
  const start = (i: number) => { const rest = [...hits.slice(i + 1), ...hits.slice(0, i)].map(h => h.al); hearNow(key(i), {al: hits[i].al, ctx: ctx(), queue: rest}); show(i); paint(); };
  play.addEventListener("click", () => { const i = mine(); if (i >= 0 && P.state !== "ready" && P.state !== "end") { if (P.state !== "loading") tapPlay(); } else start(P.state === "end" || i < 0 ? 0 : i); });
  function set(a: number, sound: boolean) { y = near(a); hits = hitsOf(y); cur = 0; SET.year = y; saveSet(); say(y); draw(); if (sound) start(0); }

  const fill = () => { const l = hits.map(h => ({...h.al, why: landName(h.cc)})), a = y; bacOwn({label: () => String(a), kick: () => tn(new Set(hits.map(h => h.cc)).size, "{n} pays", "{n} pays"), stream: given => listStream(l, given)}); NAV.go("bac"); };
  const share = async () => {
    const url = location.origin + location.pathname.replace(/[^/]*$/, "") + yearHash(y), text = T("Ce que le monde écoutait en {0}", {0: y});
    try { if (navigator.share) { await navigator.share({text, url}); return; } } catch (e) { if ((e as DOMException)?.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(url); toast(T("Lien copié")); } catch (e) { toast(url); }
  };

  /* ---------- les pochettes posées sur les pays : elles suivent le globe, image par image ---------- */
  const loop = () => {
    if (dead) return; if (NAV.view() !== "atlas" || document.hidden) { setTimeout(() => { raf = requestAnimationFrame(loop); }, 400); return; } raf = requestAnimationFrame(loop);
    const now = P.al && mine() >= 0 ? hits[mine()].cc : "", L = [...pins.children] as HTMLElement[], S = spread(L.map(p => ({cc: p.dataset.cc!, p: G.project(hits.find(h => h.cc === p.dataset.cc)!.ll)})), now, PIN);
    for (const p of L) { const s = S.find(o => o.cc === p.dataset.cc); p.classList.toggle("far", !s); p.classList.toggle("dot", !!s && !s.big); if (s) p.style.transform = `translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px)`; }
  };

  const offs = [on("state", paint), on("load", (al: Album) => { const i = hits.findIndex(h => h.al === al); if (i >= 0 && i !== cur) show(i); paint(); })];
  const onKey = (e: KeyboardEvent) => { if (e.key !== "Escape" || sheetIsOpen() || document.querySelector(".layer") || NAV.view() !== "atlas") return; e.preventDefault(); me.close(); };
  const me: TimeMode = {
    close() { if (dead) return; dead = true; cancelAnimationFrame(raf); clearTimeout(rest); offs.forEach(f => f()); document.removeEventListener("keydown", onKey); w.remove(); wrap.classList.remove("in-time"); host.leave(); giveBack(from); },
    go(a) { slide(a, false); if (near(a) !== y) set(a, false); },
    land(cc) { const i = hits.findIndex((h, j) => h.cc === cc && (hits[cur].cc !== cc || j !== cur)); if (i >= 0) { start(i); return true; } if (hits[cur].cc !== cc) return false; show(cur); return true; }
  };
  document.addEventListener("keydown", onKey); wrap.classList.add("in-time"); wrap.appendChild(w); say(y); draw(); slide(y, false); G.flyTo(G.state.lon, 22, FAR, 900); loop(); year.focus({preventScroll: true});
  return me;
}
