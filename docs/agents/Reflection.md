Reflection — StudySprint
Live app: https://studysprint1-h89w.vercel.app · Repo: https://github.com/Rakesh12sw/FDE-studysprint/tree/main

1. Which /grill-me recommendation did you disagree with, and why? The spec's study-order rule ("lowest box first, oldest card first") would show a missed card again immediately and forever, so I changed it: the card you just answered is skipped when any other card exists, and I added a test for it.

2. What did you cut from scope, and why? I cut login, editing/deleting decks and cards, shuffle mode, due dates and stats. None are needed to prove create → add → study works, and each would have cost time I needed for tests and the deploy.

3. Name one bug or mistake that a test or git diff caught (or would have caught). The "no immediate repeat" test caught that missing the oldest box-1 card kept showing that same card; and the box-5 test guards against box + 1 with no cap, which the database's box between 1 and 5 check would reject.

4. What's the difference between your CLAUDE.md rules and a skill like tdd? CLAUDE.md is project-specific rules loaded every session (stack, secrets, 200-character limit, ask before adding packages); a skill like tdd is a reusable how-to recipe that Claude loads only when the task fits, in any project.

5. Why must .env.local never be committed, and where do the keys live in production? It holds the Supabase secret key, which bypasses row level security and gives full database access, so anyone who saw the repo could read or wipe the data. In production the keys live in Vercel's Environment Variables (marked sensitive), and .gitignore keeps .env* out of the repo.