import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { fontDisplay } from "@/lib/utils";

const sections = [
  { href: "/admin/capabilities", label: "Capabilities", table: "capabilities" as const },
  { href: "/admin/projects", label: "Featured Projects", table: "featured_projects" as const },
  { href: "/admin/performance", label: "Performance", table: "performance_highlights" as const },
  { href: "/admin/architecture", label: "Architecture", table: "architecture_nodes" as const },
  { href: "/admin/portfolio-apps", label: "Portfolio Apps", table: "portfolio_apps" as const },
  { href: "/admin/process-steps", label: "Process Steps", table: "process_steps" as const },
  { href: "/admin/testimonials", label: "Testimonials", table: "testimonials" as const },
  { href: "/admin/founders", label: "Founders", table: "founders" as const },
  { href: "/admin/faq", label: "FAQ", table: "faq_items" as const },
];

export default async function AdminHomePage() {
  const supabase = await createClient();

  const counts = await Promise.all(
    sections.map(async (s) => {
      const { count } = await supabase.from(s.table).select("*", { count: "exact", head: true });
      return count ?? 0;
    })
  );

  return (
    <div>
      <h1 style={{ fontFamily: fontDisplay, fontSize: 26, fontWeight: 700, marginBottom: 8 }}>Dashboard</h1>
      <p style={{ fontSize: 14, color: "#71717a", marginBottom: 28 }}>
        Edits here go live on the public site immediately — no redeploy needed.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
        {sections.map((s, i) => (
          <Link
            key={s.href}
            href={s.href}
            style={{
              padding: 20,
              borderRadius: 14,
              background: "rgba(24,24,27,0.6)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontSize: 22, fontFamily: fontDisplay, fontWeight: 700 }}>{counts[i]}</div>
            <div style={{ fontSize: 12, color: "#71717a" }}>rows</div>
          </Link>
        ))}
        <Link
          href="/admin/settings"
          style={{ padding: 20, borderRadius: 14, background: "rgba(24,24,27,0.6)", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>Settings</div>
          <div style={{ fontSize: 22, fontFamily: fontDisplay, fontWeight: 700 }}>—</div>
          <div style={{ fontSize: 12, color: "#71717a" }}>hero, contact, footer</div>
        </Link>
      </div>
    </div>
  );
}
