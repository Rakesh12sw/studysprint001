export type Validated = { ok: true; value: string } | { ok: false; error: string };

type TextRules = { max: number; blankError: string; tooLongError: string };

export function validateText(input: unknown, rules: TextRules): Validated {
  // Browsers send a line break as two characters (\r\n).
  const value = typeof input === "string" ? input.replace(/\r\n/g, "\n").trim() : "";
  if (!value) return { ok: false, error: rules.blankError };
  // Spread counts an emoji as one character, like Postgres does.
  if ([...value].length > rules.max) return { ok: false, error: rules.tooLongError };
  return { ok: true, value };
}
