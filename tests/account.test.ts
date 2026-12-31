import {describe, it, expect, beforeEach, afterEach, vi} from "vitest";
import {db, resetDB} from "./fixtures/fake-supabase";

/* compte en ligne (lot 4) : un faux Supabase (mêmes règles : chacun ne touche que SA ligne).
   « Un autre appareil » = mémoire du téléphone vidée + modules rechargés ; le serveur, lui, reste. */
vi.mock("@supabase/supabase-js", () => import("./fixtures/fake-supabase"));
vi.mock("../src/features/account/config", () => ({SUPABASE_URL: "https://test.supabase.co", SUPABASE_KEY: "sb_publishable_test"}));

const SHELL = `<div id="app"><main id="views"><section class="view on" id="v-atlas"><div class="gholder"></div></section></main>
<div id="mini" hidden></div>
<nav id="tabs">${["atlas", "bac", "deck", "shop", "comm", "coll", "prof"].map(v => `<button data-v="${v}"><span>${v}</span></button>`).join("")}</nav>
<div id="scrim"></div><div id="sheet" aria-hidden="true"><div id="sheetin"></div></div><div id="toast"></div></div>`;
const MAIL = "disquaire@exemple.fr", PASS = "platine-33-tours";

async function fresh() {
  vi.resetModules();
  document.body.innerHTML = SHELL;
  const st = await import("../src/core/store");
  const acc = await import("../src/features/account/account");
  const ui = await import("../src/features/account/ui-account");
  const reloads: number[] = []; acc._setReload(() => { reloads.push(1); });
  return {st, acc, ui, reloads};
}
/** un autre téléphone : sa mémoire est vide, le serveur garde tout */
async function otherDevice() { localStorage.clear(); sessionStorage.clear(); return fresh(); }
const button = (root: ParentNode, txt: string) => [...root.querySelectorAll<HTMLButtonElement>("button")].find(b => b.textContent === txt)!;
const txt = (n: Element | null) => (n?.textContent || "").replace(/ /g, " ");
const sheetText = () => txt(document.getElementById("sheetin"));
const backup = (id = "u1") => db.backups.get(id) as {rev: number; format: string; data: string; device: string} | undefined;
const copyOf = async (acc: {unpack: (f: string, d: string) => Promise<string>}, id = "u1") => { const b = backup(id)!; return JSON.parse(await acc.unpack(b.format, b.data)) as Record<string, unknown>; };

beforeEach(() => { localStorage.clear(); sessionStorage.clear(); resetDB(); });
/* un message retardé d'un essai ne doit pas s'afficher pendant le suivant (ordinateur lent) */
const realTimeout = globalThis.setTimeout, late = new Set<ReturnType<typeof setTimeout>>();
beforeEach(() => { globalThis.setTimeout = ((...a: Parameters<typeof setTimeout>) => { const h = realTimeout(...a); late.add(h); return h; }) as typeof setTimeout; });
afterEach(() => { vi.useRealTimers(); late.forEach(h => clearTimeout(h)); late.clear(); globalThis.setTimeout = realTimeout; });

