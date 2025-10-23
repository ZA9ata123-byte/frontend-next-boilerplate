"use client";
import { useEffect, useState } from "react";
import { http } from "@/lib/http";

export default function AdminHome() {
  const [msg, setMsg] = useState("...");

  useEffect(() => {
    http.get("/admin/ping") // Endpoint تجريبي من Laravel
      .then((r) => setMsg(JSON.stringify(r.data)))
      .catch(() => setMsg("Unauthorized?"));
  }, []);

  return (
    <main className="p-6">
      <h2 className="text-xl font-bold">لوحة التحكم 👋</h2>
      <p className="text-gray-400 mt-2">{msg}</p>
    </main>
  );
}
