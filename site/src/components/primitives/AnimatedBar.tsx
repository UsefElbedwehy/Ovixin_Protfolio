"use client";

import { useEffect, useRef, useState } from "react";

type AnimatedBarProps = {
  fill: string;
  background: string;
  durationMs?: number;
  className?: string;
};

export function AnimatedBar({
  fill,
  background,
  durationMs = 1300,
  className,
}: AnimatedBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState("0%");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(el);
          setWidth(fill);
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [fill]);

  return (
    <div
      className={className}
      style={{
        height: 8,
        borderRadius: 5,
        background: "rgba(255,255,255,0.06)",
        overflow: "hidden",
      }}
    >
      <div
        ref={ref}
        style={{
          height: "100%",
          width,
          background,
          transition: `width ${durationMs}ms cubic-bezier(.2,.7,.2,1)`,
        }}
      />
    </div>
  );
}
