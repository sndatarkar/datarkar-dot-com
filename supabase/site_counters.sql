-- Site counters (footer "wave hi" count).
-- Run once in the Supabase SQL editor of the project the site uses.
--
-- Access model: nothing is reachable with the publishable key. The table has RLS on
-- and no policies; the increment function is SECURITY INVOKER and executable only by
-- service_role, i.e. by the Next.js server holding SUPABASE_SERVICE_ROLE_KEY.

create table if not exists public.site_counters (
  key text primary key,
  value bigint not null default 0 check (value >= 0),
  updated_at timestamptz not null default now()
);

alter table public.site_counters enable row level security;

revoke all on table public.site_counters from anon, authenticated;
grant select, insert, update on table public.site_counters to service_role;

insert into public.site_counters (key, value) values ('waves', 0)
on conflict (key) do nothing;

-- Atomic +1; returns the new value. Upsert so an unknown key starts at 1.
create or replace function public.bump_counter(counter_key text)
returns bigint
language sql
security invoker
set search_path = ''
as $$
  insert into public.site_counters as c (key, value)
  values (counter_key, 1)
  on conflict (key) do update set value = c.value + 1, updated_at = now()
  returning c.value;
$$;

revoke execute on function public.bump_counter(text) from public, anon, authenticated;
grant execute on function public.bump_counter(text) to service_role;
