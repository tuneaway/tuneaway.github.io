-- =====================================================================
-- Tuneaway — Suivre des gens et classement du défi entre amis (27/12/2026)
-- À coller en entier dans Supabase › SQL Editor › « New query », puis « Run ».
-- Se relance sans danger : aucune donnée n'est effacée.
-- · Suivre : chacun ne voit et ne modifie que SES abonnements ; impossible entre deux personnes dont l'une a bloqué l'autre.
-- · Scores : un par personne et par jour, jamais modifiable ; visible par soi et par ceux qui la suivent.
--   L'appli n'envoie un score que si la personne a rejoint le classement.
-- =====================================================================
begin;

create table if not exists public.pub_follows (
  follower uuid not null default auth.uid() references public.pub_profiles (id) on delete cascade,
  followed uuid not null references public.pub_profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower, followed),
  check (follower <> followed)
);
create index if not exists pub_follows_followed on public.pub_follows (followed);

create table if not exists public.pub_quiz (
  user_id uuid not null default auth.uid() references public.pub_profiles (id) on delete cascade,
  day date not null,
  rounds smallint[] not null check (array_ndims(rounds) = 1 and cardinality(rounds) = 5 and array_position(rounds, null) is null and 0 <= all (rounds) and 200 >= all (rounds)),
  picks smallint[] not null check (array_ndims(picks) = 1 and cardinality(picks) = 5 and array_position(picks, null) is null and 0 <= all (picks) and 9 >= all (picks)),
  sig text not null default '' check (sig ~ '^[0-9a-z]{0,8}$'),
  created_at timestamptz not null default now(),
  primary key (user_id, day)
);

-- pas d'abonnement entre deux personnes dont l'une a bloqué l'autre ; 300 abonnements au plus
create or replace function public.pub_follow_guard()
returns trigger language plpgsql security definer set search_path = ''
as $$ begin
  if exists (select 1 from public.pub_blocks b where (b.blocker = new.followed and b.blocked = new.follower) or (b.blocker = new.follower and b.blocked = new.followed)) then
    raise exception 'action impossible' using errcode = '42501';
  end if;
  if (select count(*) from public.pub_follows where follower = new.follower) >= 300 then
    raise exception 'limite atteinte : 300 abonnements' using errcode = 'P0001';
  end if;
  return new;
end $$;
drop trigger if exists pub_follows_guard on public.pub_follows;
create trigger pub_follows_guard before insert on public.pub_follows for each row execute function public.pub_follow_guard();

-- bloquer quelqu'un coupe l'abonnement dans les deux sens
create or replace function public.pub_block_unfollow()
returns trigger language plpgsql security definer set search_path = ''
as $$ begin
  delete from public.pub_follows where (follower = new.blocker and followed = new.blocked) or (follower = new.blocked and followed = new.blocker);
  return new;
end $$;
drop trigger if exists pub_blocks_unfollow on public.pub_blocks;
create trigger pub_blocks_unfollow after insert on public.pub_blocks for each row execute function public.pub_block_unfollow();

alter table public.pub_follows enable row level security;
alter table public.pub_quiz enable row level security;

drop policy if exists "pub follows read own" on public.pub_follows;
create policy "pub follows read own" on public.pub_follows for select to authenticated using ((select auth.uid()) = follower);
drop policy if exists "pub follows insert own" on public.pub_follows;
create policy "pub follows insert own" on public.pub_follows for insert to authenticated with check ((select auth.uid()) = follower);
drop policy if exists "pub follows delete own" on public.pub_follows;
create policy "pub follows delete own" on public.pub_follows for delete to authenticated using ((select auth.uid()) = follower);

drop policy if exists "pub quiz read" on public.pub_quiz;
create policy "pub quiz read" on public.pub_quiz for select to authenticated using (
  user_id = (select auth.uid())
  or exists (select 1 from public.pub_follows f where f.follower = (select auth.uid()) and f.followed = pub_quiz.user_id));
drop policy if exists "pub quiz insert own" on public.pub_quiz;
create policy "pub quiz insert own" on public.pub_quiz for insert to authenticated
  with check ((select auth.uid()) = user_id and day between current_date - 1 and current_date + 1);
drop policy if exists "pub quiz delete own" on public.pub_quiz;
create policy "pub quiz delete own" on public.pub_quiz for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on table public.pub_follows, public.pub_quiz from anon, authenticated;
grant select, insert (follower, followed), delete on table public.pub_follows to authenticated;
grant select, insert (user_id, day, rounds, picks, sig), delete on table public.pub_quiz to authenticated;
revoke execute on function public.pub_follow_guard(), public.pub_block_unfollow() from public, anon, authenticated;

commit;
