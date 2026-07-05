"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { fontDisplay } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/capabilities", label: "Capabilities" },
  { href: "/admin/projects", label: "Featured Projects" },
  { href: "/admin/performance", label: "Performance" },
  { href: "/admin/architecture", label: "Architecture" },
  { href: "/admin/portfolio-apps", label: "Portfolio Apps" },
  { href: "/admin/process-steps", label: "Process Steps" },
  { href: "/admin/testimonials", label: "Testimonials" },
  { href: "/admin/founders", label: "Founders" },
  { href: "/admin/faq", label: "FAQ" },
  { href: "/admin/settings", label: "Settings" },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside
      style={{
        width: 220,
        flexShrink: 0,
        borderRight: "1px solid rgba(255,255,255,0.08)",
        padding: 24,
        display: "flex",
        flexDirection: "column",
        gap: 4,
        minHeight: "100vh",
        position: "sticky",
        top: 0,
      }}
    >
      <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 18, marginBottom: 20 }}>Nexidia Admin</div>
      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            style={{
              padding: "9px 12px",
              borderRadius: 9,
              fontSize: 14,
              color: active ? "#fff" : "#a1a1aa",
              background: active ? "rgba(79,70,229,0.18)" : "transparent",
            }}
          >
            {link.label}
          </Link>
        );
      })}
      <button
        onClick={handleSignOut}
        style={{
          marginTop: "auto",
          padding: "9px 12px",
          borderRadius: 9,
          fontSize: 14,
          color: "#f87171",
          background: "transparent",
          border: "1px solid rgba(248,113,113,0.3)",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        Sign out
      </button>
      <Link href="/" style={{ fontSize: 12.5, color: "#71717a", marginTop: 12 }}>
        ← Back to site
      </Link>
    </aside>
  );
}
