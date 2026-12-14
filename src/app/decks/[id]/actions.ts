"use server";

import { revalidatePath } from "next/cache";
import { addCard, type AddCardResult } from "@/lib/cards/service";
import { supabaseCardStore } from "@/lib/cards/supabase-store";
import type { CardText } from "@/lib/cards/validate";

type Errors = Extract<AddCardResult, { ok: false }>["errors"];
export type AddCardState = CardText & { errors: Errors };

const asText = (value: unknown) => (typeof value === "string" ? value : "");

export async function addCardAction(
  _previous: AddCardState,
  formData: FormData,
): Promise<AddCardState> {
  const deckId = asText(formData.get("deckId"));
  const front = formData.get("front");
  const back = formData.get("back");
  const result = await addCard(supabaseCardStore, deckId, { front, back });
  // Hand the typed text back so a rejected card can be corrected.
  if (!result.ok) return { errors: result.errors, front: asText(front), back: asText(back) };

  revalidatePath(`/decks/${deckId}`);
  return { errors: {}, front: "", back: "" };
}
