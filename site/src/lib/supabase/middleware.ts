import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import type { Database } from "./types";
import { createAdminClient } from "./admin";

// Refreshes the Supabase auth session on every request to /admin/*, and
// redirects unauthenticated visitors to the login page. Called from
// proxy.ts (Next.js 16 renamed middleware.ts -> proxy.ts).
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isLoginRoute = request.nextUrl.pathname === "/admin/login";

  if (!user && !isLoginRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    return NextResponse.redirect(url);
  }

  if (user && !isLoginRoute) {
    // Defense-in-depth: RLS is the real authorization boundary, but bounce
    // anyone whose email isn't allowlisted before they even see the UI.
    // admin_users has no RLS policies at all (by design), so this check
    // needs the service-role client rather than the user-scoped one above.
    const { data: allowed } = await createAdminClient()
      .from("admin_users")
      .select("email")
      .eq("email", user.email ?? "")
      .maybeSingle();

    if (!allowed) {
      await supabase.auth.signOut();
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      return NextResponse.redirect(url);
    }
  }

  return response;
}
