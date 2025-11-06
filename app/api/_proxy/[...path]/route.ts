import { NextRequest } from 'next/server';

const BACKEND = process.env.BACKEND_URL || 'http://localhost:8000/api';

function joinUrl(base: string, path: string, search: string) {
  const slash = base.endsWith('/') ? '' : '/';
  return `${base}${slash}${path}${search || ''}`;
}

async function handler(req: NextRequest, ctx: { params: { path: string[] } }) {
  const path = (ctx.params?.path || []).join('/');
  const url = joinUrl(BACKEND, path, req.nextUrl.search);

  // انسخ الهيدرز مع تنظيف حقول تسبب مشاكل للـ fetch
  const headers = new Headers(req.headers);
  headers.delete('host');
  headers.delete('content-length');

  // مهم: ما نقراش req.json()/text()، نمرّر الـ stream كما هو
  const init: RequestInit = {
    method: req.method,
    headers,
    redirect: 'manual',
    // فقط للطرق اللي عندها body
    body: ['GET', 'HEAD'].includes(req.method) ? undefined : (req as any).body,
    // خليه يمرّ ستريم
  };

  const resp = await fetch(url, init);

  // رجّع ردّ الباك إند كما هو (ستاتيوس/هيدرز/بودي)
  const respHeaders = new Headers(resp.headers);
  // تأكد نسمح للفرونت يقرأ الرد
  respHeaders.set('Access-Control-Expose-Headers', '*');

  return new Response(resp.body, {
    status: resp.status,
    statusText: resp.statusText,
    headers: respHeaders
  });
}

// صدّر كل الميثودات لنفس الهاندلر
export const GET = handler as any;
export const POST = handler as any;
export const PUT = handler as any;
export const PATCH = handler as any;
export const DELETE = handler as any;
export const OPTIONS = handler as any;
export const HEAD = handler as any;
