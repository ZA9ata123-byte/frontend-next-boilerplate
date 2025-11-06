"use client";

import React, { useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { Search, Filter, Trash2, Edit3, CheckCircle2, XCircle } from "lucide-react";
import StatusPill from "@/components/admin/StatusPill";

type Product = {
  id: number;
  name: string;
  sku?: string | null;
  price?: number | null;
  status?: "active" | "draft" | "archived";
  stock?: number | null;
  category?: string | null;
  image_url?: string | null;
  created_at?: string;
};

type ApiResp = {
  data: Product[];
  meta?: { current_page: number; per_page: number; total: number; last_page: number };
};

const PAGE_SIZE = 10;

export default function ProductsTable() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"" | "active" | "draft" | "archived">("");
  const [page, setPage] = useState(1);
  const [busy, setBusy] = useState(false);
  const [rows, setRows] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [last, setLast] = useState(1);

  const qs = useMemo(() => {
    const p = new URLSearchParams();
    p.set("page", String(page));
    p.set("per_page", String(PAGE_SIZE));
    if (q.trim()) p.set("q", q.trim());
    if (status) p.set("status", status);
    return p.toString();
  }, [page, q, status]);

  useEffect(() => {
    let dead = false;
    async function run() {
      setBusy(true);
      try {
        // بفضل next.config.ts كيتم rewrite لباك Laravel => /api/products
        const res = await fetch(`/api/products?${qs}`, { cache: "no-store" });
        if (!res.ok) throw new Error("fetch failed");
        const json: ApiResp = await res.json();
        if (dead) return;
        setRows(json.data ?? []);
        if (json.meta) {
          setTotal(json.meta.total);
          setLast(json.meta.last_page);
        } else {
          // لو الباك مرجعش meta
          setTotal(json.data?.length ?? 0);
          setLast(1);
        }
      } catch {
        // fallback خفيف
        if (!dead) {
          setRows([]);
          setTotal(0);
          setLast(1);
        }
      } finally {
        if (!dead) setBusy(false);
      }
    }
    run();
    return () => { dead = true; };
  }, [qs]);

  const onDelete = async (id: number) => {
    if (!confirm("متأكد من حذف هذا المنتج؟")) return;
    setBusy(true);
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("delete failed");
      // أنعش الصفحة الحالية
      const copy = rows.filter(r => r.id !== id);
      setRows(copy);
      setTotal(t => Math.max(0, t - 1));
    } finally {
      setBusy(false);
    }
  };

  const toggleStatus = async (p: Product) => {
    const next: Product["status"] =
      p.status === "active" ? "draft" : "active";
    setBusy(true);
    try {
      const res = await fetch(`/api/products/${p.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      if (!res.ok) throw new Error("patch failed");
      setRows(rows.map(r => r.id === p.id ? { ...r, status: next } : r));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Box>
      <Toolbar>
        <SearchWrap>
          <i><Search size={16} /></i>
          <input
            placeholder="ابحث بالاسم أو SKU…"
            value={q}
            onChange={(e) => { setPage(1); setQ(e.target.value); }}
          />
        </SearchWrap>

        <Filters>
          <i><Filter size={16} /></i>
          <select value={status} onChange={(e)=>{ setPage(1); setStatus(e.target.value as any); }}>
            <option value="">كل الحالات</option>
            <option value="active">مفعل</option>
            <option value="draft">مسودة</option>
            <option value="archived">مؤرشف</option>
          </select>
        </Filters>
      </Toolbar>

      <Table role="table">
        <thead>
          <tr>
            <th>المنتج</th>
            <th>SKU</th>
            <th>السعر</th>
            <th>المخزون</th>
            <th>الحالة</th>
            <th>إجراءات</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr><td colSpan={6} className="empty">{busy ? "جاري التحميل…" : "لا نتائج"}</td></tr>
          )}
          {rows.map(p => (
            <tr key={p.id}>
              <td>
                <ProdCell>
                  <Img>{p.image_url ? <img src={p.image_url} alt={p.name} /> : <span />}</Img>
                  <div>
                    <b>{p.name}</b>
                    {p.category && <small>{p.category}</small>}
                  </div>
                </ProdCell>
              </td>
              <td>{p.sku ?? "-"}</td>
              <td>{p.price != null ? new Intl.NumberFormat("ar-MA", { style: "currency", currency: "MAD" }).format(p.price) : "-"}</td>
              <td>{p.stock ?? 0}</td>
              <td><StatusPill value={(p.status ?? "draft")} /></td>
              <td>
                <RowActions>
                  <button title="تبديل الحالة" onClick={()=>toggleStatus(p)}>
                    {p.status === "active" ? <XCircle size={16}/> : <CheckCircle2 size={16}/>}
                  </button>
                  <a title="تعديل" href={`/admin/products/${p.id}/edit`}><Edit3 size={16} /></a>
                  <button title="حذف" onClick={()=>onDelete(p.id)}><Trash2 size={16} /></button>
                </RowActions>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Pager>
        <span>المجموع: {total}</span>
        <div>
          <button disabled={page<=1} onClick={()=>setPage(p=>Math.max(1,p-1))}>السابق</button>
          <b>{page}</b>
          <button disabled={page>=last} onClick={()=>setPage(p=>Math.min(last,p+1))}>التالي</button>
        </div>
      </Pager>
    </Box>
  );
}

/* ============ styles ============ */
const Box = styled.div`display:grid; gap:10px;`;
const Toolbar = styled.div`
  display:flex; gap:10px; align-items:center; justify-content:space-between;
  @media (max-width: 900px){ flex-direction:column; align-items:stretch; }
`;
const SearchWrap = styled.label`
  display:flex; align-items:center; gap:8px; min-width:260px;
  border:1px solid ${({theme})=>theme.border}; border-radius:10px; padding:6px 10px;
  background:${({theme})=>theme.bgSoft};
  i{ color:${({theme})=>theme.textSoft}; }
  input{ flex:1; background:transparent; border:none; outline:none; color:${({theme})=>theme.text}; }
`;
const Filters = styled.div`
  display:flex; align-items:center; gap:8px;
  border:1px solid ${({theme})=>theme.border}; border-radius:10px; padding:6px 10px;
  background:${({theme})=>theme.bgSoft};
  i{ color:${({theme})=>theme.textSoft}; }
  select{
    background:transparent; border:none; outline:none; color:${({theme})=>theme.text};
  }
`;
const Table = styled.table`
  width:100%; border-collapse:separate; border-spacing:0 8px;
  th{ text-align:start; font-weight:600; color:${({theme})=>theme.textSoft}; padding:6px 10px; }
  td{ background:${({theme})=>theme.cardBgGrad}; border:1px solid ${({theme})=>theme.border};
      border-left:none; border-right:none; padding:10px; color:${({theme})=>theme.text}; }
  tbody tr td:first-child{ border-radius:12px 0 0 12px; border-left:1px solid ${({theme})=>theme.border}; }
  tbody tr td:last-child{ border-radius:0 12px 12px 0; border-right:1px solid ${({theme})=>theme.border}; }
  .empty{ text-align:center; padding:30px; color:${({theme})=>theme.textSoft}; background:transparent; border:none; }
`;
const ProdCell = styled.div` display:flex; align-items:center; gap:10px; b{display:block;} small{color:${({theme})=>theme.textSoft};} `;
const Img = styled.div`
  width:40px; height:40px; border-radius:10px; overflow:hidden; background:rgba(148,163,184,.12); border:1px solid ${({theme})=>theme.border};
  img{ width:100%; height:100%; object-fit:cover; display:block; }
`;
const RowActions = styled.div`
  display:flex; gap:8px; align-items:center;
  a,button{ display:grid; place-items:center; width:30px; height:30px; border-radius:8px;
    border:1px solid ${({theme})=>theme.border}; background:${({theme})=>theme.bgSoft}; color:${({theme})=>theme.text};
    text-decoration:none; cursor:pointer;
  }
`;
const Pager = styled.div`
  display:flex; align-items:center; justify-content:space-between; color:${({theme})=>theme.textSoft};
  div{ display:flex; align-items:center; gap:8px; }
  button{ height:30px; padding:0 10px; border-radius:8px; border:1px solid ${({theme})=>theme.border};
    background:${({theme})=>theme.bgSoft}; color:${({theme})=>theme.text}; cursor:pointer;
    &:disabled{ opacity:.5; cursor:not-allowed; }
  }
`;
