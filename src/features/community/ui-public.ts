/* =====================================================================
   COMMUNAUTÉ PUBLIQUE : le fil « Tout le monde », les profils publics, signaler / bloquer, la modération.
   · Lecture ouverte à tous ; publier, signaler, bloquer = compte Tuneaway.
   · Règles affichées à la création du profil public ; masqué après 3 signalements de personnes différentes.
   ===================================================================== */
import {appealLink} from "../legal/legal";
import {el, btn, ICON, openSheet, closeSheet, toast, emptyState} from "../../core/dom";
import {SET, profile, saveProfile, setReviewPub, myReviews, type Review} from "../../core/store";
import {accountUser} from "../account/account";
import {t as T, tk, tn} from "../../i18n/i18n";
import {feed, getProfile, reviewsOf, myProfile, knownProfile, saveMyProfile, setMyPhoto, matchPhoto, photoSettled, photoTodo, publish, unpublish, report, block, unblock, myBlocks,
  isAdmin, modQueue, modSetHidden, modDelete, avatarUrl, asReview, pseudoError, myId, itemKey, PAGE, PSEUDO_MAX,
  clearLikes, type PubReview, type PubProfile, type Reason, type ModItem} from "./public";
import {following} from "./follow";
import {reviewCard, myBy} from "./ui-community";

/* chargés à la demande : l'écran Communauté reste léger */
const openAuth = (m: "login" | "signup") => { void import("../account/ui-account").then(x => x.openAuth(m)); };
const squarePhoto = (f: Blob) => import("../collection/ui-coll").then(x => x.squarePhoto(f));
const err = (e: unknown): string => e instanceof Error && e.message ? e.message : T("Ça n'a pas marché. Réessaie.");

/* ---------- pastille : photo publique ou initiale ---------- */
export function pubAvatar(p: Pick<PubProfile, "id" | "photo_v" | "photo_hidden" | "pseudo"> | null, cls = "avatar sm") {
  const a = el("div", cls), initial = () => { a.textContent = ((p && p.pseudo) || "?").slice(0, 1).toUpperCase(); };
  const url = avatarUrl(p);
  if (url) { const im = new Image(); im.alt = ""; im.decoding = "async"; im.onerror = () => { im.remove(); initial(); }; im.src = url; a.appendChild(im); } else initial();
  return a;
}

/* ---------- se connecter d'abord ---------- */
export function needLogin(why: string) {
  const root = el("div", "sh-pad");
  root.append(el("div", "kick", T("Communauté")), el("h2", "sh-h", T("Un compte Tuneaway est nécessaire")), el("p", "sh-sub", why));
  root.append(btn("big cop", T("Créer un compte"), () => openAuth("signup")), btn("big ghost", T("Se connecter"), () => openAuth("login")));
  openSheet(root, {closeButton: true});
}
const loginWhy = () => T("Lire la Communauté est ouvert à tous. Pour publier, signaler ou bloquer, il faut un compte (gratuit).");

/* ---------- le fil « Tout le monde » (gardé en mémoire : revenir sur l'écran ne recharge pas tout) ---------- */
interface Feed { only: string[] | null; items: PubReview[]; more: boolean; at: number; uid: string | null; err: string | null; busy: boolean }
let F: Feed | null = null, FA: Feed | null = null;
export const invalidateFeed = () => { F = FA = null; };
/** photo changée dans la Collection : la Communauté suit (rien n'est publié si je n'y ai pas de profil) */
export async function pushPhoto(jpeg: string | null) { photoTodo(); try { if (await matchPhoto(jpeg)) { invalidateFeed(); redraw(); } } catch (e) { toast(T("Ta photo n'a pas pu changer dans la Communauté. Réessaie dans un moment.")); } }
/** à l'ouverture de la Communauté : un envoi raté est refait, sans rien dire */
export function checkPhoto() { void matchPhoto(profile().photo).then(ok => { if (ok) { invalidateFeed(); redraw(); } }).catch(() => {}); }
let redraw: () => void = () => {};

