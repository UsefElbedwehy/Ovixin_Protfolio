import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { SectionEyebrow } from "@/components/primitives/SectionEyebrow";
import { fontDisplay, fontMono } from "@/lib/utils";
import type { Database } from "@/lib/supabase/types";

type Node = Database["public"]["Tables"]["architecture_nodes"]["Row"];

const checkBullets = [
  "Native apps that feel first-party on each platform",
  "Secure backends, auth, and databases built to scale",
  "Dashboards & admin tools your whole team can use",
];

const connector = (
  <div style={{ height: 26, display: "flex", justifyContent: "center" }}>
    <div style={{ width: 2, height: "100%", background: "linear-gradient(180deg,rgba(255,255,255,0.25),rgba(255,255,255,0.08))" }} />
  </div>
);

const CLIENT_STYLES: Record<string, { bg: string; border: string; icon: React.ReactNode }> = {
  "iOS App": {
    bg: "rgba(79,70,229,0.12)",
    border: "1px solid rgba(79,70,229,0.3)",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="7" y="2" width="10" height="20" rx="2.5" stroke="#818cf8" strokeWidth="1.8" />
      </svg>
    ),
  },
  "Android App": {
    bg: "rgba(16,185,129,0.12)",
    border: "1px solid rgba(16,185,129,0.3)",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="6" y="3" width="12" height="18" rx="2.5" stroke="#34d399" strokeWidth="1.8" />
      </svg>
    ),
  },
  Web: {
    bg: "rgba(6,182,212,0.12)",
    border: "1px solid rgba(6,182,212,0.3)",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="13" rx="2" stroke="#22d3ee" strokeWidth="1.8" />
      </svg>
    ),
  },
};

function ClientBox({ node }: { node: Node }) {
  const style = CLIENT_STYLES[node.title];
  return (
    <div style={{ flex: 1, maxWidth: 150, padding: 16, borderRadius: 15, background: style?.bg, border: style?.border, textAlign: "center" }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>{style?.icon}</div>
      <div style={{ fontFamily: fontDisplay, fontWeight: 600, fontSize: 14 }}>{node.title}</div>
      <div style={{ fontFamily: fontMono, fontSize: 10, color: "#71717a", marginTop: 2 }}>{node.subtitle}</div>
    </div>
  );
}

function DataBox({ node }: { node: Node }) {
  return (
    <div style={{ flex: 1, padding: 14, borderRadius: 13, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", textAlign: "center" }}>
      <div style={{ fontFamily: fontDisplay, fontWeight: 600, fontSize: 13.5 }}>{node.title}</div>
      <div style={{ fontFamily: fontMono, fontSize: 10, color: "#71717a" }}>{node.subtitle}</div>
    </div>
  );
}

function ControlBox({ node }: { node: Node }) {
  return (
    <div style={{ flex: 1, padding: 16, borderRadius: 15, background: "rgba(124,58,237,0.14)", border: "1px solid rgba(124,58,237,0.3)", textAlign: "center" }}>
      <div style={{ fontFamily: fontDisplay, fontWeight: 600, fontSize: 14 }}>{node.title}</div>
      <div style={{ fontFamily: fontMono, fontSize: 10, color: "#71717a", marginTop: 2 }}>{node.subtitle}</div>
    </div>
  );
}

export function Architecture({ nodes }: { nodes: Node[] }) {
  const clients = nodes.filter((n) => n.row_index === 1);
  const backend = nodes.find((n) => n.row_index === 2);
  const data = nodes.filter((n) => n.row_index === 3);
  const control = nodes.filter((n) => n.row_index === 4);

  return (
    <section id="systems" style={{ position: "relative", zIndex: 1, maxWidth: 1200, margin: "0 auto", padding: "110px 24px 60px" }}>
      <div className="sys-wrap" style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 56, alignItems: "center" }}>
        <RevealOnScroll>
          <SectionEyebrow label="End to end" color="#818cf8" />
          <h2 style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 44, lineHeight: 1.06, letterSpacing: "-0.03em", marginBottom: 20 }}>
            One team owns
            <br />
            the whole system.
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: "#A1A1AA", marginBottom: 28 }}>
            From the tap on a phone to the query hitting the database, every layer is designed to work as one. No handoffs, no finger-pointing — just a coherent product that ships.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {checkBullets.map((text) => (
              <div key={text} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span
                  style={{
                    marginTop: 2,
                    width: 20,
                    height: 20,
                    borderRadius: 6,
                    background: "rgba(16,185,129,0.15)",
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13l4 4L19 7" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span style={{ fontSize: 15.5, color: "#c4c4cd" }}>{text}</span>
              </div>
            ))}
          </div>
        </RevealOnScroll>

        <RevealOnScroll
          style={{
            position: "relative",
            padding: "36px 28px",
            borderRadius: 24,
            background:
              "radial-gradient(circle at 50% 0%,rgba(79,70,229,0.12),transparent 70%),linear-gradient(160deg,rgba(24,24,27,0.7),rgba(11,11,15,0.7))",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            {clients.map((node) => (
              <ClientBox key={node.id} node={node} />
            ))}
          </div>
          {connector}
          {backend && (
            <div
              style={{
                padding: 18,
                borderRadius: 15,
                background: "linear-gradient(135deg,rgba(79,70,229,0.2),rgba(6,182,212,0.15))",
                border: "1px solid rgba(255,255,255,0.14)",
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 16 }}>{backend.title}</div>
              <div style={{ fontFamily: fontMono, fontSize: 10.5, color: "#a1a1aa", marginTop: 3 }}>{backend.subtitle}</div>
            </div>
          )}
          {connector}
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            {data.map((node) => (
              <DataBox key={node.id} node={node} />
            ))}
          </div>
          {connector}
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            {control.map((node) => (
              <ControlBox key={node.id} node={node} />
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
