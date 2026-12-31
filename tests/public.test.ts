/* Communauté publique (lot B) : le service (requêtes REST vers Supabase, simulées ici) et l'écran.
   Les règles de la base elles-mêmes sont testées sur un vrai Postgres dans supabase-sql.test.ts. */
import {describe, it, expect, beforeEach, vi} from "vitest";
import type {Album} from "../src/core/types";

const acc = vi.hoisted(() => ({user: null as null | {id: string; email: string}}));
vi.mock("../src/features/account/account", () => ({accountReady: () => true, accountUser: () => acc.user, accessToken: async () => (acc.user ? "tok-" + acc.user.id : null)}));
vi.mock("../src/services/data", () => ({appleUrl: () => "https://music.apple.com/fr/album/1", findAny: async () => ({artists: [], albums: [], tracks: []}), artistSongs: async () => [], STALE: "remplacée", appleCover: async () => null, appleArtistCover: async () => null, resolveItem: async () => null, searchAlbumsAny: async () => [], loadArtist: async () => [], resolvedSync: () => false, srcOf: () => "apple", itunesDown: () => false}));
vi.mock("../src/features/platine/player", () => ({on: () => {}, toggle: () => {}, P: {al: null}, current: () => null}));

const ME = "11111111-1111-1111-1111-111111111111", BEA = "22222222-2222-2222-2222-222222222222";
const URL0 = "https://aodmbhveepqoltepigtr.supabase.co";
type Call = {url: string; method: string; headers: Record<string, string>; body: unknown};
let calls: Call[] = [];
let route: (c: Call) => [number, unknown] = () => [200, []];
const json = (s: number, b: unknown) => new Response(b === undefined ? "" : JSON.stringify(b), {status: s, headers: {"Content-Type": "application/json"}});
function mockFetch() {
  globalThis.fetch = vi.fn(async (u: unknown, init: RequestInit = {}) => {
    const h = (init.headers || {}) as Record<string, string>;
    let body: unknown = init.body; if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { /* */ } }
    const c: Call = {url: decodeURIComponent(String(u)), method: init.method || "GET", headers: h, body};
    calls.push(c);
    const [s, b] = route(c); return json(s, b);
  }) as unknown as typeof fetch;
}
const prof = (id: string, pseudo: string, o: Record<string, unknown> = {}) => ({id, pseudo, photo_v: null, photo_hidden: false, grade: "Curieux", grade_i: 1, variety: 12, ...o});
const rev = (id: string, uid: string, pseudo: string, o: Record<string, unknown> = {}) => ({id, user_id: uid, item_key: "tatsuroyamashita|foryou#", artist: "Tatsuro Yamashita", title: "For You", track: null, year: 1982,
  cover: null, note: 8.5, body: "Le disque de l'été", hidden: false, created_at: "2026-12-04T10:00:00Z", author: prof(uid, pseudo), ...o});

beforeEach(async () => {
  localStorage.clear(); calls = []; route = () => [200, []]; acc.user = null; mockFetch();
  vi.resetModules();
});
const svc = () => import("../src/features/community/public");

describe("cœurs sur les avis", () => {
  it("les cartes affichées ensemble = UNE requête ; nombre et « mon cœur » ; donner puis retirer", async () => {
    acc.user = {id: ME, email: ""};
    const R1 = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa", R2 = "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb";
    route = c => c.url.includes("/pub_likes?select") ? [200, [{review_id: R1, user_id: BEA}, {review_id: R1, user_id: ME}]] : [201, undefined];
    const S = await svc();
    const [a, b] = await Promise.all([S.likesOf(R1), S.likesOf(R2)]);
    expect(calls.filter(c => c.url.includes("pub_likes?select"))).toHaveLength(1);
    expect(a).toEqual({n: 2, mine: true}); expect(b).toEqual({n: 0, mine: false});
    expect(await S.setLike(R2, true)).toEqual({n: 1, mine: true});
    const post = calls[calls.length - 1]; expect(post.method).toBe("POST"); expect(post.body).toEqual({review_id: R2, user_id: ME});
    expect(await S.setLike(R1, false)).toEqual({n: 1, mine: false});
    expect(calls[calls.length - 1].method).toBe("DELETE"); expect(calls[calls.length - 1].url).toContain("user_id=eq." + ME);
  });
  it("table pas encore créée : pas de cœur, rien ne casse", async () => {
    route = c => c.url.includes("pub_likes") ? [404, {code: "42P01", message: "relation does not exist"}] : [200, []];
    const S = await svc();
    expect(await S.likesOf("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa")).toBeNull();
  });
});

describe("grade affiché sur les avis déjà publiés", () => {
  it("monte avec moi, ne redescend jamais, et rien n'est écrit sans compte", async () => {
    let S = await svc(); expect(await S.syncGrade({grade: "Expert", gi: 4, v: 60})).toBe(false); expect(calls.filter(c => c.method !== "GET")).toHaveLength(0);
    const {GRADES} = await import("../src/features/collection/progress"), low = GRADES[1][0] as string, high = GRADES[6][0] as string, writes = () => calls.filter(c => c.method !== "GET");
    acc.user = {id: ME, email: ""}; route = c => c.method === "GET" ? [200, [prof(ME, "Tao", {grade: low, variety: 12})]] : [200, [prof(ME, "Tao", {grade: high, variety: 40})]];
    vi.resetModules(); S = await svc(); expect(await S.syncGrade({grade: high, gi: 3, v: 40})).toBe(true); expect(JSON.stringify(writes().at(-1)!.body)).toContain(high);
    calls = []; route = c => c.method === "GET" ? [200, [prof(ME, "Tao", {grade: high, variety: 40})]] : [500, null];
    vi.resetModules(); S = await svc(); expect(await S.syncGrade({grade: low, gi: 1, v: 3})).toBe(false); expect(writes()).toHaveLength(0);
  });
});

