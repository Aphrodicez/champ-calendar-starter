import { config } from 'dotenv';

// .env อยู่ที่ root ของ repo (ใช้ไฟล์เดียวทั้ง repo)
config({ path: '../../.env', quiet: true });
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts',
  },
  datasource: {
    // prisma generate ไม่ต้องต่อ DB จึงใส่ค่าว่างไว้กันพังตอน build
    url: process.env.DATABASE_URL ?? '',
  },
});
