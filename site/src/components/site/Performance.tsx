import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { SectionEyebrow } from "@/components/primitives/SectionEyebrow";
import { AnimatedCounter } from "@/components/primitives/AnimatedCounter";
import { AnimatedBar } from "@/components/primitives/AnimatedBar";
import { fontDisplay, fontMono, hexToRgba } from "@/lib/utils";
import type { Database } from "@/lib/supabase/types";

type Highlight = Database["public"]["Tables"]["performance_highlights"]["Row"];
type Reduction = Database["public"]["Tables"]["performance_reductions"]["Row"];

const arrowIcon = (color: string) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ marginBottom: 22 }}>
    <path d="M5 12h14M13 6l6 6-6 6" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Presentational bar gradients per reduction label — the schema stores the
// single accent used for the counter; the two-stop bar gradient is a purely
// decorative pairing kept in the frontend (same treatment as project mockups).
const REDUCTION_BAR_GRADIENT: Record<string, string> = {
  "Memory footprint": "linear-gradient(90deg,#10B981,#06B6D4)",
  "Network calls": "linear-gradient(90deg,#06B6D4,#4F46E5)",
  "Battery use": "linear-gradient(90deg,#4F46E5,#818cf8)",
  "Bundle size": "linear-gradient(90deg,#06B6D4,#10B981)",
};

function BeforeAfterCard({ highlight, delay }: { highlight: Highlight; delay?: number }) {
  const afterColor = highlight.after_color_from;
  return (
    <RevealOnScroll
      delay={delay}
      style={{
        padding: 32,
        borderRadius: 22,
        background: "linear-gradient(160deg,rgba(24,24,27,0.9),rgba(11,11,15,0.9))",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 26 }}>
        <div style={{ fontFamily: fontDisplay, fontWeight: 600, fontSize: 18 }}>{highlight.title}</div>
        <span
          style={{
            fontFamily: fontMono,
            fontSize: 12,
            padding: "5px 10px",
            borderRadius: 8,
            background: hexToRgba(afterColor, 0.16),
            color: afterColor,
          }}
        >
          {highlight.badge_label}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 24 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, color: "#71717a", marginBottom: 8 }}>Before</div>
          <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 34, color: "#71717a" }}>
            {highlight.before_value}
            <span style={{ fontSize: 16 }}>{highlight.before_unit}</span>
          </div>
          <div style={{ marginTop: 12 }}>
            <AnimatedBar fill={`${highlight.before_bar_percent}%`} background="#52525b" />
          </div>
        </div>
        {arrowIcon(afterColor)}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, color: afterColor, marginBottom: 8 }}>After</div>
          <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 34, color: afterColor }}>
            {highlight.after_value}
            <span style={{ fontSize: 16 }}>{highlight.after_unit}</span>
          </div>
          <div style={{ marginTop: 12 }}>
            <AnimatedBar
              fill={`${highlight.after_bar_percent}%`}
              background={`linear-gradient(90deg,${highlight.after_color_from},${highlight.after_color_to})`}
            />
          </div>
        </div>
      </div>
    </RevealOnScroll>
  );
}

function ReductionCard({ reduction, delay }: { reduction: Reduction; delay?: number }) {
  if (reduction.display_type === "fps_arrow") {
    return (
      <RevealOnScroll delay={delay} style={{ padding: 26, borderRadius: 20, background: "rgba(24,24,27,0.6)", border: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
          <span style={{ fontSize: 15, color: "#c4c4cd" }}>{reduction.label}</span>
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <span style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 20, color: "#71717a" }}>{reduction.from_value}</span>
          {arrowIcon(reduction.color_token ?? "#10B981")}
          <AnimatedCounter target={reduction.target_value ?? 0} suffix={reduction.suffix ?? undefined} style={{ fontSize: 26, color: reduction.color_token ?? "#10B981" }} />
        </div>
      </RevealOnScroll>
    );
  }

  if (reduction.display_type === "static_note") {
    return (
      <RevealOnScroll delay={delay} style={{ padding: 26, borderRadius: 20, background: "rgba(24,24,27,0.6)", border: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
          <span style={{ fontSize: 15, color: "#c4c4cd" }}>{reduction.label}</span>
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <span style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 26, color: "#fff" }}>Zero</span>
          <span style={{ fontSize: 15, color: "#a1a1aa" }}>{reduction.note_text?.replace(/^Zero /, "")}</span>
        </div>
        <div style={{ display: "flex", gap: 3, marginTop: 14, alignItems: "flex-end", height: 22 }}>
          {[40, 70, 55, 90, 75, 100, 85].map((h, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${h}%`,
                background: i < 2 ? "#4F46E5" : i < 4 ? "#06B6D4" : "#10B981",
                borderRadius: 2,
              }}
            />
          ))}
        </div>
      </RevealOnScroll>
    );
  }

  // percent_bar
  const gradient = REDUCTION_BAR_GRADIENT[reduction.label] ?? `linear-gradient(90deg,${reduction.color_token},${reduction.color_token})`;
  return (
    <RevealOnScroll delay={delay} style={{ padding: 26, borderRadius: 20, background: "rgba(24,24,27,0.6)", border: "1px solid rgba(255,255,255,0.08)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
        <span style={{ fontSize: 15, color: "#c4c4cd" }}>{reduction.label}</span>
        <AnimatedCounter
          target={reduction.target_value ?? 0}
          prefix={reduction.prefix ?? undefined}
          suffix={reduction.suffix ?? undefined}
          style={{ fontSize: 26, color: reduction.color_token ?? "#10B981" }}
        />
      </div>
      <AnimatedBar fill={`${reduction.bar_percent}%`} background={gradient} durationMs={1400} />
    </RevealOnScroll>
  );
}

export function Performance({ highlights, reductions }: { highlights: Highlight[]; reductions: Reduction[] }) {
  return (
    <section id="performance" style={{ position: "relative", zIndex: 1, padding: "110px 0 60px" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg,transparent,rgba(79,70,229,0.04),transparent)",
        }}
      />
      <div style={{ position: "relative", maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <RevealOnScroll style={{ maxWidth: 640, marginBottom: 56 }}>
          <SectionEyebrow label="Engineering" color="#10B981" />
          <h2 className="section-h2" style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 46, lineHeight: 1.05, letterSpacing: "-0.03em", marginBottom: 18 }}>
            Performance is a feature.
            <br />
            We treat it like one.
          </h2>
          <p style={{ fontSize: 18, lineHeight: 1.55, color: "#A1A1AA" }}>
            We profile, measure, and optimize until every interaction feels instant. Here&apos;s what that looks like in numbers.
          </p>
        </RevealOnScroll>

        <div className="perf-hero" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          {highlights.map((highlight, i) => (
            <BeforeAfterCard key={highlight.id} highlight={highlight} delay={i * 80} />
          ))}
        </div>

        <div className="perf-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
          {reductions.map((reduction, i) => (
            <ReductionCard key={reduction.id} reduction={reduction} delay={(i % 3) * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}