describe("Communauté publique : le service", () => {
  it("lire le fil sans compte : clé publique seulement, avis masqués exclus, aucune bibliothèque chargée", async () => {
    const S = await svc();
    route = () => [200, [rev("r1", BEA, "Bea")]];
    const L = await S.feed();
    expect(L[0].author!.pseudo).toBe("Bea");
    const c = calls[0];
    expect(c.url.startsWith(URL0 + "/rest/v1/pub_reviews?")).toBe(true);
    expect(c.url).toContain("hidden=eq.false"); expect(c.url).toContain("order=created_at.desc");
    expect(c.headers.apikey).toMatch(/^sb_publishable_/); expect(c.headers.Authorization).toBeUndefined();
    await S.feed("2026-12-04T10:00:00Z");
    expect(calls[1].url).toContain("created_at=lt.2026-12-04T10:00:00Z");
  });

  it("connecté : jeton de session, et mes avis masqués restent visibles pour moi", async () => {
    acc.user = {id: ME, email: ""};
    const S = await svc();
    await S.feed();
    expect(calls[0].headers.Authorization).toBe("Bearer tok-" + ME);
    expect(calls[0].url).toContain("or=(hidden.eq.false,user_id.eq." + ME + ")");
  });

  it("publier : nouvel avis → POST (clé du disque, pochette Apple/Deezer seulement, note au demi-point) ; déjà publié → PATCH", async () => {
    acc.user = {id: ME, email: ""};
    const S = await svc(), st = await import("../src/core/store");
    const al: Album = {id: "a1", t: "For You", a: "Tatsuro Yamashita", year: 1982, cover: "https://evil.example/x.jpg"};
    const r = st.saveReview(al, null, 8.3, "  Le disque de l'été ");
    route = c => c.method === "GET" ? [200, []] : [201, [rev("r9", ME, "Tao")]];
    await S.publish(r);
    const post = calls.find(c => c.method === "POST")!;
    expect(post.url).toContain("/rest/v1/pub_reviews?select=");
    expect(post.body).toEqual({artist: "Tatsuro Yamashita", title: "For You", track: null, year: 1982, cover: null, note: 8.5, body: "Le disque de l'été", user_id: ME, item_key: "tatsuroyamashita|foryou#"});
    expect(post.headers.Prefer).toBe("return=representation");
    calls = []; route = c => c.method === "GET" ? [200, [{id: "r9"}]] : [200, [rev("r9", ME, "Tao")]];
    await S.publish(r);
    const patch = calls.find(c => c.method === "PATCH")!;
    expect(patch.url).toContain("pub_reviews?id=eq.r9");
    expect(patch.body).not.toHaveProperty("item_key"); expect(patch.body).not.toHaveProperty("user_id");
    expect(S.okCover("https://is3-ssl.mzstatic.com/image/thumb/x/400x400bb.jpg")).toBeTruthy();
    expect(S.okCover("javascript:alert(1)")).toBeNull();
  });

  it("un avis publié avant sur un nom fait seulement de signes (« ÷ ») : on le retrouve pour le modifier et le retirer, sans toucher à « + » qui partageait sa clé", async () => {
    acc.user = {id: ME, email: ""}; const S = await svc(), st = await import("../src/core/store"), r = st.saveReview({id: "d", t: "÷", a: "Ed Sheeran", year: 2017} as Album, null, 7, "");
    const online = [{id: "plus", item_key: "edsheeran|#", artist: "Ed Sheeran", title: "+", track: null}, {id: "div", item_key: "edsheeran|#", artist: "Ed Sheeran", title: "÷", track: null}], gone: string[] = [];
    const found = (u: string) => online.filter(x => u.includes("item_key=eq." + x.item_key + "&") && u.includes("title=eq." + x.title + "&") && u.includes("artist=eq.Ed Sheeran") && u.includes("track=is.null"));
    route = c => { if (c.method === "DELETE") { gone.push(...found(c.url + "&").map(x => x.id)); return [200, undefined]; } return c.method === "GET" ? [200, found(c.url)] : [200, [rev("div", ME, "Tao")]]; };
    await S.publish(r); expect(calls.some(c => c.method === "POST")).toBe(false); expect(calls.find(c => c.method === "PATCH")!.url).toContain("id=eq.div");
    await S.unpublish(r); expect(gone).toEqual(["div"]);
    expect([S.isSame(r, rev("a", ME, "", online[1]) as never), S.isSame(r, rev("b", ME, "", online[0]) as never), S.isSame(r, rev("c", ME, "", {item_key: "edsheeran|÷#", title: "÷"}) as never)]).toEqual([true, false, true]);
    calls = []; await S.unpublish({a: "Tatsuro Yamashita", t: "For You", tr: null}); expect(calls).toHaveLength(1);   // un nom ordinaire : une seule clé, une seule demande
  });

  it("sans compte : publier, signaler, bloquer sont refusés avant tout envoi", async () => {
    const S = await svc(), st = await import("../src/core/store");
    const r = st.saveReview({id: "x", t: "T", a: "A"} as Album, null, 5, "");
    await expect(S.publish(r)).rejects.toThrow(/Connecte-toi/);
    await expect(S.report({review: "r1"}, "spam")).rejects.toThrow(/Connecte-toi/);
    await expect(S.block(BEA)).rejects.toThrow(/Connecte-toi/);
    expect(calls.length).toBe(0);
  });

  it("messages lisibles : pseudo pris, limite de 20 avis, hors ligne ; un double signalement n'est pas une erreur", async () => {
    acc.user = {id: ME, email: ""};
    const S = await svc();
    route = c => c.method === "GET" ? [200, []] : [409, {code: "23505", message: "duplicate key value violates unique constraint \"pub_profiles_pseudo_unique\""}];
    await expect(S.saveMyProfile({pseudo: "Bea"})).rejects.toThrow("Ce pseudo est déjà pris.");
    expect(S.pubWhy("P0001", 400, "limite atteinte : 20 avis par jour")).toBe("Limite atteinte : 20 avis publiés par jour.");
    globalThis.fetch = (async () => { throw new TypeError("Load failed"); }) as unknown as typeof fetch;
    await expect(S.feed()).rejects.toThrow(/ne répond pas/);
    /* il répond, mais pas une liste (page de maintenance, réponse vide) : même phrase, jamais un message de programmeur */
    for (const odd of [{}, null, "bonjour", 3]) { route = () => [200, odd]; const e = await S.feed().catch((x: Error) => x); expect(S.whyNot(e)).toMatch(/ne répond pas/); }
    expect(S.whyNot(new TypeError("r.filter is not a function"))).toBe("Ça n'a pas marché. Réessaie.");
    mockFetch(); calls = []; route = () => [409, {code: "23505", message: "duplicate"}];
    await expect(S.report({review: "r1"}, "spam")).resolves.toBeUndefined();
    expect(calls[0].body).toEqual({review_id: "r1", reason: "spam"});
  });

  it("profil public : créé (POST avec mon id) puis modifié (PATCH) ; photo envoyée dans avatars/<mon id>.jpg", async () => {
    acc.user = {id: ME, email: ""};
    const S = await svc();
    route = c => c.method === "GET" ? [200, []] : [201, [prof(ME, "Tao")]];
    await S.saveMyProfile({pseudo: " Tao ", grade: "Curieux", grade_i: 1, variety: 12});
    expect(calls.find(c => c.method === "POST")!.body).toEqual({id: ME, pseudo: "Tao", grade: "Curieux", grade_i: 1, variety: 12});
    calls = []; route = c => c.url.includes("/storage/") ? [200, {Key: "avatars/" + ME + ".jpg"}] : [200, [prof(ME, "Tao", {photo_v: 1})]];
    const p = await S.setMyPhoto("data:image/jpeg;base64,/9j/4AAQ");
    const up = calls[0];
    expect(up.url).toBe(URL0 + "/storage/v1/object/avatars/" + ME + ".jpg");
    expect(up.headers["x-upsert"]).toBe("true"); expect(up.headers["Content-Type"]).toBe("image/jpeg");
    expect(calls[1].method).toBe("PATCH"); expect((calls[1].body as {photo_v: number}).photo_v).toBeGreaterThan(1.7e9);   // l'heure : toujours nouveau, donc jamais l'ancienne image gardée par le téléphone
    expect(S.avatarUrl(p)).toBe(URL0 + "/storage/v1/object/public/avatars/" + ME + ".jpg?v=1");
    expect(S.avatarUrl({...p, photo_hidden: true})).toBeNull();
    expect(S.pseudoError("ab")).toMatch(/3/); expect(S.pseudoError("<b>Tao</b>")).toMatch(/interdit/); expect(S.pseudoError("Tao")).toBe("");
  });

  it("photo du téléphone et de la Communauté : toujours la même, un envoi raté est refait", async () => {
    const PH = "data:image/jpeg;base64,/9j/4AAQ", PH2 = "data:image/jpeg;base64,/9j/4AAR"; localStorage.removeItem("ph17auth:photo");
    let S = await svc(); acc.user = null; calls = []; expect(await S.matchPhoto(PH)).toBe(false); expect(calls).toHaveLength(0);
    acc.user = {id: ME, email: ""}; route = () => [200, []]; expect(await S.matchPhoto(PH)).toBe(false); expect(calls.every(c => c.method === "GET")).toBe(true);   // pas de profil public
    /* photo publique ancienne, autre photo sur le téléphone : envoyée toute seule, une seule fois */
    S = await svc(); route = c => c.url.includes("/storage/") ? [200, {}] : [200, [prof(ME, "Tao", {photo_v: 1})]]; calls = [];
    expect(await S.matchPhoto(PH)).toBe(true); expect(calls.map(c => c.method)).toEqual(["GET", "POST", "PATCH"]);
    calls = []; expect(await S.matchPhoto(PH)).toBe(false); expect(calls).toHaveLength(0);
    /* envoi raté : refait à la prochaine visite */
    S.photoTodo(); route = c => c.url.includes("/storage/") ? [500, {message: "panne"}] : [200, [prof(ME, "Tao", {photo_v: 1})]]; await expect(S.matchPhoto(PH2)).rejects.toThrow();
    route = c => c.url.includes("/storage/") ? [200, {}] : [200, [prof(ME, "Tao", {photo_v: 1})]]; expect(await S.matchPhoto(PH2)).toBe(true);
    /* retirée exprès : retirée aussi en ligne */
    S.photoTodo(); calls = []; expect(await S.matchPhoto(null)).toBe(true); expect((calls.at(-1)!.body as {photo_v: null}).photo_v).toBeNull();
  });
  it("photo : jamais retirée par un téléphone neuf, jamais montrée à qui n'en montre pas", async () => {
    localStorage.removeItem("ph17auth:photo"); acc.user = {id: ME, email: ""}; let S = await svc();
    route = () => [200, [prof(ME, "Tao", {photo_v: 1})]]; calls = []; expect(await S.matchPhoto(null)).toBe(false); expect(calls.every(c => c.method === "GET")).toBe(true);
    localStorage.removeItem("ph17auth:photo"); S = await svc(); route = () => [200, [prof(ME, "Tao")]]; calls = []; expect(await S.matchPhoto("data:image/jpeg;base64,/9j/4AAQ")).toBe(false); expect(calls.every(c => c.method === "GET")).toBe(true);
  });

  it("modération : RPC réservées (la base vérifie), admin lu une fois", async () => {
    acc.user = {id: ME, email: ""};
    const S = await svc();
    route = c => c.url.includes("pub_admins") ? [200, [{user_id: ME}]] : [200, []];
    expect(await S.isAdmin()).toBe(true); expect(await S.isAdmin()).toBe(true);
    expect(calls.filter(c => c.url.includes("pub_admins")).length).toBe(1);
    await S.modSetHidden("review", "r1", false); await S.modDelete("r1");
    expect(calls.slice(-2).map(c => [c.url.replace(URL0, ""), c.body])).toEqual([["/rest/v1/rpc/mod_set_hidden", {kind: "review", target: "r1", hide: false}], ["/rest/v1/rpc/mod_delete_review", {target: "r1"}]]);
  });
});

