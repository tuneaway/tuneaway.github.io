"use strict";
/* =====================================================================
   Tuneaway v17 · découvrir la musique du monde, lieu × époque × genre, disque par disque.
   Écrans : Atlas · Bac · Platine · Shop · Collection
   Sources : Apple (extraits 30 s) · YouTube (écoute entière) · MusicBrainz · Wikipédia · Discogs · NASA
   ===================================================================== */
import {$, el, btn, svgBtn, ICON, cover, closeSheet, toast} from "../core/dom";
import {NAV} from "./nav";
import {initBack} from "./back";
import {initKeys} from "./keys";
import {applyText} from "./text-size";
import {P, on, load, unlock, wantsFull, tapPlay, next, prev, restore, time, current, setEngine, onVideo, hideVideo} from "../features/platine/player";
import {mountAtlas, startGlobe, stopGlobe, openGenre, atlasGlobe, relabelAtlas, openArtist, openYear} from "../features/atlas/ui-atlas";
import {mountBac, showBac, bacSet, refreshBac} from "../features/bac/ui-bac";
import {mountDeck, refreshDeck} from "../features/platine/ui-deck";
import {dressDisc} from "../features/platine/pressing";
import {mountShop, showShop, shopDeep} from "../features/shop/ui-shop";
import {mountColl, showColl, importCrate} from "../features/collection/ui-coll";
import {mountCommunity, showCommunity, importReview} from "../features/community/ui-community";
import {onLost, readCrateLink, readReviewLink, SET} from "../core/store";
import {t as T, tk, onLang} from "../i18n/i18n";
import {listenInstall} from "../features/onboarding/install";
import {needsWelcome, showWelcome} from "../features/onboarding/welcome";
import {checkNews} from "../features/community/friend-news";
import {initAccount, onAccount, accountUser, bindCalm} from "../features/account/account";
import {readInviteLink, pendingInvite} from "../features/community/follow";
import {countVisit} from "../features/stats/visit";
import {createPreviewEngine} from "../features/platine/engine";
import {createDualEngine, createYoutubeEngine} from "../features/platine/youtube";
import {readQuizLink} from "../features/quiz/quiz";
import {openResult} from "../features/quiz/ui-quiz";
import {mountProf, showProf} from "../features/profile/ui-profile";
import {refreshSettings} from "../features/settings/ui-settings";
import {releaseCamera} from "../features/shop/scanner";
import {light, showLight} from "./aura";
import {initDock, dockAt, dockView} from "./dock";
import {initLens} from "./lens";
import {initFit} from "../shared/fit";
import {closeLayers} from "../shared/layer";

/* deux moteurs derrière un seul : extrait Apple Music, ou morceau entier YouTube si la personne l'a choisi */
setEngine(createDualEngine(createPreviewEngine(), createYoutubeEngine(), wantsFull));

let view = "", back = "atlas";
const VIEWS = ["atlas", "bac", "deck", "shop", "comm", "coll", "prof"];
function go(v) {
  if (v === "heart") { go("coll"); showColl("hearts"); return; }   // les coups de cœur sont dans Collection › Bibliothèque
  if (!VIEWS.includes(v)) v = "atlas";
  closeSheet(); closeLayers();
  if (v === "deck" && view && view !== "deck") back = view;
  NAV.back = back;
  const was = view; view = v; if (v !== "deck") hideVideo();   // jamais de vidéo qui joue cachée
  document.querySelectorAll(".view").forEach(s => s.classList.toggle("on", s.id === "v-" + v));
  document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.v === v));
  document.body.dataset.view = v; dockAt(v); dockView($("v-" + v)); showLight(v);
  dressDisc(v === "deck");   // ton édition garde sa couleur sur la platine
  if (v === "atlas") startGlobe(); else stopGlobe();
  if (v === "bac") showBac();
  if (v === "shop" && was !== "shop") showShop(); else if (v !== "shop") releaseCamera();
  if (v === "coll") showColl();
  if (v === "prof") showProf();
  if (v === "comm") showCommunity();
  mini();
}
NAV.go = go; NAV.view = () => view;
/* sortir un disque = l'écouter : le son part pendant l'appui, la Platine s'ouvre dessus. En vidéo (YouTube), l'écran d'abord : elle doit être visible. */
NAV.start = (al, o = {}) => { unlock(); void load(al, {queue: o.queue || [], ctx: o.ctx || null, autoplay: o.autoplay !== false, now: true, ...(o.at ? {at: o.at} : {})}); };
NAV.play = (al, o = {}) => { if (wantsFull()) go("deck"); NAV.start(al, o); if (view !== "deck") go("deck"); };
NAV.listen = (al, o = {}) => { unlock(); void load(al, {queue: o.queue || [], ctx: o.ctx || null, autoplay: true, now: true, aside: true, ...(o.at ? {at: o.at} : {})}).then(ok => { if (!ok && P.al === al && P.state === "ready" && P.msg) toast(P.msg); }); mini(); };
NAV.shop = al => { go("shop"); showShop(al || null); };
NAV.scene = (id, o) => { go("atlas"); openGenre(id, o || {}); };
NAV.artist = (n, o) => openArtist(n, o);
NAV.bac = (id, dec) => { bacSet(id, dec); go("bac"); };
NAV.refresh = () => { if (view === "coll") showColl(); else if (view === "prof") { showProf(); refreshSettings(); } };

