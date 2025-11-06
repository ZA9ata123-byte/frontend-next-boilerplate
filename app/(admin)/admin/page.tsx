"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import styled, { useTheme } from "styled-components";
import * as THREE from "three";
import gsap from "gsap";
import dynamic from "next/dynamic";
import Spark from "@/components/admin/Spark";
import RealtimeOrders from "@/components/admin/RealtimeOrders";

// Recharts (client-only)
const AreaChart = dynamic(() => import("recharts").then(m => m.AreaChart), { ssr: false });
const Area      = dynamic(() => import("recharts").then(m => m.Area), { ssr: false });
const XAxis     = dynamic(() => import("recharts").then(m => m.XAxis), { ssr: false });
const YAxis     = dynamic(() => import("recharts").then(m => m.YAxis), { ssr: false });
const Tooltip   = dynamic(() => import("recharts").then(m => m.Tooltip), { ssr: false });
const ResponsiveContainer = dynamic(() => import("recharts").then(m => m.ResponsiveContainer), { ssr: false });
const BarChart  = dynamic(() => import("recharts").then(m => m.BarChart), { ssr: false });
const Bar       = dynamic(() => import("recharts").then(m => m.Bar), { ssr: false });

export default function AdminHome(): JSX.Element {
  const theme = useTheme();

  const sales = useMemo(() => [
    { name: "Mon", value: 12 }, { name: "Tue", value: 18 }, { name: "Wed", value: 7 },
    { name: "Thu", value: 22 }, { name: "Fri", value: 16 }, { name: "Sat", value: 28 }, { name: "Sun", value: 35 },
  ], []);
  const categories = useMemo(() => [
    { name: "Jellaba", pv: 420 }, { name: "Caftan", pv: 290 }, { name: "Abaya", pv: 180 }, { name: "Accessories", pv: 120 },
  ], []);

  const [fig, setFig] = useState({ rev: 0, ord: 0, cus: 0 });
  useEffect(() => {
    const t = { r: 0, o: 0, c: 0 };
    gsap.to(t, {
      duration: 1.4, r: 12450, o: 312, c: 187, ease: "power3.out",
      onUpdate: () => setFig({ rev: Math.round(t.r), ord: Math.round(t.o), cus: Math.round(t.c) }),
    });
  }, []);

  return (
    <Shell dir="rtl">
      <ThreeBg />
      <HeadSection>
        <h1>لوحة القيادة</h1>
        <p>نظرة لحظية على الأداء</p>
      </HeadSection>

      <Grid3>
        <Card>
          <KPI>
            <span>الإيرادات</span>
            <strong>
              {new Intl.NumberFormat("ar-MA",{style:"currency",currency:"MAD"}).format(fig.rev)}
            </strong>
            <Spark values={[6,9,7,12,11,15,18]} />
          </KPI>
        </Card>

        <Card>
          <KPI>
            <span>الطلبات</span>
            <strong>{fig.ord}</strong>
            <Spark values={[1,2,1,3,2,4,5]} />
          </KPI>
        </Card>

        <Card>
          <KPI>
            <span>العملاء الجدد</span>
            <strong>{fig.cus}</strong>
            <Spark values={[0.5,1,1.1,1.5,2,2.2,3]} />
          </KPI>
        </Card>
      </Grid3>

      <Grid2>
        <ChartCard>
          <h3>المبيعات الأسبوعية</h3>
          <ChartWrap>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={sales} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={theme.accentSoft} stopOpacity={0.9} />
                    <stop offset="100%" stopColor={theme.accentSoft} stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke={theme.textSoft} />
                <YAxis stroke={theme.textSoft} width={30} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    background: theme.bgSoft,
                    border: `1px solid ${theme.border}`,
                    color: theme.text,
                  }}
                />
                <Area type="monotone" dataKey="value" stroke={theme.accentSoft} strokeWidth={2} fill="url(#g1)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartWrap>
        </ChartCard>

        <ChartCard>
          <h3>أفضل التصنيفات</h3>
          <ChartWrap>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={categories} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <XAxis dataKey="name" stroke={theme.textSoft} />
                <YAxis stroke={theme.textSoft} width={30} />
                <Tooltip
                  contentStyle={{
                    background: theme.bgSoft,
                    border: `1px solid ${theme.border}`,
                    color: theme.text,
                  }}
                />
                <Bar dataKey="pv" fill="#34d399" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartWrap>
        </ChartCard>
      </Grid2>

      <Grid1>
        <RealtimeOrders />
      </Grid1>
    </Shell>
  );
}

/* ===== Three.js background ===== */
function ThreeBg(): JSX.Element {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const frame = useRef(0);

  useEffect(() => {
    if (!mountRef.current) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const count = 600;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
      speeds[i] = 0.03 + Math.random() * 0.07;
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({ color: 0x60a5fa, size: 0.06, transparent: true, opacity: 0.9 });
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const mount = mountRef.current;
    mount.appendChild(renderer.domElement);

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      camera.position.set(0, 0, 18);
    };
    resize();

    const clock = new THREE.Clock();
    const animate = () => {
      frame.current = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const pos = geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        const y = pos.getY(i) + Math.sin(t * speeds[i]) * 0.01;
        pos.setY(i, y > 10 ? -10 : y);
      }
      pos.needsUpdate = true;
      points.rotation.y += 0.0008;
      renderer.render(scene, camera);
    };
    animate();

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame.current);
      renderer.dispose(); geometry.dispose(); material.dispose();
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    };
  }, []);

  return <Bg ref={mountRef} aria-hidden="true" />;
}

/* ===== styles ===== */
const Shell = styled.div`
  position: relative; min-height: 100dvh; overflow: hidden;
`;

const Bg = styled.div`
  position: absolute; inset: 0; z-index: 0; pointer-events: none;
`;

const HeadSection = styled.header`
  position: relative; z-index: 1; margin-bottom: 12px;
  h1{ font-size: 22px; margin: 0 0 4px; color: ${({ theme }) => theme.text}; }
  p{ margin: 0; color: ${({ theme }) => theme.textSoft}; }
`;

const Grid3 = styled.section`
  position: relative; z-index: 1;
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px; margin: 8px 0 18px;
  @media (max-width: 980px){ grid-template-columns: 1fr; }
`;

const Grid2 = styled.section`
  position: relative; z-index: 1;
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  @media (max-width: 980px){ grid-template-columns: 1fr; }
`;

const Grid1 = styled.section`
  position: relative; z-index: 1; margin-top: 16px;
`;

const Card = styled.div`
  background: ${({ theme }) => theme.cardBgGrad};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 18px; padding: 18px;
  box-shadow: 0 10px 30px rgba(2,6,23,.06), inset 0 0 0 1px rgba(255,255,255,.02);
  backdrop-filter: blur(6px);
`;

const KPI = styled.div`
  display: grid; gap: 6px;
  span{ color: ${({ theme }) => theme.textSoft}; font-size: 14px; }
  strong{ color: ${({ theme }) => theme.text}; font-size: 24px; }
`;

const ChartCard = styled(Card)`
  h3{ margin: 4px 0 10px; color: ${({ theme }) => theme.text}; font-weight: 600; }
`;

const ChartWrap = styled.div`
  height: 260px;
`;