/* ---------- l'écran ---------- */
const SHELL = `<div id="app"><main id="views"><section class="view" id="v-comm"></section></main>
<div id="scrim"></div><div id="sheet" aria-hidden="true"><div id="sheetin"></div></div><div id="toast"></div></div>`;
async function screen() {
  document.body.innerHTML = SHELL;
  const ui = await import("../src/features/community/ui-community");
  const st = await import("../src/core/store");
  const {NAV} = await import("../src/app/nav");
  NAV.view = () => "comm";
  const V = document.getElementById("v-comm")!;
  ui.mountCommunity(V); ui.showCommunity();
  return {ui, st, V};
}
const tick = () => new Promise(r => setTimeout(r, 0));
const sheet = () => document.getElementById("sheetin")!;
const button = (root: Element, txt: string | RegExp) => [...root.querySelectorAll("button")].find(b => (typeof txt === "string" ? b.textContent === txt || b.getAttribute("aria-label") === txt : txt.test(b.textContent || ""))) as HTMLButtonElement;

describe("Communauté publique : l'écran", () => {
  it("« Tout le monde » par défaut : le fil se lit sans compte, avec pseudo et grade ; la connexion est proposée au moment de publier", async () => {
    route = c => c.url.includes("pub_reviews") ? [200, [rev("r1", BEA, "Bea", {body: "<img src=x onerror=alert(1)>"})]] : [200, []];
    const {V} = await screen();
    expect(V.querySelector(".cm-chips .on")!.textContent).toBe("Tout le monde");
    await tick(); await tick();
    const card = V.querySelector(".cm-card")!;
    expect(card.querySelector(".cm-name")!.textContent).toBe("Bea");
    expect(card.querySelector(".cm-text")!.textContent).toBe("<img src=x onerror=alert(1)>");      // texte brut, jamais du HTML
    expect(card.querySelector("img[src='x']")).toBeNull();
    expect(button(V, "Se connecter pour publier")).toBeFalsy(); expect(button(V, "Écrire un avis")).toBeTruthy();
    button(card, "Plus d'options").click();
    button(sheet(), "Signaler l'avis").click();
    expect(sheet().textContent).toContain("Un compte Tuneaway est nécessaire");              // signaler = compte
  });

  it("carte du fil : ⊕ ajoute le son à MES coups de cœur ; ♥ (avec le nombre) dit « j'ai aimé ton avis » ; sans compte → se connecter", async () => {
    const RID = "cccccccc-cccc-cccc-cccc-cccccccccccc";
    route = c => c.url.includes("pub_reviews") ? [200, [rev(RID, BEA, "Bea")]] : c.url.includes("pub_likes?select") ? [200, [{review_id: RID, user_id: "x"}]] : [200, []];
    const {V, st} = await screen();
    await tick(); await tick(); await tick();
    const card = V.querySelector(".cm-card")!;
    const fav = card.querySelector<HTMLButtonElement>(".hb.fav")!, like = card.querySelector<HTMLButtonElement>(".hb.like")!;
    expect(fav.getAttribute("aria-label")).toBe("Ajouter à mes coups de cœur");
    expect(like.hidden).toBe(false); expect(like.querySelector(".cm-likes")!.textContent).toBe("1");
    fav.click();
    expect(st.hearts().length).toBe(1); expect(fav.classList.contains("on")).toBe(true);
    like.click();
    expect(sheet().textContent).toContain("Connecte-toi pour donner un cœur");
  });

  it("fil vide ou hors ligne : un message clair, jamais de faux avis", async () => {
    route = () => [200, []];
    const {V} = await screen(); await tick(); await tick();
    expect(V.textContent).toContain("Personne n'a encore publié");
    expect(V.querySelectorAll(".cm-card").length).toBe(0);
  });

  it("écrire un avis connecté, sans profil public : on choisit d'abord son pseudo (règles affichées), puis l'avis part", async () => {
    acc.user = {id: ME, email: ""};
    let profiles: unknown[] = [];
    route = c => {
      if (c.url.includes("pub_profiles") && c.method === "GET") return [200, profiles];
      if (c.url.includes("pub_profiles")) { profiles = [prof(ME, "Tao")]; return [201, profiles]; }
      if (c.url.includes("pub_reviews") && c.method === "POST") return [201, [rev("r9", ME, "Tao")]];
      return [200, []];
    };
    const {ui, st} = await screen(); await tick();
    ui.reviewEditor({id: "a1", t: "For You", a: "Tatsuro Yamashita", year: 1982, cover: null}, null);
    const sw = sheet().querySelector(".cm-pubrow .sw")!;
    expect(sw.classList.contains("on")).toBe(true);                                          // connecté : publier est proposé
    button(sheet(), /Publier \(\+25 XP\)/).click();
    await tick(); await tick(); await tick();
    expect(sheet().textContent).toContain("Règles de la Communauté");
    const inp = sheet().querySelector<HTMLInputElement>(".pfield input")!; inp.value = "Tao";
    button(sheet(), "Accepter les règles et continuer").click();
    await new Promise(r => setTimeout(r, 400)); await tick(); await tick();
    expect(calls.some(c => c.method === "POST" && c.url.includes("pub_reviews"))).toBe(true);
    expect(st.myReviews()[0].pub).toBe(true);
  });

  it("modérateur : bouton « Modération » et file des signalements", async () => {
    acc.user = {id: ME, email: ""};
    route = c => {
      if (c.url.includes("pub_admins")) return [200, [{user_id: ME}]];
      if (c.url.includes("pub_profiles")) return [200, [prof(ME, "Tao")]];
      if (c.url.includes("mod_queue")) return [200, [{kind: "review", target: "r1", author: BEA, pseudo: "Bea", artist: "A", title: "T", track: null, body: "spam spam", hidden: true, reports: 3, reasons: ["spam"], last_at: "2026-12-04T10:00:00Z"}]];
      return [200, []];
    };
    const {V} = await screen(); await tick(); await tick(); await tick();
    button(V, "Modération").click(); await tick(); await tick();
    expect(sheet().textContent).toContain("3 signalements · Spam ou pub · masqué");
    button(sheet(), "Rétablir").click(); await tick(); await tick();
    expect(calls.some(c => c.url.endsWith("/rpc/mod_set_hidden"))).toBe(true);
  });
});