/* ---------- mini-lecteur (au-dessus des onglets, hors platine) ---------- */
const M = $("mini");
function mini() {
  const show = !!P.al && view !== "deck";
  M.hidden = !show; document.body.classList.toggle("hasmini", show);
  if (!show) return;
  if (M.__al !== P.al) {
    M.__al = P.al; M.textContent = "";
    const c = cover(P.al); c.classList.add("mv");
    const d = el("div", "mt"); d.append(el("b", "", P.al.t), el("span", "", P.al.a));
    const pp = svgBtn("mp", ICON.play, T("Lecture / pause"), e => { e.stopPropagation(); if (onVideo()) go("deck"); tapPlay(); });
    const bar = el("div", "mbar"); bar.appendChild(el("i"));
    M.append(c, d, pp, bar);
  }
  const pp = M.querySelector(".mp"); if (pp) pp.innerHTML = ["playing", "starting", "flip"].includes(P.state) ? ICON.pause : ICON.play;
  const sp = M.querySelector(".mt span"); const t = current(); if (sp) sp.textContent = P.al.a + (t && P.state !== "ready" ? " · " + t.t : "");
  M.classList.toggle("pl", P.state === "playing");
}
M.addEventListener("click", () => { if (P.al) go("deck"); });
on("state", mini); on("track", mini); on("load", () => { M.__al = null; light("deck", P.al); mini(); });
on("time", () => { if (M.hidden) return; const {t, d} = time(); const i = M.querySelector(".mbar i"); if (i) i.style.width = Math.min(100, d ? t / d * 100 : 0) + "%"; });

/* ---------- onglets ---------- */
document.querySelectorAll("#tabs button").forEach(b => b.addEventListener("click", () => {
  const v = b.dataset.v;
  if (v === view) { const s = $("v-" + v); if (v === "atlas") { const g = atlasGlobe(); if (g) g.reset(); } else if (s) s.scrollTo({top: 0, behavior: "smooth"}); if (v === "shop") showShop(null); return; }
  go(v);
}));
$("scrim").addEventListener("click", () => closeSheet());
initDock(go); initLens($("app")); initFit();

/* ---------- langue : textes fixes de la page, et changement en direct (sans recharger) ---------- */
const TAB_NAMES = {atlas: tk("Atlas"), bac: tk("Bac"), deck: tk("Platine"), shop: tk("Shop"), comm: tk("Communauté"), coll: tk("Collection"), prof: tk("Profil")};
function relabel() {
  document.title = T("Tuneaway · Atlas musical");
  document.querySelector('meta[name="description"]')?.setAttribute("content", T("Découvrir la musique du monde, lieu par lieu, époque par époque, disque par disque."));
  document.querySelectorAll("#tabs button").forEach(b => { const s = b.querySelector("span"); if (s && TAB_NAMES[b.dataset.v]) s.textContent = T(TAB_NAMES[b.dataset.v]); });
  document.querySelectorAll(".view").forEach(s => { const k = TAB_NAMES[s.id.slice(2)]; if (k) s.setAttribute("aria-label", T(k)); });
  M.setAttribute("aria-label", T("Ouvrir la platine"));
}
onLang(() => {
  closeLayers(true);                   // un plein écran ouvert garde ses mots : on le referme (sauf les Réglages, qui se redisent)
  closeSheet(); relabel(); relabelAtlas(); refreshDeck(); refreshBac();
  if (view === "shop") showShop(); else if (view === "coll") showColl(); else if (view === "prof") showProf(); else if (view === "comm") showCommunity();
  M.__al = null; mini();
});

