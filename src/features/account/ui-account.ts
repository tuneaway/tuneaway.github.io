/* =====================================================================
   COMPTE EN LIGNE — les écrans : formulaire (accueil et Réglages), Réglages › Compte,
   suppression du compte. Aucune question sur « quelle version garder » : le compte est le seul endroit (27/12).
   ===================================================================== */
import "./account.css";
import {el, btn, openSheet, closeSheet, toast, sec} from "../../core/dom";
import {t as T, nb, locale} from "../../i18n/i18n";
import {openLegal, LEGAL_VERSION} from "../legal/legal";
import {mountCaptcha} from "./captcha";
import {EMAIL, fixEmail} from "./mail";
import {lastEmail, accountReady, accountUser, accountState, signUp, signIn, signOut, mailOn, useCode, sendCode, deleteAccount, settle, refresh,
  type AuthResult, type Status} from "./account";

type Mode = "login" | "signup";

/** Chrome / Android : propose d'enregistrer l'identifiant. iPhone : c'est Safari qui le propose, quand le formulaire envoyé disparaît de la page. */
function offerSave(id: string, password: string) {
  try {
    const PC = (window as unknown as {PasswordCredential?: new (x: {id: string; password: string; name: string}) => Credential}).PasswordCredential;
    if (PC && navigator.credentials?.store) navigator.credentials.store(new PC({id, password, name: id})).catch(() => {});
  } catch (e) { /* non géré */ }
}
/** Chrome / Android : au premier appui dans un champ, la liste des comptes enregistrés sur le téléphone s'ouvre ; en choisir un remplit tout.
 *  iPhone : Safari montre la même chose lui-même, au-dessus du clavier (les champs portent les bonnes étiquettes). */
