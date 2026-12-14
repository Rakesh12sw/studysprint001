import Link from "next/link";

export default function DeckNotFound() {
  return (
    <main className="mx-auto max-w-2xl space-y-4 px-4 py-12">
      <h1 className="text-3xl font-bold">Deck not found</h1>
      <p>This deck doesn&apos;t exist. It may have been deleted.</p>
      <Link href="/" className="text-teal-800 underline">
        Back to all decks
      </Link>
    </main>
  );
}
