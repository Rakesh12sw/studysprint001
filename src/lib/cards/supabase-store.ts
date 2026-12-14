import "server-only";
import { getSupabase } from "@/lib/supabase";
import type { CardStore } from "./service";

export const supabaseCardStore: CardStore = {
  async findDeck(id) {
    const { data, error } = await getSupabase()
      .from("decks")
      .select("id, name")
      .eq("id", id)
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  async insert(deckId, { front, back }) {
    const { error } = await getSupabase().from("cards").insert({ deck_id: deckId, front, back });
    if (error) throw error;
  },

  async list(deckId) {
    const { data, error } = await getSupabase()
      .from("cards")
      .select("id, front, back")
      .eq("deck_id", deckId)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },
};
