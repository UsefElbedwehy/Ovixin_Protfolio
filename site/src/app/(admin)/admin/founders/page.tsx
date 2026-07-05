import { createClient } from "@/lib/supabase/server";
import { FounderEditor } from "./FounderEditor";
import { fontDisplay } from "@/lib/utils";

export default async function FoundersPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("founders").select("*").order("order_index");

  return (
    <div>
      <h1 style={{ fontFamily: fontDisplay, fontSize: 24, fontWeight: 700, marginBottom: 20 }}>Founders</h1>
      {(data ?? []).map((founder) => (
        <FounderEditor key={founder.id} founder={founder} />
      ))}
    </div>
  );
}
