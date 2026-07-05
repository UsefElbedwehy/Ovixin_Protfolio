"use client";

import { useState } from "react";
import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { fontDisplay, fontMono } from "@/lib/utils";
import type { Database } from "@/lib/supabase/types";

type SiteSettings = Database["public"]["Tables"]["site_settings"]["Row"];

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: 11,
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "#fff",
  fontFamily: "var(--font-instrument-sans)",
  fontSize: 14.5,
  outline: "none",
};

const inputFocusClass = "focus:!bg-white/[0.06] focus:!border-[rgba(79,70,229,0.6)]";

const contactTile: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 14,
  padding: "16px 18px",
  borderRadius: 14,
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(255,255,255,0.08)",
  transition: "border-color .2s, background .2s",
};

export function ContactFooter({ settings }: { settings: SiteSettings }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  return (
    <>
      <section id="contact" style={{ position: "relative", zIndex: 1, maxWidth: 1200, margin: "0 auto", padding: "60px 24px 40px" }}>
        <RevealOnScroll
          style={{
            position: "relative",
            borderRadius: 32,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.1)",
            background:
              "radial-gradient(circle at 80% 0%,rgba(79,70,229,0.18),transparent 55%),linear-gradient(160deg,rgba(24,24,27,0.9),rgba(11,11,15,0.95))",
          }}
        >
          <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
            <div style={{ padding: "48px 44px" }}>
              <h2 style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 38, lineHeight: 1.08, letterSpacing: "-0.03em", marginBottom: 14 }}>
                Let&apos;s build
                <br />
                something great.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.6, color: "#A1A1AA", marginBottom: 32 }}>
                Tell us about your project. We usually reply within a day.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <a href={`mailto:${settings.contact_email}`} style={contactTile} className="hover:!bg-white/[0.06] hover:!border-[rgba(79,70,229,0.5)]">
                  <span style={{ width: 42, height: 42, borderRadius: 12, background: "rgba(79,70,229,0.16)", display: "grid", placeItems: "center" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="#818cf8" strokeWidth="1.8" />
                      <path d="M4 7l8 6 8-6" stroke="#818cf8" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </span>
                  <div>
                    <div style={{ fontSize: 12, color: "#71717a" }}>Email us</div>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>{settings.contact_email}</div>
                  </div>
                </a>
                <a href={settings.calendly_url ?? "#"} style={contactTile} className="hover:!bg-white/[0.06] hover:!border-[rgba(16,185,129,0.5)]">
                  <span style={{ width: 42, height: 42, borderRadius: 12, background: "rgba(16,185,129,0.16)", display: "grid", placeItems: "center" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <rect x="4" y="5" width="16" height="16" rx="2.5" stroke="#34d399" strokeWidth="1.8" />
                      <path d="M4 9h16M8 3v4M16 3v4M9 14l2 2 4-4" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div>
                    <div style={{ fontSize: 12, color: "#71717a" }}>Prefer to talk?</div>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>Book a call · Calendly</div>
                  </div>
                </a>
                <div style={{ display: "flex", gap: 12, marginTop: 6 }}>
                  <a
                    href={settings.linkedin_url ?? "#"}
                    style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 9, padding: 14, borderRadius: 12, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", fontSize: 14, fontWeight: 600, transition: "background .2s" }}
                    className="hover:!bg-white/[0.07] hover:!border-white/15"
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="#e4e4e7">
                      <path d="M6.94 5a2 2 0 11-4 0 2 2 0 014 0zM3 8.5h3.8V21H3zM9.5 8.5h3.6v1.7h.05c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.6V21h-3.8v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H9.5z" />
                    </svg>
                    LinkedIn
                  </a>
                  <a
                    href={settings.github_url ?? "#"}
                    style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 9, padding: 14, borderRadius: 12, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", fontSize: 14, fontWeight: 600, transition: "background .2s" }}
                    className="hover:!bg-white/[0.07] hover:!border-white/15"
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="#e4e4e7">
                      <path d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.8 9.6.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.4-3.4-1.4-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 015 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0022 12.2C22 6.6 17.5 2 12 2z" />
                    </svg>
                    GitHub
                  </a>
                </div>
              </div>
            </div>
            <div className="contact-form" style={{ padding: "48px 44px", borderLeft: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.015)" }}>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const data = new FormData(form);
                  setSubmitError(false);
                  try {
                    const res = await fetch("/api/contact", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        name: data.get("name"),
                        email: data.get("email"),
                        projectType: data.get("projectType"),
                        message: data.get("message"),
                      }),
                    });
                    if (!res.ok) throw new Error("request failed");
                    setSubmitted(true);
                    form.reset();
                  } catch {
                    setSubmitError(true);
                  }
                }}
                style={{ display: "flex", flexDirection: "column", gap: 16 }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div>
                    <label style={{ display: "block", fontSize: 13, color: "#a1a1aa", marginBottom: 7 }}>Name</label>
                    <input name="name" required placeholder="Jane Doe" style={inputStyle} className={inputFocusClass} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: 13, color: "#a1a1aa", marginBottom: 7 }}>Email</label>
                    <input name="email" required type="email" placeholder="jane@company.com" style={inputStyle} className={inputFocusClass} />
                  </div>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 13, color: "#a1a1aa", marginBottom: 7 }}>Project type</label>
                  <select name="projectType" style={inputStyle} className={inputFocusClass}>
                    <option style={{ background: "#18181b" }}>iOS app</option>
                    <option style={{ background: "#18181b" }}>Android app</option>
                    <option style={{ background: "#18181b" }}>Backend / API</option>
                    <option style={{ background: "#18181b" }}>Complete system</option>
                    <option style={{ background: "#18181b" }}>Something else</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 13, color: "#a1a1aa", marginBottom: 7 }}>Tell us about it</label>
                  <textarea name="message" required rows={4} placeholder="What are you building?" style={{ ...inputStyle, resize: "vertical" }} className={inputFocusClass} />
                </div>
                <button
                  type="submit"
                  style={{
                    padding: 15,
                    borderRadius: 12,
                    background: "linear-gradient(135deg,#4F46E5,#4338ca)",
                    border: "none",
                    color: "#fff",
                    fontFamily: "var(--font-instrument-sans)",
                    fontSize: 15.5,
                    fontWeight: 600,
                    cursor: "pointer",
                    boxShadow: "0 10px 30px rgba(79,70,229,0.4)",
                    transition: "transform .2s, box-shadow .2s",
                  }}
                  className="hover:!shadow-[0_16px_40px_rgba(79,70,229,0.55)] hover:!-translate-y-0.5"
                >
                  Start Your Project
                </button>
                {submitted && (
                  <p style={{ textAlign: "center", fontSize: 13.5, color: "#34d399" }}>
                    Thanks — we&apos;ll be in touch shortly.
                  </p>
                )}
                {submitError && (
                  <p style={{ textAlign: "center", fontSize: 13.5, color: "#f87171" }}>
                    Something went wrong — please email us directly instead.
                  </p>
                )}
              </form>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      <footer style={{ position: "relative", zIndex: 1, borderTop: "1px solid rgba(255,255,255,0.06)", marginTop: 40 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
            <span style={{ display: "grid", placeItems: "center", width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg,#4F46E5,#06B6D4)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M4 17L4 7l7 5 M20 7v10l-7-5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 17 }}>Nexidia</div>
              <div style={{ fontSize: 12.5, color: "#71717a" }}>{settings.footer_tagline}</div>
            </div>
          </div>
          <div className="foot-links" style={{ display: "flex", gap: 26, fontSize: 14, color: "#a1a1aa" }}>
            {[
              { href: "#work", label: "Work" },
              { href: "#build", label: "Services" },
              { href: "#portfolio", label: "Portfolio" },
              { href: "#about", label: "About" },
              { href: "#contact", label: "Contact" },
            ].map((link) => (
              <a key={link.href} href={link.href} style={{ transition: "color .2s" }} className="hover:!text-white">
                {link.label}
              </a>
            ))}
          </div>
          <div style={{ fontSize: 13, color: "#52525b", fontFamily: fontMono }}>© 2026 Nexidia</div>
        </div>
      </footer>
    </>
  );
}
