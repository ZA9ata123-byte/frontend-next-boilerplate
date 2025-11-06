"use client";

import React, { useEffect, useState } from "react";
import ProductForm, { ProductPayload } from "@/components/admin/ProductForm";
import { useParams } from "next/navigation";
import { http } from "@/lib/http";

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const [initial, setInitial] = useState<Partial<ProductPayload> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await http.get(`/products/${id}`);
        const p = res.data?.data ?? res.data ?? null;
        setInitial({
          name: p?.name ?? "",
          description: p?.description ?? "",
          price: p?.price ?? 0,
          status: p?.status ?? "active",
          image_url: p?.image_url ?? p?.image ?? "",
        });
      } catch {
        setError("تعذر تحميل المنتج");
      }
    })();
  }, [id]);

  if (error) return <p style={{ color: "red", padding: "1.5rem" }}>{error}</p>;
  if (!initial) return <p style={{ padding: "1.5rem" }}>جارِ التحميل...</p>;

  return (
    <div style={{ padding: "1.5rem" }}>
      <h2 style={{ marginBottom: "1rem" }}>تحديث المنتج #{id}</h2>
      <ProductForm mode="edit" id={id} initialData={initial} />
    </div>
  );
}