describe("compte : création, réglages, copie", () => {
  it("créer un compte : session hors des clés ph17:, réglages envoyés, copie de la collection envoyée", async () => {
    const {st, acc} = await fresh();
    st.newCrate("Jazz dimanche matin"); st.saveOnb({seen: true, at: 1});
    localStorage.setItem("ph17:lang", JSON.stringify("fr")); localStorage.setItem("ph17:resume", JSON.stringify({i: 0, t: 12}));
    localStorage.setItem("ph17:vinyl-style", JSON.stringify({finish: "opaque", primaryColor: "#6B1626", secondaryColor: "#F4F4F5", opacity: 1}));
    const r = await acc.signUp(MAIL, PASS);
    expect(r).toEqual({ok: true, fresh: true, tutorialSeen: false});
    expect(localStorage.getItem("ph17auth:session")).toBeTruthy();
    expect(Object.keys(st.exportData().data).filter(k => /auth|sync/.test(k))).toEqual([]);     // jamais dans un fichier exporté
    expect(db.profiles.get("u1")).toMatchObject({lang: "fr", tutorial_seen: false, is_first_login: true, vinyl_style: {finish: "opaque", primaryColor: "#6B1626"}});
    expect(await acc.settle("auto")).toBe("done");
    expect(backup()!.rev).toBe(1);
    const copy = await copyOf(acc);
    expect(copy["ph17:crates"]).toHaveLength(1);
    ["ph17:lang", "ph17:onboarding", "ph17:vinyl-style", "ph17:resume"].forEach(k => expect(copy[k]).toBeUndefined());
    expect(acc.accountState().status).toBe("ok");
  });

  it("la compression aller-retour rend le même texte (ou du texte brut si le navigateur ne compresse pas)", async () => {
    const {acc} = await fresh();
    const json = JSON.stringify({"ph17:log": Array.from({length: 200}, (_, i) => ({k: "disque " + i, t: i}))});
    const p = await acc.pack(json);
    expect(["gzip", "json"]).toContain(p.format);
    expect(await acc.unpack(p.format, p.data)).toBe(json);
  });

  it("un changement de collection part une fois, ~15 s après le dernier geste ; la mémoire du Bac ne déclenche rien seule", async () => {
    const {st, acc} = await fresh();
    st.newCrate("Premier bac");
    await acc.signUp(MAIL, PASS); await acc.settle("auto");
    expect(backup()!.rev).toBe(1);
    vi.useFakeTimers();
    st.markSeen({a: "Tatsuro Yamashita", t: "For You"});
    expect(acc.accountState().status).toBe("ok");
    st.newCrate("City pop"); await vi.advanceTimersByTimeAsync(5000); st.newCrate("Soul");
    expect(acc.accountState().status).toBe("wait");
    await vi.advanceTimersByTimeAsync(14000);
    expect(backup()!.rev).toBe(1);                               // 15 s après le DERNIER changement : pas encore
    await vi.advanceTimersByTimeAsync(2000);
    await vi.waitFor(() => expect(backup()!.rev).toBe(2));       // (la compression travaille hors minuteries)
    vi.useRealTimers();
    const copy = await copyOf(acc);
    expect(copy["ph17:crates"]).toHaveLength(3);
    expect(copy["ph17:seen"]).toBeTruthy();                      // la mémoire du Bac voyage avec le reste
    expect(acc.accountState().status).toBe("ok");
  });

  it("langue, pressage et visite guidée partent aussitôt dans les réglages du compte", async () => {
    const {st, acc} = await fresh();
    await acc.signUp(MAIL, PASS);
    const {setLang} = await import("../src/i18n/i18n");
    await setLang("it");
    await vi.waitFor(() => expect(db.profiles.get("u1")!.lang).toBe("it"));
    const {saveVinyl, VINYL_DEFAULT} = await import("../src/features/platine/vinyl-style");
    saveVinyl({...VINYL_DEFAULT, finish: "opaque", primaryColor: "#6B1626"});
    await vi.waitFor(() => expect(db.profiles.get("u1")!.vinyl_style).toMatchObject({finish: "opaque", primaryColor: "#6B1626"}));
    st.saveOnb({tour: "done"});
    await vi.waitFor(() => expect(db.profiles.get("u1")).toMatchObject({tutorial_seen: true, is_first_login: false}));
    await setLang("fr");
  });
});

