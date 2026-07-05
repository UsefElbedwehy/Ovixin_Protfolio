"use client";

import { useState, useTransition } from "react";
import { saveSettings } from "./actions";
import { fieldStyle, labelStyle, cardStyle, buttonStyle } from "@/components/admin/fieldStyles";
import type { Database } from "@/lib/supabase/types";

type Settings = Database["public"]["Tables"]["site_settings"]["Row"];

export function SettingsEditor({ settings }: { settings: Settings }) {
  const [values, setValues] = useState({
    hero_apps_shipped_count: String(settings.hero_apps_shipped_count),
    hero_crash_free_percent: String(settings.hero_crash_free_percent),
    hero_users_reached_millions: String(settings.hero_users_reached_millions),
    availability_pill_text: settings.availability_pill_text,
    contact_email: settings.contact_email,
    calendly_url: settings.calendly_url ?? "",
    linkedin_url: settings.linkedin_url ?? "",
    github_url: settings.github_url ?? "",
    footer_tagline: settings.footer_tagline,
    nav_cta_label: settings.nav_cta_label,
  });
  const [pending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(false);
    startTransition(async () => {
      await saveSettings({
        ...values,
        hero_apps_shipped_count: Number(values.hero_apps_shipped_count),
        hero_crash_free_percent: Number(values.hero_crash_free_percent),
        hero_users_reached_millions: Number(values.hero_users_reached_millions),
        calendly_url: values.calendly_url || null,
        linkedin_url: values.linkedin_url || null,
        github_url: values.github_url || null,
      });
      setSaved(true);
    });
  }

  const fields: { key: keyof typeof values; label: string }[] = [
    { key: "availability_pill_text", label: "Hero availability pill text" },
    { key: "hero_apps_shipped_count", label: "Hero stat: apps shipped" },
    { key: "hero_crash_free_percent", label: "Hero stat: crash-free %" },
    { key: "hero_users_reached_millions", label: "Hero stat: users reached (millions)" },
    { key: "nav_cta_label", label: "Nav CTA label" },
    { key: "contact_email", label: "Contact email" },
    { key: "calendly_url", label: "Calendly URL" },
    { key: "linkedin_url", label: "LinkedIn URL" },
    { key: "github_url", label: "GitHub URL" },
    { key: "footer_tagline", label: "Footer tagline" },
  ];

  return (
    <div style={cardStyle}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12, marginBottom: 16 }}>
        {fields.map((f) => (
          <div key={f.key}>
            <label style={labelStyle}>{f.label}</label>
            <input
              style={fieldStyle}
              value={values[f.key]}
              onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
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