describe("suivre et classement du défi", () => {
  const fol = async () => ({F: await import("../src/features/community/follow"), Q: await import("../src/features/quiz/quiz")});
  it("base pas encore prête : rien n'apparaît ; prête mais sans compte : oui ; sans réseau : on redemandera", async () => {
    route = () => [404, {code: "PGRST205", message: "Could not find the table"}]; let {F} = await fol(); expect(await F.friendsReady()).toBe(false); expect(await F.friendsReady()).toBe(false); expect(calls).toHaveLength(1);
    F._resetFollow(); route = () => [401, {code: "42501", message: "permission denied"}]; expect(await F.friendsReady()).toBe(true);
    F._resetFollow(); route = () => [503, {}]; expect(await F.friendsReady()).toBe(false); route = () => [401, {code: "42501"}]; expect(await F.friendsReady()).toBe(true);
  });
  it("aucun score ne part sans avoir rejoint le classement ; ensuite, une seule fois ; quitter les efface", async () => {
    acc.user = {id: ME, email: ""}; const {F, Q} = await fol(), day = Q.dayKey(); Q.saveGame("day", [80, 120, 107, 160, 18], day, [0, 1, 0, 0, 2]);
    await F.sendToday(); expect(calls).toHaveLength(0);
    route = () => [201, undefined]; await F.join(); await F.sendToday(); const p = calls.filter(c => c.method === "POST"); expect(p).toHaveLength(1); expect(p[0].body).toEqual({user_id: ME, day, rounds: [80, 120, 107, 160, 18], picks: [0, 1, 0, 0, 2], sig: Q.daySig(day)});
    await F.leave(); expect(calls.at(-1)!.method).toBe("DELETE"); expect(calls.at(-1)!.url).toContain("user_id=eq." + ME); expect(F.joined()).toBe(false);
  });
  it("classement : le meilleur d'abord, ceux qui n'ont pas joué à la fin", async () => {
    const {F} = await fol(), r = (n: string, total: number | null) => ({p: prof(n, n) as never, s: total === null ? null : {} as never, total: total || 0, me: n === "moi"});
    expect(F.rank([r("zoe", null), r("moi", 485), r("bea", 620), r("ali", null), r("cid", 485)]).map(x => x.p.pseudo)).toEqual(["bea", "moi", "cid", "ali", "zoe"]);
  });
});

