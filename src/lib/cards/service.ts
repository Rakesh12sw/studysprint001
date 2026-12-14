import type { Deck } from "@/lib/decks/service";
import { validateCard, type CardErrors, type CardInput, type CardText } from "./validate";

export type Card = CardText & { id: string };

export interface CardStore {
  findDeck(id: string): Promise<Deck | null>;
  insert(deckId: string, text: CardText): Promise<void>;
  /** Newest first. */
  list(deckId: string): Promise<Card[]>;
}

export type AddCardResult = { ok: true } | { ok: false; errors: CardErrors & { form?: string } };
export type OpenDeckResult =
  | { ok: true; deck: Deck; cards: Card[] }
  | { ok: false; reason: "not-found" | "failed" };

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/** Postgres fails on an id that is not a uuid, so treat one as an unknown deck. */
async function findDeck(store: CardStore, id: string) {
  return UUID.test(id) ? store.findDeck(id) : null;
}

export async function openDeck(store: CardStore, deckId: string): Promise<OpenDeckResult> {
  try {
    const deck = await findDeck(store, deckId);
    if (!deck) return { ok: false, reason: "not-found" };
    return { ok: true, deck, cards: await store.list(deckId) };
  } catch (cause) {
    console.error("Opening a deck failed", cause);
    return { ok: false, reason: "failed" };
  }
}

export async function addCard(
  store: CardStore,
  deckId: string,
  input: CardInput,
): Promise<AddCardResult> {
  const checked = validateCard(input);
  if (!checked.ok) return checked;

  try {
    if (!(await findDeck(store, deckId))) {
      return { ok: false, errors: { form: "This deck no longer exists." } };
    }
    await store.insert(deckId, checked.value);
    return { ok: true };
  } catch (cause) {
    console.error("Adding a card failed", cause);
    return { ok: false, errors: { form: "Could not save the card. Please try again." } };
  }
}