function offerSaved(em: HTMLInputElement, pw: HTMLInputElement) {
  let asked = false;
  const ask = async () => {
    if (asked || pw.value || !("PasswordCredential" in window) || !navigator.credentials?.get) return; asked = true;
    try {
      const c = await navigator.credentials.get({password: true, mediation: "optional"} as CredentialRequestOptions) as (Credential & {password?: string}) | null;
      if (c && c.password && !pw.value) { em.value = c.id; pw.value = c.password; }
    } catch (e) { /* refusé ou non géré : on tape à la main */ }
  };
  em.addEventListener("focus", ask); pw.addEventListener("focus", ask);
}
/** le code reçu par e-mail : vérifie l'adresse, ou choisit un nouveau mot de passe (pass null) */
function codeForm(email: string, pass: string | null, o: {onDone: (r: Extract<AuthResult, {ok: true}>) => void; back: () => void}): HTMLFormElement {
  const f = el("form", "acc-form"); f.noValidate = true; f.method = "post"; f.action = "#";
  const head = el("p", "acc-lead"); head.append(T("Code envoyé à") + " ", el("b", "", email)); f.append(head);
  const inp = el("input", "acc-code"); inp.type = "text"; inp.inputMode = "numeric"; inp.autocomplete = "one-time-code"; inp.maxLength = 10; inp.id = "acc-code"; inp.setAttribute("enterkeyhint", "go");
  const field = (t: string, i: HTMLElement) => { const l = el("label", "pfield"); l.append(el("span", "", t), i); f.appendChild(l); };
  field(T("Code reçu par e-mail"), inp);
  const np = el("input"); np.type = "password"; np.autocomplete = "new-password"; np.maxLength = 72; np.id = "acc-newpass"; np.setAttribute("passwordrules", "minlength: 8; maxlength: 72;");
  if (pass === null) { const id = el("input"); id.type = "email"; id.autocomplete = "username"; id.value = email; id.readOnly = true; id.hidden = true; f.appendChild(id); field(T("Nouveau mot de passe · 8 caractères minimum"), np); }
  const capBox = el("div", "acc-cap"), cap = mountCaptcha(capBox), err = el("p", "acc-err"); err.setAttribute("role", "alert");
  const go = el("button", "big cop", T("Valider")); go.type = "submit"; f.append(capBox, err, go);
  let left = 0, busy = false;
  const again = btn("acc-switch", T("Renvoyer le code"), async () => {
    if (left || busy) return; busy = true; again.disabled = true; err.textContent = "";
    const bad = await sendCode(email, pass === null, await cap.token()); cap.reset(); busy = false;
    if (bad) { err.textContent = bad; again.disabled = false; return; }
    toast(T("Code envoyé")); hold();
  });
  /* une minute entre deux envois : la règle du serveur */
  const hold = () => { left = 60; const tick = () => { if (!left) { again.disabled = false; again.textContent = T("Renvoyer le code"); return; } again.disabled = true; again.textContent = T("Renvoyer dans {0} s", {0: left}); left--; setTimeout(tick, 1000); }; tick(); };
  hold();
  f.append(again, btn("acc-switch", T("Changer d'adresse"), o.back), el("p", "acc-fine", nb(T("Rien reçu ? Regarde aussi dans les indésirables."))));
  f.addEventListener("submit", async e => {
    e.preventDefault(); if (busy) return; err.textContent = "";
    if (inp.value.replace(/\D/g, "").length < 6) { err.textContent = T("Écris le code en entier."); inp.focus(); return; }
    if (pass === null && np.value.length < 8) { err.textContent = T("Mot de passe trop court : au moins 8 caractères."); np.focus(); return; }
    busy = true; go.disabled = true; go.textContent = T("Un instant…");
    const r = await useCode(email, inp.value, pass === null ? np.value : undefined);
    busy = false; go.disabled = false; go.textContent = T("Valider");
    if (!r.ok) { err.textContent = r.why; return; }
    offerSave(email, pass ?? np.value); f.remove(); o.onDone(r);
  });
  setTimeout(() => inp.focus({preventScroll: true}), 60);
  return f;
}
/** formulaire e-mail + mot de passe (le même à l'accueil et dans Réglages) */
export function authForm(mode: Mode, o: {onDone: (r: Extract<AuthResult, {ok: true}>) => void; onSwitch?: (m: Mode) => void}): HTMLFormElement {
  const f = el("form", "acc-form"); f.noValidate = true; f.method = "post"; f.action = "#";   // un vrai formulaire de connexion, pour les gestionnaires de mots de passe
  const field = (label: string, input: HTMLElement) => { const l = el("label", "pfield"); l.append(el("span", "", label), input); f.appendChild(l); };
  const em = el("input"); em.type = "email"; em.name = "email"; em.autocomplete = mode === "signup" ? "email" : "username";   // inscription : tes adresses ; connexion : tes comptes enregistrés
  em.inputMode = "email"; em.maxLength = 254; em.required = true; em.spellcheck = false; em.id = "acc-email"; if (mode === "login") em.value = lastEmail();
  em.setAttribute("autocapitalize", "none"); em.setAttribute("autocorrect", "off"); em.setAttribute("enterkeyhint", "next");
  field(T("E-mail"), em);
  const pw = el("input"); pw.type = "password"; pw.name = "password"; pw.autocomplete = mode === "signup" ? "new-password" : "current-password"; pw.maxLength = 72; pw.required = true; pw.id = "acc-password";
  pw.setAttribute("enterkeyhint", "go"); if (mode === "signup") { pw.minLength = 8; pw.setAttribute("passwordrules", "minlength: 8; maxlength: 72;"); }
  const eye = btn("acc-eye", T("Afficher"), () => { const show = pw.type === "password"; pw.type = show ? "text" : "password"; eye.textContent = show ? T("Masquer") : T("Afficher"); eye.setAttribute("aria-pressed", String(show)); });
  eye.setAttribute("aria-pressed", "false");
  const pwr = el("div", "acc-pw"); pwr.append(pw, eye);
  field(mode === "signup" ? T("Mot de passe · 8 caractères minimum") : T("Mot de passe"), pwr);
  if (mode === "login") {
    offerSaved(em, pw);
    if (typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches) f.appendChild(el("p", "acc-fine", nb(T("Mot de passe déjà enregistré sur ton téléphone ? Touche un champ, puis choisis ton compte au-dessus du clavier : tout se remplit."))));
  }
  /* création de compte : 15 ans ou plus + conditions et confidentialité acceptées (case obligatoire, textes lisibles d'un geste) */
  let agreed = mode !== "signup";
  const chk = btn("acc-check", null, () => { agreed = !agreed; chk.setAttribute("aria-checked", String(agreed)); if (agreed) err.textContent = ""; });
  if (mode === "signup") {
    chk.setAttribute("role", "checkbox"); chk.setAttribute("aria-checked", "false");
    const terms = el("div", "acc-terms"), p = el("p");
    const id = "acc-terms-" + Math.random().toString(36).slice(2, 8); p.id = id; chk.setAttribute("aria-labelledby", id);
    p.append(nb(T("J'ai 15 ans ou plus et j'accepte les conditions d'utilisation et la politique de confidentialité.")) + " ",
      btn("acc-read", T("Conditions d'utilisation"), () => openLegal("terms")), " · ", btn("acc-read", T("Confidentialité"), () => openLegal("privacy")));
    terms.append(chk, p); f.appendChild(terms);
  }
  /* vérification anti-robot (Cloudflare Turnstile) : invisible la plupart du temps */
  const capBox = el("div", "acc-cap"); f.appendChild(capBox);
  const cap = mountCaptcha(capBox);
  const err = el("p", "acc-err"); err.setAttribute("role", "alert"); f.appendChild(err);
  const label = mode === "signup" ? T("Créer mon compte") : T("Me connecter");
  const go = el("button", "big cop", label); go.type = "submit"; f.appendChild(go);
  const toCode = (email: string, pass: string | null) => f.replaceWith(codeForm(email, pass, {onDone: o.onDone, back: () => again()}));
  const again = () => { const n = authForm(mode, o); document.getElementById("acc-code")?.closest("form")?.replaceWith(n); };
  if (mode === "signup") {
    const fine = el("p", "acc-fine", nb(T("Ton e-mail sert seulement à te connecter. Garde bien ton mot de passe : il ne peut pas encore être réinitialisé par e-mail."))); f.appendChild(fine);
    void mailOn().then(on => { if (on) fine.textContent = nb(T("Ton e-mail sert seulement à te connecter : on t'envoie un code pour le vérifier.")); });
  } else {
    const lost = btn("acc-switch", T("Mot de passe oublié ?"), async () => {
      const email = em.value.trim(); err.textContent = "";
      if (!EMAIL.test(email)) { err.textContent = T("Écris d'abord ton e-mail."); em.focus(); return; }
      lost.disabled = true; const bad = await sendCode(email, true, await cap.token()); cap.reset(); lost.disabled = false;
      if (bad) err.textContent = bad; else toCode(email, null);
    });
    lost.hidden = true; f.appendChild(lost); void mailOn().then(on => { lost.hidden = !on; });
  }
  if (o.onSwitch) { const sw = o.onSwitch; f.appendChild(btn("acc-switch", mode === "signup" ? T("Déjà un compte ? Se connecter") : T("Pas encore de compte ? En créer un"), () => sw(mode === "signup" ? "login" : "signup"))); }
  let sending = false, sure = "";
  f.addEventListener("submit", async e => {
    e.preventDefault(); if (sending) return;
    const email = em.value.trim(), pass = pw.value;
    err.textContent = "";
    if (!EMAIL.test(email)) { err.textContent = T("Cet e-mail ne semble pas valide."); em.focus(); return; }
    /* faute de frappe probable : on propose la correction ; la même adresse envoyée une deuxième fois passe */
    const fix = mode === "signup" && sure !== email ? fixEmail(email) : null;
    if (fix) { sure = email; err.append(btn("acc-fix", T("Tu voulais dire {0} ?", {0: fix}), () => { em.value = fix; err.textContent = ""; })); return; }
    if (mode === "signup" ? pass.length < 8 : !pass) { err.textContent = mode === "signup" ? T("Mot de passe trop court : au moins 8 caractères.") : T("Écris ton mot de passe."); pw.focus(); return; }
    if (!agreed) { err.textContent = T("Coche la case pour créer ton compte."); chk.focus(); return; }
    pw.type = "password"; eye.textContent = T("Afficher"); eye.setAttribute("aria-pressed", "false");   // champ en clair = pas reconnu comme mot de passe
    sending = true; go.disabled = true; go.textContent = T("Un instant…"); f.classList.add("busy");
    const tok = await cap.token();
    const r = mode === "signup" ? await signUp(email, pass, {terms: LEGAL_VERSION, terms_at: new Date().toISOString()}, tok) : await signIn(email, pass, tok);
    cap.reset();                                        // un jeton ne sert qu'une fois
    sending = false; go.disabled = false; go.textContent = label; f.classList.remove("busy");
    if (!r.ok) { if (r.confirm) { toCode(email, pass); return; } err.textContent = r.why; return; }
    offerSave(email, pass);
    f.remove();                                         // le formulaire disparaît : l'iPhone propose « Enregistrer le mot de passe »
    o.onDone(r);
  });
  return f;
}

