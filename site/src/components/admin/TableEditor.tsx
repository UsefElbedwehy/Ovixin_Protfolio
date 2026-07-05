"use client";

import { useState, useTransition } from "react";
import type { EditableTable } from "@/app/(admin)/admin/actions";
import { upsertRow, deleteRow, reorderRows } from "@/app/(admin)/admin/actions";
import { fieldStyle, labelStyle, cardStyle, buttonStyle, dangerButtonStyle, ghostButtonStyle } from "./fieldStyles";

export type FieldConfig = {
  key: string;
  label: string;
  type: "text" | "textarea" | "number" | "color" | "tags" | "select";
  options?: string[];
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

function toFormValue(row: Row, field: FieldConfig) {
  const raw = row[field.key];
  if (field.type === "tags") return Array.isArray(raw) ? raw.join(", ") : "";
  return raw ?? "";
}

function fromFormValue(value: string, field: FieldConfig) {
  if (field.type === "number") return value === "" ? null : Number(value);
  if (field.type === "tags")
    return value
      .split(",")
      .map((v) => v.trim())
      .filter(Boolean);
  return value;
}

function RowEditor({
  table,
  row,
  fields,
  onSaved,
  onDeleted,
}: {
  table: EditableTable;
  row: Row;
  fields: FieldConfig[];
  onSaved: (row: Row) => void;
  onDeleted: (id: string) => void;
}) {
  const [values, setValues] = useState<Row>(() =>
    Object.fromEntries(fields.map((f) => [f.key, toFormValue(row, f)]))
  );
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleSave() {
    setError(null);
    const payload = Object.fromEntries(
      fields.map((f) => [f.key, fromFormValue(values[f.key] ?? "", f)])
    );
    startTransition(async () => {
      const result = await upsertRow(table, row.id, payload);
      if (result.error) {
        setError(result.error);
        return;
      }
      onSaved({ ...row, ...payload });
    });
  }

  function handleDelete() {
    if (!confirm("Delete this row? This can't be undone.")) return;
    startTransition(async () => {
      const result = await deleteRow(table, row.id);
      if (result.error) {
        setError(result.error);
        return;
      }
      onDeleted(row.id);
    });
  }

  return (
    <div style={cardStyle}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12 }}>
        {fields.map((field) => (
          <div key={field.key} style={field.type === "textarea" ? { gridColumn: "1 / -1" } : undefined}>
            <label style={labelStyle}>{field.label}</label>
            {field.type === "textarea" ? (
              <textarea
                rows={3}
                style={{ ...fieldStyle, resize: "vertical" }}
                value={values[field.key]}
                onChange={(e) => setValues((v) => ({ ...v, [field.key]: e.target.value }))}
              />
            ) : field.type === "select" ? (
              <select
                style={fieldStyle}
                value={values[field.key]}
                onChange={(e) => setValues((v) => ({ ...v, [field.key]: e.target.value }))}
              >
                {field.options?.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.type === "number" ? "number" : field.type === "color" ? "text" : "text"}
                style={fieldStyle}
                value={values[field.key]}
                onChange={(e) => setValues((v) => ({ ...v, [field.key]: e.target.value }))}
              />
            )}
          </div>
        ))}
      </div>
      {error && <p style={{ color: "#f87171", fontSize: 12.5, marginTop: 10 }}>{error}</p>}
      <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
        <button style={buttonStyle} disabled={pending} onClick={handleSave}>
          {pending ? "Saving…" : "Save"}
        </button>
        <button style={dangerButtonStyle} disabled={pending} onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}

export function TableEditor({
  table,
  fields,
  initialRows,
  defaultValues,
  reorderable = true,
}: {
  table: EditableTable;
  fields: FieldConfig[];
  initialRows: Row[];
  defaultValues: Row;
  reorderable?: boolean;
}) {
  const [rows, setRows] = useState<Row[]>(initialRows);
  const [, startTransition] = useTransition();

  function move(index: number, dir: -1 | 1) {
    const next = [...rows];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setRows(next);
    startTransition(() => {
      reorderRows(table, next.map((r) => r.id));
    });
  }

  function handleAdd() {
    startTransition(async () => {
      const result = await upsertRow(table, null, { ...defaultValues, order_index: rows.length });
      if (!result.error) {
        // Re-fetch is simplest here since we don't get the new row's id back from upsertRow.
        window.location.reload();
      }
    });
  }

  return (
    <div>
      {rows.map((row, i) => (
        <div key={row.id} style={{ position: "relative" }}>
          {reorderable && (
            <div style={{ position: "absolute", right: 20, top: 20, display: "flex", gap: 6, zIndex: 1 }}>
              <button style={ghostButtonStyle} onClick={() => move(i, -1)} disabled={i === 0}>
                ↑
              </button>
              <button style={ghostButtonStyle} onClick={() => move(i, 1)} disabled={i === rows.length - 1}>
                ↓
              </button>
            </div>
          )}
          <RowEditor
            table={table}
            row={row}
            fields={fields}
            onSaved={(updated) => setRows((rs) => rs.map((r) => (r.id === updated.id ? updated : r)))}
            onDeleted={(id) => setRows((rs) => rs.filter((r) => r.id !== id))}
          />
        </div>
      ))}
      <button style={buttonStyle} onClick={handleAdd}>
        + Add row
      </button>
    </div>
  );
}
