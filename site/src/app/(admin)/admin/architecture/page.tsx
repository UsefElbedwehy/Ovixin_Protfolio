import { createClient } from "@/lib/supabase/server";
import { TableEditor, type FieldConfig } from "@/components/admin/TableEditor";
import { fontDisplay } from "@/lib/utils";

const fields: FieldConfig[] = [
  { key: "row_index", label: "Row (1=Clients, 2=API, 3=Data, 4=Control)", type: "number" },
  { key: "title", label: "Title", type: "text" },
  { key: "subtitle", label: "Subtitle", type: "text" },
  { key: "width_span", label: "Width", type: "select", options: ["narrow", "wide"] },
];

export default async function ArchitecturePage() {
  const supabase = await createClient();
  const { data } = await supabase.from("architecture_nodes").select("*").order("row_index").order("order_index");

  return (
    <div>
      <h1 style={{ fontFamily: fontDisplay, fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Architecture Diagram</h1>
      <p style={{ fontSize: 13, color: "#71717a", marginBottom: 20 }}>
        Rarely changes — reorders within the page happen inside a row_index group; ↑/↓ move position across the whole list.
      </p>
      <TableEditor
        table="architecture_nodes"
        fields={fields}
        initialRows={data ?? []}
        defaultValues={{ row_index: 1, title: "New node", subtitle: "", icon_key: "device", accent: "#4F46E5", width_span: "narrow" }}
      />
    </div>
  );
}