describe("compte : un autre appareil", () => {
  it("connexion sur un téléphone neuf : la langue et le pressage du compte s'appliquent, la collection revient (l'app se recharge)", async () => {
    let d = await fresh();
    d.st.newCrate("Bossa nova"); d.st.newCrate("Rai");
    await d.acc.signUp(MAIL, PASS); await d.acc.settle("auto");
    Object.assign(db.profiles.get("u1")!, {lang: "es", vinyl_style: {finish: "crystal", primaryColor: "#BFE3E6", secondaryColor: "#F4F4F5", opacity: 0.6}, tutorial_seen: true});
    d = await otherDevice();
    const r = await d.acc.signIn(MAIL, PASS);
    expect(r).toEqual({ok: true, fresh: false, tutorialSeen: true});
    expect(JSON.parse(localStorage.getItem("ph17:lang")!)).toBe("es");                       // ph17:lang mis à jour
    expect(JSON.parse(localStorage.getItem("ph17:vinyl-style")!)).toMatchObject({finish: "crystal"});
    expect(JSON.parse(localStorage.getItem("ph17:onboarding")!)).toMatchObject({tour: "done"});
    expect(await d.acc.settle("auto")).toBe("reload");
    expect(d.reloads).toHaveLength(1);
    expect(JSON.parse(localStorage.getItem("ph17:crates")!)).toHaveLength(2);
    expect(sessionStorage.getItem("ph17auth:restored")).toBe("1");
    const {setLang} = await import("../src/i18n/i18n"); await setLang("fr");
  });

  const names = (d: Record<string, unknown>) => (d["ph17:crates"] as {name: string}[]).map(c => c.name).sort();
  const onPhone = () => names({"ph17:crates": JSON.parse(localStorage.getItem("ph17:crates")!)});

  it("ce téléphone avait déjà des disques : aucune question, tout est réuni dans le compte", async () => {
    let d = await fresh();
    d.st.newCrate("Copie du compte"); await d.acc.signUp(MAIL, PASS); await d.acc.settle("auto");
    d = await otherDevice();
    d.st.newCrate("Ici"); d.st.saveOnb({seen: true, at: 1});
    await d.acc.signIn(MAIL, PASS); expect(await d.acc.settle("auto")).toBe("reload");
    expect(sheetText()).toBe(""); expect(d.reloads).toHaveLength(1);
    expect(names(await copyOf(d.acc))).toEqual(["Copie du compte", "Ici"]); expect(onPhone()).toEqual(["Copie du compte", "Ici"]);
    expect(JSON.parse(localStorage.getItem("ph17:onboarding")!)).toMatchObject({seen: true});       // propre à l'appareil : gardé
    d = await fresh(); await d.acc.initAccount(); expect(d.reloads).toHaveLength(0); expect(backup()!.rev).toBe(2);     // stable : rien ne repart
  });

  it("deux appareils en même temps : l'envoi réunit les deux ; un disque retiré ici ne revient pas", async () => {
    const d = await fresh();
    d.st.newCrate("A"); d.st.newCrate("Retirée"); await d.acc.signUp(MAIL, PASS); await d.acc.settle("auto");
    const was = await copyOf(d.acc);
    Object.assign(backup()!, {rev: 2, format: "json", data: JSON.stringify({...was, "ph17:crates": [{id: "x", name: "B", by: "", items: []}, ...(was["ph17:crates"] as object[])]})});   // l'autre appareil est passé
    vi.useFakeTimers();
    d.st.crates().splice(d.st.crates().findIndex(c => c.name === "Retirée"), 1); d.st.saveCrates(); d.st.newCrate("A2");
    await vi.advanceTimersByTimeAsync(16000);
    vi.useRealTimers();
    await vi.waitFor(() => expect(backup()!.rev).toBe(3));
    expect(names(await copyOf(d.acc))).toEqual(["A", "A2", "B"]); await vi.waitFor(() => expect(d.reloads).toHaveLength(1)); expect(onPhone()).toEqual(["A", "A2", "B"]); expect(sheetText()).toBe("");
  });

  it("un appui entre l'arrivée de la copie et le rechargement : ce qui vient de l'autre appareil reste, et l'appui aussi", async () => {
    let d = await fresh(); d.st.newCrate("A"); await d.acc.signUp(MAIL, PASS); await d.acc.settle("auto");
    Object.assign(backup()!, {rev: 2, format: "json", data: JSON.stringify({"ph17:crates": [{id: "x", name: "B", by: "", items: []}, ...d.st.crates()]})});
    d = await fresh(); await d.acc.initAccount(); expect(d.reloads).toHaveLength(1); d.st.newCrate("Pendant");               // la page n'est pas encore partie
    expect(onPhone()).toEqual(["A", "B", "Pendant"]); d = await fresh(); await d.acc.initAccount(); await vi.waitFor(async () => expect(names(await copyOf(d.acc))).toEqual(["A", "B", "Pendant"]));
  });

  it("téléphone plein : la copie du compte n'entre pas ; la fois d'après, rien n'est pris pour retiré ici", async () => {
    let d = await fresh(); d.st.newCrate("A"); await d.acc.signUp(MAIL, PASS); await d.acc.settle("auto");
    const all = [{id: "x", name: "B", by: "", items: []}, ...d.st.crates()]; Object.assign(backup()!, {rev: 2, format: "json", data: JSON.stringify({"ph17:crates": all})});
    /* le téléphone refuse la copie qui arrive, et elle seule */
    const real = localStorage; let full = true;
    vi.stubGlobal("localStorage", new Proxy(real, {get: (o, k) => k === "setItem" ? (key: string, v: string) => { if (full && key === "ph17:crates" && v.includes('"B"')) throw new DOMException("plein", "QuotaExceededError"); o.setItem(key, v); } : typeof o[k as "getItem"] === "function" ? (o[k as "getItem"] as (...a: unknown[]) => unknown).bind(o) : Reflect.get(o, k)}));
    d = await fresh(); await d.acc.initAccount(); expect(d.reloads).toHaveLength(0); expect(onPhone()).toEqual(["A"]);
    full = false; d = await fresh(); await d.acc.initAccount(); expect(names(await copyOf(d.acc)).sort()).toEqual(["A", "B"]); expect(onPhone().sort()).toEqual(["A", "B"]);
  });

  it("musique, fiche ou défi en cours : le compte est à jour, l'app ne se recharge pas sous les doigts", async () => {
    const d = await fresh(); d.st.newCrate("A"); await d.acc.signUp(MAIL, PASS); await d.acc.settle("auto");
    Object.assign(backup()!, {rev: 2, format: "json", data: JSON.stringify({"ph17:crates": [{id: "x", name: "B", by: "", items: []}, ...d.st.crates()]})});
    let free = false; d.acc.bindCalm(() => free); d.st.newCrate("A2"); await d.acc.refresh("calm");
    expect(d.reloads).toHaveLength(0); expect(d.acc.accountState().status).toBe("behind"); expect(names(await copyOf(d.acc))).toEqual(["A", "A2", "B"]); expect(onPhone()).toEqual(["A", "A2"]);
    d.st.newCrate("A3"); free = true; await d.acc.refresh("calm");
    expect(d.reloads).toHaveLength(1); expect(onPhone()).toEqual(["A", "A2", "A3", "B"]); expect(names(await copyOf(d.acc))).toEqual(["A", "A2", "A3", "B"]);
  });

  it("un autre compte sur le même téléphone : rien n'est mélangé, et ce qui n'était pas envoyé l'attend", async () => {
    let d = await fresh(); d.st.newCrate("De deux"); await d.acc.signUp("deux@exemple.fr", PASS); await d.acc.settle("auto"); await d.acc.signOut();
    d = await otherDevice(); d.st.newCrate("De un"); await d.acc.signUp(MAIL, PASS); await d.acc.settle("auto"); await d.acc.signOut();
    d.st.newCrate("Hors compte"); d = await fresh(); await d.acc.signIn("deux@exemple.fr", PASS); expect(await d.acc.settle("auto")).toBe("reload");
    expect(onPhone()).toEqual(["De deux"]); expect(names(await copyOf(d.acc, "u1"))).toEqual(["De deux"]); expect(names(await copyOf(d.acc, "u2"))).toEqual(["De un"]);
    d = await fresh(); await d.acc.initAccount(); await d.acc.signOut(); await d.acc.signIn(MAIL, PASS); await d.acc.settle("auto");
    expect(onPhone()).toEqual(["De un", "Hors compte"]); expect(names(await copyOf(d.acc, "u2"))).toEqual(["De un", "Hors compte"]); expect(names(await copyOf(d.acc, "u1"))).toEqual(["De deux"]);
    expect(localStorage.getItem("ph17auth:left")).toBeNull();
  });

  it("réseau coupé au milieu : rien n'est remplacé, ça reprend plus tard", async () => {
    let d = await fresh(); d.st.newCrate("A"); await d.acc.signUp(MAIL, PASS); await d.acc.settle("auto");
    Object.assign(backup()!, {rev: 2, format: "json", data: JSON.stringify({"ph17:crates": []})}); d.st.newCrate("A2");
    db.down = true; await d.acc.refresh("calm"); expect(onPhone()).toEqual(["A", "A2"]); expect(d.acc.accountState().status).toBe("offline");
    db.down = false; d = await fresh(); await d.acc.initAccount(); expect(onPhone()).toEqual(["A2"]); expect(names(await copyOf(d.acc))).toEqual(["A2"]);   // A retirée ailleurs, A2 ajoutée ici
  });

  it("au démarrage : la copie plus récente d'un autre appareil revient sans rien demander si rien n'a changé ici", async () => {
    let d = await fresh();
    d.st.newCrate("Vieux"); await d.acc.signUp(MAIL, PASS); await d.acc.settle("auto");
    Object.assign(backup()!, {rev: 2, format: "json", data: JSON.stringify({"ph17:crates": [{id: "n", name: "Nouveau", by: "", items: []}]})});
    d = await fresh();                                                                               // même téléphone, l'app redémarre
    await d.acc.initAccount();
    expect(d.reloads).toHaveLength(1);
    expect((JSON.parse(localStorage.getItem("ph17:crates")!) as {name: string}[])[0].name).toBe("Nouveau");
  });

  describe("un défi du jour joué ne se perd jamais, quelle que soit la version gardée", () => {
    const DAY = "2026-12-27", OLD = "2026-12-26", mem = () => JSON.parse(localStorage.getItem("ph17:quiz") || "null") as {days: Record<string, {s: number}>};
    const remote = (days: object, rev = 2) => Object.assign(backup()!, {rev, format: "json", data: JSON.stringify({"ph17:crates": [{id: "n", name: "Compte", by: "", items: []}], "ph17:quiz": {days, best: {sel: 0, world: 900}, n: 1}})});
    const start = async () => { const d = await fresh(); d.st.newCrate("Ici"); await d.acc.signUp(MAIL, PASS); await d.acc.settle("auto"); return d; };

    it("joué sur les deux appareils des jours différents : les deux jours sont là (le cas de Tao)", async () => {
      const d = await start(), q = await import("../src/features/quiz/quiz"); q.saveGame("day", [100, 100], OLD); remote({[DAY]: {s: 485, r: [485]}});
      await d.acc.refresh("calm"); expect(d.reloads).toHaveLength(1);
      expect(mem().days[DAY].s).toBe(485); expect(mem().days[OLD].s).toBe(200);
      expect(Object.keys(((await copyOf(d.acc))["ph17:quiz"] as {days: object}).days).sort()).toEqual([OLD, DAY]); expect(backup()!.rev).toBe(3);
    });
    it("copie plus récente prise sans rien demander : le défi joué ici reste aussi", async () => {
      let d = await start(); (await import("../src/features/quiz/quiz")).saveGame("day", [485], DAY); await d.acc.refresh("calm"); remote({}, 9);
      d = await fresh(); await d.acc.initAccount(); expect(d.reloads).toHaveLength(1); expect(mem().days[DAY].s).toBe(485);
    });
    it("même jour joué deux fois : le score déjà envoyé au classement l'emporte, sinon celui de la version gardée", async () => {
      const {joinQuiz} = await import("../src/features/quiz/join"), k = (s: number, sent?: string) => ({days: {[DAY]: {s, ...(sent ? {sent} : {})}}});
      expect(joinQuiz(k(1), k(2))).toBeNull(); expect(joinQuiz(k(1), k(2, "u1"))!.days![DAY]).toMatchObject({s: 2}); expect(joinQuiz(k(1, "u1"), k(2, "u1"))).toBeNull(); expect(joinQuiz(k(1), null)).toBeNull();
    });
  });

  it("un lien reçu à l'ouverture n'est jamais recouvert : la mise à jour attend", async () => {
    let d = await fresh();
    d.st.newCrate("Vieux"); await d.acc.signUp(MAIL, PASS); await d.acc.settle("auto");
    Object.assign(backup()!, {rev: 2, format: "json", data: JSON.stringify({"ph17:crates": []})});
    d = await fresh();
    await d.acc.initAccount({quiet: true});
    expect(d.reloads).toHaveLength(0);
    expect(d.acc.accountState().status).toBe("behind");
    expect(sheetText()).toBe("");
  });
});

