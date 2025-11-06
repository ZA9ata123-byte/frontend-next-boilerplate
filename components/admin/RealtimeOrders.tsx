"use client";

import React, { useEffect, useState } from "react";
import styled from "styled-components";

type MiniOrder = { id: number; name: string; total: number; at: string };

export default function RealtimeOrders() {
  const [items, setItems] = useState<MiniOrder[]>([]);

  useEffect(() => {
    const src = new EventSource("/api/admin/events"); // راوت نعملوه تحت
    src.onmessage = (e) => {
      try {
        const ev = JSON.parse(e.data) as MiniOrder;
        setItems(prev => [ev, ...prev].slice(0, 10));
      } catch {}
    };
    return () => src.close();
  }, []);

  return (
    <Box>
      <h3>طلبيات حية</h3>
      <ul>
        {items.map(o => (
          <li key={o.id}>
            <b>#{o.id}</b> — {o.name}
            <span>{new Intl.NumberFormat("ar-MA",{style:"currency",currency:"MAD",maximumFractionDigits:0}).format(o.total)}</span>
            <time>{new Date(o.at).toLocaleTimeString()}</time>
          </li>
        ))}
        {items.length===0 && <Empty>… في انتظار أول طلبية</Empty>}
      </ul>
    </Box>
  );
}
const Box = styled.div`
  background: linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.03));
  border: 1px solid rgba(148,163,184,.18);
  border-radius: 18px; padding:12px;
  h3{ margin:4px 0 8px; color:#e5e7eb; }
  ul{ list-style:none; margin:0; padding:0; }
  li{ display:grid; grid-template-columns: 1fr auto auto; align-items:center; gap:10px; padding:8px 6px; border-bottom:1px solid #1f2937; }
  span{ color:#93c5fd; }
  time{ color:#93a3b8; font-size:12px; }
`;
const Empty = styled.div`color:#93a3b8; padding:8px;`;
