import { defineConfig, devices } from '@playwright/test';

// ก่อนรัน: เปิด Postgres (`docker compose up -d --wait`) และ API (`npm run start:dev` ใน apps/api)
// รัน:  npx playwright test   |   ดูทีละขั้น:  npx playwright test --ui
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      command: 'npm run dev',
      url: 'http://localhost:3000',
      reuseExistingServer: true,
    },
    {
      // เว็บอีกตัวที่ชี้ไป API ที่ไม่มีอยู่จริง ใช้ทดสอบตอน API ล่ม
      command: 'npx next dev --port 3100',
      url: 'http://localhost:3100',
      reuseExistingServer: true,
      env: { API_URL: 'http://localhost:9', NEXT_DIST_DIR: '.next-api-down' },
    },
  ],
});
