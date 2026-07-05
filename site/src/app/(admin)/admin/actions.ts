"use server";

import { updateTag } from "next/cache";
import { createClient } from "@/lib/supabase/server";

// Tables editable through the generic TableEditor. Restricted to a literal
// union (not `string`) so a forged action call can't target arbitrary
// tables — RLS backs this up regardless, but this keeps the surface honest.
export type EditableTable =
  | "capabilities"
  | "architecture_nodes"
  | "portfolio_apps"
  | "process_steps"
  | "testimonials"
  | "faq_items";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function upsertRow(table: EditableTable, id: string | null, values: Record<string, any>) {
  const supabase = await createClient();
  const result = id
    ? await supabase.from(table).update(values as never).eq("id", id)
    : await supabase.from(table).insert(values as never);

  if (result.error) return { error: result.error.message };
  updateTag("site-content");
  return { error: null };
}

export async function deleteRow(table: EditableTable, id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) return { error: error.message };
  updateTag("site-content");
  return { error: null };
}

export async function reorderRows(table: EditableTable, orderedIds: string[]) {
  const supabase = await createClient();
  const results = await Promise.all(
    orderedIds.map((id, index) => supabase.from(table).update({ order_index: index }).eq("id", id))
  );
  const failed = results.find((r) => r.error);
  if (failed?.error) return { error: failed.error.message };
  updateTag("site-content");
  return { error: null };
}

export async function togglePublished(table: EditableTable, id: string, isPublished: boolean) {
  const supabase = await createClient();
  const { error } = await supabase.from(table).update({ is_published: isPublished }).eq("id", id);
  if (error) return { error: error.message };
  updateTag("site-content");
  return { error: null };
}
