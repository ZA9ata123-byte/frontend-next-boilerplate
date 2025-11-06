"use client";

import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Package, ShoppingCart, Users, ChevronRight, LogOut } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window !== "undefined") {
      const v = localStorage.getItem("adm_sidebar_collapsed");
      return v ? v === "1" : false;
    }
    return false;
  });

  useEffect(() => {
    localStorage.setItem("adm_sidebar_collapsed", collapsed ? "1" : "0");
  }, [collapsed]);

  const items = [
    { href: "/admin", label: "داشبورد", icon: <LayoutDashboard size={18} /> },
    { href: "/admin/products", label: "المنتجات", icon: <Package size={18} /> },
    { href: "/admin/orders", label: "الطلبيات", icon: <ShoppingCart size={18} /> },
    { href: "/admin/customers", label: "العملاء", icon: <Users size={18} /> },
  ];

  return (
    <Wrap $collapsed={collapsed}>
      <Top>
        <Brand $collapsed={collapsed}>
          ecom<span>pilot</span>
        </Brand>
        <Collapse onClick={() => setCollapsed((v) => !v)} $collapsed={collapsed} title="طي/فتح">
          <ChevronRight size={16} />
        </Collapse>
      </Top>

      <Nav>
        {items.map((it) => {
          const active = pathname === it.href || (it.href !== "/admin" && pathname?.startsWith(it.href));
          return (
            <Item key={it.href} $active={!!active}>
              <Link href={it.href}>
                <i>{it.icon}</i>
                {!collapsed && <span>{it.label}</span>}
              </Link>
            </Item>
          );
        })}
      </Nav>

      <Bottom>
        <Logout href="/api/auth/logout">
          <LogOut size={16} />
          {!collapsed && <span>تسجيل الخروج</span>}
        </Logout>
      </Bottom>
    </Wrap>
  );
}

const Wrap = styled.aside<{ $collapsed?: boolean }>`
  position: sticky;
  top: 0;
  height: 100dvh;
  background: ${({ theme }) => theme.cardBgGrad};
  border-inline-end: 1px solid ${({ theme }) => theme.border};
  padding: 12px;
  width: ${({ $collapsed }) => ($collapsed ? "78px" : "260px")};
  transition: width 0.2s ease;
  @media (max-width: 1100px) {
    display: none;
  }
`;
const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
const Brand = styled.div<{ $collapsed?: boolean }>`
  font-weight: 800;
  color: ${({ theme }) => theme.text};
  font-size: ${({ $collapsed }) => ($collapsed ? "14px" : "18px")};
  span {
    color: ${({ theme }) => theme.accentSoft};
  }
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  max-width: 140px;
`;
const Collapse = styled.button<{ $collapsed?: boolean }>`
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: ${({ theme }) => theme.bgSoft};
  color: ${({ theme }) => theme.text};
  border: 1px solid ${({ theme }) => theme.border};
  cursor: pointer;
  transform: ${({ $collapsed }) => ($collapsed ? "rotate(180deg)" : "none")};
`;
const Nav = styled.nav`
  display: grid;
  gap: 6px;
  margin-top: 12px;
`;
const Item = styled.div<{ $active?: boolean }>`
  a {
    display: grid;
    grid-template-columns: 24px 1fr;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 12px;
    text-decoration: none;
    border: 1px solid transparent;
    color: ${({ theme }) => theme.textSoft};
    ${({ $active, theme }) =>
      $active
        ? `background:${theme.bgSoft}; border-color:${theme.border}; color:${theme.text};`
        : `&:hover{ background:${theme.bgSoft}; border-color:${theme.border}; }`}
  }
  i {
    display: grid;
    place-items: center;
  }
`;
const Bottom = styled.div`
  margin-top: auto;
  display: grid;
`;
const Logout = styled.a`
  display: grid;
  grid-template-columns: 18px 1fr;
  align-items: center;
  gap: 10px;
  color: ${({ theme }) => theme.danger};
  text-decoration: none;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid rgba(253, 164, 175, 0.25);
  &:hover {
    background: rgba(253, 164, 175, 0.08);
  }
`;