export function publicFeed(box: HTMLElement, again: () => void, friends = false) {
  redraw = again;
  const uid = myId(); let f = friends ? FA : F;
  if (!f || f.uid !== uid || (!f.busy && Date.now() - f.at > 120e3)) {
    clearLikes(); f = {only: friends ? [] : null, items: [], more: false, at: Date.now(), uid, err: null, busy: true}; if (friends) FA = f; else F = f; void load(f, false);
  }
  if (f.busy && !f.items.length) { box.appendChild(el("p", "cm-wait", T("Chargement du fil…"))); return; }
  if (f.err && !f.items.length) {
    box.appendChild(emptyState({cls: "cm-empty", icon: ICON.globe, title: T("Le fil ne répond pas"), text: f.err, action: btn("pill", T("Réessayer"), () => { invalidateFeed(); redraw(); })}));
    return;
  }
  if (!f.items.length && friends) {
    const none = !f.only || !f.only.length;
    box.appendChild(emptyState({cls: "cm-empty", icon: ICON.friends, title: none ? T("Pas encore d'amis") : T("Tes amis n'ont rien publié"), text: none ? T("Invite quelqu'un : ses avis arriveront ici.") : T("Leurs avis arriveront ici."), action: btn("pill cop", T("Amis"), () => friendsSheet())}));
    return;
  }
  if (!f.items.length) {
    box.appendChild(emptyState({cls: "cm-empty", icon: ICON.globe, title: T("Personne n'a encore publié"), text: T("Écris le premier avis : il apparaîtra ici pour tout le monde.")}));
    return;
  }
  const list = el("div", "cm-feed"); f.items.forEach(p => list.appendChild(pubCard(p))); box.appendChild(list);
  if (f.more) box.appendChild(btn("pill cm-more", f.busy ? T("Chargement…") : T("Voir plus"), () => { if (!f.busy) { f.busy = true; redraw(); void load(f, true); } }));
  else if (f.err) box.appendChild(el("p", "cm-wait", f.err));
}
/** la fiche « Amis » (invitation, classement, recherche) */
export const friendsSheet = () => { void import("../quiz/ui-friends").then(x => x.openFriends()).catch(() => toast(T("Ça n'a pas marché. Réessaie."))); };
async function load(f: Feed, next: boolean) {
  try {
    if (f.only && !next) f.only = f.uid ? [...await following(true)] : [];
    if (f.only && !f.only.length) { f.busy = false; if (f === F || f === FA) redraw(); return; }
    const last = next && f.items.length ? f.items[f.items.length - 1].created_at : undefined;
    const got = await feed(last, f.only || undefined);
    const seen = new Set(f.items.map(x => x.id));
    f.items = f.items.concat(got.filter(x => !seen.has(x.id))); f.more = got.length >= PAGE; f.err = null;
  } catch (e) { f.err = err(e); }
  f.busy = false;
  if (F === f || FA === f) redraw();
}

/* ---------- une carte du fil ---------- */
export function pubCard(p: PubReview, o: {compact?: boolean} = {}) {
  return reviewCard(asReview(p), {...o, pub: p});
}
/** « ⋯ » sur l'avis de quelqu'un d'autre */
export function moreSheet(p: PubReview) {
  const who = p.author ? p.author.pseudo : T("Anonyme"), root = el("div", "sh-pad cm-menu");
  root.append(el("div", "kick", T("Avis de {0}", {0: who})), el("h2", "sh-h", p.track || p.title));
  root.append(
    btn("cm-mrow", T("Voir le profil"), () => openProfile(p.user_id)),
    btn("cm-mrow", T("Signaler l'avis"), () => reportSheet({review: p.id}, who)),
    btn("cm-mrow", T("Signaler le profil"), () => reportSheet({profile: p.user_id}, who)),
    btn("cm-mrow warn", T("Bloquer {0}", {0: who}), () => blockUser(p.user_id, who)));
  openSheet(root, {closeButton: true});
}

