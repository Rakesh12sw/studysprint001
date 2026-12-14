# 02: Open a deck and add cards

**What to build:** Clicking a deck opens its page, which lists its cards and has a form to add one.

**Blocked by:** 01: Create and list decks

**Status:** ready-for-agent

- [x] Clicking a deck in the list opens a page showing its name and cards.
- [x] An added card appears in the deck and is still there after a reload.
- [x] The server rejects a blank front or back, and either one over 200 characters, with a clear message.
- [x] A new card starts in box 1 and is due immediately.
- [x] A deck with no cards, a deck that doesn't exist and a failed request each show a clear message.
- [x] The cards table can only be reached with the server's secret key.

## Comments

- Done. Checked against the real Supabase project after running `0002_cards.sql`.
- The deck id is sent as a hidden field. Binding it to the server action made the form hang when submitted without JavaScript (Next.js 16.5.1).
