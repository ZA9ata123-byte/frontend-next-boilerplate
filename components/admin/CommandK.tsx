"use client";

import React, { useEffect, useRef, useState, JSX } from "react";
import styled from "styled-components";
import { useRouter } from "next/navigation";

const shortcuts = [
  { k: "منتج جديد", go: "/admin/products/new" },
  { k: "المنتجات", go: "/admin/products" },
  { k: "الطلبيات", go: "/admin/orders" },
  { k: "العملاء", go: "/admin/customers" },
  { k: "داشبورد", go: "/admin" },
];

const KBtn = styled.button`
  height: 28px; padding: 0 8px; border-radius: 8px; border:1px solid #334155;
  background:#0b1220; color:#93a3b8; cursor:pointer; font-size:12px;
`;

const Overlay = styled.div`
  position: fixed; inset: 0; background: rgba(2,6,23,.6); display:grid; place-items:center; z-index: 50;
`;

const Box = styled.div`
  width: min(640px, calc(100% - 24px)); background:#0b1220; border:1px solid #1f2937; border-radius: 14px; padding: 10px;
  input{ width:100%; background:#0b1220; border:1px solid #233047; border-radius:10px; padding:10px; color:#e5e7eb;}
  ul{ list-style:none; margin:8px 0 0; padding:0; max-height:320px; overflow:auto; }
  li{ padding:10px; border-radius:8px; color:#e5e7eb; cursor:pointer; }
  li:hover{ background:#0f172a; }
`;
const Empty = styled.li`color:#93a3b8;`;

export default function CommandK(): JSX.Element {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const router = useRouter();
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault(); setOpen(v => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Removed effect that resets q when open changes to avoid cascading renders

  const list = shortcuts.filter(s => s.k.includes(q.trim()));

return (
  <>
    <KBtn onClick={() => setOpen(true)} title="لوحة الأوامر (Ctrl/⌘ + K)">⌘K</KBtn>
    {open && (
      <Overlay onClick={(e) => { if (e.target === e.currentTarget) { setOpen(false); setQ(""); } }}>
        <Box ref={box} role="dialog" aria-label="لوحة الأوامر">
          <input autoFocus placeholder="ابحث أو اكتب أمرًا…" value={q} onChange={(e)=>setQ(e.target.value)} />
          <ul>
            {list.map((s, i) => (
              <li key={i} onClick={() => { setOpen(false); setQ(""); router.push(s.go); }}>{s.k}</li>
            ))}
            {list.length === 0 && <Empty>لا نتائج…</Empty>}
          </ul>
        </Box>
      </Overlay>
    )}
  </>
  );
}