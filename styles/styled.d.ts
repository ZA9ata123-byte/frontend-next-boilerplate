import 'styled-components';
declare module 'styled-components' {
  export interface DefaultTheme {
    background: string;
    text: string;
    card: string;
    muted: string;
    border: string;
    accent: string;
  }
}
// styles/styled.d.ts
import "styled-components";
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
  }
}

