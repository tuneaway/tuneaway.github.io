/* Règles de la base Supabase testées sur un vrai Postgres (PGlite, dans Node) qui imite Supabase :
   rôles anon / authenticated, auth.uid(), auth.users, storage. On rejoue schema.sql puis communaute.sql. */
import {describe, it, expect, beforeAll} from "vitest";
import {readFileSync} from "node:fs";
import {join} from "node:path";
import {PGlite} from "@electric-sql/pglite";

const ROOT = join(__dirname, "..");
const SQL = (f: string) => readFileSync(join(ROOT, "tools/supabase", f), "utf8");
const MOCK = `
create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
create schema auth; create schema storage;
create table auth.users (id uuid primary key, email text);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text, name text);
alter table storage.objects enable row level security;
grant usage on schema public, auth, storage to anon, authenticated;
grant select, insert, update, delete on storage.objects to authenticated;`;

const A = "00000000-0000-0000-0000-00000000000a", B = "00000000-0000-0000-0000-00000000000b", C = "00000000-0000-0000-0000-00000000000c",
  D = "00000000-0000-0000-0000-00000000000d", M = "00000000-0000-0000-0000-0000000000ad";
let db: PGlite;

/** lance une requête « comme » quelqu'un (uid) ou en anonyme (null) */
async function as<T = Record<string, unknown>>(uid: string | null, sql: string, params: unknown[] = []): Promise<T[]> {
  await db.exec(`select set_config('request.jwt.claim.sub', '${uid || ""}', false); set role ${uid ? "authenticated" : "anon"};`);
  try { return (await db.query<T>(sql, params)).rows; } finally { await db.exec("reset role; select set_config('request.jwt.claim.sub', '', false);"); }
}
const fails = async (p: Promise<unknown>, re?: RegExp) => { let err: unknown = null; try { await p; } catch (e) { err = e; } expect(err, "devait être refusé").not.toBeNull(); if (re) expect(String((err as Error).message)).toMatch(re); };
const review = (uid: string, k: string, extra = "", key = "key-" + k) => as(uid, `insert into public.pub_reviews (item_key, artist, title, note, body${extra ? ", cover" : ""}) values ($1, 'Artiste', 'Titre ' || $1, 8.5, 'Super'${extra ? ", $2" : ""}) returning id`, extra ? [key, extra] : [key]);

beforeAll(async () => {
  db = new PGlite();
  await db.exec(MOCK);
  for (const u of [A, B, C, D, M]) await db.query("insert into auth.users (id, email) values ($1, $2)", [u, u.slice(-2) + "@test.fr"]);
  await db.exec(SQL("schema.sql"));
  await db.exec(SQL("communaute.sql"));
  await db.exec(SQL("communaute.sql")); /* se relance sans danger */
  await db.exec(SQL("discogs.sql")); await db.exec(SQL("discogs.sql"));
  await db.exec(SQL("coeurs.sql")); await db.exec(SQL("coeurs.sql"));   /* cœurs sur les avis, se relance sans danger */
  await db.exec(SQL("amis.sql")); await db.exec(SQL("amis.sql"));   /* suivre + classement du défi, se relance sans danger */
  await db.exec(SQL("amis-collection.sql")); await db.exec(SQL("amis-collection.sql"));   /* ami par lien + collection visible */
  for (const [u, p] of [[A, "Tao"], [B, "Bea"], [C, "Cleo"], [D, "Dani"], [M, "Modo"]]) await as(u, "insert into public.pub_profiles (pseudo) values ($1)", [p]);
}, 60000);

