'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    try {
      setLoading(true);

      // نطلب API ديال تسجيل الخروج
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include', // باش يرسل الكوكي
        cache: 'no-store',
      });

      // نرجع مباشرة لصفحة الدخول
      router.replace('/admin/login');
    } catch (err) {
      console.error('فشل تسجيل الخروج:', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className="rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors px-3 py-2 text-sm text-slate-200 disabled:opacity-60"
    >
      {loading ? 'جاري الخروج...' : 'تسجيل الخروج'}
    </button>
  );
}