/** Réglages › Compte › « Se connecter » : la même fiche pour créer un compte */
export function openAuth(mode: Mode = "login") {
  const root = el("div", "sh-pad acc-sheet");
  const draw = (m: Mode) => {
    root.textContent = "";
    root.append(el("div", "kick", T("Compte Tuneaway")), el("h2", "sh-h", m === "signup" ? T("Créer un compte") : T("Se connecter")),
      el("p", "acc-lead", nb(T("Tout est gardé dans ton compte, le même sur tous tes appareils."))),
      authForm(m, {onSwitch: draw, onDone: r => { closeSheet(); toast(r.fresh ? T("Compte créé") : T("Connecté")); setTimeout(() => { void settle("auto"); }, 350); }}));
  };
  draw(mode);
  openSheet(root, {closeButton: true});
}

/* ---------- Réglages › Compte ---------- */
const when = (at: number) => {
  try {
    const d = new Date(at), today = new Date().toDateString() === d.toDateString();
    return d.toLocaleString(locale(), today ? {hour: "2-digit", minute: "2-digit"} : {day: "numeric", month: "short", hour: "2-digit", minute: "2-digit"});
  } catch (e) { return ""; }
};
function statusLine(s: Status, at: number) {
  if (s === "sync") return T("Envoi en cours…");
  if (s === "wait") return T("Modifications en attente d'envoi");
  if (s === "behind") return T("Du nouveau depuis un autre appareil");
  if (s === "offline") return T("Hors ligne : envoi au retour du réseau");
  if (s === "error") return T("Le compte ne répond pas pour l'instant");
  return at ? T("Dans ton compte · {0}", {0: when(at)}) : T("Dans ton compte");
}
export function drawAccount(b: HTMLElement) {
  if (!accountReady()) return;
  b.appendChild(sec("", T("Compte")));
  const row = (title: string, sub: string, control: HTMLElement) => { const r = el("div", "srow"); const d = el("div"); d.append(el("b", "", title), el("span", "", sub)); r.append(d, control); b.appendChild(r); return r; };
  const u = accountUser();
  if (!u) { row(T("Compte Tuneaway"), T("Retrouve tes réglages et ta collection sur tous tes appareils."), btn("pill cop", T("Se connecter"), () => openAuth("login"))); return; }
  row(u.email || T("Compte Tuneaway"), T("Connecté · réglages synchronisés"), btn("pill ghost", T("Se déconnecter"), async e => {
    (e.currentTarget as HTMLButtonElement).disabled = true; await signOut(); toast(T("Déconnecté · tes données restent sur ce téléphone"));
  })).classList.add("acc-me");
  const st = accountState();
  row(T("Tes données"), statusLine(st.status, st.at), btn("pill", T("Synchroniser"), e => {
    const b = e.currentTarget as HTMLButtonElement; b.disabled = true; void refresh("auto").finally(() => { b.disabled = false; });
  }));
  row(T("Supprimer mon compte"), T("Efface ton compte et sa copie en ligne. Ce téléphone garde tes données."), btn("pill ghost", T("Supprimer"), () => confirmDelete()));
}
function confirmDelete() {
  const root = el("div", "sh-pad"), err = el("p", "acc-err"); err.setAttribute("role", "alert");
  const del = btn("big acc-danger", T("Supprimer définitivement"), async () => {
    del.disabled = true; err.textContent = "";
    const r = await deleteAccount();
    if (!r.ok) { del.disabled = false; err.textContent = r.why; return; }
    closeSheet(); toast(T("Compte supprimé · tes données restent sur ce téléphone"));
  });
  root.append(el("div", "kick", T("Compte Tuneaway")), el("h2", "sh-h", nb(T("Supprimer ton compte ?"))),
    el("p", "acc-lead", nb(T("Ton e-mail, tes réglages et la copie de tes données seront effacés du serveur, pour de bon. Ce qui est sur ce téléphone reste."))),
    err, del, btn("big ghost", T("Annuler"), () => closeSheet()));
  openSheet(root, {closeButton: true});
}