describe("demandes d'ami et nouvelles", () => {
  const LEA = "33333333-3333-4333-8333-333333333333"; type N = {f: string[]; r: {asker: string; asked: string}[]};
  const world = (w: N) => (c: Call): [number, unknown] => c.url.includes("/rpc/pub_ask_friend") ? [200, "asked"] : c.url.includes("/rpc/") || c.method === "DELETE" ? [204, undefined]
    : c.url.includes("pub_requests") ? [200, w.r] : c.url.includes("pub_follows") ? [200, w.f.map(followed => ({followed}))] : c.url.includes("pub_profiles") ? [200, [prof(BEA, "Bea"), prof(LEA, "Léa")].filter(p => c.url.includes(p.id))] : [200, []];
  const page = () => { document.body.innerHTML = '<div id="toast"></div><nav id="tabs"><button data-v="comm"></button></nav>'; };
  it("demander, accepter, refuser : la bonne personne à chaque fois", async () => {
    acc.user = {id: ME, email: ""}; const F = await import("../src/features/community/follow"); route = world({f: [], r: [{asker: BEA, asked: ME}, {asker: ME, asked: LEA}]});
    const r = await F.friendRequests(); expect(r.got).toEqual([BEA]); expect([...r.sent]).toEqual([LEA]);
    expect(await F.askFriend(LEA)).toBe(false); expect(calls.at(-1)!.body).toEqual({p_id: LEA}); expect((await F.following()).has(LEA)).toBe(false);
    await F.dropRequest(LEA, true); expect(calls.at(-1)!.url).toContain("asker=eq." + ME + "&asked=eq." + LEA); await F.acceptFriend(BEA); expect((await F.following()).has(BEA)).toBe(true); expect((await F.friendRequests()).got).toEqual([]);
    await F.dropRequest(BEA, false); expect(calls.at(-1)!.url).toContain("asker=eq." + BEA + "&asked=eq." + ME);
  });
  it("mon lien accepté : annoncé une seule fois, compté jusqu'à l'ouverture de « Amis » ; les amis déjà là ne sont pas des nouvelles", async () => {
    page(); acc.user = {id: ME, email: ""}; const N = await import("../src/features/community/friend-news"), w: N = {f: [BEA], r: []}; route = world(w); const dot = () => document.querySelector(".tabdot")?.textContent, said = () => document.getElementById("toast")!.textContent;
    await N.checkNews(true); expect(dot()).toBeUndefined(); expect(said()).toBe("");
    w.f = [LEA, BEA]; await N.checkNews(true); expect(dot()).toBe("1"); expect(said()).toBe("Léa et toi êtes amis");
    document.getElementById("toast")!.textContent = ""; await N.checkNews(true); expect(said()).toBe(""); expect(dot()).toBe("1");
    N.sawFriends([LEA, BEA], 0); expect(dot()).toBeUndefined(); await N.checkNews(true); expect(dot()).toBeUndefined();
    w.r = [{asker: BEA, asked: ME}]; w.f = [LEA]; await N.checkNews(true); expect(dot()).toBe("1"); expect(said()).toBe("Bea te demande en ami");
    acc.user = null; await N.checkNews(); expect(dot()).toBeUndefined();
  });
  it("un score joué ici mais absent en ligne repart, et s'affiche tout de suite", async () => {
    acc.user = {id: ME, email: ""}; const {F, Q} = await (async () => ({F: await import("../src/features/community/follow"), Q: await import("../src/features/quiz/quiz")}))(), day = Q.dayKey();
    Q.saveGame("day", [80, 120, 107, 160, 18], day, [0, 1, 0, 0, 2]); Q.setQuizPub(ME); (Q.quizMem().days[day] as {sent?: string}).sent = ME;
    route = c => c.url.includes("pub_profiles") ? [200, [prof(ME, "Tao")]] : c.method === "POST" ? [201, undefined] : [200, []];
    const L = await F.board(); expect(L[0].total).toBe(485); await vi.waitFor(() => expect(calls.filter(c => c.method === "POST" && c.url.includes("pub_quiz"))).toHaveLength(1));
  });
});

