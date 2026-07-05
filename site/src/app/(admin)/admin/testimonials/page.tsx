import { createClient } from "@/lib/supabase/server";
import { TableEditor, type FieldConfig } from "@/components/admin/TableEditor";
import { fontDisplay } from "@/lib/utils";

const fields: FieldConfig[] = [
  { key: "author_name", label: "Author name", type: "text" },
  { key: "author_role", label: "Author role / company", type: "text" },
  { key: "rating", label: "Rating (1-5)", type: "number" },
  { key: "avatar_gradient_from", label: "Avatar gradient from", type: "color" },
  { key: "avatar_gradient_to", label: "Avatar gradient to", type: "color" },
  { key: "avatar_url", label: "Avatar photo URL (optional)", type: "text" },
  { key: "quote", label: "Quote", type: "textarea" },
];

export default async function TestimonialsPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("testimonials").select("*").order("order_index");

  return (
    <div>
      <h1 style={{ fontFamily: fontDisplay, fontSize: 24, fontWeight: 700, marginBottom: 20 }}>Testimonials</h1>
      <TableEditor
        table="testimonials"
        fields={fields}
        initialRows={data ?? []}
        defaultValues={{
          quote: "",
          author_name: "New client",
          author_role: "",
          rating: 5,
          avatar_gradient_from: "#4F46E5",
          avatar_gradient_to: "#06B6D4",
        }}
      />
    </div>
  );
}
