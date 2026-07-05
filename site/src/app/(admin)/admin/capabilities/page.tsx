import { createClient } from "@/lib/supabase/server";
import { TableEditor, type FieldConfig } from "@/components/admin/TableEditor";
import { fontDisplay } from "@/lib/utils";

const fields: FieldConfig[] = [
  { key: "title", label: "Title", type: "text" },
  { key: "icon_key", label: "Icon key", type: "select", options: ["mobile", "backend", "dashboard", "cloud", "ai", "payment", "maps", "notifications"] },
  { key: "accent", label: "Accent (hex)", type: "color" },
  { key: "description", label: "Description", type: "textarea" },
];

export default async function CapabilitiesPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("capabilities").select("*").order("order_index");

  return (
    <div>
      <h1 style={{ fontFamily: fontDisplay, fontSize: 24, fontWeight: 700, marginBottom: 20 }}>Capabilities</h1>
      <TableEditor
        table="capabilities"
        fields={fields}
        initialRows={data ?? []}
        defaultValues={{ title: "New capability", description: "", icon_key: "mobile", accent: "#4F46E5" }}
      />
    </div>
  );
}
