"use client";

import { useState, useTransition } from "react";
import { saveFounder } from "./actions";
import { fieldStyle, labelStyle, cardStyle, buttonStyle } from "@/components/admin/fieldStyles";
import { fontDisplay } from "@/lib/utils";
import type { Database } from "@/lib/supabase/types";

type Founder = Database["public"]["Tables"]["founders"]["Row"];

export function FounderEditor({ founder }: { founder: Founder }) {
  const [values, setValues] = useState({
    name: founder.name,
    role_title: founder.role_title,
    bio: founder.bio,
    skills: founder.skills.join(", "),
    photo_url: founder.photo_url ?? "",
    tile_gradient_from: founder.tile_gradient_from,
    tile_gradient_to: founder.tile_gradient_to,
  });
  const [pending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(false);
    startTransition(async () => {
      await saveFounder(founder.id, {
        ...values,
        skills: values.skills.split(",").map((s) => s.trim()).filter(Boolean),
        photo_url: values.photo_url || null,
      });
      setSaved(true);
    });
  }

  return (
    <div style={cardStyle}>
      <div style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 16, marginBottom: 14 }}>{founder.name}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12, marginBottom: 14 }}>
        <div>
          <label style={labelStyle}>Name</label>
          <input style={fieldStyle} value={values.name} onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))} />
        </div>
        <div>
          <label style={labelStyle}>Role / subtitle (use &quot; / &quot; to split lines)</label>
          <input style={fieldStyle} value={values.role_title} onChange={(e) => setValues((v) => ({ ...v, role_title: e.target.value }))} />
        </div>
        <div>
          <label style={labelStyle}>Tile gradient from</label>
          <input style={fieldStyle} value={values.tile_gradient_from} onChange={(e) => setValues((v) => ({ ...v, tile_gradient_from: e.target.value }))} />
        </div>
        <div>
          <label style={labelStyle}>Tile gradient to</label>
          <input style={fieldStyle} value={values.tile_gradient_to} onChange={(e) => setValues((v) => ({ ...v, tile_gradient_to: e.target.value }))} />
        </div>
        <div style={{ gridColumn: "1 / -1" }}>
          <label style={labelStyle}>Photo URL (optional — falls back to gradient tile)</label>
          <input style={fieldStyle} value={values.photo_url} onChange={(e) => setValues((v) => ({ ...v, photo_url: e.target.value }))} />
        </div>
        <div style={{ gridColumn: "1 / -1" }}>
          <label style={labelStyle}>Skills (comma-separated)</label>
          <input style={fieldStyle} value={values.skills} onChange={(e) => setValues((v) => ({ ...v, skills: e.target.value }))} />
        </div>
        <div style={{ gridColumn: "1 / -1" }}>
          <label style={labelStyle}>Bio</label>
          <textarea rows={3} style={{ ...fieldStyle, resize: "vertical" }} value={values.bio} onChange={(e) => setValues((v) => ({ ...v, bio: e.target.value }))} />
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
