import { createClient } from "@/lib/supabase/server";
import { PerformanceEditor } from "./PerformanceEditor";
import { fontDisplay } from "@/lib/utils";

export default async function PerformancePage() {
  const supabase = await createClient();
  const { data: highlights } = await supabase.from("performance_highlights").select("*").order("order_index");
  const { data: reductions } = await supabase.from("performance_reductions").select("*").order("order_index");

  return (
    <div>
      <h1 style={{ fontFamily: fontDisplay, fontSize: 24, fontWeight: 700, marginBottom: 20 }}>Performance & Engineering</h1>
      <PerformanceEditor highlights={highlights ?? []} reductions={reductions ?? []} />
    </div>
  );
}