describe("Cœurs sur les avis (coeurs.sql)", () => {
  it("un cœur par personne et par avis, visible par tous ; on ne retire que le sien ; pas sur son propre avis ni sur un avis masqué", async () => {
    const [r] = await review(D, "lk1");
    await as(B, "insert into public.pub_likes (review_id) values ($1)", [r.id]);
    await fails(as(B, "insert into public.pub_likes (review_id) values ($1)", [r.id]), /unique|duplicate/i);
    await as(C, "insert into public.pub_likes (review_id) values ($1)", [r.id]);
    expect((await as(null, "select user_id from public.pub_likes where review_id = $1", [r.id])).length).toBe(2);
    await fails(as(D, "insert into public.pub_likes (review_id) values ($1)", [r.id]));                  // son propre avis
    await fails(as(null, "insert into public.pub_likes (review_id, user_id) values ($1, $2)", [r.id, A]));   // sans compte
    await fails(as(A, "insert into public.pub_likes (review_id, user_id) values ($1, $2)", [r.id, B]));      // au nom d'un autre
    expect((await as(A, "delete from public.pub_likes where review_id = $1 returning user_id", [r.id])).length).toBe(0);
    expect((await as(B, "delete from public.pub_likes where review_id = $1 returning user_id", [r.id])).length).toBe(1);
    await as(M, "update public.pub_reviews set hidden = true where id = $1", [r.id]).catch(() => null);
    await db.query("update public.pub_reviews set hidden = true where id = $1", [r.id]);
    await fails(as(A, "insert into public.pub_likes (review_id) values ($1)", [r.id]));                     // avis masqué
    await db.query("delete from public.pub_reviews where id = $1", [r.id]);
    expect((await db.query("select * from public.pub_likes where review_id = $1", [r.id])).rows.length).toBe(0);   // effacés avec l'avis
  });
});

describe("Suivre et classement du défi (amis.sql)", () => {
  const put = (u: string, day = "current_date", r = "{80,120,107,160,18}", i = "{0,1,0,0,2}") => as(u, `insert into public.pub_quiz (day, rounds, picks, sig) values (${day}, '${r}', '${i}', 'abc123')`);
  const see = async (u: string | null, who: string) => (await as(u, "select 1 from public.pub_quiz where user_id = $1", [who])).length;
  it("un score n'est vu que par son auteur et par ceux qui le suivent ; une fois par jour, sans retouche ; valeurs impossibles refusées", async () => {
    await put(A); expect(await see(A, A)).toBe(1); expect(await see(B, A)).toBe(0); await fails(see(null, A), /permission/i);
    await as(B, "insert into public.pub_follows (followed) values ($1)", [A]); expect(await see(B, A)).toBe(1); expect(await see(C, A)).toBe(0);
    await fails(put(A), /unique|duplicate/i); await fails(as(A, "update public.pub_quiz set rounds = '{200,200,200,200,200}'"), /permission/i);
    await fails(put(C, "current_date", "{201,0,0,0,0}")); await fails(put(C, "current_date", "{1,2,3}")); await fails(put(C, "current_date", "{1,2,3,4,null}")); await fails(put(C, "current_date", "{1,2,3,4,5}", "{0,0,0,0,10}")); await fails(put(C, "current_date - 5"));
    await fails(as(C, "insert into public.pub_quiz (user_id, day, rounds, picks) values ($1, current_date, '{1,1,1,1,1}', '{0,0,0,0,0}')", [D]));
    expect((await as(B, "delete from public.pub_quiz where user_id = $1 returning day", [A])).length).toBe(0); expect((await as(A, "delete from public.pub_quiz where user_id = $1 returning day", [A])).length).toBe(1);
  });
  it("chacun ne voit et ne coupe que ses abonnements ; ni soi-même, ni au nom d'un autre, ni sans compte", async () => {
    expect((await as(A, "select * from public.pub_follows")).length).toBe(0); expect((await as(B, "select * from public.pub_follows")).length).toBe(1);
    await fails(as(A, "insert into public.pub_follows (followed) values ($1)", [A])); await fails(as(A, "insert into public.pub_follows (follower, followed) values ($1, $2)", [C, D])); await fails(as(null, "select * from public.pub_follows"), /permission/i);
    expect((await as(A, "delete from public.pub_follows where follower = $1 returning followed", [B])).length).toBe(0);
  });
  it("bloquer coupe l'abonnement dans les deux sens et empêche de suivre à nouveau", async () => {
    await as(A, "insert into public.pub_follows (followed) values ($1)", [B]); await as(A, "insert into public.pub_blocks (blocked) values ($1)", [B]);
    expect((await db.query("select 1 from public.pub_follows")).rows.length).toBe(0);
    await fails(as(B, "insert into public.pub_follows (followed) values ($1)", [A]), /impossible/); await fails(as(A, "insert into public.pub_follows (followed) values ($1)", [B]), /impossible/);
    await as(A, "delete from public.pub_blocks where blocked = $1", [B]);
  });
});

