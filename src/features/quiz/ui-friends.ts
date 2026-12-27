/* =====================================================================
   DÉFI ENTRE AMIS : suivre quelqu'un, classement du jour (demandes : community/follow.ts). Chargé à la demande.
   ===================================================================== */
import {el, btn, openSheet, closeSheet, toast, emptyState, ICON} from "../../core/dom";
import {fmtDate, fmtNum, t as T} from "../../i18n/i18n";
import {accountUser} from "../account/account";
import {getProfile, myProfile, myId, type PubProfile} from "../community/public";
import {invalidateFeed, needLogin, openProfile, profileSetup, pubAvatar} from "../community/ui-public";
import {acceptInvite, board, findPeople, following, friendsReady, inviteReady, join, joined, keepInvite, leave, myInvite, readInviteLink, sendToday, setFollow, type BoardRow, type Invite} from "../community/follow";
import {dayItems} from "./quiz";
import {openResult} from "./ui-quiz";

const err = (e: unknown): string => e instanceof Error && e.message ? e.message : T("Ça n'a pas marché. Réessaie.");
/** compte, puis pseudo public ; vrai = prêt (sinon la fiche qu'il faut est ouverte, et then() suit une fois le pseudo choisi) */
async function ready(then: () => void): Promise<boolean> {
  if (!accountUser()) { needLogin(T("Pour suivre tes amis et voir leurs scores, il faut un compte (gratuit).")); return false; }
  if (await myProfile()) return true;
  profileSetup(() => then()); return false;
}

/** bouton « Suivre » / « Ne plus suivre » ; rien si la personne n'existe pas, si c'est moi, ou si la base n'est pas prête */
export async function followButton(uid: string, box: HTMLElement, o: {cls?: string; p?: PubProfile; done?: () => void} = {}) {
  if (uid === myId() || !await friendsReady()) return;
  const p = o.p || await getProfile(uid); if (!p) return;
  let on = accountUser() ? (await following()).has(uid) : false, busy = false; const cls = o.cls || "big";
  const b = btn(cls, null, () => void flip()), draw = () => { b.className = cls + (on ? " ghost" : " cop"); const full = on ? T("Ne plus suivre {0}", {0: p.pseudo}) : T("Suivre {0}", {0: p.pseudo}); b.textContent = cls === "pill" ? (on ? T("Ne plus suivre") : T("Suivre")) : full; b.setAttribute("aria-label", full); };
  const flip = async () => {
    if (busy) return; busy = true;
    try { if (await ready(() => void flip())) { await setFollow(uid, !on); on = !on; invalidateFeed(); draw(); toast(on ? T("Tu suis {0}", {0: p.pseudo}) : T("Tu ne suis plus {0}", {0: p.pseudo})); o.done?.(); } } catch (e) { toast(err(e)); }
    busy = false;
  };
  draw(); box.appendChild(b);
}

