"use server";

import { revalidatePath } from "next/cache";
import { createDeck } from "@/lib/decks/service";
import { supabaseDeckStore } from "@/lib/decks/supabase-store";

export type NewDeckState = { error: string | null; name: string };

export async function createDeckAction(
  _previous: NewDeckState,
  formData: FormData,
): Promise<NewDeckState> {
  const name = formData.get("name");
  const result = await createDeck(supabaseDeckStore, name);
  // Hand the typed name back so a rejected one can be corrected.
  if (!result.ok) return { error: result.error, name: typeof name === "string" ? name : "" };

  revalidatePath("/");
  return { error: null, name: "" };
}
