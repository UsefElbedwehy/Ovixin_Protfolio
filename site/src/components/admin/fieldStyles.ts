import type { CSSProperties } from "react";

export const fieldStyle: CSSProperties = {
  width: "100%",
  padding: "9px 11px",
  borderRadius: 9,
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "#fff",
  fontSize: 13.5,
  outline: "none",
};

export const labelStyle: CSSProperties = {
  display: "block",
  fontSize: 12,
  color: "#a1a1aa",
  marginBottom: 5,
};

export const cardStyle: CSSProperties = {
  padding: 20,
  borderRadius: 16,
  background: "rgba(24,24,27,0.6)",
  border: "1px solid rgba(255,255,255,0.08)",
  marginBottom: 14,
};

export const buttonStyle: CSSProperties = {
  padding: "8px 14px",
  borderRadius: 9,
  background: "rgba(79,70,229,0.16)",
  border: "1px solid rgba(79,70,229,0.3)",
  color: "#c7d2fe",
  fontSize: 13,
  fontWeight: 600,
  cursor: "pointer",
};

export const dangerButtonStyle: CSSProperties = {
  padding: "8px 14px",
  borderRadius: 9,
  background: "rgba(248,113,113,0.1)",
  border: "1px solid rgba(248,113,113,0.3)",
  color: "#f87171",
  fontSize: 13,
  fontWeight: 600,
  cursor: "pointer",
};

export const ghostButtonStyle: CSSProperties = {
  padding: "6px 10px",
  borderRadius: 8,
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "#e4e4e7",
  fontSize: 13,
  cursor: "pointer",
};
