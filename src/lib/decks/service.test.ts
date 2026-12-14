import { describe, expect, it, vi } from "vitest";
import { createDeck, listDecks, type Deck, type DeckStore } from "./service";

function memoryStore(decks: Deck[] = []): DeckStore {
  return {
    async insert(name) {
      decks.unshift({ id: `deck-${decks.length + 1}`, name });
    },
    async list() {
      return decks;
    },
  };
}

const brokenStore: DeckStore = {
  insert: () => Promise.reject(new Error("connection refused")),
  list: () => Promise.reject(new Error("connection refused")),
};

describe("deck service", () => {
  it("lists a created deck under its trimmed name", async () => {
    const store = memoryStore();

    expect(await createDeck(store, "  Biology ")).toEqual({ ok: true });
    expect(await listDecks(store)).toEqual({ ok: true, decks: [{ id: "deck-1", name: "Biology" }] });
  });

  it("rejects an invalid name without saving a deck", async () => {
    const store = memoryStore();

    expect(await createDeck(store, "   ")).toEqual({ ok: false, error: "Enter a deck name." });
    expect(await listDecks(store)).toEqual({ ok: true, decks: [] });
  });

  it("gives a readable error and logs the cause when the store fails", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});

    expect(await createDeck(brokenStore, "Biology")).toEqual({
      ok: false,
      error: "Could not save the deck. Please try again.",
    });
    expect(await listDecks(brokenStore)).toEqual({
      ok: false,
      error: "Could not load your decks. Please try again.",
    });
    expect(log).toHaveBeenCalledTimes(2);
    log.mockRestore();
  });
});
