-- Safe to run whether or not the cards table already exists.
-- One block on purpose: it either all applies or fails with an error.
do $$
begin
  create table if not exists public.cards (
    id uuid primary key default gen_random_uuid(),
    deck_id uuid not null,
    front text not null,
    back text not null,
    box integer not null default 1,
    created_at timestamptz not null default now()
  );

  -- New cards are due immediately.
  alter table public.cards add column if not exists due_at timestamptz not null default now();

  alter table public.cards
    drop constraint if exists cards_front_length,
    drop constraint if exists cards_back_length,
    drop constraint if exists cards_box_range,
    drop constraint if exists cards_deck_id_fkey;
  alter table public.cards
    add constraint cards_front_length check (char_length(btrim(front)) between 1 and 200),
    add constraint cards_back_length check (char_length(btrim(back)) between 1 and 200),
    add constraint cards_box_range check (box between 1 and 5),
    add constraint cards_deck_id_fkey
      foreign key (deck_id) references public.decks (id) on delete cascade;

  create index if not exists cards_deck_id_idx on public.cards (deck_id);

  -- Only the server's secret key may reach this table.
  alter table public.cards enable row level security;
  revoke all on public.cards from anon, authenticated;
  grant select, insert, update, delete on public.cards to service_role;

  if not has_table_privilege('service_role', 'public.cards', 'select')
     or not has_table_privilege('service_role', 'public.cards', 'insert') then
    raise exception 'The server still has no access to public.cards (ran as %)', current_user;
  end if;
end
$$;
