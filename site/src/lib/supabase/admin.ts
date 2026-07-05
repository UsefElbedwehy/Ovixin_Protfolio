import "server-only";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./types";

// Service-role client. Bypasses RLS entirely — never import this into any
// client component or expose SUPABASE_SERVICE_ROLE_KEY via NEXT_PUBLIC_*.
// Reserved for privileged server-only operations (e.g. the proxy's allowlist
// check) that RLS can't express on its own.
export function createAdminClient() {
  return createSupabaseClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}
