# StudySprint v1

Status: ready-for-agent

A flashcard app: decks of cards, studied with Leitner boxes.

## Scope

- Create, rename and delete decks.
- Add, edit and delete cards in a deck. Front and back are required, max 200 characters each, checked on the server.
- Study mode with Leitner boxes:
  - There are 5 boxes. New cards start in box 1.
  - A correct answer moves the card up one box. A wrong answer sends it back to box 1.
  - Boxes 1 to 5 come due after 1, 2, 4, 8 and 16 days. New cards are due immediately.
- A polished, consistent visual design across every screen.
- Single user, no login. Anyone with the deployed URL can edit the decks.

## Constraints

- Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest. Deployed on Vercel.
- No AI or paid APIs.
- `SUPABASE_SECRET_KEY` is used only in server code.

## Tickets

1. Create and list decks (done)
2. Open a deck and add cards (done)
3. Edit and delete cards
4. Study due cards
5. Rename and delete decks
6. Polished UI
7. Deploy to Vercel
