"use client";

import { useState, useTransition } from "react";
import { saveProject, saveMetric } from "./actions";
import { fieldStyle, labelStyle, cardStyle, buttonStyle } from "@/components/admin/fieldStyles";
import { fontDisplay } from "@/lib/utils";
import type { Database } from "@/lib/supabase/types";

type Project = Database["public"]["Tables"]["featured_projects"]["Row"];
type Metric = Database["public"]["Tables"]["featured_project_metrics"]["Row"];

export function ProjectEditor({ project, metrics }: { project: Project; metrics: Metric[] }) {
  const [values, setValues] = useState({
    name: project.name,
    letter: project.letter,
    subtitle: project.subtitle,
    description: project.description,
    tech: project.tech.join(", "),
    accent: project.accent,
    mockup_type: project.mockup_type,
    app_store_url: project.app_store_url ?? "",
    google_play_url: project.google_play_url ?? "",
    case_study_url: project.case_study_url ?? "",
    align: project.align,
  });
  const [metricValues, setMetricValues] = useState(
    metrics.map((m) => ({
      id: m.id,
      label: m.label,
      value: String(m.value),
      prefix: m.prefix ?? "",
      suffix: m.suffix ?? "",
      color_token: m.color_token,
    }))
  );
  const [pending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(false);
    startTransition(async () => {
      await saveProject(project.id, {
        ...values,
        tech: values.tech.split(",").map((t) => t.trim()).filter(Boolean),
        app_store_url: values.app_store_url || null,
        google_play_url: values.google_play_url || null,
        case_study_url: values.case_study_url || null,
      });
      await Promise.all(
        metricValues.map((m) =>
          saveMetric(m.id, {
            label: m.label,
            value: Number(m.value),
            prefix: m.prefix || null,
            suffix: m.suffix || null,
            color_token: m.color_token,
          })
        )
      );
      setSaved(true);
    });
  }

  return (
    <div style={cardStyle}>
      <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 18, marginBottom: 16 }}>{project.name}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12, marginBottom: 16 }}>
        <div>
          <label style={labelStyle}>Name</label>
          <input style={fieldStyle} value={values.name} onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))} />
        </div>
        <div>
          <label style={labelStyle}>Icon letter</label>
          <input style={fieldStyle} value={values.letter} onChange={(e) => setValues((v) => ({ ...v, letter: e.target.value }))} />
        </div>
        <div>
          <label style={labelStyle}>Subtitle</label>
          <input style={fieldStyle} value={values.subtitle} onChange={(e) => setValues((v) => ({ ...v, subtitle: e.target.value }))} />
        </div>
        <div>
          <label style={labelStyle}>Accent (hex)</label>
          <input style={fieldStyle} value={values.accent} onChange={(e) => setValues((v) => ({ ...v, accent: e.target.value }))} />
        </div>
        <div>
          <label style={labelStyle}>Tech (comma-separated)</label>
          <input style={fieldStyle} value={values.tech} onChange={(e) => setValues((v) => ({ ...v, tech: e.target.value }))} />
        </div>
        <div>
          <label style={labelStyle}>Side (left = mockup on right)</label>
          <select style={fieldStyle} value={values.align} onChange={(e) => setValues((v) => ({ ...v, align: e.target.value as "left" | "right" }))}>
            <option value="left">left</option>
            <option value="right">right</option>
          </select>
        </div>
        <div>
          <label style={labelStyle}>App Store URL</label>
          <input style={fieldStyle} value={values.app_store_url} onChange={(e) => setValues((v) => ({ ...v, app_store_url: e.target.value }))} />
        </div>
        <div>
          <label style={labelStyle}>Google Play URL (optional)</label>
          <input style={fieldStyle} value={values.google_play_url} onChange={(e) => setValues((v) => ({ ...v, google_play_url: e.target.value }))} />
        </div>
        <div>
          <label style={labelStyle}>Case Study URL</label>
          <input style={fieldStyle} value={values.case_study_url} onChange={(e) => setValues((v) => ({ ...v, case_study_url: e.target.value }))} />
        </div>
        <div style={{ gridColumn: "1 / -1" }}>
          <label style={labelStyle}>Description</label>
          <textarea rows={3} style={{ ...fieldStyle, resize: "vertical" }} value={values.description} onChange={(e) => setValues((v) => ({ ...v, description: e.target.value }))} />
        </div>
      </div>

      <div style={{ fontSize: 13, fontWeight: 600, color: "#a1a1aa", marginBottom: 10 }}>Metrics (3-up tile)</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 16 }}>
        {metricValues.map((m, i) => (
          <div key={m.id} style={{ padding: 12, borderRadius: 10, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
            <label style={labelStyle}>Label</label>
            <input
              style={fieldStyle}
              value={m.label}
              onChange={(e) => setMetricValues((ms) => ms.map((x, idx) => (idx === i ? { ...x, label: e.target.value } : x)))}
            />
            <label style={{ ...labelStyle, marginTop: 8 }}>Value</label>
            <input
              style={fieldStyle}
              value={m.value}
              onChange={(e) => setMetricValues((ms) => ms.map((x, idx) => (idx === i ? { ...x, value: e.target.value } : x)))}
            />
            <label style={{ ...labelStyle, marginTop: 8 }}>Suffix</label>
            <input
              style={fieldStyle}
              value={m.suffix}
              onChange={(e) => setMetricValues((ms) => ms.map((x, idx) => (idx === i ? { ...x, suffix: e.target.value } : x)))}
            />
          </div>
        ))}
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
