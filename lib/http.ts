// frontend-next-boilerplate/lib/http.ts
import axios, { AxiosInstance } from "axios";

export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") || "http://localhost:8000";

// عميل Axios موحّد
export const http: AxiosInstance = axios.create({
  baseURL: `${API_BASE}/api`,
  withCredentials: false, // شغالين بـ Bearer token، ماشي كوكيز
  headers: {
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
});

// ---------- Token helpers ----------
export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem("access_token");
}

export function setAccessToken(token: string | null) {
  if (typeof window !== "undefined") {
    if (token) {
      window.localStorage.setItem("access_token", token);
      http.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      window.localStorage.removeItem("access_token");
      delete http.defaults.headers.common["Authorization"];
    }
  } else {
    // SSR: حدّث الهيدر على إنترسبتر الطلب فقط
    if (token) http.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    else delete http.defaults.headers.common["Authorization"];
  }
}

export function clearAccessToken() {
  setAccessToken(null);
}

// إنترسبتور: يحقن التوكن تلقائياً إذا موجود
http.interceptors.request.use((cfg) => {
  const t =
    (cfg.headers as any)?.Authorization?.toString().replace(/^Bearer\s+/i, "") ||
    getAccessToken();
  if (t) {
    cfg.headers = { ...(cfg.headers || {}), Authorization: `Bearer ${t}` };
  }
  return cfg;
});
