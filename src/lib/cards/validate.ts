import { validateText } from "@/lib/validate-text";

const MAX_SIDE_LENGTH = 200;

export type CardText = { front: string; back: string };
export type CardInput = { front: unknown; back: unknown };
export type CardErrors = { front?: string; back?: string };
export type ValidatedCard = { ok: true; value: CardText } | { ok: false; errors: CardErrors };

function validateSide(input: unknown, side: "front" | "back") {
  return validateText(input, {
    max: MAX_SIDE_LENGTH,
    blankError: `Enter the ${side} of the card.`,
    tooLongError: `The ${side} can be at most ${MAX_SIDE_LENGTH} characters.`,
  });
}

export function validateCard(input: CardInput): ValidatedCard {
  const front = validateSide(input.front, "front");
  const back = validateSide(input.back, "back");
  if (front.ok && back.ok) return { ok: true, value: { front: front.value, back: back.value } };

  const errors: CardErrors = {};
  if (!front.ok) errors.front = front.error;
  if (!back.ok) errors.back = back.error;
  return { ok: false, errors };
}
