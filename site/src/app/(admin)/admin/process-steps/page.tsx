import { createClient } from "@/lib/supabase/server";
import { TableEditor, type FieldConfig } from "@/components/admin/TableEditor";
import { fontDisplay } from "@/lib/utils";

const fields: FieldConfig[] = [
  { key: "step_number", label: "Step number", type: "number" },
  { key: "title", label: "Title", type: "text" },
  { key: "caption", label: "Caption", type: "text" },
];

export default async function ProcessStepsPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("process_steps").select("*").order("order_index");

  return (
    <div>
      <h1 style={{ fontFamily: fontDisplay, fontSize: 24, fontWeight: 700, marginBottom: 20 }}>Process Steps</h1>
      <TableEditor
        table="process_steps"
        fields={fields}
        initialRows={data ?? []}
        defaultValues={{ step_number: (data?.length ?? 0) + 1, title: "New step", caption: "" }}
      />
    </div>
  );
}
