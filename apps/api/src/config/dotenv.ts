import { config } from 'dotenv';
import { resolve } from 'node:path';

// โหลด .env จาก root ของ repo ตอนรันในเครื่อง
// ค่าที่ตั้งไว้ใน terminal เช่น JWT_SECRET จะมีผลก่อนค่าจากไฟล์
export function loadDotenv(): void {
  config({ path: resolve(import.meta.dirname, '../../../../.env'), quiet: true });
}

// อ่าน env ของเครื่อง (รวม .env) แล้วตรวจ: ใช้ตอนเปิดแอป
export function readProcessEnv(): Record<string, string | undefined> {
  loadDotenv();
  return process.env;
}
