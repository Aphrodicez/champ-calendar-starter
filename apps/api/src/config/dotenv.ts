import { config } from 'dotenv';
import { resolve } from 'node:path';

// โหลด .env จาก root ของ repo ตอนรันในเครื่อง
// บน Render/Docker ไม่มีไฟล์นี้ ค่าจะมาจาก environment ของเครื่องแทน
export function loadDotenv(): void {
  config({ path: resolve(import.meta.dirname, '../../../../.env'), quiet: true });
}

// อ่าน env ของเครื่อง (รวม .env) แล้วตรวจ: ใช้ตอนเปิดแอป
export function readProcessEnv(): Record<string, string | undefined> {
  loadDotenv();
  return process.env;
}
