import { describe, expect, it } from "vitest";
import { validateDeckName } from "./validate";

describe("validateDeckName", () => {
  it("accepts a name and trims the spaces around it", () => {
    expect(validateDeckName("  Spanish verbs ")).toEqual({ ok: true, value: "Spanish verbs" });
  });

  it.each([
    ["empty", ""],
    ["only spaces", "   "],
    ["missing", null],
    ["not text", 42],
  ])("rejects a name that is %s", (_case, input) => {
    expect(validateDeckName(input)).toEqual({ ok: false, error: "Enter a deck name." });
  });

  it("accepts a name of exactly 100 characters", () => {
    const name = "a".repeat(100);
    expect(validateDeckName(name)).toEqual({ ok: true, value: name });
  });

  it("rejects a name of 101 characters", () => {
    expect(validateDeckName("a".repeat(101))).toEqual({
      ok: false,
      error: "Deck names can be at most 100 characters.",
    });
  });

  it("counts an emoji as one character", () => {
    const name = "🧠".repeat(100);
    expect(validateDeckName(name)).toEqual({ ok: true, value: name });
  });
});
