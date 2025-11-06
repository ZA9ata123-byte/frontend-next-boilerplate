"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

/**
 * يتحقق من جلسة الأدمن عبر استعلام سريع.
 * غيّر ENDPOINT حسب باك إندك:
 *  - لو عندك Sanctum: /api/user
 *  - لو JWT/جلسة مخصصة: /api/auth/me
 */
const ME_ENDPOINT = "/api/auth/me"; // بدّلها لـ "/api/user" إذا كنت كاتستعمل Sanctum

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [state, setState] = useState<"loading" | "ok" | "nope">("loading");

  useEffect(() => {
    let dead = false;
    (async () => {
      try {
        const res = await fetch(ME_ENDPOINT, {
          credentials: "include",        // 👈 مهم باش يرجع حالته بالكوكي
          headers: { Accept: "application/json" },
          cache: "no-store",
        });
        if (!res.ok) throw new Error("unauth");
        // ممكن تتحقق من is_admin هنا:
        // const me = await res.json();
        // if (!me?.is_admin) throw new Error("forbidden");
        if (!dead) setState("ok");
      } catch {
        if (!dead) setState("nope");
      }
    })();
    return () => { dead = true; };
  }, [pathname]);

  useEffect(() => {
    if (state === "nope") {
      router.replace("/admin/login");
    }
  }, [state, router]);

  if (state !== "ok") {
    // ممكن تخلي سكلتون بسيط
    return <div style={{ padding: 16 }}>جارِ التحقق…</div>;
  }

  return <>{children}</>;
}
