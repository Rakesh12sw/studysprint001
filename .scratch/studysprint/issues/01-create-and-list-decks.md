# 01: Create and list decks

Status: ready-for-agent

Set up Next.js, Tailwind, Vitest and Supabase, add the `decks` table, and build a page that lists decks and creates new ones.

## Acceptance criteria

- [x] A created deck appears in the list and is still there after a reload.
- [x] The server rejects blank deck names and names over 100 characters, with a clear message.
- [x] The Supabase secret key is only used in server code.
- [x] Tests, lint and build all pass.

## Approved npm packages

`next`, `react`, `react-dom`, `typescript`, `tailwindcss`, `eslint` and `vitest`, plus their standard companion packages, and `@supabase/supabase-js`.

## Comments

- Done. All criteria checked against the real Supabase project. The `decks` table already existed there, so `0001_create_decks.sql` works with or without it.
- Decks are not clickable yet. Opening a deck belongs to ticket 02.