/* ---------- signaler ---------- */
const REASONS: [Reason, string][] = [["spam", tk("Spam ou pub")], ["offensive", tk("Insultes ou harcèlement")], ["hate", tk("Propos haineux")], ["sexual", tk("Contenu sexuel")], ["other", tk("Autre chose")]];
export function reportSheet(target: {review?: string; profile?: string}, who: string) {
  if (!accountUser()) { needLogin(loginWhy()); return; }
  const root = el("div", "sh-pad cm-menu");
  root.append(el("div", "kick", target.review ? T("Signaler l'avis") : T("Signaler le profil")), el("h2", "sh-h", T("Qu'est-ce qui ne va pas ?")),
    el("p", "sh-sub", T("Ton signalement est anonyme pour {0}. Au bout de 3 signalements de personnes différentes, c'est masqué en attendant la modération.", {0: who})));
  REASONS.forEach(([r, name]) => root.appendChild(btn("cm-mrow", T(name), async () => {
    try { await report(target, r); closeSheet(); toast(T("Merci, c'est signalé.")); } catch (e) { toast(err(e)); }
  })));
  openSheet(root, {closeButton: true});
}

/* ---------- bloquer ---------- */
export async function blockUser(uid: string, who: string) {
  if (!accountUser()) { needLogin(loginWhy()); return; }
  if (!confirm(T("Bloquer {0} ? Ses avis disparaîtront de ton fil. Tu pourras annuler depuis ton profil public.", {0: who}))) return;
  try { await block(uid); closeSheet(); invalidateFeed(); redraw(); toast(T("Bloqué : {0}", {0: who})); } catch (e) { toast(err(e)); }
}
function blockedSheet() {
  const root = el("div", "sh-pad cm-menu");
  root.append(el("div", "kick", T("Mon profil public")), el("h2", "sh-h", T("Personnes bloquées")));
  const list = el("div"); list.appendChild(el("p", "cm-wait", T("Chargement…"))); root.appendChild(list);
  openSheet(root, {closeButton: true});
  myBlocks().then(L => {
    list.textContent = "";
    if (!L.length) { list.appendChild(el("p", "muted", T("Tu n'as bloqué personne."))); return; }
    L.forEach(p => {
      const r = el("div", "cm-brow"); r.append(pubAvatar(p), el("b", "", p.pseudo));
      r.appendChild(btn("pill", T("Débloquer"), async () => { try { await unblock(p.id); r.remove(); invalidateFeed(); redraw(); toast(T("Débloqué : {0}", {0: p.pseudo})); } catch (e) { toast(err(e)); } }));
      list.appendChild(r);
    });
  }).catch(e => { list.textContent = ""; list.appendChild(el("p", "muted", err(e))); });
}

