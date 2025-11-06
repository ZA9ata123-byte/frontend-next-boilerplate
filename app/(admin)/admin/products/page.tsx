"use client";

import React from "react";
import styled from "styled-components";
import ProductsTable from "@/components/admin/products/Table";
import Link from "next/link";

export default function ProductsPage() {
  return (
    <Wrap>
      <TopBar>
        <h1>المنتجات</h1>
        <Link href="/admin/products/new" className="btn">
          + منتج جديد
        </Link>
      </TopBar>

      <Card>
        <ProductsTable />
      </Card>
    </Wrap>
  );
}

const Wrap = styled.div`display:grid; gap:14px;`;
const TopBar = styled.div`
  display:flex; align-items:center; justify-content:space-between;
  h1{ margin:0; font-size:20px; color:${({theme})=>theme.text}; }
  .btn{
    display:inline-flex; align-items:center; gap:6px; height:36px; padding:0 12px;
    border-radius:10px; text-decoration:none; border:1px solid ${({theme})=>theme.border};
    background:${({theme})=>theme.bgSoft}; color:${({theme})=>theme.text};
  }
`;
const Card = styled.div`
  background:${({theme})=>theme.cardBgGrad}; border:1px solid ${({theme})=>theme.border};
  border-radius:16px; padding:12px;
`;
