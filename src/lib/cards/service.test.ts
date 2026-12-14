import { describe, expect, it, vi } from "vitest";
import { addCard, openDeck, type Card, type CardStore } from "./service";

const SPANISH = { id: "11111111-1111-4111-8111-111111111111", name: "Spanish" };
const UNKNOWN_ID = "22222222-2222-4222-8222-222222222222";

function memoryStore(): CardStore {
  const cards: Card[] = [];
  return {
    async findDeck(id) {
      // Postgres also fails on an id that is not a uuid.
      if (id.length !== 36) throw new Error("invalid input syntax for type uuid");
      return id === SPANISH.id ? SPANISH : null;
    },
    async insert(_deckId, text) {
      cards.unshift({ id: `card-${cards.length + 1}`, ...text });
    },
    async list() {
      return cards;
    },
  };
}

describe("card service", () => {
  it("shows an added card, trimmed, when the deck is opened", async () => {
    const store = memoryStore();

    expect(await addCard(store, SPANISH.id, { front: " hola ", back: "hello" })).toEqual({ ok: true });
    expect(await openDeck(store, SPANISH.id)).toEqual({
      ok: true,
      deck: SPANISH,
      cards: [{ id: "card-1", front: "hola", back: "hello" }],
    });
  });

  it("rejects an invalid card without saving it", async () => {
    const store = memoryStore();

    expect(await addCard(store, SPANISH.id, { front: "hola", back: " " })).toEqual({
      ok: false,
      errors: { back: "Enter the back of the card." },
    });
    expect(await openDeck(store, SPANISH.id)).toMatchObject({ cards: [] });
  });

  it.each([
    ["unknown", UNKNOWN_ID],
    ["malformed", "not-a-deck-id"],
  ])("reports not found for an %s deck id", async (_case, id) => {
    const store = memoryStore();

    expect(await openDeck(store, id)).toEqual({ ok: false, reason: "not-found" });
    expect(await addCard(store, id, { front: "hola", back: "hello" })).toEqual({
      ok: false,
      errors: { form: "This deck no longer exists." },
    });
  });

  it("gives a readable error and logs the cause when the store fails", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const fail = () => Promise.reject(new Error("connection refused"));
    const brokenStore: CardStore = { findDeck: fail, insert: fail, list: fail };

    expect(await openDeck(brokenStore, SPANISH.id)).toEqual({ ok: false, reason: "failed" });
    expect(await addCard(brokenStore, SPANISH.id, { front: "hola", back: "hello" })).toEqual({
      ok: false,
      errors: { form: "Could not save the card. Please try again." },
    });
    expect(log).toHaveBeenCalledTimes(2);
    log.mockRestore();
  });
});
