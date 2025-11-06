"use client";

import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { http } from "@/lib/http";
import { useRouter } from "next/navigation";

const Wrapper = styled.div`
  max-width: 880px;
  margin: 0 auto;
  background: ${({ theme }) => theme.card || "#0f172a"};
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 14px;
  padding: 22px;
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 14px;
  margin-bottom: 14px;

  label { opacity: 0.8; font-size: 14px; }
  input, select, textarea {
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 10px;
    padding: 10px 12px;
    color: inherit;
  }
  textarea { min-height: 120px; resize: vertical; }
`;

const Actions = styled.div`
  display: flex; gap: 10px; justify-content: flex-end; margin-top: 16px;
  button {
    border: 0; border-radius: 10px; padding: 10px 14px; cursor: pointer;
  }
  .primary { background: #2563eb; color: #fff; }
  .ghost { background: transparent; border: 1px solid rgba(255,255,255,0.15); }
`;

const ImgPreview = styled.img`
  width: 90px; height: 90px; object-fit: cover; border-radius: 10px; background:#111;
  border: 1px solid rgba(255,255,255,0.1);
`;

const PLACEHOLDER =
  "https://cdn.shopify.com/s/files/1/0533/2089/files/placeholder-image.png?v=1681312732";

export type ProductPayload = {
  name: string;
  description?: string;
  price?: number | null;
  status?: "active" | "draft";
  image_url?: string | null;
};

type Props = {
  /** إذا كان عندنا id كنستعملو المود لتحديث */
  mode: "create" | "edit";
  id?: string | number;
  initialData?: Partial<ProductPayload>;
};

export default function ProductForm({ mode, id, initialData }: Props) {
  const router = useRouter();
  const [values, setValues] = useState<ProductPayload>({
    name: initialData?.name || "",
    description: initialData?.description || "",
    price: typeof initialData?.price === "number"
      ? initialData!.price
      : initialData?.price
      ? Number(initialData!.price)
      : 0,
    status: (initialData?.status as any) || "active",
    image_url: initialData?.image_url || "",
  });
  const [submitting, setSubmitting] = useState(false);
  const imgSrc =
    values.image_url && values.image_url.trim() !== "" ? values.image_url : PLACEHOLDER;

  const onChange = (k: keyof ProductPayload) => (e: any) => {
    const v = k === "price" ? Number(e.target.value) : e.target.value;
    setValues((s) => ({ ...s, [k]: v }));
  };

  const onSubmit = async () => {
    try {
      setSubmitting(true);
      if (mode === "create") {
        await http.post("/products", values);
      } else {
        await http.put(`/products/${id}`, values);
      }
      router.push("/admin/products");
    } catch (e) {
      alert("وقع خطأ فالحفظ. راجع القيم أو الواجهة الخلفية.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Wrapper>
      <Row>
        <label>اسم المنتج</label>
        <input value={values.name} onChange={onChange("name")} placeholder="Premium Hoodie" />
      </Row>

      <Row>
        <label>الوصف</label>
        <textarea value={values.description} onChange={onChange("description")} />
      </Row>

      <Row>
        <label>الثمن</label>
        <input type="number" step="0.01" value={values.price ?? 0} onChange={onChange("price")} />
      </Row>

      <Row>
        <label>الحالة</label>
        <select value={values.status} onChange={onChange("status")}>
          <option value="active">active</option>
          <option value="draft">draft</option>
        </select>
      </Row>

      <Row>
        <label>رابط الصورة</label>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <input
            value={values.image_url || ""}
            onChange={onChange("image_url")}
            placeholder="https://..."
          />
          <ImgPreview
            src={imgSrc}
            alt="preview"
            onError={(e) => ((e.target as HTMLImageElement).src = PLACEHOLDER)}
          />
        </div>
      </Row>

      <Actions>
        <button className="ghost" type="button" onClick={() => history.back()}>
          إلغاء
        </button>
        <button className="primary" type="button" disabled={submitting} onClick={onSubmit}>
          {submitting ? "جارِ الحفظ..." : mode === "create" ? "إضافة المنتج" : "تحديث المنتج"}
        </button>
      </Actions>
    </Wrapper>
  );
}
