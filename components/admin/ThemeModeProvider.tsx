"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ThemeProvider } from "styled-components";
import { darkTheme, lightTheme } from "@/styles/theme";

type Ctx = { mode: "light" | "dark"; toggle: () => void; set: (m: "light" | "dark") => void };
const Ctx = createContext<Ctx | null>(null);

export function useThemeMode() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useThemeMode must be used within ThemeModeProvider");
  return c;
}

export default function ThemeModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<"light" | "dark">("dark");
  const [mounted, setMounted] = useState(false);

  // تحديد الوضع من التخزين أو تفضيل النظام
  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("adm_theme_mode") : null;
    if (saved === "light" || saved === "dark") setMode(saved);
    else if (window?.matchMedia?.("(prefers-color-scheme: light)").matches) setMode("light");
    setMounted(true);
  }, []);

  // مزامنة التفضيل مع documentElement
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("adm_theme_mode", mode);
      document.documentElement.dataset.theme = mode;
    }
  }, [mode]);

  const value = useMemo<Ctx>(
    () => ({ mode, toggle: () => setMode(m => (m === "dark" ? "light" : "dark")), set: (m) => setMode(m) }),
    [mode]
  );

  const theme = mode === "dark" ? darkTheme : lightTheme;

  // تفادي مشاكل Hydration
  if (!mounted) return null;

  return (
    <Ctx.Provider value={value}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </Ctx.Provider>
  );
}
