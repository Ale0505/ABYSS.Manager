-- ABYSS Manager: almacenamiento inicial privado por usuario
begin;
create table if not exists public.manager_state (
 owner uuid primary key references auth.users(id) on delete cascade,
 data jsonb not null default '{}'::jsonb,
 updated_at timestamptz not null default now()
);
alter table public.manager_state enable row level security;
revoke all on public.manager_state from anon, authenticated;
grant select, insert, update on public.manager_state to authenticated;
drop policy if exists "owner read" on public.manager_state;
drop policy if exists "owner insert" on public.manager_state;
drop policy if exists "owner update" on public.manager_state;
create policy "owner read" on public.manager_state for select to authenticated using ((select auth.uid()) = owner);
create policy "owner insert" on public.manager_state for insert to authenticated with check ((select auth.uid()) = owner);
create policy "owner update" on public.manager_state for update to authenticated using ((select auth.uid()) = owner) with check ((select auth.uid()) = owner);
commit;
