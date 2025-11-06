'use client';

import React, { useState } from 'react';
import { http } from '@/lib/http';

type Variant = {
  sku: string;
  price: number;
  stock: number;
  image_url?: string;
  attributes: Record<string, string>;
};

type Attribute = {
  name: string;
  options: string[];
};

export default function ProductCreator() {
  const [type, setType] = useState<'simple' | 'variable'>('simple');
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [price, setPrice] = useState<number>(0);
  const [sku, setSku] = useState('');
  const [stock, setStock] = useState<number>(0);
  const [attributes, setAttributes] = useState<Attribute[]>([]);
  const [variants, setVariants] = useState<Variant[]>([]);

  const handleAddAttribute = () => {
    setAttributes([...attributes, { name: '', options: [''] }]);
  };

  const handleAttributeChange = (idx: number, key: 'name' | 'options', value: any) => {
    const attrs = [...attributes];
    if (key === 'name') attrs[idx].name = value;
    else attrs[idx].options = value.split(',').map(s => s.trim());
    setAttributes(attrs);
  };

  const handleAddVariant = () => {
    setVariants([...variants, { sku: '', price: 0, stock:0, image_url:'', attributes: {} }]);
  };

  const handleVariantChange = (idx: number, key: keyof Variant, value: any) => {
    const vars = [...variants];
    (vars[idx] as any)[key] = value;
    setVariants(vars);
  };

  const handleVariantAttrChange = (vidx: number, attrName: string, value: string) => {
    const vars = [...variants];
    vars[vidx].attributes[attrName] = value;
    setVariants(vars);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: any = {
      type,
      name,
      slug,
      status: 'active'
    };

    if (type === 'simple') {
      payload.price = price;
      payload.sku = sku;
      payload.stock = stock;
    } else {
      payload.attributes = attributes.reduce<Record<string, any>>((acc, a) => {
        acc[a.name] = { name: a.name, options: a.options };
        return acc;
      }, {});
      payload.variants = variants.map(v => ({
        sku: v.sku,
        price: v.price,
        stock: v.stock,
        image_url: v.image_url || undefined,
        attributes: v.attributes
      }));
    }

    try {
      const res = await http.post('/products', payload);
      alert('🚀 تم الإضافة بنجاح: ID=' + res.data.data.id);
      // إعادة ضبط
      setName(''); setSlug(''); setPrice(0); setSku(''); setStock(0);
      setAttributes([]); setVariants([]);
    } catch(error: any) {
      console.error('❌ فشل الحفظ:', error.response?.data || error.message);
      alert('⚠️ فشل الحفظ: ' + (error.response?.data.message || error.message));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label>نوع المنتج:</label>
        <select value={type} onChange={e => setType(e.target.value as any)}>
          <option value="simple">عادي (Simple)</option>
          <option value="variable">متغيّر (Variable)</option>
        </select>
      </div>

      <div>
        <label>الاسم:</label>
        <input type="text" value={name} onChange={e=>setName(e.target.value)} required />
      </div>
      <div>
        <label>الرابط (Slug):</label>
        <input type="text" value={slug} onChange={e=>setSlug(e.target.value)} required />
      </div>

      {type === 'simple' && (
        <>
          <div>
            <label>السعر:</label>
            <input type="number" value={price} onChange={e=>setPrice(Number(e.target.value))} required />
          </div>
          <div>
            <label>SKU:</label>
            <input type="text" value={sku} onChange={e=>setSku(e.target.value)} required />
          </div>
          <div>
            <label>المخزون:</label>
            <input type="number" value={stock} onChange={e=>setStock(Number(e.target.value))} />
          </div>
        </>
      )}

      {type === 'variable' && (
        <>
          <div>
            <button type="button" onClick={handleAddAttribute}>إضافة خاصّية</button>
          </div>
          {attributes.map((attr, idx) => (
            <div key={idx}>
              <input type="text" placeholder="اسم الخاصّية – مثلا color" value={attr.name}
                onChange={e=>handleAttributeChange(idx, 'name', e.target.value)} required />
              <input type="text" placeholder="خيارات – مفصولة بفاصلة، مثلا: ذهبي,لؤلؤي"
                value={attr.options.join(',')} onChange={e=>handleAttributeChange(idx, 'options', e.target.value)} required />
            </div>
          ))}

          <div>
            <button type="button" onClick={handleAddVariant}>إضافة متغيّر</button>
          </div>
          {variants.map((v, vidx) => (
            <div key={vidx}>
              <input type="text" placeholder="SKU" value={v.sku}
                onChange={e=>handleVariantChange(vidx, 'sku', e.target.value)} required />
              <input type="number" placeholder="السعر" value={v.price}
                onChange={e=>handleVariantChange(vidx, 'price', Number(e.target.value))} required />
              <input type="number" placeholder="المخزون" value={v.stock}
                onChange={e=>handleVariantChange(vidx, 'stock', Number(e.target.value))} />
              <input type="text" placeholder="رابط الصورة"
                value={v.image_url} onChange={e=>handleVariantChange(vidx, 'image_url', e.target.value)} />
              {attributes.map((attr, aidx) => (
                <input key={aidx} type="text" placeholder={`قيمة ${attr.name}`}
                  value={v.attributes[attr.name] ?? ''}
                  onChange={e=>handleVariantAttrChange(vidx, attr.name, e.target.value)} required />
              ))}
            </div>
          ))}
        </>
      )}

      <div>
        <button type="submit">حفظ المنتج</button>
      </div>
    </form>
  );
}