/* ---------- la fiche « Amis » : inviter, classement du jour, chercher ---------- */
export async function openFriends() {
  let inv = false;
  try { if (!await ready(() => void openFriends())) return; inv = await inviteReady(); } catch (e) { toast(err(e)); return; }
  const root = el("div", "sh-pad qz-fr"), list = el("div"), on = joined();
  root.append(el("div", "kick", fmtDate(new Date(), {weekday: "long", day: "numeric", month: "long"})), el("h2", "sh-h", T("Amis")));
  if (!on) root.appendChild(el("p", "sh-sub", T("Tes amis voient ton score du défi du jour, et tu vois le leur.")));
  if (inv) {
    /* le lien est prêt avant l'appui : l'iPhone n'ouvre le partage que tout de suite après le doigt */
    let url = ""; const got = myInvite().then(u => { url = u; }); got.catch(() => {});
    const b = btn("big cop", null, async () => { try { if (!url) await got; await shareInvite(url); if (!joined()) { await join(); void openFriends(); } } catch (e) { toast(err(e)); } });
    b.innerHTML = ICON.friends; b.appendChild(el("span", "", T("Inviter un ami"))); root.appendChild(b);
  }
  if (!on) root.appendChild(btn("big " + (inv ? "ghost" : "cop") + " qz-join", T("Rejoindre le classement"), async () => { try { await join(); } catch (e) { toast(err(e)); } void openFriends(); }));
  const again = () => { list.textContent = ""; list.appendChild(el("p", "cm-wait", T("Chargement…"))); void sendToday().catch(() => {}).then(() => board()).then(L => {
    list.textContent = ""; L.filter(r => on || !r.me).forEach((r, i) => list.appendChild(line(r, i)));
    if (!L.some(r => !r.me)) list.appendChild(emptyState({icon: ICON.friends, text: T("Pas encore d'amis")}));
  }).catch(e => { list.textContent = ""; list.appendChild(el("p", "muted", err(e))); }); };
  root.appendChild(list);
  /* chercher quelqu'un par son pseudo ; un lien d'ami collé ici marche aussi (sur iPhone, un lien s'ouvre dans Safari, pas dans l'appli installée) */
  const lab = el("label", "pfield"), inp = el("input"), found = el("div"); inp.type = "search"; inp.maxLength = 300; inp.autocomplete = "off"; inp.spellcheck = false; inp.enterKeyHint = "search"; inp.setAttribute("autocapitalize", "none");
  lab.append(el("span", "", inv ? T("Chercher un pseudo ou coller un lien") : T("Chercher un pseudo")), inp); root.append(lab, found); let t = 0, tok = 0;
  inp.addEventListener("input", () => { clearTimeout(t); const my = ++tok, v = inp.value, link = readInviteLink(v); if (link) { void openInvite(link); return; } t = window.setTimeout(() => { void findPeople(v).then(P => {
    if (my !== tok) return; found.textContent = "";
    if (!P.length) { if (v.trim().length > 1) found.appendChild(el("p", "muted", T("Personne avec ce pseudo."))); return; }
    P.forEach(p => { const n = el("div", "cm-brow"), who = btn("qz-frp", null, () => openProfile(p.id)); who.append(pubAvatar(p), el("b", "", p.pseudo)); n.appendChild(who); found.appendChild(n); void followButton(p.id, n, {cls: "pill", p, done: again}).catch(() => {}); });
  }).catch(e => { if (my === tok) { found.textContent = ""; found.appendChild(el("p", "muted", err(e))); } }); }, 350); });
  if (on) root.appendChild(btn("big ghost qz-leave", T("Quitter le classement"), async () => { if (!confirm(T("Quitter le classement ? Tes scores en ligne seront effacés."))) return; try { await leave(); closeSheet(); toast(T("C'est fait.")); } catch (e) { toast(err(e)); } }));
  openSheet(root, {tall: true, closeButton: true}); again();
}
async function shareInvite(url: string) {
  const text = T("Deviens mon ami sur Tuneaway :");
  try { if (navigator.share) { await navigator.share({text: text + "\n" + url}); return; } } catch (e) { if ((e as DOMException)?.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(url); toast(T("Lien copié")); } catch (e) { prompt(T("Copie ce lien :"), url); }
}

/* ---------- invitation reçue par lien ---------- */
export async function openInvite(i: Invite) {
  if (i.id === myId()) { keepInvite(null); toast(T("C'est ton propre lien : envoie-le à un ami.")); return; }
  let p: PubProfile | null = null;
  try { p = await getProfile(i.id); } catch (e) { toast(err(e)); return; }
  const root = el("div", "sh-pad qz-inv");
  if (!p) { keepInvite(null); root.appendChild(emptyState({icon: ICON.friends, title: T("Profil introuvable"), text: T("Ce profil n'existe plus.")})); openSheet(root, {closeButton: true}); return; }
  const who = p; let busy = false;
  const go = async () => {
    if (busy) return; busy = true;
    try {
      keepInvite(i);                                                                                // pas encore de compte : l'invitation attend
      if (await ready(() => void openInvite(i))) { await acceptInvite(i); keepInvite(null); await join().catch(() => {}); invalidateFeed(); toast(T("{0} et toi êtes amis", {0: who.pseudo})); void openFriends(); }
    } catch (e) { keepInvite(null); toast(err(e)); }
    busy = false;
  };
  const ok = btn("big cop", T("Devenir amis"), () => void go());
  root.append(pubAvatar(p, "avatar big"), el("h2", "sh-h", T("{0} t'invite", {0: p.pseudo})), el("p", "sh-sub", T("Vous verrez chacun le score de l'autre au défi du jour.")), ok);
  openSheet(root, {closeButton: true});
}
function line(r: BoardRow, i: number) {
  const s = r.s, b = btn("qz-frow" + (r.me ? " me" : ""), null, () => {
    if (!s) { if (!r.me) openProfile(r.p.id); return; }
    closeSheet(); openResult({mode: "day", day: s.day, by: r.p.pseudo, uid: r.me ? null : r.p.id, pts: s.rounds, items: dayItems(s.day, s.picks, s.sig)}, r.me, () => void openFriends());
  });
  b.append(el("span", "qz-rk", s ? String(i + 1) : "–"), pubAvatar(r.p), el("b", "", r.p.pseudo + (r.me ? T(" (toi)") : "")), el("i", s ? "" : "no", s ? fmtNum(r.total) : T("Pas encore joué")));
  return b;
}
