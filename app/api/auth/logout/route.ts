import { NextResponse } from 'next/server';

function clearCookie(res: NextResponse) {
  res.cookies.set({
    name: 'adm_token',
    value: '',
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    expires: new Date(0),
  });
}

export async function POST() {
  const res = NextResponse.json({ ok: true }, { status: 201 });
  clearCookie(res);
  return res;
}

// GET: امسح الكوكي ووجّه مباشرة لصفحة الدخول
export async function GET() {
  const res = NextResponse.redirect(
    new URL('/admin/login', process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000')
  );
  clearCookie(res);
  return res;
}
