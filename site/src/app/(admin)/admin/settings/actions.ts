"use server";

import { updateTag } from "next/cache";
import { createClient } from "@/lib/supabase/server";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function saveSettings(values: Record<string, any>) {
  const supabase = await createClient();
  const { error } = await supabase.from("site_settings").update(values as never).eq("id", 1);
  if (error) return { error: error.message };
  updateTag("site-content");
  return { error: null };
}
