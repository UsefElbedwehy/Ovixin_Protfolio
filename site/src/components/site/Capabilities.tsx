import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { SectionEyebrow } from "@/components/primitives/SectionEyebrow";
import { HoverCard } from "@/components/primitives/HoverCard";
import { fontDisplay, hexToRgba } from "@/lib/utils";
import type { Database } from "@/lib/supabase/types";

type Capability = Database["public"]["Tables"]["capabilities"]["Row"];

const ICONS: Record<string, { stroke: string; svg: (stroke: string) => React.ReactNode }> = {
  mobile: {
    stroke: "#818cf8",
    svg: (stroke) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="7" y="2" width="10" height="20" rx="2.5" stroke={stroke} strokeWidth="1.8" />
        <line x1="10.5" y1="18.5" x2="13.5" y2="18.5" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  backend: {
    stroke: "#22d3ee",
    svg: (stroke) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke={stroke} strokeWidth="1.8" />
        <path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" stroke={stroke} strokeWidth="1.8" />
      </svg>
    ),
  },
  dashboard: {
    stroke: "#34d399",
    svg: (stroke) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  cloud: {
    stroke: "#e4e4e7",
    svg: (stroke) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M6 16a4 4 0 010-8 5 5 0 019.5-1.5A3.5 3.5 0 0118 16H6z" stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  ai: {
    stroke: "#a78bfa",
    svg: (stroke) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="5" y="7" width="14" height="12" rx="3" stroke={stroke} strokeWidth="1.8" />
        <path d="M12 7V4M9 12h.01M15 12h.01M9.5 16h5" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  payment: {
    stroke: "#818cf8",
    svg: (stroke) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="6" width="18" height="12" rx="2.5" stroke={stroke} strokeWidth="1.8" />
        <path d="M3 10h18" stroke={stroke} strokeWidth="1.8" />
      </svg>
    ),
  },
  maps: {
    stroke: "#60a5fa",
    svg: (stroke) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 21s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11z" stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="12" cy="10" r="2.5" stroke={stroke} strokeWidth="1.8" />
      </svg>
    ),
  },
  notifications: {
    stroke: "#fbbf24",
    svg: (stroke) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M6 15V10a6 6 0 1112 0v5l2 3H4l2-3z" stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M10 20a2 2 0 004 0" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
};

const DELAYS = [0, 60, 120, 180, 0, 60, 120, 180];

export function Capabilities({ capabilities }: { capabilities: Capability[] }) {
  return (
    <section
      id="build"
      style={{ position: "relative", zIndex: 1, maxWidth: 1200, margin: "0 auto", padding: "110px 24px 60px" }}
    >
      <RevealOnScroll style={{ maxWidth: 640, marginBottom: 56 }}>
        <SectionEyebrow label="Capabilities" color="#4F46E5" />
        <h2
          className="section-h2"
          style={{
            fontFamily: fontDisplay,
            fontWeight: 700,
            fontSize: 46,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            marginBottom: 18,
          }}
        >
          We don&apos;t just build apps.
          <br />
          We build complete systems.
        </h2>
        <p style={{ fontSize: 18, lineHeight: 1.55, color: "#A1A1AA" }}>
          One team, the full stack. Every layer of your product designed, engineered, and deployed
          by the same two people who own the outcome.
        </p>
      </RevealOnScroll>

      <div className="build-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
        {capabilities.map((card, i) => {
          const icon = ICONS[card.icon_key] ?? ICONS.mobile;
          const isNeutral = card.accent.toUpperCase() === "#FFFFFF";
          const iconBg = hexToRgba(card.accent, isNeutral ? 0.08 : 0.16);
          const gradFrom = hexToRgba(card.accent, isNeutral ? 0.05 : 0.1);
          const gradFromHover = hexToRgba(card.accent, isNeutral ? 0.09 : 0.18);

          return (
            <RevealOnScroll key={card.id} delay={DELAYS[i % DELAYS.length]}>
              <HoverCard
                style={{
                  padding: 26,
                  borderRadius: 20,
                  background: `linear-gradient(160deg,${gradFrom},rgba(24,24,27,0.4))`,
                  border: "1px solid rgba(255,255,255,0.08)",
                  transition: "transform .3s, border-color .3s, background .3s",
                  height: "100%",
                }}
                hoverStyle={{
                  transform: "translateY(-4px)",
                  borderColor: isNeutral ? "rgba(255,255,255,0.25)" : hexToRgba(card.accent, 0.4),
                  background: `linear-gradient(160deg,${gradFromHover},rgba(24,24,27,0.4))`,
                }}
              >
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 13,
                    background: iconBg,
                    display: "grid",
                    placeItems: "center",
                    marginBottom: 18,
                  }}
                >
                  {icon.svg(icon.stroke)}
                </div>
                <h3 style={{ fontFamily: fontDisplay, fontWeight: 600, fontSize: 18, marginBottom: 8 }}>
                  {card.title}
                </h3>
                <p style={{ fontSize: 14.5, lineHeight: 1.5, color: "#A1A1AA" }}>{card.description}</p>
              </HoverCard>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
}
