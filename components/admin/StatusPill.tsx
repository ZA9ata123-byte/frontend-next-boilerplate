"use client";

import React from "react";
import styled from "styled-components";

export default function StatusPill({ value }: { value: "active"|"draft"|"archived" }) {
  const map = {
    active:  { bc: "rgba(34,197,94,.18)", bd: "rgba(34,197,94,.35)", fg: "#16a34a", label: "مفعل" },
    draft:   { bc: "rgba(234,179,8,.18)", bd: "rgba(234,179,8,.35)", fg: "#ca8a04", label: "مسودة" },
    archived:{ bc: "rgba(148,163,184,.16)", bd: "rgba(148,163,184,.32)", fg: "#64748b", label: "مؤرشف" },
  }[value];

  return <Pill style={{ background: map.bc, borderColor: map.bd, color: map.fg }}>{map.label}</Pill>;
}

const Pill = styled.span`
  font-size:12px; padding:4px 8px; border-radius:999px; border:1px solid transparent; white-space:nowrap;
`;
