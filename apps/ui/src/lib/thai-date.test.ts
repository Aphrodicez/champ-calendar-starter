import { describe, expect, it } from 'vitest';
import { formatDay, groupByDay, toLocalInput, toThaiDateKey, toUtc } from './thai-date';

it('round trips a Bangkok midnight regardless of the computer timezone', () => {
  const input = '2026-01-01T00:00';
  expect(toUtc(input)).toBe('2025-12-31T17:00:00.000Z');
  expect(toLocalInput(toUtc(input))).toBe(input);
  expect(() => toUtc('2026-02-30T08:00')).toThrow('INVALID_INPUT');
});

it('groups by Bangkok date across UTC midnight', () => {
  const events = [{ startAt: '2026-01-01T23:00Z' }, { startAt: '2026-01-02T01:00Z' }];
  expect(groupByDay(events)['2026-01-02']).toEqual(events);
});

// รัน: npm test (Vitest) ตั้งชื่อไฟล์ *.test.ts ไว้ข้างไฟล์ที่ทดสอบ
describe('toThaiDateKey', () => {
  it('keeps the same day in the morning', () => {
    expect(toThaiDateKey('2026-12-18T03:00:00.000Z')).toBe('2026-12-18');
  });

  it('moves to the next day after 17:00 UTC (midnight in Thailand)', () => {
    expect(toThaiDateKey('2026-12-18T17:00:00.000Z')).toBe('2026-12-19');
  });
});

it('displays the Bangkok day in English across midnight', () => {
  expect(formatDay('2026-12-18T17:00:00Z')).toBe('Saturday, December 19, 2026');
});
