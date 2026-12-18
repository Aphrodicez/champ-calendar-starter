// ตัวอย่าง logic ล้วนที่ unit test ได้ (ไม่ต้องเปิด browser): ดู thai-date.test.ts
// DB เก็บเวลาเป็น UTC แต่ผู้ใช้อยู่ไทย (UTC+7) วันเดียวกันใน UTC อาจเป็นคนละวันในไทย

/** เวลา ISO (UTC) → วันที่ตามเวลาไทย เช่น '2026-12-18T17:30:00Z' → '2026-12-19' */
export function toThaiDateKey(iso: string): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok' }).format(new Date(iso));
}