describe("Ami par lien et collection visible (amis-collection.sql)", () => {
  const code = async (u: string) => { await as(u, "insert into public.pub_invites default values"); return (await as<{code: string}>(u, "select code from public.pub_invites"))[0].code; };
  const links = async () => (await db.query("select 1 from public.pub_follows")).rows.length, add = (u: string | null, id: string, c: string) => as(u, "select public.pub_add_friend($1, $2)", [id, c]);
  it("le lien relie dans les deux sens ; code faux, code d'un autre, soi-même ou sans compte : refusé", async () => {
    await db.exec("delete from public.pub_follows"); const c = await code(A), d = await code(D);
    expect((await as(B, "select * from public.pub_invites")).length).toBe(0); await fails(as(null, "select * from public.pub_invites"), /permission/i);
    await fails(as(B, "insert into public.pub_invites (user_id, code) values ($1, '" + "0".repeat(32) + "')", [B]), /permission/i);
    await fails(add(B, A, "0".repeat(32)), /introuvable/); await fails(add(B, A, d), /introuvable/); await fails(add(A, A, c), /impossible/); await fails(add(null, A, c), /permission/i); expect(await links()).toBe(0);
    await add(B, A, c); await add(B, A, c); expect(await links()).toBe(2);
    expect((await as(A, "select followed from public.pub_follows"))).toEqual([{followed: B}]);
  });
  it("retirer un ami coupe les deux sens et change le lien ; quelqu'un de bloqué ne peut pas revenir par le lien", async () => {
    const c = (await as<{code: string}>(A, "select code from public.pub_invites"))[0].code; await as(C, "insert into public.pub_follows (followed) values ($1)", [A]);
    await as(A, "select public.pub_remove_friend($1)", [B]); expect(await links()).toBe(1); await fails(add(B, A, c), /introuvable/);   // l'abonnement de Cleo reste
    const n = await code(A); expect(n).not.toBe(c); await as(A, "insert into public.pub_blocks (blocked) values ($1)", [B]); await fails(add(B, A, n), /impossible/); await as(A, "delete from public.pub_blocks where blocked = $1", [B]);
    await db.exec("delete from public.pub_follows");
  });
  it("collection : visible seulement si je la montre, avec un compte ; pas par une personne bloquée ; je n'écris que la mienne ; cacher l'efface", async () => {
    const see = async (u: string) => (await as(u, "select data from public.pub_collections where user_id = $1", [A])).length;
    expect(await see(B)).toBe(0); await as(A, `insert into public.pub_collections (data) values ('{"x":5}')`); expect(await see(B)).toBe(1); await fails(as(null, "select * from public.pub_collections"), /permission/i);
    await as(A, `insert into public.pub_collections (user_id, data) values ($1, '{"x":6}') on conflict (user_id) do update set user_id = excluded.user_id, data = excluded.data`, [A]);
    expect((await as(B, `update public.pub_collections set data = '{}' returning user_id`)).length).toBe(0); expect((await as(B, "delete from public.pub_collections returning user_id")).length).toBe(0);
    await fails(as(B, "insert into public.pub_collections (user_id, data) values ($1, '{}')", [C])); await fails(as(B, "insert into public.pub_collections (data) values ('[1]')")); await fails(as(B, "insert into public.pub_collections (data) values (jsonb_build_object('a', repeat('x', 170000)))"));
    await as(A, "insert into public.pub_blocks (blocked) values ($1)", [B]); expect(await see(B)).toBe(0); expect(await see(C)).toBe(1); await as(A, "delete from public.pub_blocks where blocked = $1", [B]);
    await db.query("update public.pub_profiles set photo_hidden = true where id = $1", [A]); expect(await see(C)).toBe(0); expect(await see(A)).toBe(1); await db.query("update public.pub_profiles set photo_hidden = false where id = $1", [A]);
    await as(A, "delete from public.pub_collections"); expect(await see(B)).toBe(0);
  });
});

