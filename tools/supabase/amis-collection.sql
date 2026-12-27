-- Tuneaway — Ami par lien (dans les deux sens) et collection visible ou cachée (27/12/2026)
-- À lancer APRÈS amis.sql. Se relance sans danger : rien n'est effacé, les comptes et les avis ne sont pas touchés.
begin;

-- le lien d'invitation de chacun : un code tiré par la base, lisible seulement par son propriétaire
create table if not exists public.pub_invites (
  user_id uuid primary key default auth.uid() references public.pub_profiles (id) on delete cascade,
  code text not null unique default replace(gen_random_uuid()::text, '-', '') check (code ~ '^[0-9a-f]{32}$'),
  created_at timestamptz not null default now()
);

-- la collection montrée aux autres : la ligne n'existe QUE si la personne a choisi de la montrer (cacher = effacer)
create table if not exists public.pub_collections (
  user_id uuid primary key default auth.uid() references public.pub_profiles (id) on delete cascade,
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 160000)
);

-- accepter une invitation : les deux se suivent. Le code doit être celui de cette personne.
create or replace function public.pub_add_friend(p_id uuid, p_code text)
returns void language plpgsql security definer set search_path = ''
as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'connexion requise' using errcode = '42501'; end if;
  if p_id = me then raise exception 'action impossible' using errcode = '42501'; end if;
  if not exists (select 1 from public.pub_invites i where i.user_id = p_id and i.code = p_code) then
    raise exception 'invitation introuvable' using errcode = 'P0001';
  end if;
  insert into public.pub_follows (follower, followed) select v.a, v.b from (values (me, p_id), (p_id, me)) v(a, b)
    where not exists (select 1 from public.pub_follows f where f.follower = v.a and f.followed = v.b)
    on conflict do nothing;
end $$;

-- retirer un ami : coupé dans les deux sens, et mon ancien lien ne marche plus
create or replace function public.pub_remove_friend(p_id uuid)
returns void language plpgsql security definer set search_path = ''
as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'connexion requise' using errcode = '42501'; end if;
  delete from public.pub_follows where (follower = me and followed = p_id) or (follower = p_id and followed = me);
  delete from public.pub_invites where user_id = me;
end $$;

-- une collection se voit si son propriétaire ne m'a pas bloqué et si son profil n'a pas été masqué après 3 signalements
create or replace function public.pub_can_see(p_owner uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select auth.uid() is not null
    and not exists (select 1 from public.pub_blocks b where b.blocker = p_owner and b.blocked = auth.uid())
    and exists (select 1 from public.pub_profiles p where p.id = p_owner and not p.photo_hidden);
$$;

alter table public.pub_invites enable row level security;
alter table public.pub_collections enable row level security;

drop policy if exists "pub invites read own" on public.pub_invites;
create policy "pub invites read own" on public.pub_invites for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "pub invites insert own" on public.pub_invites;
create policy "pub invites insert own" on public.pub_invites for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "pub collections read" on public.pub_collections;
create policy "pub collections read" on public.pub_collections for select to authenticated using (user_id = (select auth.uid()) or public.pub_can_see(user_id));
drop policy if exists "pub collections insert own" on public.pub_collections;
create policy "pub collections insert own" on public.pub_collections for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "pub collections update own" on public.pub_collections;
create policy "pub collections update own" on public.pub_collections for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "pub collections delete own" on public.pub_collections;
create policy "pub collections delete own" on public.pub_collections for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on table public.pub_invites, public.pub_collections from anon, authenticated;
grant select, insert (user_id) on table public.pub_invites to authenticated;
grant select, insert (user_id, data), update (user_id, data), delete on table public.pub_collections to authenticated;
revoke execute on function public.pub_add_friend(uuid, text), public.pub_remove_friend(uuid), public.pub_can_see(uuid) from public, anon;
grant execute on function public.pub_add_friend(uuid, text), public.pub_remove_friend(uuid), public.pub_can_see(uuid) to authenticated;
commit;
