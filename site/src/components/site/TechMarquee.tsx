import { fontMono } from "@/lib/utils";

const techs = [
  { name: "Swift", color: "#F05138" },
  { name: "SwiftUI", color: "#0071E3" },
  { name: "UIKit", color: "#2396F3" },
  { name: "Kotlin", color: "#7F52FF" },
  { name: "Android", color: "#3DDC84" },
  { name: "Firebase", color: "#FFCA28" },
  { name: "Supabase", color: "#3ECF8E" },
  { name: "Node.js", color: "#539E43" },
  { name: "Laravel", color: "#FF2D20" },
  { name: "PostgreSQL", color: "#4169E1" },
  { name: "MongoDB", color: "#47A248" },
  { name: "Docker", color: "#2496ED" },
  { name: "AWS", color: "#FF9900" },
  { name: "GraphQL", color: "#E10098" },
  { name: "Stripe", color: "#635BFF" },
  { name: "OpenAI", color: "#10A37F" },
  { name: "MapKit", color: "#0071E3" },
  { name: "Google Maps", color: "#4285F4" },
  { name: "GitHub", color: "#e4e4e7" },
  { name: "CI/CD", color: "#10B981" },
];

function TechRow({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div style={{ display: "flex", gap: 14 }} aria-hidden={ariaHidden}>
      {techs.map((tech) => (
        <span
          key={tech.name}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 9,
            padding: "11px 18px",
            borderRadius: 12,
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            fontFamily: fontMono,
            fontSize: 14,
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: 3, background: tech.color }} />
          {tech.name}
        </span>
      ))}
    </div>
  );
}

export function TechMarquee() {
  return (
    <section
      style={{
        position: "relative",
        zIndex: 1,
        padding: "64px 0 48px",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <p
        style={{
          textAlign: "center",
          fontFamily: fontMono,
          fontSize: 12.5,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "#71717a",
          marginBottom: 34,
        }}
      >
        The stack we ship with
      </p>
      <div className="marquee-mask" style={{ position: "relative", overflow: "hidden" }}>
        <div className="animate-marquee" style={{ display: "flex", gap: 14, width: "max-content" }}>
          <TechRow />
          <TechRow ariaHidden />
        </div>
      </div>
    </section>
  );
}
