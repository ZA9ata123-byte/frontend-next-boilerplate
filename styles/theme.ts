// styles/theme.ts
import { DefaultTheme } from "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    name: "light" | "dark";
    bg: string;
    bgSoft: string;
    text: string;
    textSoft: string;
    border: string;
    cardBgGrad: string;
    accent: string;
    accentSoft: string;
    success: string;
    warn: string;
    danger: string;
    background: string;
    card: string;
    muted: string;
  }
}

interface ThemeColors {
  name: "light" | "dark";
  bg: string;
  bgSoft: string;
  text: string;
  textSoft: string;
  border: string;
  cardBgGrad: string;
  accent: string;
  accentSoft: string;
  success: string;
  warn: string;
  danger: string;
  background: string;
  card: string;
  muted?: string;
}

export const lightTheme: ThemeColors & DefaultTheme = {
  name: "light",
  bg: "#f8fafc",
  bgSoft: "#ffffff",
  text: "#0b1220",
  textSoft: "#334155",
  border: "rgba(2,6,23,.1)",
  cardBgGrad: "linear-gradient(180deg, rgba(2,6,23,.04), rgba(2,6,23,.02))",
  accent: "#5b6ef5",
  accentSoft: "#60a5fa",
  success: "#16a34a",
  warn: "#f59e0b",
  danger: "#ef4444",
  background: "#f8fafc",
  card: "#ffffff",
  muted: "#334155",
};

export const darkTheme: ThemeColors & DefaultTheme = {
  name: "dark",
  bg: "radial-gradient(1400px 700px at 70% -20%, #0b1020, #050711 60%)",
  bgSoft: "#0b1220",
  text: "#e5e7eb",
  textSoft: "#93a3b8",
  border: "rgba(148,163,184,.18)",
  cardBgGrad: "linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.03))",
  accent: "#5b6ef5",
  accentSoft: "#60a5fa",
  background: "#050711",
  card: "#0b1220",
  muted: "#93a3b8",
  warn: "#fde68a",
  danger: "#fca5a5",
  success: "#22c55e"
};
