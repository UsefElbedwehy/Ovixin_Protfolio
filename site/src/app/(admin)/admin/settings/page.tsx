import { createClient } from "@/lib/supabase/server";
import { SettingsEditor } from "./SettingsEditor";
import { fontDisplay } from "@/lib/utils";

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("site_settings").select("*").eq("id", 1).single();

  return (
    <div>
      <h1 style={{ fontFamily: fontDisplay, fontSize: 24, fontWeight: 700, marginBottom: 20 }}>Site Settings</h1>
      {data && <SettingsEditor settings={data} />}
    </div>
  );
}
