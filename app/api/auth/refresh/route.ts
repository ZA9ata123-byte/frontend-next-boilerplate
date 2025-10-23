import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  const rt = cookies().get("rt")?.value;
  if (!rt) return NextResponse.json({ error: "NO_REFRESH" }, { status: 401 });

  // نعيّط لباك Laravel باش يرجّع accessToken جديد
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken: rt }),
  });

  if (!res.ok) return NextResponse.json({ error: "REFRESH_FAILED" }, { status: 401 });

  const data = await res.json(); // { accessToken }
  return NextResponse.json({ accessToken: data.accessToken });
}