/* ---------- profil public ---------- */
type ProfTab = "coll" | "rev";
export function openProfile(uid: string, want?: ProfTab) {
  const root = el("div", "sh-pad cm-prof");
  root.appendChild(el("p", "cm-wait", T("Chargement…")));
  openSheet(root, {tall: true, closeButton: true});
  const coll = import("./ui-shared-coll").then(async X => ({X, on: await X.collReady(), C: await X.collReady() && accountUser() ? await X.collOf(uid) : null})).catch(() => null);
  Promise.all([getProfile(uid), reviewsOf(uid), coll]).then(([p, R, K]) => {
    root.textContent = "";
    if (!p) { root.appendChild(emptyState({icon: ICON.globe, title: T("Profil introuvable"), text: T("Ce profil n'existe plus.")})); return; }
    const mine = uid === myId();
    const top = el("div", "cm-ptop"); top.appendChild(pubAvatar(p, "avatar big"));
    const id = el("div", "cm-pid"); id.append(el("h2", "sh-h", p.pseudo + (mine ? T(" (toi)") : "")));
    const l = el("div", "cm-line"); l.append(el("span", "gbadge g" + p.grade_i, T(p.grade || "Débutant")), el("span", "cm-var", T("variété {0}/100", {0: p.variety})));
    id.append(l, el("p", "cm-fine", tn(R.length, "{n} avis publié", "{n} avis publiés"))); top.appendChild(id); root.appendChild(top);
    if (p.photo_hidden && mine) { const h = el("p", "cm-hidden", T("Ta photo a été masquée après des signalements, en attendant la modération.") + " "); h.appendChild(appealLink()); root.appendChild(h); }
    const acts = el("div", "togs");
    if (mine) acts.append(btn("pill", T("Modifier mon profil public"), () => profileSetup(() => openProfile(uid))), btn("pill ghost", T("Personnes bloquées"), () => blockedSheet()));
    else acts.append(btn("pill ghost", T("Signaler le profil"), () => reportSheet({profile: uid}, p.pseudo)), btn("pill ghost", T("Bloquer {0}", {0: p.pseudo}), () => blockUser(uid, p.pseudo)));
    root.appendChild(acts);
    if (!mine) { const box = el("div", "togs"); acts.before(box); void import("../quiz/ui-friends").then(x => x.followButton(uid, box, {cls: "pill", p})).catch(() => {}); }
    const revs = (box: HTMLElement) => {
      if (!R.length) { box.appendChild(el("p", "muted cm-pempty", T("Pas encore d'avis publié."))); return; }
      const list = el("div", "cm-feed"); R.forEach(r => list.appendChild(pubCard(r))); box.appendChild(list);
    };
    if (!K || !K.on) { revs(root); return; }                                                        // base pas encore prête : comme avant
    const seg = el("div", "seg cm-tabs"), body = el("div");
    const tab = (t: ProfTab) => { [...seg.children].forEach((b, i) => { b.classList.toggle("on", (i === 0) === (t === "coll")); b.setAttribute("aria-pressed", String((i === 0) === (t === "coll"))); }); body.textContent = ""; if (t === "coll") K.X.drawColl(body, p, K.C, mine, () => openProfile(uid, "coll")); else revs(body); };
    const rb = btn("", T("Avis"), () => tab("rev")); if (R.length) rb.appendChild(el("i", "", String(R.length)));
    seg.append(btn("", T("Collection"), () => tab("coll")), rb); root.append(seg, body);
    tab(want || (K.C || !R.length ? "coll" : "rev"));
  }).catch(e => { root.textContent = ""; root.appendChild(emptyState({icon: ICON.globe, title: T("Le fil ne répond pas"), text: err(e)})); });
}

