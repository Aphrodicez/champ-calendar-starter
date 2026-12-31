import { isBangkokMidnight } from './bangkok.js';

it('recognizes exact midnight in Bangkok', () => {
  expect(isBangkokMidnight(new Date('2027-01-30T17:00:00Z'))).toBe(true);
  expect(isBangkokMidnight(new Date('2027-01-30T17:00:00.001Z'))).toBe(false);
  expect(isBangkokMidnight(new Date('2027-01-31T00:00:00Z'))).toBe(false);
});
