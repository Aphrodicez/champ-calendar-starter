// ตัวอย่าง logic ล้วนที่ unit test ได้ (ไม่ต้องเปิด browser): ดู thai-date.test.ts
// DB เก็บเวลาเป็น UTC แต่ผู้ใช้อยู่ไทย (UTC+7) วันเดียวกันใน UTC อาจเป็นคนละวันในไทย

/** เวลา ISO (UTC) → วันที่ตามเวลาไทย เช่น '2026-12-18T17:30:00Z' → '2026-12-19' */
export function toThaiDateKey(iso: string): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok' }).format(new Date(iso));
}

// datetime-local ไม่มี timezone กำกับ จึงระบุ +07:00 ก่อนแปลงเป็น UTC
export function toUtc(input: string): string {
  const date = new Date(input + '+07:00');
  if (!Number.isFinite(date.getTime()) || toLocalInput(date.toISOString()) !== input) {
    throw new RangeError('INVALID_INPUT');
  }
  return date.toISOString();
}

export function toLocalInput(iso: string): string {
  return toThaiDateKey(iso) + 'T' + formatTime(iso);
}

export function formatTime(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Bangkok', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).format(new Date(iso));
}

export function formatDay(iso: string): string {
  return new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Bangkok', dateStyle: 'full' }).format(new Date(iso));
}

export function groupByDay<T extends { startAt: string }>(events: T[]) {
  return Object.groupBy(events, event => toThaiDateKey(event.startAt));
}

// Move a calendar date, including across month and year boundaries.
export function shiftDay(day: string, days: number): string {
  const date = new Date(day + 'T00:00:00Z');
  if (!Number.isInteger(days) || !Number.isFinite(date.getTime()) ||
      date.toISOString().slice(0, 10) !== day) {
    throw new RangeError('INVALID_INPUT');
  }
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

// The last instant of [startAt, endAt) is one millisecond before endAt.
export function lastDay(endAt: string): string {
  return toThaiDateKey(new Date(Date.parse(endAt) - 1).toISOString());
}
