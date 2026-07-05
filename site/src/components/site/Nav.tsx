import { fontDisplay } from "@/lib/utils";

const links = [
  { href: "#work", label: "Work" },
  { href: "#build", label: "Services" },
  { href: "#performance", label: "Engineering" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#about", label: "About" },
];

export function Nav({ ctaLabel }: { ctaLabel: string }) {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "14px 24px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 1200,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 14px 10px 20px",
          borderRadius: 18,
          background: "rgba(20,20,23,0.55)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
        }}
      >
        <a href="#top" style={{ display: "flex", alignItems: "center", gap: 11 }}>
          <span
            style={{
              display: "grid",
              placeItems: "center",
              width: 34,
              height: 34,
              borderRadius: 10,
              background: "linear-gradient(135deg,#4F46E5,#06B6D4)",
              boxShadow: "0 6px 18px rgba(79,70,229,0.45)",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 17L4 7l7 5 M20 7v10l-7-5"
                stroke="#fff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 19, letterSpacing: "-0.02em" }}>
            Nexidia
          </span>
        </a>
        <div className="nav-links" style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                padding: "9px 14px",
                borderRadius: 10,
                fontSize: 14.5,
                color: "#A1A1AA",
                transition: "color .2s, background .2s",
              }}
              className="hover:!text-white hover:!bg-white/5"
            >
              {link.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "10px 18px",
            borderRadius: 11,
            background: "#fff",
            color: "#09090B",
            fontSize: 14.5,
            fontWeight: 600,
            transition: "transform .2s, box-shadow .2s",
          }}
          className="hover:!-translate-y-px hover:!shadow-[0_8px_24px_rgba(255,255,255,0.18)]"
        >
          {ctaLabel}
        </a>
      </div>
    </nav>
  );
}
