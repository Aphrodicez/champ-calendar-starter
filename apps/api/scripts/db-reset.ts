import { execSync } from 'node:child_process';
import { loadDotenv } from '../src/config/dotenv.js';
import { loadEnv } from '../src/config/env.js';

// ล้าง DB แล้ว migrate + seed ใหม่ ใช้ได้เฉพาะ DB ในเครื่องเท่านั้น
loadDotenv();
const { hostname } = new URL(loadEnv(process.env).DATABASE_URL);
const localHosts = ['localhost', '127.0.0.1', 'postgres'];
if (!localHosts.includes(hostname)) {
  console.error(`ไม่ยอมล้าง DB ที่ ${hostname}: ใช้ได้กับ DB ในเครื่องเท่านั้น`);
  process.exit(1);
}
execSync('npx prisma migrate reset --force', { stdio: 'inherit' });
