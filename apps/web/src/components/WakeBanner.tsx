'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

// เปิดหน้าเว็บแล้วยิง /health ไปปลุก API ที่อาจหลับอยู่บน Render
// ถ้า 3 วินาทียังไม่ตอบ ขึ้นแถบแจ้ง แล้วลองใหม่ทุก 5 วินาทีจนตื่น
export function WakeBanner() {
  const t = useTranslations('WakeBanner');
  const [waking, setWaking] = useState(false);

  useEffect(() => {
    let stopped = false;
    let retry: ReturnType<typeof setTimeout> | undefined;
    const slow = setTimeout(() => setWaking(true), 3000);

    async function ping() {
      try {
        const res = await fetch('/backend/health', { cache: 'no-store' });
        if (res.ok) {
          clearTimeout(slow);
          if (!stopped) setWaking(false);
          return;
        }
      } catch {
        // ยังไม่ตื่น ลองใหม่
      }
      if (!stopped) retry = setTimeout(ping, 5000);
    }
    void ping();

    return () => {
      stopped = true;
      clearTimeout(slow);
      clearTimeout(retry);
    };
  }, []);

  if (!waking) return null;
  return (
    <div role="status" className="bg-amber-100 px-4 py-2 text-center text-sm text-amber-900">
      {t('waking')}
    </div>
  );
}
