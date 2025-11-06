"use client";

import React from "react";
import styled from "styled-components";

type Props = { values: number[] };

export default function Spark({ values }: Props) {
  const max = Math.max(...values, 1);
  const pts = values.map((v, i) => `${(i/(values.length-1))*100},${100-(v/max)*100}`).join(" ");
  return (
    <Wrap>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <polyline points={pts} fill="none" stroke="currentColor" strokeWidth="3" opacity=".85" />
      </svg>
    </Wrap>
  );
}
const Wrap = styled.div`
  height: 28px; color:#60a5fa; opacity:.9;
  svg{ width:100%; height:100%; display:block; }
`;
