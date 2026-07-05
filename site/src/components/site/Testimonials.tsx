import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { SectionEyebrow } from "@/components/primitives/SectionEyebrow";
import { fontDisplay } from "@/lib/utils";
import type { Database } from "@/lib/supabase/types";

type Testimonial = Database["public"]["Tables"]["testimonials"]["Row"];

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section id="testimonials" style={{ position: "relative", zIndex: 1, maxWidth: 1200, margin: "0 auto", padding: "60px 24px 60px" }}>
      <RevealOnScroll style={{ maxWidth: 620, marginBottom: 48 }}>
        <SectionEyebrow label="Clients" color="#10B981" />
        <h2 style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 46, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
          Teams trust us
          <br />
          with their product.
        </h2>
      </RevealOnScroll>
      <div className="testi-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        {testimonials.map((t, i) => (
          <RevealOnScroll
            key={t.id}
            delay={i * 80}
            style={{ padding: 30, borderRadius: 22, background: "rgba(24,24,27,0.6)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column" }}
          >
            <div style={{ display: "flex", gap: 3, marginBottom: 18 }}>
              {Array.from({ length: t.rating }).map((_, i) => (
                <span key={i} style={{ color: "#fbbf24" }}>
                  ★
                </span>
              ))}
            </div>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: "#e4e4e7", flex: 1 }}>&quot;{t.quote}&quot;</p>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 24 }}>
              {t.avatar_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={t.avatar_url} alt={t.author_name} style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover" }} />
              ) : (
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: `linear-gradient(135deg,${t.avatar_gradient_from ?? "#4F46E5"},${t.avatar_gradient_to ?? "#06B6D4"})`,
                  }}
                />
              )}
              <div>
                <div style={{ fontWeight: 600, fontSize: 14.5 }}>{t.author_name}</div>
                <div style={{ fontSize: 13, color: "#71717a" }}>{t.author_role}</div>
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
