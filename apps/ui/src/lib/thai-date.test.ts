import { describe, expect, it } from 'vitest';
import { formatDay, groupByDay, lastDay, shiftDay, toLocalInput, toThaiDateKey, toUtc } from './thai-date';

it('moves Bangkok dates across leap days and the end of the year', () => {
  expect(shiftDay('2028-03-01', -1)).toBe('2028-02-29');
  expect(shiftDay('2026-12-31', 1)).toBe('2027-01-01');
  expect(() => shiftDay('2027-02-29', 1)).toThrow('INVALID_INPUT');
});

it('excludes an exact midnight end but includes the next minute', () => {
  expect(lastDay('2027-02-02T17:00:00Z')).toBe('2027-02-02');
  expect(lastDay('2027-02-02T17:01:00Z')).toBe('2027-02-03');
});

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
