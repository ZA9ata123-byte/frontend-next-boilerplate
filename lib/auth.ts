// frontend-next-boilerplate/lib/auth.ts
'use client';

import { setAccessToken, getAccessToken, clearAccessToken } from '@/lib/http';

/** رجّع التوكن المحفوظ (للعميل فقط) */
export function getStoredToken(): string | null {
  return getAccessToken();
}

/** خزّن التوكن وفعّل الهيدر */
export function saveToken(token: string) {
  setAccessToken(token);
}

/** مسح التوكن من التخزين والهيدر */
export function logoutTokenOnly() {
  clearAccessToken();
}
