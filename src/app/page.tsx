import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/lib/decks/service";
import { supabaseDeckStore } from "@/lib/decks/supabase-store";
import { NewDeckForm } from "./new-deck-form";

export default async function HomePage() {
  // Read decks on every request, never at build time.
  await connection();
  const result = await listDecks(supabaseDeckStore);

  return (
    <main className="mx-auto max-w-2xl space-y-8 px-4 py-12">
      <h1 className="text-3xl font-bold">StudySprint</h1>
      <NewDeckForm />
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Decks</h2>
        {!result.ok && <p className="text-red-700">{result.error}</p>}
        {result.ok && result.decks.length === 0 && <p>No decks yet. Create your first one above.</p>}
        {result.ok && result.decks.length > 0 && (
          <ul className="divide-y divide-stone-200 rounded-md border border-stone-200 bg-white">
            {result.decks.map((deck) => (
              <li key={deck.id}>
                <Link
                  href={`/decks/${deck.id}`}
                  className="block px-4 py-3 break-words hover:bg-stone-100"
                >
                  {deck.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
