import { describe, expect, it } from 'vitest';
import { toThaiDateKey } from './thai-date';

// รัน: npm test (Vitest) ตั้งชื่อไฟล์ *.test.ts ไว้ข้างไฟล์ที่ทดสอบ
describe('toThaiDateKey', () => {
  it('keeps the same day in the morning', () => {
    expect(toThaiDateKey('2026-12-18T03:00:00.000Z')).toBe('2026-12-18');
  });

  it('moves to the next day after 17:00 UTC (midnight in Thailand)', () => {
    expect(toThaiDateKey('2026-12-18T17:00:00.000Z')).toBe('2026-12-19');
  });
});
