import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { SectionEyebrow } from "@/components/primitives/SectionEyebrow";
import { fontDisplay } from "@/lib/utils";
import type { Database } from "@/lib/supabase/types";

type ProcessStep = Database["public"]["Tables"]["process_steps"]["Row"];

// Presentational hue ramp (indigo → cyan → emerald) applied by position,
// independent of the step content coming from the database.
const HUES = [
  { border: "rgba(79,70,229,0.4)", color: "#818cf8" },
  { border: "rgba(99,91,255,0.4)", color: "#818cf8" },
  { border: "rgba(56,120,220,0.4)", color: "#67a3f5" },
  { border: "rgba(6,182,212,0.4)", color: "#22d3ee" },
  { border: "rgba(20,184,166,0.4)", color: "#2dd4bf" },
  { border: "rgba(16,185,129,0.4)", color: "#34d399" },
  { border: "rgba(16,185,129,0.5)", color: "#34d399" },
];

export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  return (
    <section id="process" style={{ position: "relative", zIndex: 1, maxWidth: 1200, margin: "0 auto", padding: "110px 24px 60px" }}>
      <RevealOnScroll style={{ textAlign: "center", maxWidth: 620, margin: "0 auto 56px" }}>
        <SectionEyebrow label="How we work" color="#818cf8" />
        <h2 className="section-h2" style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 46, lineHeight: 1.05, letterSpacing: "-0.03em", marginBottom: 14 }}>
          From idea to shipped.
        </h2>
        <p style={{ fontSize: 18, lineHeight: 1.55, color: "#A1A1AA" }}>
          A clear, repeatable process that keeps you in the loop at every stage.
        </p>
      </RevealOnScroll>
      <div style={{ position: "relative" }}>
        <div
          className="proc-line"
          style={{
            position: "absolute",
            top: 33,
            left: "5%",
            right: "5%",
            height: 2,
            background: "linear-gradient(90deg,transparent,rgba(79,70,229,0.4),rgba(6,182,212,0.4),rgba(16,185,129,0.4),transparent)",
          }}
        />
        <div className="proc-grid" style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 12, position: "relative" }}>
          {steps.map((step, i) => {
            const hue = HUES[i % HUES.length];
            return (
              <RevealOnScroll key={step.id} delay={i * 60} style={{ textAlign: "center" }}>
                <div
                  style={{
                    width: 66,
                    height: 66,
                    margin: "0 auto 16px",
                    borderRadius: 20,
                    background: "rgba(24,24,27,0.9)",
                    border: `1px solid ${hue.border}`,
                    display: "grid",
                    placeItems: "center",
                    fontFamily: fontDisplay,
                    fontWeight: 700,
                    fontSize: 22,
                    color: hue.color,
                  }}
                >
                  {String(step.step_number).padStart(2, "0")}
                </div>
                <div style={{ fontFamily: fontDisplay, fontWeight: 600, fontSize: 15.5, marginBottom: 6 }}>{step.title}</div>
                <p style={{ fontSize: 12.5, lineHeight: 1.45, color: "#71717a" }}>{step.caption}</p>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