describe("ami par lien et collection visible", () => {
  const CODE = "0123456789abcdef0123456789abcdef";
  it("lien : créé une fois, relu tel quel ; un lien abîmé est ignoré ; une invitation attend le compte 7 jours", async () => {
    acc.user = {id: ME, email: ""}; const F = await import("../src/features/community/follow"); let made = false;
    route = c => c.url.includes("pub_invites") && c.method === "POST" ? (made = true, [201, undefined]) : [200, made ? [{code: CODE}] : []];
    const url = await F.myInvite(); expect(F.readInviteLink(url)).toEqual({id: ME, code: CODE}); await F.myInvite();
    expect(calls.filter(c => c.method === "POST")).toHaveLength(1); expect(calls.find(c => c.method === "POST")!.body).toEqual({user_id: ME});      // le code est tiré par la base, jamais choisi ici
    for (const bad of ["", "#ami=", "#ami=" + ME, "#ami=" + ME + ".zz", url + "ff", "#ami=x." + CODE]) expect(F.readInviteLink(bad)).toBeNull();
    F.keepInvite({id: BEA, code: CODE}); expect(F.pendingInvite()).toEqual({id: BEA, code: CODE});
    localStorage.setItem("ph17auth:ami", JSON.stringify({id: BEA, code: CODE, at: Date.now() - 8 * 864e5})); expect(F.pendingInvite()).toBeNull();
  });
  it("accepter relie par la base ; retirer coupe les deux sens et change mon lien", async () => {
    acc.user = {id: ME, email: ""}; const F = await import("../src/features/community/follow"); route = c => c.url.includes("pub_invites") ? [200, [{code: CODE}]] : [200, []];
    await F.acceptInvite({id: BEA, code: CODE}); expect(calls.find(c => c.url.endsWith("/rpc/pub_add_friend"))!.body).toEqual({p_id: BEA, p_code: CODE}); expect((await F.following()).has(BEA)).toBe(true);
    await F.setFollow(BEA, false); expect(calls.find(c => c.url.endsWith("/rpc/pub_remove_friend"))!.body).toEqual({p_id: BEA}); expect((await F.following()).has(BEA)).toBe(false); expect(calls.some(c => c.method === "DELETE")).toBe(false);
  });
  it("collection cachée par défaut : rien ne part ; montrée : seulement les rayons choisis ; cachée à nouveau : effacée en ligne", async () => {
    acc.user = {id: ME, email: ""}; const C = await import("../src/features/community/shared-coll"), S = await import("../src/core/store");
    S.toggleOwned({id: "123", t: "For You", a: "Tatsuro Yamashita", year: 1982, cover: "https://is1-ssl.mzstatic.com/x.jpg"} as Album); S.toggleSide({id: "9", t: "Secret", a: "Caché", cover: null} as Album);
    await C.syncColl(); expect(calls).toHaveLength(0); expect(C.myShow()).toBeNull();
    await C.setShow({v: true, h: true, s: false}); const p = calls.filter(c => c.method === "POST"); expect(p).toHaveLength(1);
    const d = (p[0].body as {data: Record<string, unknown>}).data; expect(d.v).toEqual([["Tatsuro Yamashita", "For You", 1982, "https://is1-ssl.mzstatic.com/x.jpg", "123", ""]]); expect(JSON.stringify(d)).not.toContain("Secret"); expect("s" in d).toBe(false);
    await C.syncColl(); expect(calls.filter(c => c.method === "POST")).toHaveLength(1);                                                                         // rien de neuf : rien ne repart
    acc.user = {id: BEA, email: ""}; expect(C.myShow()).toBeNull(); acc.user = {id: ME, email: ""};                                                              // un autre compte ne montre rien
    route = c => c.method === "DELETE" ? [500, {}] : [200, []]; await expect(C.setShow(null)).rejects.toThrow(); expect(C.myShow()).not.toBeNull();              // pas effacée en ligne = on ne dit pas « cachée »
    route = () => [204, undefined]; await C.setShow({v: false, h: false, s: false}); expect(calls.at(-1)!.method).toBe("DELETE"); expect(calls.at(-1)!.url).toContain("user_id=eq." + ME); expect(C.myShow()).toBeNull();
  });
  it("collection reçue : jamais crue sur parole", async () => {
    const C = await import("../src/features/community/shared-coll"); expect(C.readColl(null)).toBeNull(); expect(C.readColl([1])).toBeNull();
    const r = C.readColl({xp: "9e99", p: -4, n: {v: 3}, v: [["A", "T", 1980, "https://mechant.com/x.jpg", "javascript:1", "FRA"], "x", [null, "T"], ["B", "x".repeat(900), 1990, "", "77", "FR", "Titre"]]})!;
    expect(r.xp).toBe(1e7); expect(r.pays).toBe(0); expect(r.n.v).toBe(3); expect(r.shelves.h).toBeNull(); expect(r.shelves.v).toHaveLength(2);
    expect(r.shelves.v![0].al.cover).toBeNull(); expect(r.shelves.v![0].al.id).toBeUndefined(); expect(r.shelves.v![1].al.t).toHaveLength(120); expect(r.shelves.v![1].tr).toBe("Titre");
  });
  it("toucher la photo dans la Communauté ouvre le profil : sa collection d'abord si elle est montrée", async () => {
    acc.user = {id: ME, email: ""}; route = c => c.url.includes("pub_collections?select=data") ? [200, [{data: {xp: 1200, p: 7, n: {v: 1}, v: [["Fela Kuti", "<b>Zombie</b>", 1977, "", "5", ""]]}}]] : c.url.includes("pub_reviews") ? [200, [rev("r1", BEA, "Bea")]] : c.url.includes("pub_profiles") ? [200, [prof(BEA, "Bea")]] : [200, []];
    const {V} = await screen(); await tick(); await tick(); await tick(); expect(button(V, "Amis")).toBeTruthy();
    V.querySelector<HTMLButtonElement>(".cm-avb")!.click(); await vi.waitFor(() => expect(sheet().querySelector(".cm-tabs .on")?.textContent).toBe("Collection"));
    expect(sheet().querySelector(".acard b")!.textContent).toBe("<b>Zombie</b>"); expect(sheet().querySelector(".pstat b")!.textContent!.replace(/\D/g, "")).toBe("1200");
    button(sheet(), "Avis1").click(); expect(sheet().querySelector(".cm-card")).toBeTruthy();
  });
});

