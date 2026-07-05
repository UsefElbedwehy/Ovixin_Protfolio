import { createClient } from "@/lib/supabase/server";
import { TableEditor, type FieldConfig } from "@/components/admin/TableEditor";
import { fontDisplay } from "@/lib/utils";

const fields: FieldConfig[] = [
  { key: "name", label: "Name", type: "text" },
  { key: "letter", label: "Icon letter", type: "text" },
  { key: "category", label: "Category", type: "select", options: ["iOS", "Android", "Backend", "Web"] },
  { key: "year", label: "Year", type: "text" },
  { key: "app_store_url", label: "App Store URL", type: "text" },
  { key: "website_url", label: "Website URL", type: "text" },
  { key: "bg_gradient_from", label: "Card gradient from", type: "color" },
  { key: "bg_gradient_to", label: "Card gradient to", type: "color" },
  { key: "icon_gradient_from", label: "Icon gradient from", type: "color" },
  { key: "icon_gradient_to", label: "Icon gradient to", type: "color" },
  { key: "tech", label: "Tech (comma-separated)", type: "tags" },
  { key: "keywords", label: "Search keywords", type: "text" },
  { key: "description", label: "Description", type: "textarea" },
];

export default async function PortfolioAppsPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("portfolio_apps").select("*").order("order_index");

  return (
    <div>
      <h1 style={{ fontFamily: fontDisplay, fontSize: 24, fontWeight: 700, marginBottom: 20 }}>Portfolio Apps</h1>
      <TableEditor
        table="portfolio_apps"
        fields={fields}
        initialRows={data ?? []}
        defaultValues={{
          name: "New App",
          letter: "N",
          category: "iOS",
          year: String(new Date().getUTCFullYear()),
          description: "",
          tech: [],
          keywords: "",
          bg_gradient_from: "#1a1440",
          bg_gradient_to: "#0b0b0f",
          icon_gradient_from: "#4F46E5",
          icon_gradient_to: "#06B6D4",
        }}
      />
    </div>
  );
}
