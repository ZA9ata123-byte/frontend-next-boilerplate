"use client";

import React from "react";
import styled from "styled-components";
import { Moon, Sun, Search, Bell } from "lucide-react";
import CommandK from "@/components/admin/CommandK";
// Update the import path below if ThemeModeProvider is in a different directory
import { useThemeMode } from "@/components/admin/ThemeModeProvider";

export default function Header(): React.JSX.Element {
  const { dark: mode, toggle } = useThemeMode();

  return (
    <Bar>
      <Left>
        <Logo>لوحة التحكم</Logo>
        <SearchWrap>
          <Search size={16} />
          <input type="text" placeholder="بحث في المنتجات أو الطلبات..." />
        </SearchWrap>
      </Left>

      <Right>
        <CommandK />
        <IconBtn onClick={toggle} title="تبديل الوضع">
          {mode ? <Sun size={16} /> : <Moon size={16} />}
        </IconBtn>
        <IconBtn title="الإشعارات">
          <Bell size={16} />
        </IconBtn>
        {/* تم حذف LogoutButton لأن الخروج موجود في الـSidebar */}
      </Right>
    </Bar>
  );
}

/* ====== Styled Components (مربوطة بالـtheme) ====== */

const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 20;
  height: 64px;
  background: ${({ theme }) => theme.bgSoft};
  backdrop-filter: blur(6px);
  border-bottom: 1px solid ${({ theme }) => theme.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 18px;
`;

const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const Logo = styled.h1`
  font-size: 16px;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  margin: 0;
  white-space: nowrap;
`;

const SearchWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.bgSoft};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 12px;
  padding: 6px 10px;
  min-width: 280px;
  color: ${({ theme }) => theme.textSoft};

  input {
    background: transparent;
    border: none;
    outline: none;
    width: 100%;
    color: ${({ theme }) => theme.text};
    font-size: 13px;
  }
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const IconBtn = styled.button`
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.bgSoft};
  color: ${({ theme }) => theme.text};
  cursor: pointer;
  &:hover {
    filter: brightness(1.05);
  }
`;
