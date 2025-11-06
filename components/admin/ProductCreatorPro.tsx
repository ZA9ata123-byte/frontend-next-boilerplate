import { http } from "@/lib/http";
import React from "react";

export default function ProductCreatorPro() {
  async function save() {
    try {
      const payload = JSON.parse(localStorage.getItem("new_product_draft_v2") || "{}");

      // بدلنا المسار باش يمشي مباشرة للباك إما عبر env أو fallback localhost
      const backend = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      await http.post(`${backend}/api/products`, payload);

      localStorage.removeItem("new_product_draft_v2");
      alert("🚀 تم الحفظ بنجاح");
      window.location.href = "/admin/products";
    } catch (error) {
      console.error("❌ فشل الإرسال:", error);
      alert("⚠️ فشل الحفظ. راجع الواجهة الخلفية أو التوكن.");
    }
  }

  return (
    <button onClick={save} className="btn btn-primary">
      حفظ المنتج
    </button>
  );
}