describe("un seul pseudo : celui de la Collection", () => {
  it("il part dans la Communauté s'il est libre ; vide, refusé ou déjà pris : celui en ligne reste des deux côtés ; sans réseau, rien ne change", async () => {
    acc.user = {id: ME, email: ""}; const S = await svc(); let pseudo = "Ancien";
    route = c => c.method === "PATCH" ? (pseudo = (c.body as {pseudo: string}).pseudo, [200, [prof(ME, pseudo)]]) : [200, [prof(ME, pseudo)]];
    expect(await S.matchName("Tao")).toBe("Tao"); expect(S.knownProfile()!.pseudo).toBe("Tao"); calls = []; expect(await S.matchName("Tao")).toBe("Tao"); expect(calls).toHaveLength(0);
    expect(await S.matchName("")).toBe("Tao"); expect(await S.matchName("<b>")).toBe("Tao"); expect(calls).toHaveLength(0);
    route = () => [409, {code: "23505", message: "pseudo_unique"}]; expect(await S.matchName("Bea")).toBe("Tao");
    globalThis.fetch = (async () => { throw new TypeError("Load failed"); }) as unknown as typeof fetch; await expect(S.matchName("Zoe")).rejects.toThrow();
  });
  it("première fois : le pseudo de la Collection est repris sans être redemandé ; demandé seulement s'il manque ou s'il est pris, puis gardé partout", async () => {
    acc.user = {id: ME, email: ""}; const {st} = await screen(), U = await import("../src/features/community/ui-public"); st.saveProfile({name: "Tao"});
    U.profileSetup(); expect(sheet().querySelector<HTMLElement>(".pfield")!.hidden).toBe(true); expect(sheet().querySelector(".cm-pn")!.textContent).toBe("Tao");
    route = c => c.method === "POST" ? [409, {code: "23505", message: "pub_profiles_pseudo_unique"}] : [200, []]; const go = () => button(sheet(), "Accepter les règles et continuer").click();
    go(); await vi.waitFor(() => expect(sheet().querySelector(".cm-err")!.textContent).toBe("Ce pseudo est déjà pris.")); expect(sheet().querySelector<HTMLElement>(".pfield")!.hidden).toBe(false);
    route = c => c.method === "POST" ? [201, [prof(ME, (c.body as {pseudo: string}).pseudo)]] : [200, []]; sheet().querySelector<HTMLInputElement>(".pfield input")!.value = "Tao75"; go();
    await vi.waitFor(() => expect(st.SET.name).toBe("Tao75"));
  });
});

