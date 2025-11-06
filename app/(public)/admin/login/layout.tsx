'use client';

import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { initAuthFromStorage } from '@/lib/auth';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // فعّل التوكن داخل axios إن وُجد
    const has = initAuthFromStorage();

    // إذا ما كاينش توكن → رجّع للّوجين (مع next)
    if (!has) {
      const next = encodeURIComponent(pathname || '/admin');
      router.replace(`/admin/login?next=${next}`);
    }

    // تأجيل تحديث الحالة إلى الــ next tick لتجنّب setState متزامن داخل الـ effect
    const t = setTimeout(() => setReady(true), 0);
    return () => clearTimeout(t);
  }, [pathname, router]);

  if (!ready) {
    // بلا ما نردّك ولا نرندر ولّو قبل ما نعرف الحالة
    return (
      <div style={{minHeight:'100vh',display:'grid',placeItems:'center',color:'#9bb4d0'}}>
        جارِ التحقق من الجلسة…
      </div>
    );
  }

  return <>{children}</>;
}
