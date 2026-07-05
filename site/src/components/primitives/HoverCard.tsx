"use client";

import { useState } from "react";

type HoverCardProps = {
  style: React.CSSProperties;
  hoverStyle: React.CSSProperties;
  children: React.ReactNode;
};

export function HoverCard({ style, hoverStyle, children }: HoverCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={hovered ? { ...style, ...hoverStyle } : style}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </div>
  );
}
