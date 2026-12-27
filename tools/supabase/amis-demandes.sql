-- Tuneaway — Demandes d'ami (27/12/2026)
-- À lancer APRÈS amis-collection.sql. Se relance sans danger : rien n'est effacé, les amis déjà reliés le restent.
-- Lien d'invitation = amis tout de suite (pub_add_friend, inchangé). Sans lien = une demande, que l'autre accepte ou refuse.
begin;

create table if not exists public.pub_requests (
  asker uuid not null references public.pub_profiles (id) on delete cascade,
  asked uuid not null references public.pub_profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (asker, asked),
  check (asker <> asked)
);
create index if not exists pub_requests_asked on public.pub_requests (asked);

-- demander : « asked » = demande envoyée, « friends » = amis tout de suite (l'autre m'avait déjà demandé ou suivi)
create or replace function public.pub_ask_friend(p_id uuid)
returns text language plpgsql security definer set search_path = ''
as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'connexion requise' using errcode = '42501'; end if;
  if p_id = me or exists (select 1 from public.pub_blocks b where (b.blocker = p_id and b.blocked = me) or (b.blocker = me and b.blocked = p_id)) then
    raise exception 'action impossible' using errcode = '42501';
  end if;
  if exists (select 1 from public.pub_requests r where r.asker = p_id and r.asked = me)
     or exists (select 1 from public.pub_follows f where f.follower = p_id and f.followed = me) then
    insert into public.pub_follows (follower, followed) values (me, p_id), (p_id, me) on conflict do nothing;
    return 'friends';
  end if;
  if (select count(*) from public.pub_requests r where r.asker = me) >= 50 then
    raise exception 'limite atteinte : 50 demandes en attente' using errcode = 'P0001';
  end if;
  insert into public.pub_requests (asker, asked) values (me, p_id) on conflict do nothing;
  return 'asked';
end $$;

-- accepter : seulement une demande que cette personne m'a vraiment envoyée
create or replace function public.pub_accept_friend(p_id uuid)
returns void language plpgsql security definer set search_path = ''
as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'connexion requise' using errcode = '42501'; end if;
  if not exists (select 1 from public.pub_requests r where r.asker = p_id and r.asked = me) then
    raise exception 'demande introuvable' using errcode = 'P0001';
  end if;
  insert into public.pub_follows (follower, followed) values (me, p_id), (p_id, me) on conflict do nothing;
end $$;

-- plus personne ne suit quelqu'un sans son accord : un ancien « Suivre » (appli pas encore à jour) devient une demande.
-- Volontairement SANS security definer : current_user dit si l'écriture vient d'une personne ou d'une fonction ci-dessus.
create or replace function public.pub_follow_to_request()
returns trigger language plpgsql set search_path = ''
as $$ begin
  if current_user in ('authenticated', 'anon') then perform public.pub_ask_friend(new.followed); return null; end if;
  return new;
end $$;
drop trigger if exists pub_follows_ask on public.pub_follows;
create trigger pub_follows_ask before insert on public.pub_follows for each row execute function public.pub_follow_to_request();

-- devenus amis (lien ou demande acceptée) ou bloqués : les demandes entre ces deux personnes disparaissent
create or replace function public.pub_requests_clean()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare a uuid; b uuid;
begin
  if tg_table_name = 'pub_blocks' then a := new.blocker; b := new.blocked; else a := new.follower; b := new.followed; end if;
  delete from public.pub_requests r where (r.asker = a and r.asked = b) or (r.asker = b and r.asked = a);
  return null;
end $$;
drop trigger if exists pub_follows_requests on public.pub_follows;
create trigger pub_follows_requests after insert on public.pub_follows for each row execute function public.pub_requests_clean();
drop trigger if exists pub_blocks_requests on public.pub_blocks;
create trigger pub_blocks_requests after insert on public.pub_blocks for each row execute function public.pub_requests_clean();

alter table public.pub_requests enable row level security;
drop policy if exists "pub requests read" on public.pub_requests;
create policy "pub requests read" on public.pub_requests for select to authenticated using ((select auth.uid()) in (asker, asked));
-- refuser (celui qui reçoit) ou annuler (celui qui a demandé) = effacer
drop policy if exists "pub requests delete" on public.pub_requests;
create policy "pub requests delete" on public.pub_requests for delete to authenticated using ((select auth.uid()) in (asker, asked));

revoke all on table public.pub_requests from anon, authenticated;
grant select, delete on table public.pub_requests to authenticated;
revoke execute on function public.pub_ask_friend(uuid), public.pub_accept_friend(uuid), public.pub_follow_to_request(), public.pub_requests_clean() from public, anon, authenticated;
grant execute on function public.pub_ask_friend(uuid), public.pub_accept_friend(uuid) to authenticated;
commit;
