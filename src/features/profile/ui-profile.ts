/* =====================================================================
   ÉCRAN PROFIL (29/12, refait le 30/12) : tout ce qui est « moi », séparé des disques (qui restent dans Collection).
   · Mon pseudo en titre, ma photo en étiquette d'un vinyle qui s'allume avec l'XP, mon grade ; le compte à créer s'il n'y en a pas.
   · Trois portes en images : mes vinyles, mes avis, mes amis ; puis la question du jour.
   · Deux onglets : Passeport · Avis. « Réglages », en haut à droite, ouvre sa propre page (settings/ui-settings.ts).
   ===================================================================== */
import "./profile.css";
import {el, btn, cover, ICON, emptyState} from "../../core/dom";
import {SET, saveSet, onChange, owned, myReviews, profile, type Review} from "../../core/store";
import {light} from "../../app/aura";
import {NAV} from "../../app/nav";
import {accountReady, accountUser, onAccount} from "../account/account";
import {openAuth} from "../account/ui-account";
import {avatar, profileCard, showColl} from "../collection/ui-coll";
import {tastesBar} from "../tastes/ui-tastes";
import {slow} from "../../core/util";
import {unroll} from "../../shared/unroll";
import {drawPass} from "../passport/ui-passport";
import {openSettings, refreshSettings, settingsOpen} from "../settings/ui-settings";
import {initDiscogs} from "../collection/ui-discogs";
import {myBy, reviewCard, pickForReview} from "../community/ui-community";
import {friendsSheet, openProfile, profileSetup, pubAvatar} from "../community/ui-public";
import {myProfile} from "../community/public";
import {friendFaces} from "../community/follow";
import type {PubProfile} from "../community/public";
import {t as T, tk, tn, fmtNum} from "../../i18n/i18n";

type Tab = "pass" | "rev";
const TABS: [Tab, string][] = [["pass", tk("Passeport")], ["rev", tk("Avis")]];
const known = (t: unknown): t is Tab => TABS.some(([id]) => id === t);
const FEED = unroll<Review>(16);
let V: HTMLElement | null = null, tab: Tab = known(SET.profTab) ? SET.profTab : "pass", was = "";
const here = () => NAV.view() === "prof";
export function mountProf(view: HTMLElement) {
  V = view; onChange(w => { if (w !== "press" && here()) showProf(); });
  /* le compte change d'état souvent (envoi, copie…) : on ne redessine que si ça se voit */
  onAccount(() => { if (here() && was !== (accountUser()?.id || "")) showProf(); if (settingsOpen()) refreshSettings(); });
  initDiscogs(() => { if (settingsOpen()) refreshSettings(); });
}
/* ---------- trois portes : mes disques, le dernier noté, mes amis ---------- */
const sleeve = (icon: string) => { const d = el("div", "cov none"); d.innerHTML = icon; return d; };
function vinylPic() { const p = el("div", "pr-pic fan"), L = owned().slice(0, 3); if (L.length) L.forEach(o => p.appendChild(cover(o))); else p.appendChild(sleeve(ICON.vinyl)); return p; }
function reviewPic(r?: Review) { const p = el("div", "pr-pic"); if (r) p.append(cover(r), el("b", "", fmtNum(r.note))); else p.appendChild(sleeve(ICON.star)); return p; }
function friendPic(L: PubProfile[]) {
  const p = el("div", "pr-pic faces"); if (L.length) { L.forEach(f => p.appendChild(pubAvatar(f, "avatar"))); return p; }
  const plus = el("div", "avatar add"); plus.innerHTML = ICON.plus; p.append(avatar(), plus); return p;
}
export function showProf(t?: string, jump = false) {
  if (!V) return;
  if (t === "set") { openSettings(); return; }
  if (known(t)) { tab = t; SET.profTab = t; saveSet(); }
  const view = V, top = view.scrollTop, u = accountUser(); was = u?.id || ""; view.textContent = ""; FEED.end(); light("prof", profile().photo);
  const h = el("header", "vhead"), tt = el("div"); tt.append(el("h1", "", SET.name || T("Profil"))); h.appendChild(tt); if (profile().status) tt.appendChild(el("p", "pstatus", profile().status));
  const st = btn("pill pr-set", null, () => openSettings()); st.innerHTML = ICON.tune; st.append(el("span", "", T("Réglages"))); h.appendChild(st); view.appendChild(h);
  const card = profileCard(), acts = card.querySelector(".pacts")!; view.appendChild(card);
  if (accountReady()) acts.appendChild(btn("pill", T("Profil public"), () => { if (!u) { profileSetup(); return; } void myProfile().then(p => { if (p) openProfile(p.id); else profileSetup(x => openProfile(x.id)); }).catch(() => profileSetup()); }));
  if (accountReady() && !u) {
    const j = el("section", "pr-join"), two = el("div", "pr-two");
    two.append(btn("big cop", T("Créer un compte"), () => openAuth("signup")), btn("big ghost", T("Se connecter"), () => openAuth("login")));
    j.append(el("p", "", T("Tout est gardé dans ton compte, le même sur tous tes appareils.")), two); view.appendChild(j);
  }
  const R = myReviews().slice().sort((a, b) => b.at - a.at), O = owned().length, n = el("div", "pr-nums");
  const door = (pic: HTMLElement, l: string, go: () => void) => { const b = btn("pr-num", null, go); b.append(pic, el("span", "", l)); n.appendChild(b); return b; };
  door(vinylPic(), O ? tn(O, "{n} vinyle", "{n} vinyles") : T("Vinyles"), () => { NAV.go("coll"); showColl("vinyls"); });
  door(reviewPic(R[0]), R.length > 1 ? T("{n} avis", {n: fmtNum(R.length)}) : R.length ? T("Un avis") : T("Avis"), () => showProf("rev", true));
  if (accountReady()) { const f = door(friendPic([]), T("Inviter un ami"), () => friendsSheet()); if (u) void friendFaces().then(s => { if (s.n) f.replaceChildren(friendPic(s.L), el("span", "", tn(s.n, "{n} ami", "{n} amis"))); }).catch(() => { /* hors ligne : on peut toujours inviter */ }); }
  const day = el("section", "pr-day"); day.appendChild(tastesBar()); view.append(n, day);
  const seg = el("div", "seg coll");
  TABS.forEach(([id, lb]) => { const b = btn(tab === id ? "on" : "", null, () => showProf(id)); b.append(el("span", "", T(lb))); if (id === "rev" && R.length) b.append(el("i", "", String(R.length))); seg.appendChild(b); });
  const body = el("div", "cbody"); view.append(seg, body);
  if (tab === "pass") drawPass(body); else {
    if (R.length) { body.appendChild(btn("big cop write", T("Écrire un avis"), () => pickForReview())); const list = el("div", "cm-feed"), who = myBy(); body.appendChild(list); FEED.draw(list, view, R, r => reviewCard(r, {who})); }
    else { body.appendChild(emptyState({cls: "cm-empty", icon: ICON.star, title: T("Ton premier avis t'attend"), text: T("Note un disque ou un morceau sur 10, écris quelques lignes, puis partage le lien à tes proches.")})); body.appendChild(btn("big cop write", T("Écrire un avis"), () => pickForReview())); }
  }
  view.scrollTop = top; if (jump) view.scrollTo({top: Math.max(0, seg.offsetTop - parseFloat(getComputedStyle(view).scrollPaddingTop || "0")), behavior: slow ? "auto" : "smooth"});   // « 3 avis » : on y va, ils sont plus bas
}
