import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./types";

// Plain anon-key client with no cookie access — safe to call from inside
// unstable_cache(), unlike the cookie-aware server client in server.ts.
// Used for the public, cacheable site-content reads (RLS already scopes
// these to published rows for the anon role, so no session is needed).
export function createPublicClient() {
  return createSupabaseClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
