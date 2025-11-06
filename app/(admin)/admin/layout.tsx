"use client";

import React, { Suspense } from "react";
import styled from "styled-components";
import AuthGate from "@/components/AuthGate";
import Header from "@/components/admin/Header";
import Sidebar from "@/components/admin/Sidebar";
import ThemeModeProvider from "@/components/admin/ThemeModeProvider";
import GlobalStyle from "@/components/GlobalStyle";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeModeProvider>
      <GlobalStyle />
      <AuthGate>
        <Shell dir="rtl">
          <SidebarWrap><Sidebar /></SidebarWrap>
          <Main>
            <Header />
            <Content>
              <Suspense fallback={<div style={{ padding: 16 }}>جاري التحميل…</div>}>
                {children}
              </Suspense>
            </Content>
          </Main>
        </Shell>
      </AuthGate>
    </ThemeModeProvider>
  );
}

/* ===== themed styles ===== */
const Shell = styled.div`
  min-height: 100dvh;
  display: grid;
  grid-template-columns: 260px 1fr;
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text};
  @media (max-width: 1100px){ grid-template-columns: 1fr; }
`;

const SidebarWrap = styled.aside`
  position: sticky; top: 0; height: 100dvh;
  border-inline-end: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.cardBgGrad};
  @media (max-width: 1100px){ display: none; }
`;

const Main = styled.div`
  display: grid;
  grid-template-rows: 64px 1fr;
  min-width: 0;
`;

const Content = styled.div`
  padding: 20px;
  min-width: 0;
`;
