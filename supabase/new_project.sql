-- =====================================================================
-- Fresh Supabase project for the new portfolio: only what this site uses.
-- Run once in the NEW project's SQL editor (Dashboard → SQL → New query).
-- Idempotent. Mirrors the old project's shapes so data copies straight over
-- (scripts/copy-supabase.mjs) and the app code needs no changes.
--
-- Deliberate simplifications vs the old project:
--   * profiles is extended, not created (shared with KalamAI), and its id has no FK to auth.users, and community_posts.parent_id /
--     reblog_of have no self-FK, so rows copy in any order.
--   * submit_result drops the solve timer (started_at / start_puzzle).
-- =====================================================================

-- ---------- profiles (one per account) ----------
-- Additive: this project is shared with KalamAI, which already has a minimal
-- profiles (id, is_founder, created_at). Only missing columns are added, and every
-- policy / function / trigger here is prefixed portfolio_ so none of KalamAI's
-- is replaced.
create table if not exists public.profiles (
  id         uuid primary key,
  is_founder boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.profiles add column if not exists username     text;
alter table public.profiles add column if not exists display_name text;
alter table public.profiles add column if not exists avatar_url   text;
create unique index if not exists profiles_username_key on public.profiles (username);
alter table public.profiles enable row level security;
-- Visitors read only their own row (the site shows "@username"); tweets and
-- games read profiles with the server's secret key.
drop policy if exists portfolio_profiles_self_read on public.profiles;
create policy portfolio_profiles_self_read on public.profiles for select to authenticated
  using ((select auth.uid()) = id);
grant select on public.profiles to authenticated;
grant all on public.profiles to service_role;

-- New sign-ups get a provisional handle, same rule as the old site. Merges into a
-- row another trigger may already have made.
create or replace function public.portfolio_handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, username)
  values (new.id, lower(split_part(new.email, '@', 1)) || '_' || substr(md5(new.id::text), 1, 4))
  on conflict (id) do update set username = coalesce(public.profiles.username, excluded.username);
  return new;
end; $$;
revoke execute on function public.portfolio_handle_new_user() from public, anon, authenticated;
drop trigger if exists portfolio_on_auth_user_created on auth.users;
create trigger portfolio_on_auth_user_created after insert on auth.users
  for each row execute function public.portfolio_handle_new_user();