describe("Communauté publique : règles de la base (communaute.sql)", () => {
  it("pseudo unique (sans tenir compte des majuscules) et propre", async () => {
    await fails(as(B, "update public.pub_profiles set pseudo = 'TAO' where id = $1", [B]), /unique|duplicate/i);
    await fails(as(B, "update public.pub_profiles set pseudo = '<script>' where id = $1", [B]));
    await fails(as(B, "update public.pub_profiles set pseudo = 'ab' where id = $1", [B]));
    expect((await as(B, "update public.pub_profiles set pseudo = 'Béa' where id = $1 returning pseudo", [B]))[0].pseudo).toBe("Béa");
  });

  it("un avis publié est lisible par tous, même sans compte ; personne d'autre ne peut le modifier ni l'effacer", async () => {
    const [r] = await review(A, "a1");
    expect((await as(null, "select title from public.pub_reviews where id = $1", [r.id])).length).toBe(1);
    await fails(as(null, "insert into public.pub_reviews (user_id, item_key, artist, title, note) values ($1, 'x1x', 'a', 't', 5)", [A]));
    expect((await as(B, "update public.pub_reviews set body = 'piraté' where id = $1 returning id", [r.id])).length).toBe(0);
    expect((await as(B, "delete from public.pub_reviews where id = $1 returning id", [r.id])).length).toBe(0);
    await fails(as(B, "insert into public.pub_reviews (user_id, item_key, artist, title, note) values ($1, 'x2x', 'a', 't', 5)", [A]));
    expect((await as(A, "update public.pub_reviews set body = 'Modifié' where id = $1 returning body", [r.id]))[0].body).toBe("Modifié");
  });

  it("l'auteur ne peut ni se démasquer ni gonfler ses chiffres, ni se déclarer modérateur", async () => {
    const [r] = await review(A, "a2");
    await fails(as(A, "update public.pub_reviews set hidden = false, reports = 0 where id = $1", [r.id]), /permission/i);
    await fails(as(A, "update public.pub_profiles set photo_hidden = false where id = $1", [A]), /permission/i);
    await fails(as(A, "insert into public.pub_admins (user_id) values ($1)", [A]), /permission/i);
    await fails(as(A, "select * from public.mod_queue()"), /modération|permission/i);
  });

  it("note au demi-point entre 0 et 10, texte de 600 caractères au plus, pochette Apple/Deezer seulement", async () => {
    await fails(as(A, "insert into public.pub_reviews (item_key, artist, title, note) values ('n1x', 'a', 't', 8.3)"));
    await fails(as(A, "insert into public.pub_reviews (item_key, artist, title, note) values ('n2x', 'a', 't', 11)"));
    await fails(as(A, "insert into public.pub_reviews (item_key, artist, title, note, body) values ('n3x', 'a', 't', 5, repeat('x', 601))"));
    await fails(review(A, "c1", "javascript:alert(1)"));
    await fails(review(A, "c2", "https://evil.example/x.jpg"));
    await fails(review(A, "c3", "https://is1-ssl.mzstatic.com/a.jpg\" onerror=\"x"));
    expect((await review(A, "c4", "https://is3-ssl.mzstatic.com/image/thumb/Music/x/400x400bb.jpg")).length).toBe(1);
    expect((await review(A, "c5", "https://e-cdns-images.dzcdn.net/images/cover/abc/1000x1000-000000-80-0-0.jpg")).length).toBe(1);
  });

  it("un seul avis par disque et par personne", async () => {
    await review(B, "dup");
    await fails(review(B, "dup"), /unique|duplicate/i);
  });

  it("3 signalements de personnes différentes masquent l'avis ; on ne signale ni deux fois ni soi-même", async () => {
    const [r] = await review(A, "rep");
    await fails(as(A, "insert into public.pub_reports (review_id, reason) values ($1, 'spam')", [r.id]), /propre/);
    await as(B, "insert into public.pub_reports (review_id, reason) values ($1, 'spam')", [r.id]);
    await fails(as(B, "insert into public.pub_reports (review_id, reason) values ($1, 'hate')", [r.id]), /unique|duplicate/i);
    await as(C, "insert into public.pub_reports (review_id, reason) values ($1, 'offensive')", [r.id]);
    expect((await as(null, "select id from public.pub_reviews where id = $1", [r.id])).length).toBe(1);
    await as(D, "insert into public.pub_reports (review_id, reason) values ($1, 'other')", [r.id]);
    expect((await as(null, "select id from public.pub_reviews where id = $1", [r.id])).length).toBe(0);
    expect((await as(C, "select id from public.pub_reviews where id = $1", [r.id])).length).toBe(0);
    expect((await as(A, "select hidden from public.pub_reviews where id = $1", [r.id]))[0].hidden).toBe(true);
    expect((await as(B, "select reporter from public.pub_reports")).every(x => x.reporter === B)).toBe(true);
  });

  it("3 signalements d'un profil cachent sa photo", async () => {
    for (const u of [B, C, D]) await as(u, "insert into public.pub_reports (profile_id, reason) values ($1, 'sexual')", [A]);
    expect((await as(null, "select photo_hidden from public.pub_profiles where id = $1", [A]))[0].photo_hidden).toBe(true);
  });

  it("bloquer quelqu'un fait disparaître ses avis de mon fil (et seulement du mien)", async () => {
    await review(C, "blk");
    await as(B, "insert into public.pub_blocks (blocked) values ($1)", [C]);
    expect((await as(B, "select id from public.pub_reviews where user_id = $1", [C])).length).toBe(0);
    expect((await as(D, "select id from public.pub_reviews where user_id = $1", [C])).length).toBeGreaterThan(0);
    expect((await as(D, "select * from public.pub_blocks")).length).toBe(0);
  });

  it("le modérateur voit les signalements, rétablit ou supprime", async () => {
    await db.query("insert into public.pub_admins (user_id) values ($1)", [M]);
    const q = await as<{kind: string; target: string; reports: number; hidden: boolean}>(M, "select * from public.mod_queue()");
    const rv = q.find(x => x.kind === "review" && x.hidden)!;
    expect(rv && Number(rv.reports)).toBe(3);
    await as(M, "select public.mod_set_hidden('review', $1, false)", [rv.target]);
    expect((await as(null, "select reports from public.pub_reviews where id = $1", [rv.target]))[0].reports).toBe(0);
    await as(M, "select public.mod_set_hidden('profile', $1, false)", [A]);
    expect((await as(null, "select photo_hidden from public.pub_profiles where id = $1", [A]))[0].photo_hidden).toBe(false);
    await as(M, "select public.mod_delete_review($1)", [rv.target]);
    expect((await as(A, "select id from public.pub_reviews where id = $1", [rv.target])).length).toBe(0);
  });

  it("pas plus de 20 avis par jour et par compte", async () => {
    for (let i = 0; i < 20; i++) await review(D, "lim" + i);
    await fails(review(D, "lim20"), /20 avis/);
  });

  it("photo de profil : seulement mon propre fichier <id>.jpg dans « avatars »", async () => {
    const b = await db.query<{public: boolean; file_size_limit: number}>("select public, file_size_limit from storage.buckets where id = 'avatars'");
    expect(b.rows[0]).toEqual({public: true, file_size_limit: 307200});
    expect((await as(B, "insert into storage.objects (bucket_id, name) values ('avatars', $1) returning name", [B + ".jpg"])).length).toBe(1);
    await fails(as(B, "insert into storage.objects (bucket_id, name) values ('avatars', $1)", [A + ".jpg"]));
    await fails(as(B, "insert into storage.objects (bucket_id, name) values ('avatars', 'autre.jpg')"));
    expect((await as(B, "delete from storage.objects where name = $1 returning name", [A + ".jpg"])).length).toBe(0);
  });

  it("« Supprimer mon compte » efface aussi le profil public et les avis", async () => {
    await as(C, "select public.delete_my_account()");
    expect((await db.query("select 1 from public.pub_profiles where id = $1", [C])).rows.length).toBe(0);
    expect((await db.query("select 1 from public.pub_reviews where user_id = $1", [C])).rows.length).toBe(0);
  });
  it("liaison Discogs : la salle d'attente est fermée aux visiteurs et aux comptes", async () => {
    await db.query("insert into public.dgs_pending (n, blob, username) values ($1, $2, $3)", ["abcdefghijklmnopqrstuvwxyz", "secret", "tao"]);
    await fails(as(null, "select * from public.dgs_pending"));
    await fails(as(A, "select * from public.dgs_pending"));
    await fails(as(A, "insert into public.dgs_pending (n) values ('zzzzzzzzzzzzzzzzzzzzzz')"));
    await fails(db.query("insert into public.dgs_pending (n) values ('court')"));
  });
});

