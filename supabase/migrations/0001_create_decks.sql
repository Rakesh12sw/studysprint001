-- Safe to run whether or not the decks table already exists.
create table if not exists public.decks (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

alter table public.decks add column if not exists name text not null;
alter table public.decks add column if not exists created_at timestamptz not null default now();

alter table public.decks drop constraint if exists decks_name_length;
alter table public.decks add constraint decks_name_length
  check (char_length(btrim(name)) between 1 and 100);

-- Only the server's secret key may reach this table.
alter table public.decks enable row level security;
revoke all on public.decks from anon, authenticated;
grant select, insert, update, delete on public.decks to service_role;