describe("compte : erreurs, déconnexion, suppression", () => {
  it("messages lisibles : e-mail déjà pris, mauvais mot de passe, serveur injoignable (l'app continue)", async () => {
    const {acc} = await fresh();
    await acc.signUp(MAIL, PASS); await acc.signOut();
    expect(await acc.signUp(MAIL, PASS)).toEqual({ok: false, why: "Un compte existe déjà avec cet e-mail : connecte-toi."});
    expect(await acc.signIn(MAIL, "pas-le-bon")).toEqual({ok: false, why: "E-mail ou mot de passe incorrect."});
    db.down = true;
    const r = await acc.signIn(MAIL, PASS);
    expect(r.ok).toBe(false); expect(!r.ok && r.why).toMatch(/ne répond pas/);
    expect(acc.accountUser()).toBeNull();
  });

  it("vérification de l'adresse : pas de compte ouvert sans le code reçu ; mauvais code refusé ; adresse déjà prise dite clairement", async () => {
    const {acc} = await fresh();
    db.confirm = true;
    expect(await acc.signUp(MAIL, PASS)).toEqual({ok: false, confirm: true, why: ""});
    expect(acc.accountUser()).toBeNull(); expect(localStorage.getItem("ph17auth:session")).toBeNull();
    expect(await acc.signIn(MAIL, PASS)).toEqual({ok: false, confirm: true, why: ""});
    expect(await acc.useCode(MAIL, "000000")).toEqual({ok: false, why: "Ce code n'est pas le bon, ou il a expiré."});
    expect(await acc.useCode(MAIL, "123 456")).toMatchObject({ok: true, fresh: true});
    expect(acc.accountUser()!.email).toBe(MAIL);
    await acc.signOut();
    expect(await acc.signUp(MAIL, PASS)).toEqual({ok: false, why: "Un compte existe déjà avec cet e-mail : connecte-toi."});
    expect(await acc.useCode(MAIL, "123456", "nouveau-passe-9")).toMatchObject({ok: true, fresh: false}); await acc.signOut();
    expect(await acc.signIn(MAIL, "nouveau-passe-9")).toMatchObject({ok: true});
  });

  it("faute de frappe dans l'adresse : correction proposée, jamais sur une vraie messagerie", async () => {
    const {fixEmail} = await import("../src/features/account/mail");
    expect(["a@gmial.com", "a@gmail.con", "a@gmai.com", "a@hotmial.fr", "a@outlok.fr", "a@iclould.com"].map(fixEmail)).toEqual(["a@gmail.com", "a@gmail.com", "a@gmail.com", "a@hotmail.fr", "a@outlook.fr", "a@icloud.com"]);
    expect(["a@gmail.com", "a@ymail.com", "a@mail.com", "a@free.fr", "a@univ-smb.fr", "a@hotmail.it", "a@yahoo.co.jp"].map(fixEmail)).toEqual(Array(7).fill(null));
  });

  it("se déconnecter garde tout sur le téléphone ; supprimer le compte efface le compte, ses réglages et sa copie", async () => {
    const {st, acc} = await fresh();
    st.newCrate("À garder"); await acc.signUp(MAIL, PASS); await acc.settle("auto");
    await acc.signOut();
    expect(localStorage.getItem("ph17auth:session")).toBeNull();
    expect(acc.accountUser()).toBeNull();
    expect(JSON.parse(localStorage.getItem("ph17:crates")!)).toHaveLength(1);
    await acc.signIn(MAIL, PASS); await acc.settle("auto");
    expect(await acc.deleteAccount()).toEqual({ok: true});
    expect(db.users.size).toBe(0); expect(db.profiles.size).toBe(0); expect(db.backups.size).toBe(0);
    expect(localStorage.getItem("ph17auth:session")).toBeNull(); expect(localStorage.getItem("ph17auth:sync")).toBeNull();
    expect(JSON.parse(localStorage.getItem("ph17:crates")!)).toHaveLength(1);
  });

  it("sans compte ouvert au démarrage : la bibliothèque Supabase n'est même pas chargée", async () => {
    const {acc} = await fresh();
    await acc.initAccount();
    expect(db.created).toBe(0);
  });
});

