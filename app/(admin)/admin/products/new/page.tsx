"use client";

import React, { useMemo, useState } from "react";
import styled from "styled-components";
import { Loader2, Upload, Plus, Trash2 } from "lucide-react";
import ImagePicker from "@/components/admin/uploader/ImagePicker";
import { useRouter } from "next/navigation";

type VariantRow = { id: string; name: string; sku?: string; price?: number | ""; stock?: number | "" };

export default function NewProductPage() {
  const router = useRouter();

  // الحقول
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [sku, setSku] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [stock, setStock] = useState<number | "">("");
  const [status, setStatus] = useState<"active" | "draft">("active");
  const [category, setCategory] = useState("");
  const [cover, setCover] = useState<File | null>(null);
  const [gallery, setGallery] = useState<File[]>([]);
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDesc, setMetaDesc] = useState("");
  const [variants, setVariants] = useState<VariantRow[]>([]);

  const [busy, setBusy] = useState(false);
  const valid = useMemo(() => name.trim().length >= 2, [name]);

  const addVariant = () => setVariants(v => [...v, { id: crypto.randomUUID(), name: "" }]);
  const removeVariant = (id: string) => setVariants(v => v.filter(r => r.id !== id));
  const updateVariant = (id: string, patch: Partial<VariantRow>) =>
    setVariants(v => v.map(r => (r.id === id ? { ...r, ...patch } : r)));

  const onSubmit = async () => {
    if (!valid) return alert("الاسم مطلوب على الأقل بحرفين.");
    setBusy(true);
    try {
      // FormData لإرسال الملفات
      const fd = new FormData();
      fd.append("name", name.trim());
      if (slug.trim()) fd.append("slug", slug.trim());
      if (description.trim()) fd.append("description", description.trim());
      if (sku.trim()) fd.append("sku", sku.trim());
      if (price !== "" && !Number.isNaN(Number(price))) fd.append("price", String(price));
      if (stock !== "" && !Number.isNaN(Number(stock))) fd.append("stock", String(stock));
      fd.append("status", status);
      if (category.trim()) fd.append("category", category.trim());
      if (metaTitle.trim()) fd.append("meta_title", metaTitle.trim());
      if (metaDesc.trim()) fd.append("meta_description", metaDesc.trim());

      if (cover) fd.append("image", cover);
      gallery.forEach((f, i) => fd.append(`gallery[${i}]`, f));

      if (variants.length) {
        variants.forEach((v, i) => {
          fd.append(`variants[${i}][name]`, v.name || "");
          if (v.sku) fd.append(`variants[${i}][sku]`, v.sku);
          if (v.price !== "" && v.price != null) fd.append(`variants[${i}][price]`, String(v.price));
          if (v.stock !== "" && v.stock != null) fd.append(`variants[${i}][stock]`, String(v.stock));
        });
      }

      const res = await fetch("/api/products", { method: "POST", body: fd });
      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(`فشل الإضافة (${res.status}) ${txt}`);
      }

      // رجوع مع فلاش نجاح
      router.push("/admin/products?created=1");
      router.refresh();
    } catch (e: any) {
      alert(e?.message || "حدث خطأ أثناء الإضافة");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Wrap>
      <Top>
        <h1>منتج جديد</h1>
        <Right>
          <button className="ghost" onClick={() => router.push("/admin/products")} disabled={busy}>إلغاء</button>
          <button className="primary" onClick={onSubmit} disabled={!valid || busy} title={!valid ? "أدخل اسم المنتج" : "حفظ"}>
            {busy ? <Loader2 className="spin" size={16} /> : <Upload size={16} />}
            <span>حفظ</span>
          </button>
        </Right>
      </Top>

      <Grid>
        {/* العمود الأيسر */}
        <Card>
          <Field>
            <label>الاسم *</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="مثال: جلابة كريب كوريا…" />
          </Field>

          <Row2>
            <Field>
              <label>Slug</label>
              <input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="jalaba-korea-crepe" />
            </Field>
            <Field>
              <label>التصنيف</label>
              <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Jellaba" />
            </Field>
          </Row2>

          <Field>
            <label>الوصف</label>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={6} placeholder="وصف مفصل للمنتج…" />
          </Field>

          <Row3>
            <Field>
              <label>السعر</label>
              <input
                type="number" min={0} placeholder="0"
                value={price}
                onChange={(e) => setPrice(e.target.value === "" ? "" : Number(e.target.value))}
              />
            </Field>
            <Field>
              <label>SKU</label>
              <input value={sku} onChange={(e) => setSku(e.target.value)} placeholder="ROD-123" />
            </Field>
            <Field>
              <label>المخزون</label>
              <input
                type="number" min={0} placeholder="0"
                value={stock}
                onChange={(e) => setStock(e.target.value === "" ? "" : Number(e.target.value))}
              />
            </Field>
          </Row3>

          <Row2>
            <Field>
              <label>الحالة</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as any)}>
                <option value="active">مفعل</option>
                <option value="draft">مسودة</option>
              </select>
            </Field>
          </Row2>

          {/* المتغيرات */}
          <BlockHead>
            <h3>المتغيرات (اختياري)</h3>
            <button className="ghost small" onClick={addVariant}><Plus size={16} /> إضافة متغير</button>
          </BlockHead>
          {variants.length === 0 && <Hint>لا توجد متغيرات. يمكنك إضافة ألوان/مقاسات…</Hint>}
          {variants.map(v => (
            <VariantRow key={v.id}>
              <input placeholder="الاسم (مثل: أحمر / M)" value={v.name} onChange={(e)=>updateVariant(v.id,{name:e.target.value})} />
              <input placeholder="SKU" value={v.sku || ""} onChange={(e)=>updateVariant(v.id,{sku:e.target.value})} />
              <input type="number" min={0} placeholder="السعر" value={v.price ?? ""} onChange={(e)=>updateVariant(v.id,{price: e.target.value===""?"":Number(e.target.value)})} />
              <input type="number" min={0} placeholder="المخزون" value={v.stock ?? ""} onChange={(e)=>updateVariant(v.id,{stock: e.target.value===""?"":Number(e.target.value)})} />
              <button className="danger" onClick={()=>removeVariant(v.id)} title="حذف المتغير"><Trash2 size={16} /></button>
            </VariantRow>
          ))}

        </Card>

        {/* العمود الأيمن */}
        <Side>
          <Card>
            <h3>صورة الغلاف</h3>
            <ImagePicker multiple={false} files={cover ? [cover] : []} onChange={(files) => setCover(files[0] ?? null)} />
          </Card>

          <Card>
            <h3>معرض الصور</h3>
            <ImagePicker multiple files={gallery} onChange={setGallery} />
          </Card>

          <Card>
            <h3>SEO</h3>
            <Field>
              <label>Meta Title</label>
              <input value={metaTitle} onChange={(e) => setMetaTitle(e.target.value)} />
            </Field>
            <Field>
              <label>Meta Description</label>
              <Textarea rows={3} value={metaDesc} onChange={(e) => setMetaDesc(e.target.value)} />
            </Field>
          </Card>
        </Side>
      </Grid>
    </Wrap>
  );
}

