import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { SectionEyebrow } from "@/components/primitives/SectionEyebrow";
import { fontDisplay, fontMono, hexToRgba } from "@/lib/utils";
import type { Database } from "@/lib/supabase/types";

type Founder = Database["public"]["Tables"]["founders"]["Row"];

const personIcon = (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="8" r="4" stroke="rgba(255,255,255,0.85)" strokeWidth="1.8" />
    <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" stroke="rgba(255,255,255,0.85)" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

// Presentational tint pairing keyed by the founder's base tile color.
const TINTS: Record<string, { title: string; chipText: string }> = {
  "#4F46E5": { title: "#818cf8", chipText: "#c7d2fe" },
  "#10B981": { title: "#34d399", chipText: "#a7f3d0" },
};

export function AboutFounders({ founders }: { founders: Founder[] }) {
  return (
    <section id="about" style={{ position: "relative", zIndex: 1, maxWidth: 1200, margin: "0 auto", padding: "60px 24px 60px" }}>
      <RevealOnScroll style={{ maxWidth: 620, marginBottom: 48 }}>
        <SectionEyebrow label="The team" color="#4F46E5" />
        <h2 className="section-h2" style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 46, lineHeight: 1.05, letterSpacing: "-0.03em", marginBottom: 14 }}>
          Two engineers.
          <br />
          Complete products.
        </h2>
        <p style={{ fontSize: 18, lineHeight: 1.55, color: "#A1A1AA" }}>
          Nexidia is small on purpose. You work directly with the people writing the code — no
          account managers, no telephone game.
        </p>
      </RevealOnScroll>
      <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {founders.map((f, i) => {
          const tint = TINTS[f.tile_gradient_from.toUpperCase()] ?? { title: "#818cf8", chipText: "#c7d2fe" };
          const [title, subtitle] = f.role_title.split(" / ");
          return (
            <RevealOnScroll
              key={f.id}
              delay={i * 80}
              style={{
                padding: 32,
                borderRadius: 24,
                background: `linear-gradient(160deg,${hexToRgba(f.tile_gradient_from, 0.1)},rgba(24,24,27,0.7))`,
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div style={{ display: "flex", gap: 18, alignItems: "center", marginBottom: 24 }}>
                {f.photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={f.photo_url}
                    alt={f.name}
                    style={{ width: 88, height: 88, borderRadius: 22, objectFit: "cover", flexShrink: 0 }}
                  />
                ) : (
                  <div
                    style={{
                      width: 88,
                      height: 88,
                      borderRadius: 22,
                      background: `linear-gradient(135deg,${f.tile_gradient_from},${f.tile_gradient_to})`,
                      display: "grid",
                      placeItems: "center",
                      position: "relative",
                      overflow: "hidden",
                      flexShrink: 0,
                    }}
                  >
                    {personIcon}
                  </div>
                )}
                <div>
                  <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 22 }}>{f.name}</div>
                  <div style={{ fontSize: 14.5, color: tint.title, fontWeight: 600 }}>{title}</div>
                  {subtitle && <div style={{ fontSize: 13, color: "#71717a", marginTop: 2 }}>{subtitle}</div>}
                </div>
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: "#A1A1AA", marginBottom: 22 }}>{f.bio}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {f.skills.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      padding: "6px 13px",
                      borderRadius: 9,
                      background: hexToRgba(f.tile_gradient_from, 0.12),
                      border: `1px solid ${hexToRgba(f.tile_gradient_from, 0.25)}`,
                      fontFamily: fontMono,
                      fontSize: 12.5,
                      color: tint.chipText,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
}
