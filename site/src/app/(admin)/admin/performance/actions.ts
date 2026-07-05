"use server";

import { updateTag } from "next/cache";
import { createClient } from "@/lib/supabase/server";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function saveHighlight(id: string, values: Record<string, any>) {
  const supabase = await createClient();
  const { error } = await supabase.from("performance_highlights").update(values as never).eq("id", id);
  if (error) return { error: error.message };
  updateTag("site-content");
  return { error: null };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function saveReduction(id: string, values: Record<string, any>) {
  const supabase = await createClient();
  const { error } = await supabase.from("performance_reductions").update(values as never).eq("id", id);
  if (error) return { error: error.message };
  updateTag("site-content");
  return { error: null };
}
