import { validateText, type Validated } from "@/lib/validate-text";

const MAX_NAME_LENGTH = 100;

export function validateDeckName(input: unknown): Validated {
  return validateText(input, {
    max: MAX_NAME_LENGTH,
    blankError: "Enter a deck name.",
    tooLongError: `Deck names can be at most ${MAX_NAME_LENGTH} characters.`,
  });
}
