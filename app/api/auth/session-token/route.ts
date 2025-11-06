import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Body = { accessToken?: string };

export async function POST(req: Request) {
  try {
    const { accessToken }: Body = await req.json();

    if (!accessToken || typeof accessToken !== 'string') {
      return NextResponse.json({ error: 'NO_TOKEN' }, { status: 400 });
    }

    const isProd = process.env.NODE_ENV === 'production';

    const res = NextResponse.json({ ok: true }, { status: 201 });
    res.cookies.set('adm_token', accessToken, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      secure: isProd,
      maxAge: 60 * 60 * 24, // يوم
    });
    return res;
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'SESSION_TOKEN_ERROR';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