describe("compte : les écrans", () => {
  it("accueil : Créer un compte / Se connecter / Continuer sans compte ; le formulaire vérifie avant d'envoyer, puis la visite est proposée", async () => {
    const {st} = await fresh();
    const wel = await import("../src/features/onboarding/welcome");
    wel.showWelcome();
    const w = document.querySelector<HTMLElement>(".welcome")!;
    ["Créer un compte", "Se connecter", "Continuer sans compte"].forEach(b => expect(button(w, b)).toBeTruthy());
    button(w, "Créer un compte").click();
    const form = w.querySelector<HTMLFormElement>("form.acc-form")!;
    const [em, pw] = [...form.querySelectorAll("input")];
    expect(em.type).toBe("email"); expect(pw.autocomplete).toBe("new-password");
    em.value = "pas-un-email"; pw.value = PASS; form.requestSubmit();
    expect(txt(form.querySelector(".acc-err"))).toBe("Cet e-mail ne semble pas valide.");
    em.value = MAIL; pw.value = "court"; form.requestSubmit();
    expect(txt(form.querySelector(".acc-err"))).toBe("Mot de passe trop court : au moins 8 caractères.");
    expect(db.users.size).toBe(0);                                                                  // rien n'est parti
    pw.value = PASS; form.requestSubmit();
    expect(txt(form.querySelector(".acc-err"))).toBe("Coche la case pour créer ton compte.");         // 15 ans + conditions : case obligatoire
    expect(db.users.size).toBe(0);
    const chk = form.querySelector<HTMLButtonElement>(".acc-check")!;
    expect(chk.getAttribute("role")).toBe("checkbox"); expect(chk.getAttribute("aria-checked")).toBe("false");
    chk.click(); expect(chk.getAttribute("aria-checked")).toBe("true");
    form.requestSubmit();
    await vi.waitFor(() => expect(txt(document.querySelector(".welcome"))).toContain("sur ton ordinateur"));   // ordinateur : installation proposée
    button(document.querySelector<HTMLElement>(".welcome")!, "Plus tard").click();
    await vi.waitFor(() => expect(document.querySelector(".welcome")).toBeNull());
    expect(db.users.size).toBe(1);
    expect(st.ONB.seen).toBe(true);
    await vi.waitFor(() => expect(sheetText()).toContain("On fait le tour ?"));
  });

  it("créer un compte quand la vérification est allumée : l'écran du code remplace le formulaire, puis la connexion se fait", async () => {
    const {acc, ui} = await fresh(); db.confirm = true;
    vi.stubGlobal("fetch", async () => ({ok: true, json: async () => ({mailer_autoconfirm: false})}));
    const box = document.createElement("div"); document.body.appendChild(box); let done = 0;
    box.appendChild(ui.authForm("signup", {onDone: () => { done++; }}));
    await vi.waitFor(() => expect(txt(box)).toContain("on t'envoie un code pour le vérifier"));
    const [em, pw] = [...box.querySelectorAll("input")]; box.querySelector<HTMLButtonElement>(".acc-check")!.click();
    em.value = "lea@gmial.com"; pw.value = PASS; box.querySelector("form")!.requestSubmit();
    expect(txt(box.querySelector(".acc-fix"))).toMatch(/lea@gmail\.com/); expect(db.users.size).toBe(0);
    box.querySelector<HTMLButtonElement>(".acc-fix")!.click(); expect(em.value).toBe("lea@gmail.com");
    box.querySelector("form")!.requestSubmit();
    await vi.waitFor(() => expect(box.querySelector("#acc-code")).toBeTruthy());
    expect(txt(box)).toContain("lea@gmail.com"); expect(button(box, "Renvoyer dans 60 s").disabled).toBe(true);
    const code = box.querySelector<HTMLInputElement>("#acc-code")!; expect(code.autocomplete).toBe("one-time-code");
    code.value = "12"; box.querySelector("form")!.requestSubmit(); expect(txt(box.querySelector(".acc-err"))).toBe("Écris le code en entier.");
    code.value = "123456"; box.querySelector("form")!.requestSubmit();
    await vi.waitFor(() => expect(done).toBe(1)); expect(acc.accountUser()!.email).toBe("lea@gmail.com");
    vi.unstubAllGlobals(); box.remove();
  });

  it("Réglages › Compte : se connecter (fiche), puis e-mail, état de la copie, déconnexion et suppression confirmée", async () => {
    const {acc, ui} = await fresh();
    await acc.signUp(MAIL, PASS); await acc.signOut();
    let box = document.createElement("div"); ui.drawAccount(box);
    expect(txt(box)).toContain("Retrouve tes réglages et ta collection sur tous tes appareils.");
    button(box, "Se connecter").click();
    const form = document.querySelector<HTMLFormElement>("#sheetin form.acc-form")!;
    const [em, pw] = [...form.querySelectorAll("input")];
    expect(pw.autocomplete).toBe("current-password"); expect(em.autocomplete).toBe("username");
    expect(em.value).toBe(MAIL);                                                                     // dernier e-mail déjà écrit
    expect(JSON.stringify({...localStorage})).not.toContain(PASS);                                   // le mot de passe n'est jamais gardé par l'app
    pw.value = PASS; button(form, "Afficher").click(); expect(pw.type).toBe("text");
    form.requestSubmit(); expect(pw.type).toBe("password");                                          // reconnu comme mot de passe à l'envoi
    await vi.waitFor(() => expect(txt(document.getElementById("toast"))).toBe("Connecté"));
    expect(form.isConnected).toBe(false);                                                            // formulaire retiré : l'iPhone propose d'enregistrer
    expect(acc.accountUser()?.email).toBe(MAIL);
    box = document.createElement("div"); ui.drawAccount(box);
    expect(txt(box)).toContain(MAIL); expect(txt(box)).toContain("Tes données");
    button(box, "Supprimer").click();
    expect(sheetText()).toContain("Supprimer ton compte ?");
    button(document.getElementById("sheetin")!, "Supprimer définitivement").click();
    await vi.waitFor(() => expect(acc.accountUser()).toBeNull());
    expect(db.users.size).toBe(0); expect(acc.lastEmail()).toBe("");
    expect(txt(document.getElementById("toast"))).toBe("Compte supprimé · tes données restent sur ce téléphone");
  });
});

describe("compte non configuré", () => {
  it("sans adresse de projet : aucun bouton de compte, aucune connexion à Supabase, l'accueil garde « Commencer »", async () => {
    vi.doMock("../src/features/account/config", () => ({SUPABASE_URL: "", SUPABASE_KEY: ""}));
    try {
      localStorage.setItem("ph17auth:session", "{}");
      const {acc, ui} = await fresh();
      expect(acc.accountReady()).toBe(false);
      await acc.initAccount();
      expect(db.created).toBe(0);
      const box = document.createElement("div"); ui.drawAccount(box);
      expect(box.childElementCount).toBe(0);
      const wel = await import("../src/features/onboarding/welcome");
      wel.showWelcome();
      expect(button(document.querySelector(".welcome")!, "Commencer")).toBeTruthy();
      expect(button(document.querySelector(".welcome")!, "Créer un compte")).toBeUndefined();
    } finally { vi.doMock("../src/features/account/config", () => ({SUPABASE_URL: "https://test.supabase.co", SUPABASE_KEY: "sb_publishable_test"})); }
  });
});
