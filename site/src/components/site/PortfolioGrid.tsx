"use client";

import { useMemo, useState } from "react";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { SectionEyebrow } from "@/components/primitives/SectionEyebrow";
import { fontDisplay, fontMono } from "@/lib/utils";
import type { Database } from "@/lib/supabase/types";

type PortfolioApp = Database["public"]["Tables"]["portfolio_apps"]["Row"];

const categories = ["All", "iOS", "Android", "Backend", "Web"] as const;

export function PortfolioGrid({ apps }: { apps: PortfolioApp[] }) {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");

  const visibleApps = useMemo(() => {
    const q = query.toLowerCase().trim();
    return apps.filter((app) => {
      const categoryMatch = activeCategory === "All" || app.category === activeCategory;
      const searchMatch = q === "" || app.keywords.includes(q);
      return categoryMatch && searchMatch;
    });
  }, [apps, activeCategory, query]);

  return (
    <section id="portfolio" style={{ position: "relative", zIndex: 1, maxWidth: 1200, margin: "0 auto", padding: "110px 24px 60px" }}>
      <RevealOnScroll style={{ marginBottom: 36 }}>
        <SectionEyebrow label="Portfolio" color="#06B6D4" />
        <h2 className="section-h2" style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 46, lineHeight: 1.05, letterSpacing: "-0.03em", marginBottom: 14 }}>
          Every app, one place.
        </h2>
        <p style={{ fontSize: 18, lineHeight: 1.55, color: "#A1A1AA", maxWidth: 560 }}>
          A selection of products we&apos;ve designed, built, and shipped. Search and filter to explore.
        </p>
      </RevealOnScroll>

      <RevealOnScroll style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 28 }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: "9px 17px",
                  borderRadius: 11,
                  background: active ? "#fff" : "rgba(255,255,255,0.05)",
                  color: active ? "#09090B" : "#a1a1aa",
                  border: `1px solid ${active ? "#fff" : "rgba(255,255,255,0.1)"}`,
                  fontFamily: "var(--font-instrument-sans)",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all .2s",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <div style={{ position: "relative", flex: 1, maxWidth: 280, minWidth: 200 }}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }}>
            <circle cx="11" cy="11" r="7" stroke="#71717a" strokeWidth="2" />
            <path d="M20 20l-3-3" stroke="#71717a" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps, tech, category…"
            style={{
              width: "100%",
              padding: "11px 14px 11px 40px",
              borderRadius: 11,
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#fff",
              fontFamily: "var(--font-instrument-sans)",
              fontSize: 14,
              outline: "none",
            }}
            className="focus:!bg-white/[0.06] focus:!border-[rgba(79,70,229,0.6)]"
          />
        </div>
      </RevealOnScroll>

      <div className="port-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        {visibleApps.map((app) => (
          <div
            key={app.id}
            style={{
              borderRadius: 20,
              overflow: "hidden",
              background: "rgba(24,24,27,0.6)",
              border: "1px solid rgba(255,255,255,0.08)",
              transition: "transform .3s, border-color .3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
            }}
          >
            <div
              style={{
                height: 120,
                background: `linear-gradient(135deg,${app.bg_gradient_from},${app.bg_gradient_to})`,
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 15,
                  background: `linear-gradient(135deg,${app.icon_gradient_from},${app.icon_gradient_to})`,
                  display: "grid",
                  placeItems: "center",
                  fontFamily: fontDisplay,
                  fontWeight: 700,
                  fontSize: 24,
                  boxShadow: "0 8px 22px rgba(0,0,0,0.35)",
                }}
              >
                {app.letter}
              </div>
              <span
                style={{
                  position: "absolute",
                  top: 12,
                  right: 12,
                  padding: "4px 10px",
                  borderRadius: 8,
                  background: "rgba(0,0,0,0.35)",
                  backdropFilter: "blur(8px)",
                  fontFamily: fontMono,
                  fontSize: 11,
                  color: "#e4e4e7",
                }}
              >
                {app.category}
              </span>
            </div>
            <div style={{ padding: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
                <h3 style={{ fontFamily: fontDisplay, fontWeight: 600, fontSize: 18 }}>{app.name}</h3>
                <span style={{ fontFamily: fontMono, fontSize: 12, color: "#71717a" }}>{app.year}</span>
              </div>
              <p style={{ fontSize: 13.5, lineHeight: 1.5, color: "#A1A1AA", marginBottom: 12 }}>{app.description}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
                {app.tech.map((t) => (
                  <span
                    key={t}
                    style={{
                      padding: "4px 9px",
                      borderRadius: 7,
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      fontFamily: fontMono,
                      fontSize: 11,
                      color: "#a1a1aa",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <a href="#" style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: "#a1a1aa", transition: "color .2s" }} className="hover:!text-white">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16.4 12.9c0-2.2 1.8-3.3 1.9-3.3-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.6.8-3.3.8s-1.7-.8-2.9-.8c-1.5 0-2.9.9-3.6 2.2-1.6 2.7-.4 6.7 1.1 8.9.7 1.1 1.6 2.3 2.7 2.2 1.1 0 1.5-.7 2.8-.7s1.6.7 2.8.7 1.9-1.1 2.6-2.1c.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.3-.9-2.3-3.4z" />
                  </svg>
                  App Store
                </a>
                <span style={{ color: "#3f3f46" }}>·</span>
                <a href="#" style={{ fontSize: 12.5, color: "#a1a1aa", transition: "color .2s" }} className="hover:!text-white">
                  Website
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
      {visibleApps.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 0", color: "#71717a", fontSize: 16 }}>
          No apps match your search.
        </div>
      )}
    </section>
  );
}