/* ---------- créer / modifier mon profil public (pseudo, photo) + règles ---------- */
export function profileSetup(then?: (p: PubProfile) => void) {
  if (!accountUser()) { needLogin(loginWhy()); return; }
  const had = knownProfile(), root = el("div", "sh-pad pedit cm-setup");
  root.append(el("div", "kick", T("Communauté")), el("h2", "sh-h", had ? T("Mon profil public") : T("Ton profil public")),
    el("p", "sh-sub", T("Visible par tous : ton pseudo, ta photo, ton grade et tes avis publiés. Ton e-mail reste privé.")));
  /* photo : celle du profil public, sinon celle du téléphone est proposée (« Retirer » pour ne pas la montrer) */
  const local = profile().photo, start = had ? avatarUrl(had) : local;
  let photo: string | null | undefined = had ? undefined : local || undefined;
  const ph = el("div", "pphoto"), av = el("div");
  const show = (src: string | null) => { av.textContent = ""; const a = el("div", "avatar big"); if (src) { const im = new Image(); im.alt = ""; im.src = src; a.appendChild(im); } else a.textContent = (inp.value || SET.name || "?").trim().slice(0, 1).toUpperCase() || "?"; av.appendChild(a); };
  const file = el("input"); file.type = "file"; file.accept = "image/*"; file.hidden = true;
  file.addEventListener("change", async () => { const f = file.files && file.files[0]; if (!f) return; try { photo = await squarePhoto(f); show(photo); } catch (e) { toast(T("Cette image n'a pas pu être lue")); } });
  const tg = el("div", "togs"); tg.append(btn("pill", T("Choisir une photo"), () => file.click()), btn("pill ghost", T("Retirer"), () => { photo = null; show(null); }));
  ph.append(av, tg, file); root.appendChild(ph);
  const lab = el("label", "pfield"), inp = el("input");
  inp.maxLength = PSEUDO_MAX; inp.value = had ? had.pseudo : (SET.name || "").slice(0, PSEUDO_MAX); inp.setAttribute("autocomplete", "nickname"); inp.spellcheck = false; inp.setAttribute("autocorrect", "off"); inp.enterKeyHint = "done";
  lab.append(el("span", "", T("Pseudo public")), inp); root.appendChild(lab);
  show(start || null);
  const msg = el("p", "cm-err"); root.appendChild(msg);
  /* les règles (courtes) */
  const rules = el("div", "cm-rules"); rules.appendChild(el("b", "", T("Règles de la Communauté")));
  const ul = el("ul");
  [T("Parle de musique : pas de pub ni de spam."), T("Pas d'insultes, de harcèlement ni de propos haineux."), T("Pas de contenu sexuel ni de photo choquante."),
    T("Un avis ou une photo signalés par 3 personnes sont masqués, puis vérifiés."), T("Tu peux bloquer quelqu'un : ses avis disparaissent de ton fil.")]
    .forEach(x => ul.appendChild(el("li", "", x)));
  rules.appendChild(ul); root.appendChild(rules);
  let busy = false;
  const go = btn("big cop", had ? T("Enregistrer") : T("Accepter les règles et continuer"), async () => {
    if (busy) return;
    const bad = pseudoError(inp.value); if (bad) { msg.textContent = bad; return; }
    busy = true; go.classList.add("busy"); msg.textContent = "";
    try {
      const g = myBy();
      let p = await saveMyProfile({pseudo: inp.value, grade: g.grade, grade_i: g.gi, variety: g.v});
      if (photo !== undefined) { try { p = await setMyPhoto(photo); if (photo) saveProfile({photo}); photoSettled(profile().photo); } catch (e) { toast(err(e)); } } else photoSettled(profile().photo);
      invalidateFeed(); closeSheet(); toast(had ? T("Profil public enregistré") : T("Profil public créé"));
      if (then) setTimeout(() => then(p), 320); else redraw();
    } catch (e) { msg.textContent = err(e); }
    busy = false; go.classList.remove("busy");
  });
  root.appendChild(go);
  openSheet(root, {tall: true, closeButton: true});
}

/* ---------- publier un avis du téléphone ---------- */
/** publie (crée le profil public d'abord si besoin) ; rend true si c'est en ligne */
export async function publishFlow(r: Review): Promise<boolean> {
  if (!accountUser()) { needLogin(T("Ton avis est gardé sur ton téléphone. Connecte-toi pour le publier pour tout le monde.")); return false; }
  let p: PubProfile | null;
  try { p = await myProfile(); } catch (e) { toast(err(e)); return false; }
  if (!p) { profileSetup(() => { void publishFlow(r); }); return false; }
  try {
    const g = myBy(); await publish(r, {grade: g.grade, gi: g.gi, v: g.v});
    setReviewPub(r.id, true); invalidateFeed(); toast(T("Publié dans la Communauté")); return true;
  } catch (e) { toast(err(e)); return false; }
}
/** retire de la Communauté (l'avis reste sur le téléphone) */
export async function unpublishFlow(r: Review): Promise<boolean> {
  try { await unpublish(r); setReviewPub(r.id, false); invalidateFeed(); toast(T("Retiré de la Communauté")); return true; }
  catch (e) { toast(err(e)); return false; }
}
/** mon avis public → l'avis du téléphone qui lui correspond (pour modifier) */
export const localOf = (p: PubReview) => myReviews().find(x => itemKey(x) === p.item_key) || null;

