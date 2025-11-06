// frontend-next-boilerplate/app/(public)/admin/login/page.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import gsap from "gsap";
import http, { API_BASE } from "@/lib/http";
import { useRouter } from "next/navigation";

export default function AdminLoginPage(): React.JSX.Element {
  const router = useRouter();

  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const cardRef = useRef<HTMLDivElement | null>(null);
  const welcomeRef = useRef<HTMLDivElement | null>(null);

  // GSAP: دخول ناعم + blur + scale
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { duration: 0.7, ease: "power3.out" } });
    tl.fromTo(
      welcomeRef.current,
      { y: -20, opacity: 0, filter: "blur(8px)" },
      { y: 0, opacity: 1, filter: "blur(0px)" }
    ).fromTo(
      cardRef.current,
      { opacity: 0, scale: 0.94, filter: "blur(10px)" },
      { opacity: 1, scale: 1, filter: "blur(0px)" },
      "-=0.35"
    );
  }, []);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      // توكن فلو: ماشي كوكيز → ما كاين لا CSRF لا withCredentials
      const res = await http.post("/login", { email, password });
      // نتوقع response فيه access_token و user
      const token = res.data?.access_token;
      if (!token) throw new Error("Missing token in response");

      // خزّن التوكن و فعّل Authorization
      localStorage.setItem("access_token", token);

      // تحديث فوري للهيدر فهاد الصفحة
      http.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      // اختياري: تأكيد سريع قبل الريدايركت
      try {
        await http.get("/user");
      } catch { /* ماشي لازم */ }

      // ريدايركت للوحة
      router.push("/admin");
    } catch (e: any) {
      console.error("Login error:", e?.response || e);
      const msg =
        e?.response?.status === 401
          ? "بيانات الدخول غير صحيحة."
          : e?.response?.status === 404
          ? "مسار API غير موجود (404)."
          : e?.message || "تعذّر تسجيل الدخول.";
      setErr(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Wrap>
      <Grid>
        <Welcome ref={welcomeRef}>
          <Badge>نترحّب بك</Badge>
          <h2>مرحباً بك 👋</h2>
          <p>سجّل دخولك لإدارة المنتجات والطلبات والعملاء بسهولة وبأمان.</p>
          <SmallMuter>API: {API_BASE}/api/login</SmallMuter>
        </Welcome>

        <Card ref={cardRef}>
          <Logo>ecom<span>pilot</span></Logo>

          <form onSubmit={handleLogin}>
            <Label>البريد الإلكتروني</Label>
            <Field>
              <i><Mail size={16} /></i>
              <input
                type="email"
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="username"
              />
            </Field>

            <Label>كلمة المرور</Label>
            <Field>
              <i><Lock size={16} /></i>
              <input
                type={showPw ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
              <PwToggle
                type="button"
                aria-label="إظهار/إخفاء كلمة المرور"
                onClick={() => setShowPw((v) => !v)}
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </PwToggle>
            </Field>

            {err && <Alert>{err}</Alert>}

            <Button type="submit" disabled={loading}>
              {loading ? "جارٍ الدخول..." : "تسجيل الدخول"}
            </Button>

            <Note>
              يتم الاعتماد على <b>Bearer Token</b> عبر <code>Authorization</code> — لا حاجة لـ CSRF.
            </Note>
          </form>
        </Card>
      </Grid>
    </Wrap>
  );
}

/* ================== styled ================== */

const Wrap = styled.main`
  min-height: 100dvh;
  background: radial-gradient(1000px 600px at 20% -10%, #12203a 0%, transparent 60%) ,
              radial-gradient(900px 600px at 120% 120%, #0d1323 0%, transparent 60%),
              #0b1220;
  display: grid; place-items: center;
  padding: 32px 16px;
`;

const Grid = styled.div`
  width: min(1080px, 100%);
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 20px;
  @media (max-width: 980px){ grid-template-columns: 1fr; }
`;

const Welcome = styled.div`
  background: linear-gradient(135deg, #1f3b73 0%, #1a2f57 40%, #14324b 100%);
  border: 1px solid rgba(148,163,184,.18);
  border-radius: 18px;
  color: #e5e7eb;
  padding: 22px 22px 26px;
  h2{ margin: 4px 0 8px; font-size: 24px; }
  p{ margin: 0; color:#cbd5e1; }
`;

const Badge = styled.span`
  display:inline-block; padding:6px 10px; border-radius:999px;
  background: rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.15);
  font-size: 12px; color:#e5e7eb;
`;

const SmallMuter = styled.div`
  margin-top: 10px; font-size: 12px; color:#9fb3c9;
  user-select:text;
`;

const Card = styled.div`
  background: rgba(255,255,255,.04);
  border: 1px solid rgba(148,163,184,.18);
  border-radius: 16px;
  padding: 22px;
  backdrop-filter: blur(6px);
`;

const Logo = styled.h3`
  margin: 0 0 14px; color:#f8fafc; letter-spacing:.3px;
  span{ color:#60a5fa; }
`;

const Label = styled.label`
  display:block; margin: 12px 0 6px; color:#cbd5e1; font-size: 13px;
`;

const Field = styled.div`
  position: relative;
  display:grid; grid-template-columns: 24px 1fr 28px; align-items:center; gap:8px;
  background:#0b1220; border:1px solid #1f2937; border-radius: 12px; padding:8px 10px;
  input{ border:none; outline:none; background:transparent; color:#e5e7eb; font-size:14px; }
  i{ display:grid; place-items:center; color:#9fb3c9; }
`;

const PwToggle = styled.button`
  width:24px; height:24px; display:grid; place-items:center;
  border:none; border-radius:8px; background:#0f172a; color:#e5e7eb; cursor:pointer;
  &:hover{ background:#111827; }
`;

const Button = styled.button`
  width:100%; margin-top:14px; height:44px;
  border-radius:12px; border:1px solid #23446a; cursor:pointer;
  background: linear-gradient(180deg, #1f6feb 0%, #1b4fb3 100%);
  color:#fff; font-weight:700; letter-spacing:.2px;
  &:disabled{ opacity:.6; cursor:not-allowed; }
`;

const Alert = styled.div`
  margin-top:10px; background:#3a0f16; color:#feb2b2;
  border:1px solid #4a1820; padding:10px 12px; border-radius:10px; font-size:13px;
`;

const Note = styled.p`
  margin:10px 0 0; color:#9fb3c9; font-size:12px;
  code{ background:#0b1220; padding:2px 6px; border-radius:6px; border:1px solid #1f2937; }
`;
