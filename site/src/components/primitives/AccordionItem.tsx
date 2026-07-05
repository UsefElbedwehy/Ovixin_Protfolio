"use client";

import { useRef, useState } from "react";
import { fontBody } from "@/lib/utils";

type AccordionItemProps = {
  question: string;
  answer: string;
};

export function AccordionItem({ question, answer }: AccordionItemProps) {
  const [open, setOpen] = useState(false);
  const [contentHeight, setContentHeight] = useState(0);
  const bodyRef = useRef<HTMLDivElement>(null);

  function toggle() {
    if (!open && bodyRef.current) {
      setContentHeight(bodyRef.current.scrollHeight);
    }
    setOpen((o) => !o);
  }

  return (
    <div
      style={{
        borderRadius: 16,
        background: open ? "rgba(255,255,255,0.045)" : "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.08)",
        overflow: "hidden",
        transition: "background .25s",
      }}
    >
      <button
        onClick={toggle}
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
          padding: "22px 24px",
          background: "none",
          border: "none",
          color: "#fff",
          cursor: "pointer",
          textAlign: "left",
          fontFamily: fontBody,
        }}
      >
        <span style={{ fontSize: 17, fontWeight: 600 }}>{question}</span>
        <span
          style={{
            fontSize: 22,
            color: "#818cf8",
            transition: "transform .25s",
            lineHeight: 1,
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          +
        </span>
      </button>
      <div
        ref={bodyRef}
        style={{
          maxHeight: open ? contentHeight + 24 : 0,
          opacity: open ? 1 : 0,
          overflow: "hidden",
          transition: "max-height .3s ease, opacity .3s ease",
        }}
      >
        <p style={{ padding: "0 24px 22px", fontSize: 15.5, lineHeight: 1.6, color: "#A1A1AA" }}>
          {answer}
        </p>
      </div>
    </div>
  );
}
