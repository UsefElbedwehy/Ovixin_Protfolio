const badgeBase: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 9,
  padding: "11px 16px",
  borderRadius: 11,
  background: "#000",
  border: "1px solid rgba(255,255,255,0.14)",
  transition: "border-color .2s",
};

export function AppStoreBadge({ href = "#" }: { href?: string }) {
  return (
    <a
      href={href}
      style={badgeBase}
      className="hover:!border-white/35"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff">
        <path d="M16.4 12.9c0-2.2 1.8-3.3 1.9-3.3-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.6.8-3.3.8s-1.7-.8-2.9-.8c-1.5 0-2.9.9-3.6 2.2-1.6 2.7-.4 6.7 1.1 8.9.7 1.1 1.6 2.3 2.7 2.2 1.1 0 1.5-.7 2.8-.7s1.6.7 2.8.7 1.9-1.1 2.6-2.1c.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.3-.9-2.3-3.4zM14.3 6.3c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 2-.5 2.5-1.2z" />
      </svg>
      <div style={{ textAlign: "left" }}>
        <div style={{ fontSize: 9, color: "#a1a1aa", lineHeight: 1 }}>Download on the</div>
        <div style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.2 }}>App Store</div>
      </div>
    </a>
  );
}

export function GooglePlayBadge({ href = "#" }: { href?: string }) {
  return (
    <a href={href} style={badgeBase} className="hover:!border-white/35">
      <svg width="17" height="17" viewBox="0 0 24 24">
        <path d="M3 3l11 9-11 9z" fill="#34d399" />
        <path d="M3 3l7.5 5.2L14 12l-3.5 3.8L3 21z" fill="#06B6D4" opacity="0.9" />
        <path d="M14 12l4.5-2.6c1.3-.8 1.3-2 0-2.8L14 12z" fill="#fbbf24" />
        <path d="M14 12l4.5 5.4c1.3-.8 1.3-2 0-2.8L14 12z" fill="#f87171" />
      </svg>
      <div style={{ textAlign: "left" }}>
        <div style={{ fontSize: 9, color: "#a1a1aa", lineHeight: 1 }}>GET IT ON</div>
        <div style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.2 }}>Google Play</div>
      </div>
    </a>
  );
}

export function CaseStudyButton({ href = "#", label = "Case Study" }: { href?: string; label?: string }) {
  return (
    <a
      href={href}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "11px 18px",
        borderRadius: 11,
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.12)",
        fontSize: 14,
        fontWeight: 600,
        transition: "background .2s",
      }}
      className="hover:!bg-white/10 hover:!border-white/20"
    >
      {label}
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
        <path
          d="M7 17L17 7M17 7H9M17 7v8"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}
