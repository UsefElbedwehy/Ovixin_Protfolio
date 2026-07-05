"use client";

import { useState, useTransition } from "react";
import { saveHighlight, saveReduction } from "./actions";
import { fieldStyle, labelStyle, cardStyle, buttonStyle } from "@/components/admin/fieldStyles";
import { fontDisplay } from "@/lib/utils";
import type { Database } from "@/lib/supabase/types";

type Highlight = Database["public"]["Tables"]["performance_highlights"]["Row"];
type Reduction = Database["public"]["Tables"]["performance_reductions"]["Row"];

function HighlightCard({ highlight }: { highlight: Highlight }) {
  const [values, setValues] = useState({
    title: highlight.title,
    badge_label: highlight.badge_label,
    before_value: highlight.before_value,
    before_unit: highlight.before_unit,
    after_value: highlight.after_value,
    after_unit: highlight.after_unit,
    after_bar_percent: String(highlight.after_bar_percent),
  });
  const [pending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(false);
    startTransition(async () => {
      await saveHighlight(highlight.id, { ...values, after_bar_percent: Number(values.after_bar_percent) });
      setSaved(true);
    });
  }

  return (
    <div style={cardStyle}>
      <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 16, marginBottom: 14 }}>{highlight.title}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12, marginBottom: 14 }}>
        <div>
          <label style={labelStyle}>Badge label</label>
          <input style={fieldStyle} value={values.badge_label} onChange={(e) => setValues((v) => ({ ...v, badge_label: e.target.value }))} />
        </div>
        <div />
        <div>
          <label style={labelStyle}>Before value</label>
          <input style={fieldStyle} value={values.before_value} onChange={(e) => setValues((v) => ({ ...v, before_value: e.target.value }))} />
        </div>
        <div>
          <label style={labelStyle}>Before unit</label>
          <input style={fieldStyle} value={values.before_unit} onChange={(e) => setValues((v) => ({ ...v, before_unit: e.target.value }))} />
        </div>
        <div>
          <label style={labelStyle}>After value</label>
          <input style={fieldStyle} value={values.after_value} onChange={(e) => setValues((v) => ({ ...v, after_value: e.target.value }))} />
        </div>
        <div>
          <label style={labelStyle}>After unit</label>
          <input style={fieldStyle} value={values.after_unit} onChange={(e) => setValues((v) => ({ ...v, after_unit: e.target.value }))} />
        </div>
        <div>
          <label style={labelStyle}>After bar fill %</label>
          <input style={fieldStyle} value={values.after_bar_percent} onChange={(e) => setValues((v) => ({ ...v, after_bar_percent: e.target.value }))} />
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button style={buttonStyle} disabled={pending} onClick={handleSave}>
          {pending ? "Saving…" : "Save"}
        </button>
        {saved && <span style={{ color: "#34d399", fontSize: 13 }}>Saved.</span>}
      </div>
    </div>
  );
}

function ReductionCard({ reduction }: { reduction: Reduction }) {
  const [values, setValues] = useState({
    label: reduction.label,
    target_value: reduction.target_value !== null ? String(reduction.target_value) : "",
    from_value: reduction.from_value !== null ? String(reduction.from_value) : "",
    bar_percent: reduction.bar_percent !== null ? String(reduction.bar_percent) : "",
    note_text: reduction.note_text ?? "",
  });
  const [pending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(false);
    startTransition(async () => {
      await saveReduction(reduction.id, {
        label: values.label,
        target_value: values.target_value === "" ? null : Number(values.target_value),
        from_value: values.from_value === "" ? null : Number(values.from_value),
        bar_percent: values.bar_percent === "" ? null : Number(values.bar_percent),
        note_text: values.note_text || null,
      });
      setSaved(true);
    });
  }

  return (
    <div style={{ ...cardStyle, marginBottom: 12 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12, marginBottom: 12 }}>
        <div>
          <label style={labelStyle}>Label</label>
          <input style={fieldStyle} value={values.label} onChange={(e) => setValues((v) => ({ ...v, label: e.target.value }))} />
        </div>
        <div>
          <label style={labelStyle}>Display type: {reduction.display_type}</label>
        </div>
        {reduction.display_type !== "static_note" && (
          <div>
            <label style={labelStyle}>{reduction.display_type === "fps_arrow" ? "Target (after)" : "Target value"}</label>
            <input style={fieldStyle} value={values.target_value} onChange={(e) => setValues((v) => ({ ...v, target_value: e.target.value }))} />
          </div>
        )}
        {reduction.display_type === "fps_arrow" && (
          <div>
            <label style={labelStyle}>From value (before)</label>
            <input style={fieldStyle} value={values.from_value} onChange={(e) => setValues((v) => ({ ...v, from_value: e.target.value }))} />
          </div>
        )}
        {reduction.display_type === "percent_bar" && (
          <div>
            <label style={labelStyle}>Bar fill %</label>
            <input style={fieldStyle} value={values.bar_percent} onChange={(e) => setValues((v) => ({ ...v, bar_percent: e.target.value }))} />
          </div>
        )}
        {reduction.display_type === "static_note" && (
          <div>
            <label style={labelStyle}>Note text</label>
            <input style={fieldStyle} value={values.note_text} onChange={(e) => setValues((v) => ({ ...v, note_text: e.target.value }))} />
          </div>
        )}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button style={buttonStyle} disabled={pending} onClick={handleSave}>
          {pending ? "Saving…" : "Save"}
        </button>
        {saved && <span style={{ color: "#34d399", fontSize: 13 }}>Saved.</span>}
      </div>
    </div>
  );
}

export function PerformanceEditor({ highlights, reductions }: { highlights: Highlight[]; reductions: Reduction[] }) {
  return (
    <div>
      <div style={{ fontSize: 14, fontWeight: 600, color: "#a1a1aa", marginBottom: 10 }}>Before / After highlights</div>
      {highlights.map((h) => (
        <HighlightCard key={h.id} highlight={h} />
      ))}
      <div style={{ fontSize: 14, fontWeight: 600, color: "#a1a1aa", margin: "20px 0 10px" }}>Reduction grid</div>
      {reductions.map((r) => (
        <ReductionCard key={r.id} reduction={r} />
      ))}
    </div>
  );
}
