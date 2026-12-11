-- Shared anonymous Trades workspace. Run once in Supabase SQL Editor.
create table if not exists public.trade_history (
  id text primary key,
  symbol text not null,
  entry double precision,
  tp double precision,
  sl double precision,
  pips double precision,
  status text,
  event_name text,
  time timestamptz,
  closed_at timestamptz,
  close_price double precision
);

create table if not exists public.trade_plans (
  id text primary key,
  event_id text,
  event_name text,
  time timestamptz,
  symbol text not null,
  side text,
  entry double precision,
  tp double precision,
  sl double precision,
  pip_factor double precision,
  locked_at timestamptz
);

alter table public.trade_history enable row level security;
alter table public.trade_plans enable row level security;

revoke all on public.trade_history from public, anon, authenticated;
revoke all on public.trade_plans from public, anon, authenticated;
grant select, insert on public.trade_history to anon;
grant select, insert on public.trade_plans to anon;

drop policy if exists "Shared visitors can read trade history" on public.trade_history;
create policy "Shared visitors can read trade history"
  on public.trade_history for select to anon using (true);
drop policy if exists "Shared visitors can append trade history" on public.trade_history;
create policy "Shared visitors can append trade history"
  on public.trade_history for insert to anon with check (true);

drop policy if exists "Shared visitors can read trade plans" on public.trade_plans;
create policy "Shared visitors can read trade plans"
  on public.trade_plans for select to anon using (true);
drop policy if exists "Shared visitors can append trade plans" on public.trade_plans;
create policy "Shared visitors can append trade plans"
  on public.trade_plans for insert to anon with check (true);
