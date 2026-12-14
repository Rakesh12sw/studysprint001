import "server-only";
import { getSupabase } from "@/lib/supabase";
import type { DeckStore } from "./service";

export const supabaseDeckStore: DeckStore = {
  async insert(name) {
    const { error } = await getSupabase().from("decks").insert({ name });
    if (error) throw error;
  },

  async list() {
    const { data, error } = await getSupabase()
      .from("decks")
      .select("id, name")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },
};