/* ---------- en haut de l'écran : moi (profil public, connexion) + modération ---------- */
export function meRow(): HTMLElement {
  const row = el("div", "cm-me");
  if (!accountUser()) { row.appendChild(btn("pill", T("Se connecter pour publier"), () => needLogin(loginWhy()))); return row; }
  const fill = (p: PubProfile | null) => {
    row.textContent = "";
    if (p) { const b = btn("cm-meb", null, () => openProfile(p.id)); b.append(pubAvatar(p), el("span", "", T("Mon profil public"))); row.appendChild(b); }
    else row.appendChild(btn("pill", T("Choisir mon pseudo public"), () => profileSetup()));
    isAdmin().then(on => { if (on) row.appendChild(btn("pill ghost", T("Modération"), () => openModeration())); }).catch(() => {});
  };
  const k = knownProfile();
  if (k) fill(k); else myProfile().then(fill).catch(() => fill(null));
  return row;
}

/* ---------- modération (Tao seulement : la base refuse aux autres) ---------- */
const REASON_NAME: Record<string, string> = Object.fromEntries(REASONS);
export function openModeration() {
  const root = el("div", "sh-pad cm-mod");
  root.append(el("div", "kick", T("Communauté")), el("h2", "sh-h", T("Modération")));
  const list = el("div"); root.appendChild(list);
  openSheet(root, {tall: true, closeButton: true});
  const draw = () => {
    list.textContent = ""; list.appendChild(el("p", "cm-wait", T("Chargement…")));
    modQueue().then(Q => {
      list.textContent = "";
      if (!Q.length) { list.appendChild(el("p", "muted", T("Aucun signalement."))); return; }
      Q.forEach(x => list.appendChild(modItem(x, draw)));
    }).catch(e => { list.textContent = ""; list.appendChild(el("p", "muted", err(e))); });
  };
  draw();
}
function modItem(x: ModItem, again: () => void) {
  const c = el("article", "cm-mitem");
  c.append(el("div", "kick", (x.kind === "review" ? T("Avis") : T("Photo de profil")) + " · " + x.pseudo));
  if (x.kind === "review") {
    c.appendChild(el("b", "", (x.track ? x.track + " · " : "") + (x.title || "") + " · " + (x.artist || "")));
    if (x.body) c.appendChild(el("p", "cm-text", x.body));
  } else {
    c.appendChild(pubAvatar({id: x.target, pseudo: x.pseudo, photo_v: Date.now(), photo_hidden: false}, "avatar"));
  }
  c.appendChild(el("p", "cm-fine", tn(Number(x.reports), "{n} signalement", "{n} signalements") + " · " + (x.reasons || []).map(r => T(REASON_NAME[r] || "Autre chose")).join(", ")
    + " · " + (x.hidden ? T("masqué") : T("visible"))));
  const acts = el("div", "togs");
  const act = (label: string, fn: () => Promise<unknown>, cls = "pill") => btn(cls, label, async () => { try { await fn(); toast(T("C'est fait.")); invalidateFeed(); again(); } catch (e) { toast(err(e)); } });
  acts.appendChild(x.hidden ? act(T("Rétablir"), () => modSetHidden(x.kind, x.target, false)) : act(T("Masquer"), () => modSetHidden(x.kind, x.target, true), "pill ghost"));
  if (!x.hidden) acts.appendChild(act(T("Garder et effacer les signalements"), () => modSetHidden(x.kind, x.target, false), "pill ghost"));
  if (x.kind === "review") acts.appendChild(btn("pill ghost", T("Supprimer"), async () => {
    if (!confirm(T("Supprimer cet avis pour de bon ?"))) return;
    try { await modDelete(x.target); toast(T("C'est fait.")); invalidateFeed(); again(); } catch (e) { toast(err(e)); }
  }));
  c.appendChild(acts);
  return c;
}
