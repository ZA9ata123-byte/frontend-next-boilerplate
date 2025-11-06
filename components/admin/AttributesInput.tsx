"use client";
import React from "react";

type Props = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
};

export default function AttributesInput({ label, value, onChange, hint }: Props) {
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={{ display: "block", fontWeight: 600, marginBottom: 6 }}>{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="أدخل القيم مفصولة بفواصل: أحمر,أزرق,أخضر"
        style={{
          width: "100%",
          padding: "10px 12px",
          borderRadius: 8,
          border: "1px solid #333",
          background: "transparent"
        }}
      />
      {hint ? <div style={{ opacity: 0.7, fontSize: 12, marginTop: 6 }}>{hint}</div> : null}
    </div>
  );
}