describe("deux collections côte à côte", () => {
  it("ses vinyles que je cherche, ce qu'on a tous les deux, puis ses autres disques des mêmes artistes ; chaque disque une seule fois", async () => {
    const C = await import("../src/features/community/shared-coll"), S = await import("../src/core/store"), A = (a: string, t: string) => ({id: "", a, t, year: 1970, cover: null}) as unknown as Album;
    S.toggleOwned(A("Fela Kuti", "Zombie")); S.toggleHeart(A("Björk", "Debut"), null); S.toggleWanted(A("Nina Simone", "Pastel Blues"));
    const his = C.readColl({xp: 1, p: 1, n: {}, v: [["Fela Kuti", "ZOMBIE", 1977, "", "", ""], ["Nina Simone", "Pastel Blues", 1965, "", "", ""], ["Fela Kuti", "Expensive Shit", 1975, "", "", ""], ["Air", "Moon Safari", 1998, "", "", ""]], h: [["Bjork", "Post", 1995, "", "", ""], ["Nina Simone", "Pastel Blues", 1965, "", "", ""]], s: null})!;
    const B = C.between(his), names = (L: {al: Album}[]) => L.map(x => x.al.t);
    expect(names(B.want)).toEqual(["Pastel Blues"]); expect(names(B.both)).toEqual(["ZOMBIE"]); expect(names(B.near)).toEqual(["Expensive Shit", "Post"]);
    const only = C.between(C.readColl({v: null, h: [["Nina Simone", "Pastel Blues", 1965, "", "", ""]]})!); expect(only).toEqual({want: [], both: [], near: []});   // un coup de cœur n'est pas un vinyle qu'il possède
  });
});

describe("classement : mon défi joué sur un autre appareil", () => {
  it("compte comme joué ici aussi ; un score d'une autre liste de disques n'est pas repris", async () => {
    acc.user = {id: ME, email: ""}; await svc(); const F = await import("../src/features/community/follow"), Q = await import("../src/features/quiz/quiz"), day = Q.dayKey();
    let sig = "autre"; route = c => c.url.includes("/pub_quiz") ? [200, [{user_id: ME, day, rounds: [85, 100, 100, 100, 100], picks: [0, 1, 2, 3, 4], sig}]] : c.url.includes("/pub_profiles") ? [200, [prof(ME, "Tao")]] : [200, []];
    delete Q.quizMem().days[day]; expect((await F.board())[0].total).toBe(485); expect(Q.quizMem().days[day]).toBeUndefined();
    sig = Q.daySig(day); const L = await F.board(); expect(L[0].me).toBe(true); expect(Q.quizMem().days[day]).toMatchObject({s: 485, r: [85, 100, 100, 100, 100], sent: ME});
  });
});
