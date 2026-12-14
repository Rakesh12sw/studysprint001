import { validateDeckName } from "./validate";

export type Deck = { id: string; name: string };

export interface DeckStore {
  insert(name: string): Promise<void>;
  /** Newest first. */
  list(): Promise<Deck[]>;
}

export type CreateResult = { ok: true } | { ok: false; error: string };
export type ListResult = { ok: true; decks: Deck[] } | { ok: false; error: string };

export async function createDeck(store: DeckStore, name: unknown): Promise<CreateResult> {
  const checked = validateDeckName(name);
  if (!checked.ok) return checked;

  try {
    await store.insert(checked.value);
    return { ok: true };
  } catch (cause) {
    console.error("Creating a deck failed", cause);
    return { ok: false, error: "Could not save the deck. Please try again." };
  }
}

export async function listDecks(store: DeckStore): Promise<ListResult> {
  try {
    return { ok: true, decks: await store.list() };
  } catch (cause) {
    console.error("Listing decks failed", cause);
    return { ok: false, error: "Could not load your decks. Please try again." };
  }
}
