"use client";

import { useEffect, useRef, useState } from "react";
import { fontDisplay } from "@/lib/utils";

type AnimatedCounterProps = {
  target: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  style?: React.CSSProperties;
};

export function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  className,
  style,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);
  const decimals = target % 1 !== 0 ? 1 : 0;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(el);
          const duration = 1500;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(target * eased);
            if (progress < 1) requestAnimationFrame(step);
            else setValue(target);
          };
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div
      ref={ref}
      className={className}
      style={{ fontFamily: fontDisplay, fontWeight: 700, ...style }}
    >
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </div>
  );
}
