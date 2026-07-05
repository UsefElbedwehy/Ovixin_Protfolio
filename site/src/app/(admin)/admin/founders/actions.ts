"use server";

import { updateTag } from "next/cache";
import { createClient } from "@/lib/supabase/server";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function saveFounder(id: string, values: Record<string, any>) {
  const supabase = await createClient();
  const { error } = await supabase.from("founders").update(values as never).eq("id", id);
  if (error) return { error: error.message };
  updateTag("site-content");
  return { error: null };
}
