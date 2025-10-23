"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { setAccessToken } from "@/lib/http";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(""); setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      if (!res.ok) throw new Error("بيانات غير صحيحة");
      const data = await res.json(); // { accessToken, refreshToken, user }
      setAccessToken(data.accessToken);
      await fetch("/api/auth/session", {
        method: "POST",
        body: JSON.stringify({ refreshToken: data.refreshToken })
      });
      router.replace("/admin");
    } catch (e: unknown) {
  if (e instanceof Error) {
    setErr(e.message || "فشل تسجيل الدخول");
  } else {
    setErr("فشل تسجيل الدخول");
  }
}

  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <form onSubmit={onSubmit} className="w-full max-w-sm bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
        <h1 className="text-xl font-bold mb-4">دخول الأدمين</h1>
        <input className="w-full mb-3 rounded-xl bg-black border border-zinc-800 p-2" placeholder="Email"
          value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" className="w-full mb-3 rounded-xl bg-black border border-zinc-800 p-2" placeholder="Password"
          value={password} onChange={e=>setPassword(e.target.value)} />
        <button disabled={loading} className="w-full mt-1 rounded-xl bg-blue-600 p-2 font-semibold">
          {loading ? "كيحاول..." : "دخول"}
        </button>
        {err && <div className="text-red-400 text-sm mt-2">{err}</div>}
      </form>
    </main>
  );
}
