// Use after the DTO has validated the UTC timestamp.
export function isBangkokMidnight(date: Date): boolean {
  // Bangkok is UTC+7, so local midnight is 17:00 on the previous UTC day.
  return date.toISOString().endsWith('T17:00:00.000Z');
}
