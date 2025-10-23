import axios from "axios";

let accessToken: string | null = null;
export function setAccessToken(t: string | null) { accessToken = t; }

export const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE,
});

http.interceptors.request.use((cfg) => {
  if (accessToken) cfg.headers.Authorization = `Bearer ${accessToken}`;
  return cfg;
});

let refreshing: Promise<string | null> | null = null;
async function refreshAccess(): Promise<string | null> {
  if (!refreshing) {
    refreshing = fetch("/api/auth/refresh", { method: "POST" })
      .then(async (r) => {
        if (!r.ok) return null;
        const data = await r.json();
        setAccessToken(data.accessToken || null);
        return data.accessToken || null;
      })
      .finally(() => { refreshing = null; });
  }
  return refreshing;
}

http.interceptors.response.use(
  (r) => r,
  async (err) => {
    const cfg = err?.config;
    if (err?.response?.status === 401 && !cfg?._retry) {
      cfg._retry = true;
      const newTok = await refreshAccess();
      if (newTok) {
        cfg.headers.Authorization = `Bearer ${newTok}`;
        return http(cfg);
      }
    }
    return Promise.reject(err);
  }
);
