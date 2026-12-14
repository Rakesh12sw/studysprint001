import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { openDeck } from "@/lib/cards/service";
import { supabaseCardStore } from "@/lib/cards/supabase-store";
import { AddCardForm } from "./add-card-form";

export default async function DeckPage({ params }: { params: Promise<{ id: string }> }) {
  // Read cards on every request, never from a cache.
  await connection();
  const { id } = await params;
  const result = await openDeck(supabaseCardStore, id);
  if (!result.ok && result.reason === "not-found") notFound();

  return (
    <main className="mx-auto max-w-2xl space-y-8 px-4 py-12">
      <Link href="/" className="text-teal-800 underline">
        Back to all decks
      </Link>
      {!result.ok && <p className="text-red-700">Could not load this deck. Please try again.</p>}
      {result.ok && (
        <>
          <h1 className="text-3xl font-bold break-words">{result.deck.name}</h1>
          <AddCardForm deckId={result.deck.id} />
          <section className="space-y-3">
            <h2 className="text-xl font-semibold">Cards</h2>
            {result.cards.length === 0 && <p>No cards yet. Add your first one above.</p>}
            {result.cards.length > 0 && (
              <ul className="divide-y divide-stone-200 rounded-md border border-stone-200 bg-white">
                {result.cards.map((card) => (
                  <li key={card.id} className="px-4 py-3 break-words whitespace-pre-wrap">
                    <p className="font-medium">{card.front}</p>
                    <p className="text-stone-600">{card.back}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </main>
  );
}
