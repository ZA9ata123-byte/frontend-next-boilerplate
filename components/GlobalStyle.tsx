"use client";

import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  html, body {
    background: ${({ theme }) => theme.bg};
    color: ${({ theme }) => theme.text};
    transition: background .25s ease, color .25s ease;
  }

  /* نصوص عامة */
  h1,h2,h3,h4,h5,h6 { color: ${({ theme }) => theme.text}; }
  p, small, span, label, th, td { color: ${({ theme }) => theme.textSoft}; }

  /* كروت افتراضية إن استعملت class="card" */
  .card {
    background: ${({ theme }) => theme.cardBgGrad};
    border: 1px solid ${({ theme }) => theme.border};
    color: ${({ theme }) => theme.text};
  }
`;

export default GlobalStyle;
