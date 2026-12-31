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
import {P, enqueue, on, tapPlay, unlock} from "../platine/player";
import {bacOwn} from "../bac/ui-bac";
import {listStream} from "../genres/crate";
import {appleLink, calm} from "../genres/disc";
import {coverAt} from "../genres/faces";
import {landName} from "../genres/info";
import {t as T, tn} from "../../i18n/i18n";
import type {Album} from "../../core/types";
import type {Globe} from "../atlas/globe";
import {fillYear, FIRST, LAST, near, ofYear, spread, under, yearHash, type Hit} from "./annees";

/** la largeur d'une année sur la règle ; à quelle distance se tient le globe */
const STEP = 14, ZOOM = 1.55, FAR = 1.02, PIN = 31, WIDE = 1.5, PIN_WIDE = 23, REST_MS = 140;
const LIVE = ["playing", "starting", "loading", "flip"], living = () => LIVE.includes(P.state);
export interface TimeHost { wrap: HTMLElement; globe: Globe; /** rend l'Atlas comme il était */ leave(): void }
export interface TimeMode { close(): void; go(y: number): void; /** pays touché sur le globe */ land(cc: string): boolean; /** un disque touché sur le globe */ tap(x: number, y: number): boolean }

export function openTime(host: TimeHost, first?: number | null): TimeMode {
  const {wrap, globe: G} = host, from = document.activeElement as HTMLElement | null; let y = near(first || Number(SET.year) || 1990), hits = ofYear(y), cur = 0, dead = false, raf = 0, held = false, rest: ReturnType<typeof setTimeout> | undefined;
  const w = el("section", "rtm"); w.setAttribute("role", "dialog"); w.setAttribute("aria-label", T("Remonter le temps"));
  const top = el("header", "rtm-top"), year = el("h1", "rtm-y"), pins = el("div", "rtm-pins"), low = el("div", "rtm-low"), cards = el("div", "rtm-cards"), rule = el("div", "rtm-rule"), acts = el("div", "rtm-acts"), play = btn("rtm-play cop", null), title = el("div", "rtm-tt");
  title.append(el("span", "", T("Ce que le monde écoutait en")), year); year.tabIndex = -1; top.append(svgBtn("ib rtm-x", ICON.x, T("Fermer"), () => me.close()), title, play); low.append(acts, cards, rule); w.append(pins, top, low);
  /** où est chaque disque à l'écran en ce moment, et sous quelle forme ; now = celui qu'on entend */
  const SPOT = {at: [] as ([number, number] | null)[], kind: [] as ("big" | "dot" | null)[], now: -1};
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
  /* une petite image suffit, la même pour le globe et la carte ; elle n'est pas gardée hors ligne (sw.js) : une année en montre cent, elles chasseraient celles de la collection */
  const art = (h: Hit) => cover({...h.al, cover: coverAt(h.al, 200)});
  /** on touche un disque : celui qu'on entend s'arrête ou reprend, un autre part */
  const touch = (i: number, k?: number) => { if (P.al !== hits[i].al || P.state === "end" || P.state === "ready") start(i, k); else if (P.state !== "loading") tapPlay(); };
  const card = (h: Hit, i: number) => {
    const c = el("div", "rtm-card"), m = btn("rtm-main", null, () => touch(i)), pic = art(h), tx = el("div"); pic.appendChild(el("i", "rtm-ic"));
    tx.append(el("small", "", landName(h.cc)), el("b", "", h.al.hit || h.al.t), el("span", "", h.al.a)); m.append(pic, tx); c.append(m, svgBtn("hb", ICON.vinyl, T("Fiche du disque") + " : " + h.al.t, () => albumSheet(h.al, {ctx: ctx()}))); return c;
  };
  const extra = (icon: string, name: string, act: () => void) => { const b = btn("pill rtm-more", null, act); b.innerHTML = icon; b.appendChild(el("span", "", name)); return b; };
  const pin = (h: Hit) => { const b = el("i", "rtm-pin" + (h.al.hit ? "" : " more")); b.appendChild(art(h)); return b; };   // le doigt passe au travers : on tourne le globe partout, et c'est lui qui dit où on a touché (tap)
  const apple = el("div", "rtm-apple");
  const draw = () => {
    acts.replaceChildren(extra(ICON.crate, T("Remplir le bac"), fill), extra(ICON.share, T("Partager {0}", {0: y}), share)); cards.replaceChildren(...hits.map(card)); cards.scrollLeft = 0; pins.replaceChildren(...hits.map(pin)); paint(); const a = y;
    void fillYear(a).then(l => { if (dead || y !== a || l === hits) return; const n = hits.length; hits = l; if (mine() >= 0) enqueue(l.slice(n).map(h => h.al)); cards.append(...l.slice(n).map((h, i) => card(h, n + i))); pins.append(...l.slice(n).map(pin)); if (P.al && mine() >= 0) cur = mine(); paint(); });
  };
  const paint = () => {
    const i = mine(), live = i >= 0 && living(), now = i >= 0 ? hits[i] : null; SPOT.now = i; play.innerHTML = live ? ICON.pause : ICON.play; play.setAttribute("aria-label", (live ? T("Mettre en pause") : T("Écouter")) + " : " + y); w.classList.toggle("playing", i >= 0 && P.state === "playing");
    [...cards.children].forEach((c, j) => { c.classList.toggle("on", j === i); const ic = c.querySelector(".rtm-ic"); if (ic) ic.innerHTML = j === i && live ? ICON.pause : ICON.play; });
    [...pins.children].forEach((p, j) => p.classList.toggle("on", j === i));
    apple.replaceChildren(...(now ? [el("span", "", T("Extrait 30 s")), appleLink(now.al)] : [])); if (!apple.isConnected) low.insertBefore(apple, rule);
  };
  const show = (i: number, k = ZOOM, ms = 1100) => {
    cur = i; const h = hits[i], c = cards.children[i] as HTMLElement | undefined; if (c) cards.scrollTo({left: c.offsetLeft - (cards.clientWidth - c.offsetWidth) / 2, behavior: calm() ? "auto" : "smooth"});
    const s = G.state, dl = Math.abs(((h.ll[0] - s.lon + 540) % 360) - 180), d = Math.hypot(dl, h.ll[1] - s.lat); G.flyTo(h.ll[0], Math.max(-38, Math.min(56, h.ll[1])), k, ms + d * 5, undefined, d > 50 ? Math.min(.5, d / 260) : 0);
  };
  const start = (i: number, k?: number) => { const rest = [...hits.slice(i + 1), ...hits.slice(0, i)].map(h => h.al); hearNow(key(i), {al: hits[i].al, ctx: ctx(), queue: rest}); show(i, k); paint(); };
  play.addEventListener("click", () => { const i = mine(); touch(P.state === "end" || i < 0 ? 0 : i); });
  function set(a: number, sound: boolean) { y = near(a); hits = ofYear(y); cur = 0; SET.year = y; saveSet(); say(y); draw(); if (sound) start(0); }

  /** le bac prend toute l'année : s'ils arrivent encore, on attend un peu les disques */
  const fill = async () => { const a = y; await Promise.race([fillYear(a), new Promise(ok => setTimeout(ok, 2500))]); if (dead || y !== a || NAV.view() !== "atlas") return; const l = ofYear(a).map(h => ({...h.al, why: landName(h.cc)})); bacOwn({label: () => String(a), kick: () => tn(new Set(l.map(h => h.cc2)).size, "{n} pays", "{n} pays"), stream: given => listStream(l, given)}); NAV.go("bac"); };
  const share = async () => {
    const url = location.origin + location.pathname.replace(/[^/]*$/, "") + yearHash(y), text = T("Ce que le monde écoutait en {0}", {0: y});
    try { if (navigator.share) { await navigator.share({text, url}); return; } } catch (e) { if ((e as DOMException)?.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(url); toast(T("Lien copié")); } catch (e) { toast(url); }
  };

  /* ---------- les pochettes posées dans les villes : elles suivent le globe, image par image ---------- */
  const loop = () => {
    if (dead) return; if (NAV.view() !== "atlas" || document.hidden) { setTimeout(() => { raf = requestAnimationFrame(loop); }, 400); return; } raf = requestAnimationFrame(loop);
    const wide = G.state.k < WIDE; w.classList.toggle("wide", wide); SPOT.at = hits.map(h => G.project(h.ll)); SPOT.kind = spread(SPOT.at, SPOT.now, wide ? PIN_WIDE : PIN);
    [...pins.children].forEach((e, i) => { const p = SPOT.at[i], k = SPOT.kind[i]; e.classList.toggle("far", !k); e.classList.toggle("dot", k === "dot"); if (p) (e as HTMLElement).style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`; });
  };

  const offs = [on("state", paint), on("load", (al: Album) => { const i = hits.findIndex(h => h.al === al); if (i >= 0 && i !== cur) show(i); paint(); })];
  const onKey = (e: KeyboardEvent) => { if (e.key !== "Escape" || sheetIsOpen() || document.querySelector(".layer") || NAV.view() !== "atlas") return; e.preventDefault(); me.close(); };
  const me: TimeMode = {
    close() { if (dead) return; dead = true; cancelAnimationFrame(raf); clearTimeout(rest); offs.forEach(f => f()); document.removeEventListener("keydown", onKey); w.remove(); wrap.classList.remove("in-time"); host.leave(); giveBack(from); },
    go(a) { slide(a, false); if (near(a) !== y) set(a, false); },
    land(cc) { const i = hits.findIndex((h, j) => h.cc === cc && (hits[cur].cc !== cc || j !== cur)); if (i >= 0) { start(i, Math.max(ZOOM, G.state.k)); return true; } if (hits[cur].cc !== cc) return false; show(cur); return true; },
    tap(x, y) { const i = under(SPOT.at, SPOT.kind, x, y); if (i < 0) return false; touch(i, Math.max(ZOOM, G.state.k)); return true; }
  };
  document.addEventListener("keydown", onKey); wrap.classList.add("in-time"); wrap.appendChild(w); say(y); draw(); slide(y, false); G.flyTo(G.state.lon, 22, FAR, 900); loop(); year.focus({preventScroll: true});
  return me;
}