-- ---------- blog posts ----------
create table if not exists public.posts (
  id             uuid primary key default gen_random_uuid(),
  slug           text not null unique,
  title          text not null,
  excerpt        text not null default '',
  category       text not null,
  tags           text[] not null default '{}',
  words          integer not null default 0,
  featured       boolean not null default false,
  body           jsonb not null default '[]'::jsonb,
  status         text not null default 'draft',
  published_at   timestamptz,
  seo_title      text,
  og_title       text,
  og_description text,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index if not exists posts_visible_idx on public.posts (published_at desc) where published_at is not null;
alter table public.posts enable row level security;
drop policy if exists posts_public_read on public.posts;
create policy posts_public_read on public.posts for select to anon, authenticated
  using (published_at is not null and published_at <= now());
grant select on public.posts to anon, authenticated;
grant all on public.posts to service_role;

-- ---------- tweets (old /community posts) ----------
create table if not exists public.community_posts (
  id           uuid primary key default gen_random_uuid(),
  public_id    bigint unique not null,
  user_id      uuid not null references public.profiles(id) on delete cascade,
  parent_id    uuid,
  reblog_of    uuid,
  type         text not null check (type in ('text','image','poll','youtube','quote','link','chat')),
  body         text,
  images       jsonb,
  youtube_id   text,
  poll         jsonb,
  meta         jsonb,
  tags         text[],
  up_count     int not null default 0,
  reply_count  int not null default 0,
  reblog_count int not null default 0,
  hidden       boolean not null default false,
  audience     text not null default 'everyone',
  publish_at   timestamptz default now(),
  deleted_at   timestamptz,
  created_at   timestamptz not null default now()
);
create index if not exists community_posts_feed_idx on public.community_posts (publish_at desc) where parent_id is null;
alter table public.community_posts enable row level security;
-- No public policy: the site reads tweets with the server's secret key only.
grant all on public.community_posts to service_role;

-- ---------- likes ----------
create table if not exists public.community_votes (
  post_id uuid not null references public.community_posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  value   smallint not null check (value in (-1, 1)),
  primary key (post_id, user_id)
);
alter table public.community_votes enable row level security;
drop policy if exists community_votes_self on public.community_votes;
create policy community_votes_self on public.community_votes for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
grant select, insert, update, delete on public.community_votes to authenticated;
grant all on public.community_votes to service_role;

-- Keep community_posts.up_count in step with likes.
create or replace function public.portfolio_vote_counts()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_op in ('DELETE', 'UPDATE') and old.value = 1 then
    update public.community_posts set up_count = greatest(0, up_count - 1) where id = old.post_id;
  end if;
  if tg_op in ('INSERT', 'UPDATE') and new.value = 1 then
    update public.community_posts set up_count = up_count + 1 where id = new.post_id;
  end if;
  return null;
end; $$;
drop trigger if exists community_votes_count on public.community_votes;
create trigger community_votes_count after insert or update or delete on public.community_votes
  for each row execute function public.portfolio_vote_counts();

-- ---------- games ----------
do $$ begin
  create type public.game_key as enum ('alfazy', 'hit_and_blow', 'integra');
exception when duplicate_object then null; end $$;
do $$ begin
  create type public.result_status as enum ('in_progress', 'won', 'lost');
exception when duplicate_object then null; end $$;

create table if not exists public.game_results (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references public.profiles(id) on delete cascade,
  game          public.game_key not null,
  puzzle_number int not null,
  puzzle_date   date not null,
  status        public.result_status not null default 'in_progress',
  guesses       int not null default 0,
  guess_data    jsonb,
  time_ms       int,
  completed_at  timestamptz,
  updated_at    timestamptz default now(),
  source        text not null default 'daily',
  unique (user_id, game, puzzle_number)
);
create table if not exists public.streaks (
  user_id            uuid not null references public.profiles(id) on delete cascade,
  game               public.game_key not null,
  current_streak     int not null default 0,
  max_streak         int not null default 0,
  last_solved_puzzle int,
  total_played       int not null default 0,
  total_won          int not null default 0,
  primary key (user_id, game)
);
alter table public.game_results enable row level security;
alter table public.streaks enable row level security;
-- Written and read by the server only (secret key), after it re-checks the guesses.
grant all on public.game_results, public.streaks to service_role;

-- Same signature as the old project's final version (service-role only, player
-- passed in, finished rows frozen so a replay never double-counts).
create or replace function public.submit_result(
  p_user uuid, p_game public.game_key, p_puzzle int, p_date date,
  p_status public.result_status, p_guesses int, p_guess_data jsonb
) returns void language plpgsql security definer set search_path = '' as $$
declare v_cur int; v_max int; v_last int;
begin
  if p_user is null then raise exception 'no user'; end if;

  insert into public.game_results
    (user_id, game, puzzle_number, puzzle_date, status, guesses, guess_data, completed_at, updated_at)
  values (p_user, p_game, p_puzzle, p_date, p_status, p_guesses, p_guess_data,
          case when p_status <> 'in_progress' then now() end, now())
  on conflict (user_id, game, puzzle_number) do update
    set status = excluded.status, guesses = excluded.guesses, guess_data = excluded.guess_data,
        completed_at = excluded.completed_at, updated_at = now()
    where public.game_results.status = 'in_progress';

  if not found or p_status = 'in_progress' then return; end if;

  insert into public.streaks (user_id, game) values (p_user, p_game) on conflict do nothing;
  select current_streak, max_streak, last_solved_puzzle into v_cur, v_max, v_last
    from public.streaks where user_id = p_user and game = p_game for update;

  if p_status = 'won' then
    v_cur := case when v_last = p_puzzle - 1 then v_cur + 1 else 1 end;
    update public.streaks set current_streak = v_cur, max_streak = greatest(v_max, v_cur),
      last_solved_puzzle = p_puzzle, total_played = total_played + 1, total_won = total_won + 1
      where user_id = p_user and game = p_game;
  else
    update public.streaks set current_streak = 0, total_played = total_played + 1
      where user_id = p_user and game = p_game;
  end if;
end; $$;
revoke execute on function public.submit_result(uuid, public.game_key, int, date, public.result_status, int, jsonb)
  from public, anon, authenticated;
grant execute on function public.submit_result(uuid, public.game_key, int, date, public.result_status, int, jsonb)
  to service_role;

-- ---------- footer wave counter ----------
create table if not exists public.site_counters (
  key        text primary key,
  value      bigint not null default 0 check (value >= 0),
  updated_at timestamptz not null default now()
);
alter table public.site_counters enable row level security;
revoke all on table public.site_counters from anon, authenticated;
grant select, insert, update on table public.site_counters to service_role;
insert into public.site_counters (key, value) values ('waves', 0) on conflict (key) do nothing;

create or replace function public.bump_counter(counter_key text) returns bigint
language sql security invoker set search_path = '' as $$
  insert into public.site_counters as c (key, value) values (counter_key, 1)
  on conflict (key) do update set value = c.value + 1, updated_at = now()
  returning c.value;
$$;
revoke execute on function public.bump_counter(text) from public, anon, authenticated;
grant execute on function public.bump_counter(text) to service_role;
