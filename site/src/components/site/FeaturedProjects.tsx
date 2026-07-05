import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { SectionEyebrow } from "@/components/primitives/SectionEyebrow";
import { AnimatedCounter } from "@/components/primitives/AnimatedCounter";
import { AppStoreBadge, GooglePlayBadge, CaseStudyButton } from "@/components/primitives/StoreBadges";
import { fontDisplay, fontMono, hexToRgba } from "@/lib/utils";
import type { Database } from "@/lib/supabase/types";

type Project = Database["public"]["Tables"]["featured_projects"]["Row"] & {
  metrics: Database["public"]["Tables"]["featured_project_metrics"]["Row"][];
};

const techChip: React.CSSProperties = {
  padding: "6px 12px",
  borderRadius: 9,
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.07)",
  fontFamily: fontMono,
  fontSize: 12.5,
  color: "#a1a1aa",
};

function InfoColumn({ project }: { project: Project }) {
  const gradient = `linear-gradient(135deg,${project.accent},#06B6D4)`;
  return (
    <div className="proj-info" style={{ padding: "48px 44px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 15,
            background: gradient,
            display: "grid",
            placeItems: "center",
            boxShadow: `0 10px 26px ${hexToRgba(project.accent, 0.4)}`,
            fontFamily: fontDisplay,
            fontWeight: 700,
            fontSize: 26,
          }}
        >
          {project.letter}
        </div>
        <div>
          <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 24 }}>{project.name}</div>
          <div style={{ fontSize: 13.5, color: "#71717a" }}>{project.subtitle}</div>
        </div>
      </div>
      <p style={{ fontSize: 16, lineHeight: 1.6, color: "#c4c4cd", marginBottom: 22 }}>{project.description}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
        {project.tech.map((t) => (
          <span key={t} style={techChip}>
            {t}
          </span>
        ))}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 12,
          padding: 20,
          borderRadius: 16,
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.06)",
          marginBottom: 26,
        }}
      >
        {project.metrics.map((metric) => (
          <div key={metric.id}>
            <AnimatedCounter
              target={metric.value}
              prefix={metric.prefix ?? undefined}
              suffix={metric.suffix ?? undefined}
              style={{ fontSize: 24, color: metric.color_token }}
            />
            <div style={{ fontSize: 12, color: "#71717a", marginTop: 2 }}>{metric.label}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {project.app_store_url && <AppStoreBadge href={project.app_store_url} />}
        {project.google_play_url && <GooglePlayBadge href={project.google_play_url} />}
        {project.case_study_url && <CaseStudyButton href={project.case_study_url} />}
      </div>
    </div>
  );
}

function FinanceMockup() {
  return (
    <div
      className="proj-mock"
      style={{
        position: "relative",
        background: "linear-gradient(160deg,#1a1440,#0b0b0f)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        padding: "48px 0 0",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 400,
          height: 400,
          background: "radial-gradient(circle,rgba(79,70,229,0.35),transparent 60%)",
          filter: "blur(30px)",
        }}
      />
      <div
        style={{
          position: "relative",
          width: 250,
          borderRadius: "38px 38px 0 0",
          padding: "9px 9px 0",
          background: "linear-gradient(160deg,#52525b,#1c1c22)",
          boxShadow: "0 -10px 60px rgba(79,70,229,0.35)",
        }}
      >
        <div style={{ borderRadius: "30px 30px 0 0", overflow: "hidden", background: "#0b0b0f", height: 360, padding: "40px 16px 0", position: "relative" }}>
          <div style={{ position: "absolute", top: 20, left: "50%", transform: "translateX(-50%)", width: 70, height: 20, background: "#000", borderRadius: 18 }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 16 }}>Overview</div>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#4F46E5,#06B6D4)" }} />
          </div>
          <div style={{ borderRadius: 16, padding: 16, background: "linear-gradient(135deg,#4F46E5,#7c3aed)", marginBottom: 12 }}>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.75)" }}>Net worth</div>
            <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 22, marginTop: 2 }}>$84,320</div>
            <div style={{ height: 36, marginTop: 8 }}>
              <svg viewBox="0 0 200 40" style={{ width: "100%", height: "100%" }}>
                <polyline points="0,34 40,26 80,30 120,14 160,20 200,4" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div style={{ borderRadius: 13, padding: 12, background: "rgba(255,255,255,0.05)" }}>
              <div style={{ fontSize: 10, color: "#71717a" }}>Spending</div>
              <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 15, color: "#f87171" }}>$2,104</div>
            </div>
            <div style={{ borderRadius: 13, padding: 12, background: "rgba(255,255,255,0.05)" }}>
              <div style={{ fontSize: 10, color: "#71717a" }}>Saved</div>
              <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 15, color: "#10B981" }}>$1,890</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActivityRingsMockup() {
  return (
    <div
      className="proj-mock"
      style={{
        order: 1,
        position: "relative",
        background: "linear-gradient(160deg,#052e2b,#0b0b0f)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        padding: "48px 0 0",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 400,
          height: 400,
          background: "radial-gradient(circle,rgba(16,185,129,0.32),transparent 60%)",
          filter: "blur(30px)",
        }}
      />
      <div
        style={{
          position: "relative",
          width: 250,
          borderRadius: "38px 38px 0 0",
          padding: "9px 9px 0",
          background: "linear-gradient(160deg,#52525b,#1c1c22)",
          boxShadow: "0 -10px 60px rgba(16,185,129,0.3)",
        }}
      >
        <div style={{ borderRadius: "30px 30px 0 0", overflow: "hidden", background: "#0b0b0f", height: 360, padding: "40px 16px 0", position: "relative" }}>
          <div style={{ position: "absolute", top: 20, left: "50%", transform: "translateX(-50%)", width: 70, height: 20, background: "#000", borderRadius: 18 }} />
          <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 16, marginBottom: 14 }}>Today</div>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
            <div style={{ position: "relative", width: 120, height: 120 }}>
              <svg viewBox="0 0 120 120" style={{ width: 120, height: 120, transform: "rotate(-90deg)" }}>
                <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
                <circle cx="60" cy="60" r="52" fill="none" stroke="#10B981" strokeWidth="10" strokeLinecap="round" strokeDasharray="327" strokeDashoffset="90" />
                <circle cx="60" cy="60" r="38" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
                <circle cx="60" cy="60" r="38" fill="none" stroke="#06B6D4" strokeWidth="10" strokeLinecap="round" strokeDasharray="239" strokeDashoffset="70" />
              </svg>
              <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center" }}>
                <div>
                  <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 22 }}>720</div>
                  <div style={{ fontSize: 9, color: "#71717a" }}>kcal</div>
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
            {[
              { value: "8.2k", label: "Steps" },
              { value: "62", label: "BPM" },
              { value: "7.4h", label: "Sleep" },
            ].map((s) => (
              <div key={s.label} style={{ borderRadius: 12, padding: 10, background: "rgba(255,255,255,0.05)", textAlign: "center" }}>
                <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 14 }}>{s.value}</div>
                <div style={{ fontSize: 9, color: "#71717a" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardBrowserMockup() {
  return (
    <div
      className="proj-mock"
      style={{
        position: "relative",
        background: "linear-gradient(160deg,#06283d,#0b0b0f)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 40,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-10%",
          right: "-10%",
          width: 400,
          height: 400,
          background: "radial-gradient(circle,rgba(6,182,212,0.3),transparent 60%)",
          filter: "blur(30px)",
        }}
      />
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 380,
          borderRadius: 16,
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.1)",
          background: "#0d0d12",
          boxShadow: "0 30px 70px rgba(0,0,0,0.5)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 7, padding: "11px 14px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#f87171" }} />
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#fbbf24" }} />
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#10B981" }} />
          <span style={{ marginLeft: 8, fontFamily: fontMono, fontSize: 11, color: "#71717a" }}>ops.cargo.io</span>
        </div>
        <div style={{ padding: 16 }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
            <div style={{ flex: 1, borderRadius: 12, padding: 12, background: "rgba(79,70,229,0.14)", border: "1px solid rgba(79,70,229,0.25)" }}>
              <div style={{ fontSize: 10, color: "#a1a1aa" }}>Active</div>
              <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 20 }}>1,284</div>
            </div>
            <div style={{ flex: 1, borderRadius: 12, padding: 12, background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.25)" }}>
              <div style={{ fontSize: 10, color: "#a1a1aa" }}>Delivered</div>
              <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 20, color: "#10B981" }}>9,102</div>
            </div>
          </div>
          <div style={{ borderRadius: 12, overflow: "hidden", height: 150, position: "relative", background: "linear-gradient(135deg,#0a1a2a,#0d0d12)" }}>
            <svg viewBox="0 0 380 150" style={{ width: "100%", height: "100%" }}>
              <path d="M20 130 Q90 60 160 90 T320 40" fill="none" stroke="#06B6D4" strokeWidth="2.5" strokeDasharray="6 5" />
              <circle cx="20" cy="130" r="6" fill="#4F46E5" />
              <circle cx="160" cy="90" r="5" fill="#10B981" />
              <circle cx="320" cy="40" r="6" fill="#06B6D4" />
              <g opacity="0.4" stroke="rgba(255,255,255,0.15)">
                <line x1="0" y1="40" x2="380" y2="40" />
                <line x1="0" y1="80" x2="380" y2="80" />
                <line x1="0" y1="120" x2="380" y2="120" />
              </g>
            </svg>
            <div style={{ position: "absolute", bottom: 10, left: 12, fontFamily: fontMono, fontSize: 10, color: "#67e8f9" }}>
              ● Route optimized · -22 min
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const MOCKUPS: Record<string, () => React.ReactNode> = {
  finance: FinanceMockup,
  activity_rings: ActivityRingsMockup,
  dashboard_browser: DashboardBrowserMockup,
};

function ProjectRow({ project, isLast }: { project: Project; isLast: boolean }) {
  const Mockup = MOCKUPS[project.mockup_type] ?? FinanceMockup;
  const className = project.align === "right" ? "proj proj-rev" : "proj";

  return (
    <RevealOnScroll
      className={className}
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        borderRadius: 28,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.08)",
        background: "linear-gradient(160deg,rgba(24,24,27,0.9),rgba(11,11,15,0.9))",
        marginBottom: isLast ? 0 : 32,
      }}
    >
      {project.align === "right" ? (
        <>
          <Mockup />
          <InfoColumn project={project} />
        </>
      ) : (
        <>
          <InfoColumn project={project} />
          <Mockup />
        </>
      )}
    </RevealOnScroll>
  );
}

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  return (
    <section id="work" style={{ position: "relative", zIndex: 1, maxWidth: 1200, margin: "0 auto", padding: "110px 24px 60px" }}>
      <RevealOnScroll style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20, marginBottom: 56 }}>
        <div style={{ maxWidth: 640 }}>
          <SectionEyebrow label="Featured Work" color="#06B6D4" />
          <h2 className="section-h2" style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 46, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Products we shipped
            <br />
            end to end.
          </h2>
        </div>
        <p style={{ fontSize: 16, color: "#71717a", maxWidth: 300 }}>
          Real apps, real users, real numbers. Every one designed, built, and deployed by Nexidia.
        </p>
      </RevealOnScroll>

      {projects.map((project, i) => (
        <ProjectRow key={project.id} project={project} isLast={i === projects.length - 1} />
      ))}
    </section>
  );
}
