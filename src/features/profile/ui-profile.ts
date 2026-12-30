/* =====================================================================
   ÉCRAN PROFIL (29/12) : tout ce qui est « moi », séparé des disques (qui restent dans Collection).
   · En haut : compte à créer s'il n'y en a pas, puis photo, pseudo, statut, bio, grade, XP, « Mes goûts ».
   · Compteurs : vinyles, avis, amis (chacun ouvre sa liste) ; inviter un ami, profil public.
   · Deux onglets : Passeport · Avis. « Réglages », en haut à droite, ouvre sa propre page (settings/ui-settings.ts).
   ===================================================================== */
import "./profile.css";
import {el, btn, ICON, emptyState} from "../../core/dom";
import {SET, saveSet, onChange, owned, myReviews, profile} from "../../core/store";
import {light} from "../../app/aura";
import {NAV} from "../../app/nav";
import {accountReady, accountUser, onAccount} from "../account/account";
import {openAuth} from "../account/ui-account";
import {profileCard, showColl} from "../collection/ui-coll";
import {drawPass} from "../passport/ui-passport";
import {openSettings, refreshSettings, settingsOpen} from "../settings/ui-settings";
import {initDiscogs} from "../collection/ui-discogs";
import {reviewCard, pickForReview} from "../community/ui-community";
import {friendsSheet, openProfile, profileSetup} from "../community/ui-public";
import {myProfile} from "../community/public";
import {following} from "../community/follow";
import {t as T, tk} from "../../i18n/i18n";

type Tab = "pass" | "rev";
const TABS: [Tab, string][] = [["pass", tk("Passeport")], ["rev", tk("Avis")]];
const known = (t: unknown): t is Tab => TABS.some(([id]) => id === t);
let V: HTMLElement | null = null, tab: Tab = known(SET.profTab) ? SET.profTab : "pass", was = "";
const here = () => NAV.view() === "prof";
export function mountProf(view: HTMLElement) {
  V = view; onChange(() => { if (here()) showProf(); });
  /* le compte change d'état souvent (envoi, copie…) : on ne redessine que si ça se voit */
  onAccount(() => { if (here() && was !== (accountUser()?.id || "")) showProf(); if (settingsOpen()) refreshSettings(); });
  initDiscogs(() => { if (settingsOpen()) refreshSettings(); });
}
export function showProf(t?: string) {
  if (!V) return;
  if (t === "set") { openSettings(); return; }
  if (known(t)) { tab = t; SET.profTab = t; saveSet(); }
  const view = V, top = view.scrollTop, u = accountUser(); was = u?.id || ""; view.textContent = ""; light("prof", profile().photo);
  const h = el("header", "vhead"), tt = el("div"); tt.append(el("h1", "", T("Profil"))); h.appendChild(tt);
  const st = btn("pill pr-set", null, () => openSettings()); st.innerHTML = ICON.tune; st.append(el("span", "", T("Réglages"))); h.appendChild(st); view.appendChild(h);
  if (accountReady() && !u) {
    const j = el("section", "pr-join"), two = el("div", "pr-two");
    two.append(btn("big cop", T("Créer un compte"), () => openAuth("signup")), btn("big ghost", T("Se connecter"), () => openAuth("login")));
    j.append(el("p", "", T("Tout est gardé dans ton compte, le même sur tous tes appareils.")), two); view.appendChild(j);
  }
  const card = profileCard(), rank = card.querySelector(".pgrade"); view.appendChild(card);
  const R = myReviews().slice().sort((a, b) => b.at - a.at), n = el("div", "pr-nums");
  const num = (v: string, l: string, go: () => void) => { const b = btn("pr-num", null, go), x = el("b", "", v); b.append(x, el("span", "", l)); n.appendChild(b); return x; };
  num(String(owned().length), T("Vinyles"), () => { NAV.go("coll"); showColl("vinyls"); });
  num(String(R.length), T("Avis"), () => showProf("rev"));
  if (accountReady()) { const f = num(u ? "…" : "0", T("Amis"), () => friendsSheet()); if (u) void following().then(s => { f.textContent = String(s.size); }).catch(() => { f.textContent = "0"; }); }
  card.insertBefore(n, rank);
  if (accountReady()) {
    const two = el("div", "pr-two pr-acts"), inv = btn("big ghost", T("Inviter un ami"), () => friendsSheet());
    two.append(inv, btn("big ghost", T("Profil public"), () => { if (!u) { profileSetup(); return; } void myProfile().then(p => { if (p) openProfile(p.id); else profileSetup(x => openProfile(x.id)); }).catch(() => profileSetup()); }));
    card.insertBefore(two, rank);
  }
  const seg = el("div", "seg coll");
  TABS.forEach(([id, lb]) => { const b = btn(tab === id ? "on" : "", null, () => showProf(id)); b.append(el("span", "", T(lb))); if (id === "rev" && R.length) b.append(el("i", "", String(R.length))); seg.appendChild(b); });
  const body = el("div", "cbody"); view.append(seg, body);
  if (tab === "pass") drawPass(body); else {
    if (R.length) { body.appendChild(btn("big cop write", T("Écrire un avis"), () => pickForReview())); const list = el("div", "cm-feed"); R.forEach(r => list.appendChild(reviewCard(r))); body.appendChild(list); }
    else { body.appendChild(emptyState({cls: "cm-empty", icon: ICON.star, title: T("Ton premier avis t'attend"), text: T("Note un disque ou un morceau sur 10, écris quelques lignes, puis partage le lien à tes proches.")})); body.appendChild(btn("big cop write", T("Écrire un avis"), () => pickForReview())); }
  }
  view.scrollTop = top;
}
