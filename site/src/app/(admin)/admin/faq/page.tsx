import { createClient } from "@/lib/supabase/server";
import { TableEditor, type FieldConfig } from "@/components/admin/TableEditor";
import { fontDisplay } from "@/lib/utils";

const fields: FieldConfig[] = [
  { key: "question", label: "Question", type: "text" },
  { key: "answer", label: "Answer", type: "textarea" },
];

export default async function FaqPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("faq_items").select("*").order("order_index");

  return (
    <div>
      <h1 style={{ fontFamily: fontDisplay, fontSize: 24, fontWeight: 700, marginBottom: 8 }}>FAQ</h1>
      <p style={{ fontSize: 13, color: "#71717a", marginBottom: 20 }}>
        Use ↑/↓ to reorder — order here matches the order shown on the public site.
      </p>
      <TableEditor
        table="faq_items"
        fields={fields}
        initialRows={data ?? []}
        defaultValues={{ question: "New question?", answer: "" }}
      />
    </div>
  );
}
