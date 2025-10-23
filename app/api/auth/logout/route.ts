import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  cookies().delete("rt");
  return NextResponse.json({ ok: true });
}
