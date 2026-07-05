"use server";

import { updateTag } from "next/cache";
import { createClient } from "@/lib/supabase/server";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function saveProject(id: string, values: Record<string, any>) {
  const supabase = await createClient();
  const { error } = await supabase.from("featured_projects").update(values as never).eq("id", id);
  if (error) return { error: error.message };
  updateTag("site-content");
  return { error: null };
}

export async function saveMetric(id: string, values: { label: string; value: number; prefix: string | null; suffix: string | null; color_token: string }) {
  const supabase = await createClient();
  const { error } = await supabase.from("featured_project_metrics").update(values as never).eq("id", id);
  if (error) return { error: error.message };
  updateTag("site-content");
  return { error: null };
}