describe("Demandes d'ami (amis-demandes.sql)", () => {
  const ask = async (u: string | null, id: string) => (await as<{r: string}>(u, "select public.pub_ask_friend($1) as r", [id]))[0].r, accept = (u: string | null, id: string) => as(u, "select public.pub_accept_friend($1)", [id]);
  const links = async () => (await db.query("select 1 from public.pub_follows")).rows.length, reqs = async () => (await db.query("select 1 from public.pub_requests")).rows.length;
  const P: string[] = [1, 2, 3].map(i => "00000000-0000-0000-0000-0000000000f" + i);
  beforeAll(async () => {
    await db.exec(SQL("amis-demandes.sql")); await db.exec(SQL("amis-demandes.sql"));
    for (const [i, u] of P.entries()) { await db.query("insert into auth.users (id, email) values ($1, $2)", [u, "p" + i + "@test.fr"]); await as(u, "insert into public.pub_profiles (pseudo) values ($1)", ["Ami" + i]); }
    await db.exec("delete from public.pub_follows");
  });
  it("une demande ne relie personne ; seul celui qui la reçoit peut accepter ; les autres ne la voient pas", async () => {
    const [X, Y, Z] = P; expect(await ask(X, Y)).toBe("asked"); expect(await ask(X, Y)).toBe("asked"); expect(await reqs()).toBe(1); expect(await links()).toBe(0);
    for (const u of [X, Y]) expect((await as(u, "select * from public.pub_requests")).length).toBe(1); expect((await as(Z, "select * from public.pub_requests")).length).toBe(0); await fails(as(null, "select * from public.pub_requests"), /permission/i);
    await fails(accept(X, Y), /introuvable/); await fails(accept(Z, X), /introuvable/); await fails(accept(null, X), /permission/i); await fails(ask(null, X), /permission/i); await fails(ask(X, X), /impossible/); expect(await links()).toBe(0);
    await fails(as(X, "insert into public.pub_requests (asker, asked) values ($1, $2)", [Z, X]), /permission/i);
    expect((await as(Z, "delete from public.pub_requests returning asker")).length).toBe(0);
    await accept(Y, X); expect(await links()).toBe(2); expect(await reqs()).toBe(0);
  });
  it("refuser ou annuler efface ; deux demandes croisées = amis ; le lien d'invitation relie toujours tout de suite", async () => {
    const [X, , Z] = P; await ask(X, Z); expect((await as(Z, "delete from public.pub_requests where asker = $1 and asked = $2 returning asker", [X, Z])).length).toBe(1); expect(await links()).toBe(2);
    await ask(X, Z); expect(await ask(Z, X)).toBe("friends"); expect(await links()).toBe(4); expect(await reqs()).toBe(0);
    await as(X, "select public.pub_remove_friend($1)", [Z]); expect(await links()).toBe(2); await ask(X, Z);
    await as(X, "insert into public.pub_invites default values"); const c = (await as<{code: string}>(X, "select code from public.pub_invites"))[0].code; await as(Z, "select public.pub_add_friend($1, $2)", [X, c]); expect(await links()).toBe(4); expect(await reqs()).toBe(0);
    await as(X, "select public.pub_remove_friend($1)", [Z]);
  });
  it("une appli pas à jour qui « suit » quelqu'un envoie une demande : personne ne voit mes scores sans mon accord", async () => {
    const [X, , Z] = P; await as(Z, "insert into public.pub_follows (follower, followed) values ($1, $2)", [Z, X]); expect(await links()).toBe(2); expect(await reqs()).toBe(1);
    await as(X, "insert into public.pub_follows (followed) values ($1)", [Z]); expect(await links()).toBe(4); expect(await reqs()).toBe(0); await as(X, "select public.pub_remove_friend($1)", [Z]);
  });
  it("bloquer efface la demande et empêche d'en refaire une", async () => {
    const [X, , Z] = P; await ask(Z, X); await as(X, "insert into public.pub_blocks (blocked) values ($1)", [Z]); expect(await reqs()).toBe(0);
    await fails(ask(Z, X), /impossible/); await fails(ask(X, Z), /impossible/); await fails(as(Z, "insert into public.pub_follows (followed) values ($1)", [X]), /impossible/); expect(await links()).toBe(2);
  });
});
