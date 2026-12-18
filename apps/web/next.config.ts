import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

// ตัด / ท้ายออก กันได้ URL ที่มี / ซ้อน
const apiUrl = (process.env.API_URL ?? 'http://localhost:3001').replace(/\/+$/, '');

const nextConfig: NextConfig = {
  // ใช้ตอน Playwright เปิด dev server ตัวที่สองพร้อมกัน
  distDir: process.env.NEXT_DIST_DIR ?? '.next',
  turbopack: {
    // Tailwind CSS v4 (ตั้งมาจาก create-next-app)
    rules: {
      '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' },
    },
  },
  async rewrites() {
    // หน้าเว็บเรียก /backend/... แล้ว Next ส่งต่อให้ API
    // browser เห็นแค่โดเมนเดียว จึงไม่ติด CORS และ cookie เป็นของโดเมนเรา
    // ดู docs/cors-and-proxy.md
    return [{ source: '/backend/:path*', destination: `${apiUrl}/:path*` }];
  },
};

export default withNextIntl(nextConfig);
