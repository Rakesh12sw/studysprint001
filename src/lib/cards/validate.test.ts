import { describe, expect, it } from "vitest";
import { validateCard } from "./validate";

describe("validateCard", () => {
  it("accepts a front and back and trims the spaces around them", () => {
    expect(validateCard({ front: " hola ", back: " hello " })).toEqual({
      ok: true,
      value: { front: "hola", back: "hello" },
    });
  });

  it("gives an error for each side that is blank or missing", () => {
    expect(validateCard({ front: "   ", back: null })).toEqual({
      ok: false,
      errors: { front: "Enter the front of the card.", back: "Enter the back of the card." },
    });
  });

  it("only reports the side that is wrong", () => {
    expect(validateCard({ front: "hola", back: "" })).toEqual({
      ok: false,
      errors: { back: "Enter the back of the card." },
    });
  });

  it("accepts sides of exactly 200 characters", () => {
    const value = { front: "a".repeat(200), back: "b".repeat(200) };
    expect(validateCard(value)).toEqual({ ok: true, value });
  });

  it("rejects sides of 201 characters", () => {
    expect(validateCard({ front: "a".repeat(201), back: "b".repeat(201) })).toEqual({
      ok: false,
      errors: {
        front: "The front can be at most 200 characters.",
        back: "The back can be at most 200 characters.",
      },
    });
  });

  it("counts a line break sent by a browser as one character", () => {
    const front = "a".repeat(100) + "\r\n" + "b".repeat(99);
    expect(validateCard({ front, back: "hello" })).toEqual({
      ok: true,
      value: { front: "a".repeat(100) + "\n" + "b".repeat(99), back: "hello" },
    });
  });
});
