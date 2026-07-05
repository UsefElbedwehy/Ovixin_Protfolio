import { AnimatedCounter } from "@/components/primitives/AnimatedCounter";
import { fontDisplay, fontMono } from "@/lib/utils";
import type { Database } from "@/lib/supabase/types";

type SiteSettings = Database["public"]["Tables"]["site_settings"]["Row"];

export function Hero({ settings }: { settings: SiteSettings }) {
  return (
    <header
      id="top"
      className="hero-grid"
      style={{
        position: "relative",
        zIndex: 1,
        maxWidth: 1200,
        margin: "0 auto",
        padding: "170px 24px 60px",
        display: "grid",
        gridTemplateColumns: "1.05fr 0.95fr",
        gap: 40,
        alignItems: "center",
      }}
    >
      <div>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 9,
            padding: "7px 14px",
            borderRadius: 100,
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.09)",
            fontSize: 13,
            color: "#A1A1AA",
            marginBottom: 26,
          }}
        >
          <span
            className="animate-pulse-glow-fast"
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#10B981",
              boxShadow: "0 0 10px #10B981",
            }}
          />
          {settings.availability_pill_text}
        </div>
        <h1
          className="hero-h1"
          style={{
            fontFamily: fontDisplay,
            fontWeight: 700,
            fontSize: 66,
            lineHeight: 1.02,
            letterSpacing: "-0.035em",
            marginBottom: 24,
          }}
        >
          Engineering
          <br />
          exceptional
          <br />
          <span className="text-gradient-brand">mobile experiences.</span>
        </h1>
        <p
          style={{
            fontSize: 19,
            lineHeight: 1.55,
            color: "#A1A1AA",
            maxWidth: 480,
            marginBottom: 36,
          }}
        >
          Nexidia is a two-engineer studio building complete digital products — from native iOS
          apps to scalable backends — <span style={{ color: "#e4e4e7" }}>idea to deployment.</span>
        </p>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 44 }}>
          <a
            href="#work"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              padding: "15px 26px",
              borderRadius: 13,
              background: "linear-gradient(135deg,#4F46E5,#4338ca)",
              fontSize: 16,
              fontWeight: 600,
              boxShadow: "0 10px 30px rgba(79,70,229,0.4)",
              transition: "transform .2s, box-shadow .2s",
            }}
            className="hover:!shadow-[0_16px_40px_rgba(79,70,229,0.55)] hover:!-translate-y-0.5"
          >
            View Our Work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="#fff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            href="#contact"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              padding: "15px 26px",
              borderRadius: 13,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.12)",
              fontSize: 16,
              fontWeight: 600,
              transition: "background .2s, border-color .2s",
            }}
            className="hover:!bg-white/[0.09] hover:!border-white/20"
          >
            Start Your Project
          </a>
        </div>
        <div className="hero-stats" style={{ display: "flex", gap: 36 }}>
          <div>
            <AnimatedCounter target={settings.hero_apps_shipped_count} suffix="+" style={{ fontSize: 30 }} />
            <div style={{ fontSize: 13.5, color: "#71717a", marginTop: 2 }}>Apps shipped</div>
          </div>
          <div style={{ width: 1, background: "rgba(255,255,255,0.09)" }} />
          <div>
            <AnimatedCounter target={Math.trunc(settings.hero_crash_free_percent)} suffix={`.${String(settings.hero_crash_free_percent).split(".")[1] ?? "9"}%`} style={{ fontSize: 30 }} />
            <div style={{ fontSize: 13.5, color: "#71717a", marginTop: 2 }}>Crash-free</div>
          </div>
          <div style={{ width: 1, background: "rgba(255,255,255,0.09)" }} />
          <div>
            <AnimatedCounter target={settings.hero_users_reached_millions} suffix="M+" style={{ fontSize: 30 }} />
            <div style={{ fontSize: 13.5, color: "#71717a", marginTop: 2 }}>Users reached</div>
          </div>
        </div>
      </div>

      <div className="hero-phones" style={{ position: "relative", height: 560 }}>
        {/* phone back */}
        <div
          className="animate-float-b"
          style={{ position: "absolute", top: 40, right: 0, width: 236 }}
        >
          <div
            style={{
              borderRadius: 40,
              padding: 9,
              background: "linear-gradient(160deg,#3f3f46,#18181b)",
              boxShadow: "0 40px 80px rgba(0,0,0,0.6)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div
              style={{
                borderRadius: 32,
                overflow: "hidden",
                background: "#0b0b0f",
                aspectRatio: "9/19.5",
                position: "relative",
              }}
            >
              <div
                style={{
                  height: "100%",
                  background: "linear-gradient(180deg,#0e1a2e,#0b0b0f)",
                  padding: "44px 16px 16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ fontSize: 11, color: "#71717a" }}>Dashboard</div>
                <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 19 }}>Revenue</div>
                <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 26, color: "#10B981" }}>
                  $48,209
                </div>
                <svg viewBox="0 0 200 70" style={{ width: "100%", height: 70 }}>
                  <polyline
                    points="0,60 30,48 60,52 90,30 120,36 150,18 200,8"
                    fill="none"
                    stroke="#06B6D4"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
                <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                  <div
                    style={{
                      flex: 1,
                      height: 52,
                      borderRadius: 12,
                      background: "rgba(79,70,229,0.18)",
                      border: "1px solid rgba(79,70,229,0.3)",
                    }}
                  />
                  <div style={{ flex: 1, height: 52, borderRadius: 12, background: "rgba(255,255,255,0.05)" }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* phone front */}
        <div
          className="animate-float-a"
          style={{ position: "absolute", top: 110, left: 0, width: 262, zIndex: 2 }}
        >
          <div
            style={{
              borderRadius: 44,
              padding: 10,
              background: "linear-gradient(160deg,#52525b,#1c1c22)",
              boxShadow: "0 50px 90px rgba(0,0,0,0.7)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div
              style={{
                borderRadius: 36,
                overflow: "hidden",
                background: "#0b0b0f",
                aspectRatio: "9/19.5",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 12,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 78,
                  height: 22,
                  background: "#000",
                  borderRadius: 20,
                  zIndex: 3,
                }}
              />
              <div
                style={{
                  height: "100%",
                  background: "linear-gradient(180deg,#1a1030,#0b0b0f 60%)",
                  padding: "48px 18px 18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 12, color: "#a1a1aa" }}>Good morning</div>
                    <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 17 }}>Alex</div>
                  </div>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      background: "linear-gradient(135deg,#4F46E5,#06B6D4)",
                    }}
                  />
                </div>
                <div
                  style={{
                    borderRadius: 18,
                    padding: 16,
                    background: "linear-gradient(135deg,#4F46E5,#7c3aed)",
                    boxShadow: "0 12px 30px rgba(79,70,229,0.5)",
                  }}
                >
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)" }}>Balance</div>
                  <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 24, marginTop: 3 }}>
                    $12,840.50
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", marginTop: 8 }}>•••• 4821</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                  {[
                    { icon: "↑", label: "Deposit", meta: "Today", amount: "+$1,200", color: "#10B981", bg: "rgba(16,185,129,0.18)" },
                    { icon: "◇", label: "Subscription", meta: "Yesterday", amount: "-$14.99", color: "#a1a1aa", bg: "rgba(255,255,255,0.06)" },
                    { icon: "◈", label: "Transfer", meta: "Mar 2", amount: "-$320", color: "#a1a1aa", bg: "rgba(255,255,255,0.06)" },
                  ].map((row) => (
                    <div key={row.label} style={{ display: "flex", alignItems: "center", gap: 11 }}>
                      <div
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 11,
                          background: row.bg,
                          display: "grid",
                          placeItems: "center",
                          color: row.color === "#10B981" ? "#10B981" : undefined,
                          fontWeight: 700,
                        }}
                      >
                        {row.icon}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{row.label}</div>
                        <div style={{ fontSize: 11, color: "#71717a" }}>{row.meta}</div>
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: row.color }}>{row.amount}</div>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    marginTop: "auto",
                    display: "flex",
                    justifyContent: "space-around",
                    paddingTop: 12,
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div style={{ width: 22, height: 22, borderRadius: 7, background: "#4F46E5" }} />
                  <div style={{ width: 22, height: 22, borderRadius: 7, background: "rgba(255,255,255,0.1)" }} />
                  <div style={{ width: 22, height: 22, borderRadius: 7, background: "rgba(255,255,255,0.1)" }} />
                  <div style={{ width: 22, height: 22, borderRadius: 7, background: "rgba(255,255,255,0.1)" }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* floating code chip */}
        <div
          className="animate-float-c"
          style={{
            position: "absolute",
            bottom: 20,
            right: -6,
            zIndex: 3,
            borderRadius: 16,
            padding: "14px 16px",
            background: "rgba(20,20,23,0.85)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
            fontFamily: fontMono,
            fontSize: 11.5,
            lineHeight: 1.6,
          }}
        >
          <div style={{ color: "#c084fc" }}>
            struct <span style={{ color: "#67e8f9" }}>ContentView</span>: View {"{"}
          </div>
          <div style={{ color: "#a1a1aa", paddingLeft: 12 }}>
            var body: <span style={{ color: "#67e8f9" }}>some</span> View {"{"}
          </div>
          <div style={{ color: "#10B981", paddingLeft: 24 }}>
            Text(<span style={{ color: "#fbbf24" }}>&quot;Ship it.&quot;</span>)
          </div>
          <div style={{ color: "#a1a1aa", paddingLeft: 12 }}>{"}"}</div>
          <div style={{ color: "#c084fc" }}>{"}"}</div>
        </div>
      </div>
    </header>
  );
}