/* ---------- démarrage (appelé par main.ts, une fois la langue prête) ---------- */
let started = false;
export function start() {
  if (started) return; started = true;
  applyText(); relabel(); onLost(() => queueMicrotask(() => toast(T("Mémoire pleine ou bloquée : ce que tu ajoutes ne sera pas gardé."))));   // après le « Coup de cœur » de l'écran, qui l'effacerait
  initBack({canStep: () => view !== "atlas", step: () => { if (view === "shop" && shopDeep()) showShop(null); else go(view === "deck" && back !== "deck" ? back : "atlas"); }});
  initKeys({has: () => !!P.al, view: () => view, toggle: tapPlay, next, prev});
  mountAtlas($("v-atlas")); mountBac($("v-bac")); mountDeck($("v-deck")); mountShop($("v-shop")); mountCommunity($("v-comm")); mountColl($("v-coll")); mountProf($("v-prof"));
  go("atlas");
  try { const v = sessionStorage.getItem("ph17auth:vue"); sessionStorage.removeItem("ph17auth:vue"); if (v && v !== "atlas" && $("v-" + v)) go(v); } catch (e) { /* */ }   // rechargée pour prendre la version du compte : même onglet
  restore().then(ok => { if (ok) { light("deck", P.al); mini(); } }).catch(() => {});
  /* liens reçus : un bac (#bac=…), un avis (#avis=…), un résultat du défi (#defi=…) ou une invitation (#ami=…) */
  const sharedRev = readReviewLink(location.hash);
  if (sharedRev) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* */ } setTimeout(() => importReview(sharedRev), 400); }
  const shared = readCrateLink(location.hash);
  if (shared) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* */ } setTimeout(() => importCrate(shared), 400); }
  const invited = readInviteLink(location.hash), invite = i => { void import("../features/quiz/ui-friends").then(x => x.openInvite(i)).catch(() => {}); };
  if (invited) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* */ } setTimeout(() => invite(invited), 400); }
  const sharedQuiz = readQuizLink(location.hash);
  if (sharedQuiz) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* */ } setTimeout(() => openResult(sharedQuiz), 400); }
  /* un mélange reçu : « Rap + Flamenco, ça donne quoi ? » (#melange=rap,flamenco) */
  const isMix = h => /^#melange=[a-z]+,[a-z]+$/.test(h || ""), openMix = h => { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* */ } closeSheet(); void Promise.all([import("../features/melange/ui-melange"), import("../features/melange/mixes")]).then(([u, m]) => u.openMelange({mix: m.readMix(h)})).catch(() => toast(T("Le Mélangeur n'a pas pu s'ouvrir : vérifie ta connexion."))); };
  const sharedMix = isMix(location.hash) ? location.hash : ""; if (sharedMix) setTimeout(() => openMix(sharedMix), 400);
  /* une année reçue : « Ce que le monde écoutait en 1987 » (#annee=1987) */
  const yearIn = h => { const m = /^#annee=(\d{4})$/.exec(h || ""); return m ? +m[1] : 0; }, openYearIn = y => { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* */ } closeSheet(); go("atlas"); setTimeout(() => openYear(y), 500); };
  const sharedYear = yearIn(location.hash); if (sharedYear) setTimeout(() => openYearIn(sharedYear), 400);
  /* premier lancement : écran d'accueil (langue, installation, visite guidée), une seule fois ; jamais devant un lien reçu.
     Le globe s'arrête dessous (rien ne tourne pour rien) et repart à la fermeture. */
  listenInstall();
  if (needsWelcome() && !sharedRev && !shared && !sharedQuiz && !invited && !sharedMix && !sharedYear) { stopGlobe(); showWelcome({onClose: () => { if (view === "atlas") startGlobe(); }}); }
  /* compte en ligne (lot 4) : seulement si une session existe ; un lien reçu n'est jamais recouvert */
  bindCalm(() => !["playing", "starting", "loading", "flip"].includes(P.state) && !$("sheet").classList.contains("on") && !document.querySelector(".quiz,.musee,.layer,.tour,.welcome,.vol,.view.on .rtm") && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || ""));
  initAccount({quiet: !!(sharedRev || shared || sharedQuiz || invited || sharedMix || sharedYear)});
  /* invitation acceptée avant d'avoir un compte : reprise une fois connecté, si aucune fiche n'est ouverte */
  if (!invited && pendingInvite()) { let done = false; const resume = () => { if (done || !accountUser()) return; done = true; setTimeout(() => { const p = pendingInvite(); if (p && !$("sheet").classList.contains("on")) invite(p); }, 1500); }; onAccount(resume); resume(); }
  /* demandes d'ami et amis arrivés par mon lien : à l'ouverture, au retour dans l'appli, à la connexion */
  setTimeout(() => void checkNews(), 3000); onAccount(() => { if (!accountUser()) void checkNews(); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) void checkNews(); });
  /* compteur de visites anonyme (point 11) : « +1 aujourd'hui », une fois par jour, après le démarrage */
  setTimeout(() => { try { countVisit(); } catch (e) { /* */ } }, 4000);
  window.addEventListener("hashchange", () => { if (isMix(location.hash)) { openMix(location.hash); return; } const yr = yearIn(location.hash); if (yr) { openYearIn(yr); return; } const am = readInviteLink(location.hash); if (am) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* */ } closeSheet(); invite(am); return; } const qz = readQuizLink(location.hash); if (qz) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* */ } closeSheet(); openResult(qz); return; } const rv = readReviewLink(location.hash); if (rv) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* */ } importReview(rv); return; } const d = readCrateLink(location.hash); if (d) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* */ } importCrate(d); } });
  if ("serviceWorker" in navigator && /^https?:/.test(location.protocol) && !/localhost|127\.0\.0\.1/.test(location.hostname)) navigator.serviceWorker.register("sw.js").catch(() => {});
  window.addEventListener("online", () => toast(T("De retour en ligne")));
  window.addEventListener("offline", () => toast(T("Hors ligne · ta sélection reste consultable")));
  window.__app = {P, go, NAV, get view() { return view; }, SET, globe: () => atlasGlobe()};
}
