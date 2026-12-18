import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// unit test ของ logic ล้วน (ไม่ใช่ component): src/**/*.test.ts
export default defineConfig({
  test: { include: ['src/**/*.test.ts'] },
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
});