/* ========== styles ========== */
const Wrap = styled.div`display:grid; gap:14px;`;
const Top = styled.div`
  display:flex; align-items:center; justify-content:space-between;
  h1{ margin:0; font-size:20px; color:${({theme})=>theme.text}; }
`;
const Right = styled.div`
  display:flex; gap:8px; align-items:center;
  .ghost{ height:36px; padding:0 12px; border-radius:10px; background:transparent; border:1px solid ${({theme})=>theme.border}; color:${({theme})=>theme.text}; }
  .primary{ display:inline-flex; gap:6px; align-items:center; height:36px; padding:0 12px; border-radius:10px; border:1px solid ${({theme})=>theme.border}; background:${({theme})=>theme.bgSoft}; color:${({theme})=>theme.text}; }
  .spin{ animation:spin .8s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg);} }
`;
const Grid = styled.div`
  display:grid; grid-template-columns: 1.2fr .8fr; gap:16px;
  @media (max-width: 1100px){ grid-template-columns: 1fr; }
`;
const Card = styled.div`
  background:${({theme})=>theme.cardBgGrad};
  border:1px solid ${({theme})=>theme.border};
  border-radius:16px; padding:14px; display:grid; gap:12px;
  h3{ margin:0 0 4px; color:${({theme})=>theme.text}; }
`;
const Side = styled.div`display:grid; gap:16px;`;
const Field = styled.label`
  display:grid; gap:6px; color:${({theme})=>theme.text};
  input, select, textarea{
    background:${({theme})=>theme.bgSoft};
    color:${({theme})=>theme.text};
    border:1px solid ${({theme})=>theme.border};
    border-radius:10px; padding:8px 10px; outline:none;
  }
`;
const Textarea = styled.textarea`
  background:${({theme})=>theme.bgSoft};
  color:${({theme})=>theme.text};
  border:1px solid ${({theme})=>theme.border};
  border-radius:10px; padding:8px 10px; outline:none; resize:vertical;
`;
const Row2 = styled.div`display:grid; grid-template-columns:1fr 1fr; gap:10px; @media (max-width: 700px){ grid-template-columns: 1fr; }`;
const Row3 = styled.div`display:grid; grid-template-columns:1fr 1fr 1fr; gap:10px; @media (max-width: 900px){ grid-template-columns:1fr 1fr; } @media (max-width: 600px){ grid-template-columns:1fr; }`;
const BlockHead = styled.div`
  display:flex; align-items:center; justify-content:space-between; h3{margin:0;}
  .ghost.small{ height:32px; padding:0 10px; border-radius:10px; border:1px solid ${({theme})=>theme.border}; background:${({theme})=>theme.bgSoft}; color:${({theme})=>theme.text}; display:flex; gap:6px; align-items:center; }
`;
const Hint = styled.div` color:${({theme})=>theme.textSoft}; background:transparent; border:1px dashed ${({theme})=>theme.border}; padding:10px; border-radius:10px; `;
const VariantRow = styled.div`
  display:grid; grid-template-columns: 1.2fr .8fr .6fr .6fr auto; gap:8px; align-items:center;
  input{ background:${({theme})=>theme.bgSoft}; color:${({theme})=>theme.text}; border:1px solid ${({theme})=>theme.border}; border-radius:10px; padding:8px 10px; }
  .danger{
    display:grid; place-items:center; width:34px; height:34px; border-radius:10px; border:1px solid rgba(239,68,68,.35);
    background:rgba(239,68,68,.08); color:#ef4444; cursor:pointer;
  }
  @media (max-width: 900px){ grid-template-columns: 1fr 1fr; }
`;
